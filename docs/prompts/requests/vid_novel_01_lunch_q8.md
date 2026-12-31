# vid_novel_01_lunch_q8 · 食堂同桌 · 本地 Q8 试拍

- 状态 **已取消**
- 岗位 wandan_scenes · 认领人 主对话 · 认领时间 2026-12-29 09:00 UTC · [试拍方案](../../plans/42-novel-mlx-motion.md)
- 范围变更 2026-12-29 09:39 UTC，用户明确只需[工作流设计](../../plans/44-novel-video-workflow.md)，剧本后续会调整。终止继续制作，保留已经生成的技术样本。已核对游戏和其他分场没有引用本单。没有待执行的补拍。
- 来源 原试验选取《ai 美女包围我》第一章夹小排、护餐盘的双人镜头。N01 · T10、T11、T12，限独立视频样片。原[第一章](vid_novel_01_dinner.md)与[食堂原画](novel_01_lunch.md)仅作来源。沿用窗边桌、工牌和衣装，不改设定、不接入游戏。
- 画面 周五午间，男主深蓝长袖、黑框眼镜，始终在左。右侧浅蓝短袖的同事用右手控制唯一一双木筷，左手留在黑色手机上。T10 从三块小排中夹走右端一块，T11 将它放在右侧白米饭上，T12 空筷退开，男主把剩两块的餐盘护回来。无人吃面。无 AI 登场。
- 双帧 [食堂同桌 A10a、A11、A12、A13](../../../.raw_assets/novel-video-01/table/README.md)依序接力。原片归档的 1920 × 1080 两端实图逐镜重新核对并分别绑定模型。两端都须在启动前确定。
- 验收 只用本地 LTX-2.5 Q8。保留三次生成全长及提交记录。成片按原时间 43、30、52 帧，核对两处接缝、数量、筷尖、视线及护盘动作。1920 × 1080、24 fps、H.264、yuv420p。另看去掉声音能否读懂。
- 首轮输入 [T10](../../../.raw_assets/novel-mlx-motion/q8/T10-lunch/submit.json) · [T11](../../../.raw_assets/novel-mlx-motion/q8/T11-lunch/submit.json) · [T12](../../../.raw_assets/novel-mlx-motion/q8/T12-lunch/submit.json)。三次均校验实图、源图及启动命令。第一张作为第 0 帧替换输入，第二张作为末帧引导，均为强度 1。两张衔接图按 SHA-256 比对。
- 首轮观察 T10 盘内三块变两块，右端留酱痕。T11 落饭后数量正确。接点两侧肉块位置相差约 1 像素，随后再上提约 66 像素。补试保持原机位及起止图，检查连续动作和筷身形状。
- 首轮样片 [139 帧原提示词全长](../../../novel/video/第一章-Q8午餐/首轮原提示词-Q8无声.mp4) · [提交与完整性](../../../.raw_assets/novel-mlx-motion/q8/lunch-cut/first.json) · [初剪](../../../.raw_assets/novel-mlx-motion/q8/lunch-cut/first-voiced.mp4) · [初剪取帧](../../../.raw_assets/novel-mlx-motion/q8/lunch-cut/first-cut.json)。T12 原始 F24–26 在拉盘时镜框和眼睛变糊，首轮试剪避开三帧，造成动作偏急。
- 补试 [T10 延长到 65 帧](../../../.raw_assets/novel-mlx-motion/q8/T10-lunch-b/submit.json)，抬起后回落幅度约 4 像素。保留同事先夹走、男主随后反应的顺序。[T11 改为 49 帧](../../../.raw_assets/novel-mlx-motion/q8/T11-lunch-c/submit.json)，末帧筷子重影，不能整段进入试剪。[T12 补试提交](../../../.raw_assets/novel-mlx-motion/q8/T12-lunch-d/submit.json)按 73 帧另加两个模型关键帧配置，已中止，无成片。排队中的 T11 短版已取消，未提交模型。
- 交付 仅作技术试验记录，未定剪。
- 复核 未进入正式素材验收。
- 接入 无。
