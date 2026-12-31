# bg_1704_bedside_day · 刚睁眼 · 床侧清晨

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 场景与演出组 supper · 认领时间 2026-12-30 17:30 +08:00
- 来源 1.2.4-month · c01_n075r 至 n075r9、c01_n075s 至 n075s7 有人走到床边叫醒他，起身洗脸后不用。
- 画面 床展开，玩家从枕头上撑起身朝 -X 衣柜望去，柜门与洗漱间方向可信，床单在画面下沿，光从玩家右边；不再见窗外、城市和桌面。
- 复用 [bg_1704_reverse_night](../../../assets/backgrounds/bg_1704_reverse_night.jpg)、[bg_1704_pillow_day](../../../assets/backgrounds/bg_1704_pillow_day.jpg)。参见[复用与分镜](../web-second-pass.md)、[空间与视线](../../design/locations/spatial.md)。
- 目标 高 · 1920 × 1080 · assets/backgrounds/bg_1704_bedside_day.{jpg,webp}
- 验收要求 完全沿用 1704 现有室内几何和柜门。两组不同叫醒立绘脸要清楚，台面不挡人，日光来自窗侧。 复核双轨与实景前后接缝、光色、视点和遮挡。
- 交付 2026-12-30 · [JPG](../../../assets/backgrounds/bg_1704_bedside_day.jpg) 与 [WebP](../../../assets/backgrounds/bg_1704_bedside_day.webp) 均为 1920 × 1080 RGB，双轨逐通道平均绝对误差 0.974。[床头机位](../../../studio/scenes/1704/examples/bedside.json)从 (1.874, 0.834, 3.424) 朝 (0, 0.98, 3.337) 取景。沿用 1704 原床、衣柜与洗漱间位置，左侧为磨砂门，挂钟和便签板在右。窗侧晨光从玩家右边落向近端浅色枕头和蓝被，床头灯熄灭。[离线出片](../../../tools/room1704/bedside/capture.mjs)与[晨光设置](../../../tools/room1704/bedside/light.js)仅用于这一镜。
- 复核 2026-12-30 · 主对话（`/root`）独立复核 · `1.2.4-month` · 通过。床边灯影及近端枕头位置正确。`check-frames` 已通过。
- 接入 Web 已验证。离线 Chrome 159 的标准与紧凑布局均通过 [check-camera](../../../tools/web-staging/check-camera.mjs) 回放。`c01_n075r` 至 `r9` 以床边格洛克希娅为主，`r1`、`r2` 的窦暖与克劳迪娅从手机说话。`c01_n075s` 至 `s7` 是两人并排在床边，`s1`、`s2` 举牌和 `s7` 捡牌都在对白上方。`c01_n078tea` 洗脸后已切回苏千问与双屏工位。共核对 19 个节点，两种布局合计检查 58 处脸部和 6 个按钮。
- 变更 —
