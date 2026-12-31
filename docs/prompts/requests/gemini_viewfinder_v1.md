# gemini_viewfinder_v1 · 双星绫 · 屏息取景

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c05_n177 至 n180 对准老李和按下快门的一段。n179 拍完回看及改请老李选片时切其他动作。仅同装实体，远端及 CG 不用。
- 画面 紫色原装，星形发夹留在蓝眼一边。双手握黑色微单，一眼贴着取景器，一眼微眯。镜头斜向画左，带子挂在颈上。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/gemini/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/gemini/gemini_viewfinder_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/gemini/gemini_viewfinder_v1.png) 与 [WebP](../../../assets/characters/gemini/gemini_viewfinder_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `gemini_base_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-GEM-17](../cast-editions.json)和原稿 `.raw_assets/characters/gemini_viewfinder_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-gemini.jpg)第一行。耳朵竖起，取景器遮住画面左边的紫眼，微眯的蓝眼旁留两颗星。右手食指碰到快门，左掌托镜，镜头朝左。已重制右侧临边的发梢，原稿左右各余 104 和 106 像素。快门响过，切回看动作。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (699, 729)，双格式轮廓差 0.075%。按倍率 0.839、眼位 y = 353 试排，关键部位距对白框上沿 y = 630 留 74 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第一行](../../../studio/cast/gesture-gemini.jpg)已独立复核，右侧马尾留白修复，取景器与蓝眼位置正确。
- 接入 1.2.5-month · 共 6 拍，如 `c05_n177`、`c05_n180`、`c05_te_a006`。
- 变更 2026-12-30 13:38 +0800 · 角色组 expressions 核对手上设备、动作对象和远端条件后调整。
