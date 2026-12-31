"""Read-only shot impact analysis. Uses only Python's standard library."""
import argparse
import hashlib
import json
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path

from manuscript import compare_text, get_chapter, read_json, verify_index
from published import baseline_srt, bind_scenes, compare_scenes, read_scenes, read_srt

CHECKS = {"待确认", "核对口型", "核对反应", "核对连戏", "核对接缝", "缺素材"}
VISUAL = {"action", "actors", "camera", "costume", "expression", "blocking", "props",
          "location", "lighting", "motion", "head", "tail", "visible", "pose", "characters",
          "first_frame", "last_frame", "start_pose", "end_pose", "appearance"}
EDIT = {"n", "inFrame", "outFrame", "spans", "cut", "speed", "duration", "frames", "length"}
OFFSCREEN = {"inner", "mind", "narration", "voiceover", "off", "aside", "memory", "story"}


def indexed(rows, key="id"):
    table = {}
    for row in rows:
        uid = row.get(key)
        if not isinstance(uid, str) or not uid.strip() or uid in table:
            raise ValueError(f"{key} 为空或重复，无法可靠对齐，值为 {uid!r}")
        table[uid] = row
    return table


def normalize(plan):
    shots = plan.get("shots", plan.get("edit"))
    if not isinstance(shots, list):
        raise ValueError("需要 shots 或 edit 剪辑表")
    ids = indexed(shots)
    lines = []
    for raw in plan.get("lines", []):
        line = dict(raw)
        # In timing.json, id is the starting shot and wav identifies the recording.
        line["line"] = raw.get("line") or (raw.get("id") if "shot" in raw else None) or raw.get("wav")
        line["shot"] = raw.get("shot", raw.get("id"))
        if line["shot"] not in ids or not set(line.get("shots", [])) <= ids.keys():
            raise ValueError(f"录音 {line['line']} 的镜号不存在，{line['shot']}")
        lines.append(line)
    return shots, indexed(lines, "line")


def changed(a, b, fields):
    return sorted(k for k in fields if a.get(k) != b.get(k))


def spoken(text):
    raw = "".join(text) if isinstance(text, list) else text
    return "".join(c for c in unicodedata.normalize("NFKC", raw or "")
                   if not c.isspace() and not unicodedata.category(c).startswith("P"))


def neighbors(ids):
    return {k: (a, b) for k, a, b in zip(ids, [None]+ids, ids[1:]+[None])}


def cue_targets(line, shots):
    """Only return cuts overlapping this cue, not every later cut in the episode."""
    targets = set(line.get("shots", [])) | {line["shot"]}
    if all(isinstance(line.get(k), (float, int)) for k in ("t", "end")):
        for s in shots:
            if "at" in s and "n" in s and s["at"]/24 < line["end"] and (s["at"]+s["n"])/24 > line["t"]:
                targets.add(s["id"])
    return targets


def evidence_for(plan, shots, ep):
    """Prefer delivery digests. A bare source name is only meaningful within its own chapter."""
    table = {}
    for s in shots:
        uid = s["id"]
        item = dict(plan.get("evidence", {}).get(uid, {}))
        for image in plan.get("inputs", {}).get(s.get("src"), {}).get("inputs", []):
            which = {"--initial-frame":"head", "--end-frame":"tail"}.get(image.get("argument"))
            if which and image.get("sha256"):
                item[which] = image["sha256"]
        if s.get("master"):
            item["master"] = s["master"]
        if not item.get("source") and (s.get("source") or s.get("src")):
            item["source"] = s.get("source") or f"{ep}/{s['src']}"
        for side, attr in (("head", "first_frame"), ("tail", "last_frame")):
            edge = s.get(side) or s.get(attr)
            if not item.get(side) and isinstance(edge, str):
                item[side] = edge
        table[uid] = item
    return table


def file_digest(path):
    h = hashlib.sha256()
    with path.open("rb") as stream:
        for buf in iter(lambda: stream.read(1024*1024), b""):
            h.update(buf)
    return h.hexdigest()


