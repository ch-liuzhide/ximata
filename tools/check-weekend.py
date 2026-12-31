"""Reproducible single-playthrough estimates on the playable Web script."""
from collections import Counter
from functools import cache
from pathlib import Path
from random import Random
from statistics import median
import json
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "studio/server"))
from display_names import resolve_names
from story_rules import check_transitions, linear_target

SAMPLES = 4000
# Reading time informs pacing reviews. It is not a pass/fail criterion.
SHORT_ROUTE_MINUTES = 228
LONG_ROUTE_MINUTES = 252
rng = Random(1704)


def read(name):
    return json.loads((ROOT / "scripts" / name).read_text(encoding="utf8"))


manifest = read("manifest.json")
if not manifest["chapters"]:
    print("暂无可供测算的剧本。")
    sys.exit(0)
chapters = [read(c["file"]) for c in manifest["chapters"]]
resolve_names(manifest, chapters, "web")
nodes = {n["id"]: n for ch in chapters for n in ch["nodes"]}
cast = list(manifest["initialStats"]["affection"])
start = manifest["chapters"][0]["entryNode"]
endings = manifest["endings"]
gates = Counter()
passes = Counter()
seen = set()
witness = set()
flags_in, flags_out = set(), set()


def options(n):
    return n.get("choices") or n.get("promptChallenge", {}).get("tags", [])


@cache
def early_ending(key):
    """Follow a fixed farewell, stopping at the first choice or conditional jump."""
    visited = set()
    while key not in visited:
        visited.add(key)
        n = nodes[key]
        if "next" not in n or n.get("nextIf"):
            ending = n.get("endingId", "")
            return ending if ending.startswith("BE-") else None
        key = n["next"]
    raise AssertionError(("循环跳转", key))


def early(a):
    return early_ending(a["next"])


def eligible(a, stats, flags):
    cond = a.get("condition", {})
    return (not a.get("disabled")
            and stats["compute"] >= cond.get("minCompute", 0)
            and stats["sanity"] >= cond.get("minSanity", 0)
            and all(stats[k] >= v for k, v in cond.get("minAffection", {}).items())
            and all(f in flags for f in cond.get("requiredFlags", []))
            and ("minTotalAffection" not in cond or sum(stats[k] for k in cast) >= cond["minTotalAffection"]))


def apply(effect, stats, flags):
    flags.update(effect.get("flags", []))
    for k in ("compute", "sanity"):
        if k in effect:
            stats[k] = max(0, min(100, stats[k] + effect[k]))
    for k, delta in effect.get("affection", {}).items():
        assert k in cast and abs(delta) <= 5
        stats[k] = max(0, min(100, stats[k] + delta))


# Collapse linear stretches once. Count every line, but never an unselected branch.
stretches = {}
for nid, n in nodes.items():
    check_transitions(n)
    assert sum(bool(n.get(k)) for k in ("choices", "promptChallenge", "next", "endingId")) == 1, nid
    opts = options(n)
    if opts:
        assert any(not a.get("condition") and not a.get("disabled") and not early(a) for a in opts), nid
    for a in [n, *opts]:
        flags_out.update(a.get("effects", {}).get("flags", []))
        flags_in.update(a.get("condition", {}).get("requiredFlags", []))
    for rule in n.get("nextIf", []):
        flags_in.update(rule["flags"])
assert flags_in == flags_out, flags_in ^ flags_out


def stretch(key):
    if key not in stretches:
        visited, effects, size = set(), [], 0
        n = nodes[key]
        while True:
            assert n["id"] not in visited, key
            visited.add(n["id"])
            size += len(n["text"])
            if n.get("effects") and n["id"] != start:
                effects.append(n["effects"])
            if "next" not in n or n.get("nextIf"):
                break
            n = nodes[n["next"]]
        seen.update(visited)
        stretches[key] = (n, size, len(visited), effects)
    return stretches[key]


def walk(strategy="random", preferred=None, favor=None):
    initial = manifest["initialStats"]
    stats = dict(initial["affection"], compute=initial["compute"], sanity=initial["sanity"])
    flags = set()
    key = start
    chars, beats, choices = 0, 0, 0
    minimum = [100, 100]
    while True:
        n, length, count, effects = stretch(key)
        chars += length
        beats += count
        assert beats <= len(nodes) + 10, key
        for effect in effects:
            apply(effect, stats, flags)
        for i, k in enumerate(("compute", "sanity")):
            minimum[i] = min(minimum[i], stats[k])
        if n.get("endingId"):
            witness.add(n["endingId"])
            return (chars, beats, choices, *minimum, stats["compute"], stats["sanity"],
                    max(stats[k] for k in cast), n["endingId"])
        if n.get("nextIf"):
            key = linear_target(n, flags)
            continue
        choices += 1
        opts = [a for a in options(n) if eligible(a, stats, flags)]
        for a in opts:
            if early(a):
                warning = a.get("tag", "") + a.get("preview", "")
                ending = early(a)
                assert "提前结束" in warning or "提前结局" in warning, (n["id"], warning)
                visible = a.get("label", "") + warning
                assert ending not in visible and endings[ending]["title"] not in visible, n["id"]
                # Validate and count the whole farewell separately from full-length runs.
                last, *_ = stretch(a["next"])
                assert last["endingId"] == ending
                witness.add(ending)
        opts = [a for a in opts if not early(a)]
        assert opts, n["id"]
        if strategy == "random":
            for a in options(n):
                for cond in ("minCompute", "minSanity"):
                    if cond in a.get("condition", {}):
                        gates[n["id"]] += 1
                        passes[n["id"]] += int(a in opts)
        if strategy in cast or strategy == "balanced":
            def priority(a):
                aff = a.get("effects", {}).get("affection", {})
                if strategy == "balanced":
                    return tuple(sorted(stats[k]+aff.get(k, 0) for k in cast))
                return aff.get(strategy, 0)
            a = max(opts, key=priority)
        else:
            if preferred is not None:
                opts = [a for a in opts if a["next"] in preferred] or opts
            if favor:
                # Shared scenes connect every route in the graph. Build affection
                # through actual choices before attempting a gated reunion.
                points = [a.get("effects", {}).get("affection", {}).get(favor, 0) for a in opts]
                best = max(points)
                opts = [a for a, score in zip(opts, points) if score == best]
            a = rng.choice(opts)
        if a.get("replyText"):
            chars += len(a["replyText"])
            beats += 1
        apply(a.get("effects", {}), stats, flags)
        key = a["next"]


