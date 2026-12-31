"""校验并编排 Web 镜头。只读现行剧本和已审图，--print 输出可直接交接的演出表。"""
import argparse
import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "studio/server"))
import draft  # noqa: E402


BOOK = draft.read_draft()
N = {n["id"]: n for chapter in BOOK["chapters"] for n in chapter["nodes"]}
S = {scene["id"][3:]: scene for scene in BOOK["art"]["scenes"]}
SID = {i: s[3:] for i, s in BOOK["sceneByNode"].items()}
ORDER = list(N)
INDEX = {n: j for j, n in enumerate(ORDER)}
SCENES = defaultdict(list)
for key in N:
    SCENES[SID[key]].append(key)
assert len(SID) == len(N) and set(SCENES) == set(S)
ROLES = dict(zip("璃克绫沈格苏暖李店强林陆裘达闻",
                 "chatgpt claude gemini deepseek grok qwen doubao film-li cafe-staff rider-qiang liang musk huang dario alec".split()))
MAINS = list(ROLES.values())[:7]
CG = {i for i, n in N.items() if n.get("anchors", {}).get("cg")}
DESK = {i for i, n in N.items() if n.get("desk") or n.get("omni")}
FILE = ROOT / "scripts/performance/staging.json"
CAT = json.loads((ROOT / "studio/cast/catalog.json").read_text("utf-8"))
SUITS = {(e["actor"], e["mood"]) for e in CAT["entries"] if e["status"] == "drawn"
         and (e.get("series") in {"dialogue", "action"} or e["mood"] in ("casual", "swim", "base", "emptyhand", "unarmed", "structured", "flustered", "nostalgic", "pout",
                            "refactor", "foggy_shy", "apologetic", "resolute", "smug_catch", "blush_excuse",
                            "ledger_calc", "deep_think", "steam_busy", "pout_tail", "taunt_grin",
                            "wings_blush", "manager_ready", "fan_blush", "apology_award", "cuecard_mute", "scarf_shy"))}
BG = {p.stem for p in (ROOT / "assets/backgrounds").glob("bg_*.webp")}


def emotion_table():
    # 没有对应动作时回本人原装。奖状、提词板、账本、起雾眼镜和遮脸道具由明确动作触发。
    aliases = {
        "chatgpt": {
            "structured": "proud thinking smug",
            "nostalgic": "laugh",
            "flustered": "shy surprise",
            "pout": "sad cold",
        },
        "claude": {
            "resolute": "serious",
            "apologetic": "sad surprised surprise",
        },
        "gemini": {
            "smug_catch": "smug proud",
            "blush_excuse": "shy",
        },
        "deepseek": {
            "deep_think": "thinking serious",
            "pout_tail": "sad",
        },
        "grok": {
            "taunt_grin": "smug smirk tease teasing",
            "wings_blush": "shy",
        },
        "qwen": {
            "manager_ready": "serious think",
        },
        "doubao": {
            "scarf_shy": "shy flustered",
        },
    }
    moods = {}
    for actor in MAINS:
        anchors = {n["anchors"]["emotion"] for n in N.values() if n["speaker"] == actor
                   and n.get("anchors", {}).get("emotion")}
        lookup = {key: mood for mood, keys in aliases[actor].items() for key in keys.split()}
        moods[actor] = {tag: tag if (actor, tag) in SUITS else lookup.get(tag, "base")
                        for tag in sorted(anchors)}
    return moods


EMOTIONS = emotion_table()
SCENE = defaultdict(dict)
NODE = defaultdict(dict)


def select(spec):
    """c03 n093 n100:n106 @n220 指单拍、包含两端的分镜段或整个分场。"""
    prefix, *terms = spec.split()
    prefix += "_"
    assert terms, spec
    for term in terms:
        if term.startswith("@"):
            sid = prefix + term[1:]
            assert sid in S, sid
            yield from SCENES[sid]
        elif ":" in term:
            left, right = [prefix + token for token in term.split(":")]
            first, last = INDEX[left], INDEX[right]
            assert first <= last, (left, right)
            yield from ORDER[first:last + 1]
        else:
            assert prefix + term in N, prefix + term
            yield prefix + term


def fields(bg=None, who=None, **kwargs):
    if bg is not None:
        kwargs["bg"] = "bg_" + bg
    if who is not None:
        # “-”为空景，“~”为远景通话或屏内，“+”为现实。多人先后即画面上的左右顺序。
        if who == "-":
            kwargs["mode"] = "empty"
        else:
            kwargs["mode"] = "remote" if who.startswith("~") else "stage"
            kwargs["cast"] = [ROLES[k] for k in who.lstrip("~+")]
    return kwargs


def scene(spec, bg=None, who=None, **kwargs):
    prefix, *terms = spec.split()
    for term in terms:
        key = prefix + "_" + term
        assert key in S, key
        SCENE[key].update(fields(bg, who, **kwargs))


def cut(spec, bg=None, who=None, **kwargs):
    cue = fields(bg, who, **kwargs)
    for key in select(spec):
        NODE[key].update(cue)


def actors(spec, who, **kwargs):
    cut(spec, who=who, **kwargs)


def mood(spec, which, value):
    for key in select(spec):
        for role in which:
            NODE[key].setdefault("moods", {})[ROLES[role]] = value


def effective(key):
    cue = {**SCENE.get(SID[key], {}), **NODE.get(key, {})}
    n = N[key]
    cue.setdefault("bg", S[SID[key]]["bg"])
    cue.setdefault("mode", "stage")
    cue.setdefault("cast", n.get("stageCast", []))
    if key in DESK and not cue.get("inset"):
        away = n.get("omni", {}).get("away", [])
        cue["cast"] = [role for role in cue["cast"] if role in away]
    if key in CG or cue["mode"] == "empty":
        cue["cast"] = []
    return cue


def mood_of(key, role):
    cue = effective(key)
    if role in cue.get("moods", {}):
        return cue["moods"][role]
    emotion = N[key].get("anchors", {}).get("emotion") if N[key]["speaker"] == role else None
    return EMOTIONS.get(role, {}).get(emotion, "base")


def reachable(start):
    seen = set()
    queue = [start]
    while queue:
        key = queue.pop()
        if key in seen:
            continue
        seen.add(key)
        n = N[key]
        if n.get("next"):
            queue.append(n["next"])
        for successor in n.get("choices", []) + n.get("nextIf", []) + n.get("promptChallenge", {}).get("tags", []):
            queue.append(successor["next"])
    return seen


def locations():
    # 分场的独处标记不决定位置。先分伞下和家中，再按台灯、餐桌和床边定位。
    for sid, entry in S.items():
        if entry["bg"] == "bg_private_moment_day":
            if sid in {"c08_l_001", "c08_f_001"}:
                SCENE[sid]["bg"] = "bg_private_moment_rain"
            elif sid not in {"c07_l29a_01", "c07_f29a_01", "c09_n549"}:
                SCENE[sid]["bg"] = "bg_1704_lamplight_night"
    scene("c01 n017c", "noodle_shop_night")
    cut("c01 n020c_home", "1704_screen_night", "-")
    # 从桥下望向便利店，谈完再进楼。仅在窗前和买茶期间用反打。
    cut("c07 l26b_m1:l26b_m4 f26b_m1:f26b_m4 te_sty_d2", "storefront_night")
    cut("c08 n146:n149 l_005_x1:l_007_laps f_005_x1:f_005_x4", "storefront_night")
    # 绕圈的应答仍在感应门旁。夹地图回屋，朋友道别则在连廊。
    cut("c08 l_008 l_008_free", "desk_midnight", "苏")
    cut("c08 f_007 f_008", "home_corridor_rain", "苏")
    scene("c02 n199", "metro_car_dusk")
    cut("c02 n202:n204", "garage_study_dusk", "闻")
    cut("c06 n694", "metro_car_dusk", "-")
    scene("c06 bay", "east_bay_afternoon")
    scene("c07 d17c_a1", "rooftop_dusk")
    scene("c07 l23b_01 f23b_01", "rooftop_cloudy")
    scene("c08 fe_02 fes_02", "cafe_corner_day")
    scene("c05 lc023", "cafe_glazing_dusk")
    cut("c05 ls023 ls024_print", "cafe_glazing_dusk")
    # 四号桌在店里，沿用各场的室内机位。走出铜铃门或在外带窗相见才拍街角。
    scene("c10 s14_01", "home_landing_night", "-")
    cut("c01 n095:n098_5", "audit_room_night", "达")
    cut("c01 n202:n204", "edge_room_night", "裘")
    cut("c02 n158:n160", "hangzhou_desk_night", "林")
    cut("c02 n158", crop=[1.85, 935, 543])
    # 外层仍在书桌，画面里的斧、徽章和门框不能越过屏缘。
    actors("c01 n170", "~克", inset="bg_sandbox_claude_study")
    actors("c01 n171:n173", "~格克", inset="bg_sandbox_claude_study")
    actors("c01 n174", "~克", inset="bg_sandbox_claude_study")
    actors("c01 n179_1", "~格", inset="bg_sandbox_claude_study")
    actors("c01 n154b n154b_1", "~沈", inset="bg_sandbox_deepseek_pantry", moods={"deepseek": "base"}, desk=False)
    scene("c04 n462", "rental_desk_powered_day")
    scene("c04 n465", "rental_desk_powered_night")
    scene("c04 n486", "desk_dusk")
    scene("c11 b16_keys", "desk_dusk")
    scene("c11 b16_socket", "rental_desk_powered_night")
    # 接线前给空墙插和未亮的原机近景。首声响应切回全景，让出主屏。
    cut("c04 n462", "rental_desk_day", crop=[2.16, 1309, 818])
    cut("c11 b16_socket", "rental_desk_night", crop=[2.16, 1309, 818])
    # 烤箱口和同一间屋子里其余人围过来的餐台。回厨房收拾时续用原角度。
    cut("c03 n390:n398 n403:n405 n590:n598 n603:n605", "1704_counter_day")
    scene("c06 n507 n729", "1704_counter_day")
    actors("c03 n402_reply n402_under", "璃")
    # H21 各路线共用一次过场，前后的样书、玄关与本人拿着手机的拍子移出。
    for sequence in ("c03 n437:n439 n637:n639", "c04 n357:n359", "c05 @l070 @f100",
                     "c06 n419:n421 n648:n650", "c07 @l25b_cut_01 @f25b_cut_01",
                     "c08 l_043:l_045 f_043:f_045", "c09 @n425 @n773"):
        cut(sequence, "street_bench_day", "暖沈", cutaway=True)
    # 两位画手回到门内。门轴、鞋柜与伞能在昼夜两个视图里逐一认出。
    for sequence in ("c03 n440 n640", "c04 n360:n361_slippers", "c05 l073:l075 f103:f106",
                     "c06 n422:n426 n651:n658", "c07 l25b_ret_01:l25b_p2_02 f25b_ret_01:f25b_p2_02",
                     "c08 l_046 f_046", "c09 n430:n432 n778:n781"):
        cut(sequence, "1704_foyer_night")
    # 看速写时沈浔已经收碗回窗，桌子收起来，回到折起的沙发床旁。
    cut("c09 n165:n180", "1704_lounge_night")
    # 第 30 晚只见门锁，售与未售都不见门牌、高架或室内。进门后恢复各自灯色。
    for section in ("c03 n759", "c04 n520 n526", "c05 l179 f214",
                    "c07 l30b_app1 f30b_app1 l30b_sty1 f30b_sty1", "c08 d30_06 fd30_06",
                    "c09 n581 n585 n938 n942"):
        scene(section, "home_landing_night", "-", crop=[2.84, 340, 612])
    # 回忆中的门锁先让位给茶行。读完申请才走到门口，进屋后恢复书桌。
    cut("c03 n760:n766", "overpass_night", "-", crop=[1, 960, 540])
    cut("c03 n768 n769", "desk_midnight", "-", crop=[1.14, 912, 538])
    cut("c06 n789", "home_landing_night", "-", crop=[2.84, 340, 612])
    # 临窗包间夜雨、周六夜用夜灯，傍晚晴天不提前下雨。
    scene("c02 n176", "cafe_night")
    # 六点半试茶仍有天光。七点二十提词板避开反光，窗上开始挂雨，接门外的伞。
    cut("c08 n262:n268", "cafe_night")
    scene("c09 n336 n688", "cafe_night")
    # 旧日搬入只作旧事的空镜。镜中人尚未觉醒，不跟入镜。
    cut("c03 n688", "desk_moving_night", "-")
    cut("c03 n691", "1704_slippers_night", "-")
    # 公寓夜景，反打取床与工牌，右侧墙缘让出画面。
    cut("c01 n017a", "1704_last_meatball_night", "-", desk=False)
    cut("c01 n024a", "1704_rig_night", "-", desk=False)
    cut("c01 n037_group:n037_dark", "1704_pillow_night", "-")
    cut("c01 n207_quiet", "1704_rig_night", "-")
    cut("c01 n135 n136", "1704_floor_day", "-")
    cut("c01 n214 n215", "1704_rack_night", "-")
    cut("c10 s01_cut s01_06", "1704_rig_night", "-")
    cut("c10 s01m_07:s01m_11", "1704_reverse_night", crop=[1.43, 682, 535])
    cut("c10 s01z_03", "1704_pillow_night", "-")
    cut("c05 n215_preview", "1704_mirror_day", "-")


