# gemini_grimace_v1 · 双星绫 · 五连拍

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 17:10 +0800
- 来源 1.2.4-month · [日常与试胆夜](../web-playful.md) · c05_n201 那张搞怪自拍，n200 正常取景不用。
- 画面 面向玩家镜头，左手轻轻扒开自己的左下眼皮，右手捏住右侧柔软脸颊，张嘴笑露出一颗小虎牙，异瞳和星夹准确。无手机、无相机。
- 复用 已查[本人原装](../../../assets/characters/gemini/gemini_base_v1.png)、[现有立绘](../../../studio/cast/catalog.json)与[近景手势](../moment-poses.json)，持物与表演需另绘。
- 目标 透明人物层 assets/characters/gemini/gemini_grimace_v1.{png,webp}。
- 验收要求 手指和物件清楚，动作与眼神呼应，原装与前后镜次连续。isnet-anime 去背清边，黑白底和实景试排，双格式。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/gemini/gemini_grimace_v1.png) 和 [WebP](../../../assets/characters/gemini/gemini_grimace_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `gemini_base_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `gemini_grimace` 查找，原稿留在 `.raw_assets/characters/gemini_grimace_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/moment-playful-gemini.jpg)第一行。她用左手食指向下拉蓝眼睛的下眼皮，右手捏自己的脸，扬起嘴角只露左边一颗小虎牙。耳朵和尾巴都翘着。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (706, 739)，动作取样点 (905, 1089)。单人试排倍率 0.820、眼位 y = 317，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.108%。
- 复核 主对话（/root） · 2026-12-30 · 美术交付经独立复核通过。捏脸、拉眼皮、异瞳及单侧虎牙符合基准。黑白底、实景试排及双格式检查通过。
- 接入 1.2.5-month · `c05_n201`、`c05_n202`。
- 变更 2026-12-30 初稿笑时露出一对虎牙。参照本人基准重绘，蓝眼一侧保留一颗，手势和异瞳复查通过。
