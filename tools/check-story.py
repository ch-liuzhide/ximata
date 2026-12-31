"""Check the manuscript or the empty project in a temporary export."""
from collections import Counter
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
from unittest import TestCase
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "studio" / "server"))
import linter_compiler as compiler
import draft
import design_loader
from shorts import cut_data
from story_rules import TOMBSTONED_TERMS, check_transitions, linear_target
from display_names import read_names, resolve_names, VISIBLE


def load(path):
    return json.loads(path.read_text(encoding="utf-8"))


def check_desktop(desktop, index, cast, scene_start):
    """A desktop still must work when jumped to directly, without the previous frame."""
    slots = desktop["slots"]
    assert len(slots) == len(cast) == 7 and {s["id"] for s in slots} == cast
    assert all(s["mark"].strip() and s["reply"].strip() for s in slots)
    assert len({s["mark"] for s in slots}) == len(slots)
    assert sorted(Counter(s["reply"] for s in slots).values()) == [2, 2, 3]
    assert (desktop["local"], desktop["provider"], desktop["late"]) == ("deepseek", "claude", "grok")
    assert desktop["account"]["productName"] == "Claude"
    assert desktop["defaultAssistant"] == "chatgpt"
    assert {desktop[k] for k in ("local", "provider", "late", "defaultAssistant")} <= cast
    assert set(desktop["invited"]) == {"grok", "deepseek"} and len(desktop["invited"]) == 2

    views = desktop["views"]
    assert views and desktop["stills"]
    for key, view in views.items():
        assert key.strip() and all(view[k].strip() for k in ("side", "title", "input")), key
        assert isinstance(view.get("onlySide", False), bool), key
    for still in desktop["stills"]:
        assert still["label"].strip() and still["id"] in index, still
        assert index[still["id"]].get("desk") in views, still
    for nid, node in index.items():
        device = node.get("omni", {}).get("device")
        place = node.get("location") or index[scene_start[nid]].get("location", "")
        if place.startswith("过场") or place.endswith("（过场）"):
            assert "desk" not in node and "omni" not in node, nid
        if "desk" not in node:
            assert device != "主屏", nid
            continue
        assert node["desk"] in views, nid
        if views[node["desk"]].get("onlySide"):
            assert "omni" not in node and "左屏" in place, nid
        else:
            assert device == "主屏" and "左屏" not in place, nid

    def view_at(beat):
        return views[index["c01_" + beat]["desk"]]

    # The local draft, the words the player reads aloud, and the on-screen
    # text must stay identical even if a scene is edited in isolation.
    draft = desktop["draft"]
    assert draft and draft in index["c01_n013_read"]["text"]
    assert draft.translate(str.maketrans("「」", "『』")) in index["c01_n013_draft"]["text"]
    assert desktop["lookup"] in draft
    assert desktop["question"] == index["c01_n002"]["text"]
    # Muting leaves the camera on. Both privacy branches later restore both inputs.
    for mode, beats in (
        ("off", ("p12", "n028_cover", "n028_side", "n028_empty", "n028_back", "n028_wait")),
        ("mic", ("n028_voice", "n028_door", "n028_lock")),
        ("camera", ("n013_mute", "n013_welcome", "n028_hand", "n028_match")),
        ("both", ("p_mic", "n002", "n013c", "n013_draft", "n013_read", "n013_mic", "n013_fingers",
                  "n014_stop", "n014_turn", "n014_self", "n028_voice_cam", "n028_hand_mic", "n028_smile")),
        ("local", ("n198_end", "n199", "n201")),
    ):
        for beat in beats:
            assert view_at(beat)["input"] == mode, beat
    for device, who, out, back in (
        ("主屏", "doubao", "n017a2", "n019a2"),
        ("主屏", "qwen", "n017b2", "n019b5"),
        ("手机", "grok", "n018c", "n020c"),
        ("主屏", "claude", "n028_side", "n028_back"),
    ):
        for beat, away in ((out, [who]), (back, [])):
            frame = index["c01_" + beat]["omni"]
            assert frame["device"] == device and frame.get("away", []) == away, beat
    assert "omni" not in index["c01_n019c"] and "desk" not in index["c01_n019c"]
    assert index["c01_n028_empty"]["omni"]["away"] == ["claude"]
    for beat in ("signal", "call", "ear", "here", "relief", "taste"):
        assert index[f"c01_n019b_{beat}"]["omni"]["away"] == ["qwen"], beat
    for beat in ("n029", "n029_reply", "n029_again"):
        assert index["c01_" + beat]["desk"] == "quiet", beat
    assert index["c01_n029_save"]["desk"] == "trim"
    assert view_at("n010")["side"] == view_at("n014_stop")["side"] == "raw"
    assert view_at("n093")["side"] == "frozen" and view_at("n094")["onlySide"]
    for beat, away in (("n094", None), ("n094_3", ["claude"]), ("n107", ["deepseek"])):
        assert view_at(beat)["side"] == "paused", beat
        if away is not None:
            assert index["c01_" + beat]["omni"]["away"] == away, beat


