# grok_casual_laugh_v1 · 格洛克希娅 · 笑到直不起腰

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c03_n705、c04_n018。对白提到的琴颈由白璃托住，格洛克希娅两手腾空才用，勿接到本人背琴的镜头里。仅同装实体，远端及 CG 不用。
- 画面 外出常服，与 casual 同装。大笑弯腰，一只手在脸前挡不住笑，一手捂肚子。无斧无琴。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/grok/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/grok/grok_casual_laugh_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/grok/grok_casual_laugh_v1.png) 与 [WebP](../../../assets/characters/grok/grok_casual_laugh_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `grok_base_v1`、`grok_casual_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-GRK-18](../cast-editions.json)和原稿 `.raw_assets/characters/grok_casual_laugh_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-grok.jpg)第一行。弯下腰笑出泪来，右手遮不住笑，左手紧按肚子，双翼张开，袖袋在画面左侧，交叉纹在右。`n705` 拿修电脑打趣，`n018` 白璃托住琴颈才笑得往下滑。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (688, 752)，双格式轮廓差 0.067%。按倍率 0.435、眼位 y = 202 试排，关键部位距对白框上沿 y = 630 留 191 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第一行](../../../studio/cast/gesture-grok.jpg)已独立复核，俯身捂肚子笑的姿势清楚，袖袋与交叉纹位置正确。
- 接入 1.2.5-month · `c03_n705`、`c04_n018`。
- 变更 2026-12-30 13:41 +0800 · 角色组 expressions 对照来路和琴颈所在的位置，注明双手重新空出的时点。
