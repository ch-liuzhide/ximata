"""Match Markdown by chapter heading and old paragraph identity."""
import difflib
import json
import re
import sys
import unicodedata
from collections import Counter
from pathlib import Path

HEADING = re.compile(r"^#{1,4}[ \t　]+第\s*([零〇一二三四五六七八九十百两\d]+)\s*章[ \t　]*(.*)$", re.M)
QUOTE = re.compile("「([^」]*)」")


def read_json(file):
    raw = sys.stdin.read() if str(file) == "-" else Path(file).read_text(encoding="utf-8-sig")
    return json.loads(raw)


def number(value):
    if value.isdecimal():
        return int(value)
    digits = "零一二三四五六七八九"
    total = unit = 0
    for c in value.replace("两", "二").replace("〇", "零"):
        if c in "百十":
            total += (unit or 1) * (100 if c == "百" else 10)
            unit = 0
        else:
            unit = unit * 10 + digits.index(c)
    return total + unit


def chapters(raw, ep, single):
    raw = raw.replace("\r\n", "\n").replace("\r", "\n")
    headings = list(HEADING.finditer(raw))
    if not headings and single:
        yield "", raw
    for i, m in enumerate(headings):
        if number(m[1]) == int(ep):
            yield m[2].strip(), raw[m.end():headings[i+1].start() if i+1 < len(headings) else None]


def get_chapter(root, ep, draft=None, original=None):
    def locate(files):
        found = []
        for path in files:
            raw = sys.stdin.read() if str(path) == "-" else path.read_text(encoding="utf-8-sig")
            for title, body in chapters(raw, ep, draft is not None):
                body = re.sub(r"^# .*$", "", body, flags=re.M)
                rows = ["".join(line.strip() for line in text.splitlines()) for text in re.split(r"\n[ \t　]*\n", body.strip())]
                found.append((str(path.relative_to(root)) if path.is_relative_to(root) else str(path),
                              title, [s for s in rows if s]))
        return found
    if draft:
        found = locate([Path(draft)])
    else:
        candidate = root / original if original else None
        found = locate([candidate]) if candidate and candidate.is_file() else []
        if not found:
            found = locate(sorted((root / "novel" / "正文").glob("*.md")))
    if len(found) != 1 or not found[0][2]:
        raise ValueError(f"未能唯一定位第 {ep} 章，找到 {len(found)} 份或正文为空。请指明完整章节文件")
    return found[0]


def norm(text):
    text = re.sub(r"(\*{1,2}|__)(\S(?:.*?\S)?)\1", r"\2", text)
    return re.sub(r"(?<![a-zA-Z0-9])\s+|\s+(?![a-zA-Z0-9])", "", unicodedata.normalize("NFC", text.strip()))


def words(text):
    return "".join(c for c in norm(text) if not unicodedata.category(c).startswith("P"))


def verify_index(plan, ep):
    if plan["chapter"] != ep:
        raise ValueError(f"文件名与章节号不一致 {ep}")
    beats, shots = plan["paragraphs"], {s["id"] for s in plan["shots"]}
    voices = {v["wav"] for v in plan["lines"]}
    ids = {b["id"] for b in beats}
    if not beats or len(ids) != len(beats):
        raise ValueError(f"{ep} 段落编号为空或重复")
    covered = set()
    for b in beats:
        if not b.get("shots") or not set(b["shots"]) <= shots:
            raise ValueError(f"{ep}/{b['id']} 未校对或含未知镜号")
        covered.update(b["shots"])
        bindings = b.get("quotes", [])
        if bindings and len(QUOTE.findall(b["text"])) != len(bindings):
            raise ValueError(f"{ep}/{b['id']} 引语数不匹配")
        for spec in bindings + b.get("voice", []):
            for item in filter(None, spec.split("+")):
                shot, wav = item.split(":")
                if shot not in shots or (wav != "界面" and wav not in voices):
                    raise ValueError(f"{ep}/{b['id']} 未识别的台词对应 {item}")
    if covered != shots:
        raise ValueError(f"{ep} 未定位镜头 {sorted(shots-covered)}")
    if plan.get("scenes") and [k for row in plan["scenes"] for k in row["shots"]] != [s["id"] for s in plan["shots"]]:
        raise ValueError(f"{ep} 场次与剪辑顺序不符")
    for link in plan.get("links", []):
        if not set(link["from"] + link["to"]) <= shots:
            raise ValueError(f"未识别的连戏镜号 {link}")
    for fact in plan.get("facts", []):
        b = next((b for b in beats if b["id"] == fact["id"]), None)
        if not b or fact["anchor"] not in b["text"] or fact.get("scope", "") not in b["text"]:
            raise ValueError(f"{ep}/{fact['id']} 未找到连戏依据")
        targets = fact["visible"] + fact.get("watch", [])
        if not set(fact.get("options", {})) <= set(targets):
            raise ValueError(f"{ep}/{fact['id']} 处置建议没有关联镜头")
        for pattern in fact.get("conflict", []):
            re.compile(pattern)
        for uid in targets:
            if "/" not in uid and uid not in shots:
                raise ValueError(f"{ep} 未识别的状态引用 {uid}")


