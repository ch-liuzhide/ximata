"""Assemble the director's cuts from the same manuscript and scene notes as Studio."""
from __future__ import annotations

import json
from pathlib import Path

import draft
from display_names import resolve_names


def cut_data(story, target):
    data = json.loads((draft.ROOT / "shorts.json").read_text(encoding="utf-8"))
    resolve_names({"characters": {}}, data["cuts"], target)
    lines = {n["id"]: n for ch in story["chapters"] for n in ch["nodes"]}
    cast = story["manifest"]["characters"]
    used = {}
    ids = set()
    for cut in data["cuts"]:
        choice = lines.get(cut["decision"], {})
        if not cut["shots"] or cut["id"] in ids or not choice.get("choices"):
            raise ValueError(f"请检查短剧的编号、分镜和互动入口 {cut['id']}")
        ids.add(cut["id"])
        cut["options"] = [c["label"] for c in choice["choices"]]
        cut["duration"] = 0
        for shot in cut["shots"]:
            keys = shot.pop("nodes")
            if (not isinstance(shot["seconds"], int) or shot["seconds"] < 1 or not shot["cue"].strip()
                    or not keys or any(key not in lines for key in keys)):
                raise ValueError(f"请检查短剧的时长、动作和台词编号 {cut['id']} / {keys}")
            scenes = {story["sceneByNode"][key] for key in keys}
            if len(scenes) != 1:
                raise ValueError(f"换景时请拆镜 {cut['id']} / {keys}")
            sid = scenes.pop()
            used[sid] = story["scenes"][sid]
            shot["scene"] = sid
            shot["lines"] = [
                dict(id=key, who=cast[lines[key]["speaker"]]["displayName"],
                     silent=lines[key]["speaker"] == "narrator", text=lines[key]["text"])
                for key in keys
            ]
            cut["duration"] += shot["seconds"]
    return dict(**data, scenes=used, target=target)


def shorts_html(target="web", *, story=None, offline=False):
    if story is None:
        story = draft.reading_data(target)
    data = cut_data(story, target)
    data["offline"] = offline
    payload = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    template = (Path(__file__).resolve().parents[1] / "web" / "shorts.html").read_text(encoding="utf-8")
    return template.replace("<!--sequence-->", '<script id="cuts" type="application/json">' + payload + '</script>')