class Review:
    def __init__(self, plan, episode=""):
        self.shots, self.voices = normalize(plan)
        self.old = indexed(self.shots)
        self.by_id = self.old.copy()
        self.episode = episode
        self.before = neighbors(list(self.old))
        self.flags = defaultdict(lambda: defaultdict(list))
        self.events = []
        self.notes = []
        self.evidence = evidence_for(plan, self.shots, episode)
        self.options = defaultdict(list)
        self.common = defaultdict(list)
        self.subs = plan.get("subs", [])
        self.order = list(self.old)
        self.dependencies = plan.get("links", [])
        self.changed_edges = set()
        self.replaced_sources = set()
        self.cross = []

    def refer(self, uid, action, reason, option=None):
        if "/" in uid:
            self.cross.append((uid, action, reason, option))
        else:
            self.flag(uid, action, reason)
            if option and option not in self.options[uid]:
                self.options[uid].append(option)

    def flag(self, uid, action, reason):
        if not uid:
            return
        if uid not in self.by_id:
            raise ValueError(f"未知剪辑镜号 {uid}，请复核索引")
        reasons = self.flags[uid][action]
        if reason not in reasons:
            reasons.append(reason)

    def seam(self, uid, side, reason):
        if uid in self.before:
            self.flag(self.before[uid][side], "核对接缝", reason)

    def speaking(self, uid, info):
        return info.get("onscreen", info.get("mode") not in OFFSCREEN and self.by_id[uid].get("src", True) is not None)

    def dialogue(self, uid, wav, why, line=None, punctuation=False):
        if wav == "界面":
            self.flag(uid, "改合成", why + "，核对画内文字和操作时机")
            return
        info = self.voices.get(wav, {}) if line is None else line
        why = f"{why}，录音 {wav}"
        self.flag(uid, "改字幕", why)
        if punctuation:
            self.flag(uid, "核对停顿", why)
            return
        self.flag(uid, "改配音", why)
        if self.speaking(uid, info):
            self.flag(uid, "核对口型", why + "，先试剪点")
        self.flag(uid, "核对时长", why)
        for target in info.get("reactions", []):
            self.flag(target, "核对反应", f"听到 {wav} 的时机或内容可能改变")

    def propagate(self, uid):
        for link in self.dependencies:
            if uid in link["from"]:
                for other in link["to"]:
                    if other != uid:
                        self.flag(other, "核对连戏", f"{uid} · {link['reason']}")

    def compare_evidence(self, plan, shots):
        new = evidence_for(plan, shots, self.episode)
        for item in shots:
            uid = item["id"]
            if uid not in self.old:
                continue
            a, b = self.evidence[uid], new[uid]
            if a.get("master") and b.get("master") and a["master"] != b["master"]:
                self.flag(uid, "待确认", "剪辑文件摘要变更，复核交付版本及入出点")
            if a.get("source") and b.get("source") and a["source"] != b["source"] and (
                item.get("source") or plan.get("evidence", {}).get(uid, {}).get("source")
            ):
                self.flag(uid, "待确认", "源片摘要变化，核对当前用法")
                if item.get("src") == self.old[uid].get("src"):
                    self.replaced_sources.add(uid)
            if not ("inputs" in plan or "evidence" in plan):
                continue
            for side, end in enumerate(("head", "tail")):
                if a.get(end) != b.get(end):
                    self.changed_edges.add((uid,end))
                    reason = f"{uid} {'首' if side==0 else '尾'}帧的输入记录变化或缺失"
                    self.flag(uid, "核对接缝", reason)
                    self.seam(uid, side, reason)

    def compare(self, new, base):
        shots, voices = normalize(new)
        current = indexed(shots)
        self.order = list(current) + [k for k in self.old if k not in current]
        self.by_id.update(current)
        now = neighbors(list(current))
        self.compare_evidence(new, shots)
        for k in self.order:
            if k not in current:
                self.flag(k, "撤下", "新版剪辑表已移除此镜，保留原素材")
                self.propagate(k)
                continue
            if k not in self.old:
                self.flag(k, "新增", "新增剪辑位置，先查已有素材")
                self.propagate(k)
                continue
            a, b = self.old[k], current[k]
            if self.before[k] != now[k]:
                self.flag(k, "核对接缝", f"相邻镜头 {self.before[k]} → {now[k]}")
            fields = changed(a, b, VISUAL)
            for attr in changed(a, b, {"start","end"}):
                if all(v is None or isinstance(v, (int, float)) for v in (a.get(attr), b.get(attr))):
                    self.flag(k, "改时间码", "起止时间变化")
                else:
                    fields.append(attr)
            if fields:
                self.flag(k, "重做画面", "可见内容变化 " + "、".join(fields))
                self.propagate(k)
                for side, keys in enumerate(({"head","start","first_frame","start_pose"}, {"tail","end","last_frame","end_pose"})):
                    if set(fields) & keys:
                        self.seam(k, side, f"{k} 的{'首' if side == 0 else '尾'}帧变了")
                        self.changed_edges.add((k, ("head", "tail")[side]))
            if changed(a, b, {"src","ref","source","asset"}):
                self.flag(k, "待确认", "素材引用或来源变化，检查替换素材与入出点")
            if changed(a, b, {"desc","description","prompt","scene","requires","sets","speaker","listener"}):
                self.flag(k, "待确认", "分镜说明、状态或说话情境变化，复核可见差异")
            if changed(a, b, EDIT):
                self.flag(k, "重剪", "镜内时长、速度或素材取帧变化")
                self.seam(k, 0, f"{k} 的入出点需复核")
                self.seam(k, 1, f"{k} 的入出点需复核")
            if a.get("at") != b.get("at"):
                self.flag(k, "改时间码", "剪辑位置变化，顺移字幕、声音和标记")
            if changed(a, b, {"overlay","screen","ui"}):
                self.flag(k, "改合成", "画内文字或图层变化")
            if changed(a, b, {"caption","subtitle"}):
                self.flag(k, "改字幕", "字幕变化")
            if changed(a, b, {"fx","music","sound"}):
                self.flag(k, "改声音", "拟音、环境声或音乐变化")
            if changed(a, b, {"dialogue","voice","text","mode","onscreen"}):
                self.dialogue(k, k, "镜内台词变化", b)
                if self.speaking(k, a) and not self.speaking(k, b):
                    self.flag(k, "核对口型", "原出镜台词移至画外")
            known = VISUAL | EDIT | {"start","end","src","ref","source","asset","at","desc","description",
                "prompt","scene","requires","sets","speaker","listener","overlay","screen","ui","caption",
                "subtitle","fx","music","sound","dialogue","voice","text","mode","onscreen","id","transport","first","last",
                "count","master","decoded","edit"}
            unknown = changed(a, b, (a.keys() | b.keys()) - known)
            if unknown:
                self.flag(k, "待确认", "其他分镜字段变化 " + "、".join(unknown))
        self._continuity(shots)
        if "lines" not in new and self.voices:
            self.notes.append("新版未附录音表，未推断删除任何声音")
            voices = self.voices
        for name in sorted(self.voices.keys() | voices.keys()):
            old, fresh = self.voices.get(name), voices.get(name)
            if old == fresh:
                continue
            before = cue_targets(old, self.shots) if old else set()
            after = cue_targets(fresh, shots) if fresh else set()
            for k in sorted(before | after):
                if k not in current:
                    continue
                if k not in after:
                    self.flag(k, "重剪", f"移除或移走录音、字幕 {name}")
                    if self.speaking(k, old):
                        self.flag(k, "核对口型", f"原出镜台词 {name} 已移走")
                    continue
                if not old or k not in before:
                    self.dialogue(k, name, "新增或移入对白", fresh)
                elif changed(old, fresh, {"text", "actor", "voice", "mode", "wav", "onscreen", "speaker"}):
                    marks = (spoken(old.get("text")) == spoken(fresh.get("text")) and
                             not changed(old, fresh, {"actor","voice","mode","wav","onscreen","speaker"}))
                    if self._unchanged_part(k, name, old, fresh):
                        self.flag(k, "复听接点", f"同录音 {name} 其他句有变化，复听切口")
                        continue
                    self.dialogue(k, name, "录音内容或角色变化", fresh, marks)
                    if self.speaking(k, old) and not self.speaking(k, fresh):
                        self.flag(k, "核对口型", f"原出镜台词 {name} 移至画外")
                if old and changed(old, fresh, {"t","end","breaks","gain","length","align","play","lead","group"}):
                    self.flag(k, "改声音", f"重排 {name} 及字幕时间")
                if old and changed(old, fresh, {"listener","reactions","target"}):
                    for uid in {k, *old.get("reactions", []), *fresh.get("reactions", [])}:
                        self.flag(uid, "核对反应", f"{name} 的说话对象有变化")
        if "subs" in new and "subs" in base:
            self.captions(base["subs"], new["subs"], shots)

    def _unchanged_part(self, uid, name, old, fresh):
        # A single wav can span lines spoken on different cuts. Use the original subtitle cues
        # only if they correspond one-to-one and there is no other change to this recording.
        a, b = old.get("text"), fresh.get("text")
        if not isinstance(a, list) or not isinstance(b, list) or len(a) != len(b) or len(a) < 2:
            return False
        if changed(old, fresh, (old.keys() | fresh.keys()) - {"text"}):
            return False
        captions = [c for c in self.subs if c.get("role") == name]
        s = self.old[uid]
        if len(captions) != len(a) or "at" not in s or "n" not in s:
            return False
        if any(spoken(c["t"]) != spoken(x) for c, x in zip(captions, a)):
            return False
        return not any(x != y and s["at"]/24 < c["e"] and (s["at"]+s["n"])/24 > c["s"]
                       for c, x, y in zip(captions, a, b))

    def captions(self, old, new, shots):
        def groups(rows):
            out = defaultdict(list)
            for sub in rows:
                out[sub.get("role")].append(sub)
            return out
        left, right = groups(old), groups(new)
        for key in sorted(set(left) | set(right), key=str):
            if left[key] == right[key]:
                continue
            for group, other, timeline in ((left[key], right[key], self.shots), (right[key], left[key], shots)):
                for sub in group:
                    if sub in other and group.count(sub) == other.count(sub):
                        continue
                    targets = [s["id"] for s in timeline if "at" in s and "n" in s
                               and s["at"]/24 < sub["e"] and (s["at"]+s["n"])/24 > sub["s"]]
                    for k in targets:
                        self.flag(k, "改字幕", f"字幕 {key} 文本或时间变化")
                    if not targets:
                        self.notes.append(f"字幕 {key} 未能按时间定位，待确认")

    def _continuity(self, shots):
        def trace(seq):
            state, history = {}, {}
            for item in seq:
                history[item["id"]] = state.copy()
                state.update(item.get("sets", {}))
            return history
        old_states, states = trace(self.shots), trace(shots)
        for s in shots:
            k = s["id"]
            for obj, required in s.get("requires", {}).items():
                previous = old_states.get(k, {})
                before, after = previous.get(obj), states[k].get(obj)
                if after != required and (after != before or k not in self.old or (obj in previous) != (obj in states[k])
                                          or self.old[k].get("requires", {}).get(obj) != required):
                    self.flag(k, "核对连戏", f"{obj} 入镜需要 {required!r}，上游现为 {after!r}")
                elif k in self.old and obj in states[k] and before != after and required == after:
                    self.flag(k, "核对连戏", f"{obj} 从 {before!r} 变为 {after!r}，查实际画面")

    def result(self):
        rows = []
        recordings = defaultdict(list)
        for name, line in self.voices.items():
            for uid in cue_targets(line, self.shots):
                recordings[uid].append({f:line[f] for f in ("line","speaker","actor","mode","text","t","breaks","end") if f in line})
        for k in self.order:
            flags = dict(self.flags[k])
            s = self.by_id[k]
            if "重做画面" in flags:
                flags.pop("待确认", None)
                flags.pop("核对连戏", None)
            if "撤下" in flags:
                picture = "撤下"
            elif "新增" in flags:
                picture = "新增"
            elif "重做画面" in flags:
                picture = "重做"
            elif CHECKS.intersection(flags):
                picture = "待确认"
            else:
                picture = "复用"
            group = "待确认" if picture == "待确认" else ("需调整" if flags else "可沿用")
            original = self.old.get(k, {})
            evidence = {key:original[key] for key in ("ref","src","at","n","inFrame","outFrame","spans") if key in original}
            if self.evidence.get(k):
                evidence.update(self.evidence[k])
            if self.common[k]:
                evidence["共用"] = self.common[k]
            if recordings[k]:
                evidence["录音"] = recordings[k]
            rows.append({"id": k, "src": s.get("src"), "ref": s.get("ref"), "desc": s.get("desc",""),
                         "画面": picture, "结论": group, "原因": flags, "处理建议": self.options[k], "原镜证据": evidence})
        return {"章": self.episode, "统计": dict(Counter(r["画面"] for r in rows)),
                "变更": self.events, "提示": list(dict.fromkeys(self.notes)), "镜头": rows}

