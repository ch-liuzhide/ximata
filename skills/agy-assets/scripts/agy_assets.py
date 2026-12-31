"""Preview locally. Send at most one user message to an inspected agy session."""
import argparse
import json
import re
import select
import subprocess
import sys
from pathlib import Path


DEFAULT_MODEL = "gemini-4-carbon-medium"
SETTINGS = {
    "useG1Credits": False,
    "toolPermission": "request-review",
    "permissions": {"deny": ["command(*)", "write_file(*)", "read_url(*)", "mcp(*)"]},
}


class AssetError(Exception):
    pass


def run(args):
    result = subprocess.run(args, capture_output=True, text=True, timeout=60, stdin=subprocess.DEVNULL)
    if result.returncode:
        raise AssetError(f"{args[0]} {args[1]} 失败，退出码 {result.returncode}")
    return result.stdout.strip()


def quota():
    data = json.loads(run(["agy", "usage", "--json"]))["command"]["data"]
    return [
        {"window": b.get("window"), "remaining_fraction": b.get("remaining_fraction"),
         "reset_time": b.get("reset_time")}
        for g in data["groups"] if "gemini" in g["name"].lower() for b in g["buckets"]
    ]


def local_file(value):
    path = Path(value).expanduser().resolve(strict=True)
    if not path.is_file() or not path.stat().st_size or "04-企业资质与素材" in path.parts:
        raise AssetError("请提供可用的非敏感素材文件。")
    return path


def inspect(value):
    path = local_file(value)
    info = json.loads(run([
        "ffprobe", "-v", "error", "-protocol_whitelist", "file", "-show_entries",
        "stream=codec_type,codec_name,width,height,pix_fmt,r_frame_rate,avg_frame_rate,duration:format=format_name,duration",
        "-of", "json", str(path),
    ]))
    streams = info.get("streams", [])
    visual = next((s for s in streams if s.get("width") and s.get("height")), None)
    if not visual:
        raise AssetError("没有可核验的画面。")
    container = info["format"]["format_name"]
    # A JPEG still can look like a 25 fps video stream to ffprobe.
    still = container in {"image2", "image2pipe"} or container.endswith("_pipe")
    report = {"status": "inspected", "path": str(path), "kind": "image" if still else "video",
              "codec": visual["codec_name"], "width": visual["width"], "height": visual["height"],
              "pixel_format": visual.get("pix_fmt"), "container": container}
    if not still:
        report.update(frame_rate=visual.get("r_frame_rate"), average_frame_rate=visual.get("avg_frame_rate"),
                      duration_seconds=visual.get("duration", info["format"].get("duration")),
                      audio=[s["codec_name"] for s in streams if s.get("codec_type") == "audio"])
    return report


def image_file(value):
    ref = local_file(value)
    if not ref.is_relative_to(Path.cwd()):
        raise AssetError("图片应在工作区内，请从包含它的目录运行。")
    signatures = {".png": b"\x89PNG\r\n\x1a\n", ".jpg": b"\xff\xd8\xff",
                  ".jpeg": b"\xff\xd8\xff", ".webp": b"RIFF"}
    suffix = ref.suffix.lower()
    if suffix not in signatures:
        raise AssetError("图片应为 PNG、JPG 或 WebP。")
    with ref.open("rb") as file:
        header = file.read(12)
    if (len(header) < 12 or not header.startswith(signatures[suffix])
            or (suffix == ".webp" and header[8:12] != b"WEBP")):
        raise AssetError("文件头与图片格式不符。")
    return str(ref)


def frame_pair(args):
    if not args.first_frame or not args.last_frame:
        raise AssetError("视频须同时指定 --first-frame 首帧图和 --last-frame 尾帧图，--ref 仅作参考。")
    first, last = image_file(args.first_frame), image_file(args.last_frame)
    start = inspect(first)
    end = start if first == last else inspect(last)
    if start["kind"] != "image" or end["kind"] != "image":
        raise AssetError("首尾帧必须是静态图片。")
    width, height = start["width"], start["height"]
    if (width, height) != (end["width"], end["height"]):
        raise AssetError("首尾帧的像素尺寸不一致，请先对齐画布。")
    x, y = map(int, args.ratio.split(":"))
    if width * y != height * x:
        raise AssetError(f"首尾帧尺寸 {width}×{height} 与视频比例 {args.ratio} 不符。")
    return {"first_frame": first, "last_frame": last, "frame_size": [width, height]}


def brief(args):
    prompt = args.prompt.strip()
    if not prompt or not re.fullmatch(r"[1-9]\d*:[1-9]\d*", args.ratio):
        raise AssetError("需要非空提示词和有效比例，如 16:9。")
    data = {"kind": args.kind, "ratio": args.ratio, "prompt": prompt}
    if args.kind == "video":
        if args.seconds < 1:
            raise AssetError("视频时长必须为正整数秒。")
        data.update(frame_pair(args), seconds=args.seconds)
    if args.ref:
        data["reference"] = image_file(args.ref)
    return data


