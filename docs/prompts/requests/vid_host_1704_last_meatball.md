# vid_host_1704_last_meatball · 最后一颗丸子 · 热气

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 场景与演出组 supper · 认领时间 2026-12-30 16:14 +08:00
- 来源 1.2.4-month · sc_c01_p11 · c01_n017a，仅选煮面后。c01_n017a_water 和 n017a_spoon 之间，正常/跳过/失败均落 bg_1704_last_meatball_night
- 画面 约两秒完成从空锅、放下的筷子轻轻停到最后一颗冒气的丸子上的运动。现有 1704 三维布景和材质，真实镜头调度和热气，唇语与文字都不进视频。
- 复用 [盛满餐车](../../../assets/backgrounds/bg_1704_supper_night.jpg)、[溅汤](../../../assets/cg/cg_doubao_splash.jpg)、[视频交接](../04-cg-and-motion-videos.md)。现有片尾的贴条、定时器与这时吃完了不符。对照[空间与视线](../../design/locations/spatial.md)。
- 目标 高 · 1920 × 1080 · assets/videos/vid_host_1704_last_meatball.mp4
- 验收要求 无缝落到静帧，字幕前能读懂意图，1920 × 1080、24 fps、H.264、yuv420p、无音轨 MP4。核对台词与物件遮挡。
- 交付 2026-12-30 · [MP4](../../../assets/videos/vid_host_1704_last_meatball.mp4) · 本地三维运镜，2.000 秒，48 帧，1920 × 1080，24 fps，H.264 High，yuv420p，BT.709，无音轨。解码全片，逐帧对照物件与热气，碗底最低到 y=687，末帧与双轨静帧共用同次曝光。见[视频交接单与首中尾](../web-tabletop.md#视频交接单)及[机位文件](../../../studio/scenes/1704/examples/last_meatball.json)。
- 复核 2026-12-30 · 独立验收组 wandan_qa（`/root/review_camera`）· `1.2.4-month` · 通过。实际解码 48 帧，2 秒，24 fps，H.264 High，yuv420p，BT.709，无音轨。第 0、24、47 帧与对应 JPG 的平均绝对误差依次为 1.451、1.306、1.399。
- 接入 Web 已验证。离线 Chrome 159 标准和紧凑布局，煮面后正常播放、播放到 0.53 秒跳过、关闭动效、加载失败均落在 `c01_n017a` 的 `bg_1704_last_meatball_night`，手动推进才到 `c01_n017a_spoon`。实点外卖、下楼均未触发短片。
- 变更 —
