# qwen_write_v1 · 苏千问 · 再绕一圈

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 14:40 +0800
- 来源 主对话 · 用户授权 · 1.2.4-month。c08_n111、n136_x4、n078 等翻过纸面加一笔时。
- 画面 基准汉服，袖子收在腕后。左手拿一张米白色小纸笺，右手捏黑杆细笔在纸背专注地添一圈，目光落在笔尖，表情认真有点害羞，无扇子。看不到文字。
- 复用 已查[基准](../../../assets/characters/qwen/qwen_base_v1.png)和[镜次](../web-moments.md)。场合、物品和服装与相邻拍连续。暴露旧道具或错误服装的拍次不用。
- 目标 透明人物层 assets/characters/qwen/qwen_write_v1.{png,webp}。
- 验收要求 男女主不同时入图。五指、眼线、持物与服装对照本人，高反差纯色底，isnet-anime 去背清边。黑底、白底和字幕试排，双格式可读。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/qwen/qwen_write_v1.png) 和 [WebP](../../../assets/characters/qwen/qwen_write_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `qwen_base_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `qwen_write` 查找，原稿留在 `.raw_assets/characters/qwen_write_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/moment-qwen.jpg)第一行。右手的黑杆笔斜伸到纸背，笔尖和她的视线落在同一处。左手托住米白小笺，玩家看不到字迹。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (770, 739)，动作取样点 (930, 1133)。单人试排倍率 0.768、眼位 y = 301，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.093%。
- 复核 主对话（/root） · 2026-12-30 · 独立素材验收通过。右肩粗辫、细笔和空白纸背朝向正确。黑白底、实景叠图和双轨复测通过。
- 接入 1.2.5-month · 共 6 拍，如 `c08_n078`、`c08_n250`、`c08_n254`。
- 变更 —
