# deepseek_again_v1 · 沈浔 · 我想记慢的那回

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 14:40 +0800
- 来源 主对话 · 用户授权 · 1.2.4-month。c06_n861 从楼下单元门再走一次，n860 还在拿笔。
- 画面 基准装，胸前收好小本，笔已给对方。空出的那只手往斜前伸给玩家，手指微蜷，仰脸等他答应，像在邀请他和自己慢慢走。衣服与 cg_deepseek_eighty_metres 一致。
- 复用 已查[基准](../../../assets/characters/deepseek/deepseek_base_v1.png)和[镜次](../web-moments.md)。场合、物品和服装与相邻拍连续。暴露旧道具或错误服装的拍次不用。
- 目标 透明人物层 assets/characters/deepseek/deepseek_again_v1.{png,webp}。
- 验收要求 男女主不同时入图。五指、眼线、持物与服装对照本人，高反差纯色底，isnet-anime 去背清边。黑底、白底和字幕试排，双格式可读。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/deepseek/deepseek_again_v1.png) 和 [WebP](../../../assets/characters/deepseek/deepseek_again_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `deepseek_base_v1`、`cg_deepseek_eighty_metres` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `deepseek_again` 查找，原稿留在 `.raw_assets/characters/deepseek_again_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/moment-deepseek.jpg)第四行。左手收住胸前的小本子，笔已不在她身上。她仰脸望向玩家，空出的右掌略弯，等对方答应。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (677, 709)，动作取样点 (993, 1366)。单人试排倍率 0.552、眼位 y = 241，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.039%。
- 复核 主对话（/root） · 2026-12-30 · 独立素材验收通过。原装与单元门场次相符，小本、伸出的右手和尾鳍清楚。黑白底、实景叠图和双轨复测通过。
- 接入 1.2.5-month · `c04_n484`、`c06_n861`。
- 变更 —
