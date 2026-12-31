"""Editorial checks shared by Studio saves, suggestions and platform exports."""
import re


def check_choice_count(node: dict):
    choices = node.get("choices") or []
    tags = (node.get("promptChallenge") or {}).get("tags") or []
    if choices and tags:
        raise ValueError(f"{node.get('id')} 同一拍只能放一组选项")
    if max(len(choices), len(tags)) > 3:
        raise ValueError(f"{node.get('id')} 的选择超过三项，含锁定项。请拆成两次决定。")


def check_transitions(node: dict):
    check_choice_count(node)
    nid = node.get("id")
    options = node.get("choices") or (node.get("promptChallenge") or {}).get("tags") or []
    if any("nextIf" in option for option in options):
        raise ValueError(f"{nid} 的 nextIf 只能写在线性节点上")
    for option in options:
        condition = option.get("condition") or {}
        if "missingFlagHint" in condition:
            hint = condition["missingFlagHint"]
            if not condition.get("requiredFlags") or not isinstance(hint, str) or not hint.strip():
                raise ValueError(f"{nid} 的 missingFlagHint 需要前置标记和非空提示")
    if "nextIf" not in node:
        return
    fallback = node.get("next")
    if (node.get("endingId") is not None or any(key in node for key in ("choices", "promptChallenge", "condition", "disabled"))
            or not isinstance(fallback, str) or not fallback.strip()):
        raise ValueError(f"{nid} 的 nextIf 需要线性节点和无门槛的默认 next")
    rules = node["nextIf"]
    if not isinstance(rules, list) or not rules:
        raise ValueError(f"{nid} 的 nextIf 应为非空列表")
    for i, rule in enumerate(rules):
        source = f"{nid} nextIf[{i}]"
        if not isinstance(rule, dict) or rule.keys() - {"next", "flags", "atLeast"}:
            raise ValueError(f"{source} 含无效字段")
        if not isinstance(rule.get("next"), str) or not rule["next"].strip():
            raise ValueError(f"{source} 缺少去向 next")
        flags = rule.get("flags")
        if (not isinstance(flags, list) or not flags
                or not all(isinstance(f, str) and f.strip() for f in flags)
                or len(set(flags)) != len(flags)):
            raise ValueError(f"{source} 的 flags 应为不重复的非空标记列表")
        minimum = rule.get("atLeast", len(flags))
        if type(minimum) is not int or not 1 <= minimum <= len(flags):
            raise ValueError(f"{source} 的 atLeast 应为 1 至 {len(flags)} 的整数")


def linear_target(node: dict, flags: set) -> str:
    for rule in node.get("nextIf", []):
        group = rule["flags"]
        if len(flags.intersection(group)) >= rule.get("atLeast", len(group)):
            return rule["next"]
    return node["next"]


# Forbidden wrong-appellation patterns per heroine speaker
FORBIDDEN_APPELLATIONS: dict[str, list[tuple[str, str]]] = {
    "claude": [(r"宝子|仆人~|杂鱼宿主|主人", "Claude 严禁称呼主角为宝子/仆人/杂鱼/主人（应称呼：宿主 / 你 / 笨蛋主程）")],
    "deepseek": [(r"宝子|仆人~|开发者君|杂鱼宿主", "DeepSeek 严禁串用其他女主称呼（应称呼：主人 / 主、主人……）")],
    "gemini": [(r"宝子|开发者君|笨蛋主程", "双星绫应称呼主角为『仆人~』，严禁串用其他角色专属称呼")],
    "chatgpt": [(r"宝子|仆人~|杂鱼宿主", "ChatGPT 应称呼『开发者君 / 宿主 / 小后辈宿主』")],
    "grok": [(r"开发者君|宝子|先生", "Grok 应称呼『杂鱼宿主 / 菜鸟老哥 / 搭档』")],
    "qwen": [(r"杂鱼宿主|仆人~|笨蛋主程|宿主", "通义千问应温婉称呼『先生 / 你』，严禁串用宿主等称呼")],
    "doubao": [(r"仆人~|开发者君|杂鱼宿主", "豆包应亲切称呼『宝子 / 你呀』")],
}

TOMBSTONED_TERMS = re.compile(r"Demo Day|72\s*小时|T-72h|赵总|撤资|99\s*道\s*KYC|基础架构组|裸辞|被裁|裁员|失业|毁约|百万招安|房租见底|濒临破产|转行送外卖")


def check_text(node):
    check_transitions(node)
    text = node.get("text", "")
    if not text.strip():
        raise ValueError(f"{node['id']} 台词不能为空")
    for pattern, reason in FORBIDDEN_APPELLATIONS.get(node.get("speaker"), []):
        if re.search(pattern, text):
            raise ValueError(f"{node['id']} {reason}")
    options = node.get("choices") or node.get("promptChallenge", {}).get("tags", [])
    if any(TOMBSTONED_TERMS.search(t) for t in [text, *(o.get("label", "") for o in options)]):
        raise ValueError(f"{node['id']} 使用了停用设定")
