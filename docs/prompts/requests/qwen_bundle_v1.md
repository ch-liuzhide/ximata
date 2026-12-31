# qwen_bundle_v1 · 苏千问 · 只下一碗

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 17:10 +0800
- 来源 1.2.4-month · [日常与试胆夜](../web-playful.md) · c02_be01_table，只在进厨房递面的一瞬，进门以前不用。
- 画面 基准青花汉服，收袖，递来一把只有一人份的细直生挂面，中间一圈窄纸束，神情有点难过又想照顾好先生，不笑。手里没有茶和扇。
- 复用 已查[本人原装](../../../assets/characters/qwen/qwen_base_v1.png)、[现有立绘](../../../studio/cast/catalog.json)与[近景手势](../moment-poses.json)，持物与表演需另绘。
- 目标 透明人物层 assets/characters/qwen/qwen_bundle_v1.{png,webp}。
- 验收要求 手指和物件清楚，动作与眼神呼应，原装与前后镜次连续。isnet-anime 去背清边，黑白底和实景试排，双格式。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/qwen/qwen_bundle_v1.png) 和 [WebP](../../../assets/characters/qwen/qwen_bundle_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `qwen_base_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `qwen_bundle` 查找，原稿留在 `.raw_assets/characters/qwen_bundle_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/moment-playful-qwen.jpg)第一行。她拢着右袖，面向画右伸出手。一束细面只有窄窄一圈纸带，神情有些难过。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (737, 672)，动作取样点 (653, 1260)。单人试排倍率 0.638、眼位 y = 228，取样点比对白框上沿 y = 630 高 27 像素，双格式轮廓差 0.040%。
- 复核 主对话（/root） · 2026-12-30 · 美术交付经独立复核通过。只有一束挂面，纸带、手指与袖口清楚。黑白底、实景试排及双格式检查通过。
- 接入 1.2.5-month · `c02_be01_table`。
- 变更 —
