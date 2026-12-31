"""Apply a line-specific delivery to a dry mono take, before the final level pass.

Do not resample, shift pitch, or stretch consonants to simulate emotions.
Preserve all speech and natural breaths. Only a verified quiet span may
change length. The director's markings and the resulting edits are distinct.
"""
from __future__ import annotations
import re
import numpy as np
from align import SR, cache_path, plain
from lines import pronounce
from render import read

BREAK = re.compile(r"[，。！？：；、…—,.!?;:]+")
SOFT = re.compile("悄|轻|怯|不敢|不舍|压低|微弱|低声|贴近|低语|害羞|失落|温柔|心虚|哽|亲昵|鼻酸|小声|呢喃|难过|柔声|柔软|忍住")
BRIGHT = re.compile("兴奋|抢答|迫不及待|高兴|得意|高喊|叫好|急切|急着|雀跃|打趣|脱口|起哄|反击|炸毛|欢呼|逗他|大笑|快嘴")
PROCESS = re.compile("猜|试探|等|发现|犹豫|想起|思索|认出|愣|顿|突然|话锋|回神|改口|意外|小心")


def norm(phrase):
    return plain(pronounce(phrase))


def marker(script, token, last=False):
    word=norm(token)
    if not word:
        return None
    loc=script.rfind(word) if last else script.find(word)
    if loc < 0:
        return None
    return loc, loc+len(word)


def clock(data):
    """Turn model word spans into a coarse clock, in ms.

    Tokens sometimes contain more than one syllable. Interpolation is used
    only for emphasis envelopes. Actual gaps are picked from RMS contours.
    """
    spans=[]
    gaps=data["gaps"]
    for token, left, right in data["alignment"]:
        size=len(plain(token))
        if not size:
            continue
        left=max(left,data["first"])
        for a,b in gaps:
            if a>=left-120 and left < b < right-35 and right-b < max(440,size*275):
                left=b
        right=max(left+15,right)
        edges=np.linspace(left,right,size+1)
        spans.extend(zip(edges,edges[1:]))
    return spans


def choose_gap(target, gaps, claimed, explicit, next_end=None):
    candidates=[]
    for i,(a,b) in enumerate(gaps):
        if i in claimed or b-a < (48 if explicit else 75):
            continue
        # On this model a decoded end can lead the trailing consonant.
        # A whole word can be assigned to one token. If the last syllable
        # lasts longer than the aligner thinks, its real rest can start late.
        # It may not reach into the following word or split a brief closure.
        if next_end is not None and b>next_end+30:
            continue
        grace = 475 if next_end is not None and explicit and b-a>=145 else 260
        if b<target-55 or a>target+grace or (a<target-220 and b<target+20):
            continue
        distance=max(a-target,target-b,0)
        score=distance+.15*abs(a-target)-min(b-a,350)*.17
        candidates.append((score,i))
    if not candidates:
        return None
    index=min(candidates)[1]
    claimed.add(index)
    return index


