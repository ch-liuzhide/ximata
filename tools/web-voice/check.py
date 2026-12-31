"""Validate the Web voice delivery independently of the rendering machine.

The default mode is standard-library only. --studio also checks the original
local recording, selection and offline transcription used for each MP3.
"""
from __future__ import annotations

import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path

from render import SCRIPTS, ROLES, OUT, RAW, INDEX, check_cast, read, sha
from lines import FOLLOW, GESTURES, REACTIONS, SPECIAL, SPOKEN, check_quotes, collect, quoted, quoted_stem, unique
import gestures
from record import SELECTION, existing, settings
from director import SIGNED, active, notes

HERE = Path(__file__).resolve().parent
STAMP = HERE / "approved.json"
QUOTES = {
    "vo_probe": {"chatgpt": "测试。"},
    "vo_welcome": dict.fromkeys(["chatgpt", "claude", "gemini", "grok", "deepseek", "qwen", "doubao"], "迎回家！"),
    "vo_answer": {"qwen": "嗯。", "doubao": "到——！"},
}


def require(ok, message):
    if not ok:
        raise ValueError(message)


def digest(obj):
    text = json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def studio(takes, hashes, partial, narration, score):
    selected = read(SELECTION)
    all_parts = {part.key for group in narration.values() for part in group}
    source_keys = {cue.key for cue in takes.values()} | all_parts
    require(not set(selected).difference(source_keys), "Unused voice selections")
    if not partial:
        levels = read(RAW / "levels.json")
        speakers = read(RAW / "identity.json")
        require(set(hashes) == set(levels), "Audio measurements need refreshing")
        require(source_keys == set(speakers), "Voice consistency pass needs refreshing")
    for stem, actual in hashes.items():
        report = read(RAW / "exports" / f"{stem}.json")
        require(actual == report["mp3"], f"{stem} MP3 differs from its export")
        if not partial:
            level = levels[stem]
            require(level["sha256"] == actual and abs(level["seconds"]-report["seconds"]) < .005,
                    f"Stale measurement: {stem}")
            require(level["peak"] < -1.2 and not set(level["issues"]).intersection({"breath", "intro"}),
                    f"Review technical quality: {stem}")
        if report.get("key") in GESTURES:
            require(report.get("gesture")==gestures.receipt(report["key"]),f"Gesture changed: {stem}")
        if stem in REACTIONS.values():
            require(REACTIONS[report["key"]]==stem,f"Check breath actor: {stem}")
            continue
        if stem in narration:
            group = narration[stem]
            key = report["key"]
            require(quoted_stem(key) == stem and report["direction"] == SPOKEN[key], stem)
            parts = [active(cue, score) for cue in group]
            require(report.get("score") == (parts if any(parts) else None),
                    f"Quoted dialogue no longer matches its direction: {key}")
            if not partial and "lead" in SPOKEN[key]:
                require(abs(level["start"] - SPOKEN[key]["lead"]) <= .035, f"Check sync: {key}")
            require(len(group) == len(report["cast"]) == len(report["sources"]), f"Part count: {key}")
            for cue, part, source in zip(group, report["cast"], report["sources"], strict=True):
                pick = settings(cue, selected)
                path = existing(cue, pick["seed"])
                require(path and read(path.with_suffix(".json"))["temperature"] == pick["temperature"],
                        f"Wrong take of {cue.key}")
                checksum = sha(path)
                expected = dict(key=cue.key, sourceId=cue.source_id, actor=cue.role, words=cue.words,
                                sha256=checksum, **pick)
                require(source == expected and all(part[k] == v for k, v in expected.items()), cue.key)
                if not partial:
                    trace = read(RAW / "asr" / f"{checksum}.json")
                    require(trace["sha256"] == checksum and trace["wanted"] == cue.words
                            and trace["role"] == cue.role, f"Missing quote transcription: {cue.key}")
                    actor = speakers[cue.key]
                    require(actor["role"] == cue.role and actor["sha256"] == checksum,
                            f"Stale speaker check: {cue.key}")
                    require(actor["seconds"] < 4.6 or actor.get("windows"), f"Local voice check: {cue.key}")
                    require(actor["tokensLeft"] > 2, f"Check for cut sentence: {cue.key}")
            if len(group) > 1 and SPOKEN[key]["delivery"] != "together":
                offsets = [x["offset"] for x in report["cast"]]
                require(all(b > a for a, b in zip(offsets, offsets[1:])), f"Quote sequence: {key}")
            continue
        if stem in QUOTES:
            expected = QUOTES[stem]
            require({r["actor"]: r["words"] for r in report["cast"]} == expected, stem)
            for part in report["cast"]:
                source = RAW / "chorus" / f"{part.get('prefix', '')}{part['actor']}-{part['seed']}.wav"
                require(sha(source) == part["sha256"], source)
            continue
        if stem in {FOLLOW,"vo_wait_replay","vo_love_replay"}:
            original = {FOLLOW:"vo_c01_n040a","vo_wait_replay":"vo_c03_n028",
                        "vo_love_replay":"vo_c06_n483"}[stem]
            require(report["base"] == hashes[original], "Playback uses a superseded mix")
            if stem == FOLLOW:
                echo = report["echo"]
                file = RAW / "chorus" / "aud-echo-deepseek-10901.wav"
                require(sha(file) == echo["sha256"] and echo["actor"] == "deepseek" and
                        echo["spoken"] == "吗" and echo["fromMs"] == 1030 and echo["atMs"] == 2188,
                        "Check the last syllable of Lin's replay")
            else:
                require(len(report["windows"]) == (3 if stem=="vo_wait_replay" else 1),
                        "Wrong number of plays")
            continue
        if stem=="vo_743_full":
            require(report["lead"] == 1.18 and report["splice"] == 7.425 and
                    report["originals"] == {k:hashes[k] for k in ("vo_743_table","vo_743_home")},
                    "Check the repeated recording of file 743")
            continue
        if stem in {"vo_rewind", "vo_743_table", "vo_743_home"}:
            if stem != "vo_743_home":
                require(report["lead"] == 1.18, "Changed seven-tone timing")
            if stem == "vo_rewind":
                require(report["cut"] == 1.484, "Changed rewind timing")
            for key, source in report["originals"].items():
                original = read(RAW / "exports" / f"{key}.json")
                require(original.get("sha256", original.get("master")) == source, f"Outdated replay of {key}")
            continue
        cue = takes[stem]
        require(report.get("direction") == active(cue, score),
                f"Performance has not been updated: {cue.key}")
        pick = settings(cue, selected)
        seed = pick["seed"]
        require(report["sourceId"] == cue.source_id and report["seed"] == seed,
                f"Current script or chosen recording differs: {cue.key}")
        path = existing(cue, seed)
        require(path and sha(path) == report["sha256"], f"Stale recording: {stem}")
        if not cue.original:
            data = read(path.with_suffix(".json"))
            require(data["role"] == cue.role and data["words"] == cue.words and
                    data["seed"] == seed and data["temperature"] == pick["temperature"],
                    f"Unexpected cast or dialogue: {stem}")
        trace = read(RAW / "asr" / f"{actual}.json")
        require(trace["sha256"] == actual and trace["wanted"] == cue.words and trace["role"] == cue.role,
                f"Missing current transcription for {stem}")
        if not partial:
            actor = speakers[cue.key]
            require(actor["role"] == cue.role and actor["sha256"] == report["sha256"],
                    f"Stale speaker check: {stem}")
            require(actor["seconds"] < 4.6 or actor.get("windows"), f"Missing local voice check: {stem}")
            require(actor["tokensLeft"] is None or actor["tokensLeft"] > 2, f"Check for cut sentence: {stem}")


