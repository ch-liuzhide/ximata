# gemini_unsure_v1 · 双星绫 · 面对取舍，迟疑和遗憾

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-29 22:03 +0800
- 来源 主对话 · 2026-12-29 · 1.1.23-month · `c05_l064`、`c05_l161`、`c05_te_b001` 等同衣装、同状态的中近景。按[现行演出表](../../../scripts/performance/staging.json)的出场范围细化，不新增在场者。已进入 CG、未出屏、不同服装和必须手持其他道具的镜头排除。
- 画面 面对取舍，迟疑和遗憾。眉尾低，略垂眼，嘴唇轻抿，猫耳缓缓向两侧低下，手指轻捏自己袖口。画面左侧眼紫、右侧眼蓝，发卡在画面右侧，无相机、无底片。沿用白天与夜里共用的中性人物光。
- 复用 已查[实物目录](../../../studio/cast/catalog.json)、[本人原装](../../../assets/characters/gemini/gemini_base_v1.png)与[原镜头服饰](../../../assets/characters/gemini/gemini_base_v1.webp)。现有常用服装缺此神情，暂以原镜头替代。只以本人 base_v1 原图锁脸，禁止串代。
- 目标 高优先级。透明人物层一张，1368 × 1824，[角色目录](../../../assets/characters/gemini/)下的 gemini_unsure_v1.png 与同名 WebP。
- 验收要求 眼位、发饰、手指、姿态与衣装可读，纯色底经 isnet-anime 去背和清边。复核透明双格式、黑白底与游戏实景中缩小后的识别度。仅按此单制作本键。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/gemini/gemini_unsure_v1.png) 与 [WebP](../../../assets/characters/gemini/gemini_unsure_v1.webp)，均为 1368 × 1824。内置 imagegen 只用 `.raw_assets/characters/gemini_base_v1.png` 编辑，[CH-GEM-11 完整提示词](../cast-editions.json)与同名原稿 `.raw_assets/characters/gemini_unsure_v1.png` 已留存。用 isnet-anime 去背清边。
  - [本人基准、黑白底与单人中景](../../../studio/cast/dialogue-gemini.jpg)第三行。耳朵向两侧压低，双眼下垂，眉心抬起，一手捏着另一边的袖口。单人中景能看清低垂的双耳，捏袖口处会被对白区挡住。
  - [双格式复测](../../../tools/web-staging/check-expressions.mjs)通过。成图双眼中点 (689, 692)，两种格式在 alpha ≥ 128 时的轮廓差为 0.141%。按 `1.2.3-month` 核对过原单列出的节点编号，试排仅用于美术验收。
- 复核 主对话（/root） · 2026-12-30 · 通过。已核对个人图与[试排第三行](../../../studio/cast/dialogue-gemini.jpg)，本人造型、面部情绪与空手衣装可辨。若需展示手部，接入时拉远避开对白框。
- 接入 1.2.5-month · 共 96 拍，如 `c01_n209`、`c05_l062`、`c08_n059`。
- 变更 —
