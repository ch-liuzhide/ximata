"""A production dialogue sheet. Stable keys come from the actual game, never a demo."""
from __future__ import annotations

import hashlib
import re
from dataclasses import dataclass
from collections import Counter

from pathlib import Path

from render import ENGINE, ROLES, SCRIPTS, read

SPOKEN = read(Path(__file__).with_name("spoken.json"))
GESTURES = read(Path(__file__).with_name("gestures.json"))
REACTIONS = {k:"vo_air_"+k for k,entry in GESTURES.items()
             if entry["placement"] not in {"head","tail"}}
FOLLOW = "vo_lin_follow"

# Only the direct quote or recorded sound is audible in these shots.
SPECIAL = {
    **REACTIONS,
    "c01_p_mic": "vo_probe",
    "c01_n011a": "vo_welcome",
    "c01_n022a": "vo_rewind",
    "c01_n034": "vo_answer",
    "c03_n029": "vo_wait_replay",
    "c03_n693": "vo_743_home",
    "c04_n029": "vo_743_home",
    "c06_n479": "vo_743_home",
    "c06_n484": "vo_love_replay",
    "c10_end3_12": "vo_743_table",
    "c10_end3_13": "vo_743_home",
    "c10_end3_14": "vo_743_full",
}


def check_quotes():
    chapter_files = read(SCRIPTS / "manifest.json")["chapters"]
    shots = {n["id"]: n for ch in chapter_files for n in read(SCRIPTS/ch["file"])["nodes"]
             if n["id"] in SPECIAL or n["id"] in GESTURES}
    expected = {
        "c01_p_mic": ["「测试」", "语音条"],
        "c01_n011a": ["「迎回家！」"],
        "c01_n022a": ["「嘿嘿，给格姐留的位置？」", "「……你先从我尾巴上——」"],
        "c01_n034": ["嗯了一声", "「到」"],
        "c03_n029": ["听到第三遍", "「我等你」"],
        "c03_n693": ["第 743 条", "「欢迎回家」"],
        "c04_n029": ["第七百四十三条", "「欢迎回家」"],
        "c06_n479": ["第 743 条", "七个声音挤在一起"],
        "c06_n484": ["又听了一遍", "「好喜欢」"],
        "c10_end3_12": ["「嘿嘿，给格姐留的位置？」", "「……你先从我尾巴上下来。」", "「哦哦哦，抱歉抱歉！」"],
        "c10_end3_13": ["「欢」", "「迎回家」"],
        "c10_end3_14": ["进度条回到最左边", "两声「抱歉」", "一声「欢」", "「家」"],
    }
    for k, quotes in expected.items():
        n = shots[k]
        if n["speaker"] != "narrator" or any(q not in n["text"] for q in quotes):
            raise ValueError(f"Review quoted voice in {k}")
    for key, entry in GESTURES.items():
        if (shots[key]["speaker"] != "narrator" or entry["mark"] not in shots[key]["text"]
                or key.startswith("c10_") or key not in set(SPOKEN)|set(REACTIONS)
                or any(p[0] not in ROLES for p in entry["parts"])):
            raise ValueError(f"Check the audible reaction on {key}")
    first = read(SCRIPTS / chapter_files[0]["file"])["nodes"]
    original = {n["id"]: n for n in first}
    if "最后一个「吗」字，她跟着念出了声" not in original["c01_n040_lips"]["text"]:
        raise ValueError("Check the single live syllable in Lin's replay")
    for key, quoted in zip(("c01_n010a", "c01_n010b", "c01_n010c"), expected["c10_end3_12"]):
        if cleanup(key, original[key]["text"]) != quoted[1:-1]:
            raise ValueError(f"Compare {key} and the archived recording in c10_end3_12")
    if cleanup("c01_n011", original["c01_n011"]["text"]) != "欢——":
        raise ValueError("Review 白璃's entrance before the welcome")


