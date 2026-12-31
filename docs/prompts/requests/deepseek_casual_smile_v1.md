# deepseek_casual_smile_v1 · 沈浔 · 小沈选对了

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c06_n177、n211、near_taste、d19_more。站在另一边、没拿到物品或没有这次邀请时排除。仅同装实体，远端及 CG 不用。
- 画面 外出背带裤便装，不持物，两只手轻握到胸口，惊喜得眯起眼，尾巴翘起来。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/deepseek/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/deepseek/deepseek_casual_smile_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/deepseek/deepseek_casual_smile_v1.png) 与 [WebP](../../../assets/characters/deepseek/deepseek_casual_smile_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `deepseek_base_v1`、`deepseek_casual_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-DS-19](../cast-editions.json)和原稿 `.raw_assets/characters/deepseek_casual_smile_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-deepseek.jpg)第二行。双手握成小拳缩到下巴旁，耸肩笑弯两眼，尾巴跟着翘到肩高。仅在手中已空的欢喜反应使用，手里仍有一节藕时留原 `lotus`。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (619, 679)，双格式轮廓差 0.061%。按倍率 0.885、眼位 y = 353 试排，关键部位距对白框上沿 y = 630 留 46 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第二行](../../../studio/cast/gesture-deepseek.jpg)已独立复核，眼睛笑弯、手和尾巴翘起的动作在小屏清楚。
- 接入 1.2.5-month · `c06_n177`、`c06_near_taste`、`c06_n211`。
- 变更 —
