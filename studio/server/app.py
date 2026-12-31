"""Local editorial server for the current JSON manuscript."""
from __future__ import annotations

import json
import mimetypes
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

from asset_indexer import scan_assets
from config import PROJECT_ROOT, WEB_DIR, load_env_config
from design_loader import load_design
from draft import ChangedOnDisk, ROOT, has_story, preview_html, read_draft, save_edit
from linter_compiler import export_current
from llm_agent import suggest_line
from shorts import shorts_html


def target(query):
    value = query.get("target", ["web"])[0]
    if value != "web":
        raise ValueError("仅支持 Web 导出目标")
    return value


class StudioRequestHandler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def send_bytes(self, data, mime, status=200, attachment=None):
        self.send_response(status)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        if attachment:
            self.send_header("Content-Disposition", f'attachment; filename="{attachment}"')
        self.end_headers()
        self.wfile.write(data)

    def send_data(self, value, status=200):
        self.send_bytes(json.dumps(value, ensure_ascii=False).encode(), "application/json; charset=utf-8", status)

    def send_file(self, path: Path):
        if not path.is_file():
            return self.send_data({"error": "文件不存在"}, 404)
        mime = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
        if path.suffix == ".js":
            mime = "text/javascript"
        if mime.startswith("text/"):
            mime += "; charset=utf-8"
        self.send_bytes(path.read_bytes(), mime)

    def do_GET(self):
        url = urlparse(self.path)
        path = url.path
        query = parse_qs(url.query)
        try:
            if path == "/api/draft":
                draft = read_draft()
                if not draft["chapters"]:
                    return self.send_data(draft)
                cfg = load_env_config()
                draft["model"] = cfg["ANTHROPIC_MODEL"] if cfg["ANTHROPIC_API_KEY"] else ""
                draft["images"] = {a["id"]: a["url"] for a in scan_assets()["files"]
                                   if a["category"] == "backgrounds" and a["mediaType"] == "image"}
                return self.send_data(draft)
            if path == "/api/design":
                which = query.get("kind", ["worldview"])[0]
                key = query.get("id", [""])[0]
                entry = load_design(which, key)
                if entry is None:
                    label = {"characters": "角色档案", "locations": "场景设定", "items": "物品设定",
                             "worldview": "世界观"}.get(which, "设定")
                    return self.send_data({"error": f"找不到{label} {key}".rstrip()}, 404)
                return self.send_data(entry)
            if path in ("/preview", "/shorts") and (not has_story() or (
                    path == "/shorts" and not (ROOT / "shorts.json").is_file())):
                return self.send_bytes(
                    ('<!doctype html><html lang="zh-CN"><meta charset="utf-8">'
                     '<meta name="viewport" content="width=device-width,initial-scale=1">'
                     '<title>暂无可读稿件 · Omni Studio</title><link rel="stylesheet" href="/styles.css">'
                     '<main class="unavailable"><h1>暂无可读稿件</h1>'
                     '<a class="btn accent" href="/">查看设定资料</a></main></html>').encode(),
                    "text/html; charset=utf-8", 404)
            if path == "/shorts":
                return self.send_bytes(shorts_html(target(query)).encode(), "text/html; charset=utf-8")
            if path == "/preview":
                page = preview_html(target(query))
                return self.send_bytes(page.encode(), "text/html; charset=utf-8",
                                       attachment="preview.html" if query.get("download") else None)
            if path == "/scene-reference/1704.jpg":
                return self.send_file(PROJECT_ROOT / "assets" / "backgrounds" / "bg_desk_midnight.webp")
            if path == "/api/asset-file":
                asset = query.get("path", [""])[0]
                match = next((a for a in scan_assets()["files"] if a["relPath"] == asset
                              and a["category"] == "backgrounds" and a["mediaType"] == "image"), None)
                if match:
                    return self.send_file(PROJECT_ROOT / asset)
            if path in ("/", "/index.html", "/app.js", "/styles.css"):
                return self.send_file(WEB_DIR / (path.lstrip("/") or "index.html"))
            self.send_data({"error": "没有这个入口"}, 404)
        except (BrokenPipeError, ConnectionResetError):
            pass
        except ValueError as error:
            self.send_data({"error": str(error)}, 400)
        except Exception:
            traceback.print_exc()
            self.send_data({"error": "读取失败，请核对文件和工作台日志"}, 500)

    def do_POST(self):
        url = urlparse(self.path)
        if url.path not in ("/api/draft/save", "/api/suggest", "/api/export"):
            return self.send_data({"error": "没有这个操作"}, 404)
        origin = self.headers.get("Origin")
        host = self.headers.get("Host", "")
        if (self.headers.get_content_type() != "application/json"
                or self.headers.get("X-Studio-Edit") != "1"
                or host.partition(":")[0] not in {"localhost", "127.0.0.1"}
                or (origin and origin != "http://" + host)):
            return self.send_data({"error": "请从本地 Studio 操作"}, 403)
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if size < 2 or size > 65536:
                raise ValueError("请一次只修改一拍或一个场景")
            change = json.loads(self.rfile.read(size))
            if not isinstance(change, dict):
                raise ValueError("缺少修改内容")
            if not has_story():
                raise ChangedOnDisk("暂无剧本，请刷新工作台查看背景设定。")
            if url.path == "/api/draft/save":
                return self.send_data(save_edit(change))
            if url.path == "/api/suggest":
                return self.send_data(suggest_line(change))
            return self.send_data(export_current(target(parse_qs(url.query))))
        except ChangedOnDisk as error:
            self.send_data({"error": str(error)}, 409)
        except ValueError as error:
            self.send_data({"error": str(error)}, 400)
        except RuntimeError as error:
            self.send_data({"error": str(error)}, 502)
        except Exception:
            traceback.print_exc()
            self.send_data({"error": "操作失败，请检查 Studio 日志"}, 500)


def main():
    port = int(load_env_config()["STUDIO_PORT"])
    server = ThreadingHTTPServer(("127.0.0.1", port), StudioRequestHandler)
    print(f"Studio · http://127.0.0.1:{port}", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()
