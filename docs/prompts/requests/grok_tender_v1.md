# grok_tender_v1 · 格洛克希娅 · 标准服饰

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-29 22:03 +0800
- 来源 主对话 · 2026-12-29 · 1.1.23-month · `c07_d15c_x_02`、`c07_l22a_04`、`c07_l26b_a2` 等同衣装、同状态的中近景。按[现行演出表](../../../scripts/performance/staging.json)的出场范围细化，不新增在场者。已进入 CG、未出屏、不同服装和必须手持其他道具的镜头排除。
- 画面 标准服饰。真心话刚说完，头稍微歪向一侧，目光闪开，面颊泛红，嘴角轻轻上扬，手指轻拢颊边金发。翅膀收低。金色双马尾和粉红发梢，红黑双角，小翅膀。无斧、无麦、无乐器、无耳机。沿用白天与夜里共用的中性人物光。
- 复用 已查[实物目录](../../../studio/cast/catalog.json)、[本人原装](../../../assets/characters/grok/grok_base_v1.png)与[原镜头服饰](../../../assets/characters/grok/grok_unarmed_v1.webp)。现有常用服装缺此神情，暂以原镜头替代。只以本人 base_v1 原图锁脸，禁止串代。
- 目标 高优先级。透明人物层一张，1368 × 1824，[角色目录](../../../assets/characters/grok/)下的 grok_tender_v1.png 与同名 WebP。
- 验收要求 眼位、发饰、手指、姿态与衣装可读，纯色底经 isnet-anime 去背和清边。复核透明双格式、黑白底与游戏实景中缩小后的识别度。仅按此单制作本键。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/grok/grok_tender_v1.png) 与 [WebP](../../../assets/characters/grok/grok_tender_v1.webp)，均为 1368 × 1824。内置 imagegen 只用 `.raw_assets/characters/grok_base_v1.png` 编辑，[CH-GRK-12 完整提示词](../cast-editions.json)与同名原稿 `.raw_assets/characters/grok_tender_v1.png` 已留存。用 isnet-anime 去背清边。
  - [本人基准、黑白底与单人中景](../../../studio/cast/dialogue-grok.jpg)第三行。红着脸移开目光，右手捻住颊边一缕金发，左手搭在腰侧，蝠翼收低。抬手和拢发处在对白区上方。
  - [双格式复测](../../../tools/web-staging/check-expressions.mjs)通过。成图双眼中点 (784, 718)，两种格式在 alpha ≥ 128 时的轮廓差为 0.123%。按 `1.2.3-month` 核对过原单列出的节点编号，试排仅用于美术验收。
- 复核 主对话（/root） · 2026-12-30 · 通过。已核对个人图与[试排第三行](../../../studio/cast/dialogue-grok.jpg)，本人造型、面部情绪与空手衣装可辨。
- 接入 1.2.5-month · 共 274 拍，如 `c01_n018c_read`、`c07_l23b_b1`、`c09_n076`。
- 变更 —
