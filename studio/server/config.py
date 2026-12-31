from __future__ import annotations
import os
from pathlib import Path

STUDIO_DIR = Path(__file__).resolve().parent.parent
PROJECT_ROOT = STUDIO_DIR.parent
DESIGN_DIR = PROJECT_ROOT / "docs" / "design"
ASSETS_DIR = PROJECT_ROOT / "assets"
RAW_ASSETS_DIR = PROJECT_ROOT / ".raw_assets"
SCRIPTS_DIR = PROJECT_ROOT / "scripts"
WEB_DIR = STUDIO_DIR / "web"
ENV_FILE = STUDIO_DIR / ".env.local"


def load_env_config() -> dict[str, str]:
    cfg = {
        "ANTHROPIC_BASE_URL": os.environ.get(
            "ANTHROPIC_BASE_URL",
            "https://token-plan.cn-beijing.maas.aliyuncs.com/apps/anthropic",
        ),
        "ANTHROPIC_API_KEY": os.environ.get("ANTHROPIC_API_KEY", ""),
        "ANTHROPIC_MODEL": os.environ.get("ANTHROPIC_MODEL", "qwen4-max"),
        "STUDIO_PORT": os.environ.get("STUDIO_PORT", "4177"),
    }
    if ENV_FILE.exists():
        for raw in ENV_FILE.read_text(encoding="utf-8").splitlines():
            line = raw.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            cfg[k.strip()] = v.strip()
    return cfg