def snapshot(root, ep, draft=None):
    where = root / ".raw_assets" / f"novel-video-{ep}" / "cut"
    old = read_json(where / "timing.json")
    published = read_json(where / "delivery.json")
    shots, _ = normalize(old)
    matching = indexed(published["edit"])
    if list(matching) != [s["id"] for s in shots]:
        raise ValueError("成片与剪辑表镜号或顺序不符，先查明稿次")
    evidence = evidence_for(published, published["edit"], ep)
    for s in shots:
        done = matching[s["id"]]
        if any(done.get(key) != val for key, val in s.items()):
            raise ValueError("成片与剪辑表不符，检查 " + s["id"])
        if not done.get("source") or not done.get("master"):
            raise ValueError("交付摘要缺失，检查 " + s["id"])
        if s.get("src") and not {"head","tail"} <= evidence[s["id"]].keys():
            raise ValueError("首尾图记录不全，检查 " + s["id"])
    file, title, paragraphs = get_chapter(root, ep, draft)
    path = root / "novel" / "video" / ep / "分镜.md"
    scenes = bind_scenes(path, published.get("marks", []), shots)
    return {"chapter": ep, "title": title, "source": file, "film": published["film"], "scenes": scenes,
            "film_sha256": published["sha256"], "paragraphs": [
                {"id": f"p{i:03d}", "text": text, "shots": []}
                for i, text in enumerate(paragraphs, 1)],
            "links": [], "facts": [], "evidence": evidence,
            "shots": shots, "lines": old.get("lines", []), "subs": old.get("subs", [])}


