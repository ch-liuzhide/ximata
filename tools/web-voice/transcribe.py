"""Offline ASR and phonetic difference screening for spoken lines.

Whisper output is evidence for review, never a replacement for a caption.
"""
from __future__ import annotations

import argparse
import ctypes
import os
from collections import defaultdict, Counter
from functools import lru_cache
from pathlib import Path
import re
import time

import numpy as np
import soundfile as sf
from scipy.signal import resample_poly

from render import RAW, OUT, INDEX, ROLES, read, sha, dump
from lines import collect, unique, pronounce, quoted_parts
from record import SELECTION, existing, settings


class HanLatin:
    """Reuse Core Foundation to compare simplified, traditional and homophonic text."""
    def __init__(self):
        cf = ctypes.CDLL("/System/Library/Frameworks/CoreFoundation.framework/CoreFoundation")

        def function(name, result, *args):
            f = getattr(cf, name)
            f.restype, f.argtypes = result, args
            return f

        p, i, u = ctypes.c_void_p, ctypes.c_long, ctypes.c_uint32
        self.make = function("CFStringCreateWithCString", p, p, ctypes.c_char_p, u)
        self.mutable = function("CFStringCreateMutableCopy", p, p, i, p)
        self.transform = function("CFStringTransform", ctypes.c_bool, p, p, p, ctypes.c_bool)
        self.fetch = function("CFStringGetCString", ctypes.c_bool, p, ctypes.c_char_p, i, u)
        self.release = function("CFRelease", None, p)
        self.utf8 = 0x08000100
        self.rule = self.make(None, b"Han-Latin; NFD; [:Nonspacing Mark:] Remove; NFC; Latin-ASCII", self.utf8)

    @lru_cache(maxsize=12288)
    def syllables(self, text):
        clean = pronounce(text).casefold()
        src = self.make(None, clean.encode("utf8"), self.utf8)
        result = self.mutable(None, 0, src)
        try:
            buffer = ctypes.create_string_buffer(8192)
            if not self.transform(result, None, self.rule, False):
                raise RuntimeError("Cannot transliterate Mandarin")
            if not self.fetch(result, buffer, len(buffer), self.utf8):
                raise RuntimeError("Transcript too long")
            return re.findall("[a-z0-9]+", buffer.value.decode().casefold())
        finally:
            self.release(result)
            self.release(src)


def distance(a, b):
    row = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        previous, row = row, [i]
        for j, y in enumerate(b, 1):
            row.append(min(previous[j] + 1, row[-1] + 1, previous[j-1] + int(x != y)))
    return row[-1]


def compare(target, got, ph):
    wanted, heard = ph.syllables(target), ph.syllables(got)
    edits = distance(wanted, heard)
    end = distance(wanted[-4:], heard[-4:])
    start = distance(wanted[:4], heard[:4])
    return dict(missing=len(wanted) - len(heard), units=len(wanted), edits=edits,
                first=start, last=end, difference=round(edits / max(len(wanted), 1), 3))


def alert(item):
    n = item["units"]
    return bool(
        not item["text"] or abs(item["missing"]) >= max(3, n * .14)
        or (item["difference"] > .16 and item["edits"] >= 3)
        or (n <= 7 and item["edits"] >= 2)
        or (item["last"] > 2 and item["missing"] >= 2)
        or (item["first"] > 2 and item["missing"] >= 2)
        or item["seconds"] >= 29.8 or item["rate"] > 8.8 or (n >= 7 and item["rate"] < 1.95)
    )