def blend(x, gap, ref):
    """Join on the room floor, without splitting a quiet breath in two.

    All candidates produce the very same cue length. Keep the original
    midpoint if the cut already falls in silence. For a reduction, check
    both exposed edges and penalize throwing away a soft breath.
    """
    ms=SR//1000
    start,end=gap["start"]*ms,gap["end"]*ms
    delta=gap["ms"]*ms-(end-start)
    if not delta:
        return x
    removed=max(-delta,0)
    room=end-start-removed
    center=room//2
    radius=min(14*ms,room//4)
    guard=min(21*ms,room//3)
    if radius<ms*5:
        raise ValueError(f"Rest too short to edit: {gap}")
    power=np.r_[0,np.cumsum(x[start:end]**2)]
    positions=np.r_[center,np.arange(guard,room-guard+1,ms)]
    before=(power[positions]-power[positions-radius])/radius
    after=(power[positions+removed+radius]-power[positions+removed])/radius
    edge=10*np.log10(np.maximum(1e-10,np.maximum(before,after)/ref))
    cut=center
    n=5*ms
    if edge[0]>-55:
        cost=np.maximum(-64,edge)+np.abs(positions-center)/room*3
        if removed:
            inside=(power[positions+removed]-power[positions])/removed
            cost+=.33*np.maximum(-64,10*np.log10(np.maximum(1e-10,inside/ref)))
        best=int(np.argmin(cost))
        cut=int(positions[best])
        if edge[best]>-55:
            n=min(cut,room-cut,21*ms)
        gap["seam"]=dict(atMs=round((start+cut)/ms,2),fadeMs=round(n/ms,2),
                         beforeDb=round(float(edge[0]),1),edgeDb=round(float(edge[best]),1))
    left=start+cut
    if delta<0:
        right=left
        out=np.concatenate((x[:left],x[left+removed:]))
    else:
        right=left+delta
        out=np.concatenate((x[:left],np.zeros(delta),x[left:]))
    fade=np.linspace(0,1,n)
    if n>5*ms:
        fade=np.sin(.5*np.pi*fade)**2
    out[left-n:left]*=np.linspace(1,0,n) if n==5*ms else fade[::-1]
    out[right:right+n]*=fade
    return out


def arc(curve, start, end, gain):
    """A broad, continuous emphasis; edits never step across a vowel."""
    start,end=round(start),round(end)
    if end <= start:
        return
    a,b=max(0,start),min(len(curve),end)
    if a>=b:
        return
    phase=(np.arange(a,b)-start)/(end-start)
    curve[a:b]+=gain*np.sin(np.pi*phase)**2


def remove_impact(audio, checksum, repair):
    """Recombine a filtered section only on a reviewed between-word knock.

    Use the surrounding uncut audio for the zero-phase filter. The edges
    crossfade over 20 ms, leaving all other samples exactly as recorded.
    """
    from scipy.signal import butter, sosfiltfilt
    if repair["sha256"]!=checksum:
        raise ValueError("Review the low-frequency knock on this new take")
    out=audio.copy()
    for start,end,hz in repair["ranges"]:
        left,right=(start-20)*24,(end+20)*24
        if start<0 or end*24>len(out):
            raise ValueError("Impact range outside recording")
        filtered=sosfiltfilt(butter(4,hz,btype="highpass",fs=SR,output="sos"),out)
        a,b=max(0,left),min(len(out),right)
        t=np.arange(a,b)
        wet=np.sin(np.pi*.5*np.minimum(1,np.minimum(t-left,right-t)/(20*24)))**2
        out[a:b]+=(filtered[a:b]-out[a:b])*wet
    return out


def adjust(cue, audio, checksum, direction):
    if not direction:
        return audio,{}
    memo=cache_path(cue,checksum)
    if not memo.exists():
        raise ValueError(f"Run align.py before mixing {cue.key}")
    data=read(memo)
    if checksum!=data["sha256"] or data["words"]!=cue.words:
        raise ValueError(f"Stale alignment for {cue.key}")
    if direction.get("rumble"):
        audio=remove_impact(audio,checksum,direction["rumble"])
    text=plain(cue.words)
    spans=clock(data)
    if not text or len(spans)!=len(text):
        raise ValueError(f"Unaligned cue {cue.key}")
    pace=direction.get("pace","常")
    tail=direction.get("tail","自然")
    motive=direction.get("feeling","")+direction.get("intent","")
    quiet=bool(SOFT.search(motive))
    bright=bool(BRIGHT.search(motive))
    shifts={"缓":(.17,.17),"快":(-.20,-.20),"常":(0,0),
            "先快后缓":(-.23,.23),"先缓后快":(.21,-.22)}
    shape=shifts[pace]
    first,last=data["first"],data["last"]
    curve=np.zeros(data["duration"]+2,dtype=np.float64)
    emphasis=[]
    missing=[]
    explicit={}
    last_words=set(direction.get("last",[]))
    for phrase,ms in direction.get("pause",{}).items():
        region=marker(text,phrase,phrase in last_words)
        if not region or region[1]==len(text):
            missing.append(phrase)
            continue
        explicit[region[1]]=int(ms)
    for phrase in direction.get("stress",[]):
        region=marker(text,phrase,phrase in last_words)
        if not region:
            missing.append(phrase)
            continue
        lo,hi=region
        left=spans[lo][0]
        right=spans[hi-1][1]
        if right-left < 48:
            left-=35
            right+=35
        left=max(first,left-85)
        right=min(last,right+125)
        amount=1.45 if quiet else 2.05 if bright else 1.75
        arc(curve,left-45,right+45,amount)
        emphasis.append([phrase,round(left),round(right)])
    soften=[]
    for phrase,db in direction.get("soften",{}).items():
        region=marker(text,phrase,phrase in last_words)
        if not region:
            missing.append(phrase)
            continue
        lo,hi=region
        a=max(first,round(spans[lo][0])-30)
        b=min(last,round(spans[hi-1][1])+85)
        t=np.arange(len(curve))
        curve+=np.minimum(np.clip((t-a+90)/90,0,1),np.clip((b+115-t)/115,0,1))*db
        soften.append([phrase,a,b,db])
    # Slight changes in distance and effort across the line. Calm and
    # interrupted questions have different arrivals at the final syllable.
    length=last-first
    if length>400 and pace in {"先快后缓","先缓后快"}:
        gain=.65 if pace=="先快后缓" else -.55
        arc(curve,first-.12*length,first+.65*length,gain)
        arc(curve,first+.35*length,last+.15*length,-gain)
    if tail=="轻收":
        arc(curve,max(first,last-490),last+205,-2.25)
    elif tail=="上扬":
        # Keep the recorded contour. A true rising tone is a performance
        # decision, not a synthetic pitch bend.
        arc(curve,max(first,last-350),last+75,.95)
    elif tail=="收紧":
        arc(curve,max(first,last-350),last-35,.8)
        arc(curve,max(first,last-150),last+50,-1.6)
    elif tail=="留气":
        arc(curve,max(first,last-520),last-45,-1.1)
        arc(curve,max(first,last-190),last+130,.55)
    index=np.arange(len(audio))*(1000/SR)
    curve=np.clip(curve,-6.5 if soften else -3.1,2.8)
    # A loud gasp may overwhelm a whispered reply. Only attenuate breaths
    # specifically marked on the reviewed take, before shifting any gaps.
    inhale=direction.get("inhale")
    if inhale:
        if inhale["sha256"]!=checksum:
            raise ValueError(f"Review breath timing on the new take for {cue.key}")
        t=np.arange(len(curve))
        for a,b,db,*ramp in inhale["ranges"]:
            if b>data["duration"]:
                raise ValueError(f"Breath outside recording for {cue.key}")
            span=ramp[0] if ramp else 65
            attack=np.clip((t-a+span)/span,0,1)
            release=np.clip((b+span-t)/span,0,1)
            curve+=db*np.sin(.5*np.pi*np.minimum(attack,release))**2
    audio=audio * 10**(np.interp(index,np.arange(len(curve)),curve)/20)
    rests=[]
    claimed=set()
    boundaries={}
    for match in BREAK.finditer(cue.words):
        end=len(plain(cue.words[:match.start()]))
        if 0<end<len(text):
            boundaries[end]=match.group()
    protected = {position[1] for phrase in direction.get("breath", [])
                 if (position := marker(text, phrase))}
    # A director may mark the exact gap after listening. This is useful
    # when a long silence pulled the alignment off a word, or the desired
    # pickup is quicker than a routine silence correction would allow.
    timing=direction.get("timing")
    if timing:
        if checksum!=timing["sha256"]:
            raise ValueError(f"Renew the listening sheet on {cue.key}")
        for phrase,a,b,target in timing["gaps"]:
            position=marker(text,phrase,phrase in last_words)
            if not position or [a,b] not in data["gaps"]:
                raise ValueError(f"Missing marked rest at {phrase} in {cue.key}")
            idx=data["gaps"].index([a,b])
            if idx in claimed:
                raise ValueError(f"Repeated mark on one gap in {cue.key}")
            claimed.add(idx)
            protected.add(position[1])
            rests.append(dict(after=phrase,start=a,end=b,ms=target,
                              requested=explicit.get(position[1]),reviewed=True))
    # Match the accents of two spoken triplets. Equally long silence would
    # not place the vowels on the beat, as consonants vary in duration.
    # Shifts are confined to real quiet spans on the auditioned waveform.
    pulse=direction.get("pulse")
    if pulse:
        attacks=pulse["attacks"]
        if checksum!=pulse["sha256"] or attacks[-1]>data["duration"]:
            raise ValueError(f"Renew the beat sheet for {cue.key}")
        for i,(phrase,a,b) in enumerate(pulse["gaps"]):
            position=marker(text,phrase,phrase in last_words)
            if not position or [a,b] not in data["gaps"]:
                raise ValueError(f"No safe pause at {phrase} in {cue.key}")
            wanted=pulse["period"]-(attacks[i+1]-attacks[i])+(b-a)
            if not 65<=wanted<=950:
                raise ValueError(f"Record a closer tempo for {cue.key}")
            claimed.add(data["gaps"].index([a,b]))
            protected.add(position[1])
            rests.append(dict(after=phrase,start=a,end=b,ms=wanted,
                              requested=explicit.get(position[1]),period=pulse["period"]))
    for end in [*explicit, *(n for n in boundaries if n not in explicit)]:
        if end in protected:
            continue
        mark=spans[end-1][1]
        idx=choose_gap(mark,data["gaps"],claimed,end in explicit,spans[end][1])
        if idx is None:
            if end in explicit:
                missing.append(text[max(0,end-4):end])
            continue
        a,b=data["gaps"][idx]
        old=b-a
        if end in explicit:
            target=explicit[end]
        else:
            symbol=boundaries[end]
            part=end/len(text)
            weight=(shape[0] if part<.4 else shape[1] if part>.6 else (shape[0]+shape[1])*.5)
            target=old*(1+weight)
            if "…" in symbol and PROCESS.search(motive):
                target=max(target,min(old+95,350))
            elif "、" in symbol and pace=="快":
                target=min(target,185)
            elif "！" in symbol and bright:
                target-=min(55,old*.22)
            elif "？" in symbol and quiet:
                target+=min(45,old*.12)
        # Don't turn the silence around an existing breath into an
        # unnaturally long hesitation, even when the note asks for more.
        delta=int(np.clip(round(target-old),-min(old-65,340),450 if end in explicit else 145))
        if abs(delta)>=24:
            rests.append(dict(after=text[max(0,end-6):end],start=a,end=b,ms=old+delta,
                              requested=explicit.get(end)))
    if rests:
        window=SR//200
        rms=np.mean(audio[:len(audio)//window*window].reshape(-1,window)**2,axis=1)
        ref=max(1e-10,np.percentile(rms,98))
        for gap in sorted(rests,key=lambda t:t["start"],reverse=True):
            audio=blend(audio,gap,ref)
    # Fixed gain offsets are deliberately small compared with the word
    # envelopes and timing corrections. They are applied AFTER levelling.
    trim=direction.get("trim",-(.85 if quiet else 0) - (.35 if tail=="轻收" else 0))
    repaired={"rumble":direction["rumble"]["ranges"]} if direction.get("rumble") else {}
    return audio,dict(**repaired,emphasis=emphasis,soften=soften,pauses=rests,unmatched=missing,trim=trim,
                      beforeMs=data["duration"],afterMs=round(1000*len(audio)/SR),
                      sourcePitch=data["pitch"])


def trim_gain(measure, gain):
    return gain + max(-3.5, min(0, measure.get("trim",0)))
