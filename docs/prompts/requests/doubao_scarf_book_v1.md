# doubao_scarf_book_v1 · 窦暖 · 给三号读者

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c09_n962 报刊亭接过新书后，n962_wed 手上还有书时可用。n962_nuts 剥栗子及 n963 牵围巾分支排除。仅同装实体，远端及 CG 不用。
- 画面 原装短袖米色短外套、红围巾，不带包。怀里抱一小摞无字彩色漫画，笑着抽出最上面一本。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/doubao/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/doubao/doubao_scarf_book_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/doubao/doubao_scarf_book_v1.png) 与 [WebP](../../../assets/characters/doubao/doubao_scarf_book_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `doubao_base_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-DB-18](../cast-editions.json)和原稿 `.raw_assets/characters/doubao_scarf_book_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-doubao.jpg)第二行。围好红围巾，左臂抱着三本新漫画，右手捏住最上面那本往外抽，笑得露了齿。漫画以晚霞里亮灯的公寓楼为封面。`n962` 拿书才出现，取栗子时换出。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (665, 555)，双格式轮廓差 0.028%。按倍率 0.549、眼位 y = 202 试排，关键部位距对白框上沿 y = 630 留 69 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第二行](../../../studio/cast/gesture-doubao.jpg)已独立复核，三本封面与提起一本的动作清楚。
- 接入 1.2.5-month · `c09_n962`、`c09_n962_wed`、`c09_n962_nuts`。
- 变更 2026-12-30 13:36 +0800 · 角色组 expressions 复核真实跳转。主对话确认 n962 取书与 n975 赠书用短外套，n603 至 n608 分支汇到 n963 后仍穿风衣。