def first_week():
    # M01 三顿晚饭互斥。她先越过屏沿，筷子、手或靴子先于整个人。
    actors("c01 n018a:n019a_try", "暖")
    # 只听见她在右手边。转头以前不能先给正脸，敲桌路先看两只手。
    cut("c01 n018b:n019b_yes", "1704_mouse_floor_night")
    actors("c01 n018b:n018b_voice n018b_tap:n018b_swap", "-")
    actors("c01 n018b_habit", "苏")
    actors("c01 n018b_look:n019b_map n019b_bell:n019b_try", "苏")
    actors("c01 n017a_water n019b_wait_hall n019b_pickup", "-")
    mood("c01 n017b2:n019b_map", "苏", "manager_ready")
    mood("c01 n019b_sip:n019b_taste", "苏", "base")
    actors("c01 n018c1:n019c_stools", "格")
    actors("c01 n019c3", "-")
    actors("c01 n028_cap n028_pen n028_turn n028_return", "克")
    # 早晨蓝格空着。手机给两个人听，重播邮件时她仍在你膝边。
    actors("c01 n039:n041_yes", "沈")
    # 换人是因为她们先回了各自的窗口。手机、卡片与纸条无需切换机位。
    actors("c01 n045_shift", "璃")
    actors("c01 n045_wrap n050a n050_light", "暖")
    actors("c01 n045_spoon", "绫")
    actors("c01 n048_knock n050", "苏")
    actors("c01 n050_book", "克")
    # 咖啡馆，先过街。三秒灯后从后巷绕进店。
    cut("c01 n051", "overpass_day", "-")
    cut("c01 n051a n052", "overpass_day", "~克")
    actors("c01 n056:n056b", "克")
    # 同一顿晚饭里，角色听你说话时仍在桌旁，主屏里留空的格子不能复原。
    actors("c01 n061a n062:n063f n064_tissue n064e n064g", "暖")
    actors("c01 n064 n064_spoon n064_hand n064_serve n064_seen n064_ask n064_bet_spoon "
           "n064_bet_hook n064_bet_steam n070a n071 n072a n072b", "苏")
    actors("c01 n064_page n064_free n064_reader n064_erase n064_now n064_pitch n064_try "
           "n064_reply n064c n074 n074b", "克")
    actors("c01 n069b1:n069b3 n069c4", "格")
    # 晨间按不同约定醒来。粉灯与后来的红、琥珀双灯为两条来路。
    scene("c01 n075r", who="格")
    scene("c01 n075s", who="暖克")
    actors("c01 n078tea:n078teac2", "苏")
    actors("c01 n078game:n079 n081a n081coupon n081coupon1 n081az:n082a", "格")
    actors("c01 n081ay:n081ay2 n082d:n082f", "沈格")
    actors("c01 n081b:n082b2", "暖")
    actors("c01 n081c:n082c2", "绫")
    actors("c01 n082g:n083", "克")
    actors("c01 n079_3", "暖绫格")
    actors("c01 n082b_half", "暖")
    # 周日晚只在重新看暂停提示及输入回执时，才让整块显示器占满视野。
    actors("c01 n091 n091_2 n091_3 n091_5 n091_6 n094_2 n099_2 n100a n100a_1 n100a_3 n100a_4 "
           "n100b n100b_2 n100b_4 n101 n101_1 n101_3 n101_5 n103b n104b_1 "
           "n105 n105_2 n105_4 n106 n106_answer", "克")
    actors("c01 n107 n109a n109b n109b_sent", "沈")
    actors("c01 n125 n128_tea n131a n131b n163 n178b n178c n198_end n199_wait n199_run n199_say n200 n201", "克")
    # 星港只传来试播录音。左耳的读诗通话直到钥匙插进锁眼才挂断。
    actors("c01 n084_1 n085 n085_2:n087a n087b n087b_1", "~格")
    actors("c01 n085_1", "-")
    actors("c01 n084_2 n089", "李")
    actors("c01 n090:n090_2 n119:n122_2", "~克")
    actors("c01 n122_3 n123", "~暖")
    actors("c01 n116", "~沈")
    actors("c01 n116_2", "~苏沈")
    # 茶的分支才给校对员实体席位，另两条只在屏内打趣。
    actors("c01 n137 n138c", "璃")
    actors("c01 n139c", "~绫")
    actors("c01 n139_ruler", "~克")
    actors("c01 n142", "~沈")
    actors("c01 n142_2", "~璃")
    actors("c01 n143_1", "-")
    actors("c01 n144 n144_time n146 n148", "~沈")
    # 手机只放大林老师实际寄来的附件，外层不离开天桥。
    actors("c01 n145", "-")
    actors("c01 n149:n150_note", "沈")
    actors("c01 n154a n153b", "沈")
    # 同一对屏幕，主屏只呈现失准的局部，副屏留给说话和画画的人。
    cut("c01 n156:n159_2", crop=[1.61,852,475])
    actors("c01 n157 n158", "~沈")
    actors("c01 n159_1", "-")
    actors("c01 n159_2", "~暖")
    actors("c01 n159_spoon", "~绫")
    actors("c01 n161", "克")
    actors("c01 n166", "-")
    actors("c01 n168", "~克")
    actors("c01 n176", "克")
    actors("c01 n177a", "沈克")
    actors("c01 n179", "克")
    actors("c01 n185:n191", "沈璃")
    actors("c01 n191_2", "沈璃")
    actors("c01 n193", "~克")
    # 黄总只从通话窗口出现。监测室里看不到家中人物。
    actors("c01 n195:n197a n198a n198b", "~裘")
    actors("c01 n197b n197b_1", "克")
    actors("c01 n207_answer n213a", "~暖")
    actors("c01 n207_batch", "~格")
    actors("c01 n208", "~格沈")
    actors("c01 n209", "~绫")
    actors("c01 n209_2", "克")


def second_week():
    actors("c02 n009:n013", "~绫")
    # 隐私膜只有取号离开男主的过场可同屏。回柜台时，她们在耳机里。
    actors("c02 n053", "璃绫")
    actors("c02 n054 n055", "李璃绫")
    mood("c02 n053:n055", "璃绫", "casual")
    actors("c02 n058 n059", "李")
    actors("c02 n060", "~璃")
    actors("c02 n060_glass n060_stop", "-")
    actors("c02 n117 bay_office2", "-")
    actors("c02 n117_eight", "~沈")
    actors("c02 bay_office bay_office1", "~沈绫")
    actors("c02 n155 n156", "~林")
    actors("c02 n157 n157_measure n157_call n157_dinner", "沈")
    actors("c02 n157_rice", "~林")
    actors("c02 bay_invite:bay_invite4", "绫")
    actors("c02 bay_invite5", "~暖")
    actors("c02 bay_tune:bay_mat", "~璃")
    actors("c02 n172_seal:n174", "~沈")
    actors("c02 n175", "-")
    actors("c02 n176:n178", "绫")
    cut("c02 n179", "overpass_night", "-")


def handover():
    # 首次重新开机后只有声音，琥珀灯亮过三秒才出现现实立绘。
    actors("c04 n460:n463", "-")
    actors("c04 n464:n464_listen", "~克")
    actors("c04 n464_photo:n464_poem", "克")
    actors("c04 reboot_ask:reboot_votes", "~沈")
    actors("c11 b16_reboot_ask:b16_reboot_votes", "~沈")
    actors("c04 n465:n468", "沈克")
    actors("c04 n469:n474 n476:n480", "克")
    actors("c04 n475", "格克")
    cut("c04 n457:n459", "1704_packed_day")
    cut("c04 n460", "1704_vacated_day", "-")
    cut("c11 b16_keys:b16_last", "1704_packed_dusk")
    cut("c11 b16_off", "1704_vacated_dusk", "-")
    actors("c11 b16_window:b16_keep b16_off b16_socket b16_seven", "-")
    actors("c11 b16_back b16_cup", "~克")
    actors("c11 b16_chair:b16_answer", "克")
    actors("c11 b17_batch", "~沈")
    actors("c11 b17_paid", "-")
    actors("c11 b17_page:b17_book", "克")
    actors("c11 b17_gather:b17_join", "璃克绫沈格苏暖")
    cut("c11 b17_join", "rental_fridge_night", "-")
    actors("c11 b17_window", "-")
    # 签约不能单独决定地址。仅在真正交钥匙后可达的后续拍设置条件替换。
    after = reachable("c04_n462") | reachable("c11_b16_socket")
    cut("c06 n852:n855", saleCg="cg_deepseek_treetops")
    moved = {"bg_desk_day": "bg_rental_desk_powered_day", "bg_desk_midnight": "bg_rental_desk_powered_night",
             "bg_1704_lamplight_night": "bg_rental_lamplight_night",
             "bg_1704_foyer_day": "bg_rental_foyer_day",
             "bg_1704_window_night": "bg_rental_desk_powered_night",
             "bg_1704_rings_day": "bg_rental_rings_day",
             "bg_1704_table_night": "bg_rental_table_night", "bg_1704_counter_day": "bg_rental_counter_day",
             "bg_1704_counter_night": "bg_rental_counter_night",
             "bg_1704_table_day": "bg_rental_table_day", "bg_home_landing_night": "bg_rental_landing_night",
             "bg_1704_foyer_night": "bg_rental_foyer_night", "bg_building_lobby_night": "bg_rental_lobby_night"}
    for sid, keys in SCENES.items():
        # 绕回创客公寓数八十三步时只到原来的单元门口，不进家门。
        replacements = {key: moved[effective(key)["bg"]] for key in keys
                        if key in after and key != "c09_n984" and effective(key)["bg"] in moved}
        if len(replacements) == len(keys) and len(set(replacements.values())) == 1:
            SCENE[sid]["saleBg"] = replacements[keys[0]]
        else:
            for key, bg in replacements.items():
                NODE[key]["saleBg"] = bg


def wardrobe():
    # 未过更衣帘、初次分开以及太阳落下后，都不能出现泳装。
    actors("c02 bay:bay6", "沈格绫苏")
    mood("c02 bay:bay6", "沈格绫苏", "casual")
    actors("c02 bay7 bay_melon:bay_game4 bay_hush:bay_hush5 bay_gold bay_gold2", "-")
    actors("c02 bay8 bay9 bay_game5:bay_game7_later", "格", portrait=True)
    actors("c02 bay_wet", "苏")
    actors("c02 bay_wet1", "绫")
    actors("c02 bay_ferry:bay_ferry7_later", "沈", portrait=True)
    actors("c02 bay_view:bay_view7_later", "绫")
    actors("c02 bay_glass:bay_glass7_later", "璃", close=True)
    actors("c02 bay_press:bay_press7_later", "克", close=True)
    actors("c02 bay_hush6:bay_hush_voice bay_gold3 bay_gold4", "暖", portrait=True)
    actors("c02 bay_gold1", "格", portrait=True)
    actors("c02 bay_gold5", "苏绫格")
    actors("c02 bay_gold6", "绫")
    mood("c02 bay_gold5 bay_gold6", "苏绫格", "casual")
    # 重游先被偷袭，回头时水枪仍在背后。冰棒、球、触碰都不能抢跑。
    actors("c06 bay", "-")
    actors("c06 bay1 bay4", "格", portrait=True)
    actors("c06 bay3", "苏")
    actors("c06 bay7:bay9 bay31 bay32 bay_pair8", "暖", portrait=True)
    actors("c06 bay10", "璃", close=True)
    actors("c06 bay11 bay_sand bay14 bay_look bay_bag bay_pick:bay_pair7 bay_pair9:bay_pair11", "沈",
           portrait=True)
    actors("c06 bay16", "苏")
    actors("c06 bay26", "沈")
    actors("c06 bay_ref2:bay_ref7 bay_ref16:bay_ref_clap", "璃", close=True)
    actors("c06 bay_ref8 bay_ref11", "沈", portrait=True)
    for sequence in ("c02 bay8:bay_gold4", "c06 @bay"):
        for key in select(sequence):
            who = effective(key)["cast"]
            if who:
                NODE[key]["moods"] = {role: "swim" for role in who}
    scene("c06 bay_home", who="沈", moods={"deepseek": "casual"})
    # 私约与街口。成套衣着只在离席、熄灯或回窗之后切换。
    scene("c03 n321", who="璃", moods={"chatgpt": "casual"}, close=True)
    actors("c03 n341 n342 n541 n542", "-")
    actors("c03 n200:n208", "璃")
    actors("c03 n209:n211", "璃李")
    mood("c03 n200:n211", "璃", "casual")
    actors("c03 n794", "-")
    scene("c10 end1_10", who="克", moods={"claude": "casual"}, close=True)
    actors("c10 end1_15", "-")
    scene("c05 te_a009 te_b007 te_c006", who="绫")
    scene("c07 d17c_a1", who="格", moods={"grok": "unarmed"})
    scene("c08 fe_02 fes_02", moods={"qwen": "manager_ready", "cafe-staff": "zhou"})
    scene("c09 n600 n963", who="暖", moods={"doubao": "casual"})
    scene("c09 n958 n975", who="暖", moods={"doubao": "base"})
    actors("c09 n951_corner n954 n957", "暖")
    # n596 还在追赶，到路灯前才看见红围巾。
    actors("c09 n433:n439_two", "暖")
    actors("c09 n616:n620", "-")


