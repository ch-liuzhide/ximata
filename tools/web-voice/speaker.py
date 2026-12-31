"""Offline voice consistency and codec-token budget screening on dry takes.

All reference waveforms are synthetic. A low cosine score suggests listening
to the line next to the approved takes. Never change a role on this basis.
"""
from __future__ import annotations

import argparse
from collections import Counter
import math
import time

import numpy as np
import soundfile as sf

from render import Studio, ROLES, CAST, RAW, dump, read, sha
from record import SELECTION, rows, existing, settings

CACHE = RAW / "speakers"


def unit(x):
    return x / np.linalg.norm(x, axis=-1, keepdims=True)


def embeddings(studio, paths):
    unseen = []
    out = {}
    for path in dict.fromkeys(paths):
        file = CACHE / f"{sha(path)}.npy"
        if file.exists():
            out[path] = np.load(file, allow_pickle=False)
        else:
            unseen.append((sf.info(path).frames, path, file))
    unseen.sort()
    while unseen:
        first = unseen[0][0]
        n = sum(length <= first * 1.06 for length, _, _ in unseen[:12])
        batch = unseen[:n]
        unseen = unseen[n:]
        raw = []
        for length, path, _ in batch:
            samples, rate = sf.read(path, dtype="float32")
            if rate != 24000 or samples.ndim != 1:
                raise ValueError(path)
            raw.append(np.pad(samples, (0, batch[-1][0] - length)))
        x = studio.mx.array(np.stack(raw))
        vectors = unit(np.array(studio.model.extract_speaker_embedding(x), dtype="float32"))
        for (_, path, file), vector in zip(batch, vectors, strict=True):
            out[path] = vector
            file.parent.mkdir(parents=True, exist_ok=True)
            np.save(file, vector, allow_pickle=False)
    return out


def windows(studio, tasks, results, roles, reference, common):
    # Also listen for a timbre change inside a long sentence. Compare
    # overlapping 3.2 s passages instead of relying only on a take's average.
    sr = 24000
    width = round(3.2 * sr)
    cachedir = RAW / "passages"
    cachedir.mkdir(parents=True, exist_ok=True)
    pending = []

    def rate(cue, matrix):
        item = results[cue.key]
        if not matrix.size:
            item["windows"] = []
            return
        scores = unit(matrix - common) @ reference.T
        i = roles.index(cue.role)
        own = scores[:, i].copy()
        scores[:, i] = -np.inf
        top = scores.argmax(axis=1)
        offsets = np.linspace(0, item["seconds"] - width/sr, len(matrix))
        item["windows"] = [
            dict(start=round(float(offsets[k]), 2), score=round(float(p), 4),
                 other=roles[top[k]], margin=round(float(p-scores[k, top[k]]), 4))
            for k, p in enumerate(own)
        ]

    def flush():
        x = studio.mx.array(np.stack([part for _, _, parts in pending for part in parts]))
        vectors = unit(np.array(studio.model.extract_speaker_embedding(x), dtype="float32"))
        off = 0
        for cue, file, pieces in pending:
            matrix = vectors[off:off+len(pieces)]
            np.save(file, matrix, allow_pickle=False)
            rate(cue, matrix)
            off += len(pieces)
        pending.clear()
        studio.mx.clear_cache()

    for cue, source in tasks.items():
        record = results[cue.key]
        if record["seconds"] < 4.6:
            record["windows"] = []
            continue
        path = cachedir / (record["sha256"] + ".npy")
        if path.exists():
            rate(cue, np.load(path, allow_pickle=False))
            continue
        data, rate_hz = sf.read(source, dtype="float32")
        if rate_hz != sr:
            raise ValueError(source)
        starts = np.linspace(0, len(data)-width, math.ceil(len(data)/width), dtype=int)
        pending.append((cue, path, [data[i:i+width] for i in starts]))
        if sum(len(v[2]) for v in pending) >= 12:
            flush()
    if pending:
        flush()


def assess(args):
    started = time.monotonic()
    picks = read(SELECTION)
    tasks = {}
    for cue in rows(args.keys):
        seed = args.seed if args.seed is not None else settings(cue, picks)["seed"]
        if seed is not None and (path := existing(cue, seed)):
            tasks[cue] = path
    studio = Studio()
    refs = {role: [CAST / entry["path"] for entry in [data["reference"], *data["takes"]]]
            for role, data in ROLES.items()}
    vecs = embeddings(studio, [p for row in refs.values() for p in row] + list(tasks.values()))
    roles = list(refs)
    centroids = np.stack([np.mean([vecs[p] for p in refs[role]], axis=0) for role in roles])
    common = centroids.mean(axis=0)
    reference = unit(centroids - common)
    results = {}
    for cue, path in tasks.items():
        similarities = reference @ unit(vecs[path] - common)
        index = roles.index(cue.role)
        actual = float(similarities[index])
        similarities[index] = -np.inf
        other = int(similarities.argmax())
        delta = actual - float(similarities[other])
        duration = sf.info(path).duration
        margin = None
        if not cue.original:
            data = read(path.with_suffix(".json"))
            tokens = round(duration * 12.5)
            if len(data["batch"]) > 1:
                cap = max(75, len(studio.model.tokenizer.encode(cue.words)) * 6)
            else:
                cap = max(60, min(720, 6 * len(cue.words) + 40))
            margin = cap - tokens
        results[cue.key] = dict(role=cue.role, score=round(actual, 4), other=roles[other],
                                margin=round(delta, 4), seconds=round(duration, 2),
                                tokensLeft=margin, sha256=sha(path))
    suspects = [k for k, v in results.items() if v["margin"] < 0 or v["score"] < .4]
    short = [k for k, v in results.items() if v["tokensLeft"] is not None and v["tokensLeft"] <= 2]
    if args.windows:
        windows(studio, tasks, results, roles, reference, common)
        alerts = [(v["margin"], key, v) for key, item in results.items() for v in item["windows"]
                  if v["score"] < .2 or v["margin"] < -.13]
        count = sum(len(item["windows"]) for item in results.values())
        print(f"{count} passages, {len(alerts)} for review")
        for _, key, v in sorted(alerts, key=lambda row: row[0])[:args.top]:
            print(key, results[key]["role"], v)
    print(f"{len(results)} assessed, {len(suspects)} low matches, {len(short)} near token limit, "
          f"{round(time.monotonic() - started, 1)}s")
    print("Near limit", short[:args.top], "Low match", Counter(results[k]["role"] for k in suspects))
    for key, val in sorted(results.items(), key=lambda kv: kv[1]["margin"])[:args.top]:
        print(key, val["role"], val["score"], "runner-up", val["other"], val["margin"], val["seconds"])
    suffix = f"-{args.seed}" if args.seed is not None else ""
    subset = "-subset" if args.keys else ""
    dump(RAW / f"identity{subset}{suffix}.json", results)


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--seed", type=int)
    cli.add_argument("--windows", action="store_true", help="Also compare 3.2 s sections of longer takes")
    cli.add_argument("--top", type=int, default=12)
    cli.add_argument("keys", nargs="*")
    assess(cli.parse_args())
