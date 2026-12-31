# grok_howl_v1 · 格洛克希娅 · 你还真信了

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c01_n078game4、c07_d15c_05 看到七张转椅后。d15c_x_03 贝斯仍在琴包里，来路的羞赧段不提前大笑。仅同装实体，远端及 CG 不用。
- 画面 黑红机车原装、两翼。笑得眼睛都闭上，张口笑稍后仰，用手背抹眼角。无斧无武器和琴。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/grok/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/grok/grok_howl_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/grok/grok_howl_v1.png) 与 [WebP](../../../assets/characters/grok/grok_howl_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `grok_base_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-GRK-20](../cast-editions.json)和原稿 `.raw_assets/characters/grok_howl_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-grok.jpg)第三行。肩头仰开，双眼闭紧露出虎牙，右手食指抹去眼角笑出来的泪，左手撑住腰侧，双翼外展。`n078game4` 笑场和 `d15c_05` 掀开签后方可用，手在眼角，琴和兵器都留在画外。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (708, 589)，双格式轮廓差 0.132%。按倍率 0.885、眼位 y = 353 试排，关键部位距对白框上沿 y = 630 留 146 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第三行](../../../studio/cast/gesture-grok.jpg)已独立复核，仰头笑与抹泪的手清楚。
- 接入 1.2.5-month · 共 13 拍，如 `c01_n078game4`、`c06_n230`、`c07_fe_b04`。
- 变更 2026-12-30 13:41 +0800 · 角色组 expressions 对照来路和琴颈所在的位置，注明双手重新空出的时点。