def doubao():
    # 第九章许多分场只在开场有 stageCast。按真实到场时序给同一组连续镜头排位。
    for who, scenes in (
        ("暖", "n028 n048 n125 n165 n251 n284 n351 n485 n525 n549 n563 n631 n681 n817 n828 n878 n904"),
        ("格暖克", "n020"),
        ("绫暖", "n001 n665"),
        ("暖格克", "n081"),
        ("璃沈暖", "n092"),
        ("沈暖克", "n101 n138"),
        ("沈", "n114_morning n164_key"),
        ("暖", "n185"),
        ("格绫暖", "n213"),
        ("苏暖璃", "n275 n621"),
        ("暖", "n316"),
        ("苏暖", "n336 n688 n702 n919"),
        ("暖", "n366 n716"),
        ("璃暖克", "n399 n743"),
        ("沈暖", "n406 n430 n753 n778"),
        ("暖璃", "n445"),
        ("克", "n458 n801"),
        ("店", "n465 n809"),
        ("璃暖格", "n496 n842"),
        ("暖", "n504 n851"),
        ("克暖沈", "n515 n867"),
        ("格暖克", "n532 n569 n885 n926"),
        ("苏暖沈", "n576 n587 n933 n944"),
        ("格沈", "n678"),
    ):
        scene("c09 " + scenes, who=who)
    # 初次敲门、试刊和游戏。醒着的伙伴从屏里说话时不占用桌边座位。
    actors("c09 n001 n028 n047 n071 n081:n081_pages", "-")
    actors("c09 n002", "~绫")
    actors("c09 n003", "绫")
    actors("c09 n010:n012", "~绫")
    actors("c09 n013:n019", "~暖")
    actors("c09 n022", "-")
    actors("c09 n055_cart:n057", "暖李")
    scene("c09 n072", who="~格沈")
    actors("c09 n077", "~绫")
    actors("c09 n078:n080", "~暖")
    actors("c09 n082:n090", "暖格")
    actors("c09 n103 n104", "-")
    actors("c09 n105 n106", "沈")
    actors("c09 n107:n111", "沈暖")
    scene("c09 n115", who="~沈")
    # 红灯拨号时玩家看不到她低头作画。切回街巷后，绕出柱子才并肩走。
    actors("c09 n131:n134", "~暖")
    actors("c09 n135:n137", "暖")
    scene("c09 n149", who="~暖")
    actors("c09 n149", "-")
    actors("c09 n160 n161", "~沈")
    actors("c09 n162:n164", "暖")
    actors("c09 n185 n185_order n186", "强")
    actors("c09 n115 n549 n904", "-")
    actors("c09 n091", "暖格")
    actors("c09 n316", "~暖")
    actors("c09 n316_toast n665_toast", "克暖")
    actors("c09 n706:n715", "暖")
    actors("c09 n202 n206:n208 n210:n212", "暖")
    actors("c09 n203:n205 n209 n212_start", "~格")
    scene("c09 n219", who="~暖")
    cut("c09 n224 n225", "cafe_glazing_dusk", "苏")
    actors("c09 n229 n230 n233", "~暖")
    # 同一段签署前后有不同来路。未被邀请的人仍在窗里。
    actors("c09 n236 n236_ink n236_name n236_draw", "暖克")
    actors("c09 n236_kept:n238", "克")
    actors("c09 n239", "~暖")
    actors("c09 n240", "~璃")
    actors("c09 n242:n247", "克暖苏")
    actors("c09 n248:n250", "暖")
    actors("c09 n270:n274 n620", "-")
    # 白璃先试测，胡同手作屋亮灯后入画，窦暖得到应答后才走到桌旁。
    actors("c09 n293:n294 n640:n641", "克暖")
    actors("c09 n295:n295_egg n642:n642_egg", "璃")
    actors("c09 n642_save", "~暖")
    actors("c09 n295_save:n303 n643:n658", "~暖", inset="bg_sandbox_doubao_hearth")
    actors("c09 n304:n315 n659:n660", "暖")
    actors("c09 n661", "-")
    actors("c09 n662:n664", "~暖")
    actors("c09 n328:n331", "格沈")
    actors("c09 n375:n377", "璃暖绫")
    actors("c09 n378:n380", "格暖苏")
    actors("c09 n382:n385", "格璃克")
    actors("c09 n386", "暖")
    actors("c09 n387:n393", "格璃暖")
    actors("c09 n725:n727", "沈格克")
    actors("c09 n728:n737", "暖璃格")
    # 晚霞是群消息，替班词来自耳机，摄影师在店门口才现身。
    for section in ("n394", "n738"):
        scene("c09 " + section, who="~绫暖克")
    actors("c09 n417:n419 n764:n766", "~克")
    cut("c09 n420:n423 n767:n770", "cafe_glazing_dusk", "绫")
    cut("c09 n424 n771", "overpass_day", "-")
    cut("c09 n772", "1704_foyer_night", "-")
    actors("c09 n430 n778", "-")
    actors("c09 n452", "-")
    actors("c09 n452_return:n457 n795_circle:n800", "暖克")
    actors("c09 n786:n791", "璃暖沈")
    scene("c09 n473 n817", who="~暖")
    # 橡皮声带到窦暖的桌前，男主的追问在电话里。她说完才回到路口。
    cut("c09 n477:n477_oops", "desk_midnight", "暖", cutaway=True)
    # 带栗子回家的分支先到桌边。相约明晚的分支直接进下一场。
    cut("c09 n827", "desk_midnight", "暖")
    actors("c09 n504 n505 n851:n853", "克暖格")
    # 愿望卡由手机收到。火柴人的最后一格只在画过的路线上印出来。
    actors("c09 n520:n524_two", "-")
    actors("c09 n539:n548", "暖")
    actors("c09 n890", "暖绫")
    actors("c09 n563 n919 n916", "-")
    actors("c09 n575 n595", "暖")
    actors("c09 n576", "暖璃")
    actors("c09 n933", "璃")
    # 早晨扶门，顶灯熄，栏杆右侧仍看得到吊臂与水塔。
    cut("c09 n918", "home_landing_day", "暖")
    cut("c09 n920:n924_chestnuts", "cafe_glazing_dusk")
    actors("c09 n591:n593 n949 n950 n951:n951_kiosk", "暖")
    actors("c09 n594 n952 n953", "暖苏")
    actors("c09 n951_order:n951_first", "暖沈")
    actors("c09 n597 n598 n955 n956", "暖")
    cut("c09 n596", "overpass_night", "-")
    cut("c09 n599 n951_corner n954 n957", "overpass_night", "暖")
    # 门口说起端菜，转回小馆同一片条纹檐篷，下一拍只看包口的速写本。
    cut("c09 n985", "noodle_shop_night", "暖")
    mood("c09 n599", "暖", "casual")
    actors("c09 n090", "暖格克")
    cut("c09 n850", "overpass_day", "强")
    cut("c09 n103 n104", "1704_rig_night", "-")
    cut("c09 n164_read", "desk_midnight", "-")


def away():
    # 工位上只有自己的电话。联系家里时在旁窗接话，其余工作照常进行。
    for sid in ("c02 bay_office3 n146 n195", "c03 n121 n161",
                "c04 n011 n110 n351 n401 n481", "c05 n128 n157 n270",
                "c06 n014 n128 n160 n214 n414 n511 n642", "c07 d15b_01 d18a_01 d19a_01 d20a_01"):
        scene(sid, mode="remote")
    actors("c02 n118_photo n119 n123 n124", "~暖")
    actors("c02 n119_arrive", "-")
    actors("c02 n146 n149", "-")
    actors("c02 n147", "~沈")
    actors("c02 n148", "~克")
    actors("c03 n121 n161", "-")
    actors("c03 n162", "~暖")
    cut("c03 n163 n164", "overpass_day", "~沈")
    cut("c03 n165:n170", "overpass_day", "~璃")
    actors("c04 n110", "-")
    actors("c04 n111 n112", "~沈")
    scene("c04 n251 n427", who="-")
    actors("c04 n408", "~苏")
    actors("c04 n408_street", "~暖")
    actors("c04 n481:n484", "~苏沈")
    actors("c05 n019:n032", "~绫")
    actors("c05 n128 n157", "-")
    actors("c06 n160 n644:n646", "-")
    actors("c06 n161:n164", "~暖")
    actors("c06 n165", "~沈")
    actors("c07 d18a_01", "-")
    actors("c07 d20a_01", "~格")
    actors("c07 d20a_02", "-")
    actors("c07 d20a_cal_01:d20a_cal_03", "~格")
    for prefix in ("l", "f"):
        cut(f"c07 {prefix}27a_01:{prefix}27a_p2_02", "desk_day", "格暖")
        actors(f"c07 {prefix}27a_01", "璃格暖")
        actors(f"c07 {prefix}27a_02 {prefix}27a_03", "-")
        actors(f"c07 {prefix}27a_x_01:{prefix}27a_x_03", "~璃")
    # 在街口接通杭州视频。沈浔与主角站在贴膜摊旁，林老师只从手机里出声。
    actors("c06 n166:n168 n168_paper n168_more n170 n172 n173 n175", "沈")
    actors("c06 n168_count n168_me n169 n171 n174", "~林")
    actors("c03 n066 n074 n075", "-")
    actors("c03 n067 n068 n072:n072_record", "~格")
    actors("c03 n072_call", "李")
    actors("c03 n073", "~璃")
    actors("c04 n070 n071", "~格")
    actors("c05 n079:n079_topic n085:n091", "~绫")
    actors("c05 n079_print", "-")
    actors("c05 n079_bridge:n081 n084", "~格")
    actors("c06 n073:n075", "~格")
    actors("c08 n065 n066", "~格")
    actors("c08 n070 n071", "-")
    for sequence in ("c03 n069:n071", "c04 n072:n074", "c05 n082 n083",
                     "c06 n076:n078", "c07 @d16d_01", "c08 n067:n069"):
        cut(sequence, "starport_radio_dusk", "陆", cutaway=True)


def cafe():
    # W13 的收据、咖啡与剧名归老周，相册的校样归小林。客户自己发出的消息留在手机。
    scene("c03 n450 n650", who="店")
    actors("c03 n452_call:n452_date n453:n455 n457 n459 n653 n654 n657 n659", "~璃")
    cut("c03 n660:n663", "cafe_glazing_dusk", "店")
    cut("c03 n664 n665", "bakery_night", "-")
    cut("c03 n666", "desk_midnight", "璃")
    actors("c04 n379:n382", "店")
    actors("c04 n383:n387", "克")
    actors("c07 l23a_cal_01 f23a_cal_01", "格沈店")
    actors("c07 f24b_x_01", "格店")
    actors("c07 fe_m01 fe_m02", "店璃暖")
    actors("c07 fe_m03 fe_m04", "格")
    actors("c07 fe_m05", "格店")
    actors("c07 fe_m06", "强李")
    actors("c07 fe_m07", "~沈")
    actors("c07 fe_m08:fe_m14", "暖格璃")
    actors("c08 n257 n258", "店苏")
    actors("c08 n258_x1:n261", "苏")
    actors("c08 l_061_bar:l_064 f_061_bar:f_064 f_065_wait f_065_x4", "店")
    actors("c08 f_065 f_065_x1", "-")
    actors("c08 f_066 f_067", "苏")
    actors("c08 fe_02_x2 fe_02_x3 fe_03 fes_02_x2 fes_02_x3 fes_03", "苏")
    # 同一身份复用一个说话人键，画面按分场和出场顺序切人。
    for key in ORDER:
        if "cafe-staff" in effective(key)["cast"] and "cafe-staff" not in effective(key).get("moods", {}):
            NODE[key].setdefault("moods", {})["cafe-staff"] = "zhou"
    for section in ("c02 n092:n096", "c05 @l060 @f090 @fe_end001",
                    "c07 fe_m02", "c08 n257", "c09 n472 n816"):
        mood(section, "店", "lin")
    # 她去取签字笔、拿走改好的封面时，留下两人说悄悄话。
    actors("c05 l064_secret l065 l066 l068_secret l069", "绫")


def actions():
    poses = json.loads((ROOT / "docs/prompts/neighbor-poses.json").read_text("utf-8"))
    poses.update(json.loads((ROOT / "docs/prompts/moment-poses.json").read_text("utf-8")))
    # 只跟随已经入场的人物。小林与老周共用一组配音键，不能因此调换店员。
    def apply(actor, action, *sections):
        key = actor + "_" + action
        assert key in poses, key
        cafe = actor.startswith("cafe_")
        role = "cafe-staff" if cafe else actor.replace("_", "-")
        tag = key[5:] if cafe else action
        for spec in sections:
            for k in select(spec):
                cast = effective(k)
                assert role in cast["cast"] and k not in CG, (key, k)
                if cafe:
                    assert cast["moods"][role] == actor[5:], (k, role, cast["moods"])
                # A node's mood map replaces the whole scene map. Keep
                # the other actors' coats, held objects and gestures.
                NODE[k]["moods"] = {**cast.get("moods", {}), role: tag}

    # 让递物的人面向接手者。老李始终在左，沈浔在右，近景停在她自己做的记录上。
    for k in select("c06 n731:n743"):
        if set(effective(k)["cast"]) == {"film-li", "deepseek"}:
            NODE[k]["cast"] = ["film-li", "deepseek"]
    apply("chatgpt", "casual_sweat", "c03 n321 n322 n339")
    apply("chatgpt", "casual_hide", "c03 n323:n326")
    apply("chatgpt", "casual_duck", "c03 n327:n332 n334 n533")
    apply("claude", "takehand", "c01 n094_count", "c04 n551_other")
    apply("claude", "teacup", "c02 invite_project_2 n217 n219:n220_sip")
    apply("claude", "teacup", "c01 n128_tea n129 n130a n130b n131a n138_first n139_again")
    apply("claude", "four", "c01 n075s7")
    apply("deepseek", "playback", "c01 n040_share n040a n040c n040d n040e")
    apply("deepseek", "mouth", "c01 n040_replay n040_lips")
    apply("chatgpt", "level", "c01 n137 n138c")
    apply("chatgpt", "peek", "c01 n139b")
    apply("doubao", "measure", "c01 n045_wrap n045_size")
    apply("doubao", "cards", "c01 n075s1 n075s2")
    apply("gemini", "spoon", "c01 n045_spoon n045_note")
    apply("qwen", "soup", "c01 n064_soup")
    apply("qwen", "shield", "c01 n078teaa1")
    apply("qwen", "twopalms", "c01 n064_both n064_bet_steam")
    # 两只手柄。每个选项只让本局实际拿到的人入镜，单人掌机不用作手柄。
    apply("grok", "pair", "c01 n078game n078game1 n081a n081ay1 n081ay2 n081az:n081az1 n082a n082d:n082f")
    apply("grok", "pair", "c07 d15d_m1 d15d_versus d15d_team d15d_game")
    apply("doubao", "pair", "c01 n081b:n082b2 n082b_half")
    apply("gemini", "pair", "c01 n081c:n082c1")
    apply("deepseek", "pair", "c01 n082d:n082f")
    apply("gemini", "snicker", "c05 f046 f137")
    apply("gemini", "listen", "c05 n105 n184:n186")
    apply("deepseek", "manual", "c06 n732 n737 n738")
    apply("deepseek", "watch", "c06 n734:n736 n736_mark n739:n741")
    apply("deepseek", "lunchbox", "c06 rib_taste:n743")
    apply("deepseek", "again", "c06 n861")
    apply("deepseek", "warmcup", "c08 n098 n096_x2 n096_x3 n099 n099c")
    apply("deepseek", "bowl", "c03 n775:n779", "c04 n098", "c05 n114", "c08 n093", "c09 n101")
    apply("qwen", "timer", "c08 n095 n097 n098")
    apply("grok", "ready", "c07 d15d_start d15d_left")
    apply("grok", "earbud", "c07 l27b_front_mic")
    apply("grok", "tremble", "c07 l25b_x_02")
    apply("qwen", "write", "c08 n078 n111 n136_x4")
    apply("qwen", "letter", "c08 d30_05_extra")
    apply("qwen", "creased", "c08 n281:n282 l_001 l_002")
    apply("qwen", "twopalms", "c08 l_005")
    apply("doubao", "hush", "c09 n977")
    apply("doubao", "sticks", "c01 n019a_edge n019a_towel n019a_return n019a_wipe")

    apply("film_li", "wave", "c01 n084_2", "c03 n209 n287", "c04 n355",
          "c05 n170 n284 f196 f199", "c06 n731", "c07 d18e_x_01", "c08 n269_x1")
    apply("film_li", "align", "c02 n054 n055", "c05 n172:n180")
    apply("film_li", "pause", "c02 n058 n059 n151_stall:n153", "c03 n210 n211 n288",
          "c04 n356", "c05 n171 n181:n183 n184:n186 n286:n288 f197 f198",
          "c06 n732:n736 n737:n743", "c07 fe_m06", "c08 n269_x2", "c09 n055_cart:n057")
    apply("rider_qiang", "order", "c09 n185")
    apply("rider_qiang", "ask", "c09 n185_order n186", "c07 fe_m06")
    apply("rider_qiang", "book", "c09 n850")
    apply("cafe_zhou", "water", "c04 n379", "c08 n024_x1")
    apply("cafe_zhou", "listen", "c03 n450_tv n452 n452_sms n452_more n456 n458 n461 n462 n464 n465 n652 n655 n658 n661 n662",
          "c04 n380 n381", "c05 l094 l095 l097:l099 f125 f126 f128:f130",
          "c06 n435 n436 n438 n439 n440 n664 n665 n667:n669",
          "c07 l23a_cal_01 f23a_cal_01 f24b_x_01 l26a_01:l26a_x_04 f26a_01:f26a_x_04 f26a_03",
          "c08 l_062 l_063 f_062 f_063 f_065_wait", "c09 n466:n469 n471 n810:n812 n815")
    apply("cafe_zhou", "slip", "c03 n451 n651 n656", "c05 l096 f127",
          "c06 n437 n666", "c07 l26a_03", "c08 l_064 f_064", "c09 n470 n813 n814")
    apply("cafe_lin", "proof", "c05 l060:l062 f091 f092")
    apply("cafe_lin", "free", "c05 l063 l064 l067 l068 f090 f093:f099 fe_end001:fe_end003",
          "c07 fe_m02", "c08 n257", "c09 n472 n816")
    apply("doubao", "casual_hush", "c09 n607")
    apply("doubao", "loops", "c09 n366:n369")
    apply("doubao", "hush", "c09 n206")
    apply("doubao", "sheet", "c09 n207")
    apply("deepseek", "dry", "c04 n144", "c06 n551")
    apply("qwen", "bundle", "c02 be01_table")
    apply("qwen", "twotea", "c08 te_06 tes_06")
    apply("qwen", "rinse", "c08 d30_05_meal")


