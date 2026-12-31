# claude_here_v1 · 克劳迪娅 · 举起一张纸

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 16:54 +0800
- 来源 1.2.4-month · [试胆与屏内手势](../web-remote.md) · c07_d20b_06，三人同屏时，朋友回信前不用。
- 画面 披肩与透明眼镜，双手将一张乳白色横向空白信纸高高举向屏幕，正对玩家。整张纸在胸口以上，不挡眼睛，纸正面宽且平整，手指只在两侧，方便游戏层写「我在」。紧张温柔地看同伴。纸上无任何文字花纹。
- 复用 已查[本人原装](../../../assets/characters/claude/claude_base_v1.png)、[现有立绘](../../../studio/cast/catalog.json)与[近景手势](../moment-poses.json)。持物、手势、具体情绪须另画。
- 目标 透明人物层 assets/characters/claude/claude_here_v1.{png,webp}。
- 验收要求 人物比例和身份对照本人，衣着与前后相同，手指、视线、持物可辨。isnet-anime 去背清边。黑白底、屏内和字幕试排，双格式可读。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/claude/claude_here_v1.png) 和 [WebP](../../../assets/characters/claude/claude_here_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `claude_base_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `claude_here` 查找，原稿留在 `.raw_assets/characters/claude_here_v1.png`。
  - [参考图、黑底 PNG、白底 WebP、实景与同框试排](../../../studio/cast/moment-remote-claude.jpg)第一行。她从镜片后望向画左的同伴，轻轻偏着头。双手按在信纸左右边缘，领口的雏菊与披肩扣还露在外面。 [纸面四角与逐像素核过的可写区](../web-remote.md#人物图与留白)供游戏层叠字。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (630, 722)，动作取样点 (674, 1239)。单人试排倍率 0.702、眼位 y = 241，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.059%。
- 复核 主对话（/root） · 2026-12-30 · 独立素材验收通过。三人同框时信纸清晰，四角可定位，指尖避开文字。黑白底、实景试排及双格式检查通过。
- 接入 1.2.5-month · 共 5 拍，如 `c04_n170`、`c04_n172`、`c07_d20b_06`。
- 变更 —