def changes(old, new):
    """Keep exact moves separate from insertions and deletions."""
    a, b = list(map(norm, old)), list(map(norm, new))
    if "".join(a) == "".join(b):
        return
    parts = [x for x in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes() if x[0] != "equal"]
    left = [i for _, i0, i1, _, _ in parts for i in range(i0, i1)]
    right = {j for _, _, _, j0, j1 in parts for j in range(j0, j1)}
    ca, cb = Counter(a), Counter(b)
    moves = {i: b.index(a[i]) for i in left if ca[a[i]] == cb[a[i]] == 1 and b.index(a[i]) in right}
    for i, j in moves.items():
        yield "移动", i, j
    for _, i0, i1, j0, j1 in parts:
        before = [i for i in range(i0, i1) if i not in moves]
        after = [j for j in range(j0, j1) if j not in moves.values()]
        if "".join(a[i] for i in before) == "".join(b[j] for j in after):
            continue
        if len(before) == len(after):
            for i, j in zip(before, after):
                yield "改写", i, j
        else:
            pairs = [(difflib.SequenceMatcher(None, a[i], b[j], autojunk=False).ratio(), i, j)
                     for i in before for j in after if max(len(a[i]), len(b[j])) <= 4 * min(len(a[i]), len(b[j]))]
            for score, i, j in sorted(pairs, reverse=True):
                if score >= .55 and i in before and j in after:
                    before.remove(i)
                    after.remove(j)
                    yield "改写", i, j
            for i in before:
                yield "删段", i, None
            for j in after:
                yield "插段", None, j

def recorded_quotes(review, beats):
    """Trust delivered wording only when the quote and cue positions align unambiguously."""
    slots = {}
    for beat in beats:
        for n, spec in enumerate(beat.get("quotes", [])):
            for part in filter(None, spec.split("+")):
                uid, wav = part.split(":")
                if wav != "界面":
                    slots.setdefault(wav, []).append((beat["id"], n, uid, wav))
    out = {}
    for wav, keys in slots.items():
        text = review.voices[wav].get("text", [])
        parts = text if isinstance(text, list) else [text]
        if len(keys) == len(parts):
            out.update(zip(keys, parts))
    return out


def bind_voice(r, spec, reason, marks, delivered=None, new_quote=None):
    for binding in spec.split("+"):
        key, wav = binding.split(":")
        if delivered and wav != "界面" and not marks:
            text = delivered.get((key, wav))
            if text and norm(new_quote) == norm(text):
                r.notes.append(f"{reason} · {key} 的新句与已有录音 {wav} 的字幕一致，保留原配音与画面")
                continue
        r.dialogue(key, wav, reason, punctuation=marks)
        if wav == "界面":
            continue
        cue = r.voices[wav]
        for s in r.shots:
            uid = s["id"]
            if uid != key and "at" in s and "n" in s and "end" in cue and "t" in cue:
                if s["at"]/24 < cue["end"] and (s["at"]+s["n"])/24 > cue["t"]:
                    r.flag(uid, "复听接点", f"与 {key} 共用录音 {wav}，复听交界处")


def check_fact(review, tag, fact, sure=False):
    if fact.get("followup"):
        review.notes.append(f"{tag} · " + fact["followup"])
    for uid in fact["visible"] + fact.get("watch", []):
        flag = "重做画面" if sure and uid in fact["visible"] else "核对连戏"
        review.refer(uid, flag, f"{tag} · {fact['reason']}", fact.get("options", {}).get(uid))


