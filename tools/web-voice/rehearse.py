"""Render A/B samples locally. Does not change the web assets or the index."""
from __future__ import annotations
import argparse
import numpy as np
import soundfile as sf
from scipy.signal import resample_poly

from director import SIGNED, active, key_for, notes
from lines import SPOKEN, quoted
from publish import RATE, assemble, encode, master, quote_track, verify_signed
from record import SELECTION, existing, rows, settings
from render import RAW, INDEX, OUT, read, dump, sha

OUTBOX = RAW / "directed"


def preview(keys, name, renew=False, variant=None, verify=False):
    directions = notes(strict=verify)
    selection = read(SELECTION)
    index = read(INDEX)
    spoken = quoted()
    if verify:
        if renew or variant is not None or keys:
            raise ValueError("--verify checks the entire signed set without changing it")
        keys = [spoken[k][0].key if k in spoken else k for k in SIGNED]
        if not keys:
            raise ValueError("No signed samples to check")
    elif not keys:
        raise ValueError("Name at least one take for the listening reel")
    (OUTBOX/"listen").mkdir(parents=True, exist_ok=True)
    before, after, alternating, log, joins = [], [], [], [], []
    separator = np.zeros(round(.44 * RATE))
    for cue in rows(keys):
        item = key_for(cue)
        if variant is not None:
            if renew or item in SPOKEN:
                raise ValueError("Only standalone alternative takes are supported")
            src=existing(cue,variant)
            if not src:
                raise ValueError(f"No variant {variant} for {item}")
            selection[cue.key]=dict(seed=variant,temperature=read(src.with_suffix(".json"))["temperature"])
        if item in SPOKEN:
            parts = spoken[item]
            tracks = [quote_track(c, selection) for c in parts]
            score = [active(c, directions) for c in parts]
            y, cast, gain = assemble(item, SPOKEN[item], tracks, parts, score)
            edits = cast[0].get("delivery", {})
        else:
            src = existing(cue, settings(cue, selection)["seed"])
            if not src:
                raise ValueError(f"Missing source for {cue.key}")
            y, gain, edits = master(cue, src, sha(src), active(cue, directions))
        if not renew and variant is None:
            verify_signed(item, settings(cue, selection)["seed"], y)
        target = OUTBOX / "listen" / f"{cue.key}.wav"
        before_path = OUT / (index[item]+".mp3") if item in index else None
        if verify:
            # Even a cached export must reproduce the approved PCM, and the
            # actual game file must contain the very same encoded performance.
            pick = settings(cue, selection)
            if SIGNED[item]["take"] != pick or sha(target) != SIGNED[item]["preview"]:
                raise ValueError(f"Reviewed recording changed: {item}")
            output = OUTBOX / "verify" / (index[item]+".mp3")
            encode(y, RATE, output)
            if sha(output) != sha(before_path):
                raise ValueError(f"Web export differs from listening sign-off: {item}")
            log.append(item)
            continue
        delta = {}
        if variant is not None:
            before_path=target
            if item in SIGNED:
                assert SIGNED[item]["preview"]==sha(before_path)
            x,sr=sf.read(before_path)
            assert sr==RATE
            target = OUTBOX / name / f"{cue.key}.wav"
            target.parent.mkdir(parents=True, exist_ok=True)
        elif renew:
            # An amended join may affect quiet samples only. Preserve the
            # signed master until review, and measure the absolute difference.
            before_path = target
            assert SIGNED[item]["preview"] == sha(before_path)
            assert SIGNED[item]["take"]["seed"] == settings(cue, selection)["seed"]
            x,sr = sf.read(before_path)
            assert sr == RATE and len(x) == len(y), item
            frame = RATE//100
            diff = x-y
            level = np.sqrt(np.mean(x[:len(x)//frame*frame].reshape(-1,frame)**2,axis=1))
            rms = np.sqrt(np.mean(diff[:len(x)//frame*frame].reshape(-1,frame)**2,axis=1))
            i = int(np.argmax(rms))
            relative = float(20*np.log10(max(rms[i],1e-10)/np.percentile(level,98)))
            delta = dict(diffDb=round(relative,2),atMs=i*10)
            assert relative < -35, (item,delta)
            a,b = max(0,i*frame-RATE),min(len(x),i*frame+round(1.25*RATE))
            joins.append((relative,item,x[a:b],y[a:b]))
            target = OUTBOX / name / f"{cue.key}.wav"
            target.parent.mkdir(parents=True, exist_ok=True)
        elif before_path is None:
            # The first recording of a scripted quote replaces silence.
            x = np.zeros_like(y)
        else:
            old, sr = sf.read(before_path)
            x = resample_poly(old, RATE, sr)
        sf.write(target, y, RATE, subtype="PCM_24")
        before.extend((x, separator))
        after.extend((y, separator))
        alternating.extend((x, separator, y, separator, separator))
        log.append(dict(cue=cue.key, words=cue.words, actor=cue.role,
                        original=sha(before_path) if before_path else None, preview=sha(target),
                        originalMs=round(1000*len(x)/RATE), resultMs=round(1000*len(y)/RATE),
                        direction=directions.get(item), take=settings(cue, selection), delivery=edits, **delta))
        print(cue.key, log[-1]["originalMs"], "->", log[-1]["resultMs"],
              *[f"{p['after']} {p['end']-p['start']}→{p['ms']}" for p in edits.get("pauses", [])],
              edits.get("unmatched",[]))
    if verify:
        if set(log) != set(SIGNED):
            raise ValueError("One or more signed cues were not checked")
        print(len(log), "signed cues reproduced both PCM and Web MP3")
        return
    for tag, clips in (("before", before),("after",after), ("ab", alternating)):
        encode(np.concatenate(clips), RATE, OUTBOX / f"{name}-{tag}.mp3")
    if joins:
        excerpts=[]
        for level,item,a,b in sorted(joins,reverse=True)[:10]:
            print("Loudest changes",item,round(level,1))
            for clip in (a.copy(),b.copy()):
                clip[:480]*=np.linspace(0,1,480)
                clip[-480:]*=np.linspace(1,0,480)
                excerpts.extend((clip,separator))
        encode(np.concatenate(excerpts),RATE,OUTBOX / f"{name}-joins.mp3")
    dump(OUTBOX/f"{name}.json", log)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("keys", nargs="*")
    parser.add_argument("--verify", action="store_true",
                        help="Rebuild all approved takes and compare PCM and MP3 hashes.")
    parser.add_argument("--name", default="demo")
    parser.add_argument("--renew", action="store_true",
                        help="Audition changes to approved shots. Does not sign or publish.")
    parser.add_argument("--variant", type=int,
                        help="Compare a dry take with the last mixed rehearsal using the same direction.")
    args = parser.parse_args()
    preview(args.keys, args.name, args.renew, args.variant, args.verify)
