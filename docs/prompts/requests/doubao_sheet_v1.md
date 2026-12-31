# doubao_sheet_v1 · 窦暖 · 七个人在被单下

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 17:10 +0800
- 来源 1.2.4-month · [日常与试胆夜](../web-playful.md) · c09_n207 提词板上的画，n206 抢着开口用捂嘴差分。
- 画面 与无围巾 doubao_board 同样姿势和衣着，举起白纸板，纸面是她亲手画的一个挤满整面的卡通涂鸦：一块大白床单下挤出正好七颗彩色小脑袋，蓝色那颗鲸鱼歪着嘴，不写字。画面清晰，不要在角色旁另画一群人。
- 复用 已查[本人原装](../../../assets/characters/doubao/doubao_base_v1.png)、[现有立绘](../../../studio/cast/catalog.json)与[近景手势](../moment-poses.json)，持物与表演需另绘。
- 目标 透明人物层 assets/characters/doubao/doubao_sheet_v1.{png,webp}。
- 验收要求 手指和物件清楚，动作与眼神呼应，原装与前后镜次连续。isnet-anime 去背清边，黑白底和实景试排，双格式。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/doubao/doubao_sheet_v1.png) 和 [WebP](../../../assets/characters/doubao/doubao_sheet_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `doubao_base_v1`、`doubao_emptyhand_v1`、`doubao_board_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `doubao_sheet` 查找，原稿留在 `.raw_assets/characters/doubao_sheet_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/moment-playful-doubao.jpg)第一行。她努力憋着笑，把画板对准镜头。上排是格洛克希娅、克劳迪娅和双星绫。下排是窦暖、白璃、苏千问与歪嘴的小蓝鲸。被角透进一束黄光。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (655, 593)，动作取样点 (682, 1333)。单人试排倍率 0.513、眼位 y = 224，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.030%。
- 复核 主对话（/root） · 2026-12-30 · 美术交付经独立复核通过。同一张床单下恰好七颗脑袋，右下角的小蓝鲸清楚。黑白底、实景试排及双格式检查通过。
- 接入 1.2.5-month · `c09_n207`。
- 变更 2026-12-30 七颗头逐一核过。按纸板范围保护蜡笔画，避免蓝鲸在去背时被误抠除色。
