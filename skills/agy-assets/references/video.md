# 视频生成和额度核对

## 本项目的 Google Flow 网页接口

用户选择已有 Chrome 登录和直接请求时，按[网页直连与断点恢复](flow-direct.md)执行。项目独立入口为 `node tools/flow.cjs`。本机扩展 `gflow cdp batch` 默认只做离线预检。下表的通用界面选项不一定都能在直连模式使用，实际提交前核对当前账号的双帧能力。网页直连不操作画面。

## Google Flow 模型选择

只问选型或报价时，给出建议、理由、时长、分辨率、条数和预计总积分，无需登录、传图或生成。用户指定平台或模型时先核对能否满足要求，不擅自换模或切换计费渠道。未指定模型时按该镜头最需要保留的细节选择。

| 镜头和优先级 | Flow 选项与 `gflow video i2v --model` | 首尾帧限制 | 每条估算 |
| --- | --- | --- | --- |
| 雨景、灯光、环境循环、简单日常动作、低成本试镜 | Veo 3.1 Lite · `veo-lite` | 4、6、8 秒，720p | Ultra 5 分，其他账号 10 分 |
| 同类镜头批量出候选，能接受排队 | Veo 3.1 Lite 低优先级 · `veo-lite-lp` | 同上，同一模型的低优先级队列 | 仅符合条件的 Ultra 20x 订阅者或家庭方案管理员可用，界面确认 0 分才按免费估算 |
| 角色黑化、细微表情、人物一致性要求高的动作、高光 CG、宣传片 | Omni Flash 1.2 · `omni-1.2-flash`（别名 `omni-1.2`） | 当前 CLI 带尾帧时 3～10 秒，按整秒选，360p 或 720p | 360p 每秒 1 分，720p 每秒 3 分。8 秒 720p 为 24 分 |

画面要求与成本冲突时，先按用户明确的限制筛选。按单条报价乘以条数，分开列出备选方案。例如 3 条 8 秒 720p 的候选，Ultra 普通 Lite 预计 15 分，Omni 预计 72 分。低优先级不可用时不自动改走收费队列。双帧镜头超过 10 秒时可建议用共享中间帧分段，逐段估算，不能省略尾帧或擅自增加提交数。

以上为 2026-12-27 的 [Flow 功能说明](https://support.google.com/flow/answer/16352836?hl=en)、[积分规则](https://support.google.com/flow/answer/16526234?hl=en)与 gflow-cli 0.123.0 的交集。用 `gflow models list --json` 看模型及别名，`gflow video i2v --help` 看当前双帧参数。`provenance.source=static` 只代表本地清单。账号可用性和扣分以当前 Flow 选项与报价为准。标明哪些只是参数校验，哪些已实际出片。

## 每段都要有两幅输入图

1. 从前一镜取离场画面，从后一镜取接入画面。用 [agy-assets 的离线预览](../SKILL.md#视频双帧预览与-agy-提交)核对工作区内两张静图的格式、尺寸和比例。循环时可将同一文件明确指定两次。逐一打开检查顺序、主体、机位与光线。
2. 核对所用视频模型和模式确实支持分别接收两端图像。分别读取并提交两张实际图片，保留两端输入预览或工具调用中对应的图片凭据。单张首图、文字中的路径、拼图、风格参考、人物基准图和生成后补帧都不能替代这个步骤。工具不支持、缺图或任一图不可读，就不要调用生成模型。
3. 只用 agy 时，先用 `python3 "$AGY_ASSETS" check` 确认有 `generate_video` 工具。`agy models` 列出对话模型，脚本的 `--model` 也只选对话模型，不能指定 Veo 或 Omni。脚本只委派任务，不上传视频输入图。`submitted` 表示发出委派，`needs_verification` 表示收到回复。核对实际工具调用或任务详情后才可确认双帧交付。无法核实时保留“待核实”，不重发。

## 通过 gflow 交接

[`gflow-cli`](https://github.com/ffroliva/gflow-cli) 是第三方工具，有代理时可由 CLI 启动 Chrome 操作 Flow。只查方法不启动登录。已配置代理的环境按需为本次命令设置 `HTTP_PROXY`、`HTTPS_PROXY` 和 `GFLOW_CLI_BROWSER_PROXY`，使用用户已有的代理。需要核对账号时使用同一配置的 `gflow auth status` 和 `gflow credits user --json`。

以下只在本地解析参数，检查 `params.model` 及 `initial_frame`、`end_frame` 的 SHA-256 与原图顺序。不要把请求键当成上传回执。`--max-credits 0` 仍可能提交零价任务，不能代替 `request-key`。

```sh
gflow request-key --json -- video i2v \
  --initial-frame assets/backgrounds/bg_cafe_morning.jpg \
  --end-frame assets/backgrounds/bg_cafe_night.jpg \
  --model veo-lite --aspect 16:9 --count 1 \
  '四号桌固定机位，日光渐暗，雨幕出现，暖灯亮稳。无人、无字、无配乐。'
```

- 确认两张图均获准上传、用户授权本次生成后，用 `gflow -v video i2v` 传入核对后的参数，加 `--json` 并指定独立的 `--out-file`。Omni 可按需加 `--duration 8 --resolution 720p`。Lite 不传 `--resolution`。若 CLI 未识别时长控件，仅在允许默认时长时省略 `--duration`，下载后实测。严格指定时长时不要静默改用默认值。
- 设有积分上限时使用 `--max-credits`，报价不可核实或超限就停。若新版界面提示费用无法预估，只有本次明确接受未定价消耗时才为该命令设置 `GFLOW_CLI_AGENT_CENTRIC_COMPOSER=1`，不持久开启。
- 留存两端原图与输入凭据。浏览器路径核对 `migrated.frame_bound` 的 `Start`、`End` 和各自的 `media_id`，关联任务 ID、输出文件与实际扣点，去除账号、凭据及临时链接。提交结果不明时先查原任务和余额，不重复提交。

## 使用 Flow 网页时

1. 用户允许网页操作时，打开 [Google Flow](https://flow.google.com/)，核对账号、余额和选型。按[帧输入说明](https://support.google.com/flow/answer/16353334?hl=en)选择 Frames 或新版 `/animate`，把获准上传的两张实图分别放入开始帧和结束帧。切换模型、模式或比例后复查缩略图与顺序。
2. 核对画面提示、秒数、分辨率、条数和总价。预算不足或模型不匹配就停。已授权时提交一次。超时先检查原任务和点数记录。下载原件，记录规格和可确认的消耗。

## 镜头验收

按“固定内容 → 唯一主要动作 → 镜头运动 → 结尾状态”组织提示词。解码交付片，将首帧、尾帧分别与两张输入图比较，核对主体比例、五官与背景直线。检查中段的手部、道具数量、遮挡和亮度跳变。与前后镜连放，循环素材另比对接缝。核对音轨、字幕和水印是否符合交付要求。
