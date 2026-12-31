# bg_rental_desk_day · 新租处 · 窄桌午后

- 状态 **已完成**
- 岗位 `wandan_scenes` · 认领人 场景组·栖川（`/root/rental_3d`） · 认领时间 2026-12-27 23:11 +0800
- 来源 主对话 · 2026-12-27 · [剧本 1.1.12-month](../../../scripts/manifest.json) · [分场](../scenes.json) B16 · `sc_c04_n462` / `c04_n462` 至 `c04_n464`。余款到账，七人休眠、关机交钥匙并经过 `c04_n461` 搬运后才见。
- 画面 沿用[夜间窄桌](bg_rental_desk_night.md)，日间右窗自然光。纸箱、插座、靠窗窄木桌、原双卡主机、键盘、暗屏、台灯位置保持。台灯和电脑灯均未亮，窗外没有 1704 江景。开机与回声在运行时另叠。
- 复用 [新租处三维布景](set_rental.md)统一渲染两种光色。[夜间储备图](../../../studio/scenes/reserve/plates/bg_rental_desk_night.jpg)只作空间、用色与构图依据。暂缺时仅用接线局部，不切回 1704。
- 目标 P0 · 1 张 16:9 无人底画，1920 × 1080 JPG 与 WebP，拟入库 `assets/backgrounds/bg_rental_desk_day.{jpg,webp}`。
- 验收要求 能看清插座和窄桌下原机位置，接线时没有预亮、人物或新算力硬件。`c04_n465` 入夜切夜版。`c04_n481` 暂缓和 `c11_b16_socket` 夜搬不使用日版。 按[画风规范](../art-direction.md)核对双格式、人物或动作留白与底部 26% 对白区。
- 交付 [正式 JPG](../../../assets/backgrounds/bg_rental_desk_day.jpg) · [正式 WebP](../../../assets/backgrounds/bg_rental_desk_day.webp)，1920 × 1080 不透明图。从 [day 机位](../../../studio/scenes/rental/index.html?scene=day&shot=desk)以 2560 × 1440 出图后同步缩制。[接电层](../../../studio/scenes/rental/power-day.png)仅供原位试排。[醒后机位](../../../studio/scenes/rental/index.html?scene=awake&shot=tower)看双卡和水冷。
- 自检 2026-12-27 23:28 +0800 按 `1.1.13-month` 实测[午后四拍](../../../studio/scenes/acceptance/macro.html#bg_rental_desk_day)双格式、净底和底部 26% 对白区。接线前台灯、屏与风扇均熄，开机亮起时无远程授权。旧家未交割、搬运途中分别切旧居和街口。墙插在 (1546,674)，对白区上方可见。[插头特写](../../../studio/scenes/rental/index.html?scene=day&shot=socket)收对白看地面。
- 复核 独立验收组·方岑（`wandan_qa`，`/root/art_qa`）于 2026-12-27 23:33 +0800 验收通过，23:34 补验通过。按 `1.1.13-month` 复核[午后试排](../../../studio/scenes/acceptance/macro.html#bg_rental_desk_day)的 `c04_n463`，JPG 与 WebP 均能切换接电层。`awake` 插头入墙、双扇转动，保持单屏一杯。关闭试排后插头回到地面，主机熄灯，再开启时与首次通电截图一致。未交割时仍为旧居。底画和接电层与复拍画面通道均差不超过 1.478/255，日夜双格式合计 4 组 44 项断言通过。
- 接入 1.2.5-month · `c04_n462`。
- 变更 —

[认领与完成标准](README.md#谁更新原单)
