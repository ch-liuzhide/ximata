"""Offline Qwen3-TTS dry takes from the game's approved synthetic voices."""
from __future__ import annotations

import hashlib
import json
import os
from pathlib import Path
import re
import time

ROOT = Path(__file__).resolve().parents[2]
CAST = ROOT / "docs/design/voice-cast"
OUT = ROOT / "assets/audio/voice"
RAW = ROOT / ".raw_assets/web-voice"
INDEX = ROOT / "scripts/performance/voice.json"
SCRIPTS = ROOT / "scripts"


def read(path):
    return json.loads(path.read_text("utf-8"))


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def atom_text(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    if path.exists() and path.read_text("utf-8") == text:
        return
    temp = path.with_name(f".{path.name}.{os.getpid()}.tmp")
    temp.write_text(text, encoding="utf-8")
    temp.replace(path)


def dump(path, data):
    atom_text(path, json.dumps(data, ensure_ascii=False, indent=2) + "\n")


CONFIG = read(CAST / "voices.json")
ENGINE = CONFIG["engine"]
ROLES = {role["id"]: role for role in CONFIG["roles"]}

# Audition a quieter, more intimate reading or a more spirited one using
# only an intact phrase of that same actor's approved reference. These are
# source boundaries in milliseconds, inside silence measured on the master.
# The original full reference remains the default, including all old takes.
PHRASES = {
    "grok": ((6230,10480,"喂……再陪格姐打一局呗。就一局。"),
             (0,6000,"哈？你再说一遍！哈哈，你这手速也太菜了吧！"),
             (6230,9140,"喂……再陪格姐打一局呗。"),
             (2430,10480,"哈哈，你这手速也太菜了吧！喂……再陪格姐打一局呗。就一局。"),
             (3600,10480,"你这手速也太菜了吧！喂……再陪格姐打一局呗。就一局。")),
    "gemini": ((6820,9600,"……欸？怎么，连我也拍进去啦？"),
               (0,6560,"呐，看这里，看这里！完美！这可是本天才的杰作喵！"),
               (4350,9600,"这可是本天才的杰作喵！……欸？怎么，连我也拍进去啦？"),
               (2660,9600,"完美！这可是本天才的杰作喵！……欸？怎么，连我也拍进去啦？")),
    "claude": ((0,6120,"等一下。我刚才说的，是第二行。……你看这里。"),
               (6720,10560,"诶？你、你别盯着我看啊。看题。")),
    "deepseek": ((4380,9200,"诶？这、这块锅巴……真的是给我的呀？"),
                 (0,4270,"主、主人！等一下嘛，我都算好啦！")),
    "doubao": ((3510,8700,"嘘！小点儿声。姐是说，万一他听见了……"),
               (0,3030,"哎哟，宝子！你怎么……")),
    "chatgpt": ((7700,12240,"那……你愿意陪我，把它写完吗？"),
                (0,4830,"乖，坐近一点儿。姐姐给你讲个故事。")),
    "qwen": ((7700,10640,"是我呀，今天想尝一点儿甜的。"),
             (0,2840,"先生，茶要凉了。")),
}


def phrase(role, seed):
    group = seed // 100
    if role == "grok":
        # Additional pickup auditions start on the same quiet reference.
        group = {2962:2611,2963:2613}.get(group, group)
    if role not in PHRASES or not 0<=group - 2611<len(PHRASES[role]):
        return None
    a,b,words = PHRASES[role][group - 2611]
    ref = ROLES[role]["reference"]
    if words not in ref["transcript"]:
        raise ValueError(f"Verify reference transcription for {role}")
    return dict(fromMs=a, toMs=b, text=words, reference=ref["sha256"])


def check_cast():
    for role in ROLES.values():
        for item in [role["reference"], *role["takes"]]:
            path = CAST / item["path"]
            if path.stat().st_size != item["bytes"] or sha(path) != item["sha256"]:
                raise ValueError(f"Cast recording mismatch: {path}")


class Studio:
    def __init__(self):
        os.environ["HF_HUB_OFFLINE"] = "1"
        os.environ["TRANSFORMERS_OFFLINE"] = "1"
        import mlx.core as mx
        import numpy as np
        import soundfile as sf
        from mlx_audio.tts.utils import load_model
        from importlib.metadata import version
        check_cast()
        for package, key in (("mlx-audio", "mlxAudio"), ("mlx", "mlx")):
            if version(package) != ENGINE[key]:
                raise ValueError(f"{package} must be {ENGINE[key]}")
        home = Path(os.environ.get("HF_HOME", str(Path.home() / ".cache/huggingface")))
        hub = Path(os.environ.get("HF_HUB_CACHE", str(home / "hub")))
        base = hub / ("models--" + ENGINE["generation"].replace("/", "--"))
        snapshot = base / "snapshots" / ENGINE["generationRevision"]
        if not (snapshot / "model.safetensors").is_file():
            raise FileNotFoundError(snapshot)
        self.mx, self.np, self.sf = mx, np, sf
        self.model = load_model(str(snapshot))
        self.rate = self.model.sample_rate
        if self.rate != 24000:
            raise ValueError(self.rate)
        self.count = 0

    def generate(self, role, words, *, seed=552, temperature=.84):
        if role not in ROLES or not words or re.search(r"[{}（）]", words):
            raise ValueError((role, words))
        mx, np = self.mx, self.np
        mx.random.seed(seed)
        ref = ROLES[role]["reference"]
        waveform, transcript = str(CAST / ref["path"]), ref["transcript"]
        section = phrase(role,seed)
        if section:
            data, sr = self.sf.read(waveform, dtype="float32")
            if sr != self.rate or data.ndim != 1:
                raise ValueError("Unexpected reference")
            waveform = mx.array(data[section["fromMs"]*24:section["toMs"]*24])
            transcript = section["text"]
        chunks = self.model.generate(
            text=words, lang_code=ROLES[role]["lang"], ref_audio=waveform,
            ref_text=transcript, temperature=temperature,
            max_tokens=max(60, min(720, 6 * len(words) + 40)),
            top_k=ENGINE["top_k"], top_p=ENGINE["top_p"],
        )
        audio = np.concatenate([np.array(chunk.audio).reshape(-1) for chunk in chunks])
        if audio.size < self.rate * .12 or not np.isfinite(audio).all():
            raise ValueError("Invalid generated samples")
        peak = float(np.max(np.abs(audio)))
        if peak < 1e-4:
            raise ValueError("Silent recording")
        self.count += 1
        if self.count % 12 == 0:
            mx.clear_cache()
        return audio / max(1, peak / .96)

    def take(self, role, words, path, **settings):
        start = time.monotonic()
        audio = self.generate(role, words, **settings)
        return self.save(path, audio, start)

    def batch(self, role, words, *, seed=552, temperature=.84):
        if role not in ROLES or any(not t or re.search(r"[{}（）]", t) for t in words):
            raise ValueError((role, words))
        if len(words) == 1 or phrase(role, seed):
            for index, text in enumerate(words):
                yield index, self.generate(role, text, seed=seed, temperature=temperature)
            return
        self.mx.random.seed(seed)
        ref = ROLES[role]["reference"]
        for result in self.model.batch_generate(
            texts=words, lang_code=ROLES[role]["lang"], ref_audio=str(CAST / ref["path"]),
            ref_text=ref["transcript"], temperature=temperature,
            max_tokens=max(60, min(720, 6 * max(map(len, words)) + 40)),
            top_k=ENGINE["top_k"], top_p=ENGINE["top_p"],
        ):
            yield result.sequence_idx, self.np.array(result.audio).reshape(-1)
        self.mx.clear_cache()

    def save(self, path, audio, start):
        if audio.size < self.rate * .12 or not self.np.isfinite(audio).all():
            raise ValueError("Invalid generated samples")
        peak = float(self.np.max(self.np.abs(audio)))
        if peak < 1e-4:
            raise ValueError("Silent recording")
        audio = audio / max(1, peak / .96)
        path.parent.mkdir(parents=True, exist_ok=True)
        temp = path.with_name(f".{path.stem}.{os.getpid()}.wav")
        self.sf.write(str(temp), audio, self.rate, subtype="PCM_16")
        temp.replace(path)
        return dict(seconds=round(audio.size / self.rate, 3),
                    elapsed=round(time.monotonic()-start, 3), sha256=sha(path))


