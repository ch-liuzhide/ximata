# bg_1704_last_meatball_night · 最后一颗丸子 · 停住

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 场景与演出组 supper · 认领时间 2026-12-30 16:14 +08:00
- 来源 1.2.4-month · sc_c01_p11 · c01_n017a · 只在选煮面以后，c01_n017a_water 的厨房切回桌边，下一拍 c01_n017a_spoon 先听见窦暖
- 画面 同一张餐车和房里夜景。画左后空的蓝边奶白锅。近处一只蓝边白瓷碗，少量汤，最后一颗冒气的牛肉丸。桌上两根筷子，右侧一把银勺。和 cg_doubao_splash 物件与主光要衔接。桌沿可被字幕遮，丸子必须能看清。不得有手、人或眼镜，不提前看见窦暖。
- 复用 [煮面机位](../../../assets/backgrounds/bg_1704_supper_night.jpg)、[溅汤](../../../assets/cg/cg_doubao_splash.jpg)。已有餐车计时器、满锅面及贴条与剧本不符。对照[空间与视线](../../design/locations/spatial.md)。
- 目标 高 · 1920 × 1080 · assets/backgrounds/bg_1704_last_meatball_night.{jpg,webp}
- 验收要求 同短片末帧，双轨 RGB。核对台词与物件遮挡。
- 交付 2026-12-30 · 1704 的 `supper` 机位配 `lastMeatball` 布景。第 47 帧原始曝光交付 [JPG](../../../assets/backgrounds/bg_1704_last_meatball_night.jpg) 与 [WebP](../../../assets/backgrounds/bg_1704_last_meatball_night.webp)，均为 1920 × 1080 RGB。与视频末帧逐通道平均绝对误差为 1.399 和 1.474，碗底到 y=684，勺柄到 y=662。[镜位与试排](../web-tabletop.md)
- 复核 2026-12-30 · 独立验收组 wandan_qa（`/root/review_camera`）· `1.2.4-month` · 通过。空锅、双筷、右侧银勺与单颗丸子清楚，旁白未遮碗和丸子。视频尾帧对 JPG 和 WebP 的平均绝对误差分别为 1.399 和 1.474。
- 接入 Web 已验证。离线 Chrome 159 标准和紧凑布局，煮面从 `c01_n017a_water` 切到 `c01_n017a`，`c01_n017a_spoon` 回主屏，`c01_n017a1` 认出丸子，`c01_n017a2` 红格撤人，`c01_n017a3` 才溅汤。实点外卖 `c01_n017b`、下楼 `c01_n017c` 均未出此图。
- 变更 —
