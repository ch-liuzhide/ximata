# cg_qwen_two_cups · 苏千问 · 再嚼一会儿

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 主对话（/root） · 认领时间 2026-12-30 15:42 +0800
- 来源 1.2.4-month · sc_c01_n078tea · n078tea_pour 至 n078tea_ask。茶接着上一拍猫耳才倒。八人照和刚坐下分吐司不用。
- 画面 扇子举得更高，猫耳完全被遮掉。你手里的茶盏与她的碰上，旁边有小碟和对半切好的葡萄干吐司。眼神从杯口抬到你这边。
- 复用 锁定上一拍的衫袖、发辫、工位、折扇。角色造型对照 qwen_base_v1，手里只有扇子和青花茶杯。参见[分场与复用](../web-week-one.md)、[空间与视线](../../design/locations/spatial.md)。
- 目标 高 · 1920 × 1080 · assets/cg/cg_qwen_two_cups.{jpg,webp}
- 验收要求 她一手持扇一手捏杯，玩家第一人称从画外端来另一杯。两个杯沿、视线在字幕区以上。吐司在桌面下沿，隐藏对话框可见。核对双轨和实机接缝、前后物品、表情和遮挡。
- 交付 [JPG](../../../assets/cg/cg_qwen_two_cups.jpg) 与 [WebP](../../../assets/cg/cg_qwen_two_cups.webp) 已用 tools/web/plates.mjs 导出并分别解码，1920 × 1080 RGB。原画见 .raw_assets/web-cg/cg_qwen_two_cups.png 。扇子举得更高，猫耳完全被遮掉。你手里的茶盏与她的碰上，旁边有小碟和对半切好的葡萄干吐司。眼神从杯口抬到你这边。已按复核更新画面。
- 复核 独立验收组（wandan_qa · /root/review_camera） · 2026-12-30 · 通过。Chrome 159 离线回放，对照 1920 × 1080 的 JPG 和 WebP。抬扇遮住原位摄像头。两杯沿在普通、紧凑版都可见，隐藏字幕可见盘中两半吐司。
- 接入 1.2.5-month · `c01_n078tea_pour`、`c01_n078tea_ask`。
- 变更 15:52 +0800 · /root/review_camera 记录碰杯前后，摄像头相对显示器左框右移。原认领人复查并把摄像头藏回抬高的扇子后。
