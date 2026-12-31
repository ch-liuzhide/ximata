# claude_casual_stop_v1 · 克劳迪娅 · 把手拿回来

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c10_end1_04、end1_ask、end1_standalone_choice。站在另一边、没拿到物品或没有这次邀请时排除。仅同装实体，远端及 CG 不用。
- 画面 橙色针织背心便装、眼镜，略向后让，手从身前收回胸口，试探地看过来。衣着参照 casual，披肩留在椅上。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/claude/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/claude/claude_casual_stop_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/claude/claude_casual_stop_v1.png) 与 [WebP](../../../assets/characters/claude/claude_casual_stop_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `claude_base_v1`、`claude_casual_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-CLD-19](../cast-editions.json)和原稿 `.raw_assets/characters/claude_casual_stop_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-claude.jpg)第一行。身子往后让，右手收回领结旁。微蹙眉，直视桌对面的人，双手空着。手已离键，不提前拿走披肩。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (644, 576)，双格式轮廓差 0.080%。按倍率 0.707、眼位 y = 353 试排，关键部位距对白框上沿 y = 630 留 26 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第一行](../../../studio/cast/gesture-claude.jpg)已独立复核，背心、眼镜和收手后的表情连续。
- 接入 1.2.5-month · `c10_end1_standalone_choice`、`c10_end1_04`、`c10_end1_ask`。
- 变更 —
