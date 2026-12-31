# deepseek_dry_v1 · 沈浔 · 我来擦

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 17:10 +0800
- 来源 1.2.4-month · [日常与试胆夜](../web-playful.md) · c04_n144、c06_n551 接过洗好的碗时，离开水池就不出现。
- 画面 基准女仆装，手里捏着一块叠起的象牙色棉质方布，正要接男主洗好的碗来擦。抿嘴有一点心事，视线朝男主手边，不持碗。
- 复用 已查[本人原装](../../../assets/characters/deepseek/deepseek_base_v1.png)、[现有立绘](../../../studio/cast/catalog.json)与[近景手势](../moment-poses.json)，持物与表演需另绘。
- 目标 透明人物层 assets/characters/deepseek/deepseek_dry_v1.{png,webp}。
- 验收要求 手指和物件清楚，动作与眼神呼应，原装与前后镜次连续。isnet-anime 去背清边，黑白底和实景试排，双格式。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/deepseek/deepseek_dry_v1.png) 和 [WebP](../../../assets/characters/deepseek/deepseek_dry_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `deepseek_base_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `deepseek_dry` 查找，原稿留在 `.raw_assets/characters/deepseek_dry_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/moment-playful-deepseek.jpg)第二行。沈浔垂眼望着画左，侧过身伸出空掌。另一手捏着叠好的浅色棉布一角，蓝双线锁边从指缝垂下来。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (580, 770)，动作取样点 (715, 1271)。单人试排倍率 0.656、眼位 y = 275，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.080%。
- 复核 主对话（/root） · 2026-12-30 · 美术交付经独立复核通过。棉布和准备接碗的空手清晰。黑白底、实景试排及双格式检查通过。
- 接入 1.2.5-month · `c04_n144`、`c06_n551`。
- 变更 —
