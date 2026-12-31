"""Read the scene table and external subtitles alongside a published episode."""
import re

from manuscript import norm


SCENE = re.compile(r"^\|\s*(\d+:\d\d)\s*\|\s*([^|]+?)\s*\|\s*(.+?)\s*\|\s*$", re.M)


def read_scenes(path):
    text = path.read_text(encoding="utf-8-sig")
    rows = [{"time": t, "title": name.strip(), "text": detail.strip()} for t, name, detail in SCENE.findall(text)]
    if not rows:
        raise ValueError(f"{path} 未找到含入点、场次、镜头与声音的分镜表")
    return rows


def bind_scenes(path, marks, shots):
    if not path.is_file():
        return []
    rows = read_scenes(path)
    if len(rows) != len(marks):
        raise ValueError("场次数与成片记录不符，先核对分镜稿次")
    for i, (row, mark) in enumerate(zip(rows, marks)):
        if norm(row["title"]) != norm(mark["title"]):
            raise ValueError(f"场名与成片标记不符，查 {row['title']}")
        end = marks[i+1]["frame"] if i+1 < len(marks) else float("inf")
        row["shots"] = [s["id"] for s in shots if mark["frame"] <= s["at"] < end]
        if not row["shots"]:
            raise ValueError(f"找不到场次对应的镜头 {row['title']}")
    return rows


def compare_scenes(review, old, new):
    if not old:
        raise ValueError("该基准尚未登记场次，不能对照文字分镜")
    unmatched = set(range(len(old)))
    mapping = {}
    # Do not identify a moved scene by the old timestamp.
    for key in ("title", "text"):
        for j, item in enumerate(new):
            if j in mapping:
                continue
            choices = [i for i in unmatched if norm(old[i][key]) == norm(item[key])]
            if len(choices) == 1:
                i = choices[0]
                mapping[j] = i
                unmatched.remove(i)
    for j in range(len(new)):
        if j not in mapping and j in unmatched and len(old) == len(new):
            mapping[j] = j
            unmatched.remove(j)

    def log(a, b, kind, ids):
        def fmt(row):
            return " ".join(row[k] for k in ("time","title","text")) if row else ""
        review.events.append({"位置":"分镜表", "类型":kind, "新":fmt(b), "旧":fmt(a), "关联":list(ids)})

    for i in sorted(unmatched):
        row = old[i]
        log(row, None, "场次未匹配", row["shots"])
        for uid in row["shots"]:
            review.flag(uid, "待确认", f"原场次「{row['title']}」缺失或更名，核对是否保留")
    order = [mapping.get(j) for j in range(len(new))]
    for j, row in enumerate(new):
        if j not in mapping:
            log(None, row, "新增或未匹配场次", [])
            review.notes.append(f"核对新场次「{row['title']}」的可借镜头与前后接点")
            continue
        i = mapping[j]
        src = old[i]
        ids = src["shots"]
        if norm(src["text"]) != norm(row["text"]):
            log(src, row, "场次说明改写", ids)
            for uid in ids:
                review.flag(uid, "待确认", f"「{src['title']}」场次说明变了，按动作和台词缩小范围")
        elif (src["time"], src["title"]) != (row["time"], row["title"]):
            log(src, row, "场次标记变化", [ids[0]])
            review.flag(ids[0], "核对章节标记", "检查播放页的场次名称和入点")
        if (i-1 if i else None) != (order[j-1] if j else None) or (j and order[j-1] is None):
            review.flag(ids[0], "核对接缝", "分镜表中本场的前一场变化")
        if (i+1 if i+1 < len(old) else None) != (order[j+1] if j+1 < len(new) else None) or (j+1 < len(new) and order[j+1] is None):
            review.flag(ids[-1], "核对接缝", "分镜表中本场的后一场变化")


def read_srt(path):
    def seconds(t):
        h, m, s, ms = map(int, re.split("[:,.]", t.strip()))
        return round(3600*h + 60*m + s + ms/1000, 3)
    rows = []
    for block in re.split(r"\n[ \t]*\n", path.read_text(encoding="utf-8-sig").strip()):
        number, time, *lines = block.splitlines()
        start, end = map(seconds, time.split("-->"))
        if not number.isdigit() or not lines or start >= end:
            raise ValueError(f"无效字幕 {number}")
        rows.append({"s":start, "e":end, "t":"\n".join(lines), "role":"外置字幕"})
    return rows


def baseline_srt(rows):
    return [{"s":round(row["s"], 3), "e":round(row["e"], 3), "t":row["t"], "role":"外置字幕"}
            for row in rows]
