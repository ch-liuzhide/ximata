# doubao_sticks_v1 · 窦暖 · 还有汤呢

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 14:40 +0800
- 来源 主对话 · 用户授权 · 1.2.4-month。c01_n019a_edge、n019a_towel，或 n019a_return 塞回纸巾后，至 n019a_wipe 放低筷子前。n019a_let 纸仍在窦暖手里，不用此图。
- 画面 用 cg_doubao_taut 的姿势和脸作接点，基准米白短袖、短发，未围围巾。一只手已经松开纸巾，手指微曲，右手仍把一双原木筷举在脸旁。担心地俯身看玩家画外的左手。无餐碗、无纸、无男主。
- 复用 已查[基准](../../../assets/characters/doubao/doubao_base_v1.png)和[镜次](../web-moments.md)。场合、物品和服装与相邻拍连续。暴露旧道具或错误服装的拍次不用。
- 目标 透明人物层 assets/characters/doubao/doubao_sticks_v1.{png,webp}。
- 验收要求 男女主不同时入图。五指、眼线、持物与服装对照本人，高反差纯色底，isnet-anime 去背清边。黑底、白底和字幕试排，双格式可读。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/doubao/doubao_sticks_v1.png) 和 [WebP](../../../assets/characters/doubao/doubao_sticks_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `doubao_base_v1`、`doubao_emptyhand_v1`、`cg_doubao_taut` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `doubao_sticks` 查找，原稿留在 `.raw_assets/characters/doubao_sticks_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/moment-doubao.jpg)第二行。短袖、无围巾。她担心地俯身向左下方看，右手还在脸旁举着两根原木筷，左手空着、手指略曲。画面里没有纸。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (611, 766)，动作取样点 (920, 1220)。单人试排倍率 0.718、眼位 y = 278，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.061%。
- 复核 主对话（/root） · 2026-12-30 · 独立素材验收通过。右手两根竹筷完整，左手无纸，未围围巾。黑白底、实景叠图和双轨复测通过。
- 接入 1.2.5-month · `c01_n019a_edge`、`c01_n019a_towel`、`c01_n019a_return`、`c01_n019a_wipe`。
- 变更 2026-12-30 14:43 +0800 · 角色组 expressions 与主对话复核。沿两条分支逐拍核对纸巾归属和放低筷子的时机。
