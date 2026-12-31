"""Single-source Studio editing, background continuity and portable reading."""
from __future__ import annotations

import base64
import hashlib
import json
import os
import re
from collections import deque
from pathlib import Path
from tempfile import NamedTemporaryFile
from threading import RLock

from config import PROJECT_ROOT
from display_names import read_names, resolve_names
from story_rules import check_text, check_transitions

ROOT = PROJECT_ROOT / "scripts"
ART = PROJECT_ROOT / "docs" / "prompts" / "scenes.json"
_LOCK = RLock()


class ChangedOnDisk(ValueError):
    pass


def has_story():
    manifest, _ = _read(ROOT / "manifest.json")
    return bool(manifest["chapters"])


def _read(path: Path):
    raw = path.read_bytes()
    return json.loads(raw), hashlib.sha256(raw).hexdigest()


def _path(entry):
    name = entry["file"]
    if Path(name).name != name or not name.endswith(".json"):
        raise ValueError("章节文件名无效")
    return ROOT / name


def cover_scenes(manifest: dict, chapters: list, art: dict) -> dict:
    """Follow actual links, including both sides of forks, never array order."""
    if not chapters:
        if manifest["chapters"] or manifest["endings"] or manifest["highlights"] or art["scenes"]:
            raise ValueError("空稿不能包含章节、结局、回顾或分场")
        return {}
    nodes = {}
    starts = {}
    for chapter in chapters:
        for node in chapter["nodes"]:
            check_transitions(node)
            if node["id"] in nodes:
                raise ValueError(f"节点 ID 重复 {node['id']}")
            nodes[node["id"]] = node
    scene_ids = set()
    for scene in art["scenes"]:
        sid = scene["id"]
        if (sid in scene_ids or scene["bg"] not in art["plates"] or not scene["starts"]
                or not all(scene.get(k, "").strip() for k in ("title", "description", "dressing", "overlay"))):
            raise ValueError(f"背景资料错误 {sid}")
        scene_ids.add(sid)
        for nid in scene["starts"]:
            if nid not in nodes or nid in starts:
                raise ValueError(f"检查背景入口 {sid} / {nid}")
            if nodes[nid].get("anchors", {}).get("bg") != scene["bg"]:
                raise ValueError(f"入口背景与分场不符 {sid} / {nid}")
            starts[nid] = sid
    mapping = {}
    queue = deque([(manifest["chapters"][0]["entryNode"], None)])
    while queue:
        nid, previous = queue.popleft()
        if nid not in starts and nodes.get(nid, {}).get("anchors", {}).get("bg"):
            raise ValueError(f"切换背景时请标记分场入口 {nid}")
        sid = starts.get(nid, previous)
        if not sid or nid not in nodes:
            raise ValueError(f"节点或背景缺失 {nid}")
        if nid in mapping:
            if mapping[nid] != sid:
                raise ValueError(f"{nid} 汇合时背景不一致，请标记分场入口")
            continue
        mapping[nid] = sid
        node = nodes[nid]
        if node.get("endingId"):
            if node["endingId"] not in manifest["endings"]:
                raise ValueError(f"结局缺失 {nid}")
            continue
        paths = node.get("choices") or node.get("promptChallenge", {}).get("tags") or [node, *node.get("nextIf", [])]
        if not any(not o.get("condition") and not o.get("disabled") for o in paths):
            raise ValueError(f"{nid} 需要一条无门槛去向")
        for option in paths:
            if option.get("next") not in nodes:
                raise ValueError(f"{nid} 找不到去向 {option.get('next')}")
            queue.append((option["next"], sid))
    if len(mapping) != len(nodes):
        raise ValueError(f"找不到到达 {next(k for k in nodes if k not in mapping)} 的路径")
    return mapping


def prompt(art, scene):
    plate = art["plates"][scene["bg"]]
    return "\n".join([art["style"], scene.get("camera", plate["camera"]),
                      scene.get("light", plate["light"]), scene["dressing"],
                      art["space"], art["avoid"]])


def read_draft():
    with _LOCK:
        manifest, _ = _read(ROOT / "manifest.json")
        art, art_revision = _read(ART)
        chapters, revisions = [], {}
        for entry in manifest["chapters"]:
            chapter, revision = _read(_path(entry))
            if chapter["chapterId"] != entry["id"]:
                raise ValueError(f"章节不匹配 {entry['id']}")
            chapters.append(chapter)
            revisions[entry["id"]] = revision
    mapping = cover_scenes(manifest, chapters, art)
    return dict(manifest=manifest, chapters=chapters, art=art, sceneByNode=mapping,
                hasShorts=bool(chapters) and (ROOT / "shorts.json").is_file(),
                revisions=revisions, artRevision=art_revision, names=read_names())


def _text(value, max_length=300):
    if not isinstance(value, str) or not value.strip() or len(value.strip()) > max_length:
        raise ValueError(f"请填写 1 至 {max_length} 个字符")
    value = value.strip()
    names = read_names()
    for cid in re.findall(r"\{\{([a-z0-9_-]+)\}\}", value):
        if cid not in names:
            raise ValueError(f"未登记的角色 {cid}")
    plain = re.sub(r"\{\{[a-z0-9_-]+\}\}", "", value)
    if "{{" in plain or "}}" in plain:
        raise ValueError("角色引用不完整")
    return value