def check_bundle(manifest, chapters, scene_start):
    names = read_names()
    assert all(c["displayName"] == names[k]["displayName"]["web"] for k, c in manifest["characters"].items())
    nodes = [n for ch in chapters for n in ch["nodes"]]
    index = {n["id"]: n for n in nodes}
    assert len(index) == len(nodes)
    written = {f for n in nodes for action in [n, *node_options(n)]
               for f in action.get("effects", {}).get("flags", [])}
    for node in nodes:
        check_transitions(node)
        for rule in node.get("nextIf", []):
            missing = set(rule["flags"]) - written
            assert not missing, (node["id"], "未定义的标记", missing)
        assert sum(bool(node.get(key)) for key in ("next", "choices", "promptChallenge", "endingId")) == 1, node["id"]
        if options := node_options(node):
            assert any(not o.get("condition") and not o.get("disabled") for o in options), node["id"]
    assert all(n["speaker"] in manifest["characters"] for n in nodes)
    cast = set(manifest["initialStats"]["affection"])
    for node in nodes:
        if "omni" in node:
            frame = node["omni"]
            assert frame["device"] in ("主屏", "手机"), node["id"]
            away = frame.get("away", [])
            assert isinstance(away, list) and len(set(away)) == len(away) and set(away) <= cast, node["id"]
            assert isinstance(frame.get("idle", False), bool) and not (away and frame.get("idle")), node["id"]
    check_desktop(manifest["desktop"], index, cast, scene_start)
    # The margin note is written by the player alone. Walk both ways to the
    # first live conversation instead of counting parallel rows as two beats.
    note = index["c01_p04_hand"]
    assert len(note["choices"]) == 2 and note["speaker"] == "player"
    for answer in note["choices"]:
        assert not answer.get("condition") and not answer.get("disabled")
        cursor = manifest["chapters"][0]["entryNode"]
        opening = []
        while cursor != "c01_n013c":
            assert cursor not in opening, cursor
            opening.append(cursor)
            beat = index[cursor]
            assert not beat.get("nextIf") and not beat.get("promptChallenge"), cursor
            if beat is note:
                assert len(opening) == 6, opening
                cursor = answer["next"]
            else:
                assert not beat.get("choices"), cursor
                cursor = beat["next"]
        assert note["id"] in opening
        # First establish who is speaking and why he made the tool. The
        # following group conversation is about the novel, not an AI reply.
        assert opening[:6] == ["c01_n001", "c01_p_work", "c01_p02", "c01_p03", "c01_p04", note["id"]]
        intro = [index[key]["text"] for key in opening[:6]]
        assert "程序员" in intro[0] and "1704" in intro[0]
        assert "OmniAI" in intro[2] and "七个" in intro[2]
        assert not any("书友群" in line for line in intro[:3])
        assert "书友群" in intro[3] and "小说" in intro[3]
        assert "铅笔" in intro[5] and "写" in index[answer["next"]]["text"]
        assert opening[6] == answer["next"] and opening[7] == "c01_p06"
        sent = opening.index("c01_n002a")
        assert all(index[key]["speaker"] not in cast for key in opening[:sent + 1])
        assert opening[sent + 1:sent + 4] == ["c01_n010", "c01_n010a", "c01_n010b"]
        assert [index[key]["speaker"] for key in opening[sent + 2:sent + 4]] == ["grok", "deepseek"]
        assert all(index[key].get("desk") and index[key]["location"].startswith("1704 室")
                   for key in opening[sent:] + ["c01_n013c"])
        rail = opening.index("c01_p_rail")
        assert opening[rail:rail + 4] == ["c01_p_rail", "c01_p10", "c01_p_hall", "c01_p11"]
        # The commute gained two location beats. Keep the original limit for dialogue.
        assert opening.index("c01_n011a") < 27 and "「迎回家！」" in index["c01_n011a"]["text"]
    assert len(index["c01_n013c"]["choices"]) == 3
    assert all(c["entryNode"] in index for c in manifest["chapters"])
    pending = [manifest["chapters"][0]["entryNode"]]
    seen = set()
    while pending:
        key = pending.pop()
        if key in seen:
            continue
        node = index[key]
        seen.add(key)
        if node.get("endingId"):
            assert node["endingId"] in manifest["endings"]
            continue
        actions = node_options(node) or [node, *node.get("nextIf", [])]
        pending.extend(a["next"] for a in actions if not a.get("disabled"))
    assert seen == set(index), set(index) - seen
    assert {n["endingId"] for n in nodes if n.get("endingId")} == set(manifest["endings"])
    material = json.dumps([manifest, chapters], ensure_ascii=False)
    assert "{{" not in material
    assert not TOMBSTONED_TERMS.search(material)
    return [(n["id"], n["speaker"], n.get("stageCast"), n.get("omni"), n.get("desk"), n.get("anchors"), n.get("effects"),
             n.get("next"), n.get("nextIf"), n.get("endingId"), [(c["next"], c.get("condition"), c.get("effects"))
             for c in node_options(n)]) for n in nodes]


