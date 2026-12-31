# bg_1704_mouse_floor_night · 没捡起来的鼠标

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 场景与演出组 supper · 认领时间 2026-12-30 17:48 +08:00
- 来源 1.2.4-month · c01_n018b 摔落后至 n019b_yes 和 n019b_read 俯身，n019b1 已捡回。外卖线专用。
- 画面 原 1704 夜间空景，双屏和键盘、窗外完全不动，桌面黑鼠标落在地上，台面不再出现，线沿桌边垂下。
- 复用 [bg_desk_midnight](../../../assets/backgrounds/bg_desk_midnight.jpg)。参见[道具机位与复拍](../web-table-props.md)、[复用与分镜](../web-second-pass.md)、[空间与视线](../../design/locations/spatial.md)。
- 目标 高 · 1920 × 1080 · assets/backgrounds/bg_1704_mouse_floor_night.{jpg,webp}
- 验收要求 桌面下落后的接缝，双屏坐标能原样投影。 复核双轨与实景前后接缝、光色、视点和遮挡。
- 交付 2026-12-30 · [JPG](../../../assets/backgrounds/bg_1704_mouse_floor_night.jpg) 与 [WebP](../../../assets/backgrounds/bg_1704_mouse_floor_night.webp) 均为 1920 × 1080 RGB，双轨逐通道平均绝对误差 1.989。[专用出片](../../../tools/room1704/table-props/capture.mjs)复用 1704 原场景。保持午夜机位与屏幕位置。鼠标移至地板，线经过桌沿下垂。对照原午夜空景上方 600 行，JPG 和 WebP 的逐通道误差分别为 0.0009 和 0.5180，均低于挪动 1 像素时的四分之一。
- 复核 2026-12-30 · 主对话（`/root`）独立复核 · `1.2.4-month` · 通过。桌面与双屏的位置正确，鼠标已落下。
- 接入 Web 已验证。离线 Chrome 159 用[实机核对脚本](../../../tools/web-staging/check-camera.mjs)检查标准与紧凑布局。`c01_n018b` 黑鼠标从桌面消失，线在右侧下垂，`c01_n019b_read`、`c01_n019b_yes` 仍未捡回。经 `c01_n019b1` 后，`c01_n019b_wait` 桌上已恢复。
- 变更 —
