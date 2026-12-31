# 通过已登录的 Chrome 使用 Google Flow

使用当前 Google Flow 网页项目的权限与积分。程序通过本机 CDP 连接 Chrome，在这个项目的页面内发请求。上传首尾帧、提交生成、查进度、申请 1080p 增强、下载 MP4 都不用鼠标或屏幕坐标。登录信息保留在浏览器里。

## 最快跑一批

用日常 Chrome 登录 [Google Flow](https://flow.google.com/)，打开要存放视频的项目，保持该标签页开着。项目 ID 取网址里 `/project/` 后面的一段。若 Chrome 尚未允许远程调试，可在 `chrome://inspect/#remote-debugging` 检查。只有你主动启动命令后才批准 Chrome 的连接请求。重启或重连有可能要再允许一次。批处理只建立一条连接。

从项目根目录执行。示例清单内是两张本地咖啡馆原画。第一条命令只查看本机调试端口记录，第二条只校验清单。均不会连接 Flow、上传图片或消耗积分。

```sh
node tools/flow.cjs check
node tools/flow.cjs batch skills/agy-assets/references/flow-shot.example.json
```

正式使用时将项目 ID 换成你要用的网页项目，将文件名换成自己的清单。以下 `--submit` 会上传素材并发起实际生成。

```sh
export GFLOW_CDP_PROJECT='项目 ID'
node tools/flow.cjs batch shots.json --submit
```

也可以用已安装的 gflow，两个入口共用同一套回执。只选其中一个执行。

```sh
gflow cdp batch shots.json --submit
```

默认每次完成一个镜头再做下一个。多镜头制作时，可以让最多三条已提交的片段一起在 Flow 里生成，网页请求仍依次发送，输出顺序按原清单。若网页返回排队限制或拒绝，程序停下并保留回执。先检查已有任务，再降低同时在途的条数接续。

```sh
gflow cdp batch shots.json --submit --in-flight 3
gflow cdp batch shots.json --continue --submit --in-flight 1
```

上面第二条用于中断后续跑。两条命令都从环境变量 `GFLOW_CDP_PROJECT` 取得同一项目。任意一条也可以加 `--project ID` 指定项目。

## 写清单

[示例文件](flow-shot.example.json)中的路径相对于 JSON 文件。每一项生成一段，`out` 为新的 MP4 文件名。

```json
[
  {
    "first": "frames/start.png",
    "last": "frames/end.png",
    "prompt": "固定机位，窗外由白昼过渡到夜晚，店内亮起暖灯。",
    "out": "renders/cafe.mp4",
    "model": "omni-1.2-flash",
    "seconds": 5,
    "ratio": "16:9",
    "scale": 1080
  }
]
```

- 两个输入均为本地 PNG、JPEG 或 WebP，宽高一致。横屏短片按项目要求用两张 1920 × 1080 图片。循环片的首尾可以画面相同，程序仍分两次上传，要求返回不同的媒体 ID。
- `ratio` 选 `16:9` 或 `9:16`。当前实现支持 Omni 1.2 Flash 的 3 至 10 整秒，及 Veo 3.1 Lite 的 8 秒双帧请求。发起前还会查本次网页会话实际提供的型号。用 `gflow cdp models --project ID` 可直接查看清单中能用的 `model` 和 `seconds`，只列出程序已适配的双帧模式。
- `scale` 选 720 下载原件，选 1080 由 Flow 增强后下载。增强是额外一步。若设置了积分上限，当前接口无法核实精确报价，程序会在上传前停止。
- `check` 只说明端口文件是否存在。用 `projects` 查看已打开的项目，`status` 检查登录和余额，`models` 查支持的双帧型号，`list` 查项目结果。这些命令会连接 Chrome。多个项目同时开着时请显式指定 `--project ID`。

## 分开上传、生成和下载

将 `renders/cafe.mp4.flow` 换成清单里的输出文件名加 `.flow`。分步执行适合需要自己核对素材的镜头。已经整批提交过时，直接用最后一条。

```sh
gflow cdp batch shots.json --upload-only
gflow cdp execute renders/cafe.mp4.flow --submit
gflow cdp resume renders/cafe.mp4.flow
```

第一步仅上传两张图片。第二步检查该项目已接收的图片和顺序，提交一次，返回任务编号。第三步查回同一条任务，按清单的分辨率完成下载和校验。若选择 1080p，尚未请求增强的任务会在这一步请求一次增强。独立入口也支持以上三个子命令，把 `gflow cdp` 换成 `node tools/flow.cjs` 即可。

## 只下载已生成的片段

没有本地回执时，也可以在已登录的项目里找回原片。先用 `list` 取得双帧视频的 `workflow`，再指定一个新的 MP4 文件名。下例假定已设置 `GFLOW_CDP_PROJECT`。

```sh
gflow cdp list
gflow cdp download WORKFLOW --out renders/original.mp4
gflow cdp download WORKFLOW --hd --out renders/hd.mp4
```

`WORKFLOW` 换成原任务编号。即使下载高清版也用原编号。默认取 720p，`--hd` 只下载网页里已经完成的 1080p 版本。没有生成过高清版时会停下，不申请增强。两种下载都会核对项目、双帧、导出类型、视频方向和尺寸。程序逐帧解码，若 MP4 标明的帧数与解码数不同，就停止交付。通过后返回文件摘要，不覆盖已有文件。也可以用 `node tools/flow.cjs download`。

## 断线后

原样保留输出目录和清单。先在本机核对各条状态，再接着跑。

```sh
gflow cdp batch shots.json --continue
gflow cdp batch shots.json --continue --submit
```

| 状态 | 接下来会做什么 |
| --- | --- |
| `new` | 校验后上传和提交 |
| `staged` | 核对本地素材和已成功的上传，补完剩余步骤 |
| `submitted` | 只查找现有任务，等待结果并导出 |
| `done` | 核对原回执与视频摘要，跳过已完成的片段 |

若只补传素材，用 `batch shots.json --continue --upload-only`。它不会再次上传已提交或已完成的镜头。有积分上限时，`resume` 可以下载已经生成的版本，若还需新申请高清增强会先停下。

上传回复丢失时，只有当前项目里能凭本次唯一文件名找到确切记录才恢复。任务回复丢失时，核对项目、首尾媒体 ID、位置、提示和模型。无法唯一确定就停下，先到原项目确认任务。不要通过换输出名或删除目录重试一笔状态不明的生成。

## gflow 单条命令

本机的 `gflow video i2v`、`gflow credits user`、`gflow auth status` 默认使用这个实现。以下示例只做本机预检，正式提交须去掉 `--cdp-preview` 并提供已打开的项目 ID。

```sh
gflow video i2v --cdp-preview --cdp-hd --model omni-1.2-flash \
  --duration 5 --aspect 16:9 \
  --initial-frame assets/backgrounds/bg_cafe_morning.jpg \
  --end-frame assets/backgrounds/bg_cafe_night.jpg \
  --out-file .raw_assets/flow-example/cafe.mp4 \
  '固定机位，日落后亮起暖灯。'
```

## 留存与限制

`slate.json` 和本地双帧副本记录画面与提示。`upload-Start.json` 和 `upload-End.json` 记录上传编号。`submit.json` 在请求前写入，`accepted.json` 是收到的任务，`verified.json` 是核对过的双帧绑定。原任务的回复若在断线时丢失，可以从项目查得绑定。`done.json` 记录成片摘要和媒体规格。前后余额有时还包含同账户其他任务的变化。

本项目使用 [独立入口](../../../tools/flow.cjs)、[连接和批处理](../scripts/gflow_cdp.cjs)、[网页请求](../scripts/flow_native.cjs)、[gflow 命令适配](../scripts/gflow_chrome.py)。独立入口需要 Node.js 22、FFprobe 及 `tools/room1704` 已有的 playwright-core。Chrome 资料目录可用 `GFLOW_CDP_USER_DATA` 指定，只读取其中的 DevToolsActivePort。连接限定在 127.0.0.1。

网页内部请求格式可能改变，遇到登录、权限、网站验证或格式问题会停下。程序不自动启动其他浏览器，不切换计费渠道。全局 gflow 的本地扩展可能被包升级覆盖，届时可继续使用项目里的独立入口。

离线测试用 `node --test skills/agy-assets/scripts/test_flow.cjs`，无需登录。
