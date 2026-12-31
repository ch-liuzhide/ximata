# cg_qwen_fan_open · 苏千问 · 扇子刚张开

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 主对话（/root） · 认领时间 2026-12-30 15:45 +0800
- 来源 1.2.4-month · sc_c01_n078tea 的 n078teaa2 前句。开始张扇就用，句子读完、回放相册均只用主图。
- 画面 折扇张开，主屏上沿暂时还没有猫耳尖。游戏层等旁白读到「扇子上方」才切入带耳朵的主图。
- 复用 和 cg_qwen_fan_ears 同一帧，紫色耳尖后冒出来。只作为前一状态，不单列收集。参见[分场与复用](../web-week-one.md)、[空间与视线](../../design/locations/spatial.md)。
- 目标 高 · 1920 × 1080 · assets/cg/cg_qwen_fan_open.{jpg,webp}
- 验收要求 一眼看出相同角度和相同折扇。猫耳尚未出现。上方留窄缝，下一帧的猫耳能出现在主屏玻璃内。核对双轨和实机接缝、前后物品、表情和遮挡。
- 交付 [JPG](../../../assets/cg/cg_qwen_fan_open.jpg) 与 [WebP](../../../assets/cg/cg_qwen_fan_open.webp) 已用 tools/web/plates.mjs 导出并分别解码，1920 × 1080 RGB。原画见 .raw_assets/web-cg/cg_qwen_fan_open.png 。折扇张开，主屏上沿暂时还没有猫耳尖。游戏层等旁白读到「扇子上方」才切入带耳朵的主图。
- 复核 独立验收组（wandan_qa · /root/review_camera） · 2026-12-30 · 通过。Chrome 159 离线回放，对照 1920 × 1080 的 JPG 和 WebP。到「扇子上方」仍无耳尖，扇骨和桌面连续，不单列相册。
- 接入 1.2.5-month · `c01_n078teaa2` 在「扇子上方」之前显示，随后升起猫耳，静帧与相册使用 cg_qwen_fan_ears。
- 变更 —
