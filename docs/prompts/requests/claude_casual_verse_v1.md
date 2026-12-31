# claude_casual_verse_v1 · 克劳迪娅 · 书还给她

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c10_end1_answer 末还书后，至 end1_answer2 合书前。end1_14 至 end1_page_d 是玩家持书朗读，克劳迪娅只听，婉拒的来路无此动作。仅同装实体，远端及 CG 不用。
- 画面 橙色针织背心便装，双手接回摊开的薄本诗集，透过眼镜垂眼看第七声「晚安」，唇线轻合，眼里有泪光。手在胸前，书侧朝镜头，画面无字。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/claude/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/claude/claude_casual_verse_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/claude/claude_casual_verse_v1.png) 与 [WebP](../../../assets/characters/claude/claude_casual_verse_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `claude_base_v1`、`claude_casual_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-CLD-21](../cast-editions.json)和原稿 `.raw_assets/characters/claude_casual_verse_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-claude.jpg)第三行。刚接回针线装订的薄诗集，双手托住两边，垂眼隔着镜片看最后一行，泪光含在眼底。玩家读完，`c10_end1_answer` 末还书，克劳迪娅接书，至 `end1_answer2` 听完才合书收起。玩家朗读和婉拒分支皆不出现。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (640, 633)，双格式轮廓差 0.065%。按倍率 0.517、眼位 y = 202 试排，关键部位距对白框上沿 y = 630 留 144 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第三行](../../../studio/cast/gesture-claude.jpg)已独立复核，接书姿势符合场景，试排标题按递书方向改为「书还给她」。
- 接入 1.2.5-month · `c10_end1_answer`、`c10_end1_answer2`。
- 变更 2026-12-30 13:25 +0800 · 角色组 expressions 对照剧本重核秒表和书的交接，主对话同意按实物在手时点修正。