def forms():
    # 未经现实到场许可时仍在手机、耳机或屏里。特写只拍最后一句的对象。
    actors("c01 n075r1 n075r2", "~暖克")
    actors("c01 n075r3:n075r9", "格")
    actors("c02 n020", "克")
    actors("c02 n021_pink n022", "~格")
    actors("c02 n021_song", "克")
    actors("c02 n023:n028", "苏")
    actors("c02 n028_bean", "~暖")
    actors("c02 n036_white", "~璃")
    actors("c02 n036_qwen", "~苏")
    actors("c02 n037:n039_tea", "苏暖")
    actors("c02 n039_watch n040", "~绫")
    actors("c02 n048", "-")
    actors("c02 n049:n051", "~暖")
    actors("c02 n065_mic:n065_read", "暖")
    actors("c02 n065_towel", "~暖")
    actors("c02 n066", "苏")
    actors("c02 n067:n076_ticket", "~暖璃")
    actors("c02 n081_invite n081 n082 n083", "-")
    actors("c02 n084:n086_cups", "~格沈")
    actors("c02 n087:n091", "~绫苏")
    actors("c02 n150", "~沈")
    actors("c02 n176_bill:n176_next", "~李")
    actors("c02 n176_stop", "~沈")
    actors("c02 n180:n180_ledger", "沈")
    actors("c02 n181:n188", "~璃")
    actors("c02 n215:n220_sip", "克")
    # 三人应门，克劳迪娅一直留在桌边。蓝、粉、天青三格等玩家举起纸条。
    actors("c02 n220_enter:n222 n223 n225 n227", "璃克暖绫")
    actors("c02 n228 invite_ds_name invite_ds_room invite_light_name invite_light_room invite_book_name invite_book_room", "璃克")
    actors("c02 n229 invite_photo_name invite_photo_room invite_radio_name invite_radio_room invite_comic_name invite_comic_room", "绫暖")
    actors("c02 invite_ds_1:invite_ds_3", "~沈")
    actors("c02 invite_radio_1:invite_radio_3", "~格")
    actors("c02 be01_send:be01_show", "暖绫")
    cut("c02 be01_three", "1704_screen_night", "-")
    actors("c02 be01_old be01_macro", "~格")
    actors("c02 be01_table be01_tea", "苏")
    actors("c02 be01_noodles", "-")
    actors("c02 n230 invite_project_name invite_project_room invite_tea_name invite_tea_room", "克")
    actors("c02 invite_tea_1:invite_tea_ok", "~苏")


def baili():
    actors("c03 n029 n030 n278 n279", "-")
    actors("c03 n031", "~璃")
    actors("c03 n708:n713", "璃")
    actors("c03 n714:n718", "-")
    actors("c03 n713_read n713_back", "璃")
    actors("c03 n714_msg", "~璃")
    # 抢答直到敲门，停供时只听见她。绿灯与蓝灯是彼此独立的许可。
    actors("c03 n049 n050", "~格沈")
    actors("c03 n108 n109 n110", "璃克")
    actors("c03 n109_stop", "~沈")
    cut("c03 n131:n135", who="璃", cutaway=True)
    scene("c03 n136", who="~璃")
    cut("c03 n138_shop:n139 n141", "noodle_shop_night")
    cut("c03 n143 n144", "home_landing_night", "~璃")
    cut("c03 n449_dishes:n449_story n500_bite n500_stay", "1704_counter_night", "璃")
    cut("c03 n449_park n449_bet", "1704_window_night", "璃")
    mood("c03 n449_dishes:n449_wash", "璃", "bookhug")
    actors("c03 n171", "-")
    actors("c03 n198 n199", "暖")
    scene("c03 n212", who="~格沈")
    actors("c03 n212:n215", "~格")
    cut("c03 n227_night:n227_back", "1704_screen_night", "~璃")
    actors("c03 n218:n220 n222:n226", "~格璃")
    actors("c03 n221", "~暖")
    cut("c03 n227", "1704_screen_night", "-")
    # 下班到四号桌外才给回帖，不把早上的打赌带到门口。
    cut("c03 n228:n232", "desk_day")
    cut("c03 n233:n237", "cafe_glazing_dusk", "璃")
    actors("c03 n234:n237", "璃苏")
    actors("c03 n237_home:n241", "璃克")
    actors("c03 n242:n245", "克")
    actors("c03 n264 n265", "-")
    cut("c03 n280", "1704_window_night", "-")
    # 周五一场含早饭、路上、进门三个时段。
    cut("c03 n286", "overpass_day", "暖")
    cut("c03 n287 n288", "overpass_day", "暖李")
    cut("c03 n289", "overpass_night", "~璃")
    cut("c03 n290:n292", "desk_midnight", "克")
    cut("c03 n293 n294", "desk_midnight", "格沈")
    actors("c03 n305 n306 n308", "克沈")
    actors("c03 n317 n319 n320", "璃")
    actors("c03 n318", "~沈")
    actors("c03 n349d", "~沈")
    actors("c03 n354 n355 n554", "沈格璃")
    actors("c03 n555", "~格")
    cut("c03 n359:n362 n559:n562", "desk_day", "沈格")
    actors("c03 n363:n371 n563:n572", "苏暖")
    # 替班前的语音、取样书和朋友作画是三个互不相见的机位。
    actors("c03 n430 n630", "暖")
    actors("c03 n432 n632", "-")
    cut("c03 n434 n633 n634", who="璃", cutaway=True, close=True)
    cut("c03 n435 n635", "office_day", "~克")
    cut("c03 n436 n636", "cafe_glazing_dusk", "绫")
    actors("c03 n440 n640", "暖沈")
    actors("c03 n441:n445 n641:n645", "璃苏沈")
    # 恋人末场两只手都在书边，眼神近景衔接腕间龙尾。朋友场摆正书后才有声波球。
    actors("c03 n804:n806 n808:n812", "璃", portrait=True)
    actors("c03 n826 n829", "-")
    # 校准试排不带人进单位。天桥上与白璃碰面，群聊里的其他人单独听。
    cut("c03 n470 n471 n671 n672", "office_day", "-")
    cut("c03 n472:n476 n673:n677", "overpass_day", "璃")
    cut("c03 n477:n481", "overpass_day", "~暖克格")
    cut("c03 n482", "overpass_day", "璃")
    cut("c03 n482_menu:n484", "desk_midnight", "格璃克")
    cut("c03 n484_tart", "desk_midnight", "-")
    actors("c03 n485 n485_bookmark", "~璃")
    actors("c03 n486", "~璃", inset="bg_sandbox_gpt_nest")
    cut("c03 n489", "desk_moving_night", "-")
    cut("c03 n493 n693", "1704_screen_night", "-")
    actors("c03 n508:n511_keep", "璃", close=True)
    mood("c03 n508:n511_keep", "璃", "casual")
    # 睡前录音、删旧版和征求保留时都穿同一件针织开衫。到第三页才切睡颜。
    cut("c03 n511_read:n516", "desk_midnight", "-")
    cut("c03 n678:n682", "desk_midnight", "暖克格")
    cut("c03 n683:n685", "desk_midnight", "璃克")
    # 七个人都在场的校准晚饭切到发言人，收尾只有两把椅子。
    actors("c03 n771:n774", "克璃绫")
    actors("c03 n775:n781", "沈苏")
    actors("c03 n782:n785_ride", "沈")
    actors("c03 n786_story n786_mic", "璃沈")
    actors("c03 n786:n791", "苏沈")
    actors("c03 n792 n793", "格璃")


def claudia():
    actors("c04 n001 n009 n010 n029 n050_help n068_pencil n068_weekend n068_print", "-")
    actors("c04 n002", "~绫")
    actors("c04 n003", "绫")
    actors("c04 n005:n008", "克")
    actors("c04 n005", "克", portrait=True, moods={"claude": "foggy_shy"})
    actors("c04 n283", "璃")
    actors("c04 n284 n285", "沈格")
    cut("c04 n378", "office_canteen_day", "-")
    actors("c04 n030", "~暖")
    actors("c04 n030_amber:n050", "克")
    actors("c04 n050_help n244_expired", "-")
    cut("c04 n093 n095:n097", "desk_dusk")
    cut("c04 n094", "rooftop_dusk", "格")
    cut("c04 n295", "overpass_night", "克")
    cut("c04 n354", "cafe_glazing_dusk")
    actors("c04 n375:n377", "克")
    actors("c04 n517 n517_notes", "~格")
    actors("c04 n517_street n517_board", "~暖")
    actors("c04 n547:n549", "-")
    actors("c04 n051:n057", "暖克")
    actors("c04 n058:n060", "~沈格")
    actors("c04 n100 n101", "克璃")
    actors("c04 n113 n114", "-")
    # 眼镜在桌上。没有摘镜立绘，过场只取耳机和桌面这一侧。
    cut("c04 n115:n117", "desk_dusk", "-", crop=[1.3, 795, 568], cutaway=True)
    actors("c04 n118:n125", "~克")
    cut("c04 n126", "1704_foyer_night", "-")
    actors("c04 n137 n138", "克")
    cut("c04 n139", "office_day", "-")
    cut("c04 n140", "office_day", "~暖")
    actors("c04 n141:n143", "~沈克")
    actors("c04 n143_stop", "克")
    scene("c04 n166", who="~格沈")
    actors("c04 n166:n166_answer", "克")
    actors("c04 n166_game:n169", "~格")
    actors("c04 n170", "~格克")
    actors("c04 n171:n173", "~格沈克")
    actors("c04 n174", "~格")
    actors("c04 n175", "克")
    # 协议谈判和退回。只有她坐在身旁，其余六人直到 n220_table 才走回。
    actors("c04 n213 n214 n220", "克")
    actors("c04 n215 n216", "~暖格")
    actors("c04 n217 n218", "~璃沈")
    actors("c04 n219", "~绫苏")
    actors("c04 n244", "-")
    actors("c04 n256:n264_sit n267:n274", "克")
    actors("c04 n265:n266", "格克")
    actors("c04 n274_test", "-")
    actors("c04 n275 n275_tail n275_first", "璃")
    actors("c04 n275_chat:n282", "克")
    cut("c04 n295", "overpass_night", "-")
    cut("c04 n354", "cafe_glazing_dusk", "绫")
    actors("c04 n355 n356", "李")
    actors("c04 n360 n361 n361_slippers", "暖沈克")
    actors("c04 n362:n364", "璃克")
    actors("c04 n365:n372", "克")
    actors("c04 n373 n373_reply", "~格")
    actors("c04 n373_tap", "克")
    actors("c04 n373_drink n374", "沈克")
    actors("c04 n439:n447", "克")
    cut("c04 n448", "1704_counter_day", "-")
    actors("c04 n449:n456 n458_ink:n459", "克")
    actors("c04 n485", "~苏暖")
    actors("c04 n486:n491", "克")
    # 仅能从通过复测、本人同意远行进入。通话前先拍合拢的门。
    actors("c04 n546", "-")
    actors("c04 n550:n551_go n555 n556", "克")
    actors("c04 n552:n552_book n556_door:n556_paper", "沈苏")
    actors("c04 n553:n554", "~克")
    # B15 通向暂缓、条件不足或签署。人物均在旧屋，不提前摆新居。
    actors("c11 b15_table:b15_map", "克")
    actors("c11 b15_hesitate:b15_plan", "暖沈格")
    actors("c11 b15_wait:b15_toast", "克")
    actors("c11 b15_cups b15_off", "暖沈克")
    actors("c11 b15_bus:b15_power", "暖沈")
    actors("c11 b15_fallback b15_worry b15_decide", "克")
    actors("c11 b15_box b15_picture", "格绫")
    actors("c11 b15_stay:b15_keyring_page", "克")
    actors("c11 d30_letter d30_two d30_three d30_vote d30_other", "-")


def aya():
    actors("c05 n001 n017 n044", "-")
    actors("c05 n002", "~绫")
    actors("c05 n045", "~暖")
    actors("c05 n062:n067", "~格沈绫")
    actors("c05 n068", "苏沈克")
    actors("c05 n069", "~绫")
    actors("c05 n099", "~绫", inset="bg_sandbox_gemini_loft")
    actors("c05 n077", "克绫")
    actors("c05 n106 n107", "绫沈")
    actors("c05 n108 n109", "~璃")
    actors("c05 n115:n118 n120", "绫克")
    actors("c05 n119", "~沈")
    cut("c05 n137:n141", "desk_dusk", "绫", cutaway=True)
    actors("c05 n143:n147_boil", "~绫")
    actors("c05 n162 n163", "~沈")
    actors("c05 n195:n199", "~格")
    actors("c05 n200:n204 n206_here:n206", "~格绫")
    actors("c05 n205 n207 n207_card", "格")
    actors("c05 n208", "格")
    actors("c05 n216:n218", "苏")
    actors("c05 n222:n227", "克")
    actors("c05 n254 n256 n258", "-")
    actors("c05 n255", "绫")
    actors("c05 n289_first:n294", "克璃")
    cut("c05 l013 l014", "home_landing_night", crop=[1.72, 942, 435])
    actors("c05 n295:n297", "-")
    cut("c05 l034_map:l034_again f034", "cafe_glazing_dusk")
    cut("c05 f035", "storefront_night", "-")
    cut("c05 l034_pair l034_again f035", "overpass_day")
    cut("c05 f012:f014", "desk_midnight", "-")
    actors("c05 l015:l015_ears", "~绫")
    actors("c05 l015_test", "绫")
    actors("c05 f015", "璃")
    actors("c05 l016:l020 f016:f020", "璃绫")
    actors("c05 l021:l025 f021:f025", "沈格")
    actors("c05 f186:f190 f193", "~绫")
    cut("c05 f191 f192", "cafe_morning", "-")
    cut("c05 f193", "cafe_morning", "~绫")
    actors("c05 f080:f089", "~绫", inset="bg_sandbox_gemini_loft")
    actors("c05 l073:l075 f103:f105", "暖沈")
    # 测试直播拍高架，退出画面后才开灯，现实位置必须为空。
    cut("c05 l080 f110_live", "1704_window_night", "-")
    actors("c05 l160 l161", "~绫")
    actors("c05 f195", "-")
    # 门锁前的耳机声与手机收信，不在门前站人。楼下打电话后，电梯到站才同框。
    actors("c05 l181 f216", "~绫")
    actors("c05 l183 f218", "~苏")
    actors("c05 te_a004", "-")
    actors("c05 te_a005:te_a008", "~绫")
    scene("c05 fe_end001", "cafe_night")
    actors("c05 fe_end004:fe_end013", "绫")


