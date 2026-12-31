# grok_fangs_v1 · 格洛克希娅 · 鬼脸扑过来

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 16:54 +0800
- 来源 1.2.4-month · [试胆与屏内手势](../web-remote.md) · c07_d20b_02、_03，c03_n212，c04_n167，c05_n197，c08_n176 等试胆登场时。
- 画面 黑红短夹克，金色双马尾、小角和双翼，双手扣紧一张夸张的自制纸面具，两眼从挖出的眼洞望过来。面具是手绘的两根大獠牙加一排小尖牙的搞笑鬼脸。身体前倾，正往前扑。不能画成她真的变身，不能带斧头。
- 复用 已查[本人原装](../../../assets/characters/grok/grok_base_v1.png)、[现有立绘](../../../studio/cast/catalog.json)与[近景手势](../moment-poses.json)。持物、手势、具体情绪须另画。
- 目标 透明人物层 assets/characters/grok/grok_fangs_v1.{png,webp}。
- 验收要求 人物比例和身份对照本人，衣着与前后相同，手指、视线、持物可辨。isnet-anime 去背清边。黑白底、屏内和字幕试排，双格式可读。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/grok/grok_fangs_v1.png) 和 [WebP](../../../assets/characters/grok/grok_fangs_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `grok_base_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `grok_fangs` 查找，原稿留在 `.raw_assets/characters/grok_fangs_v1.png`。
  - [参考图、黑底 PNG、白底 WebP、实景与同框试排](../../../studio/cast/moment-remote-grok.jpg)第一行。双手黑指甲扣紧剪出的纸面具。两只红眼从挖孔里望出来，记号笔画出长獠牙和小尖牙。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (703, 877)，动作取样点 (695, 1380)。单人试排倍率 0.644、眼位 y = 280，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.097%。
- 复核 主对话（/root） · 2026-12-30 · 独立素材验收通过。两手扣住纸面具，双眼从眼孔里望出来，纸牙与后图一致，细缝已清边。黑白底、实景试排及双格式检查通过。
- 接入 1.2.5-month · 共 9 拍，如 `c03_n212`、`c05_n198`、`c08_n176`。
- 变更 2026-12-30 角色组自行复看三倍细节，补清青蓝底在发丝或镂空处的余色。沿用原画、眼位与动作坐标。
