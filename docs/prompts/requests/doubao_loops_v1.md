# doubao_loops_v1 · 窦暖 · 接一下活扣

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 14:04 +0800
- 来源 主对话 · 1.2.4-month 的 c09_n366–369。只在物件和动作发生的拍子挂，同一场其他动作回用合适差分。
- 画面 米色短袖原装，没围围巾，灰蓝沙发边焦急举起两手，分开的指头上各有红色粗毛线环，未织完的围巾一端下垂过腰。两只手均五指，红毛线球已经用完，无针、无书。
- 复用 已查[基准](../../../assets/characters/doubao/doubao_base_v1.png)及[拍次](../web-neighbors.md)。沿用本人的脸、配色和配饰，日常持物随场次调整。
- 目标 透明人物层一张，assets/characters/doubao/doubao_loops_v1.{png,webp}。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背与清边，核对手指、眼线、持物和双格式，黑白底、实景与字幕试排。身份信息不出画。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/doubao/doubao_loops_v1.png) 和 [WebP](../../../assets/characters/doubao/doubao_loops_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `doubao_base_v1`、`doubao_emptyhand_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../neighbor-poses.json)按 `doubao_loops` 查找，原稿留在 `.raw_assets/characters/doubao_loops_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/neighbor-doubao.jpg)第二行。米色短袖原装，颈间无围巾。十指摊开，各绷一个红线圈，下面连着未织完的麻花围巾。
  - [双格式与遮挡检查](../../../tools/web-staging/check-neighbors.mjs)通过。成图眼位 (659, 563)，动作取样点 (671, 1197)。倍率 0.549、眼位 y = 202，取样点比对白框上沿 y = 630 高 80 像素，双格式轮廓差 0.019%。
- 复核 主对话（/root） · 2026-12-30 · 通过。逐张对照[试排第二行](../../../studio/cast/neighbor-doubao.jpg)与黑底全身图，并复跑 [check-neighbors.mjs](../../../tools/web-staging/check-neighbors.mjs)。原装短袖，十指和毛线环清楚，颈间没有围巾。
- 接入 1.2.5-month · `c09_n366`、`c09_n367`、`c09_n368`、`c09_n369`。
- 变更 —