def shared(reviews):
    edges, media = defaultdict(list), defaultdict(list)
    for ep, review in reviews.items():
        for k, item in review.evidence.items():
            if item.get("source"):
                media[item["source"]].append((ep, k))
            for side in ("head", "tail"):
                if item.get(side):
                    edges[item[side]].append((ep, k, side))
    for group in media.values():
        for ep, k in group:
            for target, other in group:
                if (target, other) != (ep, k):
                    reviews[ep].common[k].append(f"同源 {target + '/' if target else ''}{other}")
    for group in edges.values():
        for ep, k, side in group:
            for target, other, label in group:
                if (target, other) != (ep, k):
                    reviews[ep].common[k].append(f"{side} = {target + '/' if target else ''}{other}.{label}")
    for ep, review in reviews.items():
        prefix = ep + "/" if ep else ""
        for k, side in sorted(review.changed_edges):
            h = review.evidence.get(k, {}).get(side)
            for target, uid, label in edges.get(h, []):
                if (target, uid) != (ep, k):
                    reviews[target].flag(uid, "核对接缝", f"与 {prefix}{k} 共用{'首' if label=='head' else '尾'}图")
        for k in review.order:
            uid = review.evidence.get(k, {}).get("source")
            if "重做画面" in review.flags[k] or k in review.replaced_sources:
                for target, other in media.get(uid, []):
                    if (target, other) == (ep, k):
                        continue
                    if k in review.replaced_sources:
                        reviews[target].flag(other, "核对连戏", f"{prefix}{k} 的源片指纹变更，同源素材需复核")
                    else:
                        review.notes.append(f"{k} 与 {target + '/' if target else ''}{other} 同源。只改本镜时保留原片，勿覆盖其他用法")