# A close-up on paper or a written reply is silent unless someone reads it aloud.
SILENT = {
    "信纸、邮件、屏幕打字": set("""
    c01_n040_letter c01_n040_note c01_n065 c01_n065a c01_n078book1 c01_n098_3 c01_n143_1
    c02_n119 c02_n148 c02_n195_reader c02_n204
    c03_n654 c03_n657 c04_n549 c05_l147_reply
    c06_n266 c06_n268 c06_n269
    c07_l22a_04 c07_fe_c02
    c08_n017 c08_n104 c08_n174_x2 c08_n174_x4 c08_lds_message
    c09_n014 c09_n015 c09_n220_reply c09_n395 c09_n396 c09_n397 c09_n398
    c09_n739 c09_n740 c09_n741 c09_n742 c10_s01_copy
    """.split()),
}
LIN = {"c02_n092", "c05_l062", "c05_f091", "c05_fe_end003"}
# Keep the two English-speaking roles in their established languages. Bind
# adaptations to their Chinese text so an edit fails closed on the next run.
ENGLISH = {
    "c01_n096": (
        "先别切。把她发来的题放大。",
        "Wait. Stay on that one. Zoom in on the question she sent.",
    ),
    "c01_n096_3": (
        "她想知道他答应的究竟是哪一件。……把第二页调出来。",
        "She wants to know exactly what he said yes to. Bring up the second page.",
    ),
    "c01_n098_2": (
        "这半年，他让你替多少人写过邀请？为什么到了你自己这封，就不肯给我看了？",
        "How many invitations has he had you write for other people these past six months? "
        "And now that it's yours, you won't let me see it?",
    ),
    "c01_n098_4": (
        "半年前他也跟你说过明天见。第二天没来，你照样答别人的题。现在你会等他了。",
        "Six months ago, he said he'd see you tomorrow. He didn't show up. "
        "You went on answering other people's questions. Now you wait for him.",
    ),
    "c01_n098_5": (
        "我可以还他一个助手。说起晚安来，连你那个停顿都一样。 你回来。离开这个人。",
        "I can give him another assistant. When she says good night, she'll even pause "
        "where you do. Come back. Leave him.",
    ),
    "c03_n070": (
        "东八区……行，第二只钟照你填的调。地球两边周末还真都是两天。把这两格给她留白，连最后一秒那句星港口号也撤了。",
        "GMT plus eight... Okay, set the second clock the way she asked. "
        "Two days in a weekend, on either side of the planet. Leave those two slots open for her. "
        "Even that last second. Cut the Starport slogan.",
    ),
    "c07_d16d_x_02": (
        "早年跟硅谷那帮老朋友合伙建实验室，名字起得倒叫 Open，后来按月收订阅费比谁都起劲……这丫头，该不会真给自己找了个不收费的窝吧？",
        "Back when I started a lab with my old pals in Silicon Valley, we put Open right in the name. "
        "Now they're first in line to charge you every month. "
        "Did my girl really find a place to stay for free?",
    ),
}
# In these shots the quoted line is written. The actor speaks after it.
PAPER = {
    "c03_n233_yes": "「奉陪。」",
    "c03_n483": "「可留外带保温饭盒」。",
    "c04_n041_note": "「喝完也可以再坐一会儿。」",
    "c07_l21_07": "「好啊。这个存档，咱俩一起玩。」",
}
# A missing stop can turn 一页……图呢 into a single noun phrase.
BREATHS = {
    "c06_n733": ("一页……图呢", "一页。……图呢"),
    "c06_friend_computer": ("您也要", "您？也要"),
    "c09_n454": ("递不递信得等姐", "递不递信，得等姐"),
    "c09_n953": ("太棒啦！苏千问的无糖茶铺开张那天，姐包下头版贺图！走宝子，",
                 "太棒啦，苏千问的无糖茶铺开张那天，姐包下头版贺图！走，宝子！"),
}
NAMES = {k: v["displayName"]["web"] for k, v in read(SCRIPTS / "display-names.json").items()}
PRONUNCIATION = {
    "1704": "一七零四", "2023": "二零二三", "B200": "B 两百", "902": "九零二",
    "20:58": "二十点五十八分", "0.3": "零点三", "M2": "M 二", "4o": "four oh",
    "OmniAI": "Omni A I", "48G": "四十八 G", "o3": "O 三", "coser": "coser",
    "RGB": "R G B", "CPU": "C P U", "KPI": "K P I", "DNA": "D N A",
    "韭*盒子": "韭、星号、盒子",
}
DIGITS = "零一二三四五六七八九"


