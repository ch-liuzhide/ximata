# cg_gemini_orange_soda · 夏日邮戳

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 finales（结局插画） · 认领时间 2026-12-29 22:13 UTC+8
- 来源 主对话 · 2026-12-29 提单 · 2026-12-30 复核 1.2.3-month · 仅在 c05_fe_end013 的 FE-gemini 末拍和本路的回忆手册，其他收尾不出现。
- 画面 四号桌暖夜，面对面，双星绫刚和你碰过杯，得意地笑。两只相互独立的玻璃杯里有冰块和橘色汽水，桌上一本摊开的画册，橙色瓶盖搁在扉页。朋友间庆祝，避免牵手、亲密接触和第三只杯子。
- 复用 已核对[空景](../../../assets/backgrounds/bg_cafe_night.jpg)、[立绘库](../../../studio/cast/catalog.json)、[剧情高光](../web-keyart.md)与[现有实物](../../../assets/cg/)。独立收尾动作见[出图配方](../web-finale.md#夏日邮戳)和[镜头规范](../art-direction.md)。
- 目标 高优先级。1 张 1920 × 1080，assets/cg/cg_gemini_orange_soda.{jpg,webp}。
- 验收要求 关键主体和表情保留在上半部，避开下方字幕和居中结局标题，手、物件数量与剧本一致。有人物时逐一对照本人 base_v1。可变文字不烙进画面。核对画面与双格式、全屏原画和该路线缩图。
- 交付 finales · 内置 imagegen 原画 `.raw_assets/web-cg/cg_gemini_orange_soda.png` 经 `node tools/web/plates.mjs` 同源导出 [JPG](../../../assets/cg/cg_gemini_orange_soda.jpg) 和 [WebP](../../../assets/cg/cg_gemini_orange_soda.webp)。已解码核对 1920 × 1080 RGB，检查全图与 420 × 236 双格式缩图。画左紫瞳，右蓝瞳与双星发卡。右手举杯，第二杯已落桌，两杯均有冰。画册左页一把空藤椅，右侧一枚橙色瓶盖。两桌接缝沿 x=961 在册后册前贯通，左窗和右后绿门铜铃方向照实。上沿 y=0..430 可见笑脸与举杯，保留至 780 可见画册和瓶盖，无需附字。
- 复核 主对话 · 2026-12-30 · 通过。四号桌接缝、窗位与右后绿门吻合，双杯、册页和瓶盖摆放正确。
- 接入 1.2.5-month · `c05_fe_end013`。
- 变更 2026-12-30 12:09 UTC+8 · finales · 主对话按 1.2.3-month 确认。保留举杯和画册，补两块桌板之间的前后接缝。以[实景定位](../../design/locations/spatial.md)为准，单扇绿门和铜铃都在吧台右侧后方。
