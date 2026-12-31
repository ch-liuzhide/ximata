# bg_1704_chairs_in_night · 把椅子推回桌下

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 场景与演出组 supper · 认领时间 2026-12-30 17:08 +08:00
- 来源 1.2.4-month · c10_s22_01 两把木椅推进桌底空景，s22_02 之前。
- 画面 同一张木桌靠窗侧，两张细木椅横向并排，座面推到桌面下，低调夜色，左暖右冷。
- 复用 [cg_claude_chairs_even](../../../assets/cg/cg_claude_chairs_even.jpg)、[bg_1704_clear_night](../../../assets/backgrounds/bg_1704_clear_night.jpg)。参见[复用与分镜](../web-chairs.md)、[空间与视线](../../design/locations/spatial.md)。
- 目标 高 · 1920 × 1080 · assets/backgrounds/bg_1704_chairs_in_night.{jpg,webp}
- 验收要求 勿改江景/加窗，匹配桌边、弧形胡桃木椅背和细脚、台灯在左。 复核双轨与实景前后接缝、光色、视点和遮挡。
- 交付 2026-12-30 · [JPG](../../../assets/backgrounds/bg_1704_chairs_in_night.jpg) 与 [WebP](../../../assets/backgrounds/bg_1704_chairs_in_night.webp) 均为 1920 × 1080 RGB，双轨逐通道平均绝对误差 1.081。两张弧背和左侧关节灯同时入镜。三维座面都退到桌沿之内，椅背最低 y=506，纸张从 y=1095 起，未提前露出。[离线试排](../../../studio/scenes/1704/examples/chairs.html)在 Chrome 159 两种窗口尺寸解码通过。
- 复核 2026-12-30 · 主对话（`/root`）独立复核 · `1.2.4-month` · 通过。两把弧背木椅已同时收进桌下，台灯仍在左边。
- 接入 Web 已验证。离线 Chrome 159 的标准与紧凑布局均通过 [check-camera](../../../tools/web-staging/check-camera.mjs) 回放。`c10_s22_01` 只见两张木椅与桌沿，到 `c10_s22_02` 下探后才看见白纸。
- 变更 —
