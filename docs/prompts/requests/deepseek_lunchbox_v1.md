# deepseek_lunchbox_v1 · 沈浔 · 脆骨还在

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 14:40 +0800
- 来源 主对话 · 用户授权 · 1.2.4-month。c06_rib_taste、rib_rank、n742、n743。没拿到饭盒的段落不出现。
- 画面 便装蓝色背带裤，参照本人 casual_v1。笑着鼓起一点腮帮子，左手托打开的小分格饭盒，里面一块酱色小排，右手竹筷举在一旁。头鳍保留，鲸尾开心翘起。绝无大碗白饭。
- 复用 已查[基准](../../../assets/characters/deepseek/deepseek_base_v1.png)和[镜次](../web-moments.md)。场合、物品和服装与相邻拍连续。暴露旧道具或错误服装的拍次不用。
- 目标 透明人物层 assets/characters/deepseek/deepseek_lunchbox_v1.{png,webp}。
- 验收要求 男女主不同时入图。五指、眼线、持物与服装对照本人，高反差纯色底，isnet-anime 去背清边。黑底、白底和字幕试排，双格式可读。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/deepseek/deepseek_lunchbox_v1.png) 和 [WebP](../../../assets/characters/deepseek/deepseek_lunchbox_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `deepseek_base_v1`、`deepseek_casual_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `deepseek_lunchbox` 查找，原稿留在 `.raw_assets/characters/deepseek_lunchbox_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/moment-deepseek.jpg)第三行。左手托住打开的分格饭盒，小格里单放一块酱色小排。右手竹筷停在脸边，脸颊鼓了一点，鲸尾抬起。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (637, 639)，动作取样点 (992, 1353)。单人试排倍率 0.532、眼位 y = 224，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.084%。
- 复核 主对话（/root） · 2026-12-30 · 独立素材验收通过。便装不变，分格饭盒、小排和右手竹筷清楚。黑白底、实景叠图和双轨复测通过。
- 接入 1.2.5-month · `c06_rib_taste`、`c06_rib_rank`、`c06_n742`、`c06_n743`。
- 变更 2026-12-30 14:43 +0800 · 角色组 expressions 与主对话复核。c06_n731 至 n755 在贴膜摊穿背带裤，本图按当场便装制作，资源键不变。
