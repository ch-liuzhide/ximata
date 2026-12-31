# qwen_guard_v1 · 苏千问 · 护住无糖茶

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 12:15 +0800
- 来源 主对话 · 用户指定的分场动态差分 · 2026-12-30 · 1.2.3-month · `c01_n019b_cup`、`c01_n019b_again` 及同地点、同服饰、同动作。不同服装、道具未到、只在耳机和屏里或进入 CG 时排除。
- 画面 双手把透明细长茶杯紧紧护到胸口，白吸管，透明盖，琥珀茶。微微蹙眉，身体往后一避，比平时急。不得画折扇。参照 cg_qwen_first_sip 杯子。 天青瓷章原装，实际衣装按[分场](../scenes.json)和[接入表](../../../scripts/performance/staging.json)复核。
- 复用 查过[图册](../../../studio/cast/catalog.json)和[本人原装](../../../assets/characters/qwen/qwen_base_v1.png)。同一张立姿无法交代该动作。参照本人 base_v1，着装另查本人的对应服装差分。暂用现有同装。
- 目标 高 · 透明人物层一张，[人物目录](../../../assets/characters/qwen/) 下 qwen_guard_v1.{png,webp}。1368 × 1824。
- 验收要求 对照脸、饰物、腰身重心、道具数量和手部。保持高反差纯色底原图，isnet-anime 去背。黑白底、双格式与游戏中景试排，关键动作在字幕以上。共用中性光。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/qwen/qwen_guard_v1.png) 与 [WebP](../../../assets/characters/qwen/qwen_guard_v1.webp)，均为 1368 × 1824。内置 imagegen 以本人 `qwen_base_v1` 为唯一造型基准，以 isnet-anime 去背并清边。[完整提示词 CH-QWN-12](../cast-editions.json)与原稿 `.raw_assets/characters/qwen_guard_v1.png` 已留存。
  - [本人基准、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/action-qwen.jpg)第二行。往后缩肩护杯，眉头蹙起，双手收紧捧着透明圆盖、白吸管的琥珀茶。仅用在接杯后的护杯动作。`c01_n019b_again` 已切到 [CG](../../../assets/cg/cg_qwen_first_sip.jpg)，此时收起立绘。
  - [双格式复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (711, 678)，轮廓差 0.060%。以 Web 单人中景倍率 0.885 对照，关键动作取样点距下方 26% 对白框上沿 80 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第二行](../../../studio/cast/action-qwen.jpg)已独立复核，护到胸前的透明杯符合首夜场次。
- 接入 1.2.5-month · `c01_n019b_cup`。
- 变更 —