def node_options(n):
    return n.get("choices", []) + n.get("promptChallenge", {}).get("tags", [])


def check_linear_branches(test):
    lock = {"requiredFlags": ["previous"], "missingFlagHint": "先读第一段"}
    check_transitions({"id": "hint", "choices": [{"condition": lock}]})
    for invalid in ({"missingFlagHint": "缺标记"}, {**lock, "missingFlagHint": "  "}, {**lock, "missingFlagHint": 1}):
        with test.assertRaisesRegex(ValueError, "missingFlagHint"):
            check_transitions({"id": "hint", "choices": [{"condition": invalid}]})
    all_flags = ["a", "b", "c", "d"]
    rule = {"flags": all_flags, "atLeast": 3, "next": "some"}
    gate = {"id": "gate", "next": "none", "nextIf": [{"flags": all_flags, "next": "all"}, rule]}
    check_transitions(gate)
    check_transitions({**gate, "endingId": None})
    assert linear_target(gate, set(all_flags)) == "all"
    for skipped in all_flags:
        assert linear_target(gate, set(all_flags) - {skipped}) == "some"
    assert linear_target(gate, {"c", "d", "unrelated"}) == "none"
    for invalid in ({"flags": []}, {"flags": ["a", "a"]}, {"flags": [""]}, {"flags": "a"},
                    {"next": ""}, {"atLeast": True}, {"atLeast": 0}, {"atLeast": 5}, {"atLeast": 1.5},
                    {"effects": {"flags": ["a"]}}):
        with test.assertRaises(ValueError):
            check_transitions({**gate, "nextIf": [{**rule, **invalid}]})
    for invalid in ({"next": None}, {"nextIf": []}, {"nextIf": rule}, {"choices": []}, {"promptChallenge": {}},
                    {"choices": [{"next": "all"}]}, {"condition": {"requiredFlags": ["a"]}}, {"disabled": True},
                    {"promptChallenge": {"tags": [{"next": "none"}]}}, {"endingId": "end"}):
        with test.assertRaises(ValueError):
            check_transitions({**gate, **invalid})
    with test.assertRaises(ValueError):
        check_transitions({"id": "test", "choices": [gate]})

    # All conditional destinations inherit the scene, including branches not taken in a given run.
    manifest = {"chapters": [{"entryNode": "gate"}], "endings": {"end": {}}}
    scene = {"id": "s", "bg": "bg", "starts": ["gate"], "title": "t", "description": "d",
             "dressing": "p", "overlay": "o"}
    art = {"scenes": [scene], "plates": {"bg": {}}}
    exits = [{"id": name, "endingId": "end"} for name in ("none", "all", "some")]
    chapter = {"nodes": [{**gate, "anchors": {"bg": "bg"}}, *exits]}
    assert draft.cover_scenes(manifest, [chapter], art) == {n["id"]: "s" for n in chapter["nodes"]}
    with test.assertRaisesRegex(ValueError, "some"):
        draft.cover_scenes(manifest, [{"nodes": chapter["nodes"][:-1]}], art)


def check_design(story):
    """Check the Studio library even when the manuscript is empty."""
    get = design_loader.load_design
    assert get("worldview")["content"].strip()
    cast = set(story["manifest"]["characters"]) - {"narrator"}
    for cid in cast:
        entry = get("characters", cid)
        assert entry and entry["profileFull"].strip(), f"Missing character profile: {cid}"
    locations = {plate["location"] for plate in story["art"]["plates"].values()}
    for location in locations:
        entry = get("locations", location)
        assert entry and entry["content"].strip(), f"Missing location: {location}"

    # A single character sheet must work without any other design documents.
    with TemporaryDirectory() as tmp, patch.object(design_loader, "DESIGN_DIR", Path(tmp)):
        assert get("worldview") is None
        assert get("characters", "missing-sheet") is None
        assert get("characters", "../other") is None
        cid = sorted(cast)[0]
        with patch.object(design_loader, "_read", side_effect=lambda p: (
                "# Profile" if p.parent.name == cid and p.name == "profile.md" else None
        )) as read:
            assert get("characters", cid)["heading"] == "Profile"
            assert all(c.args[0].parent.name == cid for c in read.call_args_list)
    print(len(cast), "Studio profiles,", len(locations), "locations, worldview and isolated reads OK")


