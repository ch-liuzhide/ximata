# doubao_scarf_offer_v1 · 窦暖 · 先别翻

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c09_n975、n976 和同节点回答。仅递书后按住扉页的片刻，松开手或玩家翻书时不用。仅同装实体，远端及 CG 不用。
- 画面 原装米色短袖短外套、红编织围巾，不带包。将一本半开的漫画递向镜头，一根食指压在扉页上，不把落款提前露出来。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/doubao/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/doubao/doubao_scarf_offer_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/doubao/doubao_scarf_offer_v1.png) 与 [WebP](../../../assets/characters/doubao/doubao_scarf_offer_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `doubao_base_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-DB-19](../cast-editions.json)和原稿 `.raw_assets/characters/doubao_scarf_offer_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-doubao.jpg)第三行。围着红围巾近身一笑，左手托出一本偏紫的晚霞封面漫画，右手食指单独按住半开的扉页。薄本、封面与 `n962` 同系，露出一小块空白，落款仍压在下页，`n978` 玩家翻开前退。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (648, 624)，双格式轮廓差 0.018%。按倍率 0.499、眼位 y = 202 试排，关键部位距对白框上沿 y = 630 留 26 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第三行](../../../studio/cast/gesture-doubao.jpg)已独立复核，同类封面、右手压住书页的动作清楚。
- 接入 1.2.5-month · `c09_n975`、`c09_n976_voice`、`c09_n976_seat`、`c09_n976`。
- 变更 2026-12-30 13:36 +0800 · 角色组 expressions 复核真实跳转。主对话确认 n962 取书与 n975 赠书用短外套，n603 至 n608 分支汇到 n963 后仍穿风衣。
