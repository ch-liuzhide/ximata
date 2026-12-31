# deepseek_bashful_v1 · 沈浔 · 准备开口

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-29 22:03 +0800
- 来源 主对话 · 2026-12-29 · 1.1.23-month · `c06_n038`、`c06_n308`、`c06_n315` 等同衣装、同状态的中近景。按[现行演出表](../../../scripts/performance/staging.json)的出场范围细化，不新增在场者。已进入 CG、未出屏、不同服装和必须手持其他道具的镜头排除。
- 画面 准备开口。蓝眼从下往上看，面颊明显泛红，抿嘴浅笑，手指轻捏围裙边。发带、鳍耳、发卷、深蓝裙和白围裙，空手，不带饭碗、筷子和账本。沿用白天与夜里共用的中性人物光。
- 复用 已查[实物目录](../../../studio/cast/catalog.json)、[本人原装](../../../assets/characters/deepseek/deepseek_base_v1.png)与[原镜头服饰](../../../assets/characters/deepseek/deepseek_emptyhand_v1.webp)。现有常用服装缺此神情，暂以原镜头替代。只以本人 base_v1 原图锁脸，禁止串代。
- 目标 高优先级。透明人物层一张，1368 × 1824，[角色目录](../../../assets/characters/deepseek/)下的 deepseek_bashful_v1.png 与同名 WebP。
- 验收要求 眼位、发饰、手指、姿态与衣装可读，纯色底经 isnet-anime 去背和清边。复核透明双格式、黑白底与游戏实景中缩小后的识别度。仅按此单制作本键。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/deepseek/deepseek_bashful_v1.png) 与 [WebP](../../../assets/characters/deepseek/deepseek_bashful_v1.webp)，均为 1368 × 1824。内置 imagegen 只用 `.raw_assets/characters/deepseek_base_v1.png` 编辑，[CH-DS-11 完整提示词](../cast-editions.json)与同名原稿 `.raw_assets/characters/deepseek_bashful_v1.png` 已留存。用 isnet-anime 去背清边。
  - [本人基准、黑白底与单人中景](../../../studio/cast/dialogue-deepseek.jpg)第二行。低着头抬眼浅笑，双颊发红，右手捏住白围裙边，发卷完整扬起。单人中景能看清红晕和抬眼，捏裙边的手低于对白区上沿。
  - [双格式复测](../../../tools/web-staging/check-expressions.mjs)通过。成图双眼中点 (641, 686)，两种格式在 alpha ≥ 128 时的轮廓差为 0.060%。按 `1.2.3-month` 核对过原单列出的节点编号，试排仅用于美术验收。
- 复核 主对话（/root） · 2026-12-30 · 通过。已核对个人图与[试排第二行](../../../studio/cast/dialogue-deepseek.jpg)，本人造型、面部情绪与空手衣装可辨。若需展示手部，接入时拉远避开对白框。
- 接入 1.2.5-month · 共 180 拍，如 `c01_n039b`、`c06_n320_share`、`c11_b16_reboot_askme`。
- 变更 —