def project(root, args):
    data = root / "novel" / "分镜索引"
    plans = {f.stem: read_json(f) for f in sorted(data.glob("[0-9]*.json")) if f.stem.isdigit()}
    if args.chapter and args.chapter not in plans:
        raise ValueError(f"第 {args.chapter} 章没有已登记的分镜索引，先做文字分镜，不能判为可直接复用")
    if not plans:
        raise ValueError("未找到 novel/分镜索引，请从项目根目录运行或提供 --root")
    reviews = {}
    for ep, plan in plans.items():
        verify_index(plan, ep)
        reviews[ep] = Review(plan, ep)
    for ep, plan in plans.items():
        if args.chapter and ep != args.chapter:
            reviews[ep].notes.append("只列跨章关联镜头，其余未检查")
            continue
        r = reviews[ep]
        r.revision = plan.get("revision", "工作稿")
        where = root / ".raw_assets" / f"novel-video-{ep}" / "cut"
        timeline = Path(args.timeline) if args.timeline else where / "timing.json"
        if timeline.is_file():
            r.compare(read_json(timeline), plan)
        elif args.timeline:
            raise ValueError(f"没有找到剪辑表 {args.timeline}")
        else:
            r.notes.append("本地剪辑表缺失，本次只按已登记材料比对")
        current = where / "delivery.json"
        latest = {}
        if current.is_file():
            delivery = read_json(current)
            if delivery.get("sha256") != plan.get("film_sha256"):
                r.notes.append("当前交付版本与索引不同，需核对交付稿次，不能自动更新基准")
            latest = indexed(delivery["edit"])
            r.compare_evidence(delivery, delivery["edit"])
            for uid in r.evidence:
                if uid not in latest:
                    r.flag(uid, "待确认", "当前合片记录缺少原剪辑镜号")
        else:
            r.notes.append("缺少合片记录，使用索引中的历史对应关系")
        checked = 0
        for uid in r.old:
            cut = where / (uid + ".mp4")
            if not cut.is_file() or not cut.stat().st_size:
                r.flag(uid, "缺素材", "独立剪辑文件缺失，查源片、合成工程或正片")
            elif args.verify_media:
                sha = latest.get(uid, {}).get("master")
                if not sha:
                    r.flag(uid, "待确认", "无法核验独立剪辑摘要")
                elif file_digest(cut) != sha:
                    r.flag(uid, "待确认", "独立剪辑与交付记录的 SHA-256 不同，复核文件")
                else:
                    checked += 1
        if args.verify_media:
            r.notes.append(f"独立剪辑摘要核对一致 {checked}/{len(r.old)}")
        video = root / "novel" / "video" / ep
        board = Path(args.storyboard) if args.storyboard else video / "分镜.md"
        if args.storyboard or (board.is_file() and plan.get("scenes")):
            compare_scenes(r, plan.get("scenes", []), read_scenes(board))
        elif plan.get("scenes"):
            r.notes.append("未找到分镜表，未检查场次说明")
        srt = Path(args.srt) if args.srt else video / "中文字幕.srt"
        if args.srt or srt.is_file():
            r.captions(baseline_srt(plan.get("subs", [])), read_srt(srt), r.shots)
        else:
            r.notes.append("未找到外置字幕，未检查该轨")
        file, title, paragraphs = get_chapter(root, ep, args.draft, plan["source"])
        r.notes.append(f"{file} · 对照 {r.revision}")
        if title and title != plan["title"]:
            r.flag("title" if "title" in r.old else next(iter(r.old)), "改合成", f"章名 {plan['title']} → {title}")
        for old, new in args.replace:
            body = "\n\n".join(paragraphs)
            if not old or body.count(old) != 1:
                raise ValueError("指定原句没有唯一命中。请带上前后文或提供完整章节")
            paragraphs = [v.strip() for v in body.replace(old, new, 1).split("\n\n") if v.strip()]
        if args.replace:
            r.notes.append("仅在内存中模拟改稿，未修改原文")
        compare_text(r, plan, paragraphs)
    for ep, r in reviews.items():
        for ref, action, why, option in r.cross:
            target, k = ref.split("/", 1)
            if target in reviews:
                reviews[target].refer(k, action, f"{ep}/{why}", option)
            else:
                r.notes.append(f"关联 {ref} 尚无基准，待确认 · {why}")
    shared(reviews)
    result = []
    for ep, r in reviews.items():
        if args.chapter and ep != args.chapter:
            r.order = [k for k in r.order if r.flags.get(k)]
            if not r.order:
                continue
        result.append(r.result())
    return result


