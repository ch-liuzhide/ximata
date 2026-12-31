# bg_1704_stools_night · 叠到墙边的圆凳

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 场景与演出组 supper · 认领时间 2026-12-30 17:08 +08:00
- 来源 1.2.4-month · c10_s01z_02，独占后空下六只圆凳，推回桌旁以前。
- 画面 墙边叠五只木圆凳，第六只刚掉下来，在旁边单独立好，与这条路的空屋呼应。
- 复用 [bg_1704_table_night](../../../assets/backgrounds/bg_1704_table_night.jpg)、[bg_1704_reverse_night](../../../assets/backgrounds/bg_1704_reverse_night.jpg)。参见[复用与分镜](../web-chairs.md)、[空间与视线](../../design/locations/spatial.md)。
- 目标 高 · 1920 × 1080 · assets/backgrounds/bg_1704_stools_night.{jpg,webp}
- 验收要求 不入人物或新窗户，清楚区分 5+1，不用桌前木椅替代。 复核双轨与实景前后接缝、光色、视点和遮挡。
- 交付 2026-12-30 · [JPG](../../../assets/backgrounds/bg_1704_stools_night.jpg) 与 [WebP](../../../assets/backgrounds/bg_1704_stools_night.webp) 均为 1920 × 1080 RGB，双轨逐通道平均绝对误差 1.061。复用原入户门。五层彩色座面彼此分开，最低一只到 y=546。立好的浅蓝单凳在画面右侧，座面最低 y=633。[离线试排](../../../studio/scenes/1704/examples/chairs.html)在 Chrome 159 两种窗口尺寸解码通过。
- 复核 2026-12-30 · 主对话（`/root`）独立复核 · `1.2.4-month` · 通过。五张叠凳与右侧另立的一张圆凳辨认清楚，夜色正确。
- 接入 Web 已验证。离线 Chrome 159 的标准与紧凑布局均通过 [check-camera](../../../tools/web-staging/check-camera.mjs) 回放。`c10_s01z_01` 工位近景后，`c10_s01z_02` 出现门边五层座面及一只立好的浅蓝凳。`c10_s01z_03` 关灯后已切至枕边。
- 变更 —
