# deepseek_spoons_v1 · 沈浔 · 我是鮟鱇鱼

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 17:10 +0800
- 来源 1.2.4-month · [日常与试胆夜](../web-playful.md) · c06_n225 至 n228，轮她画獠牙时，之后撤。
- 画面 基准女仆造型，嘴巴像凑成一个 O，双手分别举一柄白瓷饭勺，两个勺头一左一右贴嘴边像两颗獠牙。额前一盏可爱的小灯照亮。无饭碗和手机。
- 复用 已查[本人原装](../../../assets/characters/deepseek/deepseek_base_v1.png)、[现有立绘](../../../studio/cast/catalog.json)与[近景手势](../moment-poses.json)，持物与表演需另绘。
- 目标 透明人物层 assets/characters/deepseek/deepseek_spoons_v1.{png,webp}。
- 验收要求 手指和物件清楚，动作与眼神呼应，原装与前后镜次连续。isnet-anime 去背清边，黑白底和实景试排，双格式。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/deepseek/deepseek_spoons_v1.png) 和 [WebP](../../../assets/characters/deepseek/deepseek_spoons_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `deepseek_base_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `deepseek_spoons` 查找，原稿留在 `.raw_assets/characters/deepseek_spoons_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/moment-playful-deepseek.jpg)第一行。沈浔仰脸张圆嘴巴，额前扣着一盏小灯，两柄白瓷勺紧贴嘴角。她把勺子握得很认真。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (643, 780)，动作取样点 (744, 1047)。单人试排倍率 0.858、眼位 y = 353，取样点比对白框上沿 y = 630 高 48 像素，双格式轮廓差 0.059%。
- 复核 主对话（/root） · 2026-12-30 · 美术交付经独立复核通过。一手一柄白瓷勺，额前小灯与嘴形清楚。黑白底、实景试排及双格式检查通过。
- 接入 1.2.5-month · `c06_n225`、`c06_n226`、`c06_n227`、`c06_n228`。
- 变更 —
