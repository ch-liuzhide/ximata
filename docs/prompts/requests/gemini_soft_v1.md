# gemini_soft_v1 · 双星绫 · 温柔坦率

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-29 22:03 +0800
- 来源 主对话 · 2026-12-29 · 1.1.23-month · `c05_n027`、`c05_n028_truth`、`c05_n316` 等同衣装、同状态的中近景。按[现行演出表](../../../scripts/performance/staging.json)的出场范围细化，不新增在场者。已进入 CG、未出屏、不同服装和必须手持其他道具的镜头排除。
- 画面 温柔坦率。两只异色眼张开看向前方，猫耳放松，小幅闭嘴微笑。手指轻绕一缕发梢。画面左侧眼紫、右侧眼蓝，发卡在画面右侧，无相机、无底片。沿用白天与夜里共用的中性人物光。
- 复用 已查[实物目录](../../../studio/cast/catalog.json)、[本人原装](../../../assets/characters/gemini/gemini_base_v1.png)与[原镜头服饰](../../../assets/characters/gemini/gemini_base_v1.webp)。现有常用服装缺此神情，暂以原镜头替代。只以本人 base_v1 原图锁脸，禁止串代。
- 目标 高优先级。透明人物层一张，1368 × 1824，[角色目录](../../../assets/characters/gemini/)下的 gemini_soft_v1.png 与同名 WebP。
- 验收要求 眼位、发饰、手指、姿态与衣装可读，纯色底经 isnet-anime 去背和清边。复核透明双格式、黑白底与游戏实景中缩小后的识别度。仅按此单制作本键。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/gemini/gemini_soft_v1.png) 与 [WebP](../../../assets/characters/gemini/gemini_soft_v1.webp)，均为 1368 × 1824。内置 imagegen 只用 `.raw_assets/characters/gemini_base_v1.png` 编辑，[CH-GEM-10 完整提示词](../cast-editions.json)与同名原稿 `.raw_assets/characters/gemini_soft_v1.png` 已留存。用 isnet-anime 去背清边。
  - [本人基准、黑白底与单人中景](../../../studio/cast/dialogue-gemini.jpg)第二行。猫耳舒开，异色眼迎向对方，嘴角轻扬，右手食指上绕着淡紫色发梢。绕发的手指在对白区上方。
  - [双格式复测](../../../tools/web-staging/check-expressions.mjs)通过。成图双眼中点 (692, 655)，两种格式在 alpha ≥ 128 时的轮廓差为 0.121%。按 `1.2.3-month` 核对过原单列出的节点编号，试排仅用于美术验收。
- 复核 主对话（/root） · 2026-12-30 · 通过。已核对个人图与[试排第二行](../../../studio/cast/dialogue-gemini.jpg)，本人造型、面部情绪与空手衣装可辨。
- 接入 1.2.5-month · 共 299 拍，如 `c02_n012`、`c05_l150`、`c11_b17_red`。
- 变更 —
