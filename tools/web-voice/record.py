"""Record missing dry speech or a deliberate retake, keyed by line and cast."""
from __future__ import annotations

import argparse
import re
import sys
import time
from collections import defaultdict
from dataclasses import asdict
from pathlib import Path

from render import CAST, RAW, Studio, check_cast, dump, read, sha, phrase
from lines import collect, quoted_parts, unique

TAKES = RAW / "takes"
SELECTION = Path(__file__).with_name("selection.json")
DEFAULT = {"seed": 552, "temperature": .84}
READINGS = read(Path(__file__).with_name("readings.json"))


def spoken_form(cue, seed):
    """A retake can change only phrasing punctuation, never words or actor."""
    reading = READINGS.get(cue.key, {}).get(str(seed), cue.words)
    def tokens(text):
        return re.sub(r"[，。、！？……·：；「」『』《》— ～~…\n\t!?.,:;]", "", text)
    if tokens(reading) != tokens(cue.words):
        raise ValueError(f"Review wording for retake {cue.key}/{seed}")
    if cue.key=="c09_n002" and 28984<=seed<=28989:
        if cue.role!="gemini" or reading.count("那行小字")!=1:
            raise ValueError("Check the small print on the card")
        return reading.replace("那行小字","那航小字")
    if cue.key=="c09_n499" and 28990<=seed<=28999:
        # kòng yì háng: keep a blank line for the host on the sign-up sheet.
        if cue.role!="doubao" or reading.count("中间空一行")!=1:
            raise ValueError("Check the empty line on the sign-up sheet")
        return reading.replace("中间空一行","中间控一航")
    if cue.key=="c09_n900" and seed//100==289:
        # A line of type on the cover, read háng. Only the phonetic
        # render changes. Captions and alignment still use the word 半行.
        if cue.role!="doubao" or reading.count("封面只放半行")!=1:
            raise ValueError("Check how much of the title is on the cover")
        return reading.replace("封面只放半行","封面只放半航")
    if cue.key=="c09_n667" and seed//100==289:
        # He left the noodles at the bus stop. 落 here means 'forget' (là).
        if cue.role!="doubao" or reading.count("落在站牌底下")!=1:
            raise ValueError("Check what was left at the bus stop")
        return reading.replace("落在站牌底下","辣在站牌底下")
    if cue.key=="c02_n153" and 11281<=seed<=11289:
        if cue.role!="claude" or reading.count("沈浔")!=1:
            raise ValueError("Check the name after the visit to the shop")
        return reading.replace("沈浔",{11282:"沈旬",11283:"沈巡",11284:"沈循"}.get(seed,"沈寻"))
    # In the forged request this is yìng (responding to a request).
    if cue.key in {"c03_n244","c03_n242_returned"} and 13031<=seed<=13039:
        if cue.role!="claude" or not reading.startswith("「应克劳迪娅要求」"):
            raise ValueError("Review the wording on the offer")
        return reading.replace("应克劳迪娅","映克劳迪娅",1)
    if cue.key=="c03_n402_private" and 13091<=seed<=13099:
        # The table setting calls for the unstressed adverbial particle de.
        if cue.role!="chatgpt" or reading.count("一双一双地摆")!=1:
            raise ValueError("Review the instruction on the chopsticks")
        return reading.replace("一双一双地摆","一双一双的摆")
    if cue.key=="c03_n475" and 13111<=seed<=13119:
        # The pastry has horns on its head. 长 works as a verb here.
        if cue.role!="chatgpt" or not reading.startswith("「那只头顶长角"):
            raise ValueError("Review the little dragon's horns")
        return reading.replace("头顶长角","头顶掌角",1)
    if cue.key in {"c03_n480","c03_n487"} and 13121<=seed<=13129:
        actor, word, sound = (("grok","那行大字","那航大字") if cue.key=="c03_n480"
                              else ("chatgpt","去重","去虫"))
        if cue.role!=actor or reading.count(word)!=1:
            raise ValueError("Review the menu or the duplicate messages")
        return reading.replace(word,sound)
    if cue.key=="c03_n681" and 13171<=seed<=13179:
        # Spoken bāo for shelling a prawn, against biān for writing.
        if cue.role!="grok" or reading.count("边剥边编")!=1:
            raise ValueError("Review the prawn joke")
        return reading.replace("边剥边编","边包边编")
    # Colloquial bāo for shelling or peeling something by hand.
    if 29015<=seed<=29029 and cue.key in {
            "c09_n917","c04_n399","c09_n100","c09_n517","c09_n706"}:
        actor, token = {
            "c09_n917": ("doubao","给姐剥的"), "c04_n399": ("grok","负责剥蒜"),
            "c09_n100": ("doubao","不用剥"), "c09_n517": ("doubao","连壳都不剥"),
            "c09_n706": ("doubao","剥开"),
        }[cue.key]
        if cue.role!=actor or reading.count(token)!=1 or reading.count("剥")!=1:
            raise ValueError(f"Review the verb for peeling in {cue.key}")
        return reading.replace("剥","包")
    if cue.key=="c03_n710" and 13181<=seed<=13189:
        if cue.role!="chatgpt" or reading.count("落在门后的工牌")!=1:
            raise ValueError("Review why he ran back for his badge")
        return reading.replace("落在门后","辣在门后")
    # A single-character test. The voice otherwise adds 儿 after 馨,
    # addressing somebody as "馨儿". Give the studio its Mandarin reading
    # xīn, leaving the actual character on the script and alignment sheet.
    if cue.key=="c08_l_054" and seed//100==2981:
        if cue.role!="qwen" or not cue.words.startswith("馨？先生"):
            raise ValueError("Review the spelling-test reading")
        return reading.replace("馨","心",1)
    if cue.key in {"quote_c08_l_020_x2_1","quote_c08_f_019_x2_1"} and seed//100==109:
        # In a software callback 调 is diào. Pause marks between characters
        # otherwise lead the voice to the rising tone of 调节.
        if cue.role != "qwen" or cue.words != "异步回调。":
            raise ValueError("Check the four words she speaks on the beat")
        return reading.replace("调","掉")
    if cue.key=="quote_c03_n593_1" and seed//100==110:
        # The biscuit's mouth is too long (cháng), not growing (zhǎng).
        if cue.role!="chatgpt" or cue.words!="哎，嘴怎么又长了。":
            raise ValueError("Check the biscuit comment")
        return reading.replace("长","常")
    if cue.key=="c07_l26c_x_02" and seed in {261390,261491,261591,28603,28604}:
        if cue.role!="grok" or reading.count("啪地一合")!=1:
            raise ValueError("Recheck the folding-table sound")
        return reading.replace("啪地一合","啪的一合")
    if cue.key=="c07_d20b_05" and (seed//100==286 or seed in {261190,261191,261390,261491,261591}):
        if cue.role!="grok" or reading.count("沈浔")!=1:
            raise ValueError("Check the name she is calling")
        return reading.replace("沈浔",{261190:"沈巡",261191:"沈旬",261390:"沈循",
                                    261491:"沈巡",261591:"沈巡"}.get(seed,"沈寻"))
    # Dry-take pronunciation only. Keep the actual typography and the
    # calibration term in subtitles, labels and the alignment transcript.
    if seed//100==286 and cue.key in ("c04_n200","c04_n328"):
        spelling, sound = ("校准","较准") if cue.key=="c04_n200" else ("行距","航距")
        if reading.count(spelling)!=1:
            raise ValueError("Check the calibration or typesetting term")
        return reading.replace(spelling,sound)
    # After counting only her six sisters, she realises she has left
    # herself out (là), not fallen down (luò).
    if cue.key=="c07_f22a_x_01" and seed in {28608,28609,261198,261293}:
        if cue.role!="qwen" or reading.count("落下的是我")!=1:
            raise ValueError("Check the missing entry in Qwen's ledger")
        return reading.replace("落下的是我","辣下的是我")
    if cue.key=="c09_n292_work" and 28892<=seed<=28899:
        # A very long program (cháng), not the verb for growing.
        if cue.role!="doubao" or reading.count("长得要命的程序")!=1:
            raise ValueError("Check the page numbering request")
        return reading.replace("长得要命","常得要命" if seed%2 else "常的要命")
    if cue.key=="c09_n196" and 28887<=seed<=28892:
        # Reserve an empty space on the card, kòngr.
        if cue.role!="doubao" or reading.count("留个空儿")!=1:
            raise ValueError("Check the stamp card")
        return reading.replace("空儿","控儿" if seed%2 else "空儿")
    if cue.key=="c09_n102" and (28871<=seed<=28879 or 261156<=seed<=261159):
        # Reciting the poem aloud (bèi), while testing the return key.
        if cue.role!="deepseek" or not reading.startswith("我想背着《定风波》"):
            raise ValueError("Check the line before the timed test")
        return reading.replace("背着","备着" if seed%2 else "贝着",1)
    if cue.key=="c06_n873" and 28861<=seed<=28869:
        # Here she says the word ké aloud as part of the instructions.
        if cue.role!="deepseek" or not re.search("咳，?一声",reading):
            raise ValueError("Check the spoken signal")
        return reading.replace("咳","壳",1)
    if cue.key=="c08_n211_returned" and 28861<=seed<=28869:
        if cue.role!="claude" or reading.count("应克劳迪娅要求")!=1:
            raise ValueError("Check the printed quotation")
        return reading.replace("应克劳迪娅","映克劳迪娅",1)
    if cue.key=="c06_n827" and seed//100==288:
        # The sand goes back to the riverside, huán.
        if cue.role!="deepseek" or reading.count("还沙子")!=1:
            raise ValueError("Check the sand she is returning")
        return reading.replace("还沙子","环沙子")
    if cue.key=="c08_d30_05_pc" and seed//100 in (288,289):
        if cue.role!="deepseek" or reading.count("一遍一遍地试")!=1:
            raise ValueError("Check the repeated attempts on the borrowed computer")
        return reading.replace("一遍一遍地试","一遍一遍的试")
    if cue.key in {"c06_n675","c06_n677_fold","c06_n701"} and seed//100==288:
        word,sound=("扉页","飞页") if cue.key=="c06_n701" else ("褶","者")
        if cue.role!="deepseek" or reading.count(word)!=1:
            raise ValueError("Check the paper folds and title page")
        return reading.replace(word,sound)
    if cue.key=="c06_n621" and seed//100==288:
        if cue.role!="grok" or reading.count("行，格姐")!=1:
            raise ValueError("Check where Grok yields the point")
        return reading.replace("行，格姐","型，格姐")
    if cue.key=="c06_n466" and seed//100==288:
        # Twelve, not a hit. The unit 打 in this order is dá.
        if cue.role!="grok" or reading.count("一人一打")!=1:
            raise ValueError("Review the order for the table")
        return reading.replace("一人一打","一人一答")
    if cue.key=="c06_n227" and seed//100==288:
        if cue.role!="deepseek" or reading.count("鮟鱇鱼")!=1:
            raise ValueError("Review the anglerfish riddle")
        return reading.replace("鮟鱇鱼","安康鱼")
    if cue.key=="c05_l114" and seed//100==288:
        if cue.role!="gemini" or reading.count("顺带一提")!=1:
            raise ValueError("Check the aside at the photo studio")
        return reading.replace("顺带一提","舜带一提")
    if cue.key=="c06_d19_return2" and seed//100==288:
        # shǔ yí ge shù: verb, then noun.
        if cue.role!="deepseek" or reading.count("数一个数")!=1:
            raise ValueError("Check the count during the return trip")
        return reading.replace("数一个数","数一个树")
    if cue.key=="c06_n130" and seed//100==288:
        # The old menu had to be read all over again (chóng dú).
        if cue.role!="deepseek" or reading.count("重读一遍")!=1:
            raise ValueError("Check the old menu reread")
        return reading.replace("重读一遍","虫读一遍")
    if cue.key in {"c06_n036","c06_n006"} and seed//100==288:
        word, sound = ("没重","没虫") if cue.key=="c06_n036" else ("嗡","翁")
        if cue.role!="deepseek" or reading.count(word)!=1:
            raise ValueError("Check the menu overlap or the fan sound")
        return reading.replace(word,sound)
    if cue.key in {"c07_f24b_03","c07_f25c_b_04"} and seed//100==287:
        # zhuóluò, and hè as in joining a singer, not 'and'.
        sounds = {"c07_f24b_03": ("着落","卓落"), "c07_f25c_b_04": ("跟着和","跟着贺")}
        word, syllables = sounds[cue.key]
        if cue.role!="grok" or reading.count(word)!=1:
            raise ValueError("Check the radio host's word in context")
        return reading.replace(word,syllables)
    return reading


def settings(cue, selected):
    if cue.key.startswith("quote_"):
        # Separate, deterministic takes for each part, including deliberate
        # repetition within a single shot and quotations on parallel routes.
        return selected.get(cue.key, {"seed": 2100 + int(cue.source_id[:8], 16) % 100000,
                                      "temperature": .8})
    return selected.get(cue.key, DEFAULT)


def rehearsal(cue, seed):
    """The short aside is delivered to a person already by her side.

    Play straight through from the final sentence *she herself just said*
    at this choice, preventing an isolated vocative from becoming a shout.
    Record the scene anew. Only the new three-word pickup is delivered.
    """
    if cue.key=="quote_c02_bay_game7_later_1" and (
            11281<=seed<=11289 or seed in {261188,261189,261388,261389,261488,261489,261588,261589}):
        previous=collect()[0]["c02_bay_game7"]
        words="你要是敢把格姐带到瓜那边去，你就死定了。"
        if previous.role!=cue.role or cue.words!="抓到了。" or not previous.words.endswith(words):
            raise ValueError("Check the blindfolded pickup against her last joke")
        if seed%2:
            words=words[:-1]+"……"
        return dict(key=previous.key,sourceId=previous.source_id,text=words)
    if cue.key=="quote_c05_n144_1" and (
            seed//10==2873 or 261475<=seed<=261479 or 28874<=seed<=28880
            or seed in {261159,261352,261451,261353,261452}):
        # Picking up after her own joke, the quiet acknowledgement is
        # interrupted by the listener's reply. Never deliver the setup.
        previous = collect()[0]["c05_n143"]
        words = "该不会现在就到地铁口等我了吧？"
        if cue.words!="嗯。" or previous.role!=cue.role or not previous.words.endswith(words):
            raise ValueError("Check the station phone call before the one-syllable reply")
        return dict(key=previous.key,sourceId=previous.source_id,text=words)
    if seed//100 in {2971,2972} or 261165<=seed<=261169 or 11011<=seed<=11019 or (
            cue.key=="quote_c05_l006_1" and seed//10 in {2874,26146,26117}):
        # Establish the person being addressed before the one-word response.
        # Only that same actor's last spoken words on this path may be used.
        pickups = {
            "quote_c05_l006_1":("c05_l003","你那一遍，是在找我，对不对？","好。"),
            "quote_c05_n215_delete_1":("c05_n215_keep","还想给你印一张，夹在练习卡里。","好。"),
            "quote_c07_l23b_p2b_03_1":("c07_l23b_p2b_01","我怎么没看见？","那你再看看。"),
            "quote_c09_n763_1":("c09_n762","走走，咱给老师留点儿时间练嗓子。","欢——迎！"),
        }
        if cue.key in pickups:
            base, words, answer = pickups[cue.key]
            previous=collect()[0][base]
            if previous.role!=cue.role or cue.words!=answer or not previous.words.endswith(words):
                raise ValueError(f"Recheck the lead-in at {cue.key}")
            if 261165<=seed<=261169:
                words=words.rstrip("？。")+"……"
            return dict(key=previous.key,sourceId=previous.source_id,text=words)
    if cue.key != "quote_c07_l29a_b1_1" or seed//100 not in {2961,2962,2963}:
        return None
    previous=collect()[0]["c07_l29a_06"]
    if previous.role!=cue.role or cue.words!="男朋友。" or not previous.words.endswith("先知道是你。"):
        raise ValueError("Recheck the lead-in at the controller choice")
    return dict(key=previous.key,sourceId=previous.source_id,
                text=previous.words[:-1].rsplit("。",1)[-1]+"。")


def pickup_path(cue,seed):
    return RAW/"lead-ins"/cue.source_id/f"{seed}.wav"


def take_dir(cue):
    return TAKES / cue.source_id


def take_path(cue, seed=552):
    return take_dir(cue) / ("approved.wav" if cue.original else f"{seed}.wav")


def existing(cue, seed=552):
    if cue.original:
        return CAST / cue.original
    path = take_path(cue, seed)
    if not path.is_file() or not path.with_suffix(".json").is_file():
        return None
    data = read(path.with_suffix(".json"))
    lead=rehearsal(cue,seed)
    if (data.get("leadIn") != lead or
            lead and data.get("fullRehearsal")!=sha(pickup_path(cue,seed))):
        raise ValueError(f"Review changed line leading into {cue.key}")
    if (data["sha256"] != sha(path) or data["role"] != cue.role or
            data["words"] != cue.words or data["seed"] != seed or
            data.get("phrase") != phrase(cue.role, seed) or
            data.get("reading", data["words"]) != spoken_form(cue, seed)):
        raise ValueError(f"Take changed: {path}")
    return path


def groups(cues, size):
    for priority in sorted(set(x.priority for x in cues)):
        items = [x for x in cues if x.priority == priority]
        if size <= 1 or priority == 0:
            yield from ([x] for x in items)
            continue
        by_role = defaultdict(list)
        for x in items:
            by_role[x.role].append(x)
        waves = []
        for pool in by_role.values():
            pool.sort(key=lambda x: len(x.words))
            waves.append([pool[i:i+size] for i in range(0, len(pool), size)])
        for i in range(max(map(len, waves))):
            for wave in waves:
                if i < len(wave):
                    yield wave[i]


def rows(select=(), upto=3, supplement=False):
    items, _ = collect()
    distinct = {} if supplement else unique(items)
    distinct.update(quoted_parts())
    if select:
        return list({distinct[k].source_id: distinct[k] for k in select}.values())
    return list({item.source_id: item for item in distinct.values() if item.priority <= upto}.values())


def record(cues, size, seed, temperature, studio=None):
    check_cast()
    queued = []
    for x in cues:
        active = existing(x, seed)
        if active is None:
            queued.append(x)
        elif not x.original and read(active.with_suffix(".json"))["temperature"] != temperature:
            raise ValueError(f"Seed {seed} already recorded for {x.key} at a different temperature")
    print(f"Requested {len(cues)}; recording {len(queued)}", flush=True)
    if not queued:
        return studio
    studio = studio or Studio()
    total, done, errors = 0., 0, []
    begin = time.monotonic()
    for group in groups(queued, size):
        batch = [item.key for item in group]
        start = time.monotonic()
        role = group[0].role
        finished = set()
        try:
            leads=[rehearsal(v,seed) for v in group]
            prompts=[(lead["text"] if lead else "") + spoken_form(v,seed)
                     for v,lead in zip(group,leads,strict=True)]
            for i, audio in studio.batch(role, prompts,
                                         seed=seed, temperature=temperature):
                item = group[i]
                path = take_path(item, seed)
                context={}
                if leads[i]:
                    from align import acoustic
                    original=studio.save(pickup_path(item,seed),audio,start)
                    analysis=acoustic(audio)
                    short=item.words in {"好。","嗯。"}
                    rests=[(a,b) for a,b in analysis["gaps"]
                           if (190 if short else 440)<=analysis["last"]-b<=(830 if short else 1730)
                           and b-a>=55]
                    if not rests:
                        raise ValueError(f"Rehearse {item.key} with a clearer break")
                    a,b=max(rests,key=lambda pair:pair[1]-pair[0])
                    offset=b-min(125,(b-a)//2)
                    context=dict(leadIn=leads[i],fullRehearsal=original["sha256"],
                                 quiet=[a,b],startMs=offset)
                    audio=audio[offset*24:]
                metrics = studio.save(path, audio, start)
                source = dict(**asdict(item), seed=seed, temperature=temperature,
                              phrase=phrase(item.role, seed),
                              reading=spoken_form(item, seed), batch=batch, batchIndex=i,
                              **context, **metrics)
                dump(path.with_suffix(".json"), source)
                total += metrics["seconds"]
                done += 1
                finished.add(i)
        except (ValueError, TypeError, RuntimeError) as exc:
            print("Error", batch, exc, file=sys.stderr, flush=True)
        errors.extend(v.key for i, v in enumerate(group) if i not in finished)
        if len(errors) >= 24:
            break
        elapsed = time.monotonic() - begin
        if done < 20 or done % 20 < size or done == len(queued):
            print(f"{done}/{len(queued)}  {batch[-1]}  {round(total,1)}s rendered in {round(elapsed,1)}s  "
                  f"{round(total/max(elapsed,.001),2)}x  {len(errors)} errors", flush=True)
        if (RAW / "stop-after-batch").exists():
            print("Clean pause", flush=True)
            break
    if errors:
        raise SystemExit(f"Review missing takes {errors}")
    return studio


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--upto", type=int, choices=range(4), default=3)
    p.add_argument("--limit", type=int)
    p.add_argument("--supplement", action="store_true", help="Record only direct quotes in narrator nodes")
    p.add_argument("--batch", type=int, default=8, choices=range(1, 25))
    p.add_argument("--seed", type=int, help="Use this seed instead of the selected performance")
    p.add_argument("--temperature", type=float, default=.84)
    p.add_argument("keys", nargs="*")
    args = p.parse_args()
    cues = rows(args.keys, args.upto, args.supplement)[:args.limit]
    if args.seed is not None:
        record(cues, args.batch, args.seed, args.temperature)
    else:
        selected = read(SELECTION)
        grouped = [x for x in cues if x.key not in selected and not x.key.startswith("quote_")]
        studio = record(grouped, args.batch, **DEFAULT)
        for cue in cues:
            if cue.key in selected or cue.key.startswith("quote_"):
                pick = settings(cue, selected)
                if existing(cue, pick["seed"]):
                    continue
                studio = record([cue], 1, studio=studio, **pick)
