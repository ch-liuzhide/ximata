"""Dialogue editor's cue sheet for the mixer. Never changes the game's timing."""
from __future__ import annotations

import re
from pathlib import Path

from lines import SPOKEN, SPECIAL, collect, quoted_stem
from render import RAW, SCRIPTS, read, dump


# In seconds, before starting the finished voice clip. Include a held reaction
# or a previous turn where one is actually written. The clip's existing lead
# is never charged a second time. Keep simultaneous interruptions at zero.
WAIT = {
    "c01_n041a": 1.56, "c01_n045_wrap": .42, "c01_n113_badge": 2.65,
    "c01_n126": .95, "c01_n127": 1.09, "c01_n164": .85,
    "c01_n180": 2.56, "c01_n183_1": .52, "c01_n207_call": 2.32,
    "c02_n001": 1.22, "c02_bay_game7_later": 1.83, "c02_n151_again": .66,
    "c02_n167": 1.81, "c02_n193": 1.15, "c02_n214_quit": .37,
    "c03_n170_home": 2.76, "c03_n341": 1.26, "c03_n381": 2.67, "c03_n699": .86,
    "c04_n076": .91, "c04_n224": 1.48, "c04_n255": 1.69, "c04_n316": 1.95,
    "c04_n337": .6, "c04_n361": 1.18, "c04_n460": .93, "c04_n473_line": 1.18,
    "c04_n473_finish": .89, "c04_n525": .71, "c04_n563": 1.51,
    "c05_n061": 1.46, "c05_n164": 1.82, "c05_n215_glance": 1.94, "c05_n224": 1.21,
    "c05_n267_half": 1.94, "c05_n289": 1.98, "c05_return_test": 1.83,
    "c05_l046": 1.66, "c05_l046_circle": .87, "c05_l048": 1.96, "c05_l052": 4,
    "c05_l060": 1.65, "c05_l191": 1.29, "c05_l_reply": 1.84, "c05_l_pass": 2.18,
    "c05_f010": 1.73, "c05_f227": 1.29, "c06_n079": 1.63, "c06_n110": .9,
    "c06_n166": 1.4, "c06_n194": 1.45, "c06_n290_story": .48, "c06_n291": 1.31,
    "c06_n428_answer": 2.1, "c06_n437": 1.1, "c06_n451": 1.24, "c06_n457": 1.75,
    "c06_n549": .75, "c06_n570": 1.81, "c06_n659_answer": 2.1, "c06_n666": 1.52,
    "c06_n683": 2.28, "c06_n822": 2, "c06_n850": 1.02, "c06_n851": 1.49,
    "c07_d15d_game": 2.19, "c07_d16f_02": .66, "c07_d20b_02": 1.26, "c07_d20b_07": 1.32,
    "c07_l21_cal_03": .86, "c07_l22b_01": .79, "c07_l23a_02": 1.69,
    "c07_l23a_03": 1.23, "c07_l25a_01": .85, "c07_l26a_03": 1.04, "c07_l28c_b2": .98,
    "c07_l29a_02": .83, "c07_l29a_b1": 1.49, "c07_f22b_01": .89,
    "c07_f23a_02": 1.45, "c07_f23a_03": 1.16, "c07_f26a_03": 1.06,
    "c07_te_sty01": 1.47, "c07_te_clink01": .69, "c07_fe_withdraw": 1.47,
    "c08_n041": .73, "c08_n072": 1.77, "c08_n078": 1.65, "c08_n142": 1.4,
    "c08_n143": 2.2, "c08_n217": .35, "c08_n245_test": .46, "c08_n255_toast": 1.41,
    "c08_l_035": 2.14, "c08_l_061_join": 1.46, "c08_l_061_delete": .88, "c08_l_080": 2.05,
    "c08_l_081_seat": .39, "c08_f_008": .52, "c08_f_061_join": 1.41,
    "c08_f_061_delete": .88, "c08_f_081_seat": .68, "c08_f_100": 1.83, "c08_f_112": 1.3,
    "c09_n136": .47, "c09_n164_key": 1.35, "c09_n195": .83, "c09_n261": .75,
    "c09_n292": 1.32, "c09_n295": 1.36, "c09_n449": 1.21, "c09_n480": .87,
    "c09_n484": .57, "c09_n579": 1.62, "c09_n591": 1, "c09_n639": .91,
    "c09_n642": .95, "c09_n936": 1.61, "c09_n962_nuts": 1.57,
    "c09_n984": 1.75, "c09_n985": 1.68, "c09_n986": 1.85,
    "c10_s04_06": .57, "c10_s12_07": 1.95, "c10_s15x_02": .37, "c10_s28x_06": 1.63,
    "c11_b15_hands": .84,
}
ADDITIONS = read(Path(__file__).with_name("missing-cues.json"))
WAIT.update({k:v["voiceDelay"] for k,v in ADDITIONS.items()
             if k in SPOKEN and "voiceDelay" in v})


def handoff():
    data = read(SCRIPTS / "manifest.json")
    text = {n["id"]: n["text"] for ch in data["chapters"] for n in read(SCRIPTS/ch["file"])["nodes"]}
    sync = read(SCRIPTS/"performance"/"sound.json")["nodes"]
    levels = read(RAW / "levels.json")
    assert set(WAIT) <= set(SPOKEN)
    assert set(ADDITIONS) <= set(SPECIAL) | set(SPOKEN)
    for key, proposal in ADDITIONS.items():
        last = -1
        for mark, delay in proposal.get("holds", []):
            if text[key].count(mark)!=1 or text[key].index(mark)<=last or delay<0:
                raise ValueError(f"Review text marker {key}: {mark}")
            last = text[key].index(mark)
    report = {}
    for key, entry in SPOKEN.items():
        quote = entry["quotes"][0]
        before = re.split("[「『]" + re.escape(quote), text[key], maxsplit=1)[0].rstrip()
        assert before != text[key].rstrip()
        if key in WAIT:
            assert before, key
        marker = re.split(r"\}\}|\n", before)[-1][-12:]
        level = levels.get(quoted_stem(key), {})
        report[key] = dict(before=before, marker=marker, quote=quote,
                           suggested=WAIT.get(key, 0), internal=entry.get("lead", 0),
                           start=level.get("start"), duration=level.get("seconds"),
                           now=sync.get(key, {}))
    extra = {key: dict(text=text[key], now=sync.get(key, {})) for key in SPECIAL}
    for key in collect()[0]:
        m = re.match("（(.+?)）", text.get(key, ""))
        if m and re.search("(秒|拍|了两|数到|过了|几下|好一阵|好久|一会儿)", m[1]):
            extra[key] = dict(text=text[key], now=sync.get(key, {}))
    dump(RAW/"directed"/"entrances.json", dict(quotes=report,other=extra,additional=ADDITIONS))
    print(len(report), "quoted cues,", len(WAIT), "suggested waits,", len(extra), "other cues")


if __name__ == "__main__":
    handoff()
