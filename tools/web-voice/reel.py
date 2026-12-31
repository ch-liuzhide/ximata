"""One-minute, dialogue-only listening reel from the final Web recordings."""
from __future__ import annotations

import numpy as np
import soundfile as sf

from publish import encode
from render import INDEX, OUT, RAW, read, sha, dump

RATE = 44100

# Gaps are editorial separators between excerpts. No changes within a line.
# These are independent samples across several choices, not one route.
EXCERPTS = (
    ("c01_n010a", 0), ("c01_n010b", 80), ("c01_n010c", 0),
    ("c01_n011", 300), ("c01_n011a", 70),
    ("c01_n014_tip", 590), ("c01_n014_if", 330), ("c01_n014_image", 630),
    ("c01_n014_again", 390), ("c01_n015b", 650),
    ("c01_n018a", 470), ("c01_n018a3", 100),
    ("c01_n018c5", 520), ("c01_n019c_taste", 390),
    ("c01_n033a", 590), ("c01_n034", 40),
    ("c07_d15d_game", 490), ("c05_te_b009", 440),
    ("c08_l_035", 560), ("c08_l_036", 80), ("c04_n464_poem", 570),
)


def render():
    index = read(INDEX)
    levels = read(RAW / "levels.json")
    clips, sheet = [], []
    position = 0
    for key, gap in EXCERPTS:
        stem = index[key]
        path = OUT / (stem + ".mp3")
        samples, rate = sf.read(path)
        checksum = sha(path)
        if rate != RATE or samples.ndim != 1 or levels[stem]["sha256"] != checksum:
            raise ValueError(f"Check Web release for {key}")
        space = round(RATE * gap / 1000)
        clips.extend((np.zeros(space), samples))
        position += space
        sheet.append(dict(key=key, stem=stem, sha256=checksum,
                          at=round(position / RATE, 3), seconds=round(len(samples)/RATE, 3)))
        position += len(samples)
    path = RAW / "directed" / "voices-seven.mp3"
    encode(np.concatenate(clips), RATE, path)
    result, rate = sf.read(path)
    if rate != RATE or abs(len(result)-position) > 8 or np.abs(result).max() >= 1:
        raise ValueError("Check listening reel timing and peak")
    dump(path.with_suffix(".json"), dict(seconds=len(result)/rate, sha256=sha(path), excerpts=sheet))
    print(path, len(sheet), "excerpts,", round(len(result)/rate, 3), "seconds")


if __name__ == "__main__":
    render()
