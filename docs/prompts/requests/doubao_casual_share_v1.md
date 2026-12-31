# doubao_casual_share_v1 · 窦暖 · 挽半圈

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c09_n603 至 n608、n963 至 n966。在捂嘴、收手、进入 CG 时换出。原装取书分支不使用。仅同装实体，远端及 CG 不用。
- 画面 栗色长袖风衣、红围巾。将带白色针脚的半条围巾轻轻托到对面肩头，稍微抬起脸，耳朵红了，围巾连在脖子上。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/doubao/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/doubao/doubao_casual_share_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/doubao/doubao_casual_share_v1.png) 与 [WebP](../../../assets/characters/doubao/doubao_casual_share_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `doubao_base_v1`、`doubao_casual_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-DB-20](../cast-editions.json)和原稿 `.raw_assets/characters/doubao_casual_share_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-doubao.jpg)第四行。风衣袖扣露在外面，侧脸微红。左手护住颈前织纹，右手把有一小截白针脚的那半条围巾举高向左送。沿 `n603`、`n608` 到 `n963` 保持栗色风衣。适合递出、匀出两指宽和整理边角，已搭肩时请用近景收掉手中流苏。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (593, 566)，双格式轮廓差 0.017%。按倍率 0.549、眼位 y = 202 试排，关键部位距对白框上沿 y = 630 留 122 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第四行](../../../studio/cast/gesture-doubao.jpg)已独立复核，栗色风衣与两段红围巾清楚，捂嘴的 CG 由主对话接续。
- 接入 1.2.5-month · 共 5 拍，如 `c09_n603`、`c09_n605`、`c09_n608`。
- 变更 2026-12-30 13:36 +0800 · 角色组 expressions 复核真实跳转。主对话确认 n962 取书与 n975 赠书用短外套，n603 至 n608 分支汇到 n963 后仍穿风衣。
