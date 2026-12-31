# grok_console_v1 · 格洛克希娅 · 掌机没开

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 12:15 +0800
- 来源 主对话 · 用户指定的分场动态差分 · 2026-12-30 · 1.2.3-month · `c07_d15d_start` 及同地点、同服饰、同动作。不同服装、道具未到、只在耳机和屏里或进入 CG 时排除。
- 画面 两手握 1704 青绿色便携掌机，眼睛盯向下，拇指挪到按键，尾发与翅膀收低。玩家只看到机背。 黑红乐手装，实际衣装按[分场](../scenes.json)和[接入表](../../../scripts/performance/staging.json)复核。
- 复用 查过[图册](../../../studio/cast/catalog.json)和[本人原装](../../../assets/characters/grok/grok_base_v1.png)。同一张立姿无法交代该动作。参照本人 base_v1，着装另查本人的对应服装差分。暂用现有同装。
- 目标 高 · 透明人物层一张，[人物目录](../../../assets/characters/grok/) 下 grok_console_v1.{png,webp}。1368 × 1824。
- 验收要求 对照脸、饰物、腰身重心、道具数量和手部。保持高反差纯色底原图，isnet-anime 去背。黑白底、双格式与游戏中景试排，关键动作在字幕以上。共用中性光。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/grok/grok_console_v1.png) 与 [WebP](../../../assets/characters/grok/grok_console_v1.webp)，均为 1368 × 1824。内置 imagegen 以本人 `grok_base_v1` 为唯一造型基准，以 isnet-anime 去背并清边。[完整提示词 CH-GRK-16](../cast-editions.json)与原稿 `.raw_assets/characters/grok_console_v1.png` 已留存。
  - [本人基准、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/action-grok.jpg)第四行。坐着低头盯住两手之间的青绿色掌机，翼尖放低，只露机背。仅有掌机机背，开机前无屏幕亮光，插入底座后收起。
  - [双格式复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (770, 777)，轮廓差 0.080%。以 Web 单人中景倍率 0.835 对照，关键动作取样点距下方 26% 对白框上沿 166 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第四行](../../../studio/cast/action-grok.jpg)已独立复核，手中掌机轮廓和机背清晰。
- 接入 1.2.5-month · 共 12 拍，如 `c01_n112`、`c07_f25a_p2_02`、`c07_f25a_04`。
- 变更 —
