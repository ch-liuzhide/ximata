# doubao_laughing_v1 · 窦暖 · 开心笑开，眼睛弯成月牙，一手轻扬招呼对方，不遮脸，像向在场的朋友说话

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-29 22:03 +0800
- 来源 主对话 · 2026-12-29 · 1.1.23-month · `c09_n023`、`c09_n217`、`c09_n667` 等同衣装、同状态的中近景。按[现行演出表](../../../scripts/performance/staging.json)的出场范围细化，不新增在场者。已进入 CG、未出屏、不同服装和必须手持其他道具的镜头排除。
- 画面 开心笑开，眼睛弯成月牙，一手轻扬招呼对方，不遮脸，像向在场的朋友说话。栗色齐颌短发、耳钉、米白外套、斜挎包和灰裤。空手，无围巾、画板、纸笔或其他物件。沿用白天与夜里共用的中性人物光。
- 复用 已查[实物目录](../../../studio/cast/catalog.json)、[本人原装](../../../assets/characters/doubao/doubao_base_v1.png)与[原镜头服饰](../../../assets/characters/doubao/doubao_emptyhand_v1.webp)。现有常用服装缺此神情，暂以原镜头替代。只以本人 base_v1 原图锁脸，禁止串代。
- 目标 高优先级。透明人物层一张，1368 × 1824，[角色目录](../../../assets/characters/doubao/)下的 doubao_laughing_v1.png 与同名 WebP。
- 验收要求 眼位、发饰、手指、姿态与衣装可读，纯色底经 isnet-anime 去背和清边。复核透明双格式、黑白底与游戏实景中缩小后的识别度。仅按此单制作本键。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/doubao/doubao_laughing_v1.png) 与 [WebP](../../../assets/characters/doubao/doubao_laughing_v1.webp)，均为 1368 × 1824。内置 imagegen 只用 `.raw_assets/characters/doubao_base_v1.png` 编辑，[CH-DB-11 完整提示词](../cast-editions.json)与同名原稿 `.raw_assets/characters/doubao_laughing_v1.png` 已留存。用 isnet-anime 去背清边。
  - [本人基准、黑白底与单人中景](../../../studio/cast/dialogue-doubao.jpg)第三行。闭眼开怀笑，右掌在肩边展开向人招手，五指分明，肩上留着挎包。挥手时掌心朝前，五指均在对白区上方。
  - [双格式复测](../../../tools/web-staging/check-expressions.mjs)通过。成图双眼中点 (651, 556)，两种格式在 alpha ≥ 128 时的轮廓差为 0.028%。按 `1.2.3-month` 核对过原单列出的节点编号，试排仅用于美术验收。
- 复核 主对话（/root） · 2026-12-30 · 通过。发梢清边后的[试排第三行](../../../studio/cast/dialogue-doubao.jpg)与透明双格式已送复核，扬手招呼可辨。
- 接入 1.2.5-month · 共 361 拍，如 `c01_n050_home`、`c07_l27b_p2_01`、`c11_b17_pad`。
- 变更 2026-12-30 12:11 +0800 · 角色组放大检查发现栗色短发缝隙有青色残边，经主对话确认，沿用原稿与蒙版去除溢色后重新验收。
  - 2026-12-30 12:13 +0800 · 已用同一蒙版去除发丝间青边，重出双格式和试排。按透明度加权的青色分量峰值从 74.9 降至 15.7，已复查发梢、黑白底和单人中景。