def compare_text(review, plan, new):
    beats = plan["paragraphs"]
    old = [b["text"] for b in beats]
    events = list(changes(old, new))
    if not events:
        return
    if len(old) >= 10 and len(new)*4 < len(old) and len(events) > len(old)*.7:
        raise ValueError("稿件仅覆盖原章的一小部分，请用 --replace 比较片段，或核对完整章节及章节号")
    recorded = recorded_quotes(review, beats)
    left, right = list(map(norm, old)), list(map(norm, new))
    ca, cb = Counter(left), Counter(right)
    matched = {j:left.index(s) for j,s in enumerate(right) if ca[s] == cb[s] == 1}
    matched.update({j:i for _, i, j in events if i is not None and j is not None})
    for kind, i, j in events:
        a, b = old[i] if i is not None else "", new[j] if j is not None else ""
        tag = beats[i]["id"] if i is not None else f"新段{j+1}"
        focus = beats[i]["shots"] if i is not None else []
        event = {"位置": tag, "类型": kind, "旧": a, "新": b, "关联": focus.copy()}
        review.events.append(event)
        if kind in ("移动", "插段"):
            event["新序"] = j+1
            for step in (-1, 1):
                ix = next((matched[t] for t in range(j+step, len(new) if step == 1 else -1, step)
                           if t in matched), None)
                if ix is not None:
                    uid = beats[ix]["shots"][-1 if step == -1 else 0]
                    review.flag(uid, "核对接缝", f"{tag} {kind}，查新邻接的动作及台词")
                    event["关联"].append(uid)
            if kind == "插段":
                review.notes.append(f"新段 {j+1} 暂无镜号，待确认能否借画面、只加旁白或需新增镜头")
                continue
        if kind in ("删段", "移动"):
            for uid in focus:
                review.flag(uid, "待确认", f"{tag} {kind}，查能否{'撤下或缩短' if kind=='删段' else '挪用原镜'}，复核关联声音与字幕，保留共用素材")
                review.seam(uid, 0, f"{tag} 原邻接变化")
                review.seam(uid, 1, f"{tag} 原邻接变化")
                review.propagate(uid)
            for fact in plan.get("facts", []):
                if fact["id"] == tag:
                    check_fact(review, tag, fact)
            continue
        row = beats[i]
        x, y = QUOTE.findall(a), QUOTE.findall(b)
        quotes = row.get("quotes", [])
        speech_only = bool(x) and len(x) == len(y) and norm(QUOTE.sub("「」", a)) == norm(QUOTE.sub("「」", b))
        if x and len(x) == len(y):
            for n, (left, right) in enumerate(zip(x, y)):
                if norm(left) == norm(right):
                    continue
                if quotes and quotes[n]:
                    actual = {(uid, wav):text for (pid, pos, uid, wav), text in recorded.items() if pid == tag and pos == n}
                    bind_voice(review, quotes[n], f"{tag} 第 {n+1} 处引语改动", words(left) == words(right), actual, right)
                else:
                    speech_only = False
        elif x or y:
            for uid in focus:
                review.flag(uid, "待确认", f"{tag} 引语条数变化，检查新增或撤下的台词、字幕、说话人与口型")
        localized = False
        for fact in plan.get("facts", []):
            if fact["id"] != tag:
                continue
            scope = fact.get("scope", fact["anchor"])
            prefix, _, suffix = a.partition(scope)
            same_context = b.startswith(prefix) and b.endswith(suffix) and len(b) >= len(prefix)+len(suffix)
            inside = b[len(prefix):len(b)-len(suffix)] if same_context else b
            sure = any(re.search(pattern, norm(inside)) for pattern in fact.get("conflict", []))
            if norm(scope) in norm(b) and not same_context and not sure:
                continue
            if norm(scope) == norm(inside) and not sure:
                continue
            localized |= same_context and bool(fact.get("scope"))
            check_fact(review, tag, fact, sure)
        if speech_only or localized:
            continue
        for spec in row.get("voice", []):
            bind_voice(review, spec, f"{tag} 旁白依据变更", words(a) == words(b))
        if words(a) == words(b):
            for uid in focus:
                review.flag(uid, "核对停顿", f"{tag} 标点或断句变化")
        else:
            for uid in focus:
                if row.get("voice") and row.get("audio_only"):
                    continue
                review.flag(uid, "待确认", f"{tag} 叙述有改动，核对实际动作、构图和台词依据")
                review.propagate(uid)
