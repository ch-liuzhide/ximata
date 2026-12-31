#!/usr/bin/env python3
"""Assemble, inspect and validate the Wandan studio library."""
from __future__ import annotations

import argparse
import json
import os
import struct
import sys
import tempfile
from pathlib import Path

sys.dont_write_bytecode = True
from catalog import Catalog, SCENES, checked, project, requests, require, load, digest

HERE = Path(__file__).resolve().parent
TEMPLATE = HERE.parent / "assets/library.html"
OUTPUTS = ("catalog.json", "library.html")


def summary(index):
    c = index["counts"]
    return (f"{c['rooms']} 处场景 · {c['looks']} 套布景 · {c['cameras']} 个机位 · "
            f"{c['models']} 个独立 GLB · {c['draggable']} 件可拖动 · {c['layers']} 个局部细节 · "
            f"{c['cad']} 份 Sculta 源文件\n"
            f"{c['stills']} 对底画 · {c['videos']} 段游戏视频 · "
            f"{c['briefs']} 条背景设计（{c['requested']} 条尚无成对底画）\n"
            f"{c['files']} 个来源与交付文件 · {c['bytes']/1048576:.1f} MiB")


def brief(root, key):
    book, specs = requests(root)
    if key in {s["id"] for s in book.get("scenes", [])}:
        selected = next(s for s in book["scenes"] if s["id"] == key)
        key = selected["bg"]
    else:
        selected = {}
    spec = specs.get(key)
    require(spec, f"没有找到 {key} 的画面需求。可用 find 查 ID。")
    existing = [f"assets/backgrounds/{key}.{ext}" for ext in ["jpg", "webp"]]
    count = sum(checked(root, p).is_file() for p in existing)
    status = ["待制作", "仅有一个格式，需补齐", "已成对出片，先核对现图"][count]
    result = [f"{key} · {spec['name']} · {status}"]
    if spec.get("location"):
        result.append("地点资料 docs/design/locations/" + spec["location"] + "/location.md")
    if spec.get("reference"):
        ref = spec["reference"]
        result.append(("参考图 " if checked(root, ref).is_file() else "参考图缺失 ") + ref)
    for roomfile in sorted((root / SCENES).glob("*/scene.json")):
        room = load(checked(root, roomfile.relative_to(root).as_posix()))
        if key in room.get("stills", {}) or room.get("location") == spec.get("location"):
            result.append(f"可复用布景 {room['id']} · {room['title']}")
    result.extend(["", "画面要求", book["style"], book["space"]])
    result.extend(spec[k] for k in ["camera", "light"] if spec.get(k))
    result.append(book["avoid"])
    if spec.get("prompt"):
        result.extend(["", "已有提示词", spec["prompt"]])
    if selected:
        result.extend(["", "独立陈设", selected.get("dressing", ""), "后期叠加", selected.get("overlay", "")])
    return "\n".join(result)


def records(index):
    for rid, room in index["rooms"].items():
        yield "场景", rid, room["title"], dict(location=room["location"], viewer=room.get("viewer"),
                  sources=room["sources"], imports=room["imports"])
        for key, spec in room["looks"].items():
            yield "布景", rid + "/" + key, spec["label"], spec
        for cam in room["shots"]:
            yield "机位", rid + "/cam/" + cam["id"], cam["label"], cam
    for key, part in index["parts"].items():
        yield ("模型" if part.get("model") else "细节"), key, part["label"], part
    for key, spec in index["cad"].items():
        yield "CAD", key, spec["label"], spec
    for table, kind in [("backgrounds", "底画"), ("videos", "视频")]:
        for key, item in index[table].items():
            yield kind, key, item["label"], item
    for key, spec in index["briefs"].items():
        if key not in index["backgrounds"]:
            yield "待制", key, spec["name"], spec


def bound_models(index, key):
    rid, look = key.split("/")
    return [k for k, p in index["parts"].items() if key in p["uses"] or
            any(r["room"] == rid and look in r["looks"] for r in p["imports"])]


def differences(root):
    """Use the last good snapshot even if the new assembly is temporarily incomplete."""
    index = load(checked(root, SCENES + "/catalog.json"))
    require(index["schema"] == "wandan.catalog/1", "旧快照版本不支持对比")
    report = []
    for path, saved in index["files"].items():
        p = checked(root, path)
        missing = not p.is_file()
        if not missing and digest(p) == saved["sha256"]:
            continue
        models = set()
        impacted = set()
        for model, part in index["parts"].items():
            if path in (part["source"], part.get("model"), part.get("thumb")) or any(
                    path == index["cad"][cad]["path"] for cad in part["cad"]):
                models.add(model)
                impacted.update(part["uses"])
                impacted.update(r["room"] + "/" + s for r in part["imports"] for s in r["looks"])
        report.append(("缺失  " if missing else "变更  ") + path)
        if models:
            report.append("  关联部件  " + " ".join(sorted(models)))
            report.append("  需复查的布景  " + " ".join(sorted(impacted)))
    candidates = ["assets/backgrounds/bg_*.jpg", "assets/backgrounds/bg_*.webp",
                  SCENES + "/*/scene.json", SCENES + "/*/parts/*.glb"]
    candidates.extend(r["tool"] + "/cad/*.sculta" for r in index["rooms"].values() if "tool" in r)
    for pattern in sorted(set(candidates)):
        checked(root, pattern.split("*", 1)[0].rstrip("/") + "/scan")
        for p in sorted(root.glob(pattern)):
            name = p.relative_to(root).as_posix()
            if name not in index["files"]:
                checked(root, name)
                report.append("新增  " + name)
    return report


