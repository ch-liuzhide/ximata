# rider_qiang_ask_v1 · 阿强 · 画瘦没

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 14:04 +0800
- 来源 主对话 · 1.2.4-month 的 c09_n185_order、n186、c07_fe_m06。只在物件和动作发生的拍子挂，同一场其他动作回用合适差分。
- 画面 原衣，同一道斜杠黄盔。站稳后侧过头看人，手在头盔边停一下，笑着问对方，没拿奶茶。
- 复用 已查[基准](../../../assets/characters/rider-qiang/rider_qiang_base_v1.png)及[拍次](../web-neighbors.md)。沿用本人的脸、配色和配饰，日常持物随场次调整。
- 目标 透明人物层一张，assets/characters/rider-qiang/rider_qiang_ask_v1.{png,webp}。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背与清边，核对手指、眼线、持物和双格式，黑白底、实景与字幕试排。身份信息不出画。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/rider-qiang/rider_qiang_ask_v1.png) 和 [WebP](../../../assets/characters/rider-qiang/rider_qiang_ask_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `rider_qiang_base_v1`、`rider_qiang_order_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../neighbor-poses.json)按 `rider_qiang_ask` 查找，原稿留在 `.raw_assets/characters/rider_qiang_ask_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/neighbor-rider_qiang.jpg)第二行。眼看画右，笑着抬手。指尖停在右耳旁，离黄盔的斜刮痕只差一点。
  - [双格式与遮挡检查](../../../tools/web-staging/check-neighbors.mjs)通过。成图眼位 (845, 601)，动作取样点 (432, 833)。倍率 0.885、眼位 y = 353，取样点比对白框上沿 y = 630 高 72 像素，双格式轮廓差 0.041%。
- 复核 主对话（/root） · 2026-12-30 · 通过。逐张对照[试排第二行](../../../studio/cast/neighbor-rider_qiang.jpg)与黑底全身图，并复跑 [check-neighbors.mjs](../../../tools/web-staging/check-neighbors.mjs)。同一侧斜痕清楚，手在碰到头盔之前停住，没拿奶茶袋。
- 接入 1.2.5-month · `c07_fe_m06`、`c09_n185_order`、`c09_n186`。
- 变更 —
