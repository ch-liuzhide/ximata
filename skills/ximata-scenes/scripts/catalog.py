"""Read Wandan studio manifests and real assets. No network or runtime dependency."""
from __future__ import annotations

import hashlib
import json
import re
import struct
from pathlib import Path, PurePosixPath

SCENES = "studio/scenes"
ART = "docs/prompts/scenes.json"
PROMPTS = "docs/prompts/01-backgrounds-and-environments.md"
KEY = re.compile(r"[A-Za-z0-9][A-Za-z0-9_-]*\Z")
BG = re.compile(r"bg_[a-z0-9_]+\Z")
VIDEO = re.compile(r"vid_[a-z0-9_]+\Z")
HEADER = re.compile(r"^### \[(BG-\d+)\]\s*(.+?)\s*[（(]`(bg_[a-z0-9_]+)`[）)]", re.M)


def require(ok, message):
    if not ok:
        raise ValueError(message)


def unique(items):
    result = {}
    for name, value in items:
        require(name not in result, f"JSON 键重复 {name}")
        result[name] = value
    return result


def load(path):
    try:
        return json.loads(path.read_text(encoding="utf-8"), object_pairs_hook=unique)
    except ValueError as exc:
        raise ValueError(f"{path.name} / {exc}") from exc


def project(start=None):
    start = Path(start or Path.cwd()).resolve()
    for root in (start, *start.parents):
        if (root / SCENES).is_dir() and (root / "docs/design").is_dir() and (root / "agents.md").is_file():
            return root
    raise ValueError("未找到 wandan 项目。请在仓库中运行或指定 --root。")


def checked(root, path):
    rel = PurePosixPath(path)
    require(str(rel) == path and not rel.is_absolute() and ".." not in rel.parts
            and not any(p.startswith(".") for p in rel.parts)
            and re.fullmatch(r"[\w./-]+", path), f"路径不合规 {path}")
    require(path.startswith(("docs/prompts/", "docs/design/locations/", "tools/",
                             "assets/backgrounds/", "assets/videos/", SCENES + "/", "scripts/")),
            f"场景库不收录此目录 {path}")
    p = root / path
    require(p.resolve() == p, f"资产路径含符号链接 {path}")
    return p


def digest(path):
    sha = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            sha.update(chunk)
    return sha.hexdigest()


def image_size(path):
    with path.open("rb") as stream:
        header = stream.read(32)
        if path.suffix == ".webp" and header[:4] == b"RIFF" and header[8:12] == b"WEBP":
            if header[12:16] == b"VP8X":
                return tuple(int.from_bytes(header[i:i+3], "little")+1 for i in [24, 27])
            if header[12:16] == b"VP8 ":
                return tuple(n & 16383 for n in struct.unpack_from("<HH", header, 26))
            if header[12:16] == b"VP8L":
                value = int.from_bytes(header[21:25], "little")
                return (value & 16383)+1, ((value >> 14) & 16383)+1
        if path.suffix == ".jpg" and header[:2] == b"\xff\xd8":
            stream.seek(2)
            while stream.read(1) == b"\xff":
                marker = stream.read(1)
                while marker == b"\xff":
                    marker = stream.read(1)
                if not marker or marker in (b"\xda", b"\xd9"):
                    break
                n = int.from_bytes(stream.read(2), "big")
                if n < 2:
                    break
                if marker[0] in (192, 193, 194, 195, 197, 198, 199, 201, 202, 203, 205, 206, 207):
                    _, height, width = struct.unpack(">BHH", stream.read(5))
                    return width, height
                stream.seek(n-2, 1)
    raise ValueError(f"无法读取图片尺寸 {path.name}")


def check_binary(path):
    with path.open("rb") as stream:
        if path.suffix == ".glb":
            magic, version, length, n, kind = struct.unpack("<4sIII4s", stream.read(20))
            require((magic, version, length, kind) == (b"glTF", 2, path.stat().st_size, b"JSON")
                    and 0 < n < length, f"损坏的 GLB {path.name}")
            model = json.loads(stream.read(n))
            resources = model.get("buffers", []) + model.get("images", [])
            require(model.get("meshes") and not any("uri" in f for f in resources),
                    f"GLB 没有几何体或存在外部依赖 {path.name}")
        if path.suffix == ".mp4":
            require(stream.read(8)[4:] == b"ftyp", f"无效 MP4 {path.name}")


