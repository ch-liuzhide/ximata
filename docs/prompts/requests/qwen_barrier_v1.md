# qwen_barrier_v1 · 苏千问 · 这回不续茶

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c08_n265 伸手碰到壶把后，把折扇放到她和茶壶之间。n266 已摸空，n272 扇骨露纸，均不用。仅同装实体，远端及 CG 不用。
- 画面 原装，扇骨横在身前，护住自己，片刻犹豫后坚定抬起眼，不露纸面，不提前画其他物品。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/qwen/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/qwen/qwen_barrier_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/qwen/qwen_barrier_v1.png) 与 [WebP](../../../assets/characters/qwen/qwen_barrier_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `qwen_base_v1`、`qwen_manager_ready_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-QWN-17](../cast-editions.json)和原稿 `.raw_assets/characters/qwen_barrier_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-qwen.jpg)第二行。右手把合扇横到身前，扇头朝画面右侧，左手从壶边收回到肩前，抬头望向右边，紫穗自然垂下。`n265` 扇子横出后，手一离开便切走。`n272` 扇骨露了白纸，不用此图。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (764, 632)，双格式轮廓差 0.046%。按倍率 0.549、眼位 y = 202 试排，关键部位距对白框上沿 y = 630 留 27 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第二行](../../../studio/cast/gesture-qwen.jpg)已独立复核，横挡在茶壶前的折扇位置清楚。
- 接入 1.2.5-month · `c08_n265`。
- 变更 2026-12-30 13:44 +0800 · 角色组 expressions 按实物在手与情境核对时点，主对话同意后调整。