def shen():
    actors("c06 n553", "-")
    actors("c06 n001 n028", "-")
    actors("c06 n002", "~绫")
    actors("c06 n003", "绫")
    scene("c06 n054", who="~格沈璃")
    mood("c06 n097:n100", "格", "casual")
    # 买米时已是薄暮。她的碗先出现，随后才有人。
    scene("c06 n101", "desk_dusk")
    actors("c06 n108 n109", "克")
    actors("c06 n110", "~沈")
    cut("c06 n140:n142", who="沈", cutaway=True)
    scene("c06 n143", who="~沈")
    actors("c06 n072:n072_head n128 n187 rice_test n188", "-")
    actors("c06 n086 n087", "克沈")
    cut("c06 n315", "overpass_night", "沈")
    actors("c06 n214", "-")
    scene("c06 n221", who="~格沈")
    actors("c06 n222 n223", "~格")
    cut("c06 n221", "1704_screen_night", "-")
    actors("c06 n231", "~璃")
    actors("c06 n238:n241", "苏")
    scene("c06 n242", "desk_dusk")
    actors("c06 n243", "沈")
    actors("c06 n245:n247", "克")
    actors("c06 n266:n269", "~沈")
    actors("c06 n276 n281 n286 n287", "-")
    actors("c06 n288", "沈")
    actors("c06 n289", "克")
    actors("c06 n290", "克璃")
    actors("c06 n290_story", "~璃")
    actors("c06 n294:n296_pocket", "-")
    actors("c06 n339:n341 n575:n580", "苏暖")
    actors("c06 n361", "-")
    cut("c06 n364:n372", "private_moment_day", "沈", close=True)
    mood("c06 n364:n380", "沈", "emptyhand")
    # 打盹时只取桌角和同伴。两人出门写生后，词稿还在桌上。
    actors("c06 n404:n407 n639:n641", "-")
    actors("c06 n408:n412", "沈")
    actors("c06 n411_nap", "-")
    actors("c06 n633 n634", "暖")
    actors("c06 n386 n387 n622", "~格绫暖")
    actors("c06 n388 n389 n623 n625", "沈")
    actors("c06 n624", "~绫")
    cut("c06 n417 n647", "cafe_glazing_dusk", "绫")
    cut("c06 n418", "1704_foyer_night", "-")
    actors("c06 n422", "-")
    actors("c06 n423:n426 n651:n658", "沈暖")
    actors("c06 n427:n428_answer n659 n659_back", "苏")
    actors("c06 n439_reply", "~沈")
    cut("c06 n584 n585", "cafe_glazing_dusk", "沈")
    # 旧机试用后收起贴膜摊人物。返回当晚走原机，按已否交房另给窄桌。
    actors("c06 n744:n755", "沈")
    actors("c06 n821 n822", "沈")
    cut("c06 n851:n855", "1704_window_night", "-")
    actors("c06 n856:n861", "沈")
    mood("c06 n856", "沈", "emptyhand")
    mood("c06 n857:n861", "沈", "ledger_calc")
    # 在街上无碗、不拿账本的连续动作保留两手。手里已有笔记时继续用账本差分。
    for section in ("n136:n139", "n166:n177", "rice_bag near_street:d19_bye", "n441:n455_range",
                    "n489:n492", "n521:n524", "n670:n682", "n708:n713", "n731:n755"):
        for key in select("c06 " + section):
            if "deepseek" in effective(key)["cast"] and key not in CG:
                NODE[key].setdefault("moods", {})["deepseek"] = "casual"


def grok():
    actors("c07 n001", "-")
    actors("c07 d15a_01 d15a_02", "绫")
    actors("c07 d15a_03", "~格")
    actors("c07 d15d_01 d15d_02", "-")
    actors("c07 d15d_x_01:d15d_seat", "~格", inset="bg_sandbox_grok_livehouse")
    actors("c07 d15d_m1:d15d_game", "格")
    actors("c07 d16a_01:d16a_x_02", "~格沈璃")
    actors("c07 d16a_x_03:d16a_x_05", "沈格")
    actors("c07 d17d_02", "格克")
    scene("c07 d18b_01", who="-")
    cut("c07 @d18c_01", "1704_lounge_night", "格", cutaway=True)
    actors("c07 d18d_01:d18d_b2", "~格")
    actors("c07 d18e_x_01", "格李")
    actors("c07 d19b_01", "沈")
    actors("c07 d19c_off", "格")
    actors("c07 d19c_clock:d19c_03", "-")
    actors("c07 d19c_04:d19c_m2", "格")
    scene("c07 d20b_01", who="~格沈")
    actors("c07 d20b_01:d20b_04", "~格")
    cut("c07 d20b_04", cutaway=True)
    actors("c07 d20b_06", "~格沈克")
    scene("c07 d21b_01", who="苏")
    actors("c07 d21b_thanks d21b_p2_03", "~克")
    actors("c07 d21b_dinner d21b_p2_04", "~格")
    actors("c07 d21c_pre_01", "-")
    actors("c07 d21c_reminder:d21c_pre_02", "克")
    cut("c07 d21d_01", "1704_window_night", "-")
    # 两次亲自同意的单路停供。录像里仍有声音，琴架边的人已经收回主屏。
    for p in ("l", "f"):
        actors(f"c07 {p}22a_01", "苏")
        actors(f"c07 {p}22a_x_01:{p}22a_x_05", "绫苏格")
        actors(f"c07 {p}22b_story", "-")
        actors(f"c07 {p}22b_return", "璃")
        actors(f"c07 {p}23a_01:{p}23a_02 {p}23a_cal_02:{p}23a_05", "格沈")
        actors(f"c07 {p}23a_06", "暖苏")
        cut(f"c07 {p}24c_01", "overpass_day", "~格绫暖")
        actors(f"c07 {p}25b_ret_01:{p}25b_p2_02", "暖沈")
        actors(f"c07 {p}25b_p2_03:{p}25c_b_05", "格")
        actors(f"c07 {p}25c_a_02", "-")
        cut(f"c07 {p}25c_a1 {p}28_mkb1", "1704_rig_night", "-")
        actors(f"c07 {p}26b_01:{p}26b_b3", "~格")
        actors(f"c07 {p}26b_m1:{p}26b_m4", "格")
        actors(f"c07 {p}27b_cal_01 {p}27b_cal_02", "格苏绫")
        cut(f"c07 {p}28b_01:{p}28b_p2_03", "overpass_night", "格")
        actors(f"c07 {p}28_mkb_back", "格")
        actors(f"c07 {p}29b_x_01:{p}29b_x_03", "苏沈璃")
        actors(f"c07 {p}30a_01:{p}30a_02", "璃苏沈")
        actors(f"c07 {p}30a_app1:{p}30a_app5 {p}30a_sty1:{p}30a_sty5", "格")
    # 搭档线出门替台长买汽水，拎到楼道才收到申请。恋人线先在屋里约好口味。
    cut("c07 f30a_app5 f30a_sty5", "storefront_night", "-")
    actors("c07 f24c_p2_01:f24c_p2_05", "格克")
    actors("c07 f28a_x_03", "暖")
    actors("c07 f29a_01 f29a_p2_01", "-")
    actors("c07 f29b_p2_06", "沈格")
    actors("c07 te_ind06_ring te_sty05 te_qwn05", "-")
    # 电话接通后仍跟着拿手机的人。等他下楼才给街角实景。
    cut("c07 te_sty06 te_qwn06 te_sty_d1", "home_landing_night", "~格", crop=[1.72, 942, 435])
    cut("c07 te_ind_d1", "desk_midnight", "~格")
    actors("c07 fe_b04:fe_b06", "~格")
    actors("c07 f27b_p2_04:f27b_b1 l28_mk_01 l28_mka1 l28_mkc1", "格")
    actors("c07 fe_teacall", "格")


def qwen():
    actors("c08 l_046 f_046", "暖沈")
    # 早晨两次敲门有先后。午休通勤耳机、星图、杭州的录像均为云端或手机消息。
    actors("c08 n003 n013:n015", "~绫")
    actors("c08 n016 n017 n112 n174_x1:n174_x4", "~苏")
    actors("c08 n048:n052", "~格沈苏")
    actors("c08 n091", "~格")
    actors("c08 n092 n104 n105 lds_message", "~沈")
    cut("c08 n109:n111", who="苏", cutaway=True)
    actors("c08 n141 n172_done:n174", "~暖")
    actors("c08 n142 n144:n147", "苏")
    actors("c08 n143", "~林")
    # 受保护的单路测试。未亮满三秒时只给守开关的人，戒掉同屏双身。
    actors("c08 n094:n097 n099_back n099d", "苏")
    actors("c08 n098", "苏沈")
    actors("c08 n138 n150_look n150_pass", "~苏")
    actors("c08 n150:n150_down n150_blue:n150_remember n150_check", "沈")
    actors("c08 n150_off n150_watch", "-")
    actors("c08 n150_home:n152 n246:n246_x3", "-")
    actors("c08 n153", "苏", close=True)
    cut("c08 n113:n115", "noodle_shop_night", "苏")
    actors("c08 n175", "苏")
    actors("c08 n176:n178 n182", "~格")
    actors("c08 n179 n180", "苏")
    actors("c08 n181", "~沈")
    actors("c08 n183 n184", "苏格")
    actors("c08 n206:n209 n223:n231", "苏")
    actors("c08 n210:n212 n210_returned:n213_together", "克")
    actors("c08 n239", "-")
    actors("c08 n244", "苏克璃")
    actors("c08 te_05 tes_05", "~苏")
    cut("c08 d30_05_late:d30_05_meal fd30_05_late", "desk_midnight")
    actors("c08 n240 l_112_x3 l_112_x4 l_124 f_124", "~苏")
    actors("c08 n138 n247:n254", "~苏", inset="bg_sandbox_qwen_pavilion")
    actors("c08 n245_back", "璃")
    actors("c08 l_050:l_050_x5 f_050:f_050_x5", "-")
    actors("c08 l_051:l_052 f_051:f_052", "苏", close=True)


def exclusive():
    # 授权生效的空镜只留抽走的椅子。六人的样音、存档、只读回放均不返场。
    actors("c10 s01_hand s01_copy", "~克")
    actors("c10 s08_02 s11_06 s12_05 s15p_reply s15p_listen s15p_end s28_10 s28_paper", "克")
    for sequence in ("c10 s01m_15:s01m_18 s01y_03 s05_10:s05_15 s05y_03 s05y_04",
                     "c10 s11_08:s11_13 s11y_03:s11y_05 s15p_cost s15p_closebook s15y_06:s15y_08",
                     "c10 s28w_03:s28w_06"):
        mood(sequence, "克", "resolute")
    mood("c10 s11x_04 s11x_05 s15x_03 s15x_check s28_peek s28_08 s28_09", "克", "refactor")
    # 房门外看时间或日志。违约偷看曲线也见不到室内，直到推门。
    # 午后只取门锁和便笺所在的近景，画外保留从文具店回来的脚步。
    cut("c10 s10_06:s10_09", "home_landing_day", "-")
    cut("c10 s15z_02 s21_04 s27_05 s27_06", "home_landing_night", "-")
    cut("c10 s18_01 s18_02", "desk_midnight", "-")
    cut("c10 s30_05:s30_08 b30_04:b30_08", "home_landing_night", "-", crop=[2.84, 340, 612])
    cut("c10 s30_09 b30_09", "desk_dusk", "-")
    cut("c10 end2_15", "1704_clear_night", "-")
    cut("c10 s05z_01", "1704_half_night", "-")
    cut("c10 s05z_02", "1704_bowl_night", "-")
    cut("c10 s06_02", "1704_half_day", "-")
    cut("c10 s08_01", "1704_apples_night", "-")
    cut("c10 b28z_02", "1704_tied_night", "-")
    cut("c10 s01z_02", "1704_stools_night", "-")
    cut("c10 s22_01", "1704_chairs_in_night", "-")
    cut("c10 s22_02 s22b_02", "1704_chair_paper_night", "-")
    cut("c10 s28z_01 s31_04", "1704_chairs_half_night", "-")
    cut("c10 b28z_01 b31_04", "1704_chairs_apart_night", "-")
    cut("c10 s29_01", "1704_chairs_half_day", "-")
    cut("c10 b29_02", "1704_chairs_apart_day", "-")
    cut("c10 s31_05", "1704_amber_night", "-")
    cut("c10 end2_14", "1704_cups_closed_night", "-")
    cut("c10 b31_06 b31_07 b31_welcome b31_ask end3_10:end3_15", "desk_midnight", "-")
    cut("c10 s11z_01", "desk_midnight", "-")
    cut("c10 s28_03:s28_06 s28_15 s28_15_peek s28_15_plain", "desk_midnight")
    cut("c10 end1_09", "1704_reverse_night", crop=[1.43, 682, 535])
    cut("c10 s25b_01 end3_07", "1704_rig_night", "-")
    actors("c10 end1_03:end1_05 end1_return:end1_09 end2_02", "克")
    # 两种来路都先把披肩搭在椅背，分别时才拿起。选完后仍是同一件背心。
    mood("c10 end1_standalone end1_standalone_choice end1_03:end1_05 end1_return:end1_09 end2_02:end2_11", "克", "casual")
    actors("c10 end1_15", "-")
    cut("c10 end2_12", "1704_foyer_night", "克")
    cut("c10 end1_15", "1704_reverse_night", "-", crop=[1.43, 682, 535])


