# bg_rental_desk_powered_night · 新租处 · 夜间通电

- 状态 **已完成**
- 岗位 `wandan_scenes` · 认领人 分场组（`/root/staging`） · 认领时间 2026-12-29 21:05 +0800
- 来源 主对话委托分场组 · 2026-12-29 · [剧本 1.1.23-month](../../../scripts/manifest.json) · B16、B17 · 第 4 章 sc_c04_n465 入夜，另有第 11 章 sc_c11_b16_socket 的 c11_b16_seven 六声再一声及后续。第 30 天仅在已交房后重用同光色。
- 画面 右窗夜色，原有台灯独立照明。新租处窄桌正面，原主机已通电、墙插就位，地面不再留着第二枚插头。屏幕留给当前节点叠加，不画照片、确认勾、文字、人物或远程硬件。
- 复用 [已验收的夜间关机底画](bg_rental_desk_night.md)与[同机位接电差分](../../../studio/scenes/rental/power-night.png)原位合成，沿用[三维现场](../../../studio/scenes/rental/index.html?scene=restart&shot=desk)和[机位标定](../../../studio/scenes/rental/README.md#画面交接)。不更动关机版。对照[午后接电版](bg_rental_desk_powered_day.md)检查物件位置。
- 目标 P0 · 已有试排叠片转正为接电底画 · 不透明 1920 × 1080 · `assets/backgrounds/bg_rental_desk_powered_night.{jpg,webp}`。
- 验收要求 c11_b16_socket 先见拔线状态，c11_b16_seven 才亮机箱。第 4 章入夜已经通电，不能再次拔线。挂牌、暂缓、尚未交割、独占均不切此景。两种格式需在底部 26% 对白上方看清接线和亮灯差异。第七声前不入人，先回窗，琥珀灯亮满三秒且获准后才实体入镜。
- 交付 [正式 JPG](../../../assets/backgrounds/bg_rental_desk_powered_night.jpg) · [正式 WebP](../../../assets/backgrounds/bg_rental_desk_powered_night.webp)。由[同机位接电差分](../../../studio/scenes/rental/power-night.png)在相应关机底画原位合成，不透明 1920 × 1080。原图和透明差分都未覆盖。
- 自检 2026-12-29 21:07 +0800 · `node tools/web-staging/rental.mjs` 检出 80,154 个接电像素，编码前掩模外逐像素不变。JPG、WebP 相对合成源每通道平均绝对偏差为 0.097、1.113/255，相对缩小的独立三维[试片](../../../studio/scenes/rental/previews/restart.jpg)均小于 1.60/255。插头已入墙，地面未留下副本，机箱亮起，屏幕保持暗色，台灯照常发光。墙插和上方风扇在 y=799 以上。`npm --prefix tools/room1704 run assemble -- rental check` 通过 5 种布置、7 个机位、6 种视口和 GLB 往返。
- 复核 2026-12-29 21:08 +0800 · 主对话（`/root`）独立验收通过。比对午后、夜间接电前后的 JPG 和 WebP，另跑 `node tools/web-staging/rental.mjs`。墙插、地面、风扇差值方向均正确，四张与三维试片的每通道平均绝对偏差为 1.343 至 1.747/255。两时段都保留空屏，灯具亮灭与时段一致。
- 接入 2026-12-29 · 1.1.23-month · [Chrome 159 工程回放](../../../tools/web-staging/check-camera.mjs)常规与紧凑布局接入。[Web 演出表](../../../scripts/performance/staging.json)在 c11_b16_socket 给空插近景，c11_b16_seven 响起才亮机箱，主屏叠七个光点。c11_b16_back 回窗、c11_b16_chair 到桌边。c11_b15_sign 尚未交割，不用新家。双状态逐拍检查未发现提前通电。
- 变更 —

[认领与完成标准](README.md#谁更新原单)