def query(index, term, exact=False):
    token = term.casefold()
    matches = []
    for kind, key, label, spec in records(index):
        ids = [key, key.split("/")[-1], label] + [spec.get(k, "") or "" for k in ("model", "path", "jpg", "webp")]
        if exact:
            hit = token in [str(k).casefold() for k in ids]
        else:
            extra = [index["parts"].get(key.split("/")[0]+"/"+k, {}).get("label", k)
                     for k in spec.get("props", [])]
            if kind == "布景":
                extra += [index["parts"][k]["label"] for k in bound_models(index, key)]
            if kind in ("待制", "底画"):
                extra += list(index["briefs"].get(key, {}).values())
            hit = any(token in str(k).casefold() for k in ids + extra)
        if not hit:
            continue
        if exact:
            info = dict(spec)
            if kind == "布景":
                info["parts"] = bound_models(index, key)
                rid, look = key.split("/")
                info["imports"] = [e for e in index["rooms"][rid]["imports"] if look in e["looks"]]
            if kind in ("视频", "待制", "底画"):
                info["story"] = index["story"].get(key, [])
            if kind == "机位":
                info["backgrounds"] = [name for name, cfg in index["backgrounds"].items()
                                       if cfg.get("room") == key.split("/")[0] and cfg.get("shot") == spec["id"]]
            matches.append(f"{kind}  {key}  {label}\n" + json.dumps(info, ensure_ascii=False, indent=2))
        else:
            note = ""
            if "uses" in spec:
                affected = set(spec["uses"]) | {r["room"]+"/"+s for r in spec["imports"] for s in r["looks"]}
                note = f" · {len(affected)} 套布景 · " + spec.get("model", spec["source"])
            matches.append(f"{kind}  {key}  {label}{note}")
    require(matches, f"没有匹配 {term} 的记录")
    return "\n".join(matches)


def outputs(index):
    template = TEMPLATE.read_text(encoding="utf-8")
    marker = "<!--CATALOG-->"
    require(template.count(marker) == 1, "离线库模板缺少唯一数据入口")
    compact = json.dumps(index, ensure_ascii=False, separators=(",", ":"), allow_nan=False)
    # The snapshot has no executable data. Escape all HTML tags including closing script tags.
    html = template.replace(marker, compact.replace("<", "\\u003c"))
    return dict(zip(OUTPUTS, (json.dumps(index, ensure_ascii=False, indent=2)+"\n", html)))


def publish(root, index, write):
    payload = outputs(index)
    targets = {name: checked(root, f"{SCENES}/{name}") for name in OUTPUTS}
    changed = [name for name, path in targets.items()
               if not path.is_file() or path.read_bytes() != payload[name].encode("utf-8")]
    if not write:
        require(not changed, "索引过期 " + ", ".join(changed) + "，请复核来源后执行 refresh")
        return "审计通过，源文件、引用、配对和离线目录一致。"
    # Validate the whole snapshot before replacing either generated file. No source is moved.
    with tempfile.TemporaryDirectory(dir=root/SCENES) as tmp:
        for name in changed:
            (Path(tmp)/name).write_text(payload[name], encoding="utf-8")
        for name in changed:
            os.replace(Path(tmp)/name, targets[name])
    return "已更新 " + "、".join(changed) if changed else "目录已经是最新版本。"


def main(argv=None):
    p = argparse.ArgumentParser(description="Wandan 场景与资产")
    p.add_argument("--root", help="项目根目录，默认从当前路径向上定位")
    sub = p.add_subparsers(dest="cmd", required=True)
    for key, help_text in [("summary", "查看当前资产量"), ("changes", "与上次快照对比文件及引用"),
                           ("audit", "只读核对目录和实际文件"),
                           ("refresh", "更新离线目录与 JSON 快照")]:
        sub.add_parser(key, help=help_text)
    for key, help_text in [("find", "按 ID 或中文名查找"), ("uses", "精确追溯 ID 和引用"),
                           ("brief", "从底画或分场 ID 输出原画需求")]:
        sub.add_parser(key, help=help_text).add_argument("term")
    args = p.parse_args(argv)
    try:
        root = project(args.root)
        if args.cmd == "brief":
            print(brief(root, args.term))
            return 0
        if args.cmd == "changes":
            changes = differences(root)
            print("\n".join(changes) or "已登记文件未变化。")
            return 0
        index = Catalog(root).build()
        if args.cmd in ("find", "uses"):
            print(query(index, args.term, args.cmd == "uses"))
        else:
            print(summary(index))
            for warning in index["warnings"]:
                print("提示", warning, file=sys.stderr)
            if args.cmd != "summary":
                print(publish(root, index, args.cmd == "refresh"))
        return 0
    except (OSError, TypeError, KeyError, ValueError, IndexError, AttributeError, struct.error) as exc:
        print(f"检查未通过  {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
