# deepseek_manual_v1 · 沈浔 · 先给叔看这本

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 14:40 +0800
- 来源 主对话 · 用户授权 · 1.2.4-month。c06_n732、n738。刚架桌、打开饭盒和交回本子后都不用。
- 画面 便装蓝色背带裤，蓝色高领毛衣和白水手领参照本人 casual_v1，头鳍、发尾与鲸尾仍按本人原装。手从胸前递出一册薄薄的浅蓝装订手册，向前说话，手指从下托稳。素面封皮，不加任何字或图形。尾巴微翘。无饭碗。
- 复用 已查[基准](../../../assets/characters/deepseek/deepseek_base_v1.png)和[镜次](../web-moments.md)。场合、物品和服装与相邻拍连续。暴露旧道具或错误服装的拍次不用。
- 目标 透明人物层 assets/characters/deepseek/deepseek_manual_v1.{png,webp}。
- 验收要求 男女主不同时入图。五指、眼线、持物与服装对照本人，高反差纯色底，isnet-anime 去背清边。黑底、白底和字幕试排，双格式可读。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/deepseek/deepseek_manual_v1.png) 和 [WebP](../../../assets/characters/deepseek/deepseek_manual_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `deepseek_base_v1`、`deepseek_casual_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `deepseek_manual` 查找，原稿留在 `.raw_assets/characters/deepseek_manual_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/moment-deepseek.jpg)第一行。蓝高领毛衣、白水手领和背带裤。她向左递出一册浅蓝手册，一手扶书脊，一手托书底。笔仍在胸袋里，鲸尾在右侧翘起。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (647, 694)，动作取样点 (991, 1366)。单人试排倍率 0.565、眼位 y = 224，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.092%。
- 复核 主对话（/root） · 2026-12-30 · 独立素材验收通过。便装、浅蓝手册、胸袋里的笔和鲸尾符合交接。黑白底、实景叠图和双轨复测通过。
- 接入 1.2.5-month · `c06_n732`、`c06_n737`、`c06_n738`。
- 变更 2026-12-30 14:43 +0800 · 角色组 expressions 与主对话复核。c06_n731 至 n755 在贴膜摊穿背带裤，本图按当场便装制作，资源键不变。
