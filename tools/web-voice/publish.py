"""Level voice clips and publish the active, verified mapping atomically."""
from __future__ import annotations

import argparse
import hashlib
import io
import os
import re
import subprocess
from concurrent.futures import ThreadPoolExecutor

import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt

from render import CAST, ROLES, OUT, INDEX, RAW, check_cast, dump, read, sha
from lines import FOLLOW, GESTURES, REACTIONS, SPECIAL, SPOKEN, check_quotes, collect, quoted, quoted_stem, unique
import gestures
from meter import bounds
from meter import amplitude, db, loudness, peak
from record import SELECTION, existing, settings
from director import active, notes, SIGNED
from perform import adjust, trim_gain

MASTERING = "24k-hp48-bs1770-v2"
REC = RAW / "exports"
RATE = 24000
TARGET = -20
TRUE_PEAK = -2.3


def first_message(audio, rate, cue):
    # c01_n031a/c: a four-second recording whose first half-second contains
    # a small inhale. Isolate just the unvoiced breath from her own reference.
    if (cue.role != "deepseek" or cue.words != "能在您那儿试吗？我有点怕。" or
            rate != RATE or len(audio) > round(3.455 * rate)):
        raise ValueError("Review the four-second recording against the current dialogue")
    ref = ROLES[cue.role]["reference"]
    track, sr = sf.read(CAST / ref["path"])
    if sr != RATE or track.ndim != 1:
        raise ValueError("Unexpected reference format")
    breath = track[round(6.90*sr):round(7.145*sr)].copy()
    breath[:720] *= np.linspace(0, 1, 720)
    breath[-1200:] *= np.linspace(1, 0, 1200)
    raw = np.pad(audio, (round(.50 * rate), 0))
    raw[2160:2160+len(breath)] += breath * amplitude(5)
    return np.pad(raw, (0, 4 * rate - len(raw) - int(.045 * rate)))


def dropped_frames(audio, rate, cue):
    # The actual game beat is a computer stutter. The base take repeats
    # 最 seven times. Replay one complete isolated syllable for the eighth.
    if cue.role != "doubao" or cue.words.count("最") != 8 or len(audio) != round(5.12 * rate):
        raise ValueError("Review the eight repeats in the frame-drop gag")
    start, end = round(4.202 * rate), round(4.451 * rate)
    if any(abs(audio[i]) > .002 for i in (start, end)):
        raise ValueError("Check the silent edit points before repeating 最")
    return np.concatenate([audio[:end], audio[start:end], audio[end:]])


