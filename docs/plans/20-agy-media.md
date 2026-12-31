# 用 Google Antigravity CLI 生图，用 Google Flow 试做视频

2026-12-26 · 工具调研与试制计划。已验证 CLI 登录、只读命令和工具清单。当前浏览器打开 Flow 后进入 Google 登录页，尚未核实该账号的视频点数。未上传素材或提交生成任务。

## 封装为 Codex 技能

[`$agy-assets`](../../skills/agy-assets/SKILL.md) 复用已安装的 `agy` 和 `ffprobe`，不接入游戏运行时，不新增 API 密钥或付费服务。技能在发出提示词之前检查当前会话的工具和权限，把预览和实际提交分开。项目规则按需加载，其他项目也能使用。

验收覆盖离线预览、只读查询、首尾帧缺失或尺寸不符时拦截、缺少视频工具时不发请求、单次提交无自动重试、素材路径与规格核验。用模拟响应覆盖提交分支。实际的模型输入、成图质量、内部尝试次数和点数变化留到有具体制作任务时验证。

## 选哪个入口

| 任务 | 入口 | 验证结果 |
| --- | --- | --- |
| 新画背景、做立绘差分 | `agy` 内置生图工具 | 本机 v1.6.4 已通过 Google OAuth 登录，启动时列出 `generate_image`。Google 将 [Nano Banana 2](https://antigravity.google/docs/models/) 列为生图工具使用的模型。`agy models` 列出的是对话模型。 |
| 用两幅静帧桥接短片 | [Google Flow](https://flow.google.com/) 的 Video → Frames | 调研时 CLI 工具清单未列出 `generate_video`。按[帧输入说明](https://support.google.com/flow/answer/16353334?hl=en)核实本次模型、时长和比例能否同时绑定首帧和尾帧。只有两个图片输入都能用时才生成。 |

## 不发起生成的检查

在项目根目录运行。第一条只读 CLI 的版本、登录状态、模型额度和[启动事件](https://antigravity.google/docs/cli/headless/)。第二条完全离线，用模拟回执回归测试。

```sh
python3 skills/agy-assets/scripts/agy_assets.py check
python3 -B skills/agy-assets/scripts/test_agy_assets.py
```

本次结果为 `request-review`、`image=true`、`video=false`。换版本或账号后重查。脚本不输出登录邮箱。

- `agy usage` 显示模型在五小时和一周窗口内的剩余额度，不能据此推算图片张数或视频秒数。支持的个人账号可在交互界面用 [`/credits`](https://antigravity.google/docs/cli/commands/credits/) 查看 AI 点数状态。`useG1Credits=false` 关闭模型额度耗尽后自动使用 AI 点数的选项，不保证媒体生成免费。
- 在 Flow 右上角头像下查余额。提交前核对模型、时长、分辨率、生成条数和[预计点数](https://support.google.com/flow/answer/16526234?hl=en)。需要控制预算时，先选一条，关掉额外变体。遇到超时先查已有任务及扣点记录，避免重复提交。

## 两个独立的试制示例

**静帧**　以下示例只预览 [BG-16 雨窗](../prompts/01-backgrounds-and-environments.md) 的光照变化需求。明确要生成时才给命令加 `--submit`。每次执行都会发起独立请求，超时后先查原会话。

```sh
python3 skills/agy-assets/scripts/agy_assets.py image --ratio 16:9 \
  --ref assets/backgrounds/bg_1704_window_night.jpg \
  --prompt '保持原有构图、青绿掌机、螺丝和烙铁架的位置。仅把窗外的紫色雨夜改为雨后将明的蓝调清晨，保留玻璃上的水珠。无人、无字、无标志。'
```

示例选用本机 `agy models` 列出的 Gemini 对话模型。本机 `agy changelog` 的 1.2.16 条目说明，内置生图流程最多可能尝试三次。请求一张成图不能限制内部尝试次数。检查 JSON 的 `status` 和 `response`，再打开返回的文件核实结果。人物差分只用本人的 `.raw_assets/characters/<char_id>_base_v1.png` 锁脸，沿用[角色底色和安全边距](../prompts/02-characters-and-expressions.md)。

**视频**　按[双帧交接单](../prompts/04-cg-and-motion-videos.md#视频交接单)执行。做 BG-16 雨窗循环，可以在开始帧和结束帧两个位置分别上传[同一幅雨窗图](../../assets/backgrounds/bg_1704_window_night.jpg)。准备 1920 × 1080、16:9、6 秒、1 条的试制需求。若做雨夜到清晨的非循环过渡，尾帧必须换成上一步实际产出并核对过的清晨图。

按[模型能力](https://support.google.com/flow/answer/16352836?hl=en)和当次界面核对首尾双帧输入，再比较可选规格及[预计点数](https://support.google.com/flow/answer/16526234?hl=en)。普通参考图或仅有开始帧的模式不满足项目要求。CLI 预览和会话回执都不能证明视频模型已经收到图片，须核对实际输入对应关系。

> 固定镜头，雨夜短循环。玻璃上两滴雨水慢慢汇合，沿窗面滑下，后续水珠补入。远处车灯沿高架弯道缓慢前移，水面倒影轻微晃动。室内掌机、主板、螺丝、烙铁架和窗框始终静止。尾端回到给定雨窗画面，车灯和雨丝保持同向运动。全程无人物、无新增物件、无字幕、无配乐、无对白。

## 试制验收

1. 原件暂存 `.raw_assets/agy/<任务名>/`。记录两张原图、模型两端输入凭据、实际尺寸、时长与点数变化。核对首帧、中段、尾帧和循环接缝，检查窗框是否漂移、螺丝是否增减、屏幕是否闪烁。保留原静帧供关闭动效时使用。
2. 按[项目视听规范](../prompts/README.md)交付。背景与 CG 导出 JPG 和 WebP。角色用 `isnet-anime` 去背、修边后导出量化 PNG 和 WebP。视频目标为 1920 × 1080、24 fps、H.264、yuv420p、MP4。720p 样片单独标记，不能当作原生 1080p。
3. 用以下命令检查视频流，路径换成候选文件。只有确认试制效果和单次成本后，再评估批量接入。

```sh
python3 skills/agy-assets/scripts/agy_assets.py inspect assets/videos/vid_host_1704_rain.mp4
```
