"""Integration tests run in disposable projects, with a real model and image pair."""
from __future__ import annotations

import json
import shutil
import tempfile
import unittest
from pathlib import Path

from catalog import ART, PROMPTS, SCENES, Catalog, digest, load, project
from scenes import brief, publish, query, differences

ROOT = project()
SOURCE = Path(SCENES) / "1704"


class CatalogTests(unittest.TestCase):
    def put(self, name, data):
        path = self.root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        if not isinstance(data, str):
            data = json.dumps(data, ensure_ascii=False)
        path.write_text(data, encoding="utf-8")
        return path

    def build(self):
        return Catalog(self.root).build()

    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name).resolve()
        self.put("agents.md", "fixture")
        self.put("docs/design/locations/home/location.md", "工位")
        self.put("tools/home/view/objects.js", "// test")
        self.put("docs/prompts/reference.md", "参考图说明")
        self.put(ART, dict(style="二次元", space="16:9", avoid="无人",
                           plates={"bg_desk_day": {"name": "日光", "location": "home"}},
                           scenes=[]))
        self.put(PROMPTS, "### [BG-07] 四号桌（`bg_cafe_morning`）\n```text\nA quiet café.\n```\n")
        self.source = Path(SCENES) / "home"
        self.scene = dict(schema="wandan.scene/1", id="home", title="公寓", origin="原创",
                          location="home", tool="tools/home", prompt="docs/prompts/reference.md",
                          dressing="dressing.json", parts="parts.json", items="items.json",
                          stills={"bg_desk_day": {"label": "日光", "dressing": "T01"}})
        self.put(self.source / "scene.json", self.scene)
        self.put(self.source / "dressing.json", {"T01": {"caption": "日光", "props": ["milkTea"]}})
        self.put(self.source / "items.json", {"milkTea": "青花奶茶"})
        self.put(self.source / "parts.json", {"milkTea": {"source": "objects"}})
        inputs = {name: digest(self.root/self.source/name) for name in ("dressing.json", "items.json", "parts.json")}
        item = load(ROOT / SOURCE / "parts/index.json")["records"]["milkTea"]
        item.update(uses=["T01"], cad=[])
        self.put(self.source / "parts/index.json",
                 dict(units="m", up="Y", origin="bottom-center", inputs=inputs, records={"milkTea": item}))
        for name in ("milkTea.glb", "milkTea.jpg"):
            shutil.copyfile(ROOT / SOURCE / "parts" / name, self.root / self.source / "parts" / name)
        (self.root / "assets/backgrounds").mkdir(parents=True)
        for name in ("bg_desk_day.jpg", "bg_desk_day.webp"):
            shutil.copyfile(ROOT / "assets/backgrounds" / name, self.root / "assets/backgrounds" / name)

    def test_pair_loss_does_not_replace_good_index(self):
        publish(self.root, self.build(), True)
        before = digest(self.root / SCENES / "catalog.json")
        (self.root/"assets/backgrounds/bg_desk_day.webp").unlink()
        with self.assertRaisesRegex(ValueError, "bg_desk_day.webp"):
            publish(self.root, self.build(), True)
        self.assertEqual(before, digest(self.root / SCENES / "catalog.json"))

    def test_temp_reuse_and_script_reference_are_distinct(self):
        index = self.build()
        self.assertIn("T01", query(index, "奶茶"))
        self.assertEqual(index["story"], {})
        self.assertIn("待制作", brief(self.root, "bg_cafe_morning"))
        self.assertIn("A quiet café", brief(self.root, "bg_cafe_morning"))
        self.put("scripts/episode.json", {"nodes": [{"id": "intro", "anchors": {"bg": "bg_desk_day"}}]})
        art = load(self.root/ART)
        art["scenes"].append({"id": "New", "starts": ["intro"], "bg": "bg_desk_day"})
        self.put(ART, art)
        self.assertEqual(len(self.build()["story"]["bg_desk_day"]), 2)

    def test_duplicate_id_is_rejected_before_json_overwrites_it(self):
        self.put(self.source / "dressing.json", '{"T01":{},"T01":{}}')
        with self.assertRaisesRegex(ValueError, "重复 T01"):
            self.build()

    def test_new_dressing_needs_reexport(self):
        self.put(self.source / "dressing.json", {"T01": {"caption": "日光"}, "T02": {"caption": "夜光"}})
        with self.assertRaisesRegex(ValueError, "散件索引过期"):
            self.build()

    def test_impact_across_rooms(self):
        folder = Path(SCENES)/"cafe"
        self.put("docs/design/locations/cafe/location.md", "咖啡馆")
        scene = dict(schema="wandan.scene/1", id="cafe", title="四号桌", origin="复用",
                     location="cafe", prompt="docs/prompts/reference.md", dressing="dressing.json",
                     imports=[dict(asset="home/milkTea", looks=["morning"], **{"as": "guest"})])
        self.put(folder/"scene.json", scene)
        self.put(folder/"dressing.json", {"morning": {"caption": "清晨", "props": ["guest"]}})
        index = self.build()
        self.assertEqual(index["counts"]["models"], 1)
        self.assertIn("cafe", query(index, "home/milkTea", True))
        scene["imports"][0]["asset"] = "home/missing"
        self.put(folder/"scene.json", scene)
        with self.assertRaisesRegex(ValueError, "home/missing"):
            self.build()

    def test_stale_snapshot_and_embedded_data_are_handled(self):
        index = self.build()
        publish(self.root, index, True)
        publish(self.root, self.build(), False)
        self.scene["title"] = "</script><script>bad()</script>"
        self.put(self.source/"scene.json", self.scene)
        with self.assertRaisesRegex(ValueError, "索引过期"):
            publish(self.root, self.build(), False)
        publish(self.root, self.build(), True)
        self.assertNotIn(self.scene["title"], (self.root / SCENES / "library.html").read_text())

    def test_wrong_path_and_symlink_are_rejected(self):
        self.scene["sources"] = {"../../../release/example.txt": "outside"}
        self.put(self.source / "scene.json", self.scene)
        with self.assertRaisesRegex(ValueError, "路径"):
            self.build()
        self.scene["sources"] = {"link.jpg": "unsafe"}
        self.put(self.source / "scene.json", self.scene)
        (self.root / self.source / "link.jpg").symlink_to(self.root/"assets/backgrounds/bg_desk_day.jpg")
        with self.assertRaisesRegex(ValueError, "符号链接"):
            self.build()

    def test_corrupt_glb(self):
        self.put(self.source / "parts/milkTea.glb", "broken glb data which is long enough")
        with self.assertRaisesRegex(ValueError, "损坏的 GLB"):
            self.build()

    def test_changes_survives_missing_model_and_reports_impact(self):
        publish(self.root, self.build(), True)
        self.assertEqual(differences(self.root), [])
        (self.root/self.source/"parts/milkTea.glb").unlink()
        self.put("assets/backgrounds/bg_added.jpg", "test")
        result = "\n".join(differences(self.root))
        self.assertIn("缺失  studio/scenes/home/parts/milkTea.glb", result)
        self.assertIn("home/T01", result)
        self.assertIn("新增  assets/backgrounds/bg_added.jpg", result)

    def test_same_background_cannot_be_owned_by_two_rooms(self):
        other = dict(schema="wandan.scene/1", id="other", title="新布景", origin="原创",
                     location="home", prompt="docs/prompts/reference.md", stills={"bg_desk_day": {"label":"日光"}})
        self.put(Path(SCENES)/"other/scene.json", other)
        with self.assertRaisesRegex(ValueError, "底画重名"):
            self.build()


if __name__ == "__main__":
    unittest.main()