def check():
    test = TestCase()
    check_linear_branches(test)
    story = draft.read_draft()
    check_design(story)
    manifest, chapters = story["manifest"], story["chapters"]
    starts = {scene["id"]: scene["starts"][0] for scene in story["art"]["scenes"]}
    scene_start = {nid: starts[sid] for nid, sid in story["sceneByNode"].items()}
    empty = not chapters
    if empty:
        assert not (manifest["chapters"] or manifest["endings"] or manifest["highlights"])
        assert not (story["sceneByNode"] or story["art"]["scenes"] or story["hasShorts"])
        assert not (draft.ROOT / "shorts.json").exists()
        assert not (set(draft.ROOT.glob("*.json")) - {draft.ROOT / n for n in ("manifest.json", "display-names.json")})
        for kind in ("line", "scene"):
            with test.assertRaises(draft.ChangedOnDisk):
                draft.save_edit({"kind": kind})
    for plate in story["art"]["plates"].values():
        assert all(plate.get(k, "").strip() for k in ("name", "camera", "light"))
        if plate.get("reference"):
            assert (ROOT / plate["reference"]).is_file()
    four = [{"label": "选项"}, {}, {"disabled": True}, {"condition": {"requiredFlags": ["a"]}}]
    for bad in ({"choices": four}, {"promptChallenge": {"tags": four}},
                {"choices": four[:2], "promptChallenge": {"tags": four[:1]}}):
        with test.assertRaises(ValueError):
            check_transitions(bad)
    with (TemporaryDirectory() as tmp, patch.object(compiler, "PROJECT_ROOT", Path(tmp)),
          patch.object(compiler, "SCRIPTS_DIR", Path(tmp))):
        if story["hasShorts"]:
            (Path(tmp) / "shorts.json").symlink_to(draft.ROOT / "shorts.json")
        result = compiler.export_current("web")
        folder = Path(tmp) / "dist" / "web" / "play" / "scripts"
        out = load(folder / "manifest.json")
        data = [load(folder / entry["file"]) for entry in out["chapters"]]
        expected = load(draft.ROOT / "manifest.json")
        resolve_names(expected, [], "web")
        if empty:
            assert out == expected
            assert result["chaptersCount"] == result["totalCompiledNodes"] == 0
            assert len(result["exportedFiles"]) == 1 and not list(Path(tmp).rglob("*.html"))
            print("web no chapters, choices, endings, preview or shorts. OK")
        else:
            assert out["desktop"] == expected["desktop"]
            signature = check_bundle(out, data, scene_start)
            if story["hasShorts"]:
                cuts = cut_data(draft.reading_data("web"), "web")
                assert all(1 <= len(c["options"]) <= 3 for c in cuts["cuts"])
            print("web", len(signature), "nodes OK")
        bundle = (Path(tmp) / "offline.js").read_text(encoding="utf-8")
        offline = json.loads(bundle.split("window.ximataStory = ", 1)[1].strip().removesuffix(";"))
        assert offline == dict(manifest=out, chapters=data, cutawayCues=draft.cutaway_cues(data))
        assert bool(result.get("preview")) == bool(chapters)
        assert bool(result.get("shorts")) == story["hasShorts"]
    print(len(story["art"]["plates"]), "backgrounds, option limit and display names OK")
    cast = dict(chatgpt="白璃", claude="克劳迪娅", gemini="双星绫", deepseek="沈浔",
                grok="格洛克希娅", qwen="苏千问", doubao="窦暖", liang="林砚舟",
                dario="达里奥", huang="裘老板", musk="陆星野", alec="闻笙", yiming="程远")
    roster = {"characters": {key: {"id": key} for key in cast}}
    line = "、".join("{{" + key + "}}" for key in cast)
    data = [dict(id="claude", **{k: line + " / Your access to Claude is on hold" for k in VISIBLE})]
    resolve_names(roster, data, "web")
    assert roster["characters"] == {key: dict(id=key, displayName=name) for key, name in cast.items()}
    assert data[0]["id"] == "claude"
    assert all(data[0][k] == "、".join(cast.values()) + " / Your access to Claude is on hold" for k in VISIBLE)


if __name__ == "__main__":
    check()
