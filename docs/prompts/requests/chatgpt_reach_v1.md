# chatgpt_reach_v1 · 白璃 · 替你理纸

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 12:15 +0800
- 来源 主对话 · 用户指定的分场动态差分 · 2026-12-30 · 1.2.3-month · `c03_n249` 及同地点、同服饰、同动作。不同服装、道具未到、只在耳机和屏里或进入 CG 时排除。
- 画面 身体向前，手掌摊开朝画面左下等待接过玩家的纸，目光心疼地落向那只手，手里先不拿东西。 白龙原装，实际衣装按[分场](../scenes.json)和[接入表](../../../scripts/performance/staging.json)复核。
- 复用 查过[图册](../../../studio/cast/catalog.json)和[本人原装](../../../assets/characters/chatgpt/chatgpt_base_v1.png)。同一张立姿无法交代该动作。参照本人 base_v1，着装另查本人的对应服装差分。暂用现有同装。
- 目标 高 · 透明人物层一张，[人物目录](../../../assets/characters/chatgpt/) 下 chatgpt_reach_v1.{png,webp}。1368 × 1824。
- 验收要求 对照脸、饰物、腰身重心、道具数量和手部。保持高反差纯色底原图，isnet-anime 去背。黑白底、双格式与游戏中景试排，关键动作在字幕以上。共用中性光。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/chatgpt/chatgpt_reach_v1.png) 与 [WebP](../../../assets/characters/chatgpt/chatgpt_reach_v1.webp)，均为 1368 × 1824。内置 imagegen 以本人 `chatgpt_base_v1` 为唯一造型基准，以 isnet-anime 去背并清边。[完整提示词 CH-GPT-16](../cast-editions.json)与原稿 `.raw_assets/characters/chatgpt_reach_v1.png` 已留存。
  - [本人基准、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/action-chatgpt.jpg)第四行。探身向左下方摊开手，垂眼看向空掌，另一手收往身后。先空手等对方交出被攥住的纸，接过后换镜头。
  - [双格式复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (627, 738)，轮廓差 0.084%。以 Web 单人中景倍率 0.778 对照，关键动作取样点距下方 26% 对白框上沿 126 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第四行](../../../studio/cast/action-chatgpt.jpg)已独立复核，空掌伸到镜头前，准备接纸的动作清楚。
- 接入 1.2.5-month · `c03_d19_finish`、`c03_n249`。
- 变更 —
