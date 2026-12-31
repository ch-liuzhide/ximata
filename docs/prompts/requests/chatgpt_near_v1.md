# chatgpt_near_v1 · 白璃 · 悄悄话

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 12:15 +0800
- 来源 主对话 · 用户指定的分场动态差分 · 2026-12-30 · 1.2.3-month · `c03_n468`、`c03_n028` 及同地点、同服饰、同动作。不同服装、道具未到、只在耳机和屏里或进入 CG 时排除。
- 画面 向画面左前方细微弯腰探身，头侧过来，白发沿肩垂下，一手撩开垂发，唇微开像在耳边低语。不要画另一人和话筒。 白龙原装，实际衣装按[分场](../scenes.json)和[接入表](../../../scripts/performance/staging.json)复核。
- 复用 查过[图册](../../../studio/cast/catalog.json)和[本人原装](../../../assets/characters/chatgpt/chatgpt_base_v1.png)。同一张立姿无法交代该动作。参照本人 base_v1，着装另查本人的对应服装差分。暂用现有同装。
- 目标 高 · 透明人物层一张，[人物目录](../../../assets/characters/chatgpt/) 下 chatgpt_near_v1.{png,webp}。1368 × 1824。
- 验收要求 对照脸、饰物、腰身重心、道具数量和手部。保持高反差纯色底原图，isnet-anime 去背。黑白底、双格式与游戏中景试排，关键动作在字幕以上。共用中性光。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/chatgpt/chatgpt_near_v1.png) 与 [WebP](../../../assets/characters/chatgpt/chatgpt_near_v1.webp)，均为 1368 × 1824。内置 imagegen 以本人 `chatgpt_base_v1` 为唯一造型基准，以 isnet-anime 去背并清边。[完整提示词 CH-GPT-14](../cast-editions.json)与原稿 `.raw_assets/characters/chatgpt_near_v1.png` 已留存。
  - [本人基准、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/action-chatgpt.jpg)第二行。俯身往画面左前方靠近，银发垂下，抬手把鬓发拢到耳后，嘴唇轻启。低声说话或朝画外的话筒凑近时使用。
  - [双格式复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (433, 765)，轮廓差 0.138%。以 Web 单人中景倍率 0.740 对照，关键动作取样点距下方 26% 对白框上沿 345 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第二行](../../../studio/cast/action-chatgpt.jpg)已独立复核，俯身悄悄话的距离与表情符合场次。
- 接入 1.2.5-month · 共 10 拍，如 `c02_n060`、`c03_d19_pick1`、`c03_n468`。
- 变更 —
