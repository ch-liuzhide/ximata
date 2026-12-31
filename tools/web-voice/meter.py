"""Mono BS.1770 / R128 integrated loudness and oversampled peak checks."""
from __future__ import annotations

import math

import numpy as np
from scipy.signal import resample_poly, sosfilt


K48 = np.array([
    [1.53512485958697, -2.69169618940638, 1.19839281085285, 1, -1.69065929318241, .73248077421585],
    [1, -2, 1, 1, -1.99004745483398, .99007225036621],
])


def db(x):
    return 20 * math.log10(max(x, 1e-12))


def amplitude(db):
    return 10 ** (db / 20)


def loudness(x, rate):
    """400ms K-weighted windows on 100ms hops, absolute then relative gate.

    Extremely short responses use one zero-padded block for level setting.
    """
    if rate != 48000:
        g = math.gcd(48000, rate)
        x = resample_poly(x, 48000 // g, rate // g)
    hop = 4800
    if x.size < hop * 4:
        x = np.pad(x, (0, hop * 4 - x.size))
    y = sosfilt(K48, x[:x.size//hop*hop])
    windows = np.square(y.reshape(-1, hop)).mean(axis=1)
    powers = np.convolve(windows, [.25] * 4, "valid")
    audible = powers[powers > 10 ** ((-70 + .691) / 10)]
    if not audible.size:
        raise ValueError("No voiced blocks")
    above = audible[audible > .1 * audible.mean()]
    return -.691 + 10 * math.log10(above.mean())


def peak(x):
    return db(np.abs(resample_poly(x, 4, 1)).max())


def bounds(x, rate):
    """Audible onset, trailing pause and longest internal rest in seconds."""
    hop = rate // 100
    y = x[:x.size//hop*hop].reshape(-1, hop)
    power = np.square(y).mean(axis=1)
    active = np.flatnonzero(power > max(power.max() * 1e-4, 1e-8))
    if len(active) < 2:
        raise ValueError("Silent output")
    return active[0] / 100, (len(power) - active[-1] - 1) / 100, (np.diff(active).max() - 1) / 100
