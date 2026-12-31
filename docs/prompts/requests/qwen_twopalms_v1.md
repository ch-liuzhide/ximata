# qwen_twopalms_v1 · 苏千问 · 把手都给你

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 14:40 +0800
- 来源 主对话 · 用户授权 · 1.2.4-month。c08_l_005 收好扇子后，在伞下向玩家伸手。
- 画面 基准衣袖和头饰，扇和纸都已收好。两手从宽袖里伸到身前，掌心向上等人来牵，手腕分开，轻笑望向对方，眼睛略湿润。不画男主。
- 复用 已查[基准](../../../assets/characters/qwen/qwen_base_v1.png)和[镜次](../web-moments.md)。场合、物品和服装与相邻拍连续。暴露旧道具或错误服装的拍次不用。
- 目标 透明人物层 assets/characters/qwen/qwen_twopalms_v1.{png,webp}。
- 验收要求 男女主不同时入图。五指、眼线、持物与服装对照本人，高反差纯色底，isnet-anime 去背清边。黑底、白底和字幕试排，双格式可读。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/qwen/qwen_twopalms_v1.png) 和 [WebP](../../../assets/characters/qwen/qwen_twopalms_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `qwen_base_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `qwen_twopalms` 查找，原稿留在 `.raw_assets/characters/qwen_twopalms_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/moment-qwen.jpg)第四行。两只手掌从袖口伸出来，掌心微仰，手腕分开，抬眼笑着等对方来牵。纸和扇子已经收起。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (700, 647)，动作取样点 (900, 1215)。单人试排倍率 0.667、眼位 y = 225，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.045%。
- 复核 主对话（/root） · 2026-12-30 · 独立素材验收通过。两腕分开，掌心朝上，纸扇均已收好。黑白底、实景叠图和双轨复测通过。
- 接入 1.2.5-month · `c01_n064_both`、`c01_n064_bet_steam`、`c08_l_005`。
- 变更 —
