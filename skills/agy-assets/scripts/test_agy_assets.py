"""Offline tests: no agy command, no media creation, no account access."""
import io
import json
import subprocess
import unittest
from contextlib import redirect_stderr, redirect_stdout
from unittest.mock import MagicMock, patch

import agy_assets as agy


class TestAssets(unittest.TestCase):
    frames = ("--first-frame", "morning.jpg", "--last-frame", "night.jpg")
    still = {"kind": "image", "width": 1920, "height": 1080}

    def setUp(self):
        self.proc = MagicMock()
        self.proc.returncode = 0
        self.proc.poll.return_value = 0
        self.proc.communicate.return_value = ("", "")
        self.startup()
        popen = patch.object(agy.subprocess, "Popen")
        self.popen = popen.start()
        self.popen.return_value.__enter__.return_value = self.proc
        self.addCleanup(popen.stop)
        ready = patch.object(agy.select, "select", return_value=([self.proc.stdout], [], []))
        ready.start()
        self.addCleanup(ready.stop)
        run = patch.object(agy, "run", side_effect=AssertionError("unexpected command"))
        self.run = run.start()
        self.addCleanup(run.stop)

    def startup(self, tools=None, mode="request-review"):
        init = {"permission_mode": mode, "model": agy.DEFAULT_MODEL,
                "tools": ["generate_image"] if tools is None else tools}
        self.proc.stdout.readline.return_value = json.dumps({
            "event": "init", "conversation_id": "case-one", "init": init
        }) + "\n"

    def invoke(self, *args):
        out = io.StringIO()
        with redirect_stdout(out), redirect_stderr(io.StringIO()):
            code = agy.main(list(args))
        return code, json.loads(out.getvalue())

    def test_carbon_medium_default_and_explicit_override(self):
        for command in (["check"], ["image", "--prompt", "晨光"], ["video", "--prompt", "雨夜"]):
            self.assertEqual(agy.parse_args(command).model, "gemini-4-carbon-medium")
            self.assertEqual(agy.parse_args([*command, "--model", "gemini-4-carbon-high"]).model,
                             "gemini-4-carbon-high")

    def test_preview_never_starts_cli(self):
        with patch.object(agy, "image_file", side_effect=str), patch.object(agy, "inspect", return_value=self.still):
            for args in (["image"], ["video", *self.frames]):
                code, report = self.invoke(*args, "--prompt", "试作\n青绿掌机")
                self.assertEqual((code, report["status"], report["submitted"]), (0, "preview", False))
                self.assertEqual(report["brief"]["prompt"], "试作\n青绿掌机")
            self.assertEqual(report["brief"]["frame_size"], [1920, 1080])
        self.popen.assert_not_called()

    def test_video_cannot_substitute_prompt_or_reference_for_either_frame(self):
        for args in ([], ["--ref", "style.jpg"], self.frames[:2], self.frames[2:],
                     [*self.frames[:2], "--ref", "night.jpg"]):
            code, report = self.invoke("video", "--submit", "--prompt", "日转夜，首尾帧见说明", *args)
            self.assertEqual((code, report["status"], report["submitted"]), (2, "blocked", False))
            self.assertIn("--last-frame", report["error"])
        self.popen.assert_not_called()

    def test_frame_type_size_and_ratio_checked_before_submission(self):
        for end, ratio in ((dict(self.still, kind="video"), "16:9"),
                           (dict(self.still, width=1280, height=720), "16:9"),
                           (self.still, "9:16")):
            with patch.object(agy, "image_file", side_effect=str), \
                    patch.object(agy, "inspect", side_effect=[self.still, end]):
                code, report = self.invoke("video", *self.frames, "--submit", "--prompt", "镜头", "--ratio", ratio)
            self.assertEqual((code, report["status"], report["submitted"]), (2, "blocked", False))
        self.popen.assert_not_called()

    def test_loop_binds_both_roles_even_for_the_same_file(self):
        with patch.object(agy, "image_file", side_effect=str), patch.object(agy, "inspect", return_value=self.still):
            code, report = self.invoke("video", "--first-frame", "a.png", "--last-frame", "a.png",
                                       "--prompt", "雨窗循环")
        self.assertEqual(code, 0)
        self.assertEqual(report["brief"]["first_frame"], "a.png")
        self.assertEqual(report["brief"]["last_frame"], "a.png")
        self.popen.assert_not_called()

    def test_submission_keeps_both_roles_separate_and_does_not_claim_delivery(self):
        self.startup(["generate_video"])
        reply = {"conversation_id": "case-one", "status": "SUCCESS", "response": "没有尾帧输入"}
        self.proc.communicate.return_value = (json.dumps({"event": "result", "result": reply}), "")
        with patch.object(agy, "image_file", side_effect=str), patch.object(agy, "inspect", return_value=self.still):
            code, report = self.invoke("video", *self.frames, "--ref", "style.png", "--submit", "--prompt", "日转夜")
        self.assertEqual((code, report["status"]), (0, "needs_verification"))
        self.proc.communicate.assert_called_once()
        content = json.loads(self.proc.communicate.call_args.kwargs["input"])["message"]["content"]
        instruction, data = content.split("\n", 1)
        self.assertIn("否则停止", instruction)
        self.assertIn("模型尾帧", instruction)
        sent = json.loads(data)
        self.assertEqual((sent["first_frame"], sent["last_frame"], sent["reference"]),
                         ("morning.jpg", "night.jpg", "style.png"))

    def test_submit_cannot_be_abbreviated(self):
        with redirect_stderr(io.StringIO()), self.assertRaises(SystemExit):
            agy.parse_args(["image", "--prompt", "晨光", "--sub"])

    def test_invalid_inputs_never_start_cli(self):
        for args in (["--seconds", "0"], ["--ratio", "1:0"]):
            code, report = self.invoke("video", "--prompt", "空镜", "--submit", *self.frames, *args)
            self.assertEqual((code, report["submitted"]), (2, False))
        code, report = self.invoke("image", "--prompt", "空镜", "--submit", "--ref", "missing-file.png")
        self.assertEqual((code, report["submitted"]), (2, False))
        self.popen.assert_not_called()

    def test_missing_last_file_blocks_a_valid_first_frame(self):
        with patch.object(agy, "image_file", side_effect=["morning.jpg", FileNotFoundError("missing-file.png")]):
            code, report = self.invoke("video", "--prompt", "空镜", "--submit",
                                       "--first-frame", "morning.jpg", "--last-frame", "missing-file.png")
        self.assertEqual((code, report["status"], report["submitted"]), (2, "blocked", False))
        self.assertIn("missing-file.png", report["error"])
        self.popen.assert_not_called()

    def test_missing_tool_or_invalid_permissions_never_send(self):
        for tools, mode in ((["generate_image"], "request-review"),
                            (["generate_video_preview"], "request-review"),
                            ("generate_video_preview", "request-review"),
                            (["generate_video"], "always-proceed")):
            self.startup(tools, mode)
            with patch.object(agy, "image_file", side_effect=str), patch.object(agy, "inspect", return_value=self.still):
                code, report = self.invoke("video", *self.frames, "--prompt", "雨夜", "--submit")
            self.assertEqual((code, report["status"], report["submitted"]), (2, "blocked", False))
            self.popen.assert_called()
        self.proc.communicate.assert_not_called()

    def test_check_uses_empty_input_and_omits_login_identity(self):
        group = {"name": "Gemini Models", "buckets": [{"window": "5h", "remaining_fraction": 0.85}]}
        self.run.side_effect = ["1.6.4", "me@example.com", json.dumps({"command": {"data": {"groups": [group]}}})]
        code, report = self.invoke("check")
        self.assertEqual((code, report["image"], report["video"]), (0, True, False))
        self.assertEqual(report["gemini_quota"][0]["remaining_fraction"], 0.85)
        self.assertNotIn("me@example.com", json.dumps(report))
        self.assertEqual(self.proc.communicate.call_args.kwargs["input"], "")

    def test_one_message_and_no_assumption_of_success(self):
        response = {"conversation_id": "case-one", "status": "SUCCESS", "response": "无法使用参考图"}
        self.proc.communicate.return_value = (json.dumps({"event": "result", "result": response}), "")
        code, report = self.invoke("image", "--prompt", "桌面\n雨夜", "--submit")
        self.assertEqual((code, report["status"]), (0, "needs_verification"))
        self.proc.communicate.assert_called_once()
        lines = self.proc.communicate.call_args.kwargs["input"].splitlines()
        self.assertEqual(len(lines), 1)
        self.assertEqual(json.loads(lines[0])["event"], "user")
        args = self.popen.call_args.args[0]
        settings = json.loads(args[args.index("--settings") + 1])
        self.assertFalse(settings["useG1Credits"])
        self.assertEqual(settings["toolPermission"], "request-review")
        self.assertNotIn("--dangerously-skip-permissions", args)

    def test_timeout_or_mismatched_session_never_retries(self):
        for fault in (subprocess.TimeoutExpired("agy", 900), ('{"event":"result","result":{"conversation_id":"other","status":"SUCCESS"}}', ""), ("", "")):
            self.proc.communicate.reset_mock()
            self.proc.communicate.side_effect = [fault]
            code, report = self.invoke("image", "--submit", "--prompt", "晨雾")
            self.assertEqual((code, report["status"], report["conversation_id"]), (2, "uncertain", "case-one"))
            self.proc.communicate.assert_called_once()

    def test_still_image_does_not_report_a_video_duration(self):
        self.run.side_effect = [json.dumps({"streams": [{"width": 120, "height": 60, "codec_name": "mjpeg",
                                                          "r_frame_rate": "25/1", "duration": "0.04"}],
                                            "format": {"format_name": "image2"}})]
        with patch.object(agy, "local_file", return_value="still.jpg"):
            code, report = self.invoke("inspect", "still.jpg")
        self.assertEqual((code, report["kind"], report["width"]), (0, "image", 120))
        self.assertNotIn("duration_seconds", report)


if __name__ == "__main__":
    unittest.main()
