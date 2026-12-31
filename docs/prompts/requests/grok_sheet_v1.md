# grok_sheet_v1 · 格洛克希娅 · 白床单里的锯齿

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 17:10 +0800
- 来源 1.2.4-month · [日常与试胆夜](../web-playful.md) · c09_n203 至 n205，试胆夜里跳出来，窦暖入镜后这张撤。
- 画面 双马尾和小黑红角露在白色旧床单外，床单披在肩背上，衣着仍原装，双手举起画着夸张锯齿的纸鬼脸，眼睛从开孔里望出来。不能带斧子。
- 复用 已查[本人原装](../../../assets/characters/grok/grok_base_v1.png)、[现有立绘](../../../studio/cast/catalog.json)与[近景手势](../moment-poses.json)，持物与表演需另绘。
- 目标 透明人物层 assets/characters/grok/grok_sheet_v1.{png,webp}。
- 验收要求 手指和物件清楚，动作与眼神呼应，原装与前后镜次连续。isnet-anime 去背清边，黑白底和实景试排，双格式。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/grok/grok_sheet_v1.png) 和 [WebP](../../../assets/characters/grok/grok_sheet_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `grok_base_v1`、`grok_fangs_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `grok_sheet` 查找，原稿留在 `.raw_assets/characters/grok_sheet_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/moment-playful-grok.jpg)第一行。她顶着两只角跳到跟前，肩上旧床单露出一块方补丁，黑指甲按在锯齿纸面具的两边。红眼睛从两个孔里看过来。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (713, 848)，动作取样点 (985, 1488)。单人试排倍率 0.575、眼位 y = 236，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.059%。
- 复核 主对话（/root） · 2026-12-30 · 美术交付经独立复核通过。床单与两排锯齿清楚，角和双马尾露在外面。黑白底、实景试排及双格式检查通过。
- 接入 1.2.5-month · `c09_n203`、`c09_n204`、`c09_n205`。
- 变更 —
