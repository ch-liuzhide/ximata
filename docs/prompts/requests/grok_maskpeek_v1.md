# grok_maskpeek_v1 · 格洛克希娅 · 等人尖叫

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 16:54 +0800
- 来源 1.2.4-month · [试胆与屏内手势](../web-remote.md) · c04_n168、c07_d20b_x_01 至 d20b_06。与扑过来前后相接，摘下面具后不用。
- 画面 接上一张完全相同的纸面具，单手把面具抬开到脸侧，露出她原先的脸，笑渐渐挂不住，紧张地看向屏幕画左的空位。发型角翼不变。
- 复用 已查[本人原装](../../../assets/characters/grok/grok_base_v1.png)、[现有立绘](../../../studio/cast/catalog.json)与[近景手势](../moment-poses.json)。持物、手势、具体情绪须另画。
- 目标 透明人物层 assets/characters/grok/grok_maskpeek_v1.{png,webp}。
- 验收要求 人物比例和身份对照本人，衣着与前后相同，手指、视线、持物可辨。isnet-anime 去背清边。黑白底、屏内和字幕试排，双格式可读。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/grok/grok_maskpeek_v1.png) 和 [WebP](../../../assets/characters/grok/grok_maskpeek_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `grok_base_v1`、`grok_fangs_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `grok_maskpeek` 查找，原稿留在 `.raw_assets/characters/grok_maskpeek_v1.png`。
  - [参考图、黑底 PNG、白底 WebP、实景与同框试排](../../../studio/cast/moment-remote-grok.jpg)第二行。同一张纸面具已移到脸侧，两个眼孔露出马尾和空隙。她另一只手捏住项链，勉强维持笑容，眼神往画左飘。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (642, 780)，动作取样点 (1086, 975)。单人试排倍率 0.885、眼位 y = 353，取样点比对白框上沿 y = 630 高 104 像素，双格式轮廓差 0.118%。
- 复核 主对话（/root） · 2026-12-30 · 独立素材验收通过。同一张纸面具移至脸侧，视线转向画左，眼孔镂空干净。黑白底、实景试排及双格式检查通过。
- 接入 1.2.5-month · 共 20 拍，如 `c03_n214`、`c05_n200`、`c08_n178`。
- 变更 2026-12-30 角色组自行复看三倍细节，补清青蓝底在发丝或镂空处的余色。沿用原画、眼位与动作坐标。
