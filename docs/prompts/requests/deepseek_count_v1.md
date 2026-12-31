# deepseek_count_v1 · 沈浔 · 还有一件事

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 12:15 +0800
- 来源 主对话 · 用户指定的分场动态差分 · 2026-12-30 · 1.2.3-month · `c06_n008` 及同地点、同服饰、同动作。不同服装、道具未到、只在耳机和屏里或进入 CG 时排除。
- 画面 一根食指竖在自己脸旁，笑得很认真，另一手放在身后，尾巴向侧方摆，身子略前倾。 蓝白工作装，实际衣装按[分场](../scenes.json)和[接入表](../../../scripts/performance/staging.json)复核。
- 复用 查过[图册](../../../studio/cast/catalog.json)和[本人原装](../../../assets/characters/deepseek/deepseek_base_v1.png)。同一张立姿无法交代该动作。参照本人 base_v1，着装另查本人的对应服装差分。暂用现有同装。
- 目标 高 · 透明人物层一张，[人物目录](../../../assets/characters/deepseek/) 下 deepseek_count_v1.{png,webp}。1368 × 1824。
- 验收要求 对照脸、饰物、腰身重心、道具数量和手部。保持高反差纯色底原图，isnet-anime 去背。黑白底、双格式与游戏中景试排，关键动作在字幕以上。共用中性光。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/deepseek/deepseek_count_v1.png) 与 [WebP](../../../assets/characters/deepseek/deepseek_count_v1.webp)，均为 1368 × 1824。内置 imagegen 以本人 `deepseek_base_v1` 为唯一造型基准，以 isnet-anime 去背并清边。[完整提示词 CH-DS-14](../cast-editions.json)与原稿 `.raw_assets/characters/deepseek_count_v1.png` 已留存。
  - [本人基准、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/action-deepseek.jpg)第二行。向前探身竖起右手食指，另一手背到身后，眼神兴奋。只竖一根食指，用在 `c06_n008` 问您想查吗这一拍。
  - [双格式复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (550, 740)，轮廓差 0.062%。以 Web 单人中景倍率 0.857 对照，关键动作取样点距下方 26% 对白框上沿 237 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第二行](../../../studio/cast/action-deepseek.jpg)已独立复核，动作、衣装与手势符合场次。
- 接入 1.2.5-month · 共 27 拍，如 `c01_n142`、`c06_n019`、`c11_b17_batch`。
- 变更 —
