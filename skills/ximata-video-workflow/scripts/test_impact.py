"""Run from the wandan root. All example revisions are in memory."""
import copy
import unittest
from pathlib import Path

from impact import Review, read_json, shared
from manuscript import changes, chapters, compare_text, verify_index
from published import baseline_srt, compare_scenes


def compare(old, new):
    review = Review(old)
    review.compare(new, old)
    shared({"":review})
    return review.result()


def rows(report):
    return {s["id"]:s for s in report["镜头"] if s["结论"] != "可沿用"}


class ShotTests(unittest.TestCase):
    def test_stable_id_not_absolute_position(self):
        a = {"shots":[{"id":"a","at":0},{"id":"b","at":12}]}
        b = copy.deepcopy(a)
        b["shots"][1]["at"] += 4
        self.assertEqual(set(rows(compare(a,b))["b"]["原因"]), {"改时间码"})
        self.assertEqual(compare(a,b)["统计"], {"复用":2})

    def test_reorder_and_insert(self):
        a = {"shots":[{"id":x} for x in "abcde"]}
        b = {"shots":[{"id":x} for x in "abxcde"]}
        r = rows(compare(a,b))
        self.assertEqual(set(r), {"b","x","c"})
        self.assertEqual(r["x"]["画面"], "新增")
        self.assertEqual(rows(compare(b,a))["x"]["画面"], "撤下")
        b["shots"] = [a["shots"][i] for i in (0,2,1,3,4)]
        self.assertEqual(compare(a,b)["统计"], {"待确认":4, "复用":1})

    def test_same_source_and_non_adjacent_shared_edge(self):
        a = {"shots":[{"id":"a","src":"s","tail":"pic"}, {"id":"b"},
                      {"id":"c","head":"pic"}, {"id":"d","src":"s"}]}
        b = copy.deepcopy(a)
        b["shots"][0]["tail"] = "different"
        report = compare(a,b)
        self.assertEqual(set(rows(report)), {"a","b","c"})
        self.assertEqual(report["统计"], {"重做":1, "待确认":2, "复用":1})
        self.assertIn("同源 d", rows(report)["a"]["原镜证据"]["共用"])

    def test_delivery_input_changed_without_a_name_change(self):
        old = {"edit":[{"id":"a","src":"A"}, {"id":"b","src":"B"}, {"id":"c","src":"C"}],
               "inputs":{"A":{"inputs":[{"argument":"--end-frame","sha256":"one"}]},
                         "C":{"inputs":[{"argument":"--initial-frame","sha256":"one"}]}}}
        new = copy.deepcopy(old)
        new["inputs"]["A"]["inputs"][0]["sha256"] = "two"
        r = rows(compare(old,new))
        self.assertEqual(set(r), {"a","b","c"})
        self.assertTrue(all(item["画面"] == "待确认" for item in r.values()))

    def test_replace_one_usage_vs_change_source(self):
        old = {"edit":[{"id":"a","src":"X","source":"old"},{"id":"b","src":"X","source":"old"}]}
        new = copy.deepcopy(old)
        new["edit"][0].update(src="Y",source="new")
        self.assertEqual(set(rows(compare(old,new))), {"a"})
        new["edit"][0]["src"] = "X"
        self.assertEqual(set(rows(compare(old,new))), {"a","b"})

    def test_propagation_stops_at_reset(self):
        a = {"shots":[{"id":"a","sets":{"碗":1}}, {"id":"b","requires":{"碗":1}},
                      {"id":"c","sets":{"碗":1}}, {"id":"d","requires":{"碗":1}}]}
        b = copy.deepcopy(a)
        b["shots"][0]["sets"]["碗"] = 0
        r = rows(compare(a,b))
        self.assertEqual(set(r), {"a","b"})
        self.assertIn("核对连戏", r["b"]["原因"])

    def test_speech_changes(self):
        a = {"shots":[{"id":"a"},{"id":"b"}],
             "lines":[{"id":"g","shot":"a","text":"甲","onscreen":False}]}
        b = copy.deepcopy(a)
        b["lines"][0]["text"] = "乙"
        self.assertEqual(rows(compare(a,b))["a"]["画面"], "复用")
        b["lines"][0].update(onscreen=True, reactions=["b"])
        self.assertIn("核对口型", rows(compare(b,a))["a"]["原因"])
        self.assertIn("核对反应", rows(compare(a,b))["b"]["原因"])
        self.assertFalse(rows(compare(a,{"shots":a["shots"]})))

    def test_missing_and_duplicate_ids(self):
        with self.assertRaises(ValueError):
            Review({"edit":[{"id":"a"},{"id":"a"}]})
        with self.assertRaises(ValueError):
            Review({"shots":[{"id":"a"}], "lines":[{"id":"line","shot":"b"}]})

    def test_reflow_and_moves(self):
        self.assertEqual(list(changes(["第一段。","第二段。"],["第一段。第二段。"])), [])
        self.assertEqual(list(changes(["甲","乙","丙"],["乙","甲","丙"]))[0][0], "移动")
        self.assertEqual(list(changes(["甲","丙"],["甲","乙","丙"])), [("插段",None,1)])
        self.assertEqual(list(changes(["甲","乙","丙"],["甲","丙"])), [("删段",1,None)])

    def test_chapter_boundary(self):
        text = "## 第一章　甲\n\n一\n\n## 第二章　乙\n\n二\n\n## 第三章　丙\n\n三"
        self.assertEqual([(a,b.strip()) for a,b in chapters(text,"02",False)], [("乙","二")])


class EpisodeTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        base = Path("novel/分镜索引")
        cls.plans = {ep:read_json(base/f"{ep}.json") for ep in ("01","02")}
        for ep, plan in cls.plans.items():
            verify_index(plan,ep)

    def simulate(self, ep, old, new):
        plans = self.plans
        views = {key:Review(p,key) for key,p in plans.items()}
        review = views[ep]
        baseline = "\n\n".join(row["text"] for row in plans[ep]["paragraphs"])
        self.assertEqual(baseline.count(old), 1)
        revised = baseline.replace(old,new)
        compare_text(review, plans[ep], [p for p in revised.split("\n\n") if p])
        for ref, kind, why, option in review.cross:
            other, uid = ref.split("/")
            views[other].refer(uid,kind,why,option)
        shared(views)
        return {key:rows(v.result()) for key,v in views.items()}

    def test_unchanged(self):
        for ep, plan in self.plans.items():
            self.assertFalse(rows(compare(plan,plan)))
            view = Review(plan,ep)
            compare_text(view,plan,[b["text"] for b in plan["paragraphs"]])
            compare_scenes(view,plan["scenes"],plan["scenes"])
            self.assertFalse(rows(view.result()))
            self.assertEqual([k for s in plan["scenes"] for k in s["shots"]], list(view.old))

    def test_quote_and_shared_recording(self):
        r = self.simulate("01","给我留块带脆骨的。","留一块给我！")["01"]
        self.assertEqual(set(r), {"spare","question"})
        self.assertIn("核对口型", r["spare"]["原因"])
        self.assertEqual(set(r["question"]["原因"]), {"复听接点"})
        self.assertEqual(r["question"]["画面"], "复用")
        self.assertIn("head = 01/carry.tail", r["spare"]["原镜证据"]["共用"])

    def test_matches_existing_adaptation(self):
        r = self.simulate("01","哎，你平常不都在吃面吗？","你今天怎么没吃面啊？")
        self.assertFalse(r["01"])
        self.assertFalse(r["02"])

    def test_split_recording_in_timeline(self):
        a = self.plans["01"]
        b = copy.deepcopy(a)
        next(line for line in b["lines"] if line["wav"] == "ribsplain")["text"][0] = "留一块"
        r = rows(compare(a,b))
        self.assertEqual(set(r), {"spare","question"})
        self.assertEqual(set(r["question"]["原因"]), {"复听接点"})

    def test_ui_and_voiceover(self):
        r = self.simulate("01","猜你喜欢","今日推荐")["01"]
        self.assertEqual(set(r["price"]["原因"]), {"改合成"})
        r = self.simulate("01","说起来挺丢人的","说起来有点尴尬")["01"]
        self.assertIn("改配音",r["title"]["原因"])
        self.assertTrue(all(e["画面"] == "复用" for e in r.values()))

    def test_only_punctuation(self):
        r = self.simulate("01","给我留块带脆骨的。","给我留块带脆骨的！")["01"]
        self.assertNotIn("改配音", r["spare"]["原因"])

    def test_ribs_and_later_insert(self):
        r = self.simulate("01","还伸筷子夹走了我一块糖醋小排","筷子伸到半路就收了回去，没夹走小排")["01"]
        self.assertEqual({k for k,v in r.items() if v["画面"]=="重做"},
                         {"reach","carry","spare","soldout","receipts"})
        self.assertNotEqual(r["question"]["画面"], "重做")
        self.assertIn("A03",r["receipts"]["处理建议"][0])

    def test_cross_episode_water(self):
        a = "装挂面的塑料袋上，一滴雨水顺着折痕慢慢往下滑，到了袋角，颤巍巍地悬在那儿。"
        result = self.simulate("01",a,"袋角没有水滴。")
        self.assertEqual(set(result["01"]), {"drop"})
        self.assertEqual(set(result["02"]), {"before","splash","keys"})
        self.assertEqual(result["02"]["before"]["画面"], "重做")
        self.assertIn("同源 01/drop", result["02"]["before"]["原镜证据"]["共用"])
        deleted = self.simulate("01",a,"")
        self.assertEqual(deleted["02"]["before"]["画面"], "待确认")

    def test_slap(self):
        r = self.simulate("02","我乐得一巴掌拍在桌上","我乐得打了个响指")["02"]
        self.assertEqual({k for k,v in r.items() if v["画面"]=="重做"}, {"slap","palm"})
        self.assertIn("land", r)

    def test_scene_and_subtitle(self):
        plan = self.plans["01"]
        view = Review(plan)
        new = copy.deepcopy(plan["scenes"])
        new[0]["text"] += "同事坐下。"
        compare_scenes(view,plan["scenes"],new)
        self.assertEqual(set(rows(view.result())), set(new[0]["shots"]))
        view = Review(plan)
        srt = baseline_srt(plan["subs"])
        new = copy.deepcopy(srt)
        new[10]["t"] = "给我留一块"
        view.captions(srt,new,view.shots)
        r = rows(view.result())
        self.assertEqual(set(r), {"spare"})
        self.assertEqual(set(r["spare"]["原因"]), {"改字幕"})


if __name__ == "__main__":
    unittest.main()