def prepare(audio, rate=RATE, preserve=False):
    if rate != RATE or audio.ndim != 1 or not np.all(np.isfinite(audio)) or len(audio) < rate / 10:
        raise ValueError("Expected at least 0.1s of 24kHz mono PCM")
    voice = sosfilt(butter(2, 48, btype="highpass", output="sos", fs=rate), audio)
    n = rate // 200
    rms = np.square(voice[:len(voice)//n*n].reshape(-1, n)).mean(axis=1) ** .5
    indices = np.flatnonzero(rms > max(rms.max() * .0035, 1e-5))
    if not indices.size or rms.max() < .002:
        raise ValueError("No audible voice")
    first = max(0, (indices[0] - 13) * n)
    last = min(len(voice), (indices[-1] + 39) * n)
    if preserve:
        first, last = 0, len(audio)
    voice = voice[first:last]
    voice[:96] *= np.linspace(0, 1, 96)
    voice[-240:] *= np.linspace(1, 0, 240)
    return np.pad(voice, (0, int(.045 * rate)))


def level(voice, rate=RATE):
    # Transparent, constant per-take gain. Don't ride the gain within a line.
    gain = min(TARGET - loudness(voice, rate), TRUE_PEAK - peak(voice))
    return voice * amplitude(gain), gain


def encode(voice, rate, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    temp = path.with_name(f".{path.stem}.{os.getpid()}.mp3")
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "f32le", "-ar", str(rate),
                    "-ac", "1", "-i", "pipe:0", "-map_metadata", "-1", "-ar", "44100", "-ac", "1",
                    "-codec:a", "libmp3lame", "-b:a", "96k", "-write_xing", "1", str(temp)],
                   input=voice.astype("<f4").tobytes(), check=True)
    info = sf.info(temp)
    if info.samplerate != 44100 or info.channels != 1 or abs(info.duration - len(voice) / rate) > .04:
        raise ValueError(f"MP3 validation failed {path}: {info!r}")
    temp.replace(path)


def stifle_laugh(x):
    """Take the air escaping on 噗 and her own breath after a laugh."""
    ref, sr = sf.read(CAST / ROLES["grok"]["reference"]["path"])
    if sr != RATE:
        raise ValueError("Check the giggling reference")
    duration, boost, breath_gain = 383, 11, -7
    p = x[24*185:24*duration].copy()
    t = np.arange(len(p))/24+185
    db = np.interp(t, [185, 243, 306, 328, 356, duration],
                   [-35, boost, boost, -1, -2, -16])
    p *= 10**(db/20) * np.minimum(1, (duration-t)/28)
    breath = ref[24*3180:24*3525].copy()
    breath[:24*40] *= np.linspace(0, 1, 24*40)
    breath[-24*45:] *= np.linspace(1, 0, 24*45)
    return np.concatenate((np.zeros(1780), p, breath*10**(breath_gain/20), x[24*782:]))


SUSTAINS = {
    # Different releases for a single call from the sea wall. 千问
    # finishes in one breath on her original, shorter take.
    "quote_c02_bay6_1": ("8dcc4c133d01a1e0995fd0eb3c0d749b71740a9b118d5edd3b36e95b09556011",263,447,356,56),
    "quote_c02_bay6_2": ("e81e523f63469edf413ac171f22de13286c28cecaf98c4ddde7a6810fcd9fca5",340,440,408,73),
    "quote_c02_bay6_3": ("7216335d85834acf40900cfb7b7d1ad1aaa87342ea60aeecabfef6c16fbf34e2",560,806,573,75),
    "quote_c02_bay6_4": ("97a3d0f4eac2055c2a13cbfc0bd0bf7ce36d366a6c79578bc3728fb077e7c489",491,628,527,71),
    "quote_c02_bay6_5": ("3181da75ae096f8e7a1ee175b12f7a261b37a772a1dca893337b637febe89388",360,465,335,45),
    "quote_c02_bay6_7": ("bf25d3d960663df1b749409614f22f0d38222de5d1f68d63bddf972070f99a96",387,524,372,75),
    # 窦暖 imitates the same hinge twice. Only the first has a 呀.
    "c02_n197": ("9b0707fd5719b31f75719e251efc37c2f9d4095dac637d15939f0b597a760735",5067,5178,463,64),
    "c02_n214_creak": ("f00e0f466a0f7fa6d4bf8b7f65e02de99b696d69682e0447062078ad8b851763",246,381,630,82),
    "quote_c07_d15d_cal_03_1": ("62b22d076929f4e4e622a128edc7c42eb4e6c7bf78947423dc285fb26d729ee8",268,590,414,50),
    "c09_n043": ("ae852c3fdcc0fa8f6743a120f004ac2e44df10fa17ccbe053fe71ecc21beda87",4343,4418,128,21),
    "c09_n653_voice": ("954083c925280928183af7657fd7fb68f8977ddb905e961b22320867a9748e3e",4995,5075,150,22),
    "c09_n660#c09_pf2_b": ("48490e80327a2f4e57ff574f6403ce8fa8987323b25a6edcaf9c52b28ff6c6c5",1391,1479,210,13),
    "quote_c09_n763_1": ("2016e83d8a72ec861e48d24e1d12850acf5f9f3325866fb07889f46ff5a5bf3d",260,390,321,25),
    "c09_n768": ("d2dc0a4a467e213b1e113b655d3edbf89436953d033ba634f15a64851a31d560",531,641,204,22),
    "quote_c09_n800_1": ("c5788c6a6b203847111161f8965f975d76bf1931b3d1291a7e139f30fd6212d1",434,564,130,19),
    "c09_n976_voice": ("4c1888369a948b2cd87ca5acaab6bf9238fb9cbbd4f318e8ee0278fdfa05e519",2534,2644,145,16),
}


def sustain_cry(x, begin, end, add, count):
    """Rearticulate short, pitch-matched periods in a specifically marked vowel.

    Work strictly between the attack and the natural release of this one
    approved take. Keep the recorded pitch, formants, breaths and consonants.
    """
    first, last, extra = 24 * begin, 24 * end, 24 * add
    marks = np.linspace(first, last, count, dtype=int)
    width = 100
    weight = np.sin(np.linspace(0, np.pi/2, width))**2
    pieces = []
    prev = added = 0
    for index, mark in enumerate(marks):
        wanted = round(extra * (index+1) / len(marks)) - added
        left, right = max(width, wanted-40), wanted+40
        if right <= left:
            raise ValueError("Review the length of the shouted vowel")
        a = x[mark:mark+width]
        possible = np.lib.stride_tricks.sliding_window_view(
            x[mark-right:mark-left+width], width)
        energy = np.sqrt(np.sum(possible**2, axis=1) * np.sum(a*a))
        similarity = (possible @ a) / (energy+1e-12)
        n = int(np.argmax(similarity))
        if similarity[n] < .85:
            raise ValueError("No similar cycle in the voiced part of the call")
        step = right - n
        pieces.extend((x[prev:mark], a+(possible[n]-a)*weight))
        prev = mark - step + width
        added += step
    pieces.append(x[prev:])
    return np.concatenate(pieces)


def held_vowel(cue,checksum,raw,edits):
    if cue.key in SUSTAINS:
        original,begin,end,duration,cycles=SUSTAINS[cue.key]
        if original!=checksum:
            raise ValueError(f"Recheck sustained vowel in {cue.key}")
        # A unison has no per-actor pause map. Preserve the dry duration
        # and record the actual vowel edit even without other directions.
        if not edits and cue.key.startswith("quote_c02_bay6_"):
            edits.update(beforeMs=round(len(raw)/24), pauses=[], emphasis=[],
                         soften=[], unmatched=[])
        raw=sustain_cry(raw,begin,end,duration,cycles)
        edits.update(vowel=[begin,end],afterMs=round(len(raw)/24))
    return raw


# These short 「噗」 reactions were coming out as an emphatic, fully
# pronounced pū. Leave the real bilabial release on the dry take and
# let it break into the same actor's chuckle, inside the following rest.
# The word clock, other reactions and surrounding dialogue stay in place.
CHUCKLES = {
    "c09_n432": (
        "cfe44f24a8c200858ba3fc03f7e7499c775e069dcc824fd96b0c541818018381",
        "deepseek","giggle2",10901,378,491,1170,240,695,-8,2,
        "271c27a81c3c0cdf90eb47b8a866e6d1f24717f3a128f47e0d98c20a945cbaae"),
    "c09_n189_seat": (
        "fb8783dd677aa3360a07f1d89e3ab7bd421c859c7391f757d28f75d941cff149",
        "doubao","small",10903,69,155,623,113,470,-2,6,
        "ce1eb50fc71f7770353b7bb898a69fd37db93902d9656cdcd48fa164f70884f5"),
    "c06_n474": (
        "e2889e697b94db4d923558c076bc9b09ec09d05a77fa66b7465275484c5e16c6",
        "deepseek","giggle2",10901,1290,1405,2110,245,675,-9,1,
        "271c27a81c3c0cdf90eb47b8a866e6d1f24717f3a128f47e0d98c20a945cbaae"),
    "c05_f046": (
        "6fcbcee0ad3342f22845082e0d2185fa513fc5de341f3d47a8b62377e6e10795",
        "gemini", "muffled", 10901, 491, 585, 1025, 308, 742, -8, 1,
        "2b520c4f4b6358a2fa9d5648ceeb9f8f5c7e09847a2c03e05fe052ad54827dbf"),
    "c07_l28c_b1": (
        "fbd276f5163ad3f6521f3274aea57e71113fccd0fae27f9a595a1409ac3a847c",
        "grok", "snort", 10903, 398, 550, 1055, 20, 415, -7, 10,
        "b6a4c1028fb8f5935443c147f508dcc1e122fe1a5dc17171b3d215217a681021"),
    "c07_f27a_x_03": (
        "0d5899156d4bc7d887a7f80e2a95ac21ff65ca1d78dc2db0585a0b2000f2c81c",
        "chatgpt", "giggle", 10903, 111, 291, 735, 30, 460, -9, 1,
        "3d2e0fddf9619a4f8ea2796666f934c458b8bb86cb75d76dec2028b754302e1f"),
    "c08_n015": (
        "91cc657ba44cc7c5996fc083e0bdd0affb8fb98d15251d16add980a4fa8eb6c0",
        "gemini", "muffled", 10902, 3385, 3470, 3970, 60, 520, -6, -1,
        "fc67c65270b8bf5a4d596f62a0e17e5762b007eec11c9ea16c15a760a0e06a0b"),
    "c05_n204": (
        "53befa19510b6169aca33f089bede610c721d33de8c6e66cafbc78150b10e47e",
        "grok", "soft", 10902, 304, 489, 951, 120, 550, -12.5, 4.,
        "6dcd220b2823f077866838c14f617b50063b0debc0f35c2e2f16fc3d606112dd"),
    "c04_n014": (
        "97a9c28c6fbd1d39a3da88364f795eb0b7233b204ed6be2bec12cf80e72db5d8",
        "gemini", "muffled", 10902, 3505, 3580, 3990, 95, 512, -7.0, 0.0,
        "fc67c65270b8bf5a4d596f62a0e17e5762b007eec11c9ea16c15a760a0e06a0b"),
    "c07_l24a_a2": (
        "18d8229aa5acb784aecfdef250d12cd6d54e108abb18135b6cf725720f084439",
        "grok", "soft", 10902, 2465, 2538, 2980, 100, 556, -10.0, 11.0,
        "6dcd220b2823f077866838c14f617b50063b0debc0f35c2e2f16fc3d606112dd"),
    "c03_n511_keep": (
        "3e713672b13b4dda22f913c161c116f80eb5290328590ad7b92e35ae3dfe5420",
        "chatgpt", "giggle", 10903, 2420, 2560, 3110, 30, 460, -6.5, 0,
        "3d2e0fddf9619a4f8ea2796666f934c458b8bb86cb75d76dec2028b754302e1f"),
    "c03_n713_back": (
        "90204568b5f538f70a7b12300fb649c63785ba8947a7524bd65393a9506df33d",
        "chatgpt", "laugh", 10902, 248, 430, 1160, 85, 605, -6.5, -5,
        "9ddd5585d8ffedde004cdffc7f24ce01b0c07bf961e59468ef8ada27782b7159"),
}


def chuckle(cue, dry, checksum):
    (expected, role, tag, seed, start, release, end, a, b, db_in, burst,
     witness) = CHUCKLES[cue.key]
    if (checksum != expected or role != cue.role or cue.words.count("噗") != 1
            or end*24 > len(dry)):
        raise ValueError(f"Review the delivery of 噗 at {cue.key}")
    src, actual = gestures.source((role, tag, seed, a, b, 0, -28))
    x, sr = sf.read(src, start=a*24, stop=b*24)
    at = release - 25
    if sr != RATE or b-a+at >= end or len(x) != (b-a)*24 or actual != witness:
        raise ValueError(f"Recheck the laugh at {cue.key}")
    t = np.arange(len(x)) / 24
    x *= 10**(db_in/20) * np.clip(np.minimum(t/20, (b-a-t)/30), 0, 1)
    y = dry.copy()
    y[24*start:24*end] *= np.interp(
        np.arange(24*start,24*end)/24,
        [start, start+15, release-21, release, end-18, end],
        [1, 10**(burst/20), 10**(burst/20), 0, 0, 1])
    y[24*at:24*at+len(x)] += x
    return y, dict(attack=[start,release], chuckle=[tag,seed,a,b,at,db_in],
                   reference=actual)


# Short non-verbal cover-ups and drawn breaths. Times refer to the 24 kHz
# source, before any rests are resized. Keep all speech before and after
# the marked interjection, including the actor's own consonant onset.
INTERJECTIONS = {
    # A small, caught laugh when she feels his hand shaking too.
    "c09_n951_shake": (
        "e19d4098f652d8130f2b93fc2f239e6f9f6050dc7b8b5d9be4af5eabc2a31608",
        "doubao","small",10903,110,462,4630,4555,5065,-8,"藏呀",
        "ce1eb50fc71f7770353b7bb898a69fd37db93902d9656cdcd48fa164f70884f5"),
    # Keep the consonant release and replace just the over-pronounced
    # vowel with two short catches from the same actor.
    "c09_n906": (
        "f0596baf13f0c00f3a625baa6b496f57e28ace9df434e7a75a075850e0409222",
        "doubao","throat",10902,52,545,140,151,655,2,"咳",
        "6585a3151eacb9fd7181f61477339fa73863ac6bceb22505c5d81387fc95ce3d"),
    # The laugh fits inside the short silence after 了 and clears the
    # unvoiced onset of 说. Keep both the tease and the quoted reply intact.
    "c09_n682": (
        "6482225f4e226a0bcf730946c4708bc8cd99ded0ffbaaa20296d91456bedac75",
        "doubao","chuckle",10902,35,375,1576,1566,1930,-4,"笑死我了",
        "50ee1c4762f2e9c8aec58681fc4dad8f1ff87dfd49176d73a46abf4972684961"),
    "c09_n381": (
        "eee860f17bd552df4f2b1bbd7f216372981b02134a0144ccf08ef364d98f577e",
        "doubao","ahem",28619,100,680,2265,2170,3000,0,"咳",
        "35f6cafcda0f88830733043322cb751f4bee9573f5b729ec253480c4c6604897"),
    "c09_n106": (
        "ad8e2ee166dd02d4c3e401e4e016ee28553633384a7f14f3605ce7a77ce5cbb9",
        "deepseek","air",10903,288,637,296,0,790,1.5,"呼",
        "1541dc401af5ddbd0a018ef5815b9b0753360246f8e5608900b9463be1331254"),
    "c08_l_022": (
        "ec4c518440dbf2d3c79f499737ec632638f37aa43637869e88f9b4b6da51f305",
        "doubao","throat",10903,95,320,70,0,425,3,"唔",
        "3d91ca95d268f131727c06a3472c75cc8ea9e93d4f9c3183ae9268c86a478d65"),
    "c06_n283": (
        "d9ab081219d900542e6f0cabc0078c03dc49e4f3c03145730f28dc7a78108cd8",
        "doubao","ahem",28619,100,680,6045,5950,6800,-4,"咳",
        "35f6cafcda0f88830733043322cb751f4bee9573f5b729ec253480c4c6604897"),
    "c06_n377": (
        "48f1d801e6a833568202469dfd1591445224878cf9a40ad27f010414ecad2194",
        "doubao","ahem",28624,384,675,40,0,399,-1,"呼",
        "b2123086080f3ded63934b0e7f998da633eafdb95c2c917df93c45de5800c345"),
    "c05_f039": (
        "31ebb8096a01a3e6fd5771a665f0a111bf1d394704117905e175eda98f182203",
        "gemini","throat",10902,45,410,2660,2480,3320,-7,"咳",
        "37393a14d156f7dbb8c6ce6932173db20a89b97e527130bb7efda840b93756c5"),
    "c06_n613": (
        "feda8f875677c82c3258d1b30e018e9f67b8fcc9e2b2f8dcbc7d73da3f139ea5",
        "grok","ahem",28618,440,955,1050,1000,1650,-6,"咳",
        "d4b4a771ea595bab76c8751cd4bc4d8af871b089ffa429ebc399fe74c8808167"),
    "c08_n015": (
        "91cc657ba44cc7c5996fc083e0bdd0affb8fb98d15251d16add980a4fa8eb6c0",
        "gemini","ahem",28624,786,1190,296,15,825,-6,"咳",
        "e557aadc6f8718fdcf586ed7b5bd3dacff678902e390fe6cde77f7ee579c7548"),
    "c08_n084": (
        "c90b9e3ad926a2d7ca971eaef9b29d47bc23b694a9b85fb62cf99f21c97a6b06",
        "chatgpt","ahem",28618,794,1166,343,12,886,-8,"咳",
        "8f208da22dc4e002755da8da39f96c4cb5a2a5ff6619ba28e6e4846508700a71"),
    "c09_n642_egg": (
        "37d53f0b01db17cd7c814817f1349cc4e7e88793942c85fc86017486be2073ea",
        "chatgpt","throat",10901,105,585,3910,3680,4530,-8,"咳",
        "2bae6fddd0945a14a1b59399e6131cdc415af693f88cbf86992878c0a08ebca2"),
    "c07_te_ind_d4": (
        "ad3a76bae00095d6b33beb72564b36fc7f9aee18569cff5a54b49041a834ad6c",
        "grok","inhale",10903,405,708,439,452,934,0,"嘶",
        "cad7e20cfd0f2baf8468893b0d2fe7bc5957c1925175aa42f63dc38b4ba79ef0"),
    "c03_n022": (
        "d7197534f4383bffde8d098c7dccc371cb3cd52a4e35351ea118e18c8832a506",
        "grok","ahem",28618,425,960,2270,2140,2860,-5,"咳",
        "d4b4a771ea595bab76c8751cd4bc4d8af871b089ffa429ebc399fe74c8808167"),
    "c03_n220": (
        "629383b0d858e2a362bb010a20bf39f5f16302f89f3d6064bb12422ac11b3c19",
        "grok","ahem",28618,445,950,3615,3560,4240,-5,"咳",
        "d4b4a771ea595bab76c8751cd4bc4d8af871b089ffa429ebc399fe74c8808167"),
}


def interjection(cue, dry, checksum):
    (expected, actor, tag, seed, a, b, at, lo, hi, gain, word,
     witness) = INTERJECTIONS[cue.key]
    if (cue.role != actor or expected != checksum or cue.words.count(word) != 1
            or hi*24 > len(dry) or at+b-a >= hi):
        raise ValueError(f"Recheck the interjection at {cue.key}")
    src, actual = gestures.source((actor,tag,seed,a,b,0,-28))
    part, sr = sf.read(src, start=24*a, stop=24*b)
    if actual != witness or sr != RATE or len(part) != (b-a)*24:
        raise ValueError(f"Check the gesture source at {cue.key}")
    t = np.arange(len(part))/24
    release = 117 if tag == "air" else 28
    part *= amplitude(gain) * np.clip(np.minimum(t/18, (b-a-t)/release), 0, 1)
    x = dry.copy()
    x[lo*24:hi*24] *= np.interp(np.arange(lo*24,hi*24)/24,
                                [lo,lo+24,hi-18,hi], [1,0,0,1])
    x[at*24:at*24+len(part)] += part
    return x, dict(letter=word,reference=actual,source=[tag,seed,a,b],onset=at,db=gain)


# The initial n and the nasal release of 您 get lost before 想 on
# three otherwise good takes. Use only this actor saying the same 您.
# The soft unvoiced onset of 想 belongs to the destination take.
# Times are milliseconds on the two dry recordings, before retiming.
ADDRESS = {
    "c06_bay_pick": (
        "5b79cbcb5e5e26743b6cf3c301b3a61e705f181847cb282d2417855f18323add",
        "c06_n657",552,"6276a209411e2e818a93a3f651866e65afd8c7333af3138a16bea9c167f6cad6",
        616,2605,240,1.35),
    "c06_n701": (
        "525993594f99e91ccab230c9525bea7ebd9d412e894ee6e24c3cbc57c1d6f40a",
        "c01_n028_second",552,"588f296e5e016b6044bae8da5d1646ea6fac1eb43986e4f78544dcc659c3b547",
        630,6650,340,-.75),
    "c08_d30_05_pc": (
        "8cb8c8c9c2ff21b4bc044a96261397f302614c58580de3aea93238142ffa9d13",
        "c01_n185_after",552,"74ac37c1070b51cd0c0a1b80ddb5a7c0fb6623808eafedc4271da88c27a66634",
        587,620,265,1.4),
}


def address(cue, samples, checksum, edits):
    expected, key, seed, witness, stop, end, ms, db_in = ADDRESS[cue.key]
    actor = collect()[0][key]
    path = existing(actor, seed)
    if (checksum != expected or not path or sha(path) != witness
            or cue.role != "deepseek" or actor.role != cue.role
            or cue.words.count("您想") != 1 or not actor.words.startswith("您")):
        raise ValueError(f"Recheck the address in {cue.key}")
    offset = sum(p["ms"] - p["end"] + p["start"]
                 for p in edits.get("pauses", []) if p["end"] < end)
    at = end + offset
    x, rate = sf.read(path, start=(stop-ms)*24, stop=stop*24)
    y = samples[(at-ms)*24:at*24]
    if rate != RATE or len(x) != ms*24 or len(y) != len(x):
        raise ValueError(f"Recheck the address timing in {cue.key}")
    t = np.arange(len(x))/24
    fade = np.clip(np.minimum(t/15, (ms-t)/22), 0, 1)
    y[:] = x*fade*amplitude(db_in) + y*(1-fade)
    edits["address"] = dict(word="您",source=[key,seed,stop-ms,stop],
                            reference=witness,range=[at-ms,at],db=db_in)


def perform_line(cue, samples, checksum, direction):
    """Apply the same take-specific edits on export and in the delivery audit."""
    rate = RATE
    if cue.key in CHUCKLES:
        samples, laugh = chuckle(cue, samples, checksum)
    if cue.key in INTERJECTIONS:
        samples, reaction = interjection(cue, samples, checksum)
    if cue.key == "c04_n178":
        # The actor let the nasal end of 亮 open into an extra 啊. Keep
        # the nasal tail and the separate, startled intake after the gap.
        if (cue.role != "gemini" or not cue.words.endswith("好漂亮——啊！")
                or checksum != "242ee9d361f575c368fa6529274296949124a29b6ef6a470e2e95f9dad48d476"):
            raise ValueError("Recheck the end of the compliment")
        samples[7291*24:7336*24] *= np.cos(np.linspace(0,np.pi/2,45*24))**2
        samples[7336*24:7560*24] = 0
    if cue.key == "c07_f24a_x_04":
        # Drop the read-aloud ké. The two small unvoiced catches are
        # inside the initial interjection, before the first consonant of 少.
        if (checksum != "617c159037da827e32e0a565c494caa9014b9f429a6bb4dc7cc3cf762f861218"
                or cue.role != "grok" or not cue.words.startswith("咳，少给")):
            raise ValueError("Recheck the cover-up at the radio rehearsal")
        src, witness = gestures.source(("grok","ahem",28618,410,990,0,-28))
        catches, sr = sf.read(src, start=410*24, stop=990*24)
        if (sr != RATE or witness != "d4b4a771ea595bab76c8751cd4bc4d8af871b089ffa429ebc399fe74c8808167"):
            raise ValueError("Review the short throat clear")
        samples[:24*1330] = 0
        samples[24*665:24*1245] = .67*catches
    samples, edits = adjust(cue, samples, checksum, direction)
    if cue.key in ADDRESS:
        address(cue, samples, checksum, edits)
    if cue.key in CHUCKLES:
        edits["laugh"] = laugh
    if cue.key in INTERJECTIONS:
        edits["reaction"] = reaction
    if cue.key == "c04_n178":
        edits["extraVowel"] = dict(fade=[7291,7336],end=7560)
    if cue.key == "c07_f24a_x_04":
        edits["throat"] = dict(reference=witness, source=[410,990], onset=665)
    if cue.key == "c07_d15d_cal_02":
        if (checksum != "2ab05995c6315f0f71e0fb20289a6c47155a80accbdf0e0a3999354c178a9865"
                or not cue.words.startswith("噗。你别翻")):
            raise ValueError("Review Grok's laugh before reading the page")
        samples = stifle_laugh(samples)
        edits["laugh"] = {"attack":[185,383], "breath":[3180,3525],
                          "reference": ROLES["grok"]["reference"]["sha256"]}
        edits["afterMs"] = round(1000*len(samples)/rate)
    if cue.key == "c01_n173":
        # A single puff after the swing. Move the unvoiced release from
        # the same 呼 onto its airy attack. Keep 红 and every later word.
        if (checksum != "25400c8f727333de5b31059d3d1dbdbf97c0592e5336539764f6f0f5887d3247"
                or cue.role != "grok" or not cue.words.startswith("呼！")
                or any(p["start"] < 1410 for p in edits.get("pauses", []))):
            raise ValueError("Review the exhale after the swing")
        air = samples[1230*24:1440*24].copy()
        air *= np.sin(np.linspace(0, np.pi, len(air))) ** .8
        envelope = np.interp(np.arange(1460*24)/24,
                             [440,540,610,660,675,695,710,760,1400,1460],
                             [0,8,10,9,5,-13,-50,-75,-75,0])
        samples[:1460*24] *= 10**(envelope/20)
        samples[610*24:820*24] += air * amplitude(12)
        samples = np.concatenate((samples[:945*24], samples[1175*24:]))
        edits["exhale"] = dict(attack=[440,695], release=[1230,1440], onset=610,
                               quietCut=[945,1175])
        edits["afterMs"] = round(len(samples)*1000/rate)
    if cue.key in {"c02_n197", "c02_n214_creak"}:
        # 吱 was at 5912–6023 in the raw line, 845 ms later than in
        # the edited track. Never extend a different sound after retiming.
        shift = sum(p["ms"] - p["end"] + p["start"]
                    for p in edits.get("pauses", []) if p["end"] <= 5912)
        if cue.role != "doubao" or shift != (-845 if cue.key == "c02_n197" else 0):
            raise ValueError("Review the door impression")
        samples = held_vowel(cue, checksum, samples, edits)
    if cue.key == "c09_n043":
        # Hold the high onset of 话 before its natural fall, without
        # changing the tone, the consonants or the rest for a reply.
        shift = sum(p["ms"] - p["end"] + p["start"]
                    for p in edits.get("pauses", []) if p["end"] <= 4770)
        if cue.role != "doubao" or shift != -422 or "胡同半句话" not in cue.words:
            raise ValueError("Recheck the call from the magazine stand")
        samples = held_vowel(cue, checksum, samples, edits)
    if cue.key in {"c09_n653_voice", "c09_n976_voice"}:
        # Her joke turns on the length of a voice message. The two
        # 特别 stay distinct. Keep only the voiced part of 长 a little longer.
        onset,offset=(5100,-195) if cue.key=="c09_n653_voice" else (2534,0)
        shift = sum(p["ms"] - p["end"] + p["start"]
                    for p in edits.get("pauses", []) if p["end"] <= onset)
        if cue.role != "doubao" or shift != offset or "特别特别长的语音" not in cue.words:
            raise ValueError("Recheck the long voice note")
        samples = held_vowel(cue, checksum, samples, edits)
    if cue.key == "c09_n660#c09_pf2_b":
        # The second 好 loses confidence. Let its recorded fall continue,
        # then tuck the final particle under it. Leave the first reply alone.
        shift = sum(p["ms"] - p["end"] + p["start"]
                    for p in edits.get("pauses", []) if p["end"] <= 1390)
        if cue.role != "doubao" or shift or not cue.words.startswith("好的！……好、的。"):
            raise ValueError("Recheck the two answers to the microphone test")
        t = np.arange(len(samples)) / 24
        samples *= 10**(np.interp(t, [1465,1510,1700,1750], [0,-4,-4,0])/20)
        edits["secondParticle"] = [1465,1510,1700,1750,-4]
        samples = held_vowel(cue, checksum, samples, edits)
    if cue.key == "c09_n768":
        # Ling answers Dou's demonstration with her own, shorter call.
        # Preserve the consonant and the lift and release on 迎.
        if (cue.role != "gemini" or not cue.words.startswith("欢——迎！")
                or any(p["start"] < 641 for p in edits.get("pauses", []))):
            raise ValueError("Recheck Ling's welcome")
        samples = held_vowel(cue, checksum, samples, edits)
    if cue.key == "c01_n031b":
        samples = first_message(samples, rate, cue)
    if cue.key == "c01_n041b":
        samples = dropped_frames(samples, rate, cue)
    return samples, edits


def master(cue, source, checksum, direction):
    samples, rate = sf.read(source)
    if rate != RATE:
        raise ValueError(f"Recheck the timebase of {cue.key}")
    samples, edits = perform_line(cue, samples, checksum, direction)
    prepared = prepare(samples, rate, preserve=cue.key == "c01_n031b")
    sound, gain = level(prepared, rate)
    target = trim_gain(edits, gain)
    return sound * amplitude(target-gain), target, edits


def verify_signed(key, seed, audio):
    record = SIGNED.get(key)
    if record:
        preview = io.BytesIO()
        sf.write(preview, audio, RATE, subtype="PCM_24", format="WAV")
        if seed != record["take"]["seed"] or hashlib.sha256(preview.getvalue()).hexdigest() != record["preview"]:
            raise ValueError(f"New mix differs from the listening sign-off for {key}")


def process(item, directions):
    cue, seed, force = item
    if seed is None:
        return None
    source = existing(cue, seed)
    if not source:
        return None
    path, report = OUT / f"{cue.stem}.mp3", REC / f"{cue.stem}.json"
    details = {"source": str(source.relative_to(source.parents[1])), "sha256": sha(source),
               "version": MASTERING, "key": cue.key, "sourceId": cue.source_id, "seed": seed}
    if cue.key == "c01_n041b":
        details["stutter"] = [4.202, 4.451]
    direction = active(cue, directions)
    if direction:
        details["direction"] = direction
    # A new breath, held syllable or approved mix may use the exact same
    # dry take and line direction as the previous export.
    cuts = {name: list(table[cue.key]) for name, table in
            (("laugh", CHUCKLES), ("reaction", INTERJECTIONS), ("vowel", SUSTAINS),
             ("address", ADDRESS))
            if cue.key in table}
    if cue.key in SIGNED:
        cuts["approved"] = SIGNED[cue.key]["preview"]
    if cuts:
        details["cuts"] = cuts
    if not force and path.exists() and report.exists():
        data = read(report)
        if (data.get("direction") == direction and data.get("cuts") == details.get("cuts") and
                all(data.get(k) == v for k, v in details.items()) and data.get("mp3") == sha(path)):
            return cue.stem
    sound, gain, edits = master(cue, source, details["sha256"], direction)
    verify_signed(cue.key, seed, sound)
    encode(sound, RATE, path)
    dump(report, dict(**details, seconds=round(len(sound) / RATE, 3), gain=round(gain, 2), delivery=edits,
                      mp3=sha(path), dbPeak=round(db(np.abs(sound).max()), 2)))
    return cue.stem


def archive(stem, tracks, sources, lead=0, cut=None, force=False, intact=False, **meta):
    path, info = OUT / f"{stem}.mp3", REC / f"{stem}.json"
    data = dict(version=MASTERING, cut=cut, lead=lead, originals=sources, **meta)
    track = np.concatenate(tracks)
    if intact:
        gain = 0
    else:
        # Re-color a first-generation replay only. Assembled archival copies
        # and the one overdub preserve the exact master underneath.
        band = butter(2, (158, 5750), "bandpass", fs=RATE, output="sos")
        track = sosfilt(band, track)
        track = np.pad(track, (round(lead*RATE), round(.12*RATE)))
        track, gain = level(track)
        track *= amplitude(-1.4)
        gain -= 1.4
    if not force and path.exists() and info.exists():
        old = read(info)
        if all(old.get(k) == v for k, v in data.items()) and old["mp3"] == sha(path):
            return track
    encode(track, RATE, path)
    dump(info, dict(**data, gain=round(gain, 2), seconds=len(track)/RATE,
                    dbPeak=round(db(np.abs(track).max()), 2), mp3=sha(path)))
    return track


def local_playbacks(jobs, manifest, directions, force):
    """Only this path's actual spoken line can appear in these three recordings."""
    for key, destination, windows in (
        ("c01_n040a", "c01_n040_replay", None),
        ("c03_n028", "c03_n029", [(5440,6700), (3380,6700), (3380,6700)]),
        ("c06_n483", "c06_n484", [(8610,9430)]),
    ):
        if key not in manifest:
            continue
        stem = manifest[key]
        cue, seed, _ = jobs[stem]
        src = existing(cue,seed)
        checksum = sha(src)
        samples,_,_ = master(cue,src,checksum,active(cue,directions))
        base = read(REC / (stem+".json"))
        identity = dict(**{stem: checksum})
        if windows is None:
            # Replay Lin's exact unchanged first master. Only the last 吗
            # from her contextual pickup is allowed to be heard beside it.
            from chorus import take
            _, reply, data = take(None,False,"deepseek","睡得好吗？",10901,"aud-echo-")
            if (data["sha256"] != "efa73adfddbb08dafbfcd3a51154462eb31b014e36a1fa33d2253ab238655697"
                    or not cue.words.endswith(data["words"]) or len(samples) // 24 != 2511):
                raise ValueError("Recheck the syllable alignment in the morning replay")
            start, at, attenuation = 1030, 2188, -7
            voice = reply[start*24:].copy() * amplitude(attenuation)
            voice[:288] *= np.linspace(0,1,288)
            track = np.pad(samples, (0,max(0,at*24+len(voice)-len(samples))))
            track[at*24:at*24+len(voice)] += voice
            if not np.array_equal(track[:at*24],samples[:at*24]) or peak(track)>-1.6:
                raise ValueError("Check the base layer of Lin's replay")
            archive(FOLLOW,[track],identity,force=force,intact=True,base=base["mp3"],
                    echo=dict(**data,fromMs=start,atMs=at,gain=attenuation,spoken="吗"))
            manifest[destination] = FOLLOW
            continue
        if len(samples) // 24 != (10430 if key=="c03_n028" else 9430):
            raise ValueError(f"Re-audition the replay marks on {key}")
        tracks = []
        for start,end in windows:
            if tracks:
                tracks.append(np.zeros(round(.255*RATE)))
            clip = samples[start*24:end*24].copy()
            clip[:120] *= np.linspace(0,1,120)
            clip[-240:] *= np.linspace(1,0,240)
            tracks.append(clip)
        archive(SPECIAL[destination],tracks,identity,force=force,base=base["mp3"],windows=windows)
        manifest[destination]=SPECIAL[destination]


def replays(jobs, manifest, force):
    """Use only Day 1 audio in later playbacks. No new spoken text."""
    check_quotes()
    sources = {}
    sounds = {}
    table = None
    for key in ("c01_n010a", "c01_n010b", "c01_n010c", "c01_n011"):
        if key not in manifest:
            continue
        stem = manifest[key]
        cue, seed, _ = jobs[stem]
        path = existing(cue, seed)
        sources[stem] = sha(path)
        samples, rate = sf.read(path)
        sounds[key], _ = level(prepare(samples, rate))
        if key == "c01_n010b":
            if abs(len(samples)/rate - 2.08) > .02:
                raise ValueError("Recheck the cut on 上 after replacing the original takes")
            sounds["cut"], _ = level(prepare(samples[:round(1.484 * rate)], rate))
    if "c01_n010a" in sounds and "cut" in sounds:
        rest = np.zeros(round(.09*RATE))
        pair = {k: sources[k] for k in ("vo_c01_n010a", "vo_c01_n010b")}
        archive("vo_rewind", [sounds["c01_n010a"], rest, sounds["cut"]],
                pair, lead=1.18, cut=1.484, force=force)
        manifest["c01_n022a"] = "vo_rewind"
        if "c01_n010c" in sounds:
            trio = dict(pair, vo_c01_n010c=sources["vo_c01_n010c"])
            table = archive("vo_743_table", [sounds["c01_n010a"], rest, sounds["c01_n010b"],
                                     rest, sounds["c01_n010c"]], trio, lead=1.18, force=force)
            manifest["c10_end3_12"] = "vo_743_table"
    if "c01_n011a" in manifest and "c01_n011" in sounds:
        master = RAW / "chorus" / "welcome.wav"
        if sha(master) != read(REC / "vo_welcome.json")["master"]:
            raise ValueError("The seven voices in file 743 must be the original welcome")
        mix, sr = sf.read(master)
        if sr != RATE:
            raise ValueError(master)
        home = archive("vo_743_home", [sounds["c01_n011"], mix],
                {"vo_c01_n011": sources["vo_c01_n011"], "vo_welcome": sha(master)}, force=force)
        for k in ("c03_n693","c04_n029","c06_n479","c10_end3_13"):
            manifest[k]="vo_743_home"
        if table is not None:
            refs = {k:read(REC / (k+".json"))["mp3"] for k in ("vo_743_table","vo_743_home")}
            archive("vo_743_full",[table,home],refs,lead=1.18,force=force,intact=True,
                    splice=len(table)/RATE)
            manifest["c10_end3_14"]="vo_743_full"


def quote_track(cue, selected):
    pick = settings(cue, selected)
    path = existing(cue, pick["seed"])
    if not path:
        raise ValueError(f"Record the missing quote before publishing: {cue.key}")
    data = read(path.with_suffix(".json"))
    if data["temperature"] != pick["temperature"]:
        raise ValueError(f"Wrong take of {cue.key}")
    source = dict(key=cue.key, sourceId=cue.source_id, actor=cue.role, words=cue.words,
                  sha256=data["sha256"], **pick)
    return path, source


def assemble(key, entry, tracks, parts, score):
    """Each input is an independent close-mic performance for this exact shot."""
    cast = [dict(part) for _, part in tracks]
    style = entry.get("delivery")
    pieces = []
    cursor = 0
    for i, (path, _) in enumerate(tracks):
        raw, sr = sf.read(path)
        raw, edits = adjust(parts[i], raw, cast[i]["sha256"], score[i])
        if sr!=RATE:
            raise ValueError(f"Recheck the timebase of {key}")
        raw=held_vowel(parts[i],cast[i]["sha256"],raw,edits)
        if edits:
            cast[i]["delivery"] = edits
        audio = prepare(raw, sr)
        before, after, _ = bounds(audio, RATE)
        start = round(before * RATE)
        stop = len(audio) - round(after * RATE)
        if style == "cut":
            # Freeze on 早 and interrupt 吱 while the syllable is still audible.
            stop = start + round((stop-start) * (.56 if key == "c01_n041a" else .55))
            audio = audio[:stop]
            audio[-144:] *= np.linspace(1, 0, 144)
            audio = np.pad(audio, (0, round(.096 * RATE)))
        if style in {"video", "earpiece", "rain", "phone-page", "calling", "request-breath"} or style == "shadow" and i == 0:
            audio = sosfilt(butter(2, (141, 6240), "bandpass", fs=RATE, output="sos"), audio)
        elif style == "door":
            audio = sosfilt(butter(2, (147, 4280), "bandpass", fs=RATE, output="sos"), audio)
        gain_db = 0
        if style == "shadow" and i == 0:
            gain_db = -3.7
        if style == "hubbub":
            gain_db = (-.4,-1.1,-.55,-.8,-.6,-1.5)[i]
        if style == "toast" and i < 6:
            gain_db = (-2.5,-1.8,-2.6,-2,-2.2,-2.8)[i]
        if style == "victories":
            gain_db = (-5.2,-3.2,-1.7,-.9,0)[i]
        if style == "rethink":
            gain_db = (-1,0,-.3,-1.8,-.6,-2.8)[i]
        if style == "calling" and i == 0:
            gain_db = -2
        if style == "doorway":
            gain_db = (0, -1.0, -1.8, -2.2)[i]
        if style == "closer":
            # The last three good nights move nearer with each step.
            low_cut = (270, 210, 138, 72)[i]
            audio = sosfilt(butter(1, low_cut, "highpass", fs=RATE, output="sos"), audio)
            gain_db = (-3.4, -2.2, -1.1, 0)[i]
        audio = level(audio)[0] * amplitude(gain_db)
        if style == "sample":
            # Two playbacks of the very same pre-awakening sample, including
            # the intake of breath from the approved synthetic preset.
            ref, sr = sf.read(CAST / ROLES["claude"]["reference"]["path"])
            if sr != RATE:
                raise ValueError("Claude reference changed")
            breath = ref[round(4.00*RATE):round(4.48*RATE)].copy()
            breath[:96] *= np.linspace(0, 1, 96)
            breath[-480:] *= np.linspace(1, 0, 480)
            audio = np.concatenate((breath * amplitude(-1), audio))
            stop += len(breath)
        if style == "shadow":
            # The old recording plays softly as she reads along. End both
            # takes together on 第二天, without retuning or warping either.
            offset = max(0, cursor - stop) if i else round(.18 * RATE)
        elif style == "together":
            # Keep complete consonants and load the biggest voices a little
            # earlier. Two-person unisons stay much tighter than a crowd.
            delay = (0, .022, .044, .057, .088, .114, .132)[i]
            offset = max(0, round((.085 + delay) * RATE) - start)
        elif style == "doorway":
            # The voice on the monitor answers first. The other three respond
            # from the power strip, the breakfast table and the bookcase.
            # Overlap just the end of each word with the next reply.
            offset = max(0, round((.085, .475, .895, 1.425)[i] * RATE) - start)
        elif style == "hubbub":
            offset = max(0, round((.08, .465, .76, 1.024, 1.285, 1.54)[i] * RATE) - start)
        elif style == "toast":
            offset = max(0, round((.085, .31, .535, .755, .985, 1.21, 2.06)[i] * RATE) - start)
        elif entry.get("lead"):
            offset = max(0, round(entry["lead"] * RATE) - start)
        else:
            offset = 0 if not pieces else max(0, cursor-start)
        gap = {"seven": .036, "relay": .085, "pair": .38, "turn-page": .53,
               "phone-page": .57, "open-book": .54, "shadow": 0,
               "practice": .33, "flinch": .37, "nine": .78, "veto": .31, "calling": .62,
               "rejoinder": 1.32, "forecast": 1.15, "map": .69, "chopsticks": .56,
               "notice": .8, "tea": .89, "victories": .23, "rethink": .28}.get(style, .1)
        if style=="rethink":
            gap=(.24,.3,.42,.21,.51,.1)[i]
        if style == "closer":
            gap = (.44, .52, .68, .17)[i]
        elif key == "c04_n460":
            gap = .155
        elif key == "c11_b15_hands":
            gap = (.025, .025, .30, .1)[i]
        cursor = offset + stop + round(gap * RATE)
        pieces.append((offset, audio))
        cast[i].update(offset=round(offset / RATE, 4), seconds=round(len(audio) / RATE, 4),
                       relativeGain=gain_db)
    combined = np.zeros(max(t + len(sound) for t, sound in pieces))
    for t, sound in pieces:
        combined[t:t+len(sound)] += sound
    combined, gain = level(combined)
    # Replayed speech sits just behind the live voices. A startled shout or
    # cut-off one-syllable response should not jump out of the headphones.
    trim = {"sample": -1.1, "earpiece": -1.1, "rain": -1.1, "video": -.8,
            "phone-page": -1.1, "shadow": -.85, "practice": -.6,
            "hubbub": -1.45, "toast": -.55, "door": -1.5, "calling": -1.2, "veto": -.85,
            "rethink": -1.35, "victories": -1.4,
            "together": -.9, "doorway": -1.5, "cut": -1.25, "seven": -.9}.get(style, 0)
    trim += {"c01_n180": -1.8, "c01_n207_call": -1.5, "c01_n126": -1.1,
             "c06_n194": -1.4, "c06_n060": -.8, "c07_l29a_b1": -1.2, "c08_l_035": -.9}.get(key, 0)
    if len(cast) == 1:
        trim = trim_gain(cast[0].get("delivery", {}), trim)
    combined *= amplitude(trim)
    if key in GESTURES:
        air=gestures.render(key)
        if GESTURES[key]["placement"]=="tail":
            overlap=GESTURES[key].get("overlap",0)*24
            if overlap:
                if (key!="c07_f24b_02" or len(combined)!=1935*24 or overlap>130*24
                        or cast[0]["sha256"]!="79528a273466c029faf3fddaf290ef7589bbe5e696fda8d3748f2c0542206ef0"):
                    raise ValueError("Recheck the sign-off breath after 打开")
                length=len(combined)-overlap
                combined=np.pad(combined,(0,len(air)-overlap))
                combined[length:]+=air
            else:
                combined=np.concatenate((combined,air))
        else:
            rest = .63 if key == "c09_n594" else .045
            prefix = np.pad(air,(0,round(rest*RATE)))
            for item in cast:
                item["offset"]=round(item["offset"]+len(prefix)/RATE,4)
            combined=np.concatenate((prefix,combined))
    return combined, cast, gain + trim


def reactions(manifest,force,only=None):
    for key,stem in REACTIONS.items():
        if only is not None and key not in only:
            continue
        path=OUT/(stem+".mp3")
        info=REC/(stem+".json")
        proof=gestures.receipt(key)
        manifest[key]=stem
        if not force and path.exists() and info.exists():
            old=read(info)
            if old.get("gesture")==proof and old["mp3"]==sha(path):
                continue
        track=gestures.render(key)
        encode(track,RATE,path)
        dump(info,dict(key=key,version=MASTERING,gesture=proof,mp3=sha(path),
                       seconds=len(track)/RATE,dbPeak=db(np.abs(track).max())))


def publish_quotes(selected, directions, force=False, preview=False, only=None):
    result = {}
    folder = RAW / "quote-preview" if preview else OUT
    reports = RAW / "quote-preview" if preview else REC
    for key, parts in quoted().items():
        if only is not None and key not in only:
            continue
        entry = SPOKEN[key]
        stem = quoted_stem(key)
        if preview and not all(existing(cue, settings(cue, selected)["seed"]) for cue in parts):
            continue
        result[key] = stem
        if "replay" in entry:
            continue
        path, report = folder / f"{stem}.mp3", reports / f"{stem}.json"
        tracks = [quote_track(cue, selected) for cue in parts]
        details = dict(key=key, version=MASTERING+"-quotes-v2", direction=entry,
                       sources=[item for _, item in tracks])
        if sustain:=[list(SUSTAINS[c.key]) for c in parts if c.key in SUSTAINS]:
            details["sustain"]=sustain
        if key in GESTURES:
            details["gesture"]=gestures.receipt(key)
        score = [active(cue, directions) for cue in parts]
        if any(score):
            details["score"] = score
        if not force and path.exists() and report.exists():
            info = read(report)
            if (info.get("score") == details.get("score") and
                    all(info.get(k) == v for k, v in details.items()) and info["mp3"] == sha(path)):
                continue
        track, cast, gain = assemble(key, entry, tracks, parts, score)
        verify_signed(key, cast[0]["seed"], track)
        encode(track, RATE, path)
        dump(report, dict(**details, cast=cast, gain=round(gain, 2), mp3=sha(path),
                          seconds=len(track)/RATE, dbPeak=db(np.max(np.abs(track)))))
    return result


def obsolete_exports(manifest, pending):
    """Only retire superseded exports from our own previous, complete index."""
    if pending or any(manifest.get(key) != stem for key, stem in SPECIAL.items()):
        raise ValueError("A full, verified recording set is required to remove old exports")
    retired = []
    old = set(read(INDEX).values()) if INDEX.exists() else set()
    for name in sorted(old - set(manifest.values())):
        if not re.fullmatch(r"vo_[A-Za-z0-9_]+", name):
            raise ValueError(f"Unexpected recording name: {name}")
        path, report = OUT / f"{name}.mp3", REC / f"{name}.json"
        if not path.exists():
            continue
        if (path.is_symlink() or report.is_symlink() or not report.is_file() or
                sha(path) != read(report).get("mp3")):
            raise ValueError(f"Old recording differs from its export receipt: {name}")
        retired.append((path, report))
    return retired


def publish_keys(keys, force=False):
    """Remaster selected shots in place. The published index is read-only.

    A quote part identifies the whole mix. Shared files have one canonical
    owner. Archive cuts require a full publish to validate their time marks.
    """
    check_cast()
    check_quotes()
    before = sha(INDEX)
    manifest = read(INDEX)
    cues = unique(collect()[0])
    spoken = quoted()
    parts = {cue.key: key for key, scene in spoken.items()
             if "replay" not in SPOKEN[key] for cue in scene}
    selected = read(SELECTION)
    directions = notes()
    archived = {"c01_n010a","c01_n010b","c01_n010c","c01_n011",
                "c01_n040a","c01_n040_replay","c03_n028","c06_n483"}
    jobs, mix, air, stems = {}, set(), set(), {}
    # Resolve and verify every requested clip before committing any of them.
    for requested in keys:
        key = parts.get(requested, requested)
        if key not in manifest:
            raise ValueError(f"No published voice for {requested}")
        if key in archived or (key in SPECIAL and key not in REACTIONS):
            raise ValueError(f"{key} relies on a separate recording or replay. Use the full workflow.")
        if key in spoken:
            owner = SPOKEN[key].get("replay",key)
            stem = quoted_stem(owner)
            mix.add(owner)
        elif key in REACTIONS:
            owner,stem = key,REACTIONS[key]
            air.add(owner)
        elif key in cues:
            cue = cues[key]
            owner,stem = cue.key,cue.stem
            if owner in archived:
                raise ValueError(f"{owner} has linked archive cuts. Use the full workflow.")
            pick = settings(cue,selected)
            jobs[owner] = (cue,pick["seed"],force)
        else:
            raise ValueError(f"Not a recordable scene: {key}")
        if manifest[key]!=stem or manifest.get(owner)!=stem:
            raise ValueError(f"Index mapping changed at {key}. Use the full workflow.")
        if owner not in directions or key not in directions:
            raise ValueError(f"Review the director's line for {owner} and {key}")
        if owner in stems:
            continue
        aliases = sorted(k for k,v in manifest.items() if stem==v and k!=owner)
        if aliases:
            print(owner,"also heard at",aliases)
        stems[owner] = stem
        if owner in mix:
            scene = spoken[owner]
            tracks = [quote_track(c,selected) for c in scene]
            sound,cast,_ = assemble(owner,SPOKEN[owner],tracks,scene,
                                    [active(c,directions) for c in scene])
            verify_signed(owner,cast[0]["seed"],sound)
        elif owner in air:
            gestures.render(owner)
        else:
            source = existing(cue,pick["seed"])
            if not source or (not cue.original and
                    read(source.with_suffix(".json"))["temperature"] != pick["temperature"]):
                raise ValueError(f"Check selected source for {owner}")
            sound,_,_ = master(cue,source,sha(source),active(cue,directions))
            verify_signed(owner,pick["seed"],sound)
    for key,job in jobs.items():
        if process(job,directions)!=stems[key]:
            raise ValueError(f"Could not publish {key}")
    if mix:
        publish_quotes(selected,directions,force,only=mix)
    if air:
        reactions({},force,only=air)
    if sha(INDEX)!=before:
        raise ValueError("Voice index changed during this partial publication")
    for key,stem in stems.items():
        receipt = read(REC/(stem+".json"))
        if receipt["mp3"]!=sha(OUT/(stem+".mp3")):
            raise ValueError(f"MP3 receipt mismatch for {key}")
        print(key,stem,round(receipt["seconds"],4),receipt["mp3"][:12])
    print(f"Published {len(stems)} selected recordings. Voice index unchanged.")


def publish(force=False, supplement=False, preview=False, prune=False, keys=None):
    if keys is not None:
        if not keys or preview or supplement or prune:
            raise ValueError("Use --keys with one or more voice keys and optionally --force")
        return publish_keys(keys,force)
    if prune and (preview or supplement):
        raise ValueError("Only full publication can retire old exports")
    check_cast()
    items, skipped = collect()
    canonical = unique(items)
    selected = read(SELECTION)
    directions = notes(strict=not (preview or supplement))
    quotes = {c.key for group in quoted().values() for c in group}
    jobs = {c.stem: (c, settings(c, selected)["seed"], force) for c in canonical.values()}
    unexpected = set(selected) - {c.key for c in canonical.values()} - quotes
    if unexpected:
        raise ValueError(f"Unused voice selection keys {sorted(unexpected)}")
    if preview:
        mapping = publish_quotes(selected, directions, force, True)
        print(f"Prepared {len(set(mapping.values()))} local mixes for {len(mapping)}/{len(SPOKEN)} quoted shots")
        return
    if supplement:
        manifest = read(INDEX)
        manifest.update(publish_quotes(selected, directions, force))
        dump(INDEX, dict(sorted(manifest.items())))
        print(f"Published {len(manifest)} voice keys including {len(SPOKEN)} embedded dialogue shots")
        return
    with ThreadPoolExecutor(max_workers=3) as pool:
        complete = {stem for stem in pool.map(lambda job: process(job, directions), jobs.values()) if stem}
    manifest = {key: cue.stem for key, cue in canonical.items() if cue.stem in complete}
    pending = len(items) - len(manifest)
    for key, stem in (("c01_p_mic", "vo_probe"), ("c01_n011a", "vo_welcome"), ("c01_n034", "vo_answer")):
        group = OUT / f"{stem}.mp3"
        if group.is_file():
            if read(REC / f"{stem}.json")["mp3"] != sha(group):
                raise ValueError(f"Unverified group recording: {stem}")
            manifest[key] = stem
    replays(jobs, manifest, force)
    local_playbacks(jobs,manifest,directions,force)
    reactions(manifest,force)
    manifest.update(publish_quotes(selected, directions, force))
    retired = obsolete_exports(manifest, pending) if prune else []
    dump(INDEX, dict(sorted(manifest.items())))
    for path, report in retired:
        path.unlink()
        report.unlink()
    if retired:
        print(f"Retired {len(retired)} superseded MP3 exports and their receipts")
    print(f"Published {len(manifest)} beats / {len(set(manifest.values()))} distinct recordings, "
          f"{pending} spoken beats pending, {len(skipped)} silent")
    unused = {p.stem for p in OUT.glob("*.mp3")} - set(manifest.values())
    if unused:
        print("Review unused exports", sorted(unused))


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--force", action="store_true")
    p.add_argument("--supplement", action="store_true", help="Keep all prior performances byte-for-byte")
    p.add_argument("--preview", action="store_true", help="Create only local embedded-dialogue preview mixes")
    p.add_argument("--prune", action="store_true", help="Retire verified exports superseded by the new index")
    p.add_argument("--keys", nargs="+", help="Publish only these shots (including quote parts). Keep the current index.")
    publish(**vars(p.parse_args()))
