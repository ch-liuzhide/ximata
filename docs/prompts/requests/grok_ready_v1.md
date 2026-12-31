# grok_ready_v1 · 格洛克希娅 · 连按两下开始

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 16:54 +0800
- 来源 1.2.4-month · [试胆与屏内手势](../web-remote.md) · c07_d15d_start、d15d_left，d15d_m1 后第二支手柄。没有掌机，没有兵器。
- 画面 与 grok_pair 相同原装、同一只黑色两头青绿的二号游戏手柄，低头看手里的手柄。拇指慌张地连按开始键，无奈又紧张、微红着脸，想藏起刚才的心动。
- 复用 已查[本人原装](../../../assets/characters/grok/grok_base_v1.png)、[现有立绘](../../../studio/cast/catalog.json)与[近景手势](../moment-poses.json)。持物、手势、具体情绪须另画。
- 目标 透明人物层 assets/characters/grok/grok_ready_v1.{png,webp}。
- 验收要求 人物比例和身份对照本人，衣着与前后相同，手指、视线、持物可辨。isnet-anime 去背清边。黑白底、屏内和字幕试排，双格式可读。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/grok/grok_ready_v1.png) 和 [WebP](../../../assets/characters/grok/grok_ready_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `grok_base_v1`、`grok_pair_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `grok_ready` 查找，原稿留在 `.raw_assets/characters/grok_ready_v1.png`。
  - [参考图、黑底 PNG、白底 WebP、实景与同框试排](../../../studio/cast/moment-remote-grok.jpg)第三行。石墨黑手柄带着青绿细边，两个握把朝下。她缩起肩，低头盯着手柄，腮帮鼓起，脸涨红了。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (792, 874)，动作取样点 (879, 1215)。单人试排倍率 0.772、眼位 y = 340，取样点比对白框上沿 y = 630 高 27 像素，双格式轮廓差 0.113%。
- 复核 主对话（/root） · 2026-12-30 · 独立素材验收通过。紧张低头，青绿饰条和双握把清楚。发丝、链节余色已处理。黑白底、实景试排及双格式检查通过。
- 接入 1.2.5-month · `c07_d15d_start`、`c07_d15d_left`。
- 变更 2026-12-30 角色组自行复看三倍细节，补清青蓝底在发丝或镂空处的余色。沿用原画、眼位与动作坐标。
