# bg_cafe_front_day · 四号桌外 · 清晨茶席

- 状态 **已完成**
- 岗位 `wandan_scenes` · 认领人 场景组·江岸（`/root/street_art`） · 认领时间 2026-12-27 23:14 +0800
- 来源 主对话 · 2026-12-27 · [剧本 1.1.12-month](../../../scripts/manifest.json) · [分场](../scenes.json) 苏千问朋友后记 · `sc_c08_fe_02` / `c08_fe_02` 与 `sc_c08_fes_02` / `c08_fes_02`。两种独立结果均可在江城开席。
- 画面 清晨站在街角梧桐树荫下，向熟悉的咖啡馆落地玻璃看去，窗内是靠窗拼桌的背面，侧边留有门与铜铃。窗外一张素木茶案供叠放器物，案后给苏千问留位。幡、扇、茶具、水牌均独立，店名后置，墙和布艺无青花纹。
- 复用 [四号桌室内](../../../assets/backgrounds/bg_cafe_morning.jpg)与[街景](../../../studio/scenes/cafe/street.jpg)可以校对材质、门与窗。需新绘门外反向机位。缺图时保留开席文字。
- 目标 P1 · 1 张 16:9 无人底画，1920 × 1080 JPG 与 WebP，拟入库 `assets/backgrounds/bg_cafe_front_day.{jpg,webp}`。
- 验收要求 能辨是咖啡馆门外，清晨树影与门内桌位有联系。两条茶友来路可共用，不暗示是否已解除半径，不在日常约会、恋爱终局或室内练习提前摆茶席。 按[画风规范](../art-direction.md)核对双格式、人物或动作留白与底部 26% 对白区。
- 交付 按上述参考用内置 imagegen 绘制，原画 `.raw_assets/backgrounds/macro/bg_cafe_front_day.png` 为 1672 × 941，Sharp 等比放大、居中裁齐。[JPG](../../../assets/backgrounds/bg_cafe_front_day.jpg) 与 [WebP](../../../assets/backgrounds/bg_cafe_front_day.webp) 均解码为 1920 × 1080 RGB，无透明通道。门前树影落在素木案上，左侧铜铃，屋内藤椅和拼缝可辨。案面约在画高 55% 至 68% 之间，可叠器物。
  - 自检 [离线试排 · 3 镜](../../../studio/scenes/acceptance/macro.html#bg_cafe_front_day) 已在 Chrome 核对 JPG、WebP 和关闭试排与对白后的底画。`c08_fe_02`、`c08_fes_02` 两处站位的手与扇均在案后露出，案面完整，未压入对白区。`c02_n092` 透过同组窗框能辨藤椅，室内不摆门外茶席。
- 复核 独立验收组·方岑（`wandan_qa` · `/root/art_qa`） · 2026-12-27 23:33 +0800 · **BG-43 美术通过**。双格式可追溯到同名 PNG 原画。`c08_fe_02` 与 `c08_fes_02` 两条茶友路线均可开席，手与扇在桌后可见。室内四号桌不出现门外茶案。
- 接入 1.2.5-month · 当前未取用，保留为[场景库](../../../studio/scenes/library.html)参照。c08_fe_02 的茶摊按街角窗与门方位取 bg_cafe_corner_day。
- 变更 —

[认领与完成标准](README.md#谁更新原单)