def excerpt(old, new, limit=88):
    start = 0
    while start < min(len(old), len(new)) and old[start] == new[start]:
        start += 1
    offset = max(0, start-18) if max(len(old),len(new)) > limit else 0
    def clip(t):
        return ("…" if offset else "") + t[offset:offset+limit] + ("…" if len(t) > offset+limit else "")
    return clip(old), clip(new)


def summary(result, all_rows):
    for report in result:
        ep = report["章"]
        print(f"## {('第 '+ep+' 章') if ep else '分镜'} · 共 {len(report['镜头'])} 镜")
        print("　".join(("画面需改" if k == "重做" else k)+" "+str(v) for k, v in report["统计"].items()))
        if "重做" in report["统计"]:
            print("画面需改含撤镜、裁切、换底图和局部修画，重拍数量需另判。")
        for note in report["提示"]:
            print("- " + note)
        for change in report["变更"]:
            a, b = excerpt(change["旧"], change["新"])
            if change["类型"] == "移动":
                print(f"- {change['位置']} 移至新段 {change['新序']}　{a}")
            else:
                print(f"- {change['位置']} {change['类型']}　{a} → {b}")
        if report["变更"]:
            print("加 --json 查看完整段落、取帧、录音与共用素材。")
        for group in ("需调整", "待确认", "可沿用"):
            rows = [r for r in report["镜头"] if r["结论"] == group]
            if not rows:
                continue
            if group == "可沿用" and not all_rows:
                print(f"\n另有 {len(rows)} 镜无改动依据。加 --all 查看完整清单。")
                continue
            print(f"\n### {group} · {len(rows)} 镜")
            for s in rows:
                src = s["src"] or s["ref"]
                label = s["id"] + (f" ({src})" if src else "")
                reasons = defaultdict(list)
                for kind, notes in s["原因"].items():
                    for why in notes:
                        reasons[why].append("可见冲突" if kind == "重做画面" else kind)
                desc = "。".join("、".join(kinds)+" · "+why for why, kinds in reasons.items())
                picture = "需改" if s["画面"] == "重做" else s["画面"]
                print(f"- {label}　画面{picture}　{desc or s['desc']}")
                for option in s["处理建议"]:
                    print("  " + option)
        print()