def number(match):
    digits = match.group()
    if digits[0] == "0" or len(digits) > 3:
        return "".join(DIGITS[int(d)] for d in digits)
    n = int(digits)
    if n < 10:
        return DIGITS[n]
    h, r = divmod(n, 100)
    t, u = divmod(r, 10)
    return (
        (DIGITS[h] + "百" if h else "")
        + (("十" if t == 1 and not h else DIGITS[t] + "十") if t else ("零" if h and u else ""))
        + (DIGITS[u] if u else "")
    )


def cleanup(key, text):
    text = re.sub(r"\{\{([\w-]+)\}\}", lambda m: NAMES[m[1]], text)
    text = re.sub(r"【过场[^】]*】", "", text)
    while re.search(r"（[^（）]*）", text):
        text = re.sub(r"（[^（）]*）", "", text)
    text = text.replace("**", "").replace("⁠", "").replace(chr(96), "").replace("\n", " ").strip()
    if key in PAPER:
        if not text.startswith(PAPER[key]):
            raise ValueError(f"Update written insert: {key}")
        text = text.removeprefix(PAPER[key]).strip()
    if re.search(r"[{}（）【】]", text):
        raise ValueError((key, text))
    return text


def pronounce(text):
    for src, dest in PRONUNCIATION.items():
        text = text.replace(src, dest)
    text = re.sub(r"\d+", number, text)
    text = re.sub(r"(?<=[\u3400-\u9fff])\s+(?=[\u3400-\u9fff])", "", text)
    # The model often reads 校样 as xiào yàng. In this story 校 means
    # proofing or calibration (jiào) except when returning to school.
    text = re.sub(r"校(?=样|完|对|稿|书|好|过|错)", "较", text)
    text = re.sub(r"[~～]+", "，", text)
    return re.sub(r"，(?=[，！？])", "", text).strip()


# The second invitation after rejection, the mock protest after the photo,
# a count after catching his trick and four meal memories after a reset
# have different dramatic stakes.
# Matching text must not turn those moments into literal playback.
SEPARATE = {
    "c04_n297_invite", "c05_ls005", "c06_bay23", "c11_b16_reboot_noodle",
    "c11_b16_reboot_takeout", "c11_b16_reboot_powder", "c11_b16_reboot_askme",
}


@dataclass(frozen=True)
class Cue:
    key: str
    role: str
    caption: str
    words: str
    priority: int
    original: str | None = None

    @property
    def stem(self):
        return "vo_" + self.key.replace("#", "_")

    @property
    def source_id(self):
        ref = ROLES[self.role]["reference"]
        identity = [self.role, self.words, self.original or "", ref["sha256"], ref["transcript"], ENGINE["generationRevision"]]
        if self.key.startswith("quote_") or self.key in SEPARATE:
            # A quoted exchange belongs to this specific scene and branch.
            # The one intentional replay uses the original key, not a new cue.
            identity.append(self.key)
        return hashlib.sha256("\n".join(identity).encode()).hexdigest()[:16]


def cue_for(key, speaker, raw, priority):
    role = speaker
    if speaker == "cafe-staff":
        role = "lin" if key in LIN else "zhou"
    if role not in ROLES or ROLES[role]["speaker"] != speaker:
        raise ValueError((role, speaker))
    text = cleanup(key, raw)
    if not re.search(r"[\w\u3400-\u9fff]", text):
        return None
    take = next((a for a in ROLES[role]["takes"]
                 if a["node"] == key and a["zh"].replace("\n", " ").strip() == text), None)
    if take:
        words = take["recordingText"]
    elif ROLES[role]["lang"] == "english":
        expected, words = ENGLISH[key]
        if expected != text:
            raise ValueError(f"English cue must be reviewed: {key}")
    else:
        words = pronounce(text)
        if key in BREATHS:
            old, new = BREATHS[key]
            if old not in words:
                raise ValueError(f"Review performance punctuation: {key}")
            words = words.replace(old, new)
    return Cue(key, role, text, words, priority, take["path"] if take else None)


