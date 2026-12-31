# qwen_twotea_v1 · 苏千问 · 两杯都举高些

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 17:10 +0800
- 来源 1.2.4-month · [日常与试胆夜](../web-playful.md) · c08_te_06 及 tes_06，紧接上一次和下一次出现的茶饮。
- 画面 抬起两手，一手一杯相同的透明盖外带茶杯。像在灯下辨认茶杯上的小字，两杯在胸口略有高低，眼神俏皮。杯、吊坠要对照本人 base 与同一段原画；不要扇子或可读文字。
- 复用 已查[本人原装](../../../assets/characters/qwen/qwen_base_v1.png)、[现有立绘](../../../studio/cast/catalog.json)与[近景手势](../moment-poses.json)，持物与表演需另绘。
- 目标 透明人物层 assets/characters/qwen/qwen_twotea_v1.{png,webp}。
- 验收要求 手指和物件清楚，动作与眼神呼应，原装与前后镜次连续。isnet-anime 去背清边，黑白底和实景试排，双格式。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/qwen/qwen_twotea_v1.png) 和 [WebP](../../../assets/characters/qwen/qwen_twotea_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `qwen_base_v1`、`cg_qwen_osmanthus_tea` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `qwen_twotea` 查找，原稿留在 `.raw_assets/characters/qwen_twotea_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/moment-playful-qwen.jpg)第二行。她歪头读右手那杯的杯套，左手另一杯稍低。两杯都有透明圆顶盖、深色吸管和白底青花莲纹杯套。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (688, 694)，动作取样点 (899, 1148)。单人试排倍率 0.739、眼位 y = 268，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.138%。
- 复核 主对话（/root） · 2026-12-30 · 美术交付经独立复核通过。两杯的透明盖、深色吸管与青花杯套都清楚。黑白底、实景试排及双格式检查通过。
- 接入 1.2.5-month · `c08_te_06`、`c08_tes_06`。
- 变更 2026-12-30 初次去背后拱盖仍带底色。按杯边实测底色还原半透明，暗色吸管和青花杯套保留实色。
