# cafe_lin_free_v1 · 小林 · 腾张桌子

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 14:04 +0800
- 来源 主对话 · 1.2.4-month 的 c05_fe_end001 后及无相册的店内交谈。只在物件和动作发生的拍子挂，同一场其他动作回用合适差分。
- 画面 放下照片和相册，伸出一只手，把桌面让给客人，袖口往上提，神情热心。
- 复用 已查[基准](../../../assets/characters/cafe-staff/cafe_lin_base_v1.png)及[拍次](../web-neighbors.md)。沿用本人的脸、配色和配饰，日常持物随场次调整。
- 目标 透明人物层一张，assets/characters/cafe-staff/cafe_lin_free_v1.{png,webp}。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背与清边，核对手指、眼线、持物和双格式，黑白底、实景与字幕试排。身份信息不出画。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/cafe-staff/cafe_lin_free_v1.png) 和 [WebP](../../../assets/characters/cafe-staff/cafe_lin_free_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `cafe_lin_base_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../neighbor-poses.json)按 `cafe_lin_free` 查找，原稿留在 `.raw_assets/characters/cafe_lin_free_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/neighbor-cafe_lin.jpg)第二行。左手提起右袖口，右掌向画左摊开让座，胸前只有校牌。
  - [双格式与遮挡检查](../../../tools/web-staging/check-neighbors.mjs)通过。成图眼位 (799, 616)，动作取样点 (659, 1173)。倍率 0.549、眼位 y = 202，取样点比对白框上沿 y = 630 高 122 像素，双格式轮廓差 0.102%。
- 复核 主对话（/root） · 2026-12-30 · 通过。逐张对照[试排第二行](../../../studio/cast/neighbor-cafe_lin.jpg)与黑底全身图，并复跑 [check-neighbors.mjs](../../../tools/web-staging/check-neighbors.mjs)。空手挽袖让座，和持样书的姿势区分清楚。
- 接入 1.2.5-month · 共 19 拍，如 `c05_l063`、`c05_f097`、`c09_n816`。
- 变更 —
