"""Audit individual inhalations on the actual selected 24 kHz recording.

This only produces a listening sheet. A person reviewing the performance
chooses whether and where to lower a breath, anchored to that exact WAV.
Do not gate dialogue or turn off breaths across a chapter.
"""
from __future__ import annotations
import argparse
from collections import Counter
import re

import numpy as np
import soundfile as sf

from align import SR, cache_path, plain
from director import active, key_for, notes
from record import SELECTION, existing, settings, rows
from render import RAW, read, sha, dump

KEEP = re.compile("泣|跑|喊|追|喘|气息|吐气|吸气|换气|气音|呼吸|叹|抽噎|哽咽|哭|耳语|憋|嘘|笑出声|唏嘘")


def edges(gaps,samples,reference):
    """Find very brief troughs before breath sounds attached to word tails.

    Some takes (notably 沈浔) have no 30 ms break before a breath. Require
    a real energy trough on the syllable side plus clean silence on the
    other side. A close boundary needs a shorter gain ramp when approved.
    """
    power=(samples[:len(samples)//120*120].reshape(-1,120)**2).mean(1)
    contour=10*np.log10(np.maximum(power,1e-12)/max(reference,1e-11))
    for i,(start,end) in enumerate(gaps):
        if end-start<70:
            continue
        t=start//5
        prior=(gaps[i-1][1] if i else 0)//5
        left=max(prior+10,t-84)
        right=t-15
        if left>=right:
            continue
        # A quiet valley separating speech from unvoiced air must be
        # followed by a distinct rise, not just a fading vowel.
        valley=left+int(contour[left:right].argmin())
        floor=contour[valley]
        if floor>-31 or floor+7>np.max(contour[valley:t]):
            continue
        if np.max(contour[max(0,valley-36):valley])< -17:
            continue
        yield valley*5,start,0,end-start


def candidates(samples, data, *, opening=False):
    """Find aperiodic, low-level air between two quiet spans.

    A word may be short and quiet too. Reject voiced portions, fricatives,
    clicks and mouth noises. Evaluate only self-contained islands of sound.
    No syllable boundaries, pitch or spectral data are used to edit speech.
    """
    gaps=data["gaps"]
    if not gaps:
        return []
    reference=np.percentile((samples[:len(samples)//480*480].reshape(-1,480)**2).mean(1),90)
    out=[]
    if opening:
        # Evaluate the sound *before* her first word separately. Require a
        # distinct quiet interval before speech, never a voiced lead-in.
        a=data["first"]
        b,stop=gaps[0]
        spans=[(a,b,a,stop-b)] if stop-b >= 65 and b-a >= 90 else []
    else:
        spans=[(a,b,a-left,right-b) for (left,a),(b,right) in zip(gaps,gaps[1:])]
        spans.extend(edges(gaps,samples,reference))
    for a,b,before,after in sorted(spans):
        if not 75<=b-a<=520:
            continue
        x=samples[a*24:b*24]
        p=np.mean(x*x)
        relative=10*np.log10(max(p,1e-12)/max(reference,1e-11))
        if relative < -39 or relative > -13:
            continue
        frame=np.lib.stride_tricks.sliding_window_view(x,720)[::240]
        freq=np.fft.rfftfreq(1024,1/SR)
        spectra=np.abs(np.fft.rfft(frame*np.hanning(720),1024))**2
        ac=np.fft.irfft(spectra,1024)
        pitch=np.max(ac[:,48:310],axis=1)/np.maximum(ac[:,0],1e-10)
        if pitch.mean()>.39 or pitch.max()>.62:
            continue
        powers=spectra.sum(axis=0)
        center=np.sum(freq*powers)/max(np.sum(powers),1e-12)
        if center<900 or center>4350:
            continue
        # A close breath can be a little brighter than speech. Record both
        # the mean and the most audible 30 ms, relative to this take's voice.
        peak=10*np.log10(max(np.max(np.mean(frame**2,axis=1)),1e-12)/max(reference,1e-11))
        if peak-relative>12:
            continue
        words=plain("".join(w for w,_,end in data["alignment"] if end<=b+75))
        if any(mark["b"]==b for mark in out):
            continue
        out.append(dict(a=a,b=b,before=before,after=after,
                        energy=round(float(relative),1),peak=round(float(peak),1),
                        center=round(float(center)),voice=round(float(pitch.max()),2),
                        anchor=words[-6:]))
    return out


def scan(keys=(), *, opening=False):
    score=notes()
    selection=read(SELECTION)
    result={}
    totals=Counter()
    for cue in rows(keys):
        source=existing(cue,settings(cue,selection)["seed"])
        if source is None:
            raise ValueError(f"Record {cue.key} before auditing")
        checksum=sha(source)
        data=read(cache_path(cue,checksum))
        x,sr=sf.read(source)
        assert sr==SR and data["sha256"]==checksum and data["words"]==cue.words
        marks=candidates(x,data,opening=opening)
        totals["takes"]+=1
        if not marks:
            continue
        active_note=active(cue,score)
        row=active_note or {}
        edits=row.get("inhale",{})
        if edits and edits["sha256"]!=checksum:
            raise ValueError(f"Renew breath review on {cue.key}")
        for mark in marks:
            mark["gain"]=next((gain for start,end,gain,*ramp in edits.get("ranges",[])
                               if start<=mark["a"]+20 and end>=mark["b"]-20),0)
        protected=bool(KEEP.search(row.get("intent","")+row.get("feeling","")))
        result[cue.key]=dict(source=checksum,role=cue.role,words=cue.words,
                             duration=data["duration"],marks=marks,protected=protected,
                             untouched=active_note is None)
        totals["marks"]+=len(marks)
        totals["adjusted"]+=sum(bool(m["gain"]) for m in marks)
        totals["multiple"]+=len(marks)>1
        totals["strong"]+=sum(m["peak"]+m["gain"]>-23 for m in marks)
    print(totals,flush=True)
    return result


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("keys",nargs="*")
    parser.add_argument("--top",type=int,default=8)
    parser.add_argument("--opening",action="store_true",help="listen for isolated first breaths")
    args=parser.parse_args()
    data=scan(args.keys,opening=args.opening)
    if not args.keys:
        dump(RAW/"directed"/("opening.json" if args.opening else "breaths.json"),data)
    for key in sorted(data,key=lambda k:-len(data[k]["marks"]))[:args.top]:
        entry=data[key]
        print(key,entry["role"],"preserve" if entry["protected"] else "",
              [(m["anchor"],m["a"],m["b"],m["peak"],m["gain"]) for m in entry["marks"]])
