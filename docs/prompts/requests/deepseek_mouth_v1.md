# deepseek_mouth_v1 · 沈浔 · 跟着读那个吗

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 15:42 +0800
- 来源 主对话 · 用户授权 · 1.2.4-month。c01_n040_replay 至 n040_lips 听第二遍，n040_smile 说出答案就松开手。
- 画面 双眼弯弯，抿着笑意试念最后一个字，唇形轻开。一只食指轻点自己的下唇旁，另一臂自然放低。画面里没有手机和碗。
- 复用 已对照[基准](../../../assets/characters/deepseek/deepseek_base_v1.png)、[现有透明素材](../../../assets/characters/deepseek/)及[首周编排](../web-week-one.md)。除单内注明外均为本人的基准装束。
- 目标 高 · 透明人物层 assets/characters/deepseek/deepseek_mouth_v1.{png,webp}。
- 验收要求 一张只画本人。手部、握法、重心、衣着和眼线符合场次。纯色底，isnet-anime 去背清边。黑底、白底、字幕和实景试排，双格式检查。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/deepseek/deepseek_mouth_v1.png) 和 [WebP](../../../assets/characters/deepseek/deepseek_mouth_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `deepseek_base_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `deepseek_mouth` 查找，原稿留在 `.raw_assets/characters/deepseek_mouth_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/moment-week-deepseek.jpg)第二行。右手食指轻点下唇旁边，睫毛弯起来，嘴唇拢成一个小圆。左臂垂下，尾鳍放低，手机留在画外。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (630, 713)，动作取样点 (1053, 1347)。单人试排倍率 0.585、眼位 y = 233，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.054%。
- 复核 主对话（/root） · 2026-12-30 · 独立素材验收通过。食指落在下唇旁，手里已无手机。黑白底、实景试排和双格式检查通过。
- 接入 1.2.5-month · `c01_n040_replay`、`c01_n040_lips`、`c02_n173`。
- 变更 —