def requests(root):
    book = load(checked(root, ART))
    prompts = checked(root, PROMPTS)
    text = prompts.read_text(encoding="utf-8") if prompts.exists() else ""
    specs = {}
    headings = list(HEADER.finditer(text))
    for i, match in enumerate(headings):
        code, title, key = match.groups()
        end = headings[i+1].start() if i+1 < len(headings) else len(text)
        block = re.search(r"```(?:text)?\s*\n(.*?)\n```", text[match.end():end], re.S)
        require(key not in specs, f"重复的背景需求 {key}")
        specs[key] = dict(tag=code, name=title, prompt=block.group(1).strip() if block else "")
    for key, values in book["plates"].items():
        require(BG.fullmatch(key), f"底画 ID 无效 {key}")
        specs.setdefault(key, {}).update(values)
    return book, specs


def read_story(root, book):
    """Keep actual references separate from unbound dressing keys and prompt IDs."""
    refs = {}
    ids = set()
    for scene in book.get("scenes", []):
        sid = scene["id"]
        require(sid not in ids, f"分场编号重复 {sid}")
        ids.add(sid)
        bg = scene.get("bg")
        if bg:
            require(bg in book["plates"], f"分场 {sid} 使用未定义的底画 {bg}")
            refs.setdefault(bg, []).append(dict(source=ART, id=sid, starts=scene.get("starts", [])))

    def visit(obj, source):
        if isinstance(obj, list):
            for v in obj:
                visit(v, source)
        elif isinstance(obj, dict):
            anchors = obj.get("anchors")
            if isinstance(anchors, dict):
                for key in ("bg", "video"):
                    value = anchors.get(key)
                    if isinstance(value, str) and (BG.fullmatch(value) or VIDEO.fullmatch(value)):
                        refs.setdefault(value, []).append(dict(source=source, id=obj.get("id", "?")))
            for v in obj.values():
                visit(v, source)
    for file in sorted((root / "scripts").rglob("*.json")):
        path = file.relative_to(root).as_posix()
        if any(part.startswith(".") for part in file.relative_to(root).parts):
            continue
        visit(load(checked(root, path)), path)
    return refs


