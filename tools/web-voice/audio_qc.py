"""Measure the final decoded voice assets, including one-word reactions."""
from __future__ import annotations

import argparse
from concurrent.futures import ThreadPoolExecutor

import numpy as np
import soundfile as sf

from meter import bounds, db, loudness, peak
from render import INDEX, OUT, RAW, read, dump, sha
from lines import REACTIONS

CACHE = RAW / "meters"


def measure(path, force=False):
    checksum = sha(path)
    memo = CACHE / f"{checksum}.json"
    if memo.exists() and not force:
        return read(memo)
    info = sf.info(path)
    if info.format != "MP3" or info.samplerate != 44100 or info.channels != 1:
        raise ValueError((path, info.format, info.samplerate, info.channels))
    x, rate = sf.read(path)
    if not np.isfinite(x).all():
        raise ValueError(path)
    start, end, rest = bounds(x, rate)
    meter = dict(sha256=checksum, seconds=round(len(x)/rate, 4),
                 lufs=round(loudness(x, rate), 2), peak=round(peak(x), 2),
                 start=start, end=end, pause=rest)
    if path.stem == "vo_c01_n031b":
        meter["firstHalf"] = round(db(abs(x[:rate//2]).max()), 2)
    dump(memo, meter)
    return meter


def reason(stem, item):
    notes = []
    limits = (-33.8,-23.2) if stem in REACTIONS.values() else (-23.9,-18.9)
    if not limits[0] <= item["lufs"] <= limits[1]:
        notes.append("level")
    if item["peak"] > -1.2:
        notes.append("peak")
    if item["seconds"] < .25 or item["seconds"] > 24:
        notes.append("duration")
    intro = stem in {"vo_rewind", "vo_743_table", "vo_743_full"}
    if item["start"] > .7 and not intro:
        notes.append("onset")
    # A visible three-second signal with a soft inhale in its last third.
    # The scroll has a separate one-and-a-half-second reaction window.
    directed = {"vo_c02_n187": (2.26,2.45), "vo_c11_b17_read": (1.34,1.53)}
    lo,hi = directed.get(stem, (0,1.35))
    if not lo <= item["pause"] <= hi or item["end"] > .36:
        notes.append("silence")
    if stem == "vo_c01_n031b" and (item["seconds"] != 4 or item["firstHalf"] < -39):
        notes.append("breath")
    if intro and not 1.18 <= item["start"] <= 1.32:
        notes.append("intro")
    return notes


def audit(args):
    clips = sorted(set(read(INDEX).values()))
    with ThreadPoolExecutor(max_workers=3) as pool:
        output = pool.map(lambda name: measure(OUT / (name + ".mp3"), args.force), clips)
        reports = dict(zip(clips, output, strict=True))
    for key, entry in reports.items():
        entry["issues"] = reason(key, entry)
    dump(RAW / "levels.json", reports)
    flagged = [key for key in clips if reports[key]["issues"]]
    total = sum(m["seconds"] for m in reports.values())
    print(len(clips), "clips", f"{total:.2f}s", f"{total/3600:.3f}h", len(flagged), "for review")
    print("min, p5, median, p95, max")
    for k in ("seconds", "lufs", "peak", "start", "end", "pause"):
        x = [m[k] for m in reports.values()]
        print(k, np.round(np.percentile(x, [0, 5, 50, 95, 100]), 3))
    for key in flagged[:args.top]:
        entry = reports[key]
        print(key, ", ".join(entry["issues"]),
              *(f"{k}={entry[k]}" for k in ("seconds", "lufs", "peak", "start", "pause")))
    if any(set(reports[k]["issues"]) & {"peak", "breath", "intro"} for k in flagged):
        raise ValueError("Peak or scripted timing outside bounds")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--force", action="store_true")
    cli.add_argument("--top", type=int, default=12)
    audit(cli.parse_args())