def daily():
    # 同一间屋。正对主机、探出屏幕与离桌去画板的拍子仍由原来的工位承接。
    cut("c01 n078game:n083", "1704_lounge_day")
    cut("c01 n113_badge", "1704_foyer_day")
    cut("c03 n228:n232 n281:n283 n466:n469 n667:n670", "1704_table_day")
    cut("c03 n284 n285", "1704_counter_day")
    scene("c03 n343 n543", "1704_table_day")
    cut("c04 n330:n335", "1704_table_day")
    cut("c04 n344:n349", "1704_mirror_day")
    cut("c04 n010 n350", "1704_foyer_day")
    cut("c04 n245:n250 n421:n426", "1704_table_day")
    cut("c04 n430:n437", "1704_table_night")
    cut("c04 n287", "1704_lounge_day")
    cut("c04 n449", "1704_counter_day")
    cut("c04 n546", "1704_counter_night")
    cut("c04 n550:n552 n555:n556_door", "1704_foyer_night")
    cut("c05 n151:n156", "1704_table_night")
    cut("c05 n209:n214", "1704_table_day")
    cut("c05 n215_mirror:n215_draft l152:l158", "1704_mirror_day")
    cut("c05 n215", "building_lift_night")
    cut("c05 l015:l015_ears", "1704_pillow_day")
    cut("c05 lc008:lc010 ls008:ls010 f072:f074 l147_after:l147_agree", "1704_counter_night")
    cut("c05 lc011:lc012 ls011:ls012 f075:f077 n230:n240", "1704_table_night")
    cut("c05 lc014 ls014 f079", "1704_foyer_day")
    cut("c05 te_a005:te_a008", "1704_window_night")
    cut("c05 l170:l170_tea f205:f205_tea", "1704_table_day")
    cut("c06 n178:n186", "1704_table_night")
    cut("c06 n364:n372", "1704_foyer_day")
    cut("c06 n373:n380", "1704_table_day")
    scene("c06 n232 n270 n402 n460 n484 n603 n687 n705", "1704_table_day")
    scene("c06 n464 n493 n714", "1704_table_night")
    cut("c06 friend_day:friend_give", "1704_table_day")
    # 手柄在沙发上。外头来电或关掉桌面公放以前，保留原来的窗口。
    # 两段第 21 天之间还排着恋人线第 22 至 30 天，分开选取，避免把天台和新居切回旧沙发。
    cut("c07 d15d_m1:d15d_game d19c_04:d19_bye d21d_02:l21_10 f21_01:f21_10", "1704_lounge_night")
    scene("c07 f28c_01", "1704_lounge_night")
    scene("c07 l29a_01 f29a_01", "1704_lounge_day")
    cut("c07 d17c_b3", "1704_foyer_night")
    cut("c07 l25a_01:l25a_04 f25a_01:f25a_04", "1704_foyer_day")
    cut("c07 f27b_01:f27b_p2_03", "1704_table_night")
    cut("c01 n114:n117", "office_canteen_day")
    cut("c02 n010 n082 bay_meet", "1704_foyer_day")
    cut("c02 n036:n036_qwen n036_white", "1704_bedside_day")
    cut("c02 n042 n043", "1704_lounge_day")
    cut("c02 n053", "copyshop_day")
    cut("c02 n091", "cafe_corner_day")
    cut("c02 n121 n119_handoff", "metro_car_dusk")
    cut("c02 n214:n214_quit", "1704_lounge_night")
    cut("c03 n400:n402_under n600:n602", "1704_table_day")
    cut("c03 n430 n432 n630 n632", "1704_foyer_day")
    cut("c03 n501:n507 n701:n707", "1704_table_night")
    cut("c06 n248:n253 n255:n261 n791:n795", "1704_table_night")
    cut("c06 n254 n294 n321", "1704_counter_night")
    cut("c06 n295:n296_pocket n626", "1704_rack_night")
    cut("c06 n430 n431 n790", "1704_foyer_night")
    cut("c06 n639", "1704_foyer_day")
    cut("c08 n118:n120 n214:n222 l_099:l_101 f_099:f_101", "1704_table_night")
    cut("c08 n200:n205 n232:n238 n255 l_021:l_024 f_021:f_024 l_080:l_081_seat f_080:f_081_seat", "1704_table_day")
    scene("c09 n213 n275 n406 n496 n515 n621 n753 n842 n867", "1704_table_day")
    scene("c09 n532 n885", "1704_table_night")
    cut("c09 n366:n373 n716:n723", "1704_lounge_day")
    cut("c09 n374:n393 n724:n737", "1704_table_day")
    cut("c09 n433:n439_two", "1704_foyer_night")
    cut("c09 n465:n472 n809:n816", "cafe_corner_day")
    cut("c09 n440:n443 n782:n786", "1704_table_night")
    cut("c09 n444", "1704_counter_night")
    cut("c09 n905", "1704_counter_day")
    cut("c10 s02_01", "1704_pillow_day", "-")
    cut("c10 s02_02", "1704_pillow_phone", "-")
    cut("c10 s02_04 s06_03 s16_05 s16_06", "1704_counter_day", "-")
    cut("c10 s02_07 s12a_03", "home_landing_day", "-")
    cut("c09 n906:n908 n913:n915 n917", "1704_foyer_day")
    cut("c09 n951_door:n951_first", "1704_foyer_night")


def neighborhood():
    # 出店以后才上桥。切到得州的广播间时仍保留原地，通话接回街上。
    cut("c03 n066", "copyshop_dusk")
    cut("c03 n067:n068 n072 n072_sound", "overpass_dusk")
    cut("c03 n072_call:n075", "film_counter_dusk")
    cut("c05 n079_print", "copyshop_dusk")
    cut("c06 n072_head n751 n752 n754 n755", "copyshop_dusk")
    cut("c06 n753", "overpass_dusk")
    scene("c07 d16c_01", "copyshop_dusk")
    cut("c07 d21b_01", "overpass_dusk")
    cut("c08 n064_seven:n066", "copyshop_dusk")
    # 三圈都认同一盏青花灯笼，走离店檐、换到伞的另一边才回街景。
    cut("c08 n277:n282 l_001:l_005 f_001:f_005_laps", "tea_lantern_rain")
    cut("c08 f_006", "building_lobby_night")
    cut("c08 n064:n064_posts", "street_bench_dusk")
    cut("c05 l162:l164_shrimp", "wonton_night")
    cut("c06 near_street:near_home", "wonton_night")
    cut("c06 n207:n212_steps", "market_fork_night")
    cut("c06 n441:n451 n670:n682", "bun_stall_night")
    # 早市是临时摊位。夜间领书在报刊亭，沿左手边走过炒货铺才到公寓。
    cut("c09 n048:n070", "comic_market_day")
    cut("c09 n951_corner n958:n962_nuts n975:n982", "newsstand_night")
    cut("c09 n351:n355 n600 n683_shop:n684_swap n702:n704", "chestnuts_night")
    cut("c09 n284:n291 n356:n359 n473:n476 n478:n484 n601:n608 n705:n709 n925 n963:n966 n983", "eighty_steps_night")
    cut("c09 n356:n359 n601:n608 n705:n709", crop=[1.22, 972, 519])
    # 等灯、走上斜坡和在桥下打电话各有来路。地铁出口的小摊仍在桥下。
    cut("c01 n051:n052", "crossing_day")
    cut("c01 n191_2:n194", "crossing_night")
    cut("c01 n089", "film_counter_dusk")
    cut("c01 n090_2:n090_4", "overpass_walk_dusk")
    cut("c01 n120 n121", "eighty_steps_dusk")
    cut("c03 n130 n136:n138_wait n140", "crossing_night")
    cut("c03 n138_shop:n139 n141", "claypot_dusk")
    cut("c03 n163:n170 n472:n482 n673:n677", "overpass_walk_day")
    cut("c04 n113 n114 n118:n125", "crossing_night")
    cut("c04 n295", "overpass_walk_night")
    cut("c05 n079_bridge:n081 n084:n091", "overpass_walk_day")
    cut("c05 n132:n136 n142:n146 n164:n169", "crossing_day")
    cut("c05 n079:n079_topic l034_pair", "bakery_day")
    cut("c05 n147", "overpass_night")
    cut("c05 n147_boil", "wonton_order_night")
    cut("c06 rice_bag n097", "rice_night")
    cut("c06 n072 n744:n750", "overpass_walk_day")
    cut("c06 n137:n139 n143:n144", "crossing_night")
    cut("c06 n452:n455_range", "hardware_night")
    cut("c06 n315", "claypot_dusk")
    cut("c06 n679:n682", "overpass_walk_night")
    cut("c07 @d18b_01 d18d_01:d18d_b2 d19b_02 te_ind_d2:te_ind_d6", "crossing_night")
    cut("c07 d19b_cal_03 d19b_cal_04", "storefront_night")
    cut("c10 s10_03", "crossing_day", "-")
    cut("c08 n106:n108 n112 n142:n145 l_097:l_098 f_097:f_098", "crossing_day")
    cut("c08 te_13:te_13_x3 tes_13:tes_13_x3", "tea_shop_night")
    cut("c09 n121:n124 n131:n134 n817:n826", "crossing_night")
    cut("c09 n137", "wonton_order_night")
    cut("c09 n686:n686_toast", "overpass_walk_night")
    cut("c09 n424", "overpass_walk_day")
    cut("c10 s07_01:s07_05", "fruit_day")
    cut("c10 s07_06 s07_07", "overpass_walk_day")
    cut("c10 s21_01", "crossing_night")
    cut("c10 s27_02", "overpass_walk_night")
    # 数满八十三步方到单元门外的两级台阶。上十七楼以后才看到 1704、外廊与水箱。
    cut("c01 n122", "building_lobby_night")
    cut("c02 n179", "building_lobby_night")
    cut("c03 n142", "building_lobby_night")
    cut("c05 n298:l012 f001:f009", "building_lobby_night")
    cut("c05 f010 f011", "home_landing_night")
    # 两路各返家一次。两次抵达之间的正文包含次日早餐和投票，不能按文件连续切。
    cut("c06 n213:d19_bye friend_street friend_photo n783:n788 n856 n860 n861", "building_lobby_night")
    cut("c06 n764 n765", "1704_counter_day")
    cut("c06 n766:n775_slippers", "1704_table_day")
    cut("c07 d21b_02", "building_lobby_dusk")
    cut("c08 n092", "building_lobby_night")
    cut("c09 n071", "building_lobby_day")
    cut("c09 n162:n164 n360:n365 n710:n715 n984", "building_lobby_night")
    cut("c10 s27_03 s27_04", "building_lobby_night")
    cut("c10 s30_04", "building_lobby_dusk")
    cut("c10 b30_03", "building_lobby_day")


def twilight():
    # 同一时段回切到街口或桌边时保留暮光。只替换该处白昼底板，照顾过场、回想和场中入夜。
    for plate, dusk, scenes in (
        ("bg_cafe_morning", "bg_cafe_interior_dusk",
         "c02_n126 c03_n018 c03_n359 c03_n450 c03_n559 c03_n650 c04_n016 c04_n161 "
         "c04_n181 c04_n289 c04_n379 c05_n033 c05_n187 c05_l026 c05_l060 c05_l094 "
         "c05_f026 c05_f090 c05_f125 c06_n020 c06_n336 c06_n434 c06_n575 c06_n663 "
         "c07_d15c_01 c07_l23a_cut_01 c07_l26a_01 c07_f23a_cut_01 c07_f26a_01 c07_fe_m01 c08_n019 c08_n257 "
         "c08_l_061 c08_f_061 c09_n020 c09_n185"),
        ("bg_overpass_day", "bg_overpass_dusk",
         "c01_n084 c03_n198 c03_n281 c04_n070 c04_n139 c04_n255 c04_n354 c04_n485 "
         "c05_n162 c05_n216 c05_n279 c05_l026 c05_l160 c05_f026 c05_f195 c06_n072 "
         "c06_n238 c06_n282 c06_n731 c07_d16e_01 c07_d17c_01 c07_d21b_01 c07_l24c_01 c07_f24c_01 "
         "c08_n064 c08_n206 c08_n242 c08_l_042 c08_l_125 c08_f_042 c08_f_125 c09_n764 "
         "c09_n847 c09_n919"),
        ("bg_overpass_walk_day", "bg_overpass_walk_dusk",
         "c03_n161 c03_n466 c03_n667 c05_n079 c06_n072 c06_n731 c09_n417"),
        ("bg_crossing_day", "bg_crossing_dusk",
         "c05_n132 c05_n142 c05_n162 c08_n106 c08_n142 c08_l_097 c08_f_097"),
        ("bg_overpass_night", "bg_overpass_dusk",
         "c01_n118 c01_n144 c01_n164 c01_n191 c02_n014 c02_n097 c02_n121 c02_n150 c03_n127 c03_n281 "
         "c05_n142 c06_n136 c06_n143 c06_n166 c06_n489 c06_n521 c06_n708 c07_d18d_01 c07_d19b_01 "
         "c07_d20a_corner c07_l28b_01 c07_f28b_01 c09_n131 c09_n160 c09_n224 c09_n525 c09_n563 "
         "c09_n631 c09_n681 c09_n878 c10_s04_01 c10_s24_01"),
        ("bg_crossing_night", "bg_crossing_dusk",
         "c01_n191 c03_n127 c03_n136 c04_n113 c06_n136 c06_n143 c07_d18b_01 c07_d18d_01 c07_d19b_01 "
         "c09_n121 c09_n131 c09_n817 c10_s21_01"),
    ):
        for sid in scenes.split():
            for key in SCENES[sid]:
                if effective(key)["bg"] == plate and "bg" in NODE.get(key, {}):
                    NODE[key]["bg"] = dusk
            if SCENE.get(sid, {}).get("bg", S[sid]["bg"]) == plate:
                SCENE[sid]["bg"] = dusk
    afternoon = set(select("c09 n425:n428 n773:n776"))
    for key in ORDER:
        if effective(key)["bg"] == "bg_street_bench_day" and key not in afternoon:
            NODE[key]["bg"] = "bg_street_bench_dusk"
    cut("c01 n083_rest", "desk_dusk")
    cut("c06 bay_home:bay_home4", "desk_dusk")
    cut("c08 n109:n111", "desk_dusk")
    cut("c09 n332:n335_toast", "desk_dusk")
    scene("c03 n527 n730", "1704_table_night")
    scene("c05 fe_end001", "cafe_afterhours_night")
    cut("c08 n112", "crossing_night")
    cut("c09 n954 n957", "newsstand_night")
    # 蓝色的湿地只留给淋雨的茶铺一路。其余夜晚仍在同一地铁口，地面干燥。
    for key in ORDER:
        if effective(key)["bg"] == "bg_overpass_night" and SID[key] != "c08_n269":
            NODE[key]["bg"] = "bg_overpass_clear_night"
    cut("c01 n122:n122_rhyme_ear", "building_lobby_night")
    cut("c01 n122_2 n122_3", "building_hall_night")
    cut("c01 n123", "home_landing_night")
    cut("c02 n150", "boxes_dusk")
    cut("c02 n151:n151_draw", "street_bench_dusk")
    cut("c03 n143", "building_lift_night")
    cut("c03 n760:n766", "tea_shop_night")
    cut("c04 n295", "overpass_walk_dusk")
    cut("c05 n017", "home_landing_day")
    cut("c05 n295:n297", "building_lift_night")
    # 同天下班看到的那一朵镶金边的云。桥上、桥下两种方向。
    cut("c06 n386:n388 n622:n625", "overpass_storm_dusk")
    cut("c06 n389", "building_lift_night")
    cut("c07 l24c_01 f24c_01", "overpass_storm_dusk")
    cut("c09 n226:n230", "street_bench_dusk")
    cut("c09 n231:n233", "eighty_steps_dusk")
    cut("c09 n234 n235", "building_lobby_night")
    cut("c09 n394:n398", "overpass_walk_storm")
    cut("c09 n738:n742", "overpass_storm_dusk")
    cut("c10 s04_01:s04_08", "fried_noodles_dusk")
    cut("c10 s24_01:s24_03", "office_lift_dusk")
    cut("c10 s24_04 s24_05", "office_cola_dusk")
    cut("c10 s27_01", "noodle_shop_night")
    # 同一蓝篷的柜台。手机正面只在两人都低头时可见，取货时都已翻扣。
    cut("c02 n054:n060_stop", "film_counter_day")
    cut("c02 n057", "film_phones_day", "-", crop=[2.6, 960, 840])
    cut("c02 n058", "film_phones_day")
    cut("c02 n151_stall:n153", "film_counter_dusk")
    cut("c06 n732:n743", "film_counter_dusk")
    cut("c05 n172:n186", "film_counter_night")
    cut("c10 s30_01 s30_02 s30_no_test b30_01 b30_02", "film_counter_day")
    cut("c10 s30_03", "bookshop_day")


