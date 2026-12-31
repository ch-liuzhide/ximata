"""Audition alternatives of individual lines without replacing their selection."""
from __future__ import annotations
import argparse

import numpy as np
import soundfile as sf

from align import Aligner, acoustic, cache_path
from director import active, notes
from meter import loudness
from record import SELECTION, existing, rows, settings
from render import CAST, ROLES, RAW, Studio, read, sha, dump
from speaker import unit, embeddings


def compare(keys, seeds, align=False):
    selections = read(SELECTION)
    cues = rows(keys)
    paths = {}
    for cue in cues:
        for seed in [settings(cue,selections)["seed"], *seeds]:
            path = existing(cue, seed)
            if path:
                paths[(cue,seed)] = path
    refs = {role: [CAST / e["path"] for e in [data["reference"], *data["takes"]]]
            for role, data in ROLES.items()}
    studio = Studio()
    vecs = embeddings(studio,[p for ps in refs.values() for p in ps] + list(paths.values()))
    centers = np.stack([np.mean([vecs[p] for p in refs[k]],axis=0) for k in refs])
    common = centers.mean(axis=0)
    vectors = unit(centers-common)
    del studio
    model = None
    output = []
    for (cue,seed),path in paths.items():
        digest = sha(path)
        cache = cache_path(cue,digest)
        x,sr = sf.read(path)
        if not cache.exists() and align:
            model = model or Aligner()
            dump(cache,model(cue,path,digest))
        a = read(cache) if cache.exists() else acoustic(x)
        sim = vectors @ unit(vecs[path]-common)
        index = list(refs).index(cue.role)
        best = float(sim[index])
        sim[index] = -np.inf
        margin = best - float(sim.max())
        record = dict(cue=cue.key,seed=seed,sha256=digest,actor=cue.role,
                      score=round(best,3),margin=round(margin,3),
                      loudness=round(loudness(x,sr),1),duration=a["last"]-a["first"],
                      gaps=[b-c for c,b in a["gaps"] if b-c>90],pitch=a["pitch"],close=a["close"])
        output.append(record)
        print(cue.key,seed,record["score"],record["margin"],record["loudness"],
              record["duration"],int(a["pitch"][1]),a["close"],record["gaps"], flush=True)
    return output


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("keys", nargs="+")
    parser.add_argument("--seeds",type=int,nargs="+",required=True)
    parser.add_argument("--align",action="store_true")
    parser.add_argument("--name",default="auditions")
    args=parser.parse_args()
    dump(RAW/"directed"/f"{args.name}.json",compare(args.keys,args.seeds,args.align))