def _commit(path, data, revision):
    payload = (json.dumps(data, indent=2, ensure_ascii=False) + "\n").encode()
    with NamedTemporaryFile(dir=path.parent, prefix=".edit-", delete=False) as tmp:
        temp_path = Path(tmp.name)
        tmp.write(payload)
    try:
        if _read(path)[1] != revision:
            raise ChangedOnDisk("文件已经更新。请先复制你的修改，再刷新核对。")
        temp_path.chmod(path.stat().st_mode & 0o777)
        os.replace(temp_path, path)
    finally:
        temp_path.unlink(missing_ok=True)
    return hashlib.sha256(payload).hexdigest()


def save_edit(change):
    """Allow text changes only. IDs, branch links and effects come from disk."""
    with _LOCK:
        if not has_story():
            raise ChangedOnDisk("暂无剧本，请刷新工作台查看背景设定。")
        is_art = change.get("kind") == "scene"
        if is_art:
            path = ART
        elif change.get("kind") == "line":
            manifest, _ = _read(ROOT / "manifest.json")
            entry = next((e for e in manifest["chapters"] if e["id"] == change.get("chapter")), None)
            if not entry:
                raise ValueError("未找到章节")
            path = _path(entry)
        else:
            raise ValueError("不支持的编辑类型")
        data, revision = _read(path)
        if change.get("revision") != revision:
            raise ChangedOnDisk("磁盘上的稿件已更新。你的修改仍在输入框中，请先复制，再刷新核对。")
        item = next((n for n in data["scenes" if is_art else "nodes"] if n["id"] == change.get("id")), None)
        if not item:
            raise ValueError("没有这个分场或台词")
        if is_art:
            for key in ("description", "dressing", "overlay"):
                item[key] = _text(change.get(key), 800)
        else:
            item["text"] = _text(change.get("text"))
            choices = item.get("choices", [])
            labels = change.get("labels", [])
            if not isinstance(labels, list) or len(labels) != len(choices):
                raise ValueError("改词时应保留全部分支")
            for choice, label in zip(choices, labels):
                choice["label"] = _text(label, 100)
            check_text(item)
        new_revision = _commit(path, data, revision)
        return {"ok": True, "item": item, "revision": new_revision}


def cutaway_cues(chapters):
    """Only the plate substitutions and pen cues needed by the still reader."""
    if not chapters:
        return {}
    shots, _ = _read(ROOT / "performance" / "shots.json")
    staging, _ = _read(ROOT / "performance" / "staging.json")
    nodes = {}
    for chapter in chapters:
        for node in chapter["nodes"]:
            if not node.get("anchors", {}).get("cg"):
                continue
            key = node["id"]
            item = {}
            sale = staging["nodes"].get(key, {}).get("saleCg")
            if sale:
                item["saleCg"] = sale
            pen = shots["nodes"].get(key, {}).get("pen")
            if pen:
                item["pen"] = pen
            if item:
                nodes[key] = item
    return {"rentalFlag": shots["rentalFlag"], "nodes": nodes}


def reading_data(target="web"):
    draft = read_draft()
    art = draft["art"]
    scenes = {s["id"]: dict(title=s["title"], bg=s["bg"], description=s["description"],
                             prompt=prompt(art, s), overlay=s["overlay"]) for s in art["scenes"]}
    bundle = [dict(chapters=draft["chapters"], scenes=scenes, sceneByNode=draft["sceneByNode"])]
    resolve_names(draft["manifest"], bundle, target)
    return dict(manifest=draft["manifest"], cutawayCues=cutaway_cues(draft["chapters"]), **bundle[0])


def preview_html(target="web", *, story=None):
    if story is None:
        story = reading_data(target)
    # A downloaded reader has no sibling asset directory. Embed each selected plate once.
    stills = {}
    for shot in story["manifest"].get("cutaways", {}).values():
        plate = shot["plate"]
        if not re.fullmatch(r"(?:bg|cg)_[a-z0-9_]+", plate) or not shot["alt"].strip():
            raise ValueError(f"请检查过场底图与画面描述 {plate}")
        if plate not in stills:
            if plate.startswith("cg_"):
                folder = "assets/cg"
            else:
                folder = "assets/backgrounds"
            path = PROJECT_ROOT / folder / f"{plate}.webp"
            if not path.is_file():
                raise ValueError(f"缺少 WebP 底图 {plate}")
            stills[plate] = "data:image/webp;base64," + base64.b64encode(path.read_bytes()).decode("ascii")
    # The two desktop projections use the existing empty plates. Keep them
    # in the standalone browser reader, outside all platform story data.
    if any(n.get("desk") for chapter in story["chapters"] for n in chapter["nodes"]):
        for plate in ("bg_1704_screen_night", "bg_desk_day"):
            path = PROJECT_ROOT / "assets" / "backgrounds" / f"{plate}.webp"
            stills[plate] = "data:image/webp;base64," + base64.b64encode(path.read_bytes()).decode("ascii")
    raw = json.dumps({**story, "stills": stills}, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    template = (PROJECT_ROOT / "play" / "index.html").read_text(encoding="utf-8")
    source = '<script src="../scripts/offline.js"></script>'
    if template.count(source) != 1:
        raise ValueError("找不到试读模板的数据入口")
    return template.replace(source, '<script id="sample-data">window.ximataStory = ' + raw + ';</script>')
