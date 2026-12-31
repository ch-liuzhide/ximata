"""Resolve only visible story fields. IDs and asset keys are never localized."""
from __future__ import annotations

import json
import re
from typing import Any

from config import SCRIPTS_DIR


def read_names() -> dict:
    return json.loads((SCRIPTS_DIR / "display-names.json").read_text(encoding="utf-8"))


VISIBLE = {
    "text", "label", "tag", "title", "subtitle", "summary", "location", "countdown",
    "badge", "camp", "signature", "tagline", "surface", "deep", "baseIntent",
    "preview", "replyText", "replyThink", "description", "overlay", "prompt", "cue", "missingFlagHint",
}


def resolve_names(manifest: dict, chapters: list[dict], target: str = "web") -> None:
    if target != "web":
        raise ValueError("Unknown story target")
    names = read_names()
    for cid, character in manifest["characters"].items():
        label = names[cid]["displayName"]["web"]
        if not label.strip():
            raise ValueError("Empty displayName")
        character["displayName"] = label

    token = re.compile(r"\{\{([a-z0-9_-]+)\}\}")

    def substitute(text: str) -> str:
        parts = token.split(text)
        for index, part in enumerate(parts):
            if index % 2:
                parts[index] = names[part]["displayName"]["web"]
        return "".join(parts)

    def render(value: Any, field: str = "") -> Any:
        if isinstance(value, dict):
            return {key: render(item, key) for key, item in value.items()}
        if isinstance(value, list):
            return [render(item, field) for item in value]
        if isinstance(value, str) and field in VISIBLE:
            return substitute(value)
        return value

    manifest.update(render(manifest))
    if "banners" in manifest:
        manifest["banners"] = {k: substitute(v) for k, v in manifest["banners"].items()}
    chapters[:] = render(chapters)