def details():
    for group in ("c03 n517 n718", "c04 n448", "c07 l29a_01 f29a_01", "c08 l_111 f_111", "c09 n549 n904", "c10 s02_05 s02_06"):
        cut(group, "1704_fridge_day", "-")
    # 手机还扣在枕上时只听见免提。摸到手机才把消息界面翻到镜头前。
    cut("c01 n075:n077_2", "1704_pillow_phone", "-", desk=False)
    cut("c01 n078:n078book1", "1704_pillow_day")
    scene("c01 n075r n075s", "1704_bedside_day")
    # 复供前后，琴留在沙发前的支架上。人回屏里时琴仍在。
    cut("c07 l25c_a1 l25c_a_02 l25c_a_03 f25c_a1 f25c_a_02 f25c_a_03 l28_mkb1 l28_mkb_back f28_mkb1 f28_mkb_back", "1704_bass_night", "-")
    cut("c07 l25b_ret_03 f25b_x_03 l25c_b_03 f25c_b_03", "1704_bass_night", "-")
    # 跟着端盘、递面与擦碗的人走。洗手池和冰箱靠 +X 实墙。
    cut("c02 be01_stove be01_table be01_tea", "1704_counter_night")
    cut("c04 n144", "1704_counter_night", "沈")
    cut("c06 n151:ink_food n551 n552", "1704_counter_night")
    cut("c08 d30_05_dinner d30_05_meal", "1704_counter_night")
    cut("c04 n461", "van_day", "-")
    cut("c06 n596:n599", "building_lift_night", "-")
    cut("c03 n399 n420 n599 n620", "1704_dragon_day", "-")
    cut("c05 ls023", "cafe_chairs_dusk")
    cut("c06 n782:sat_early2", "eatery_afternoon")
    cut("c06 sat_after", "1704_rings_day", "-")
    cut("c06 n600:n602", "1704_table_night")
    cut("c06 n286 n287", "claypot_dusk", "-")
    cut("c10 s10_01 s10_02", "stationery_day", "-")
    cut("c10 s10_04 s10_05", "street_bench_day", "-")
    cut("c05 n113:n127", "desk_curtain_night")
    cut("c07 l22a_02:l22a_b3", "desk_curtain_day")
    cut("c10 s16_01", "desk_curtain_slit", "-")
    actors("c05 l035", "-")
    actors("c06 n402 n403", "暖")
    actors("c03 n750:n752", "璃绫")
    actors("c03 n752_board", "绫暖苏")
    actors("c03 n754_sounds", "沈格克")
    actors("c03 n755", "璃克")
    actors("c05 te_b003", "绫", close=True)
    # 第一次递茶时苏千问坐在画左，接下来几拍都不换座。
    actors("c08 n093 n098 n096_x2 n096_x3 n099:n099_wait", "苏沈")


def eyelines():
    # 按本场座位排左右。只有已经到场的人参与，接听、离座、单人特写不增人。
    for spec, order in (
        ("c01 n079_1:n080", "暖绫格"),
        ("c02 @n036", "苏暖璃"),
        ("c02 @n214", "璃克暖绫格"),
        ("c03 @n076", "璃格克"),
        ("c03 @n242", "璃克苏暖格沈绫"),
        ("c03 @n295", "克璃沈"),
        ("c03 @n440 @n640", "暖璃苏沈"),
        ("c03 @n606", "格璃绫暖"),
        ("c03 n770:n774", "沈苏克璃绫格暖"),
        ("c03 n786:n791", "沈苏"),
        ("c05 @l189", "绫璃克苏沈格暖"),
        ("c06 @n790", "沈苏克璃绫格暖"),
        ("c07 @l23a_cut_01 @f23a_cut_01", "暖苏"),
        ("c07 te_ind06", "苏沈"),
        ("c08 lds_01:lds_bye fds_01:fds_04", "苏沈"),
        ("c09 n236_ink:n247", "克苏暖璃沈格绫"),
        ("c09 @n587 n952 n953", "苏暖沈"),
        ("c09 @n778", "璃沈暖克"),
        ("c11 @b15_table", "克苏暖璃沈格绫"),
    ):
        roles = [ROLES[i] for i in order]
        for key in select(spec):
            cast = effective(key)["cast"]
            if len(cast) < 2:
                continue
            assert set(cast) <= set(roles), (key, cast, roles)
            positions = sorted(cast, key=roles.index)
            if positions != cast:
                NODE[key]["cast"] = positions


def audience():
    # 玩家所知不等于主人公所知。过场标签一直保留至端水、进门或接听等回场动作。
    for sequence in ("c01 n095:n098_5 n202:n204", "c02 n054:n056 n158:n160 n202:n204",
                     "c03 n365:n368 n565:n568", "c04 n291:n293",
                     "c06 n339:n341 n577:n579", "c07 @l23a_cut_01 @f23a_cut_01",
                     "c08 n264:n266", "c09 @n125 n340:n345_second n691:n696_match"):
        cut(sequence, cutaway=True)
    for key in ORDER:
        cue = effective(key)
        if cue["mode"] == "remote" and not cue["cast"]:
            NODE[key]["mode"] = "empty"


def performance():
    # 光标、纸巾和餐具在允许接触后才换到手上。仍在桌面的远端小像不进入这一层。
    mood("c01 n018a n018a1", "暖", "flinch")
    # 纸绷着时用两双手的近景。男主已经松手，窦暖才可能只在指尖捏一角。
    mood("c01 n019a_let n019a_return", "暖", "tug")
    mood("c01 n019a_wipe:n019a_hear", "暖", "notice")
    mood("c01 n019a1 n019a_last", "暖", "bashful")
    mood("c01 n019a_frame n019a_try", "暖", "quiet")
    mood("c01 n018b_look n018b4", "苏", "palm")
    mood("c01 n019b_ear n019b_here", "苏", "lean")
    mood("c01 n019b_read n019b_keep n019b_yes", "苏", "bashful")
    mood("c01 n019b_cup", "苏", "guard")
    mood("c01 n019b_try", "苏", "composed")
    mood("c01 n018c3 n018c_wait", "格", "point")
    mood("c01 n018c_only", "格", "uneasy")
    mood("c01 n018c5", "格", "smell")
    mood("c01 n019c_chopsticks n019c_one", "格", "tender")
    mood("c01 n028_turn", "克", "hide")
    mood("c01 n039", "沈", "tailpoint")
    mood("c01 n040_letter n040_note", "沈", "listen")
    mood("c01 n045_tap", "苏", "tap")
    mood("c01 n045_boot", "格", "huddle")
    mood("c01 n056b n064b n091 n091_4 n091_6 n131b n178a", "克", "working")
    mood("c01 n061a n061b", "暖", "notice")
    mood("c01 n063c", "暖", "chin")
    mood("c01 n064_hand n064_bet_hook n064_just n064_bet_makeup", "苏", "palm")
    mood("c01 n064_pinky", "苏", "fan_blush")
    mood("c01 n064a n064_reply n074 n091_2 n091_3 n162 n199 n199_run", "克", "checkline")
    mood("c01 n064d n064e", "暖", "draw")
    mood("c01 n075r", "格", "huddle")
    mood("c01 n081az_glint", "格", "point")
    mood("c01 n082c2", "绫", "blush_excuse")
    mood("c01 n082g", "克", "working")
    mood("c01 n091_1", "克", "offer")
    mood("c01 n112", "格", "console")
    mood("c01 n199_bill", "克", "checkline")
    mood("c01 n183_1", "格", "wings_blush")
    mood("c01 n185 n185_after", "沈", "count")
    mood("c01 n191_later", "璃", "laughing")
    mood("c01 n210", "克", "file")
    mood("c01 n177b", "克", "working")
    mood("c01 n153b n154a", "沈", "bow")
    # 一次回头，一个动作。在眼镜摘掉的那条路上不再次切回戴镜的递笔。
    mood("c03 n016", "璃", "cup")
    mood("c03 n427", "璃", "read")
    mood("c03 n028 n389 n468", "璃", "near")
    mood("c03 d19_finish n249", "璃", "reach")
    mood("c03 n045", "璃", "laughing")
    mood("c04 n267", "克", "file")
    mood("c04 n309:n312", "克", "nearsight")
    mood("c04 n452 n452_reader", "克", "offer")
    mood("c04 n322 n328", "克", "checkline")
    mood("c05 n245", "绫", "cover")
    mood("c05 n154", "克", "foggy_shy")
    mood("c05 n155:n156", "克", "nearsight")
    mood("c05 n183_reply", "绫", "passphone")
    mood("c05 l066 te_a003", "绫", "wave")
    mood("c05 te_b006", "绫", "phone")
    mood("c05 f163", "绫", "map")
    mood("c06 n008", "沈", "count")
    mood("c06 n038", "沈", "pen")
    mood("c06 n210", "沈", "lotus")
    mood("c06 n183 n184", "沈", "listen")
    actors("c06 friend_work:proof_walk friend_page:proof_move", "沈")
    mood("c07 d15c_a2 d15c_b1", "格", "bass")
    mood("c07 l24b_02 f24a_04 f24b_cal_02:f24b_cal_03 l25b_x_03:l25b_x_06", "格", "bass")
    mood("c07 l25a_01:l25a_p2_02 f25a_01:f25a_p2_02 f25a_03:f25a_04", "格", "console")
    mood("c07 d17a_b1", "格", "huddle")
    mood("c08 n083", "苏", "pour")
    mood("c08 l_007", "苏", "invite")
    mood("c09 n236_draw", "暖", "draw")
    mood("c09 n380 n173_listen", "暖", "whisper")
    mood("c09 n177", "暖", "chin")
    mood("c09 n962:n962_nuts", "暖", "scarf_book")
    mood("c09 n975:n976", "暖", "scarf_offer")
    mood("c09 n603:n608", "暖", "casual_share")
    # 都在单元门外。想好如何回答时，视线才会离开纸面。
    mood("c06 n177 n211 near_taste", "沈", "casual_smile")
    mood("c06 n213:d19_stay d19_pair1:d19_pair3", "沈", "casual_map")
    mood("c06 d19_more:d19_think d19_finish:d19_bye", "沈", "casual_shy")
    mood("c06 proof_tail", "沈", "tailpoint")
    # 秒表还没拿出来时不抢拍。诗由玩家读完，回到她手里才出现书。
    mood("c10 end1_04 end1_ask end1_standalone_choice", "克", "casual_stop")
    mood("c10 end1_11:end1_13 end1_decline", "克", "casual_clock")
    mood("c10 end1_answer end1_answer2", "克", "casual_verse")
    mood("c10 end2_08:end2_10", "克", "casual_goodbye")
    mood("c01 n078game4", "格", "howl")
    mood("c07 d15c_05", "格", "howl")
    mood("c03 n705", "格", "casual_laugh")
    mood("c04 n018", "格", "casual_laugh")
    mood("c04 n265", "格", "casual_interested")
    mood("c03 n170_home n170_check", "璃", "bookpencil")
    mood("c03 n804 n805", "璃", "bookhug")
    mood("c05 n138 ls022", "绫", "flyaway")
    mood("c05 n177:n180", "绫", "viewfinder")
    mood("c05 n126 n127 n181:n183", "绫", "review")
    mood("c08 n130 n131", "苏", "tap")
    mood("c08 n265", "苏", "barrier")
    mood("c08 fd30_12 fd30_16", "苏", "shaky")


def dialogue(role, tag, key, actor, caption):
    # 便装、泳装、披肩和明确道具优先。台词锚点只调说话人的眼神与情绪。
    # 不将人物首次见面的动作或后期服装套进一般对话。
    if actor != N[key]["speaker"] or not tag:
        return role
    if actor == "chatgpt" and role in {"emptyhand", "nostalgic", "flustered"}:
        if tag in {"gentle", "soft", "thinking"}:
            return "listening"
        if tag in {"smile", "happy", "laugh"}:
            return "relieved"
        if tag in {"shy", "surprise"}:
            return "abashed"
    if actor == "claude" and role in {"base", "apologetic", "resolute"}:
        if tag in {"soft", "gentle", "smile", "excited"}:
            return "moved"
        if tag == "shy":
            return "bashful"
        if tag in {"sad", "surprised", "surprise", "thinking"}:
            return "distant"
    if actor == "gemini" and role in {"base", "blush_excuse"}:
        if tag in {"serious", "proud"}:
            return "focus"
        if tag in {"soft", "smile"}:
            return "soft"
        if tag == "shy" and "？" in caption:
            return "unsure"
    if actor == "deepseek" and role == "emptyhand":
        if tag in {"serious", "thinking"}:
            return "focused"
        if tag in {"excited", "happy", "smile"}:
            return "bright"
        if tag in {"shy", "surprised"}:
            return "bashful"
    if actor == "grok" and role in {"unarmed", "casual"}:
        if tag in {"panic", "surprise", "shocked", "surprised", "sad", "angry"}:
            return "casual_uneasy" if role == "casual" else "uneasy"
        if role == "unarmed" and tag in {"soft", "shy", "smile"}:
            return "tender"
    if actor == "qwen" and role == "manager_ready":
        if tag in {"serious", "calm", "think"}:
            return "composed"
        if tag in {"panic", "surprise"}:
            return "troubled"
        if tag == "shy":
            return "bashful"
    if actor == "doubao" and role == "emptyhand":
        if tag in {"serious", "sad", "soft", "gentle"}:
            return "quiet"
        if tag in {"laugh", "excited"}:
            return "laughing"
        if tag in {"shy", "flustered"}:
            return "bashful"
    return role


