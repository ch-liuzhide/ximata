# chatgpt_laughing_v1 · 白璃 · 笑到转身

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 12:15 +0800
- 来源 主对话 · 用户指定的分场动态差分 · 2026-12-30 · 1.2.3-month · `c03_n168`、`c03_n706` 及同地点、同服饰、同动作。不同服装、道具未到、只在耳机和屏里或进入 CG 时排除。
- 画面 侧身回头，眼睛弯起，笑出声，手轻轻压在胸口，长发与尾巴有转身惯性。无球无书。 白龙原装，实际衣装按[分场](../scenes.json)和[接入表](../../../scripts/performance/staging.json)复核。
- 复用 查过[图册](../../../studio/cast/catalog.json)和[本人原装](../../../assets/characters/chatgpt/chatgpt_base_v1.png)。同一张立姿无法交代该动作。参照本人 base_v1，着装另查本人的对应服装差分。暂用现有同装。
- 目标 高 · 透明人物层一张，[人物目录](../../../assets/characters/chatgpt/) 下 chatgpt_laughing_v1.{png,webp}。1368 × 1824。
- 验收要求 对照脸、饰物、腰身重心、道具数量和手部。保持高反差纯色底原图，isnet-anime 去背。黑白底、双格式与游戏中景试排，关键动作在字幕以上。共用中性光。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/chatgpt/chatgpt_laughing_v1.png) 与 [WebP](../../../assets/characters/chatgpt/chatgpt_laughing_v1.webp)，均为 1368 × 1824。内置 imagegen 以本人 `chatgpt_base_v1` 为唯一造型基准，以 isnet-anime 去背并清边。[完整提示词 CH-GPT-15](../cast-editions.json)与原稿 `.raw_assets/characters/chatgpt_laughing_v1.png` 已留存。
  - [本人基准、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/action-chatgpt.jpg)第三行。转身后仰闭眼笑出声，一手按在领结旁，另一手收到背后，银发向画面左侧甩开。留给实体同装的回身笑场。`c03_n168` 仅有耳机声音，`c03_n706` 是凑近念字。两处均不强行使用。
  - [双格式复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (720, 658)，轮廓差 0.114%。以 Web 单人中景倍率 0.885 对照，关键动作取样点距下方 26% 对白框上沿 141 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第三行](../../../studio/cast/action-chatgpt.jpg)已独立复核，重做后的回头笑、抚胸动作和甩动的发梢均清楚，垂手已收至身后。
- 接入 1.2.5-month · 共 5 拍，如 `c01_n191_later`、`c03_n141`、`c07_d16a_x_02`。
- 变更 2026-12-30 12:36 +0800 · 角色组 expressions 对照双格式，发现垂手有一道半透明手指重影，此版暂不交付。已交主对话确认。
- 变更 2026-12-30 12:36 +0800 · 主对话确认重做。保留抚胸与转身，垂手收到身后。
- 变更 —
