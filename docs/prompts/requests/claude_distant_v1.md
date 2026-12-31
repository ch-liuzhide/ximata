# claude_distant_v1 · 克劳迪娅 · 谢绝时的距离

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-29 22:03 +0800
- 来源 主对话 · 2026-12-29 · 1.1.23-month · `c10_s01m_18`、`c10_s28_04`、`c10_s28_15_peek` 等同衣装、同状态的中近景。按[现行演出表](../../../scripts/performance/staging.json)的出场范围细化，不新增在场者。已进入 CG、未出屏、不同服装和必须手持其他道具的镜头排除。
- 画面 谢绝时的距离。注视前方，琥珀眼睛冷静清醒，薄唇合住完全不笑，收起搭在颈旁的手，两臂安静垂在身侧。无敌意，无书和笔。花饰、黑白发带、细框眼镜与胸前花别针，手里没有书、纸、笔。沿用白天与夜里共用的中性人物光。
- 复用 已查[实物目录](../../../studio/cast/catalog.json)、[本人原装](../../../assets/characters/claude/claude_base_v1.png)与[原镜头服饰](../../../assets/characters/claude/claude_base_v1.webp)。现有常用服装缺此神情，暂以原镜头替代。只以本人 base_v1 原图锁脸，禁止串代。
- 目标 高优先级。透明人物层一张，1368 × 1824，[角色目录](../../../assets/characters/claude/)下的 claude_distant_v1.png 与同名 WebP。
- 验收要求 眼位、发饰、手指、姿态与衣装可读，纯色底经 isnet-anime 去背和清边。复核透明双格式、黑白底与游戏实景中缩小后的识别度。仅按此单制作本键。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/claude/claude_distant_v1.png) 与 [WebP](../../../assets/characters/claude/claude_distant_v1.webp)，均为 1368 × 1824。内置 imagegen 只用 `.raw_assets/characters/claude_base_v1.png` 编辑，[CH-CLD-10 完整提示词](../cast-editions.json)与同名原稿 `.raw_assets/characters/claude_distant_v1.png` 已留存。用 isnet-anime 去背清边。
  - [本人基准、黑白底与单人中景](../../../studio/cast/dialogue-claude.jpg)第一行。两手落到裙侧，嘴唇合上，隔着清透的镜片直视对方。中景能看清眉眼与唇线，头部饰物在取景范围内。
  - [双格式复测](../../../tools/web-staging/check-expressions.mjs)通过。成图双眼中点 (642, 580)，两种格式在 alpha ≥ 128 时的轮廓差为 0.095%。按 `1.2.3-month` 核对过原单列出的节点编号，试排仅用于美术验收。
- 复核 主对话（/root） · 2026-12-30 · 通过。已核对个人图与[试排第一行](../../../studio/cast/dialogue-claude.jpg)，本人造型、面部情绪与空手衣装可辨。
- 接入 1.2.5-month · 共 642 拍，如 `c01_n045_fourth`、`c07_d16f_04`、`c11_d30_yes`。
- 变更 —
