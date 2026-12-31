"""The fixed device test and overlapping replies on the first evening."""
import argparse
import numpy as np
import soundfile as sf

from publish import REC, RATE, amplitude, db, encode, level, prepare
from render import OUT, RAW, SCRIPTS, Studio, dump, read, sha

DIR = RAW / "chorus"
# Seed, first audible syllable in ms on the original, entrance and relative
# gain. The shorter reads enter slightly later so that 家 lands together.
ENSEMBLE = {
    "chatgpt": (882, 80, 34, 0.0), "doubao": (882, 150, 83, 0.3),
    "claude": (1123, 30, 89, -2.0), "grok": (882, 220, 46, -1.0),
    "qwen": (743, 370, 43, -1.5), "deepseek": (1704, 430, 0, -2.0),
    "gemini": (882, 40, 66, -1.7)
}


def take(studio, render, actor, words, seed, prefix=""):
    path = DIR / f"{prefix}{actor}-{seed}.wav"
    if not path.exists() and render:
        studio = studio or Studio()
        details = studio.take(actor, words, path, seed=seed, temperature=.86)
        dump(path.with_suffix(".json"), dict(actor=actor, words=words, seed=seed, temperature=.86, **details))
    data = read(path.with_suffix(".json"))
    if (data["sha256"] != sha(path) or data["words"] != words or
            data["actor"] != actor or data["seed"] != seed):
        raise ValueError(path)
    x, sr = sf.read(path)
    if sr != RATE:
        raise ValueError(path)
    return studio, x, data


def chorus(render):
    text = next(n for n in read(SCRIPTS / "ch01_act1_awakening.json")["nodes"] if n["id"] == "c01_n011a")["text"]
    words = text.split("「", 1)[1].split("」", 1)[0]
    if words != "迎回家！":
        raise ValueError("Review changed ensemble line")
    studio = None
    tracks = []
    parts = []
    for actor, (seed, attack, lag, gain) in ENSEMBLE.items():
        studio, x, data = take(studio, render, actor, words, seed)
        x, _ = level(prepare(x[round((attack-30)/1000 * RATE):], preserve=True))
        print(actor, round(len(x) / RATE, 2), lag, gain, flush=True)
        tracks.append(np.pad(x * amplitude(gain), (round((lag+75) / 1000 * RATE), 0)))
        parts.append(dict(**data, offset=lag, gain=gain))
    mix = np.zeros(max(map(len, tracks)), dtype=np.float64)
    for x in tracks:
        mix[:len(x)] += x
    mix, gain = level(mix)
    master = DIR / "welcome.wav"
    sf.write(master, mix, RATE, subtype="FLOAT")
    output = OUT / "vo_welcome.mp3"
    encode(mix, RATE, output)
    dump(REC / "vo_welcome.json", dict(key="c01_n011a", cast=parts, gain=gain, mp3=sha(output),
                                       master=sha(master),
                                       seconds=len(mix)/RATE, dbPeak=db(np.max(np.abs(mix)))))
    studio = probe(studio, render)
    answer(studio, render)


def probe(studio, render):
    # Before awakening the device plays a fixed, neutral test word in
    # 白璃's preset voice. No character dialogue or internal thoughts here.
    studio, dry, part = take(studio, render, "chatgpt", "测试。", 552, "probe-")
    sound, gain = level(np.pad(prepare(dry), (round(.055 * RATE), 0)))
    sound *= amplitude(-.8)
    output = OUT / "vo_probe.mp3"
    encode(sound, RATE, output)
    dump(REC / "vo_probe.json", dict(key="c01_p_mic", cast=[dict(**part, prefix="probe-")],
                                      gain=gain-.8, mp3=sha(output), seconds=len(sound)/RATE,
                                      dbPeak=db(np.max(np.abs(sound)))))
    return studio


def answer(studio, render):
    # Two new one-syllable replies, independent of the dinner choices.
    studio, a, first = take(studio, render, "qwen", "嗯。", 1123, "answer-")
    _, b, second = take(studio, render, "doubao", "到——！", 743, "call-")
    a, _ = level(prepare(a))
    b, _ = level(prepare(b))
    offset = round(.29 * RATE)
    mix = np.zeros(max(len(a), offset + len(b)))
    mix[:len(a)] += a * amplitude(-1.6)
    mix[offset:offset + len(b)] += b
    mix, gain = level(mix)
    mix *= amplitude(-1.6)
    parts = [dict(**first, prefix="answer-", offset=0, gain=-1.6),
             dict(**second, prefix="call-", offset=290, gain=0)]
    output = OUT / "vo_answer.mp3"
    encode(mix, RATE, output)
    dump(REC / "vo_answer.json", dict(key="c01_n034", cast=parts, gain=gain-1.6,
                                      mp3=sha(output), seconds=len(mix)/RATE,
                                      dbPeak=db(np.max(np.abs(mix)))))


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--render", action="store_true")
    opts = p.parse_args()
    chorus(opts.render)
