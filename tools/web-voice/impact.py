"""Find low-frequency knocks near pauses, without gating the voices.

Report a listening list only. Check against the actor's own pitch, examine
the neighbouring quiet span and distinguish a low note from a thump. The
reviewer pins any intervention to the observed milliseconds and WAV hash.
"""
from __future__ import annotations

import argparse
from collections import Counter
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfiltfilt

from align import SR, cache_path, plain
from director import active, notes
from record import SELECTION, existing, rows, settings
from render import RAW, read, sha, dump


def contour(samples):
    power = np.mean(samples[:len(samples)//120*120].reshape(-1,120)**2, axis=1)
    return 10*np.log10(np.maximum(np.convolve(power, np.ones(5)/5, "same"), 1e-12))


def inspect(samples, data, edits=None):
    voice = contour(samples)
    level = np.percentile(voice,90)
    # Do not confuse low voices with handling noise. The cutoff follows
    # the speaker for *detection only*. No such processing is in the mix.
    median = data["pitch"][1] or 200
    cutoff = int(np.clip(median*.50, 68, 160))
    low = sosfiltfilt(butter(5, cutoff, fs=SR, output="sos"), samples)
    below = contour(low)
    mask = (below > level-30) & (below > voice-6)
    hit = np.flatnonzero(mask)
    result=[]
    if not hit.size:
        return []
    for indices in np.split(hit, np.flatnonzero(np.diff(hit)>10)+1):
        if len(indices)<3:
            continue
        p=indices[np.argmax(below[indices])]
        a,b=indices[0],indices[-1]+1
        left=voice[max(0,a-30):a]
        right=voice[b:b+30]
        quiet=lambda frames: int(np.sum(frames<level-37))*5 if frames.size else 200
        if max(quiet(left),quiet(right))<30:
            continue
        frame=samples[max(0,p*120-960):p*120+960]
        spectrum=np.abs(np.fft.rfft(frame*np.hanning(len(frame)),4096))**2
        freq=np.fft.rfftfreq(4096, 1/SR)
        main=int(np.round(freq[spectrum.argmax()]))
        if main>cutoff+15:
            continue
        # Periodicity is a listening hint, not an automatic suppression.
        ac=np.fft.irfft(spectrum)
        harmonic=np.max(ac[72:400])/max(ac[0],1e-10)
        anchor=plain("".join(w for w,_,end in data["alignment"] if end<=p*5+70))[-8:]
        item=dict(a=int(a)*5,b=int(b)*5,peakMs=int(p)*5,frequency=main,
                  periodic=round(float(harmonic),2),
                  relative=round(float(below[p]-level),1),
                  low=round(float(below[p]),1),share=round(float(below[p]-voice[p]),1),
                  quiet=[quiet(left),quiet(right)],anchor=anchor)
        for start,end,hz in (edits or []):
            if start<item["peakMs"]<end:
                item["review"]=[start,end,hz]
        result.append(item)
    return result


def scan(keys=()):
    selects=read(SELECTION)
    score=notes()
    stats=Counter()
    result=[]
    for cue in rows(keys):
        path=existing(cue,settings(cue,selects)["seed"])
        if not path:
            raise ValueError(f"Missing selected source for {cue.key}")
        checksum=sha(path)
        info=read(cache_path(cue,checksum))
        x,sr=sf.read(path)
        if sr!=SR or checksum!=info["sha256"] or info["words"]!=cue.words:
            raise ValueError(f"Renew audio analysis for {cue.key}")
        note=active(cue,score) or {}
        fixes=note.get("rumble",{})
        if fixes and fixes["sha256"]!=checksum:
            raise ValueError(f"Renew impact review on {cue.key}")
        marks=inspect(x, info, fixes.get("ranges"))
        stats["takes"]+=1
        for mark in marks:
            stats["events"]+=1
            stats["reviewed"]+="review" in mark
            stats["nonperiodic"]+=mark["periodic"]<.47
            result.append({**mark,"cue":cue.key,"role":cue.role,"source":checksum})
    result.sort(key=lambda e:e["relative"],reverse=True)
    return dict(stats=stats,marks=result)


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("keys",nargs="*")
    parser.add_argument("--top",type=int,default=12)
    args=parser.parse_args()
    data=scan(args.keys)
    if not args.keys:
        dump(RAW/"directed"/"impact.json",data)
    print(data["stats"])
    for item in data["marks"][:args.top]:
        print(item["cue"],item["anchor"],item["a"],item["b"],
              item["frequency"],item["periodic"],item["relative"],item.get("review",""))