def main():
    p = argparse.ArgumentParser(description="Wandan 改稿影响检查，只读，不启动任何制作程序")
    p.add_argument("--root", type=Path, default=Path.cwd())
    p.add_argument("--chapter", type=int)
    p.add_argument("--draft", help="替代当前正文的 Markdown 路径，- 从标准输入读取完整章节")
    p.add_argument("--replace", nargs=2, action="append", default=[], metavar=("原句", "新句"), help="在内存中模拟唯一句子的变动，可重复")
    p.add_argument("--timeline", help="替代当前 timing.json 的新版剪辑表")
    p.add_argument("--storyboard", help="替代本章发布目录里的分镜.md 场次表")
    p.add_argument("--srt", help="替代本章发布目录里的中文字幕.srt")
    p.add_argument("--before", help="独立对照，旧分镜 JSON")
    p.add_argument("--after", help="独立对照，新分镜 JSON")
    p.add_argument("--snapshot", action="store_true", help="只打印待校对的基准草稿，不写文件")
    p.add_argument("--verify-media", action="store_true", help="逐一读取独立剪辑，核对合片记录里的 SHA-256")
    p.add_argument("--json", action="store_true")
    p.add_argument("--affected", action="store_true", help="JSON 只展开受影响的镜头，统计仍为原范围")
    p.add_argument("--all", action="store_true", help="列出可沿用镜头的描述与源号")
    args = p.parse_args()
    if args.chapter is not None:
        if args.chapter <= 0:
            p.error("--chapter 须为正整数")
        args.chapter = f"{args.chapter:02d}"
    if args.affected and (not args.json or args.snapshot or args.all):
        p.error("--affected 配合 --json 单独使用，不用于 --snapshot 或 --all")
    if bool(args.before) != bool(args.after):
        p.error("--before 和 --after 需成对使用")
    if (args.draft or args.timeline or args.snapshot or args.replace or args.storyboard or args.srt) and not args.chapter:
        p.error("指定正文、时间轴或基准草稿时请给 --chapter")
    if args.verify_media and (args.before or args.snapshot):
        p.error("--verify-media 仅用于项目章节比对")
    if args.before and args.chapter:
        p.error("独立分镜对照与项目章节比对分开运行")
    if args.snapshot:
        if args.timeline or args.replace or args.draft == "-" or args.srt or args.storyboard:
            p.error("基准草稿只从本地稿件和现有合片记录提取")
        print(json.dumps(snapshot(args.root, args.chapter, args.draft), ensure_ascii=False))
        return
    if args.before:
        old, new = read_json(args.before), read_json(args.after)
        if old.get("chapter") and new.get("chapter") and old["chapter"] != new["chapter"]:
            raise ValueError("两份分镜的章节号不同")
        review = Review(old, str(old.get("chapter", "")))
        review.compare(new, old)
        shared({review.episode: review})
        result = [review.result()]
    else:
        result = project(args.root, args)
    if args.json:
        if args.affected:
            for report in result:
                report["镜头"] = [row for row in report["镜头"] if row["结论"] != "可沿用"]
        print(json.dumps(result, ensure_ascii=False, indent=2))
    else:
        summary(result, args.all)


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, KeyError, TypeError, AttributeError) as error:
        raise SystemExit(f"未能可靠比对 · {error}") from None
