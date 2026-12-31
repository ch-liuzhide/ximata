# qwen_shaky_v1 · 苏千问 · 手还拿不稳

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c08_fd30_12 手悬在确认键上和 fd30_16 读完信抬头。fd30_13 双手攥在膝头和确认后暂不用。仅同装实体，远端及 CG 不用。
- 画面 原装，伸出微微发颤的右手，左手轻轻扶着右腕，咬住下唇努力让手稳下来，含泪浅笑，等正前方的人答复。手里无扇无饮料，键盘不入画。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/qwen/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/qwen/qwen_shaky_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/qwen/qwen_shaky_v1.png) 与 [WebP](../../../assets/characters/qwen/qwen_shaky_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `qwen_base_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-QWN-18](../cast-editions.json)和原稿 `.raw_assets/characters/qwen_shaky_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-qwen.jpg)第三行。右手悬在前面，左手轻扶手腕。双唇小心地抿住，蓝眼里含着泪光，微微抬头等答复。`fd30_12` 按键前及 `fd30_16` 说「怎么倒看得我心动了」时可用，`fd30_13` 已把手收到膝盖。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (716, 679)，双格式轮廓差 0.068%。按倍率 0.500、眼位 y = 202 试排，关键部位距对白框上沿 y = 630 留 83 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第三行](../../../studio/cast/gesture-qwen.jpg)已独立复核，空手叠压右腕、手指微颤的动作清楚。
- 接入 1.2.5-month · `c08_fd30_12`、`c08_fd30_16`。
- 变更 2026-12-30 13:44 +0800 · 角色组 expressions 按实物在手与情境核对时点，主对话同意后调整。
