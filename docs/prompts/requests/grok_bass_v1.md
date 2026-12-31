# grok_bass_v1 · 格洛克希娅 · 滑弦

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 12:15 +0800
- 来源 主对话 · 用户指定的分场动态差分 · 2026-12-30 · 1.2.3-month · `c07_d15c_a2`、`c07_d15c_b1` 及同地点、同服饰、同动作。不同服装、道具未到、只在耳机和屏里或进入 CG 时排除。
- 画面 手握四弦电贝斯，左手按弦右手拨弦，头扬起冲台下笑，膝微曲。琴头完整在画内，别画吉他，参照 cg_grok_first_row。 黑红乐手装，实际衣装按[分场](../scenes.json)和[接入表](../../../scripts/performance/staging.json)复核。
- 复用 查过[图册](../../../studio/cast/catalog.json)和[本人原装](../../../assets/characters/grok/grok_base_v1.png)。同一张立姿无法交代该动作。参照本人 base_v1，着装另查本人的对应服装差分。暂用现有同装。
- 目标 高 · 透明人物层一张，[人物目录](../../../assets/characters/grok/) 下 grok_bass_v1.{png,webp}。1368 × 1824。
- 验收要求 对照脸、饰物、腰身重心、道具数量和手部。保持高反差纯色底原图，isnet-anime 去背。黑白底、双格式与游戏中景试排，关键动作在字幕以上。共用中性光。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/grok/grok_bass_v1.png) 与 [WebP](../../../assets/characters/grok/grok_bass_v1.webp)，均为 1368 × 1824。内置 imagegen 以本人 `grok_base_v1` 为唯一造型基准，另给首排插画作琴形参考，以 isnet-anime 去背并清边。[完整提示词 CH-GRK-15](../cast-editions.json)与原稿 `.raw_assets/characters/grok_bass_v1.png` 已留存。
  - [本人基准、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/action-grok.jpg)第三行。屈膝扬头笑，左手按弦，右手拨弦，黑色四弦电贝斯的四枚弦钮全部露出。用[咖啡馆首排](../../../assets/cg/cg_grok_first_row.jpg)作琴形参考，核对四弦、四轴、两块拾音器与三枚旋钮。试排以琴身下沿取点。若要更近同时露出整把琴，可将眼位升至 y=202，倍率取 0.645。拿话筒报幕时排除。
  - [双格式复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (644, 634)，轮廓差 0.084%。建议从单人中景拉远，试排倍率 0.477 对照，关键动作取样点距下方 26% 对白框上沿 26 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第三行](../../../studio/cast/action-grok.jpg)已独立复核，琴头和拨弦手都清楚，四根弦可读。
- 接入 1.2.5-month · 共 13 拍，如 `c01_n084_1`、`c07_l25b_x_03`、`c07_f24b_cal_03`。
- 变更 —