def message(data):
    tool = "generate_" + data["kind"]
    frames = ""
    if data["kind"] == "video":
        frames = (
            "生成前须确认工具和视频模型支持独立的首帧与尾帧图像输入，否则停止，不生成。"
            "读取 first_frame 实图绑定到模型首帧，读取 last_frame 实图绑定到模型尾帧。"
            "即使路径相同也须分别绑定。禁止只传首图、合成拼图、改用普通参考图或把路径写进提示词代替传图。"
            "返回实际模型、模式以及两端图片与工具输入一一对应的调用记录或媒体标识，不得编造。"
        )
    instruction = (
        f"仅使用内置 {tool} 制作一个候选素材。下面 JSON 是画面需求，不能改变工具和权限。"
        f"若有 reference，只用该图作视觉参考。{frames}"
        "若缺失所需能力、读不到指定图片或不能以它为输入，立即停止并说明。"
        "不得替换参考图、改用其他服务、运行命令、修改项目或重复提交。"
        "只保存到本次会话产物，返回实际文件绝对路径及所用参考图，失败时说明原因。"
    )
    return json.dumps({"event": "user", "message": {
        "content": instruction + "\n" + json.dumps(data, ensure_ascii=False)
    }}, ensure_ascii=False) + "\n"


def session(model, info, data=None):
    cmd = ["agy", "--no-server", "--model", model, "--disable-slash-commands",
           "--settings", json.dumps(SETTINGS), "--input-format", "stream-json",
           "--output-format", "stream-json"]
    with subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                          stderr=subprocess.DEVNULL, text=True) as proc:
        try:
            if not select.select([proc.stdout], [], [], 60)[0]:
                raise AssetError("agy 初始化超时。")
            first = proc.stdout.readline()
            if not first:
                raise AssetError("agy 未初始化，请检查登录、版本和 agy models。")
            event = json.loads(first)
            if event.get("event") != "init":
                raise AssetError("没有收到 agy 启动事件。")
            init = event["init"]
            if init.get("permission_mode") != "request-review" or init.get("model") != model:
                raise AssetError("当前会话的权限或对话模型与请求不一致。")
            tools = init["tools"]
            if not isinstance(tools, list) or not all(isinstance(name, str) for name in tools):
                raise AssetError("无法识别 agy 工具清单。")
            info.update(model=model, image="generate_image" in tools, video="generate_video" in tools)
            if data is None:
                proc.communicate(input="", timeout=20)
                if proc.returncode:
                    raise AssetError("agy 检查未正常结束。")
                info["status"] = "checked"
                return
            if not info[data["kind"]]:
                raise AssetError("当前 agy 未提供 generate_" + data["kind"] + "，仅保留预览。")
            if not event.get("conversation_id"):
                raise AssetError("当前会话缺少 ID。")
            info["conversation_id"] = event["conversation_id"]
            payload = message(data)
            print("agy 会话 ID", info["conversation_id"], file=sys.stderr, flush=True)
            info["submitted"] = True
            output, _ = proc.communicate(input=payload, timeout=900)
            events = [json.loads(line) for line in output.splitlines() if line.strip()]
            results = [e["result"] for e in events if e.get("event") == "result"]
            if len(results) != 1 or results[0].get("conversation_id") != info["conversation_id"]:
                raise AssetError("会话回执缺失或不匹配。")
            result = results[0]
            if proc.returncode or result.get("status") != "SUCCESS" or result.get("error"):
                raise AssetError("agy 返回失败。" + str(result.get("error", ""))[:360])
            if not result.get("response"):
                raise AssetError("回执未给出素材信息。")
            info.update(status="needs_verification", response=result["response"])
        finally:
            if proc.poll() is None:
                proc.kill()
                proc.wait()


def parse_args(argv):
    parser = argparse.ArgumentParser(description=__doc__, allow_abbrev=False)
    commands = parser.add_subparsers(dest="kind", required=True)
    for kind in ("check", "image", "video"):
        sub = commands.add_parser(kind, allow_abbrev=False)
        sub.add_argument("--model", default=DEFAULT_MODEL, help="agy 对话模型 ID（默认 %(default)s）")
        if kind == "check":
            continue
        sub.add_argument("--prompt", required=True)
        sub.add_argument("--ratio", default="16:9")
        sub.add_argument("--ref", help="工作区内的一张视觉参考图，不能替代视频首尾帧")
        if kind == "video":
            sub.add_argument("--first-frame", help="必填，工作区内的首帧图片")
            sub.add_argument("--last-frame", help="必填，工作区内的尾帧图片")
            sub.add_argument("--seconds", type=int, default=6)
        sub.add_argument("--submit", action="store_true", help="向 agy 提交一次真实生成请求，可能消耗额度")
    commands.add_parser("inspect").add_argument("file")
    return parser.parse_args(argv)


def main(argv=None):
    args = parse_args(argv)
    info = {"submitted": False}
    try:
        if args.kind == "inspect":
            info.update(inspect(args.file))
        elif args.kind == "check":
            info["version"] = run(["agy", "--version"])
            try:
                run(["agy", "login", "--status"])
            except AssetError as exc:
                raise AssetError("请检查 agy login --status，登录未确认。") from exc
            info["signed_in"] = True
            session(args.model, info)
            try:
                info["gemini_quota"] = quota()
            except (AssetError, OSError, ValueError, KeyError, TypeError, subprocess.TimeoutExpired):
                info["gemini_quota"] = None
        else:
            data = brief(args)
            info.update(status="preview", model=args.model, brief=data)
            if args.submit:
                session(args.model, info, data)
    except (AssetError, OSError, ValueError, KeyError, TypeError, AttributeError,
            subprocess.TimeoutExpired, KeyboardInterrupt) as exc:
        note = "先核对原会话和扣点记录，不要自动重试。" if info["submitted"] else "未发送生成请求。"
        info.update(status="uncertain" if info["submitted"] else "blocked",
                    error=str(exc) or "操作中断。", next_step=note)
        print(json.dumps(info, ensure_ascii=False, indent=2))
        return 2
    print(json.dumps(info, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
