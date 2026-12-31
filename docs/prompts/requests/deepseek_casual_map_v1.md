# deepseek_casual_map_v1 · 沈浔 · 把地图折个角

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c06_n213、d19_menu。站在另一边、没拿到物品或没有这次邀请时排除。仅同装实体，远端及 CG 不用。
- 画面 外出背带裤便装，拿一张摊开的浅色折页地图，露出一点画过的彩色路线。视线从纸上偷偷挪向他。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/deepseek/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/deepseek/deepseek_casual_map_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/deepseek/deepseek_casual_map_v1.png) 与 [WebP](../../../assets/characters/deepseek/deepseek_casual_map_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `deepseek_base_v1`、`deepseek_casual_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-DS-18](../cast-editions.json)和原稿 `.raw_assets/characters/deepseek_casual_map_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-deepseek.jpg)第一行。身子斜探过来，双手捏住摊开的浅色折页，橘蓝两段路连着，地图一角折出空白，悄悄抬眼问。用在 `n213` 玩家已借过笔到 `d19_menu` 询问的瞬间。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (597, 697)，双格式轮廓差 0.087%。按倍率 0.574、眼位 y = 353 试排，关键部位距对白框上沿 y = 630 留 26 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第一行](../../../studio/cast/gesture-deepseek.jpg)已独立复核，折角、目光和手中地图在小屏清楚。
- 接入 1.2.5-month · 共 6 拍，如 `c06_n213`、`c06_d19_pair1`、`c06_d19_pair3`。
- 变更 —
