"""Propose an edit for one line. The author reviews it before saving."""
from __future__ import annotations

import json
import urllib.error
import urllib.request

from config import load_env_config
from draft import read_draft
from story_rules import check_text


def call_llm(system_prompt: str, user_prompt: str, model_override: str | None = None, max_tokens: int = 400) -> tuple[str, str]:
    cfg = load_env_config()
    base = cfg["ANTHROPIC_BASE_URL"].rstrip("/")
    key = cfg["ANTHROPIC_API_KEY"].strip()
    model = (model_override or cfg.get("ANTHROPIC_MODEL") or "qwen4-max").strip()

    if not key:
        raise RuntimeError("未配置 ANTHROPIC_API_KEY，请在 studio/.env.local 中填入密钥")

    anth_url = f"{base}/v1/messages" if not base.endswith("/messages") else base
    anth_body = json.dumps({
        "model": model,
        "max_tokens": max_tokens,
        "temperature": 0.7,
        "system": system_prompt,
        "messages": [{"role": "user", "content": user_prompt}],
    }).encode("utf-8")

    req = urllib.request.Request(
        anth_url,
        data=anth_body,
        headers={
            "Content-Type": "application/json",
            "x-api-key": key,
            "Authorization": f"Bearer {key}",
            "anthropic-version": "2023-06-01",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=120) as resp:
            data = json.loads(resp.read().decode("utf-8", errors="replace"))
            parts: list[str] = []
            for block in data.get("content", []):
                if isinstance(block, dict) and block.get("type") == "text":
                    parts.append(block.get("text", ""))
            if not parts and isinstance(data.get("content"), str):
                parts.append(data["content"])
            return "\n".join(parts).strip(), data.get("model", model)
    except urllib.error.HTTPError as error:
        raise RuntimeError(f"模型请求失败 (HTTP {error.code})") from error


def suggest_line(payload):
    story = read_draft()
    line = next((n for ch in story["chapters"] for n in ch["nodes"] if n["id"] == payload.get("id")), None)
    request = payload.get("instruction", "")
    if not line or not isinstance(request, str) or not 0 < len(request.strip()) <= 500:
        raise ValueError("选择一句台词，并填写要改的地方")
    person = story["manifest"]["characters"][line["speaker"]]
    scene = next(s for s in story["art"]["scenes"] if s["id"] == story["sceneByNode"][line["id"]])
    system = ("你是视觉小说编剧。只精修这一句，直接返回一句正文，保持原本的人称、称呼、事件和角色引用，"
              "不写解释、不添选项、不续剧情。角色名引用保留双花括号。")
    context = {"说话人": person["displayName"], "身份": person["badge"], "背景": scene["description"],
               "原句": line["text"], "要求": request.strip()}
    text, model = call_llm(system, json.dumps(context, ensure_ascii=False))
    check_text({**line, "text": text})
    return {"suggestion": text, "model": model}
