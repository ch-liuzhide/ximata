# gemini_snicker_v1 · 双星绫 · 没憋住

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 14:40 +0800
- 来源 主对话 · 用户授权 · 1.2.4-month。c05_f046、f137 和玩家笑场。c05_f045 还在咬唇，不出现。
- 画面 基准装。眼睛笑弯，张嘴真笑，右手用指背去遮又来不及，左手抱着肚子，肩膀上提，耳朵一高一低。无相机、手机。
- 复用 已查[基准](../../../assets/characters/gemini/gemini_base_v1.png)和[镜次](../web-moments.md)。场合、物品和服装与相邻拍连续。暴露旧道具或错误服装的拍次不用。
- 目标 透明人物层 assets/characters/gemini/gemini_snicker_v1.{png,webp}。
- 验收要求 男女主不同时入图。五指、眼线、持物与服装对照本人，高反差纯色底，isnet-anime 去背清边。黑底、白底和字幕试排，双格式可读。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/gemini/gemini_snicker_v1.png) 和 [WebP](../../../assets/characters/gemini/gemini_snicker_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `gemini_base_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `gemini_snicker` 查找，原稿留在 `.raw_assets/characters/gemini_snicker_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/moment-gemini.jpg)第一行。耳尖一高一低，肩膀耸起，笑得露出小虎牙。右手还没来得及掩口，左手已经抱住肚子。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (703, 774)，动作取样点 (745, 1362)。单人试排倍率 0.576、眼位 y = 265，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.069%。
- 复核 主对话（/root） · 2026-12-30 · 独立素材验收通过。双眼笑弯，手臂一收一抬，彩色袖口完整。黑白底、实景叠图和双轨复测通过。
- 接入 1.2.5-month · 共 12 拍，如 `c02_bay_office1`、`c05_f046`、`c09_n398`。
- 变更 —