class Catalog:
    def __init__(self, root):
        self.root = root
        self.files, self.rooms, self.parts = {}, {}, {}
        self.stills, self.videos, self.cad = {}, {}, {}
        self.warnings = []
        self.book, specs = requests(root)
        self.briefs = {k: {f: o[f] for f in ("tag", "name", "location") if o.get(f)}
                       for k, o in specs.items()}
        self.refs = read_story(root, self.book)

    def file(self, name):
        if name in self.files:
            return name
        p = checked(self.root, name)
        require(p.is_file() and p.stat().st_size, f"文件缺失或为空 {name}")
        info = dict(bytes=p.stat().st_size, sha256=digest(p))
        if p.suffix in (".jpg", ".webp"):
            info["size"] = list(image_size(p))
        check_binary(p)
        self.files[name] = info
        return name

    def document(self, path):
        return load(self.root / self.file(path))

    def room(self, folder):
        prefix = folder.relative_to(self.root).as_posix() + "/"
        def local(file):
            return self.file(prefix + file)
        scene = self.document(prefix + "scene.json")
        sid = scene["id"]
        require(KEY.fullmatch(sid) and sid == folder.name and scene["schema"] == "wandan.scene/1",
                f"场景 ID 或版本错误 {prefix}scene.json")
        require(sid not in self.rooms, f"房间 ID 重复 {sid}")
        location = scene["location"]
        require(KEY.fullmatch(location), f"地点名称错误 {location}")
        link = self.file(f"docs/design/locations/{location}/location.md")
        room = self.rooms[sid] = dict(title=scene["title"], location=location, origin=scene["origin"],
                                      design=link, prompt=self.file(scene["prompt"]),
                                      sources={}, shots=[], looks={}, imports=scene.get("imports", []))
        require(room["title"].strip() and room["origin"].strip(), f"{sid} 缺少名称或来源")
        for name, title in scene.get("sources", {}).items():
            room["sources"][local(name)] = title
        for field in ("reference", "viewer"):
            if scene.get(field):
                room[field] = local(scene[field])
        if scene.get("kit"):
            built = self.document(prefix + "build.json")
            require(built["html"] == self.files[room["viewer"]]["sha256"], f"{sid} 离线预览与构建记录不一致")
            for path, checksum in built["inputs"].items():
                self.file(path)
                require(checksum == self.files[path]["sha256"],
                        f"{sid} 装配输入已改变 {path}，请用 assemble 重建")
            for entry in room["imports"]:
                owner, key = entry["asset"].split("/")
                require(f"{SCENES}/{owner}/parts/{key}.glb" in built["inputs"],
                        f"{sid} 预览中缺少跨景模型 {entry['asset']}")
            room["film"] = local(scene["kit"]["film"]) if scene["kit"].get("film") else None
        tool = scene.get("tool")
        if tool:
            require(tool.startswith("tools/") and checked(self.root, tool).is_dir(), f"工具目录错误 {tool}")
            room["tool"] = tool
        if scene.get("shots"):
            data = self.document(prefix + scene["shots"])
            room["shots"] = data["presets"]
            shot_ids = [p["id"] for p in data["presets"]]
            require(len(set(shot_ids)) == len(shot_ids) and all(map(KEY.fullmatch, shot_ids)),
                    f"{sid} 机位重名或为空")
        looks = self.document(prefix + scene["dressing"]) if scene.get("dressing") else {}
        for key, spec in looks.items():
            name = spec.get("name") or spec.get("caption")
            require(KEY.fullmatch(key) and name and name.strip(), f"{sid} 布景定义不完整 {key}")
            room["looks"][key] = dict(label=name, kind="base" if spec.get("name") else "look",
                                       sky=spec.get("sky", "night"), props=spec.get("props", []))
            if spec.get("preview"):
                room["looks"][key]["preview"] = local(spec["preview"])
        for key, title in scene.get("cad", {}).items():
            require(KEY.fullmatch(key), f"CAD 名称错误 {key}")
            self.cad[f"{sid}/cad/{key}"] = dict(label=title, path=self.file(f"{tool}/cad/{key}.sculta"), parts=[])
        if tool and scene.get("cad"):
            actual = {p.stem for p in (self.root/tool/"cad").glob("*.sculta")}
            require(actual == set(scene["cad"]), f"{sid} 未登记 CAD {sorted(actual-set(scene['cad']))}")
        if scene.get("parts"):
            self.components(scene, prefix, looks)
        if scene.get("sheet"):
            sheet = scene["sheet"]
            info = self.document(prefix + "plates.json")
            require(info["dressingHash"] == self.files[prefix + scene["dressing"]]["sha256"]
                    and info["sheet"] == sheet, f"{sid} 联系表过期，请运行 npm run plates")
            keys = [key for key, spec in looks.items() if spec.get("caption")]
            require(keys == list(info["plates"]), f"{sid} 联系表与布景顺序不一致")
            room["sheet"] = dict(sheet, file=local(sheet["file"]))
            for i, key in enumerate(keys):
                row = info["plates"][key]
                require(row["title"] == looks[key]["caption"], f"{key} 联系表名称过期")
                room["looks"][key].update(tile=i, base=row["base"])
        for key, cfg in scene.get("stills", {}).items():
            require(BG.fullmatch(key) and key not in self.stills, f"底画重名或 ID 无效 {key}")
            if cfg.get("shot"):
                require(any(shot["id"] == cfg["shot"] for shot in room["shots"]), f"{key} 未知机位")
            if cfg.get("dressing"):
                require(cfg["dressing"] in looks, f"{key} 未知布景")
            self.stills[key] = dict(cfg, room=sid)
        for key, label in scene.get("videos", {}).items():
            require(VIDEO.fullmatch(key) and key not in self.videos, f"视频重名或 ID 无效 {key}")
            self.videos[key] = dict(room=sid, label=label, path=self.file(f"assets/videos/{key}.mp4"))

    def components(self, scene, prefix, looks):
        sid, tool = scene["id"], scene["tool"]
        spec = self.document(prefix + scene["parts"])
        grips = self.document(prefix + scene["items"]) if scene.get("items") else {}
        data = self.document(prefix + "parts/index.json")
        require((data["units"], data["up"], data["origin"]) == ("m", "Y", "bottom-center"),
                f"{sid} 的散件比例或原点未标定")
        for name in (scene.get(field) for field in ("dressing", "items", "parts")):
            if name:
                require(data["inputs"].get(name) == self.files[prefix+name]["sha256"],
                        f"{sid} 散件索引过期 {name}，请运行 npm run parts")
        require(set(data["records"]) == set(spec) and set(grips) <= set(spec), f"{sid} 散件清单不一致")
        for name, definition in spec.items():
            require(KEY.fullmatch(name) and KEY.fullmatch(definition["source"]), f"散件 ID 不合规 {name}")
            asset = f"{sid}/{name}"
            item = data["records"][name]
            uses = item["uses"]
            require(item["label"] == (definition.get("name") or grips.get(name))
                    and item["draggable"] == (name in grips), f"{asset} 名称或拖动状态过期")
            require(set(uses) <= set(looks) and len(set(uses)) == len(uses), f"{asset} 指向未知或重复布景")
            part = self.parts[asset] = dict(label=item["label"], draggable=item["draggable"],
                                            source=self.file(f"{tool}/view/{definition['source']}.js"),
                                            uses=[f"{sid}/{k}" for k in uses], imports=[], cad=[])
            if definition.get("layer"):
                continue
            for key in item["cad"]:
                ref = f"{sid}/cad/{key}"
                require(ref in self.cad, f"{asset} 的 CAD 未登记 {ref}")
                part["cad"].append(ref)
                self.cad[ref]["parts"].append(asset)
            dimensions = item["dimensions"]
            require(len(dimensions) == 3 and all(0 < d < 10000 for d in dimensions), f"{asset} 尺寸不合法")
            part.update(dimensions=dimensions, triangles=item["triangles"],
                        model=self.file(prefix + f"parts/{name}.glb"), thumb=self.file(prefix + f"parts/{name}.jpg"))
            require(self.files[part["thumb"]]["size"] == [480, 270], f"{asset} 缩略图应为 480×270")
        for path in sorted((self.root / prefix / "parts").iterdir()):
            if path.suffix in (".jpg", ".glb") and path.relative_to(self.root).as_posix() not in self.files:
                self.warnings.append(f"未登记散件文件 {sid}/parts/{path.name}")

    def link(self):
        for sid, room in self.rooms.items():
            aliases = set()
            for entry in room["imports"]:
                asset, alias = entry["asset"], entry["as"]
                require(KEY.fullmatch(alias) and alias not in aliases and f"{sid}/{alias}" not in self.parts,
                        f"{sid} 的导入别名冲突 {alias}")
                require(self.parts.get(asset, {}).get("model"), f"找不到可复用模型 {asset}")
                require(entry["looks"] and set(entry["looks"]) <= set(room["looks"]),
                        f"{asset} 引用的目标布景不存在")
                aliases.add(alias)
                self.parts[asset]["imports"].append(dict(room=sid, alias=alias, looks=entry["looks"]))
            for key, look in room["looks"].items():
                label = f"{sid}/{key}"
                seen = set()
                for name in look["props"]:
                    asset = f"{sid}/{name}"
                    imported = any(i["as"] == name and key in i["looks"] for i in room["imports"])
                    require(name not in seen and (imported or label in self.parts.get(asset, {}).get("uses", [])),
                            f"{label} 引用了无效或重复物件 {name}")
                    seen.add(name)
                if look.get("base"):
                    require(look["base"] in self.stills, f"{label} 未知底画 {look['base']}")

    def media(self):
        folder = self.root / "assets/backgrounds"
        inventory = {p.stem for p in folder.glob("bg_*") if p.suffix in (".jpg", ".webp")}
        for key in sorted(inventory | set(self.stills)):
            require(BG.fullmatch(key), f"底画 ID 无效 {key}")
            if key not in self.stills:
                self.warnings.append(f"现有背景未关联来源场景 {key}")
                self.stills[key] = dict(label=self.briefs.get(key, {}).get("name", key))
            for ext in ("jpg", "webp"):
                path = self.file(f"assets/backgrounds/{key}.{ext}")
                self.stills[key][ext] = path
                require(self.files[path]["size"] == [1920, 1080], f"非 1920×1080 的背景 {path}")
        for name, refs in self.refs.items():
            if name not in self.stills and name not in self.videos:
                self.warnings.append(f"剧本或分场需求未出片 {name}，{len(refs)} 处")
        previews = {}
        for key, part in self.parts.items():
            if part.get("thumb"):
                previews.setdefault(self.files[part["thumb"]]["sha256"], []).append(key)
        for group in previews.values():
            if len(group) > 1:
                for key in group:
                    self.parts[key]["samePreview"] = [other for other in group if other != key]
        known = {}
        for path, item in self.files.items():
            if Path(path).suffix not in {".glb", ".jpg", ".mp4"} or ("/parts/" in path and path.endswith(".jpg")):
                continue
            first = known.setdefault(item["sha256"], path)
            if first != path:
                self.warnings.append(f"内容相同，核对引用后再决定是否合并 {first} 和 {path}")

    def build(self):
        self.file(ART)
        if (self.root / PROMPTS).exists():
            self.file(PROMPTS)
        for path in sorted((self.root / SCENES).glob("*/scene.json")):
            self.room(path.parent)
        self.link()
        self.media()
        counts = dict(rooms=len(self.rooms), cameras=sum(len(r["shots"]) for r in self.rooms.values()),
                      looks=sum(v["kind"] == "look" for r in self.rooms.values() for v in r["looks"].values()),
                      models=sum("model" in p for p in self.parts.values()), cad=len(self.cad),
                      draggable=sum(p["draggable"] for p in self.parts.values()),
                      layers=sum("model" not in p for p in self.parts.values()), stills=len(self.stills),
                      videos=len(self.videos), briefs=len(self.briefs), requested=len(set(self.briefs)-set(self.stills)),
                      files=len(self.files), bytes=sum(p["bytes"] for p in self.files.values()))
        return dict(schema="wandan.catalog/1", counts=counts, rooms=self.rooms, parts=self.parts,
                    cad=self.cad, backgrounds=self.stills, videos=self.videos, briefs=self.briefs,
                    story=self.refs, files=self.files, warnings=self.warnings)
