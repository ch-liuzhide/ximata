# chatgpt_bookpencil_v1 · 白璃 · 等一根铅笔

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c03_n170_home 白璃接书念到灯塔、n170_check 亲自翻开核对。n170_page 是沈浔抱书，n170_pencil 伸手回来，均不在白璃手里。仅同装实体，远端及 CG 不用。
- 画面 原装，白璃垂眼捧着摊开的蓝色小薄册，铅笔露出半截，角落一枚小海豚剪影，无字。无球。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/chatgpt/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/chatgpt/chatgpt_bookpencil_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/chatgpt/chatgpt_bookpencil_v1.png) 与 [WebP](../../../assets/characters/chatgpt/chatgpt_bookpencil_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `chatgpt_base_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-GPT-19](../cast-editions.json)和原稿 `.raw_assets/characters/chatgpt_bookpencil_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-chatgpt.jpg)第二行。垂眼念着摊开的浅蓝小册，角上有一只小海豚，书缝里露出半截铅笔，双手轻托下缘。`n170_home` 接到书念到灯塔和 `n170_check` 翻开核对时用。铅笔夹在书缝中，沈浔自己没交书时不用。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (679, 719)，双格式轮廓差 0.096%。按倍率 0.416、眼位 y = 202 试排，关键部位距对白框上沿 y = 630 留 220 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第二行](../../../studio/cast/gesture-chatgpt.jpg)已独立复核，蓝册和铅笔明确区别于另一本旧小说。
- 接入 1.2.5-month · `c03_n170_home`、`c03_n170_check`。
- 变更 2026-12-30 13:44 +0800 · 角色组 expressions 按实物在手与情境核对时点，主对话同意后调整。
