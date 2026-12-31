# cg_qwen_glance · 绕了两圈

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 finales（第一晚特写） · 认领时间 2026-12-30 12:39 UTC+8
- 来源 主对话 · 用户授权的 动作与分场 · 1.2.3-month。c01_n019b_map
- 画面 苏千问已经坐到右侧，偏头偷瞄视角里的我，帽檐瓷珠微垂，前景手上手机，屏幕是无字的街区简图与配送电驴，未见餐或杯。 参照[分镜与配方](../web-actions.md)。
- 复用 已查[现有素材](../../../assets/cg/)、[空间定位](../../design/locations/spatial.md)与[分场](../scenes.json)。人物基准照锁定脸、发、服饰。原立绘无法交代此动作。缺件由原场景承接。
- 目标 高 · 一张 1920 × 1080，assets/cg/cg_qwen_glance.{jpg,webp}。
- 验收要求 手部与物件有依据，窗与门方向、光线和时段正确，字幕区不遮主要动作，去掉文字与非现场人员。核对原图、双格式与实际播放。
- 交付 finales · 内置 imagegen 原画 `.raw_assets/web-cg/cg_qwen_glance.png`，经 `node tools/web/plates.mjs` 同源导出 [JPG](../../../assets/cg/cg_qwen_glance.jpg) 和 [WebP](../../../assets/cg/cg_qwen_glance.webp)。核对全图、两份 1920 × 1080 RGB 与 420 × 236 缩图。坐下后她从画面右侧偏头偷看，瓷珠自然下垂。左手上地图只有色块、路线和小电驴，手指未盖图标，未见茶杯、餐盒或书。电驴约 (425,462)，两眼约 (1185,369)、(1360,323)，留出彼此之间的视线。
- 复核 主对话 · 2026-12-30 · 通过。地图、配送图标和她的视线清楚。
- 接入 1.2.5-month · `c01_n019b_map`。
- 变更 —
