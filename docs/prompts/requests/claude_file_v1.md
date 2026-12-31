# claude_file_v1 · 克劳迪娅 · 收起合同

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 12:15 +0800
- 来源 主对话 · 用户指定的分场动态差分 · 2026-12-30 · 1.2.3-month · `c04_n267` 及同地点、同服饰、同动作。不同服装、道具未到、只在耳机和屏里或进入 CG 时排除。
- 画面 三分之二侧面，低头把几页白纸放进浅棕色文件袋，眉头微松，唇线平静，无图书。 橙发衬衫与眼镜原装，实际衣装按[分场](../scenes.json)和[接入表](../../../scripts/performance/staging.json)复核。
- 复用 查过[图册](../../../studio/cast/catalog.json)和[本人原装](../../../assets/characters/claude/claude_base_v1.png)。同一张立姿无法交代该动作。参照本人 base_v1，着装另查本人的对应服装差分。暂用现有同装。
- 目标 高 · 透明人物层一张，[人物目录](../../../assets/characters/claude/) 下 claude_file_v1.{png,webp}。1368 × 1824。
- 验收要求 对照脸、饰物、腰身重心、道具数量和手部。保持高反差纯色底原图，isnet-anime 去背。黑白底、双格式与游戏中景试排，关键动作在字幕以上。共用中性光。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/claude/claude_file_v1.png) 与 [WebP](../../../assets/characters/claude/claude_file_v1.webp)，均为 1368 × 1824。内置 imagegen 以本人 `claude_base_v1` 为唯一造型基准，以 isnet-anime 去背并清边。[完整提示词 CH-CLD-15](../cast-editions.json)与原稿 `.raw_assets/characters/claude_file_v1.png` 已留存。
  - [本人基准、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/action-claude.jpg)第三行。向画面左侧转身，低头把几页纸放进左臂抱着的浅棕文件袋。收合同与夹入新家户型图之间使用，手中不再捧书。
  - [双格式复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (657, 649)，轮廓差 0.056%。建议从单人中景拉远，试排倍率 0.730 对照，关键动作取样点距下方 26% 对白框上沿 26 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第三行](../../../studio/cast/action-claude.jpg)已独立复核，合同夹抱在胸前，镜头倍率取 0.730。
- 接入 1.2.5-month · `c01_n210`、`c04_n267`。
- 变更 —
