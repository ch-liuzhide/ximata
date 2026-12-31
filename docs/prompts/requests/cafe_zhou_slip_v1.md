# cafe_zhou_slip_v1 · 老周 · 收据背面

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 14:04 +0800
- 来源 主对话 · 1.2.4-month 的 c07_l26a_03、c05_l094 同场。只在物件和动作发生的拍子挂，同一场其他动作回用合适差分。
- 画面 一只手捏住白色小收据的边角往前递，另一只手捏铅笔。仍在围裙里，收据不要有字。
- 复用 已查[基准](../../../assets/characters/cafe-staff/cafe_zhou_base_v1.png)及[拍次](../web-neighbors.md)。沿用本人的脸、配色和配饰，日常持物随场次调整。
- 目标 透明人物层一张，assets/characters/cafe-staff/cafe_zhou_slip_v1.{png,webp}。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背与清边，核对手指、眼线、持物和双格式，黑白底、实景与字幕试排。身份信息不出画。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/cafe-staff/cafe_zhou_slip_v1.png) 和 [WebP](../../../assets/characters/cafe-staff/cafe_zhou_slip_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `cafe_zhou_base_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../neighbor-poses.json)按 `cafe_zhou_slip` 查找，原稿留在 `.raw_assets/characters/cafe_zhou_slip_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/neighbor-cafe_zhou.jpg)第二行。右手捏住收据一角，左手递出金属自动铅笔，纸张朝外的一面空白。
  - [双格式与遮挡检查](../../../tools/web-staging/check-neighbors.mjs)通过。成图眼位 (628, 514)，动作取样点 (879, 1184)。倍率 0.549、眼位 y = 202，取样点比对白框上沿 y = 630 高 60 像素，双格式轮廓差 0.025%。
- 复核 主对话（/root） · 2026-12-30 · 通过。逐张对照[试排第二行](../../../studio/cast/neighbor-cafe_zhou.jpg)与黑底全身图，并复跑 [check-neighbors.mjs](../../../tools/web-staging/check-neighbors.mjs)。收据和笔清楚，手里没有水壶。
- 接入 1.2.5-month · 共 13 拍，如 `c03_n451`、`c06_n666`、`c09_n814`。
- 变更 2026-12-30 14:08 +0800 · 角色组 expressions 与主对话核对后调整。第五章在 l096 拔掉笔帽后、f127 推纸笔时才递收据。l094 听客人说话，改用 `cafe_zhou_listen_v1`。耳机和录音里只有声音时不出镜。金属自动铅笔只画拔帽后。
