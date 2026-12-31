# grok_casual_interested_v1 · 格洛克希娅 · 凑过来听

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c04_n265 搬完凳子、n266 等人就座，c06_n383 至 n385 结束录音的近谈。正在落笔或弹琴时不使用。仅同装实体，远端及 CG 不用。
- 画面 外出常服，歪头前倾，抱臂，眉梢抬起，半信半疑又好奇。手里不添物件。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/grok/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/grok/grok_casual_interested_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/grok/grok_casual_interested_v1.png) 与 [WebP](../../../assets/characters/grok/grok_casual_interested_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `grok_base_v1`、`grok_casual_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-GRK-19](../cast-editions.json)和原稿 `.raw_assets/characters/grok_casual_interested_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-grok.jpg)第二行。双臂抱在胸前，撇过眼睛斜瞧画面右侧，微张嘴凑近听。袖袋和交叉纹仍分列画面左、右两侧。瞳孔朝画面右侧，给她放在听者左边。双臂只在放下手里东西后交叠。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (738, 641)，双格式轮廓差 0.083%。按倍率 0.503、眼位 y = 202 试排，关键部位距对白框上沿 y = 630 留 83 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第二行](../../../studio/cast/gesture-grok.jpg)已独立复核，抱臂斜看的一眼明确，按说话对象方向排位。
- 接入 1.2.5-month · `c04_n265`。
- 变更 2026-12-30 13:41 +0800 · 角色组 expressions 对照来路和琴颈所在的位置，注明双手重新空出的时点。
