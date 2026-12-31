# bg_1704_packed_dusk · 站在门口 · 搬家前

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 场景与演出组 supper · 认领时间 2026-12-30 17:54 +08:00
- 来源 1.2.4-month · c11_b16_window，从门口拍最后一张 1704 空景，b16_glass 点进窗玻璃。
- 画面 原 wide 机位向门口适当靠后，右侧要留能叠加倒影的窗格。书、七只杯、饭菜已收，桌上只有仍接通的双屏、键鼠、灯，地上几只纸箱。天快黑，屋里开灯。
- 复用 [bg_1704_wide_night](../../../assets/backgrounds/bg_1704_wide_night.jpg)、[bg_desk_dusk](../../../assets/backgrounds/bg_desk_dusk.jpg)。参见[道具机位与复拍](../web-table-props.md)、[复用与分镜](../web-second-pass.md)、[空间与视线](../../design/locations/spatial.md)。
- 目标 高 · 1920 × 1080 · assets/backgrounds/bg_1704_packed_dusk.{jpg,webp}
- 验收要求 江上另岸双楼的位置不能移；能给窗户一处没有遮挡的 16:9 小投影区，提供大致像素。符号、灯、倒影另作。 复核双轨与实景前后接缝、光色、视点和遮挡。
- 交付 2026-12-30 · [JPG](../../../assets/backgrounds/bg_1704_packed_dusk.jpg) 与 [WebP](../../../assets/backgrounds/bg_1704_packed_dusk.webp) 均为 1920 × 1080 RGB，双轨逐通道平均绝对误差 1.527。[专用出片](../../../tools/room1704/table-props/capture.mjs)复用 1704 原场景。从原远景向门口退至过道拍摄，双楼保留原世界坐标。五只封箱、空书架、接线双屏和灯都在。玻璃净区左上 (1079, 146)，宽 320 高 180，十七列、十行共 170 条视线未碰窗框或家具，倒影留给演出层。
- 复核 2026-12-30 · 主对话（`/root`）独立复核 · `1.2.4-month` · 通过。房间、纸箱和窗格位置通过。
- 接入 Web 已验证。离线 Chrome 159 用[实机核对脚本](../../../tools/web-staging/check-camera.mjs)检查标准与紧凑布局。`c11_b16_count` 选拍照后，`window` 和 `glass` 第一句保留玻璃上的小倒影，读完「仆人，看窗户。」再放大，`keep` 仍是全屏。找袜子线 `sock`、`four`、`last` 不显示照片。`off` 保留空屋，`socket` 切到租处。关机时灯光由游戏演出另行处理。
- 变更 —
