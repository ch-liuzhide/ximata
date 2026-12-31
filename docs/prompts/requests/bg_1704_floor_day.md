# bg_1704_floor_day · 水平尺 · 气泡在正中

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 主对话（/root） · 认领时间 2026-12-30 16:15 +0800
- 来源 1.2.4-month · sc_c01_n133 · c01_n135–n136。把坐歪归咎给地板时切地面，n137 白璃再搭到肩上。
- 画面 近看小把黄色水平尺平躺在椅脚旁的胡桃木地板，绿色气泡居中，蓝色地贴，画面上沿带两只椅脚。
- 复用 [肩上的尺](../../../assets/characters/chatgpt/chatgpt_level_v1.png)、[地板](../../../assets/backgrounds/bg_1704_reverse_night.jpg)。现有台词有复测，肩上动作不能提前用。参见[分场与复用](../web-daily.md)、[空间与视线](../../design/locations/spatial.md)。
- 目标 高 · 1920 × 1080 · assets/backgrounds/bg_1704_floor_day.{jpg,webp}
- 验收要求 从地板到肩上尺身同色，气泡看得清。地板周围不出现多余双脚，不在其他分支充当新椅子。核对双轨和实机接缝、前后物品、表情和遮挡。
- 交付 [JPG](../../../assets/backgrounds/bg_1704_floor_day.jpg) 与 [WebP](../../../assets/backgrounds/bg_1704_floor_day.webp) 经 [first-day.mjs](../../../tools/web/first-day.mjs) 导出解码 1920 × 1080，母版 .raw_assets/backgrounds/first-day/bg_1704_floor_day.png。Chrome 重放已查。近看小把黄色水平尺平躺在椅脚旁的胡桃木地板，绿色气泡居中，蓝色地贴，画面上沿带两只椅脚。
- 复核 独立验收组（wandan_qa · /root/review_camera） · 2026-12-30 · 通过。Chrome 159 实测两种布局，JPG、WebP 各解码为 1920 × 1080。n135–136 只有地板、黄尺与蓝色标记，气泡在两线正中。137 才搭肩。
- 接入 1.2.5-month · `c01_n135`、`c01_n136`。
- 变更 —