def check(options):
    check_cast()
    manifest = read(SCRIPTS / "manifest.json")
    cues, skipped = collect()
    table = unique(cues)
    takes = {v.stem: v for v in table.values()}
    require(len(takes) == len({v.source_id for v in table.values()}), "File name collision")
    rows = {k: v.stem for k, v in table.items()}
    rows["c01_n040_replay"]=FOLLOW
    rows.update(SPECIAL)
    scenes = quoted()
    narration = {quoted_stem(k): parts for k, parts in scenes.items()}
    require(len(narration) == len(scenes) - 2, "Only the two known attachments are reused")
    require(not set(SPOKEN).intersection(rows), "Quote overrides a character or an original recording")
    rows.update({k: quoted_stem(k) for k in scenes})
    available = read(INDEX)
    extra = set(available).difference(rows)
    missing = sorted(set(rows).difference(available))
    require(not extra, f"Silent / removed lines in index: {sorted(extra)}")
    require(options.partial or not missing, f"Missing {len(missing)} recordings: {missing[:12]}")
    require(all(stem == rows[key] for key, stem in available.items()), "Voice key or actor mismatch")
    require(available.get("c01_n040a") == "vo_c01_n040a" and
            available.get("c01_n040_replay") == FOLLOW, "Check Lin's original and its one-syllable overdub")
    require(available.get("c01_n177a") == available.get("c01_n179_video"), "Lin's applause changed")
    require(available.get("c10_s04_06") == available.get("c10_s05_06"), "Old voice preset drift")
    require(all(not v.original for k, v in table.items() if k in {"c01_n024b1", "c01_n040a"}),
            "Obsolete audition text")
    check_quotes()
    require(all(c.role == "claude" for k, c in cues.items() if k.startswith("c10_")),
            "Only Claude and the original 743 playback are audible after exclusivity")
    actual = {p.stem: p for p in OUT.glob("*.mp3") if not p.name.startswith(".")}
    difference = set(actual).symmetric_difference(available.values())
    require(not difference, f"Unreferenced or missing assets: {sorted(difference)}")
    hashes = {k: sha(p) for k, p in actual.items()}
    require(len(hashes) == len(set(hashes.values())), "Unexpected byte-identical voice exports")
    score = notes(strict=not options.partial)
    if options.studio:
        studio(takes, hashes, options.partial, narration, score)
    fingerprint = {
        "lines": digest([[k, v.role, v.caption, v.words, v.source_id] for k, v in sorted(cues.items())]),
        "silent": digest(skipped),
        # Keep the already reviewed files and index independently verifiable.
        "index": digest({k: v for k, v in available.items() if k not in SPOKEN}),
        "media": digest({k: v for k, v in hashes.items() if k not in narration}),
        "quotes": digest({"speech":SPOKEN,"reactions":GESTURES}),
        "quotedIndex": digest({k: v for k, v in available.items() if k in SPOKEN}),
        "quotedMedia": digest({k: v for k, v in hashes.items() if k in narration}),
        "direction": digest(score),
        "takes": digest(read(SELECTION)),
        "signed": digest(SIGNED),
    }
    if not options.partial and not options.fingerprint:
        require(fingerprint == read(STAMP), "Dialogue or audio changed since review")
    spoken = [k for k in available if k in table]
    print(manifest["version"], f"{len(spoken)}/{len(cues)} dialogue events, "
          f"{len(available)-len(spoken)} narrative shots with voice, {len(actual)} MP3s, "
          f"{sum(p.stat().st_size for p in actual.values()) / 1024**2:.2f} MiB")
    print("Spoken by chapter", sorted(Counter(k.split("_")[0] for k in spoken).items()))
    print("Spoken by role", Counter(ROLES[table[k].role]["name"] for k in spoken))
    print("Tagged replies", sum("#" in k for k in spoken), "silent cast beats", Counter(skipped.values()))
    print("Voiced narrative shots by chapter", sorted(Counter(k.split("_")[0] for k in available if k not in table).items()))
    print(len(REACTIONS),"independent reactions,",len(GESTURES)-len(REACTIONS),
          "reactions within a quoted shot,",len(SPECIAL)-len(REACTIONS),"calls and replays")
    print("Additional calls, unisons and dialogue", len(scenes), "shots,", len(narration), "files,",
          sum(map(len, narration.values())), "independent parts")
    if options.fingerprint:
        print(json.dumps(fingerprint, indent=2))


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--studio", action="store_true")
    cli.add_argument("--partial", action="store_true", help="Allow a batch still in production")
    cli.add_argument("--fingerprint", action="store_true", help="Print proposed hashes for an updated release")
    check(cli.parse_args())
