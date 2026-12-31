# deepseek_listen_v1 · 沈浔 · 专心听

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 12:15 +0800
- 来源 主对话 · 用户指定的分场动态差分 · 2026-12-30 · 1.2.3-month · `c06_n184`、`c06_n170` 及同地点、同服饰、同动作。不同服装、道具未到、只在耳机和屏里或进入 CG 时排除。
- 画面 侧过来对着画面右边说话的人，肩膀自然放低，一只手拢在耳旁。尾巴下垂，抿嘴专注，没拿汤碗。 蓝白工作装，实际衣装按[分场](../scenes.json)和[接入表](../../../scripts/performance/staging.json)复核。
- 复用 查过[图册](../../../studio/cast/catalog.json)和[本人原装](../../../assets/characters/deepseek/deepseek_base_v1.png)。同一张立姿无法交代该动作。参照本人 base_v1，着装另查本人的对应服装差分。暂用现有同装。
- 目标 高 · 透明人物层一张，[人物目录](../../../assets/characters/deepseek/) 下 deepseek_listen_v1.{png,webp}。1368 × 1824。
- 验收要求 对照脸、饰物、腰身重心、道具数量和手部。保持高反差纯色底原图，isnet-anime 去背。黑白底、双格式与游戏中景试排，关键动作在字幕以上。共用中性光。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/deepseek/deepseek_listen_v1.png) 与 [WebP](../../../assets/characters/deepseek/deepseek_listen_v1.webp)，均为 1368 × 1824。内置 imagegen 以本人 `deepseek_base_v1` 为唯一造型基准，以 isnet-anime 去背并清边。[完整提示词 CH-DS-16](../cast-editions.json)与原稿 `.raw_assets/characters/deepseek_listen_v1.png` 已留存。
  - [本人基准、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/action-deepseek.jpg)第四行。侧身望向画面右方，抿嘴将手拢在头鳍下方，鲸尾垂低。按 `c06_n184` 的工作衣装制作。`c06_n170` 为便装，排除。
  - [双格式复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (820, 721)，轮廓差 0.050%。以 Web 单人中景倍率 0.828 对照，关键动作取样点距下方 26% 对白框上沿 323 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第四行](../../../studio/cast/action-deepseek.jpg)已独立复核，适用工作装侧身聆听。
- 接入 1.2.5-month · 共 28 拍，如 `c01_n040_letter`、`c06_n149`、`c09_n073`。
- 变更 —