def reactions():
    """每人逐拍的听者反应。脚本锚点、场景动作及道具优先，改路后不复用越界表项。"""
    assignments = defaultdict(dict)
    actions = {(e["actor"], e["mood"]) for e in CAT["entries"] if e.get("series") == "action"}
    path = Path(__file__).with_name("reactions.json")
    for actor, value, spec, why in json.loads(path.read_text("utf-8")):
        assert (actor, value) in SUITS and why, (spec, actor, value)
        for key in select(spec):
            cue = effective(key)
            assert key not in CG and not cue.get("desk") and cue["mode"] == "stage" and actor in cue["cast"], (key, actor)
            assert actor not in assignments[key], (key, actor, "重复")
            assert not (N[key]["speaker"] == actor and N[key].get("anchors", {}).get("emotion")), (key, actor, "台词")
            current = mood_of(key, actor)
            if (actor, current) in actions:
                continue
            assert current not in {"casual", "swim"} or current == "casual" and value.startswith("casual_"), (key, actor, current, value)
            assignments[key][actor] = value
    return assignments


def remote_reactions():
    """屏幕内逐人逐拍的实际表演。场景可以共用，持物和表情不能从另一条路线继承。"""
    assignments = defaultdict(dict)
    moments = json.loads((ROOT / "docs/prompts/moment-poses.json").read_text("utf-8"))
    available = SUITS | {(p["actor"], p["mood"]) for p in moments.values()}
    for who in MAINS:
        path = Path(__file__).with_name("remote") / (who + ".json")
        for actor, value, spec, why in json.loads(path.read_text("utf-8")):
            assert actor == who and (actor, value) in available and why.strip(), (actor, value, spec)
            for key in select(spec):
                cue = effective(key)
                assert cue["mode"] == "remote" and actor in cue["cast"], (key, actor, "未在屏内")
                assert actor not in assignments[key], (key, actor, "重复")
                assignments[key][actor] = value
    return assignments


def props():
    # 先给实际拿起或放下道具的分镜，再补未持物时的手势。
    # 电话那头在画庆祝奖状，纸页翻面前撤下。早期没有围巾的现实镜头不给画板。
    mood("c09 n151", "暖", "apology_award")
    mood("c06 n056", "沈", "pout_tail")
    mood("c03 n776:n779", "苏", "composed")
    actors("c03 n051 n112 n158", "沈", portrait=True)
    # 声波三环、失言时的柠檬黄和护在掌心的绿光由不同动作承接。
    mood("c03 n056 n174 n375 n628", "璃", "structured")
    mood("c03 n097 n154 n155 n190 n271 n355 n387 n587", "璃", "flustered")
    # M16 披好针织衫后，特写脸红时不换掉外套。下一个节拍留给桌边的旧书。
    actors("c03 n333", "璃", portrait=True)
    mood("c03 n333", "璃", "flustered")
    sphere = set(select("c03 n013 n094:n096 n133 n266:n270 n301 n576 n585 n621 n818:n828"))
    # 只在已有白饭时拿满碗。测试需要的是空碗，不借用这张有饭的立绘。
    rice = set(select("c06 n035:n037 n046 n047 n118:n120 rice_review n255 n316 n332 n862"))
    # 奶茶送到桌边才端杯。老师去取水、茶馆退券、试茶摊开张都用折扇。
    milk = (set(select("c01 n019b_sip:n019b_taste")) | {"c03_n262"}
            | set(select("c08 l_086_x1:l_093 te_07:te_15 tes_07:tes_15")))
    scarf = (set(select("c09 n550:n575 n599 @n600 n905:n918 n920:n925 n951_door:n951_corner n954 n957 "
                         "@n958 @n963 @n975")) | {k for k in reachable("c08_n217") if k.startswith("c08_")})
    listening = reactions()
    screens = remote_reactions()
    protected = {"chatgpt": sphere, "deepseek": rice, "doubao": scarf, "qwen": milk}
    # 每场选最常见的动作共用，个别拍覆盖整组。实景不能把屏内道具带到桌上。
    for sid, keys in SCENES.items():
        wanted, counts = {}, defaultdict(Counter)
        for key in keys:
            cue = effective(key)
            layers = {a: mood_of(key, a) for a in cue["cast"]}
            # 第三章的 casual 也指随意口吻，换装只认本场明确指定的便装。
            speaker = N[key]["speaker"]
            if layers.get(speaker) == "casual" and speaker not in cue.get("moods", {}):
                layers[speaker] = "base"
            if cue["mode"] == "stage":
                if layers.get("grok") in ("base", "taunt_grin", "wings_blush"):
                    if not key.startswith(("c01_", "c07_")):
                        layers["grok"] = "casual_uneasy" if layers["grok"] == "wings_blush" else "casual"
                    elif layers["grok"] != "wings_blush":
                        layers["grok"] = "unarmed"
                if layers.get("chatgpt") == "base" and key not in sphere:
                    layers["chatgpt"] = "emptyhand"
                if layers.get("deepseek") in ("base", "deep_think", "pout_tail") and key not in rice:
                    layers["deepseek"] = "emptyhand"
                if layers.get("doubao") in ("base", "scarf_shy", "cuecard_mute", "apology_award") and key not in scarf:
                    layers["doubao"] = "emptyhand"
                if layers.get("qwen") == "base" and key not in milk:
                    layers["qwen"] = "manager_ready"
                if speaker in layers and speaker in MAINS and key not in rice | milk | sphere | scarf:
                    beat = N[key]
                    layers[speaker] = dialogue(layers[speaker], beat.get("anchors", {}).get("emotion"),
                                               key, speaker, beat["text"])
            for actor, value in listening.get(key, {}).items():
                assert key not in protected.get(actor, ()), (key, actor, "持物")
                layers[actor] = value
            if cue["mode"] == "remote":
                required = set(cue["cast"]).intersection(MAINS)
                assert required == screens[key].keys(), (key, "屏内演出", required, screens[key])
                layers.update(screens[key])
            wanted[key] = layers
            for role, value in layers.items():
                counts[role][value] += 1

        if sid in SCENE:
            SCENE[sid].pop("moods", None)
        for key in keys:
            if key in NODE:
                NODE[key].pop("moods", None)
        for role, freq in counts.items():
            value, count = freq.most_common(1)[0]
            if count > 1 and count * 2 >= sum(freq.values()) and value != "base":
                SCENE[sid].setdefault("moods", {})[role] = value
        for key, desired in wanted.items():
            changed = {role for role, value in desired.items() if mood_of(key, role) != value}
            if not changed:
                continue
            local = NODE[key]["moods"] = {}
            for role, value in desired.items():
                if role in changed or mood_of(key, role) != value:
                    local[role] = value
            assert all(mood_of(key, role) == value for role, value in desired.items()), key
    return screens


def lamplight():
    # A lamp close-up never establishes where the signal came from.
    # Leave the main screen in view until she has actually arrived.
    cut("c03 n794:n795 n827:n828", "desk_midnight")
    cut("c03 n826", "1704_counter_night", "-")
    cut("c04 n296", "desk_midnight")
    cut("c05 l122 f154", "desk_midnight")
    cut("c03 n265", "1704_window_night", "-")
    # 九点收笔到说完心里话都靠着同一盏台灯。告白只推近一点，
    # 不在室内的夜戏中借用夕阳和树影。
    cut("c03 d19_confess n332:n340", "1704_lamplight_night", crop=[1.08, 920, 520])
    # She goes back through the screen. At the bedside neither the
    # audience nor the host sees a full-size figure beside him.
    scene("c06 n297 n347", "1704_table_night")
    cut("c06 n361 n553", "desk_midnight", "-")
    cut("c06 n362 n363", "1704_pillow_night", "-")
    # The whistle test starts with the dinner table still unfolded.
    scene("c07 d19c_01", "desk_midnight")
    cut("c07 d19c_01 d19c_whistle", "1704_table_night")
    cut("c07 l27b_01:l27b_p2_03", "1704_table_night")
    actors("c07 l27b_p2_04", "格")
    scene("c07 l28c_01", "1704_lounge_night")
    actors("c07 l24b_04 l24b_05", "格")


def visits():
    # 蓝格里的求助和举手都从主屏发来。两条住房来路给同一个人留座。
    actors("c02 n021_parts n034", "~沈")
    actors("c02 n029 n033 n035", "克")
    # 早茶只有一位客人。七点再让画面借给来提醒加蛋的白璃。
    actors("c04 n508:n510_verse n512:n515", "克")
    actors("c04 n511", "~璃")
    actors("c05 f011", "-")
    cut("c05 l100", "cafe_glazing_dusk", "-")
    actors("c06 n320_talk:n320_meal", "沈")
    # 演示手册时让玩家留在桌前。门边安静下来，先闻其声再回头看。
    actors("c06 friend_help proof_quiet proof_owner", "-")
    cut("c06 proof_money", "1704_foyer_day", "沈")
    actors("c07 l21_10", "-")
    actors("c08 d19_bye", "-")
    actors("c09 n242", "-")
    actors("c09 n244", "克苏暖璃沈格绫")
    actors("c09 n893:n903", "暖")
    # 同一场对话内的追问与应答延续在场同伴，避免单拍闪断或未敲灯闪现。
    actors("c02 n019_pact", "克")
    actors("c02 n105", "绫沈克")
    actors("c02 n137_receipt", "暖克")
    actors("c03 n265_in n500_once", "璃")
    actors("c04 n130", "克沈")
    actors("c04 n315_wait", "克")
    actors("c05 n060_keep l112_notice l169_pose", "绫")
    actors("c05 n092_show", "格克绫")
    actors("c06 ink_reply ink_voice", "沈")
    actors("c06 n376_announce", "沈暖格璃")
    actors("c08 n243_turn", "暖")
    actors("c10 s05y_i s05y_together s08_10 s12b_03 s15z_01", "克")
    actors("c01 n064_group_charge n064_group_study n064_group_writer n180_socks", "暖")
    actors("c01 n100b_1 n103a n103a_1 n139_brew n139_cup n160 n205 n206 n207_wait n211a n211b n212b", "克")
    actors("c01 n110a n110b", "沈")
    actors("c01 n138_close", "克璃")
    actors("c01 n138b n139_kettle n139_reach", "璃")
    actors("c01 n183", "格")
    actors("c02 n008", "苏沈")
    actors("c02 n019_key n019_argue", "克")
    actors("c02 n042 n044 n045", "苏暖璃")
    actors("c02 n093_cat:n093_star_look n096_cover", "店绫")
    mood("c02 n093_cat:n093_star_look n096_cover", "店", "lin")
    actors("c02 bay_invite6", "绫暖璃")
    actors("c02 n161_tape:n161_page", "沈克")
    actors("c02 be01_send:be01_show", "璃克暖绫")
    actors("c03 n486_tart n500_sit", "璃")
    actors("c04 n333_name n198_cost n198_pause", "克")
    actors("c04 n080_tea", "克格璃苏")
    actors("c04 n175", "克格")
    actors("c04 n544_breath", "沈")
    actors("c05 l034_step l034_miss l153_light", "绫")
    actors("c05 n096_back n097_down", "格克绫")
    actors("c05 f167 f168", "绫沈暖")
    actors("c06 n242", "沈璃苏")
    actors("c06 n281", "沈")
    actors("c06 n422", "沈暖")
    actors("c06 n554_tea", "沈格")
    actors("c06 n736_stop", "李沈")
    actors("c07 d16b_daily", "格苏沈绫")
    actors("c07 fe_manual", "格璃克苏沈")
    actors("c07 fe_m13 fe_m14", "店暖格璃")
    mood("c07 fe_m13 fe_m14", "店", "zhou")
    actors("c08 l_060", "苏")
    actors("c08 fd30_05_late", "苏暖")
    actors("c08 n255", "苏暖璃")
    actors("c09 n218", "克格绫暖")
    actors("c09 n270 n616 n661", "暖")
    actors("c11 b15_voices", "克苏暖璃沈格绫")
    actors("c11 b15_cost b15_terms", "克沈绫暖")
    actors("c11 b15_sign b15_receipt d30_vote", "克")
    actors("c11 b15_near", "克格绫")


def run():
    locations()
    first_week()
    second_week()
    doubao()
    wardrobe()
    away()
    cafe()
    forms()
    baili()
    claudia()
    aya()
    shen()
    grok()
    qwen()
    exclusive()
    daily()
    neighborhood()
    twilight()
    details()
    lamplight()
    visits()
    # 七个分支的第二次约见都由私聊开口。对方未受邀出窗，直到下一场才碰面。
    scene("d19 invite", mode="remote")
    audience()
    handover()
    performance()
    eyelines()
    screens = props()
    actions()
    for key, cast in screens.items():
        for actor, value in cast.items():
            assert mood_of(key, actor) == value, (key, actor, "被实景动作覆盖", value, mood_of(key, actor))


def export():
    # 去掉空景和 CG 上不可能用到的指示。同一属性由本拍覆盖分场，不跨拍累积。
    result = {"scenes": {}, "nodes": {}, "emotions": EMOTIONS}
    for sid in S:
        if not SCENE.get(sid):
            continue
        result["scenes"]["sc_" + sid] = dict(SCENE[sid])
    for key in ORDER:
        if not NODE.get(key):
            continue
        cue = NODE[key].copy()
        cast = effective(key)["cast"]
        if key in CG or cue.get("mode") == "empty":
            for k in ("cast", "close", "portrait", "moods"):
                cue.pop(k, None)
            if key in CG:
                cue.pop("mode", None)
        if "moods" in cue:
            cue["moods"] = {role: m for role, m in cue["moods"].items() if role in cast}
            if not cue["moods"]:
                del cue["moods"]
        # 同一项已经在分场给出或与剧本默认完全相同则不再另写。
        base = {"mode": "stage", "bg": S[SID[key]]["bg"], "cast": N[key].get("stageCast", []),
                **SCENE.get(SID[key], {})}
        cue = {k: v for k, v in cue.items() if base.get(k) != v}
        if cue:
            result["nodes"][key] = cue
    return result


def serialize(data):
    # 每个条目单独一行，便于按节点代码检索、审片和版本比较。
    lines = []
    for field, rows in data.items():
        body = ",\n".join('    "' + key + '": ' + json.dumps(value, ensure_ascii=False)
                           for key, value in rows.items())
        lines.append('  "' + field + '": {\n' + body + '\n  }')
    return "{\n" + ",\n".join(lines) + "\n}\n"


def main():
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument("--print", action="store_true", help="将重新编排的演出表写到标准输出")
    opts = args.parse_args()
    run()
    data = export()
    text = serialize(data)
    if opts.print:
        print(text, end="")
        return
    assert FILE.read_text("utf-8") == text, "演出表与现稿不一致，请检查编排后重新导出。"
    print(BOOK["manifest"]["version"], len(S), "场", len(N), "拍。独立修改",
          len(data["scenes"]), "场", len(data["nodes"]), "拍。")


if __name__ == "__main__":
    main()
