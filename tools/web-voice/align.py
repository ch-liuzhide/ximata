"""Align an approved dry performance against its exact spoken words, offline.

Whisper cross-attention gives approximate word positions. Only an actual quiet
interval in the source PCM may be shortened or extended, never a token edge.
Durations and offsets written to the local session log are in milliseconds.
"""
from __future__ import annotations

import argparse
import hashlib
import os
from pathlib import Path
import re
import time

import numpy as np
import soundfile as sf
from scipy.signal import resample_poly
from scipy.ndimage import maximum_filter1d

from record import SELECTION, settings, existing, rows
from render import RAW, ROLES, read, sha, dump

CACHE = RAW / "align"
REV = "3"
SR = 24000


def plain(text):
    return re.sub(r"[^A-Za-z0-9\u3400-\u9fff]", "", text).lower()


def script(text, english):
    if english:
        return re.sub(r"\s+", " ", text).strip()
    return plain(text)


def cache_path(cue, checksum):
    code = hashlib.sha256((REV + cue.words + checksum).encode()).hexdigest()
    return CACHE / f"{code}.json"


def runs(values):
    changes = np.diff(np.pad(np.asarray(values, dtype=np.int8), (1, 1)))
    return list(zip(np.flatnonzero(changes > 0), np.flatnonzero(changes < 0)))


def acoustic(x):
    """Locate intact gaps, fricatives, quiet exhalations and voiced pitch.

    Use level relative to this utterance as source levels vary substantially.
    Fundamental frequency is measured only. It is never imposed on playback.
    """
    frame = SR // 200
    power = (x[:len(x)//frame*frame].reshape(-1, frame)**2).mean(axis=1)
    envelope = 10*np.log10(np.maximum(power, 1e-12))
    envelope -= np.percentile(envelope, 98)
    active = np.flatnonzero(envelope > -36)
    if len(active) < 3:
        raise ValueError("No audible speech")
    left, right = int(active[0]), int(active[-1])
    silent = maximum_filter1d(envelope, 3) < -40
    gaps = [[int(a*5), int(b*5)] for a,b in runs(silent)
            if a > left and b < right and b-a >= 6]
    # 45-ms tapered short-time autocorrelation, excluding very weak or
    # unvoiced frames and the implausible harmonic candidates.
    frames = np.lib.stride_tricks.sliding_window_view(x, 1080)[::240]
    frames = frames - frames.mean(axis=1, keepdims=True)
    energy = np.mean(frames**2, axis=1)
    win = np.hanning(1080)
    spectrum = np.abs(np.fft.rfft(frames*win, 2048))**2
    acf = np.fft.irfft(spectrum, 2048)[:, :308]
    acf /= np.maximum(acf[:, :1], 1e-12)
    lag = np.arange(308)
    # A tiny bias towards the first strong peak avoids octave-down noise.
    acf *= 1 + .10 * (lag/307)**2
    local = (acf[:, 1:-1] > acf[:, :-2]) & (acf[:, 1:-1] >= acf[:, 2:])
    peaks = acf[:, 1:-1] * local
    peaks[:, :47] = 0
    best = np.max(peaks, axis=1)
    chosen = np.argmax(peaks >= best[:, None] * .90, axis=1) + 1
    levels = 10*np.log10(np.maximum(energy, 1e-12)/max(energy.max(),1e-12))
    good = (best > .56) & (levels > -32) & (chosen > 47)
    pitch = np.where(good, SR / chosen, 0.)
    f = pitch[good]
    summary = np.percentile(f, [15,50,85]).round(1).tolist() if f.size else [0., 0., 0.]
    def register(selector):
        valid = pitch[good & selector]
        return round(float(np.median(valid)), 1) if len(valid) > 2 else None
    timing = np.arange(len(frames)) * 10 + 22
    end = right*5
    return dict(first=left*5, last=(right+1)*5, gaps=gaps, pitch=summary,
                voiced=round(float(good.mean()),3),
                onset=register(timing < left*5+290),
                close=register(timing > end-240),
                beforeClose=register((timing <= end-240)&(timing > end-500)))


class Aligner:
    def __init__(self):
        os.environ["HF_HUB_OFFLINE"] = os.environ["TRANSFORMERS_OFFLINE"] = "1"
        import mlx.core as mx
        from mlx_audio.stt import load
        from mlx_audio.stt.models.whisper import timing
        from mlx_audio.stt.models.whisper.audio import log_mel_spectrogram, pad_or_trim
        self.model = load(os.environ.get("WEB_ASR_MODEL", str(
            Path.home() / ".cache/modelscope/models/openai-mirror--whisper-small/snapshots/master"
        )))
        self.mx, self.align, self.spectrogram, self.pad = mx, timing.find_alignment, log_mel_spectrogram, pad_or_trim
        self.tokens = {lang:self.model.get_tokenizer(language=lang) for lang in ("zh","en")}

    def __call__(self, cue, source, checksum):
        x, rate = sf.read(source)
        if x.ndim != 1 or rate != SR:
            raise ValueError(f"Unexpected source format {source}")
        measured = acoustic(x)
        en = ROLES[cue.role]["lang"] == "english"
        tokenizer = self.tokens["en" if en else "zh"]
        expected = script(cue.words, en)
        a = resample_poly(x, 2, 3).astype("float32")
        mel = self.spectrogram(self.pad(self.mx.array(a)))
        align = self.align(self.model, tokenizer, tokenizer.encode(expected), mel, round(len(a)/160))
        words = [[w.word, int(round(w.start*1000)), int(round(w.end*1000))] for w in align]
        if plain("".join(w[0] for w in words)) != plain(expected):
            raise ValueError(f"Token mismatch in {cue.key}: {words}")
        return dict(words=cue.words, sha256=checksum, duration=round(1000*len(x)/SR),
                    alignment=words, **measured)

    def clear(self):
        self.mx.clear_cache()


def scan(cues, seed=None, show=False):
    selected = read(SELECTION)
    started = time.monotonic()
    done = 0
    pending = []
    for cue in cues:
        path = existing(cue, settings(cue, selected)["seed"] if seed is None else seed)
        if not path:
            raise FileNotFoundError(cue.key)
        checksum = sha(path)
        memo = cache_path(cue, checksum)
        if not memo.exists():
            pending.append((cue,path,checksum,memo))
        elif show:
            print(cue.key,read(memo))
    print(len(cues)-len(pending), "aligned already,", len(pending), "to align", flush=True)
    if not pending:
        return
    model = Aligner()
    for cue,path,checksum,memo in pending:
        result = model(cue,path,checksum)
        dump(memo, result)
        done += 1
        if show:
            print(cue.key, result, flush=True)
        if done % 100 == 0 or done == len(pending):
            model.clear()
            print(f"{done}/{len(pending)} {cue.key} {time.monotonic()-started:.1f}s", flush=True)


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--show", action="store_true")
    p.add_argument("--seed", type=int)
    p.add_argument("keys", nargs="*")
    opts = p.parse_args()
    scan(rows(opts.keys),opts.seed,opts.show)
