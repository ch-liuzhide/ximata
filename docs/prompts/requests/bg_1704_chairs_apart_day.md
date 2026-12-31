# bg_1704_chairs_apart_day · 椅子离桌一步

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 场景与演出组 supper · 认领时间 2026-12-30 17:08 +08:00
- 来源 1.2.4-month · c10_b29_02 承接昨晚一步。
- 画面 清晨。和前面两张木椅同布景，客椅挪远了一整步，空位与地上小圆印能对上。
- 复用 [cg_claude_chair_apart](../../../assets/cg/cg_claude_chair_apart.jpg)、[cg_claude_chairs_even](../../../assets/cg/cg_claude_chairs_even.jpg)。参见[复用与分镜](../web-chairs.md)、[空间与视线](../../design/locations/spatial.md)。
- 目标 高 · 1920 × 1080 · assets/backgrounds/bg_1704_chairs_apart_day.{jpg,webp}
- 验收要求 日夜同视角，距离之差能看出。地板色、侧光和椅子跟结局 CG 一致。 复核双轨与实景前后接缝、光色、视点和遮挡。
- 交付 2026-12-30 · [JPG](../../../assets/backgrounds/bg_1704_chairs_apart_day.jpg) 与 [WebP](../../../assets/backgrounds/bg_1704_chairs_apart_day.webp) 均为 1920 × 1080 RGB，双轨逐通道平均绝对误差 1.611。同夜里一步镜的几何与机位。客椅椅背在 x=1378–1712，与半步镜相差约 260 像素。四个圆印保持原位。[离线试排](../../../studio/scenes/1704/examples/chairs.html)在 Chrome 159 两种窗口尺寸解码通过。
- 复核 2026-12-30 · 主对话（`/root`）独立复核 · `1.2.4-month` · 通过。客椅离开原位一步，晨夜镜头位置相符。
- 接入 Web 已验证。离线 Chrome 159 的标准与紧凑布局均通过 [check-camera](../../../tools/web-staging/check-camera.mjs) 回放。`c10_b29_01` 清晨工位之后，`c10_b29_02` 先见客椅退开一步，`c10_b29_03` 回到工位显示反馈。和 `c10_s29_01` 的半步分支可区分。
- 变更 —
