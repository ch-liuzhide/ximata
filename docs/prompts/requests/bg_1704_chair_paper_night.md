# bg_1704_chair_paper_night · 椅脚下的一角

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 场景与演出组 supper · 认领时间 2026-12-30 17:08 +08:00
- 来源 1.2.4-month · c10_s22_02、s22b_02。抽出前。
- 画面 靠窗那把木椅的椅脚下，压着一角起皱的空白纸，纸边反光可辨。
- 复用 [cg_claude_chairs_even](../../../assets/cg/cg_claude_chairs_even.jpg)。参见[复用与分镜](../web-chairs.md)、[空间与视线](../../design/locations/spatial.md)。
- 目标 高 · 1920 × 1080 · assets/backgrounds/bg_1704_chair_paper_night.{jpg,webp}
- 验收要求 聚焦纸角，椅子不动，地板与前镜对应。 复核双轨与实景前后接缝、光色、视点和遮挡。
- 交付 2026-12-30 · [JPG](../../../assets/backgrounds/bg_1704_chair_paper_night.jpg) 与 [WebP](../../../assets/backgrounds/bg_1704_chair_paper_night.webp) 均为 1920 × 1080 RGB，双轨逐通道平均绝对误差 0.821。从上镜原位下探，镜头在 (849, 380) 看到后脚压住无字白纸，纸边与放射状折痕留在对白上方。[离线试排](../../../studio/scenes/1704/examples/chairs.html)在 Chrome 159 两种窗口尺寸解码通过。
- 复核 2026-12-30 · 主对话（`/root`）独立复核 · `1.2.4-month` · 通过。后脚与地板方向延续上一镜，压皱的纸角清楚。
- 接入 Web 已验证。离线 Chrome 159 的标准与紧凑布局均通过 [check-camera](../../../tools/web-staging/check-camera.mjs) 回放。`c10_s22_02` 和 `c10_s22b_02` 都用抽纸前的一刻。`c10_s22_03`、`c10_s22a_02`、`c10_s22b_03`、`c10_s22c_02` 已切回工位近景，未残留压纸画面。
- 变更 —
