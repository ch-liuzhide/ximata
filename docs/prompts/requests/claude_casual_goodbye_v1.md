# claude_casual_goodbye_v1 · 克劳迪娅 · 别叫我

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c10_end2_08 至 end2_10、end2_11 取披肩前。end1_decline 她仍拿着黄铜秒表，排除。仅同装实体，远端及 CG 不用。
- 画面 橙色针织背心便装，空手捏住袖边，身体朝画右要走，脸侧向左，目光向下避开对方，一个努力站稳的告别。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/claude/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/claude/claude_casual_goodbye_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/claude/claude_casual_goodbye_v1.png) 与 [WebP](../../../assets/characters/claude/claude_casual_goodbye_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `claude_base_v1`、`claude_casual_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-CLD-22](../cast-editions.json)和原稿 `.raw_assets/characters/claude_casual_goodbye_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-claude.jpg)第四行。身体朝画面右侧转开，左手捏住另一侧卷起的袖边，目光避开对方，垂向画面左侧。仅用在 `c10_end2_08` 至取走披肩前。婉拒读诗时仍在拿秒表。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (727, 622)，双格式轮廓差 0.084%。按倍率 0.548、眼位 y = 202 试排，关键部位距对白框上沿 y = 630 留 59 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第四行](../../../studio/cast/gesture-claude.jpg)已独立复核，转身向画面左侧回望、垂眼捏袖的告别成立。
- 接入 1.2.5-month · `c10_end2_08`、`c10_end2_09`、`c10_end2_10`。
- 变更 2026-12-30 13:25 +0800 · 角色组 expressions 对照剧本重核秒表和书的交接，主对话同意按实物在手时点修正。
