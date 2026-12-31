# bg_1704_chairs_apart_night · 椅子离桌一步

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 场景与演出组 supper · 认领时间 2026-12-30 17:08 +08:00
- 来源 1.2.4-month · c10_b28z_01 克劳迪娅离开后，c10_b31_04 呼应前夜的一步。
- 画面 夜里。和前面两张木椅同布景，客椅挪远了一整步，空位与地上小圆印能对上。
- 复用 [cg_claude_chair_apart](../../../assets/cg/cg_claude_chair_apart.jpg)、[cg_claude_chairs_even](../../../assets/cg/cg_claude_chairs_even.jpg)。参见[复用与分镜](../web-chairs.md)、[空间与视线](../../design/locations/spatial.md)。
- 目标 高 · 1920 × 1080 · assets/backgrounds/bg_1704_chairs_apart_night.{jpg,webp}
- 验收要求 日夜同视角，距离之差能看出。地板色、侧光和椅子跟结局 CG 一致。 复核双轨与实景前后接缝、光色、视点和遮挡。
- 交付 2026-12-30 · [JPG](../../../assets/backgrounds/bg_1704_chairs_apart_night.jpg) 与 [WebP](../../../assets/backgrounds/bg_1704_chairs_apart_night.webp) 均为 1920 × 1080 RGB，双轨逐通道平均绝对误差 1.243。客椅累计退约 0.76 米，椅背落在 x=1378–1712。对照半步，主位、桌沿和四个圆印不动，圆印下缘最低 y=642。[离线试排](../../../studio/scenes/1704/examples/chairs.html)在 Chrome 159 两种窗口尺寸解码通过。
- 复核 2026-12-30 · 主对话（`/root`）独立复核 · `1.2.4-month` · 通过。退远的椅背与半步构图可区分，夜色正确。
- 接入 Web 已验证。离线 Chrome 159 的标准与紧凑布局均通过 [check-camera](../../../tools/web-staging/check-camera.mjs) 回放。`c10_s28w_06` 克劳迪娅告别，`c10_b28z_01` 人走后两张空木椅隔着一步，`c10_b28z_02` 切回桌面。次晨 `c10_b29_02` 和次夜 `c10_b31_04` 都保留相同椅位和四个圆印。对照 `c10_s31_04` 只退半步。
- 变更 2026-12-30 · 主对话将 `c10_b28z_01` 从工位远景换成这一镜。改后复测告别至次日六处画面，关门后已看不到日常工位网椅。