def minutes(row, rate=250):
    chars, beats, choices = row[:3]
    return chars / rate + (beats + 12 * choices) / 60


def span(values):
    v = sorted(values)
    return " / ".join(f"{x:g}" for x in (round(v[0], 1), round(median(v), 1), round(v[-1], 1)))


def resource_floor(key, threshold):
    # Ignore other prerequisites conservatively. Keep every reachable value of this
    # meter at each node, so a cheap route cannot hide a costly alternate route.
    floor = manifest["initialStats"][key]
    pending = [(start, floor)]
    checked = set()
    while pending:
        nid, value = pending.pop()
        if (nid, value) in checked:
            continue
        checked.add((nid, value))
        n = nodes[nid]
        if nid != start:
            value = min(100, value + n.get("effects", {}).get(key, 0))
        floor = min(floor, value)
        if n.get("endingId"):
            continue
        for a in options(n) or [{"next": n["next"]}, *n.get("nextIf", [])]:
            if a.get("disabled") or early(a) or value < a.get("condition", {}).get(threshold, 0):
                continue
            after = min(100, value + a.get("effects", {}).get(key, 0))
            floor = min(floor, after)
            pending.append((a["next"], after))
    return floor


def cover_rare_routes():
    """Supplement the fixed sample with real walks aimed at still-unseen nodes."""
    outstanding = set(nodes) - seen
    if not outstanding:
        return
    parents = {k: set() for k in nodes}
    for nid, n in nodes.items():
        for edge in [n, *options(n), *n.get("nextIf", [])]:
            if "next" in edge and not edge.get("disabled"):
                parents[edge["next"]].add(nid)
    count = 0
    shorter = longer = 0
    for target in nodes:
        if target in seen:
            continue
        # This search only guides choices. walk() still evaluates every gate and effect.
        ancestors = {target}
        pending = [target]
        while pending:
            for p in parents[pending.pop()] - ancestors:
                ancestors.add(p)
                pending.append(p)
        route = next((ch["id"].partition("_")[2] for ch in manifest["chapters"]
                      if ch["entryNode"].partition("_")[0] == target.partition("_")[0]), "")
        for attempt in range(SAMPLES):
            # Alternate with unbiased ties/choices so that friend routes stay reachable.
            favor = route if route in cast and attempt % 2 == 0 else None
            row = walk("coverage", ancestors, favor)
            count += 1
            duration = minutes(row)
            assert row[-2] < 100, (target, row)
            shorter += duration < SHORT_ROUTE_MINUTES
            longer += duration > LONG_ROUTE_MINUTES
            if target in seen:
                break
        else:
            raise AssertionError(("定向实走未能到达", target, set(nodes) - seen))
    print("定向补跑", count, "条，另覆盖", len(outstanding), "个节点，不计入随机样本")
    print("补跑时长参考，短于", SHORT_ROUTE_MINUTES, "分钟", shorter, "条，超过", LONG_ROUTE_MINUTES, "分钟", longer, "条")


if __name__ == "__main__":
    runs = [walk() for _ in range(SAMPLES)]
    print("完整路线", SAMPLES, "条，以下均为最小 / 中位 / 最大")
    for i, title in enumerate("正文 拍数 选择 途中最低算力 途中最低心态 终局算力 终局心态 最高好感".split()):
        print(title, span(r[i] for r in runs))
    for speed in (200, 250, 300):
        print(speed, "字符/分钟", span(minutes(r, speed) for r in runs))
    shorter = Counter(r[-1] for r in runs if minutes(r) < SHORT_ROUTE_MINUTES)
    longer = Counter(r[-1] for r in runs if minutes(r) > LONG_ROUTE_MINUTES)
    print("时长参考，短于", SHORT_ROUTE_MINUTES, "分钟", sum(shorter.values()), "条", dict(shorter))
    print("时长参考，超过", LONG_ROUTE_MINUTES, "分钟", sum(longer.values()), "条", dict(longer))
    print("资源门槛通过率", {k: round(100 * passes[k]/gates[k], 1) for k in gates})
    for style in [*cast, "balanced"]:
        result = walk(style)
        print(style, result[-1], "最高好感", result[-2], "预计分钟", round(minutes(result), 1))
    cover_rare_routes()
    print("结局", len(witness), "节点", len(seen), "/", len(nodes), "跨段记忆", len(flags_in))
    for key, threshold in [("compute", "minCompute"), ("sanity", "minSanity")]:
        floor = resource_floor(key, threshold)
        print(key, "保守下界", floor)
        assert floor > 0
    assert max(r[-2] for r in runs) < 100
    assert all(0 < passes[k] < gates[k] for k in gates), gates
    assert witness == set(endings) and seen == set(nodes), (set(endings)-witness, set(nodes)-seen)
