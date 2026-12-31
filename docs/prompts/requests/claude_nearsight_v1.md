# claude_nearsight_v1 · 克劳迪娅 · 摘镜凑近

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 12:27 +0800
- 来源 主对话 · 用户指定的分场动态差分 · 2026-12-30 · 1.2.3-month · `c04_n309`、`c04_n310`、`c04_n311` 及同地点、同服饰、同动作。不同服装、道具未到、只在耳机和屏里或进入 CG 时排除。
- 画面 c04_n308 镜片刚起雾，眼镜已摘下。保持相同橙发及原装，眼睛不戴眼镜，微眯、双颊绯红，往面前的人凑近想看清他。眼中喜悦和紧张一起，含着初次说愿意的笑。双手在画外，近景重心落在倾过来的面部。禁止拿旧书与合同。
- 复用 查过[图册](../../../studio/cast/catalog.json)和[本人原装](../../../assets/characters/claude/claude_base_v1.png)。同一张立姿无法交代该动作。参照本人 base_v1，着装另查本人的对应服装差分。暂用现有同装。
- 目标 高 · 透明人物层一张，[人物目录](../../../assets/characters/claude/) 下 claude_nearsight_v1.{png,webp}。1368 × 1824。
- 验收要求 对照脸、饰物、腰身重心、道具数量和手部。保持高反差纯色底原图，isnet-anime 去背。黑白底、双格式与游戏中景试排，关键动作在字幕以上。共用中性光。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/claude/claude_nearsight_v1.png) 与 [WebP](../../../assets/characters/claude/claude_nearsight_v1.webp)，均为 1368 × 1824。内置 imagegen 以本人 `claude_base_v1` 为唯一造型基准，以 isnet-anime 去背并清边。[完整提示词 CH-CLD-18](../cast-editions.json)与原稿 `.raw_assets/characters/claude_nearsight_v1.png` 已留存。
  - [本人基准、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/action-claude.jpg)第六行。摘下眼镜，微眯琥珀眼，绯红着脸往前探身，双唇轻启带笑，双手在画外。仅限 `c04_n308` 摘镜后到 `c04_n311` 看近处，手和笔均在镜头外。
  - [双格式复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (686, 707)，轮廓差 0.058%。以 Web 单人中景倍率 0.885 对照，关键动作取样点距下方 26% 对白框上沿 324 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第六行](../../../studio/cast/action-claude.jpg)已独立复核，面部无镜框残影，只在摘镜后近看时使用。
- 接入 1.2.5-month · 共 6 拍，如 `c04_n309`、`c04_n312`、`c05_n156`。
- 变更 —
