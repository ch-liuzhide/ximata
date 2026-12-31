"""Local dialogue direction, indexed by the scripted beat, never shipped.

This module has no synthesis parameters or model dependency. The score comes
from a manual reading of the scene. A writer's more specific instructions
take precedence, including a decision to keep the original performance.
"""
from __future__ import annotations
from collections import defaultdict
import hashlib
from pathlib import Path
import re

from lines import SPECIAL, SPOKEN, collect, quoted, unique
from render import read, SCRIPTS

DIR = Path(__file__).with_name("director")
SIGNED = read(DIR / "signed.json")
FIELDS = {"intent","feeling","stress","pause","pace","tail","keep","retake","line","trim","soften","breath","inhale","rumble","pulse","last","timing"}
PACE = {"缓","常","快","先快后缓","先缓后快"}
TAIL = {"轻收","收紧","留气","上扬","自然"}
# These short lines underpin exact archival cuts and multiple synchronized
# playbacks. Evaluate them at the story level, not as isolated loose reads.
LOCKED = {"c01_n010a","c01_n010b","c01_n010c","c01_n011","c01_n031b","c01_n041b"}
REV = "take1"


def key_for(cue):
    if cue.key.startswith("quote_"):
        return cue.key[6:].rsplit("_",1)[0]
    return cue.key


def digest(cues):
    material = "\n".join(c.role + " " + c.caption + "\n" + c.words for c in cues)
    return hashlib.sha256(material.encode("utf-8")).hexdigest()[:12]


def sheet():
    cues, _ = collect()
    spoken = quoted()
    table = {k:[v] for k,v in cues.items()}
    table.update(spoken)
    table.update({k:[] for k in SPECIAL})
    canonical = {k:v.key for k,v in unique(cues).items()}
    canonical.update({k:SPOKEN[k].get("replay",k) for k in spoken})
    canonical.update({k:k for k in SPECIAL})
    return table,canonical


def validate(data, k, chapter):
    if not k.startswith(chapter + "_") or set(data)-FIELDS or not data.get("intent"):
        raise ValueError(f"Unexpected director instructions for {k}: {data}")
    if data.get("pace","常") not in PACE or data.get("tail","自然") not in TAIL:
        raise ValueError(f"Unknown pacing or ending: {k}")
    if data.get("keep") and data.get("retake"):
        raise ValueError(f"Only one of keep and retake is possible for {k}")
    if not isinstance(data.get("stress", []),list) or not isinstance(data.get("pause",{}),dict):
        raise ValueError(f"Review stress/pauses for {k}")
    if any(not word or not isinstance(ms,int) or not 100<=ms<=950 for word,ms in data.get("pause",{}).items()):
        raise ValueError(f"A pause outside 100–950 ms at {k}")
    if not -3.5 <= data.get("trim",0) <= 0 or any(not -6 <= db <= 0 for db in data.get("soften",{}).values()):
        raise ValueError(f"Review gain notes for {k}")
    if data.get("inhale"):
        mark=data["inhale"]
        if not re.fullmatch(r"[a-f0-9]{64}",mark["sha256"]) or not mark["ranges"]:
            raise ValueError(f"Breath edits must point to a specific take at {k}")
        if any(not (0<=a<b and -24<=db<0 and (not ramp or ramp==[12]))
               for a,b,db,*ramp in mark["ranges"]):
            raise ValueError(f"Review breath edits at {k}")
    if data.get("rumble"):
        mark=data["rumble"]
        if not re.fullmatch(r"[a-f0-9]{64}",mark["sha256"]) or not mark["ranges"]:
            raise ValueError(f"Impact repair must point to a specific take at {k}")
        if any(not (0<=a<b<=a+850 and 100<=hz<=2000) for a,b,hz in mark["ranges"]):
            raise ValueError(f"Review impact repair at {k}")
    if data.get("timing"):
        mark=data["timing"]
        if not re.fullmatch(r"[a-f0-9]{64}",mark["sha256"]) or not mark["gaps"]:
            raise ValueError(f"Recheck the manual timing for {k}")
        for word,a,b,target in mark["gaps"]:
            # Wait while the light stays on. The rest ends in a natural
            # breath. The full delay to her next word is three seconds.
            light=(k=="c02_n187" and word=="给你听")
            scroll=(k=="c11_b17_read" and word=="往下翻")
            if not word or not 0<=a<b or b-a<45 or not 100<=target<=(3000 if light else 1500 if scroll else 950):
                raise ValueError(f"Recheck the listen-through timing for {k}")
    if data.get("pulse"):
        mark=data["pulse"]
        if (not re.fullmatch(r"[a-f0-9]{64}",mark["sha256"]) or
                not 250<=mark["period"]<=1200 or
                len(mark["attacks"])!=len(mark["gaps"])+1):
            raise ValueError(f"Check beat sheet at {k}")
        for i,(word,a,b) in enumerate(mark["gaps"]):
            if not word or not mark["attacks"][i]<a<b<mark["attacks"][i+1]:
                raise ValueError(f"Beat does not surround a rest at {k}")


def read_notes():
    cast,lead={},{}
    for prefix,target in (("cast",cast), ("lead",lead)):
        for path in sorted(DIR.glob(prefix+"-c??.json")):
            chapter = path.stem.rsplit("-",1)[-1]
            for key,data in read(path).items():
                validate(data,key,chapter)
                target[key] = data
    return cast,lead


def notes(strict=False):
    cast,lead=read_notes()
    result={}
    stale=[]
    table,canonical=sheet()
    for key in set(cast)|set(lead)|set(SIGNED):
        row = dict(cast.get(key,{}))
        writer = lead.get(key,{})
        if "retake" in writer:
            row.pop("keep",None)
        if "keep" in writer:
            row.pop("retake",None)
        row.update(writer)
        if key in SIGNED:
            # These exact mixes were reviewed, including timing and volume.
            row=dict(SIGNED[key]["direction"])
        if key not in table or row.get("line",digest(table[key])) != digest(table[key]):
            stale.append(key)
            continue
        if key in LOCKED or key in SPECIAL:
            row["keep"]=True
        result[key]=row
    if strict and (stale or set(table)-set(result)):
        raise ValueError(f"Review updated lines: {sorted(stale)}; missing {sorted(set(table)-set(result))[:20]}")
    # Preserve the single requested playback of the same recorded line.
    for key,target in canonical.items():
        if key!=target and key in lead and target not in lead and key in result:
            result[target]=result[key]
    return result


def active(cue, directions):
    key=key_for(cue)
    entry=directions.get(key)
    if not entry or entry.get("keep") or key in LOCKED:
        return None
    if key=="c02_n181" and cue.role=="alec":
        # Only the old recording has the marked breath. The live reading
        # must keep its original timing up to the last syllable.
        return dict(version=REV,**entry)
    if key in SPOKEN and (len(SPOKEN[key]["actors"])>1 or SPOKEN[key].get("delivery") in {
            "sample","cut","closer","seven","pair"}):
        return None
    return dict(version=REV,**entry)


if __name__ == "__main__":
    cast,lead=read_notes()
    cues,canonical=sheet()
    score=notes()
    print(read(SCRIPTS/"manifest.json")["version"],len(cues),"beats",len(score),"covered",
          len(lead),"writer notes")
    print("Revisit:",sorted((set(lead)|set(cast))-set(score)))
    print("Remaining",len(set(cues)-set(score)))
