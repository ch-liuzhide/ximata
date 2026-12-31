# chatgpt_bookhug_v1 · 白璃 · 书里夹着预告

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c03_n804 至 n806。尚未抱书、已经切入 n807 特写时不用。n327 穿便装，另用同衣装图。仅同装实体，远端及 CG 不用。
- 画面 原装双臂抱着拿倒的旧棕色小说，露一小角预告纸。书角一只长小龙角的鸭子书签头朝下。她含笑望着面前的人，白龙尾从身后探出来，还没绕手腕。无球。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/chatgpt/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/chatgpt/chatgpt_bookhug_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/chatgpt/chatgpt_bookhug_v1.png) 与 [WebP](../../../assets/characters/chatgpt/chatgpt_bookhug_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `chatgpt_base_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-GPT-18](../cast-editions.json)和原稿 `.raw_assets/characters/chatgpt_bookhug_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-chatgpt.jpg)第一行。双手抱住拿倒的旧棕色小说，预告单露角，长小龙角的鸭子书签头朝下，侧脸浅笑，白龙尾从右边探出来。`n804` 抱书，`n805` 才注意到长角小鸭。尾尖还在身旁，后续贴手腕交给 `n807` 特写。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (637, 663)，双格式轮廓差 0.128%。按倍率 0.468、眼位 y = 202 试排，关键部位距对白框上沿 y = 630 留 116 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第一行](../../../studio/cast/gesture-chatgpt.jpg)已独立复核，书拿倒了，长角小鸭与预告单从书下方露出。
- 接入 1.2.5-month · 共 12 拍，如 `c02_n197`、`c03_n452_date`、`c03_n805`。
- 变更 2026-12-30 13:44 +0800 · 角色组 expressions 按实物在手与情境核对时点，主对话同意后调整。