def scan(options):
    os.environ["HF_HUB_OFFLINE"] = "1"
    os.environ["TRANSFORMERS_OFFLINE"] = "1"
    import mlx.core as mx
    from mlx_audio.stt import load
    from mlx_audio.stt.models.whisper.audio import log_mel_spectrogram, pad_or_trim
    from mlx_audio.stt.models.whisper.decoding import decode

    model = None
    phonetic = HanLatin()
    pending = defaultdict(list)
    details = {}
    started = time.monotonic()
    current, _ = collect()
    entries = unique(current)
    entries.update(quoted_parts())
    picks = read(SELECTION)
    selected = {entries[key].key for key in options.keys}
    voiced = read(INDEX)
    for cue in {v.key: v for v in entries.values()}.values():
        if selected and cue.key not in selected:
            continue
        if options.seed is not None:
            path = existing(cue, options.seed)
        elif cue.key.startswith("quote_"):
            # Screen each actor before overlapping them, applying a hard cut
            # or adding the replay coloration and its deliberately silent lead.
            path = existing(cue, settings(cue, picks)["seed"])
        elif cue.key in voiced:
            path = OUT / (voiced[cue.key] + ".mp3")
        else:
            continue
        if not path or not path.is_file():
            continue
        digest = sha(path)
        memo = RAW / "asr" / f"{digest}.json"
        if memo.is_file() and not options.force:
            record = read(memo)
            if record["wanted"] == cue.words:
                details[cue.key] = dict(record, key=cue.key)
                continue
        lang = "en" if ROLES[cue.role]["lang"] == "english" else "zh"
        pending[lang].append((cue, path, memo))
    count = sum(map(len, pending.values()))
    print(f"{count} new clips; {len(details)} cached", flush=True)
    done = 0
    for language, tasks in pending.items():
        if model is None:
            model = load(os.environ.get("WEB_ASR_MODEL", str(
                Path.home() / ".cache/modelscope/models/openai-mirror--whisper-small/snapshots/master"
            )))
        tasks.sort(key=lambda t: len(t[0].words))
        for i in range(0, len(tasks), options.batch):
            group = tasks[i:i+options.batch]
            samples = []
            for _, path, _ in group:
                data, sr = sf.read(path, dtype="float32")
                samples.append(resample_poly(data, 16000, sr).astype("float32"))
            mels = mx.stack([log_mel_spectrogram(pad_or_trim(mx.array(a))) for a in samples])
            limit = max(32, min(168, round(max(len(c.words) for c, _, _ in group) * 2.0 + 30)))
            results = decode(model, mels, language=language, without_timestamps=True,
                             sample_len=limit, temperature=0., repetition_penalty=1.08)
            for (cue, _, memo), audio, result in zip(group, samples, results, strict=True):
                scores = compare(cue.words, result.text, phonetic)
                item = dict(key=cue.key, role=cue.role, wanted=cue.words, text=result.text,
                            seconds=round(len(audio)/16000, 3), confidence=round(result.avg_logprob, 3),
                            rate=round(scores["units"] * 16000 / max(len(audio), 1), 2),
                            sha256=memo.stem, **scores)
                item["flag"] = alert(item)
                dump(memo, item)
                details[cue.key] = item
            done += len(group)
            if done % 96 < options.batch or done == count:
                print(f"{done}/{count} new, {round(time.monotonic()-started, 1)}s", flush=True)
            mx.clear_cache()
    flagged = [v for v in details.values() if v["flag"]]
    print("Total", len(details), "flagged", len(flagged), Counter(v["role"] for v in flagged))
    for v in sorted(flagged, key=lambda x: (-x["edits"], -x["difference"]))[:options.top]:
        print(v["key"], v["rate"], v["difference"], v["missing"], v["wanted"], "/", v["text"])
    suffix = f"-{options.seed}" if options.seed is not None else ""
    subset = "-subset" if options.keys else ""
    dump(RAW / f"review{subset}{suffix}.json", details)


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--seed", type=int, help="Check raw takes with a given seed instead of the published MP3s")
    p.add_argument("--batch", type=int, default=12)
    p.add_argument("--top", type=int, default=20)
    p.add_argument("--force", action="store_true")
    p.add_argument("keys", nargs="*")
    scan(p.parse_args())
