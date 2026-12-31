# qwen_rinse_v1 · 苏千问 · 擦掉六点

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 17:10 +0800
- 来源 1.2.4-month · [日常与试胆夜](../web-playful.md) · c08_d30_05_meal 水池边，衣袖挽起来时，出门之后不用。
- 画面 汉服大袖挽起，两只手彼此擦着手背，手上和指缝有一点白色的洗洁精泡沫与细小水珠，像要把手背的墨迹搓掉，低头温柔地偷笑。不持杯扇，不烙字。
- 复用 已查[本人原装](../../../assets/characters/qwen/qwen_base_v1.png)、[现有立绘](../../../studio/cast/catalog.json)与[近景手势](../moment-poses.json)，持物与表演需另绘。
- 目标 透明人物层 assets/characters/qwen/qwen_rinse_v1.{png,webp}。
- 验收要求 手指和物件清楚，动作与眼神呼应，原装与前后镜次连续。isnet-anime 去背清边，黑白底和实景试排，双格式。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/qwen/qwen_rinse_v1.png) 和 [WebP](../../../assets/characters/qwen/qwen_rinse_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `qwen_base_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `qwen_rinse` 查找，原稿留在 `.raw_assets/characters/qwen_rinse_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/moment-playful-qwen.jpg)第三行。她挽起两只袖子，低着头笑，左手指腹轻轻搓着右手背，泡沫已经快散了。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (727, 720)，动作取样点 (860, 1205)。单人试排倍率 0.692、眼位 y = 268，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.057%。
- 复核 主对话（/root） · 2026-12-30 · 美术交付经独立复核通过。挽袖洗手，泡沫和手背动作清楚。黑白底、实景试排及双格式检查通过。
- 接入 1.2.5-month · `c08_d30_05_meal`。
- 变更 —
