# bg_1704_seven_cups_night · 数来数去，只有七只

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 主对话（/root） · 认领时间 2026-12-30 16:28 +0800
- 来源 1.2.4-month · sc_c01_n195 · c01_n214 上半句。洗杯后数到七只的背景，看到沥水架即撤。
- 画面 用餐台作前景，数得清七只略有差别的日用陶瓷杯，倒扣的第八只杯子在镜外。画面朝台面，后景不见龙头和水槽。
- 复用 [厨房夜景](../../../assets/backgrounds/bg_1704_counter_night.jpg)、[男主的杯子](../../../assets/backgrounds/bg_1704_rack_night.jpg)，空景只拍到光秃的台面。参见[分场与复用](../web-daily.md)、[空间与视线](../../design/locations/spatial.md)。
- 目标 高 · 1920 × 1080 · assets/backgrounds/bg_1704_seven_cups_night.{jpg,webp}
- 验收要求 仅七只，没有第八只蓝边杯，桌沿和烤箱原位，读到「再一低头」才显露第八只。核对双轨和实机接缝、前后物品、表情和遮挡。
- 交付 [JPG](../../../assets/backgrounds/bg_1704_seven_cups_night.jpg) 与 [WebP](../../../assets/backgrounds/bg_1704_seven_cups_night.webp) 经 [first-day.mjs](../../../tools/web/first-day.mjs) 导出解码 1920 × 1080，母版 .raw_assets/backgrounds/first-day/bg_1704_seven_cups_night.png。用餐台作前景，数得清七只略有差别的日用陶瓷杯，倒扣的第八只杯子在镜外。画面朝台面，后景不见龙头和水槽。
- 复核 独立验收组（wandan_qa · /root/review_camera） · 2026-12-30 · 通过。Chrome 159 实测两种布局，JPG、WebP 各解码为 1920 × 1080。七只杯子能数清楚，右上烤箱同向，水槽在镜外。读完「再一低头，」才换焦点。
- 接入 1.2.5-month · `c01_n214` 数桌上的杯子，点到第八只时转水池右边的沥水架。
- 变更 —
