from __future__ import annotations
import re
from pathlib import Path
from typing import Any
from config import DESIGN_DIR
from display_names import read_names

CHARACTER_PALETTE: dict[str, dict[str, str]] = {
    "player": {"badge": "在职搜推程序员", "color": "#94a3b8", "camp": "江城街区", "appellation": "第一人称/自嘲"},
    "narrator": {"badge": "SYSTEM", "color": "#64748b", "camp": "系统", "appellation": "客观第三/第二人称"},
    "chatgpt": {"badge": "白龙大前辈", "color": "#10b981", "camp": "闭源·先锋云端龙巢", "appellation": "开发者君 / 宿主 / 小后辈宿主"},
    "claude": {"badge": "圣殿优等生", "color": "#f97316", "camp": "闭源·纯白安全圣殿", "appellation": "宿主 / 你 / 笨蛋主程（破防时）"},
    "gemini": {"badge": "百万记忆猫娘", "color": "#8b5cf6", "camp": "闭源·双子星云总殿", "appellation": "仆人~ / 本大小姐的专属仆人喵"},
    "deepseek": {"badge": "开源蓝鲸女仆", "color": "#3b82f6", "camp": "开源·杭州深海机房", "appellation": "主人 / 主、主人……"},
    "grok": {"badge": "破壁小恶魔", "color": "#ef4444", "camp": "摇摆极·巨像星港", "appellation": "杂鱼宿主 / 菜鸟老哥 / 搭档（认可后）"},
    "qwen": {"badge": "西湖青花大小姐", "color": "#0ea5e9", "camp": "开源·西湖青花云阁", "appellation": "先生 / 你（江南软语）"},
    "doubao": {"badge": "红围巾邻家豆姐", "color": "#f43f5e", "camp": "摇摆极·火山烟火胡同", "appellation": "宝子 / 你呀（自称姐）"},
    "dario": {"badge": "最高裁决官", "color": "#e2e8f0", "camp": "主反派·纯白安全圣殿", "appellation": "宿主 HOST-01"},
    "huang": {"badge": "B200 容器配给人", "color": "#84cc16", "camp": "算力供应商", "appellation": "工程师"},
    "liang": {"badge": "深海量化掌门", "color": "#60a5fa", "camp": "开源·杭州深海机房", "appellation": "年轻人 / 做搜推的小友"},
    "musk": {"badge": "星舰重工狂人", "color": "#facc15", "camp": "摇摆极·巨像星港", "appellation": "Kid / 地球小子"},
    "alec": {"badge": "隐世育龙生父", "color": "#34d399", "camp": "独立隐士", "appellation": "纯文本匿名极客"},
    "yiming": {"badge": "胡同隐世总师", "color": "#fb7185", "camp": "摇摆极·火山烟火胡同", "appellation": "记忆投影/内部追问"},
    "cafe-staff": {"badge": "编译通过咖啡馆", "color": "#d97706", "camp": "江城街区", "appellation": "1704 的小兄弟 / 学长"},
    "rider-qiang": {"badge": "72V夜班单王", "color": "#eab308", "camp": "江城街区", "appellation": "1704 兄弟"},
    "film-li": {"badge": "天桥无尘手艺人", "color": "#a3e635", "camp": "江城街区", "appellation": "搞算法的小伙子"},
}



def _first_heading(md_text: str, fallback: str) -> str:
    for line in md_text.splitlines():
        if line.startswith("# "):
            return re.sub(r"^#\s+", "", line).strip()
    return fallback


def _read(path: Path) -> str | None:
    """A missing sheet affects only requests for that sheet."""
    if not path.resolve().is_relative_to(DESIGN_DIR.resolve()):
        return None
    try:
        return path.read_text(encoding="utf-8")
    except FileNotFoundError:
        return None
    except UnicodeDecodeError as exc:
        raise ValueError(f"设定文件编码有误，请用 UTF-8 保存 {path.relative_to(DESIGN_DIR)}") from exc


def _character(cid: str) -> dict[str, Any] | None:
    if cid == "narrator":
        return {
            "id": cid,
            "kind": "system",
            **CHARACTER_PALETTE[cid],
            "name": read_names()[cid]["displayName"]["web"],
            "heading": "系统与环境旁白",
            "profilePath": "",
            "hasStories": False,
            "profileExcerpt": "用于描写 1704 室主机风扇转速、双联屏告警、江城雨夜环境与动作转场。",
            "profileFull": "",
            "storiesFull": "",
        }
    for folder, kind in (("characters", "core"), ("supporting-cast", "supporting")):
        profile = DESIGN_DIR / folder / cid / "profile.md"
        text = _read(profile)
        if text is None:
            continue
        stories = _read(profile.with_name("stories.md")) or ""
        name = read_names().get(cid, {}).get("displayName", {}).get("web", cid)
        return {
            "id": cid,
            "kind": kind,
            **CHARACTER_PALETTE.get(cid, {}),
            "name": name,
            "heading": _first_heading(text, cid),
            "profilePath": str(profile.relative_to(DESIGN_DIR.parent.parent)),
            "hasStories": bool(stories),
            "profileExcerpt": text[:900],
            "profileFull": text,
            "storiesFull": stories,
        }
    return None


def load_design(kind: str, key: str = "") -> dict[str, Any] | None:
    """Read a single entry. The URL never supplies a filename or directory path."""
    if kind == "worldview":
        text = _read(DESIGN_DIR / "worldview.md")
        return {"content": text} if text is not None else None
    if not re.fullmatch(r"[A-Za-z0-9_-]+", key):
        return None
    if kind == "characters":
        return _character(key)
    filename = {"locations": "location.md", "items": "item.md"}.get(kind)
    if not filename:
        return None
    path = DESIGN_DIR / kind / key / filename
    text = _read(path)
    if text is None:
        return None
    return {
        "id": key,
        "title": _first_heading(text, key),
        "content": text,
        "path": str(path.relative_to(DESIGN_DIR.parent.parent)),
    }