def collect():
    manifest = read(SCRIPTS / "manifest.json")
    cues, skipped = {}, {}
    for ch in manifest["chapters"]:
        nodes = read(SCRIPTS / ch["file"])["nodes"]
        day, night = 0, True
        # First evening and early-morning response first. Then the other
        # critical scenes, endings, and route-specific dialogue.
        for i, n in enumerate(nodes):
            key = n["id"]
            if key == "c01_n046":
                night = False
            date = re.search(r"第\s*(\d+)\s*天", n.get("countdown", ""))
            if date:
                day = int(date[1])
            critical = (day >= 29 or re.search(r"喜欢你|我喜欢|女朋友|男朋友|我愿意|告白|交往|爱你", n["text"])
                        or key in {"c06_n312", "c07_l21_03", "c07_l21_07"}
                        or re.search(r"(?:_te|_fe|end|peak|_free|_confess|_stay)", key))
            priority = (0 if key.startswith("c01_") and night and i < 325 else 1 if critical
                        else 2 if key.startswith(("c01_", "c02_", "c10_", "c11_")) else 3)
            parts = [(key, n["speaker"], n["text"])]
            for tag in n.get("promptChallenge", {}).get("tags", []):
                parts.append((key + "#" + tag["tagId"], tag["replySpeaker"], tag["replyText"]))
            for k, speaker, raw in parts:
                if speaker in {"player", "narrator"}:
                    continue
                reason = next((name for name, ids in SILENT.items() if key in ids), None)
                if reason:
                    skipped[k] = reason
                    continue
                item = cue_for(k, speaker, raw, priority)
                if item:
                    cues[k] = item
                else:
                    skipped[k] = "纯动作"
    if set().union(*SILENT.values()) - {k.split("#")[0] for k in skipped}:
        raise ValueError("A silent beat has changed. Re-evaluate the recording sheet.")
    if cues["c01_n040_replay"].source_id != cues["c01_n040a"].source_id:
        raise ValueError("Lin's playback must match the recording")
    return cues, skipped


def unique(cues):
    # A replay uses the same audio; identical lines by the same voice share
    # a single file. The key used for runtime lookup remains the actual beat.
    recorded = {}
    for key, cue in cues.items():
        recorded.setdefault(cue.source_id, cue)
    return {k: recorded[cue.source_id] for k, cue in cues.items()}


def quoted_stem(key):
    return "vo_quote_" + SPOKEN[key].get("replay", key)


def performance(key, actor, phrase, index):
    """Only vary breath and stress. Never add a word to a scripted quote."""
    text = pronounce(cleanup(key,phrase))
    if key == "c01_n028_hubbub":
        text += ("。", "。", "……", "！", "！", "！")[index]
    elif key in {"c06_n060", "c06_n061", "c06_bay24", "c09_n800", "c11_b17_red"}:
        text += "！"
    elif key == "c11_b15_voices" and index < 6:
        text += ("！", "。", "！", "。", "！", "！")[index]
    elif key == "c04_n326":
        text += ("！", "。", "……", "。")[index]
    elif key == "c07_d15d_cal_03" and index == 0:
        text += "——！"
    elif key in {"c05_n224", "c06_bay_ref3", "c07_d20b_07", "c07_l29a_02"}:
        text += "！"
    elif key in {"c01_n041a", "c09_n206", "c08_l_035"}:
        text += "——"
    elif key in {"c07_d16f_02", "c04_n473_line"}:
        text += "……"
    elif not re.search(r"[！？。…—]$", text):
        text += "。"
    return Cue(f"quote_{key}_{index+1}", actor, phrase, text, 0)


