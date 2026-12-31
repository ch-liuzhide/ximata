"""Audition and render only the scripted nonverbal parts of each shot.

Each gesture belongs to an approved synthetic actor. Retain source hashes,
trim in the original 24 kHz timebase, and level in relation to a spoken
line. Never use narration or a different scene as a voice reference.
"""
from __future__ import annotations

from lines import GESTURES
from render import CAST, RAW, ROLES, read, sha


# These are prompts to audition a laugh or breath. Only the hand-marked
# windows are ever heard, and only on the same actor's part.
PROMPTS = {
    "deepseek": {"echo":"睡得好吗？","clear":"咳咳。","giggle2":"呵呵……","short":"哈……","sigh":"唉……","air":"嗬……"},
    "doubao": {"sigh":"呼……","hot":"呼……呼……呼！嘶……","breathe":"嘶……","chuckle":"嘿嘿……","small":"哼哼……","throat":"嗯哼！",
               "ahem":"哼，咳咳！"},
    "qwen": {"giggle":"呵呵……","air":"呼……唉……"},
    "grok": {"small":"嘿嘿……","laugh2":"哈……哈哈。","snort":"哼哼……","inhale":"哈……唉……","soft":"呵呵……",
             "ahem":"哼，咳咳！"},
    "chatgpt": {"throat":"嗯哼。","laugh":"哈哈……","giggle":"呵呵……","ahem":"哼，咳咳！"},
    "claude": {"throat":"嗯哼……","smile":"嘿嘿……","sniff":"唔……"},
    "gemini": {"throat":"嗯哼！","muffled":"哼哼……","ahem":"哼，咳咳！"},
}


def source(part):
    actor, tag, seed, begin, end, onset, lufs = part
    if tag == "ref":
        ref = ROLES[actor]["reference"]
        path = CAST/ref["path"]
    else:
        path = RAW/"chorus"/f"aud-{tag}-{actor}-{seed}.wav"
        ref = read(path.with_suffix(".json"))
        if (ref["actor"] != actor or ref["seed"] != seed or ref["temperature"] != .86
                or ref["words"] != PROMPTS[actor][tag]):
            raise ValueError(f"Different actor or take in {path}")
    if (sha(path) != ref["sha256"] or not 0 <= begin < end or onset < 0
            or not -36 <= lufs <= -23):
        raise ValueError(f"Review nonverbal gesture in {path}")
    return path,ref["sha256"]


def receipt(key):
    row = GESTURES[key]
    return dict(**row, sources=[source(part)[1] for part in row["parts"]])


def render(key):
    import numpy as np
    import soundfile as sf
    from meter import amplitude, loudness, peak
    from scipy.signal import butter, resample_poly, sosfilt
    row=GESTURES[key]
    mix=[]
    for part in row["parts"]:
        actor, tag, seed, start, end, offset, lufs = part
        sound,sr=sf.read(source(part)[0])
        if sr!=24000 or sound.ndim!=1 or start*24>=len(sound):
            raise ValueError(f"Wrong timebase in {key}")
        x=sound[start*24:end*24].copy()
        if len(x)<2400:
            raise ValueError(f"Too short to audition: {key}")
        band={"behind":(160,2760),"ear":(145,6280)}.get(row["placement"],(82,10000))
        x=sosfilt(butter(2, band, btype="bandpass", fs=sr, output="sos"),x)
        if key=="c06_n812":
            # Echo her quiet, unvoiced inhale in the receiver, now 375 ms in the room.
            x=resample_poly(x,15,13)
        elif tag=="hot":
            # Separate the three puffs of air before the pitched vowel.
            x*=np.sin(np.linspace(0,np.pi,len(x)))**1.8
        elif key=="c07_f24b_02":
            # Keep both pulses and let the final intake trail off into the sign-off.
            x*=10**(np.interp(np.arange(len(x))/24+start,[500,607,786,862],[0,-2,-4,-9])/20)
        x[:360]*=np.sin(np.linspace(0,np.pi/2,360))**2
        fade=row.get("release",35)*24
        if not 840<=fade<=len(x)//2:
            raise ValueError(f"Check breath release in {key}")
        x[-fade:]*=np.cos(np.linspace(0,np.pi/2,fade))**2
        x*=amplitude(min(lufs-loudness(x,sr),-4-peak(x)))
        mix.append(np.pad(x,(offset*24,24*75)))
    out=np.zeros(max(map(len,mix)))
    for x in mix:
        out[:len(x)] += x
    # Both close-mic breaths are explicitly half a second in the scene.
    if key in {"c06_n482","c06_n812"}:
        out=np.pad(out,(0,12000-len(out)))
    return out


if __name__ == "__main__":
    import argparse
    from chorus import take
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--render",action="store_true",help="Generate missing selected takes locally")
    args=parser.parse_args()
    studio=None
    requests={(actor,tag,seed) for row in GESTURES.values()
              for actor,tag,seed,*_ in row["parts"] if tag!="ref"}
    requests.add(("deepseek","echo",10901))
    requests.add(("deepseek","giggle2",10901))
    requests.update({("gemini","muffled",10902),("grok","soft",10902),("grok","ahem",28618)})
    requests.update({("gemini","ahem",28624),("chatgpt","ahem",28618)})
    requests.update({("doubao","ahem",28619),("doubao","ahem",28624)})
    requests.add(("doubao","throat",10903))
    for actor,tag,seed in sorted(requests):
        studio,_,_=take(studio,args.render,actor,PROMPTS[actor][tag],seed,f"aud-{tag}-")
    for key in GESTURES:
        receipt(key)
        render(key)
    print(f"{len(requests)} selected studio takes and {len(GESTURES)} reactions verified")
