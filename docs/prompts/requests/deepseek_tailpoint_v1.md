# deepseek_tailpoint_v1 · 沈浔 · 还剩一步

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c06_proof_tail、proof_cough。proof_money 已退到门边，尾巴垂下，不再提示。仅同装实体，远端及 CG 不用。
- 画面 原装无饭碗。身体向旁边让开，尾尖从身旁抬起指向身前屏幕右下方，被发现后装乖。尾尖必须能越过字幕。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/deepseek/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/deepseek/deepseek_tailpoint_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/deepseek/deepseek_tailpoint_v1.png) 与 [WebP](../../../assets/characters/deepseek/deepseek_tailpoint_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `deepseek_base_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-DS-21](../cast-editions.json)和原稿 `.raw_assets/characters/deepseek_tailpoint_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-deepseek.jpg)第四行。身子挪到左侧，手背在身后，鼓嘴望向旁边，蓝色尾鳍抬高，右边的尖尖指向右下。尾尖已越过对白框，在 `proof_tail` 提示，`proof_cough` 被逮住，退到门边后不再使用。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (534, 680)，双格式轮廓差 0.061%。按倍率 0.802、眼位 y = 353 试排，关键部位距对白框上沿 y = 630 留 26 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第四行](../../../studio/cast/gesture-deepseek.jpg)已独立复核，尾尖和动作方向在小屏可读。
- 接入 1.2.5-month · 共 6 拍，如 `c01_n039`、`c06_proof_tail`、`c07_d18a_p2_04`。
- 变更 2026-12-30 13:32 +0800 · 角色组 expressions 复核剧本中的持物和站位，挪回实际动作发生时。
