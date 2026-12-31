"""Separate what was requested, recorded and actually edited, line by line.

The private audit references source WAVs, word spans and review candidates.
No model files, voice references or rehearsal data are copied to the web.
"""
from __future__ import annotations
import argparse
from collections import Counter

from director import SIGNED, active, notes, read_notes, sheet
from lines import FOLLOW, SPECIAL, SPOKEN, quoted_stem
from record import SELECTION, existing, settings, take_dir
from render import RAW, INDEX, SCRIPTS, read, sha, dump


def takes(cue, chosen):
    """Return only real matching session takes. Never count an old script."""
    found = []
    for path in sorted(take_dir(cue).glob("*.json")):
        row = read(path)
        if (row.get("key") == cue.key and row.get("words") == cue.words and
                row.get("role") == cue.role and
                row.get("seed") != chosen and path.with_suffix(".wav").exists()):
            found.append(row["seed"])
    return found


def audition(cue, score, selection, shipped):
    from perform import adjust, marker, plain
    from align import cache_path
    import soundfile as sf
    pick = settings(cue, selection)
    path = existing(cue, pick["seed"])
    if not path:
        return dict(reason="missing WAV",key=cue.key)
    checksum = sha(path)
    memo = cache_path(cue, checksum)
    if not memo.exists():
        return dict(reason="missing alignment",key=cue.key)
    alignment = read(memo)
    direction = active(cue,score)
    result = dict(key=cue.key,actor=cue.role,words=cue.words,source=checksum,
                  seed=pick["seed"],duration=alignment["duration"],original=bool(cue.original))
    if not cue.original:
        data = read(path.with_suffix(".json"))
        if data["temperature"] != pick["temperature"]:
            result["reason"]="different temperature"
        result["referencePhrase"]=data.get("phrase")
        result["reading"]=data.get("reading",cue.words)
    if direction:
        target=plain(cue.words)
        anchors=[*direction.get("stress",[]), *direction.get("pause",{}),
                 *direction.get("soften",{}), *direction.get("breath",[]),
                 *direction.get("last",[])]
        result["missingWords"]=[word for word in anchors if marker(target,word) is None]
    samples,sr=sf.read(path)
    assert sr == 24000
    from publish import held_vowel, perform_line
    if cue.key.startswith("quote_"):
        raw,edits=adjust(cue,samples,checksum,direction)
        held_vowel(cue,checksum,raw,edits)
    else:
        _,edits=perform_line(cue,samples,checksum,direction)
    result["edits"]=edits
    result["alternativeSeeds"]=takes(cue,pick["seed"])
    if shipped:
        if cue.key.startswith("quote_"):
            key=cue.key[6:].rsplit("_",1)[0]
            report=read(RAW/"exports"/(quoted_stem(key)+".json"))
            part=next(c for c in report["cast"] if c["key"]==cue.key)
            published=part.get("delivery",{})
        else:
            report=read(RAW/"exports"/(cue.stem+".json"))
            published=report.get("delivery",{})
        if published!=edits:
            result["reason"]="delivery needs publishing"
    return result


def audit(chapters, complete, shipped):
    table, canonical = sheet()
    cast, lead = read_notes()
    directions = notes(strict=complete or shipped)
    selects = read(SELECTION)
    index = read(INDEX)
    stats = Counter()
    session={}
    for key, original in table.items():
        chapter = key.partition("_")[0]
        if chapters and chapter not in chapters:
            continue
        base=canonical[key]
        note=directions.get(key)
        stats["beats"]+=1
        if not note:
            stats["missing"]+=1
            continue
        alias=base!=key
        row=dict(key=key,requested=note,lead=key in lead,signed=key in SIGNED,source=base)
        if key in SPECIAL:
            stats["special"]+=1
        elif alias:
            stats["shared"]+=1
            row["actual"]=directions.get(base)
            expected=FOLLOW if key=="c01_n040_replay" else index.get(base)
            if shipped and index.get(key)!=expected:
                raise ValueError(f"Playback was changed: {key}")
        else:
            parts=[audition(cue,directions,selects,shipped) for cue in original]
            row["parts"]=parts
            stats["shots"]+=1
            stats["singles"]+=len(parts)
            if key in lead:
                stats["lead"]+=1
            if key in SIGNED:
                stats["signed"]+=1
            if note.get("retake"):
                stats["requestedRetake"]+=1
                if not all(p.get("alternativeSeeds") for p in parts):
                    row["needAudition"]=True
                    stats["needAudition"]+=1
            if note.get("keep") or not any(p.get("edits") for p in parts):
                stats["keep"]+=1
            for p in parts:
                stats["alternatives"]+=len(p.get("alternativeSeeds",[]))
                if p.get("reason") or p.get("missingWords"):
                    stats["errors"]+=1
                    print("Review",key,p.get("reason"),p.get("missingWords"))
                stats["phrase"]+=int(bool(p.get("referencePhrase")))
                edits=p.get("edits")
                if not edits:
                    continue
                stats["mixed"]+=1
                stats["rests"]+=len(edits["pauses"])
                for rest in edits["pauses"]:
                    if seam:=rest.get("seam"):
                        stats["quietJoins"]+=1
                        stats["fadedJoins"]+=int(seam["fadeMs"]>5)
                stats["pauseLines"]+=int(bool(edits["pauses"]))
                stats["focus"]+=len(edits["emphasis"])
                stats["protected"]+=len(edits["unmatched"])
                stats["soften"]+=len(edits["soften"])
                stats["impactRepairs"]+=len(edits.get("rumble",[]))
                stats["durationDelta"]+=edits["afterMs"]-edits["beforeMs"]
        session[key]=row
    stale=sorted((set(cast)|set(lead)|set(SIGNED))-set(directions))
    print("Audit",stats)
    print("Revisit",stale)
    print("Still to audition",[k for k,v in session.items() if v.get("needAudition")])
    if complete or shipped:
        assert not stats["missing"] and not stats["errors"] and not stats["needAudition"]
    suffix="-"+"-".join(chapters) if chapters else ""
    dump(RAW/"directed"/f"delivery{suffix}.json",
         dict(version=read(SCRIPTS/"manifest.json")["version"],stats=stats,session=session))


if __name__=="__main__":
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument("chapters",nargs="*")
    cli.add_argument("--complete",action="store_true")
    cli.add_argument("--shipped",action="store_true")
    args=cli.parse_args()
    audit(args.chapters,args.complete,args.shipped)
