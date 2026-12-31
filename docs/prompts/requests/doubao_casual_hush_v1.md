# doubao_casual_hush_v1 · 窦暖 · 唔，您先

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 14:04 +0800
- 来源 主对话 · 1.2.4-month 的 c09_n607。只在物件和动作发生的拍子挂，同一场其他动作回用合适差分。
- 画面 驼色外套和长袖便装，另一头围巾尚未搭在他肩上。用一只手把围巾拉到唇上，另一手压住尾端，眼睛睁大，发现自己抢了话。与 n967 两人共围后双手捂嘴分开。
- 复用 已查[基准](../../../assets/characters/doubao/doubao_base_v1.png)及[拍次](../web-neighbors.md)。沿用本人的脸、配色和配饰，日常持物随场次调整。
- 目标 透明人物层一张，assets/characters/doubao/doubao_casual_hush_v1.{png,webp}。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背与清边，核对手指、眼线、持物和双格式，黑白底、实景与字幕试排。身份信息不出画。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/doubao/doubao_casual_hush_v1.png) 和 [WebP](../../../assets/characters/doubao/doubao_casual_hush_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `doubao_base_v1`、`doubao_casual_share_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../neighbor-poses.json)按 `doubao_casual_hush` 查找，原稿留在 `.raw_assets/characters/doubao_casual_hush_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/neighbor-doubao.jpg)第一行。驼色长风衣和乳白针织袖口。双眼睁大，右手拉红围巾遮住嘴，左手按住另一头。
  - [双格式与遮挡检查](../../../tools/web-staging/check-neighbors.mjs)通过。成图眼位 (643, 601)，动作取样点 (801, 995)。倍率 0.637、眼位 y = 353，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.027%。
- 复核 主对话（/root） · 2026-12-30 · 通过。逐张对照[试排第一行](../../../studio/cast/neighbor-doubao.jpg)与黑底全身图，并复跑 [check-neighbors.mjs](../../../tools/web-staging/check-neighbors.mjs)。长风衣便装，拿红围巾掩嘴的动作明确。
- 接入 1.2.5-month · `c09_n607`。
- 变更 —
