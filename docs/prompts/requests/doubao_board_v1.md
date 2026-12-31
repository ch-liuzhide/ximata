# doubao_board_v1 · 窦暖 · 举到一半的画板

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 16:54 +0800
- 来源 1.2.4-month · [试胆与屏内手势](../web-remote.md) · c05_n159 举到一半停住，c09_n642_save 进房前举牌，c08_n173 画板翻面，尚未围围巾的举板均可复用。
- 画面 不围围巾，短发米白马甲，与 emptyhand 同服装。将横向奶白速写纸板举在胸前，等待对面说话，抿嘴的关心神情。薄板正面对玩家略有倾斜，手在两侧，整张纸尽量宽阔，纸面全空白，方便游戏层补字或绘画，不挡眼。
- 复用 已查[本人原装](../../../assets/characters/doubao/doubao_base_v1.png)、[现有立绘](../../../studio/cast/catalog.json)与[近景手势](../moment-poses.json)。持物、手势、具体情绪须另画。
- 目标 透明人物层 assets/characters/doubao/doubao_board_v1.{png,webp}。
- 验收要求 人物比例和身份对照本人，衣着与前后相同，手指、视线、持物可辨。isnet-anime 去背清边。黑白底、屏内和字幕试排，双格式可读。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/doubao/doubao_board_v1.png) 和 [WebP](../../../assets/characters/doubao/doubao_board_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `doubao_base_v1`、`doubao_emptyhand_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `doubao_board` 查找，原稿留在 `.raw_assets/characters/doubao_board_v1.png`。
  - [参考图、黑底 PNG、白底 WebP、实景与同框试排](../../../studio/cast/moment-remote-doubao.jpg)第一行。米白短袖、斜挎包、没有围巾。她抿住嘴，等对方往下说，两边指尖攀着微微倾斜的画板。 [纸面四角与逐像素核过的可写区](../web-remote.md#人物图与留白)供游戏层叠字。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (653, 592)，动作取样点 (440, 1243)。单人试排倍率 0.583、眼位 y = 224，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.032%。
- 复核 主对话（/root） · 2026-12-30 · 独立素材验收通过。画板倾角与纸边无误，手指让出可写区域，神情符合停顿。黑白底、实景试排及双格式检查通过。
- 接入 1.2.5-month · 共 6 拍，如 `c05_n159`、`c09_n079`、`c09_n642_save`。
- 变更 —
