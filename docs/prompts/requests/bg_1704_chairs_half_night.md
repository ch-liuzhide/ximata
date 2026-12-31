# bg_1704_chairs_half_night · 木椅退后半步

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 场景与演出组 supper · 认领时间 2026-12-30 17:08 +08:00
- 来源 1.2.4-month · c10_s28z_01、s31_04。墙边有四个小圆印。
- 画面 夜里。和前面两张木椅同布景，客椅挪远了半步，空位与地上小圆印能对上。
- 复用 [cg_claude_chair_apart](../../../assets/cg/cg_claude_chair_apart.jpg)、[cg_claude_chairs_even](../../../assets/cg/cg_claude_chairs_even.jpg)。参见[复用与分镜](../web-chairs.md)、[空间与视线](../../design/locations/spatial.md)。
- 目标 高 · 1920 × 1080 · assets/backgrounds/bg_1704_chairs_half_night.{jpg,webp}
- 验收要求 日夜同视角，距离之差能看出。地板色、侧光和椅子跟结局 CG 一致。 复核双轨与实景前后接缝、光色、视点和遮挡。
- 交付 2026-12-30 · [JPG](../../../assets/backgrounds/bg_1704_chairs_half_night.jpg) 与 [WebP](../../../assets/backgrounds/bg_1704_chairs_half_night.webp) 均为 1920 × 1080 RGB，双轨逐通道平均绝对误差 1.241。客椅退约 0.38 米，椅背落在 x=1130–1433。主位和地上四个圆印固定，52 条视线无遮挡，圆印下缘最低 y=642。[离线试排](../../../studio/scenes/1704/examples/chairs.html)在 Chrome 159 两种窗口尺寸解码通过。
- 复核 2026-12-30 · 主对话（`/root`）独立复核 · `1.2.4-month` · 通过。夜色和椅子退开的方向正确，仍可看清四个圆印。
- 接入 Web 已验证。离线 Chrome 159 的标准与紧凑布局均通过 [check-camera](../../../tools/web-staging/check-camera.mjs) 回放。`c10_s28z_01` 收桌和 `c10_s31_04` 扶正椅背都停在半步，随后分别切回工位和杯子。`c10_s28w_05` 克劳迪娅在场时未提前切空景。
- 变更 —
