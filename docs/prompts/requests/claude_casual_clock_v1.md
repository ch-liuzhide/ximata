# claude_casual_clock_v1 · 克劳迪娅 · 借十分钟

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c10_end1_11 至 end1_13、end1_decline 至 end1_fold 按停前。提出借椅时尚未拿表。秒表只在同意后走，婉拒来路不启动。仅同装实体，远端及 CG 不用。
- 画面 橙色针织背心便装，拇指按着掌心里一只黄铜秒表的上钮，笑得小心，等待允许。没有披肩和包。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/claude/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/claude/claude_casual_clock_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/claude/claude_casual_clock_v1.png) 与 [WebP](../../../assets/characters/claude/claude_casual_clock_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `claude_base_v1`、`claude_casual_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-CLD-20](../cast-editions.json)和原稿 `.raw_assets/characters/claude_casual_clock_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-claude.jpg)第二行。右手在胸前托黄铜秒表，拇指托侧边、食指停在表冠，左手护着手腕。略抬眼，等到允许才按，婉拒分支保持秒表静止。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (643, 595)，双格式轮廓差 0.055%。按倍率 0.673、眼位 y = 353 试排，关键部位距对白框上沿 y = 630 留 26 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第二行](../../../studio/cast/gesture-claude.jpg)已独立复核，拇指托边、食指停表冠的握法通过。
- 接入 1.2.5-month · `c10_end1_11`、`c10_end1_12`、`c10_end1_13`、`c10_end1_decline`。
- 变更 2026-12-30 13:25 +0800 · 角色组 expressions 对照剧本重核秒表和书的交接，主对话同意按实物在手时点修正。
