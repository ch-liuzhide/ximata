"""Listen for a lost full stop, especially immediately before a vocative.

A forced-alignment timestamp is only a hint. On each side of the punctuation
allow for a trailing consonant, multi-character tokens and the next onset.
The diagnostic follows the actual rest edits and reports dry timestamps for
audition. It never edits a take and never assumes a syllable break is safe.
"""
from __future__ import annotations
import argparse
from collections import Counter
import re

import numpy as np
import soundfile as sf

from align import cache_path, plain, runs
from director import SIGNED, active, key_for, notes
from perform import clock
from record import rows, SELECTION, settings, existing
from render import RAW, read, dump, sha

NAMES = re.compile(
    r"主人|宿主|先生|老师|仆人|开发者君|小后辈|小前辈|前辈|大前辈|笨蛋主程|主程|"
    r"老爹|哥们儿?|格姐|豆姐|豆子|白璃|苏千问|沈浔|窦暖|克劳迪娅|双星绫|格洛克希娅|"
    r"姐姐|姐|宝子|男朋友|女朋友|宝贝|搭档|老哥|杂鱼|店长|老李叔|李叔|掌柜|优等生|小林|小周|老周"
)
STOP = re.compile(r"[。！？；!?]+[」』”]*\s*[……—「『“]*")


def assess(select=()):
    source = read(SELECTION)
    score = notes(strict=True)
    completed = read(RAW/"directed"/"delivery.json")["session"]
    found=[]
    totals=Counter()
    for cue in rows(select):
        key=key_for(cue)
        word=plain(cue.words)
        cuts=[(len(plain(cue.words[:m.start()])),m) for m in STOP.finditer(cue.words)]
        if not cuts or not any(0<i<len(word) for i,m in cuts):
            continue
        totals["lines"]+=1
        path=existing(cue,settings(cue,source)["seed"])
        checksum=sha(path)
        data=read(cache_path(cue,checksum))
        notes_for_cue=active(cue,score)
        log=next(part for part in completed[key]["parts"] if part["key"]==cue.key)
        if log["source"]!=checksum or completed[key]["requested"]!=score[key]:
            raise ValueError(f"Refresh delivery.py before listening to {key}")
        edits=log["edits"].get("pauses",[])
        lengths={entry["start"]:entry["ms"] for entry in edits}
        y,sr=sf.read(path)
        assert sr==24000
        pw=(y[:len(y)//120*120].reshape(-1,120)**2).mean(axis=1)
        # Allow for a soft breath between words. A quieter contour helps
        # distinguish a spoken-through sentence from a natural inhale.
        contour=10*np.log10(np.maximum(pw,1e-12)/np.percentile(pw,98))
        valleys=[(int(i*5),int(j*5)) for i,j in runs(contour < -24) if j-i>=4]
        spans=clock(data)
        if len(spans)!=len(word):
            raise ValueError(cue.key)
        for i,m in cuts:
            if not 0<i<len(word):
                continue
            title=NAMES.match(word[i:])
            at=int(spans[i-1][1])
            begin=int(spans[i-1][0])
            next_end=int(spans[i][1])
            candidates=[]
            # If a real recorded trough has already been matched to this
            # exact word end, trust its measured release over token timing.
            # 多音节 tokens like 好不好 can run into the next word's clock.
            for entry in edits:
                phrase=plain(entry["after"])
                if (phrase and word[:i].endswith(phrase) and word.count(phrase)==1
                        and entry["start"]<=at+600 and entry["end"]>=at-170):
                    candidates.append((entry["ms"],entry["start"],entry["end"]))
            for left,right in valleys:
                if left<begin-70 and right<at-60:
                    continue
                if right<at-85 or left>at+310:
                    continue
                if right>next_end+65 and left>at+125:
                    continue
                change=sum(lengths.get(a,b-a)-(b-a) for a,b in data["gaps"]
                           if a>=left-5 and b<=right+5)
                ms=right-left+change
                candidates.append((ms,left,right))
            ms,left,right=max(candidates,default=(0,at,at))
            totals["stops"]+=1
            if title:totals["name"]+=1
            if ms>=160:
                continue
            kind="full" if "。" in m.group() else "mark"
            if ms<85:
                totals["short"]+=1
                totals["shortTitle"]+=int(bool(title))
                totals["shortFull"]+=int(kind=="full")
            found.append(dict(key=cue.key,sha256=checksum,at=at,ms=ms,
                              left=left,right=right,kind=kind,
                              title=title.group() if title else "",signed=key in SIGNED,
                              locked=not notes_for_cue,
                              text=word[max(0,i-10):i]+m.group()[0]+word[i:i+12],
                              index=i,pace=score[key].get("pace","常")))
    print(totals)
    dump(RAW/"directed"/("stops-subset.json" if select else "stops.json"),
         dict(totals=totals,rows=found))


if __name__=="__main__":
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument("keys",nargs="*")
    assess(cli.parse_args().keys)