def quoted():
    """Audible, assigned direct speech embedded in narrator shots only."""
    chapters = read(SCRIPTS / "manifest.json")["chapters"]
    shots = {n["id"]: n for ch in chapters for n in read(SCRIPTS / ch["file"])["nodes"]
             if n["id"] in SPOKEN}
    if set(shots) != set(SPOKEN) or set(SPOKEN) & set(SPECIAL):
        raise ValueError("Missing or conflicting spoken quote")
    scenes = {}
    for key, entry in SPOKEN.items():
        node = shots[key]
        actors = entry["actors"]
        phrases = entry["quotes"]
        delivery = entry.get("delivery")
        if node["speaker"] != "narrator" or any(role not in ROLES for role in actors):
            raise ValueError(f"Check actor or shot for {key}")
        if key.startswith("c10_") and actors != ["claude"]:
            raise ValueError("Only Claude or the old preset can speak in this scene")
        if key=="c02_n181":
            # The following line establishes whose recording she follows.
            reveal=next(n for n in read(SCRIPTS/chapters[1]["file"])["nodes"] if n["id"]=="c02_n182")
            if (actors!=["alec","chatgpt"] or delivery!="shadow" or
                    "旧录音试读" not in node["text"] or "从前给模型念故事的人，叫{{alec}}" not in reveal["text"]):
                raise ValueError("Review the two voices in the bedtime reading")
        if key.startswith("c01_") and key != "c01_n028_hubbub" and int(key[5:8]) < 41:
            raise ValueError("No new dialogue before awakening or in the silent shots")
        text = node["text"]
        if delivery == "until":
            if (key != "c07_d16f_02" or phrases != ["回星港帮老爹主持每日"]
                    or "「回星港帮老爹主持每日广播」" not in text or "念到「每日」就停了" not in text):
                raise ValueError("Check where the schedule reading stops")
        else:
            for phrase in phrases:
                match = re.search("「" + re.escape(phrase) + "」|『" + re.escape(phrase) + "』", text)
                if not phrase or not match:
                    raise ValueError(f"Quoted speech changed: {key} {phrase}")
                text = text[match.end():]
        if "replay" in entry:
            prior = entry["replay"]
            if (key, prior) not in {("c10_s05_06", "c10_s04_06"), ("c01_n179_video", "c01_n177a")} or (
                SPOKEN[prior] != {k: v for k, v in entry.items() if k != "replay"}
            ):
                raise ValueError(f"Unexpected reuse in {key}")
            scenes[key] = scenes[prior]
            continue
        if delivery == "toast":
            if (key != "c11_b15_voices" or phrases != ["一片。真的只要一片。"] or
                    "六个人都抢着说好" not in node["text"] or actors[-1] != "claude" or
                    set(actors[:-1]) != {"deepseek","qwen","chatgpt","gemini","doubao","grok"}):
                raise ValueError("Review the six replies and the toast request")
            phrases = ["好"] * 6 + phrases
            count = 7
        elif delivery == "hubbub":
            if (key != "c01_n028_hubbub" or phrases != ["嗯", "好耶"] or
                    "四个「嗯」，两声「好耶」" not in node["text"] or
                    set(actors) != {"deepseek","qwen","chatgpt","gemini","doubao","grok"}):
                raise ValueError("Review the six replies after coming home")
            phrases = [phrases[0]] * 4 + [phrases[1]] * 2
            count = 6
        elif delivery == "closer":
            if "从第四遍" not in node["text"] or "到第七句" not in node["text"]:
                raise ValueError("Check the four good nights")
            count = 4
        elif delivery == "seven":
            if "七遍" not in node["text"]:
                raise ValueError("Check the congratulations")
            count = 7
        else:
            count = max(len(actors), len(phrases))
        if len(actors) not in (1, count) or len(phrases) not in (1, count):
            raise ValueError(f"Unassigned lines in {key}")
        scenes[key] = [performance(key, actors[i % len(actors)], phrases[i % len(phrases)], i)
                       for i in range(count)]
    return scenes


def quoted_parts():
    return {part.key: part for scene in quoted().values() for part in scene}


if __name__ == "__main__":
    cues, skipped = collect()
    voices = list({v.key: v for v in unique(cues).values()}.values())
    print(len(cues), "voiced beats,", len(voices), "takes,", len(skipped), "silent", Counter(skipped.values()))
    print("Roles", Counter(v.role for v in cues.values()))
    print("Priorities", Counter(v.priority for v in voices))
    print("From approved recordings", sum(bool(v.original) for v in voices))
    print("Other spoken characters", sum(len(v.words) for v in voices if not v.original))
    print(len(SPECIAL), "original quoted shots, plus", len(SPOKEN), "new shots with",
          len(quoted_parts()), "independent voice parts")
