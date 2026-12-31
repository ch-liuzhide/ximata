# bg_rental_desk_night · 新租处 · 窄桌夜灯

- 状态 **已完成**
- 岗位 `wandan_scenes` · 认领人 场景组·栖川（`/root/rental_3d`） · 认领时间 2026-12-27 23:11 +0800
- 来源 主对话 · 2026-12-27 · [剧本 1.1.12-month](../../../scripts/manifest.json) · [分场](../scenes.json) B16、B17 · 第 29 天 `sc_c04_n465` / `c04_n465`、`sc_c11_b16_socket` / `c11_b16_socket`。第 30 天仅随已交房的来路延用。
- 画面 靠窗窄桌、纸箱、插座、原主机与暖灯。屏幕留空，接线、开机灯、七次确认、照片与远程授权均另叠。没有旧江景、旧门牌、B200 实物。
- 复用 [新租处三维布景](set_rental.md)统一渲染两种光色。[夜间储备图](../../../studio/scenes/reserve/plates/bg_rental_desk_night.jpg)只作空间、用色与构图依据。暂缺时仅用接线局部，不切回 1704。
- 目标 P0 · 1 张 16:9 无人底画，1920 × 1080 JPG 与 WebP，拟入库 `assets/backgrounds/bg_rental_desk_night.{jpg,webp}`。
- 验收要求 第 4 章晚间接[午后](bg_rental_desk_day.md)，第 11 章到夜晚才接线。先关机搬走再到新住处，待机时不能预亮七个勾、桌面或机器运转灯，交付需提供熄灯遮罩试排方案。仅挂牌、未交割、独占均不出。 按[画风规范](../art-direction.md)核对双格式、人物或动作留白与底部 26% 对白区。
- 交付 [正式 JPG](../../../assets/backgrounds/bg_rental_desk_night.jpg) · [正式 WebP](../../../assets/backgrounds/bg_rental_desk_night.webp)，1920 × 1080 不透明图。由 [night 机位](../../../studio/scenes/rental/index.html?scene=night&shot=desk)与午后同场出片。[夜间接电层](../../../studio/scenes/rental/power-night.png)原位覆盖底画，隐藏即还原熄灯和拔线状态，台灯独立供电。[遮罩与屏幕定位](../../../studio/scenes/rental/README.md#画面交接)供试排。
- 自检 2026-12-27 23:28 +0800 按 `1.1.13-month` 实测[夜间四拍](../../../studio/scenes/acceptance/macro.html#bg_rental_desk_night)双格式、净底、立绘和底部 26% 对白区。第 11 章[接电后](../../../studio/scenes/rental/index.html?scene=restart&shot=socket)仍留单杯，交割前切回旧居。第 4 章[入夜双屏](../../../studio/scenes/rental/index.html?scene=settled&shot=screen)七杯，立绘后叠，屏幕空白可接照片。启停已对照双叶轮、墙插、机灯与 [七只杯子](../../../studio/scenes/rental/index.html?scene=settled&shot=cups)。
- 复核 独立验收组·方岑（`wandan_qa`，`/root/art_qa`）于 2026-12-27 23:33 +0800 验收通过，23:34 补验通过。按 `1.1.13-month` 复核[夜间试排](../../../studio/scenes/acceptance/macro.html#bg_rental_desk_night)的 `c11_b16_seven`。日夜关机底画同位，JPG 与 WebP 关闭试排后均恢复地面插头和关机状态，台灯仍亮。重新开启与首次通电截图一致。`restart` 双扇转动、单屏一杯，`settled` 才有副屏和七杯。底画和接电层与复拍画面通道均差不超过 1.478/255，日夜双格式合计 4 组 44 项断言通过。
- 接入 1.2.5-month · `c11_b16_socket`。
- 变更 —

[认领与完成标准](README.md#谁更新原单)
