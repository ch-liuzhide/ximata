# deepseek_whale_v1 · 沈浔 · 歪嘴鲸鱼

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 16:54 +0800
- 来源 1.2.4-month · [试胆与屏内手势](../web-remote.md) · c03_n216，c07_d20b_06 至 _07 等试胆夜回话，亮灯前不用。
- 画面 蓝发女仆，在脸侧高举一张画着歪嘴、形如饭团的蓝色小鲸鱼鬼脸的方纸，纸角略歪，看得出下半张真脸咬着嘴唇，微微笑，眼神担心。不带饭碗。
- 复用 已查[本人原装](../../../assets/characters/deepseek/deepseek_base_v1.png)、[现有立绘](../../../studio/cast/catalog.json)与[近景手势](../moment-poses.json)。持物、手势、具体情绪须另画。
- 目标 透明人物层 assets/characters/deepseek/deepseek_whale_v1.{png,webp}。
- 验收要求 人物比例和身份对照本人，衣着与前后相同，手指、视线、持物可辨。isnet-anime 去背清边。黑白底、屏内和字幕试排，双格式可读。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/deepseek/deepseek_whale_v1.png) 和 [WebP](../../../assets/characters/deepseek/deepseek_whale_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `deepseek_base_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `deepseek_whale` 查找，原稿留在 `.raw_assets/characters/deepseek_whale_v1.png`。
  - [参考图、黑底 PNG、白底 WebP、实景与同框试排](../../../studio/cast/moment-remote-deepseek.jpg)第二行。她把画着饭团似的小鲸鱼的纸举到脸边，右手拈住歪纸角，左手在领边攥紧。担心地咬着嘴唇笑。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (702, 721)，动作取样点 (356, 1098)。单人试排倍率 0.765、眼位 y = 315，取样点比对白框上沿 y = 630 高 27 像素，双格式轮廓差 0.075%。
- 复核 主对话（/root） · 2026-12-30 · 独立素材验收通过。歪嘴鲸鱼高举在脸边，咬唇和纸角都看得见。黑白底、实景试排及双格式检查通过。
- 接入 1.2.5-month · `c03_n216`、`c07_d20b_06`、`c07_d20b_07`、`c08_n181`。
- 变更 —
