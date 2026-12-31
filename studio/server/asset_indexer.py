from __future__ import annotations
from pathlib import Path
from typing import Any
from config import ASSETS_DIR, RAW_ASSETS_DIR, PROJECT_ROOT

MEDIA_EXTS = {
    "image": {".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"},
    "video": {".mp4", ".webm", ".mov"},
    "audio": {".mp3", ".wav", ".ogg", ".m4a"},
}


def _classify_ext(ext: str) -> str | None:
    ext = ext.lower()
    for kind, s in MEDIA_EXTS.items():
        if ext in s:
            return kind
    return None


def scan_assets() -> dict[str, Any]:
    files: list[dict[str, Any]] = []
    by_category: dict[str, list[dict[str, Any]]] = {
        "characters": [],
        "backgrounds": [],
        "cg": [],
        "videos": [],
        "audio": [],
        "ui": [],
        "raw": [],
    }
    anchor_lookup: dict[str, dict[str, Any]] = {}

    for root_dir, is_raw in [(ASSETS_DIR, False), (RAW_ASSETS_DIR, True)]:
        if not root_dir.exists():
            continue
        for p in sorted(root_dir.rglob("*")):
            if not p.is_file() or p.name.startswith("."):
                continue
            media_type = _classify_ext(p.suffix)
            if not media_type:
                continue
            rel = str(p.relative_to(PROJECT_ROOT))
            parts = p.relative_to(root_dir).parts
            cat = "raw" if is_raw else (parts[0] if parts and parts[0] in by_category else "ui")
            char_owner = parts[1] if (not is_raw and cat == "characters" and len(parts) > 2) else None
            stem = p.stem
            entry = {
                "id": stem,
                "name": p.name,
                "relPath": rel,
                "url": f"/api/asset-file?path={rel}",
                "category": cat,
                "characterId": char_owner,
                "mediaType": media_type,
                "sizeBytes": p.stat().st_size,
            }
            files.append(entry)
            by_category.setdefault(cat, []).append(entry)
            if not is_raw or stem not in anchor_lookup:
                anchor_lookup[stem] = entry
                anchor_lookup[rel] = entry

    return {
        "totalFiles": len(files),
        "files": files,
        "byCategory": by_category,
        "anchorLookup": anchor_lookup,
    }
