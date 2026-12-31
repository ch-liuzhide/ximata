# film_li_align_v1 · 老李 · 赶出气泡

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 14:04 +0800
- 来源 主对话 · 1.2.4-month 的 c05_n172、n177–180，c02_n054。只在物件和动作发生的拍子挂，同一场其他动作回用合适差分。
- 画面 保护膜实际贴上手机。镜片还在额头，斜视手中横握的深色手机，牛角刮板顺边抹过去，动作在胸前，不抬着布。
- 复用 已查[基准](../../../assets/characters/film-li/film_li_base_v1.png)及[拍次](../web-neighbors.md)。沿用本人的脸、配色和配饰，日常持物随场次调整。
- 目标 透明人物层一张，assets/characters/film-li/film_li_align_v1.{png,webp}。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背与清边，核对手指、眼线、持物和双格式，黑白底、实景与字幕试排。身份信息不出画。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/film-li/film_li_align_v1.png) 和 [WebP](../../../assets/characters/film-li/film_li_align_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `film_li_base_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../neighbor-poses.json)按 `film_li_align` 查找，原稿留在 `.raw_assets/characters/film_li_align_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/neighbor-film_li.jpg)第二行。低头朝画右，右手捏牛角刮板贴上横握手机，屏幕只反光。
  - [双格式与遮挡检查](../../../tools/web-staging/check-neighbors.mjs)通过。成图眼位 (810, 686)，动作取样点 (892, 1115)。倍率 0.585、眼位 y = 353，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.023%。
- 复核 主对话（/root） · 2026-12-30 · 通过。逐张对照[试排第二行](../../../studio/cast/neighbor-film_li.jpg)与黑底全身图，并复跑 [check-neighbors.mjs](../../../tools/web-staging/check-neighbors.mjs)。刮板压在横握的手机上，放大镜和工服方补保留。
- 接入 1.2.5-month · 共 11 拍，如 `c02_n054`、`c05_n175`、`c05_n180`。
- 变更 —
