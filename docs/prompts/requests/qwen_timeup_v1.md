# qwen_timeup_v1 · 苏千问 · 你过啦

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 16:54 +0800
- 来源 1.2.4-month · [试胆与屏内手势](../web-remote.md) · c08_n150_pass 屏里举表给他看。没接回供能前不用。
- 画面 和上一拍同一枚银色圆形秒表，表面朝屏幕高高举到面颊旁，不再皱眉，眼睛亮起来，终于舒了口气。表上不画能读的数字。
- 复用 已查[本人原装](../../../assets/characters/qwen/qwen_base_v1.png)、[现有立绘](../../../studio/cast/catalog.json)与[近景手势](../moment-poses.json)。持物、手势、具体情绪须另画。
- 目标 透明人物层 assets/characters/qwen/qwen_timeup_v1.{png,webp}。
- 验收要求 人物比例和身份对照本人，衣着与前后相同，手指、视线、持物可辨。isnet-anime 去背清边。黑白底、屏内和字幕试排，双格式可读。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/qwen/qwen_timeup_v1.png) 和 [WebP](../../../assets/characters/qwen/qwen_timeup_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `qwen_base_v1`、`qwen_timer_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `qwen_timeup` 查找，原稿留在 `.raw_assets/characters/qwen_timeup_v1.png`。
  - [参考图、黑底 PNG、白底 WebP、实景与同框试排](../../../studio/cast/moment-remote-qwen.jpg)第三行。她抬眼笑了，把那枚表翻到正面举到面颊旁。银壳、滚花表冠和蓝绳都留着，白盘只见刻线和指针。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (709, 659)，动作取样点 (689, 1089)。单人试排倍率 0.784、眼位 y = 266，取样点比对白框上沿 y = 630 高 27 像素，双格式轮廓差 0.045%。
- 复核 主对话（/root） · 2026-12-30 · 独立素材验收通过。同一枚银表朝外，无字表盘和蓝绳清楚，抬眼笑容自然。黑白底、实景试排及双格式检查通过。
- 接入 1.2.5-month · `c08_n150_pass`。
- 变更 2026-12-30 角色组放大三倍复核，紫色来自发丝本身的高光。保留原有颜色、透明度和成图。
