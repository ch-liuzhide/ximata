# qwen_walk_v1 · 苏千问 · 跟你随便走

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 16:54 +0800
- 来源 1.2.4-month · [试胆与屏内手势](../web-remote.md) · c08_n138 水榭，走指。不重叠 n130、131 敲扇。
- 画面 基准汉服小瓷帽，含笑低头，右手食指中指朝下，指尖分开前后错落，模拟一个小人走路的手势，左手提袖露腕。不带扇子。画面下沿可带一截木案桌沿，用指尖落在案面。手势放高，不被对白遮挡。
- 复用 已查[本人原装](../../../assets/characters/qwen/qwen_base_v1.png)、[现有立绘](../../../studio/cast/catalog.json)与[近景手势](../moment-poses.json)。持物、手势、具体情绪须另画。
- 目标 透明人物层 assets/characters/qwen/qwen_walk_v1.{png,webp}。
- 验收要求 人物比例和身份对照本人，衣着与前后相同，手指、视线、持物可辨。isnet-anime 去背清边。黑白底、屏内和字幕试排，双格式可读。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/qwen/qwen_walk_v1.png) 和 [WebP](../../../assets/characters/qwen/qwen_walk_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `qwen_base_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `qwen_walk` 查找，原稿留在 `.raw_assets/characters/qwen_walk_v1.png`。
  - [参考图、黑底 PNG、白底 WebP、实景与同框试排](../../../studio/cast/moment-remote-qwen.jpg)第一行。苏千问低头笑起来。左手轻提右袖，右手两指一前一后，走到蓝蝴蝶结边上。 右手两指落点见[手势说明](../web-remote.md#人物图与留白)。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (749, 733)，动作取样点 (649, 1267)。单人试排倍率 0.647、眼位 y = 258，取样点比对白框上沿 y = 630 高 27 像素，双格式轮廓差 0.038%。
- 复核 主对话（/root） · 2026-12-30 · 独立素材验收通过。右手两指错开，左手提袖，水榭中的动作清楚。辫缝已清边。黑白底、实景试排及双格式检查通过。
- 接入 1.2.5-month · `c08_n138`。
- 变更 2026-12-30 角色组自行复看三倍细节，补清粉色底在紫发狭缝的余色。沿用原画、眼位与动作坐标。
