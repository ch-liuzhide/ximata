# qwen_soup_v1 · 苏千问 · 半碗就好

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 15:42 +0800
- 来源 主对话 · 用户授权 · 1.2.4-month。c01_n064_soup 她舀好半碗汤递给玩家。n064_bowl 她先递出空碗，n064_serve 由玩家盛汤，均不使用本图。
- 画面 她浅笑着略微俯身，将盛了半碗清汤的小白瓷碗向画面左前方递。一手托底一手扶碗侧，水面端平，几缕葱花和清淡水汽。手指避开碗口，不画奶茶、折扇或茶盏。
- 复用 已对照[基准](../../../assets/characters/qwen/qwen_base_v1.png)、[现有透明素材](../../../assets/characters/qwen/)及[首周编排](../web-week-one.md)。除单内注明外均为本人的基准装束。
- 目标 高 · 透明人物层 assets/characters/qwen/qwen_soup_v1.{png,webp}。
- 验收要求 一张只画本人。手部、握法、重心、衣着和眼线符合场次。纯色底，isnet-anime 去背清边。黑底、白底、字幕和实景试排，双格式检查。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/qwen/qwen_soup_v1.png) 和 [WebP](../../../assets/characters/qwen/qwen_soup_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `qwen_base_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `qwen_soup` 查找，原稿留在 `.raw_assets/characters/qwen_soup_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/moment-week-qwen.jpg)第一行。她垂着肩微笑，将白瓷碗稍往画左送。右手掌心托底，左手轻扶碗边，汤上浮着几撮绿葱，白色内壁露出一圈。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (763, 744)，动作取样点 (662, 1252)。单人试排倍率 0.673、眼位 y = 262，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.044%。
- 复核 主对话（/root） · 2026-12-30 · 独立素材验收通过。一手托底，一手扶着半碗汤，葱花和碗内白边都可见。黑白底、实景试排和双格式检查通过。
- 接入 1.2.5-month · `c01_n064_soup`。
- 变更 2026-12-30 15:44 +0800 · 角色组 expressions 与主对话核对。只有 n064_soup 由她盛好汤。n064_bowl 是她请玩家盛汤，排除这一拍。
