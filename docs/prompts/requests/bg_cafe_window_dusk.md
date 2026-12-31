# bg_cafe_window_dusk · 四号桌外 · 黄昏橱窗与花坛

- 状态 **已完成**
- 岗位 `wandan_scenes` · 认领人 场景组·江岸（`/root/street_art`） · 认领时间 2026-12-27 23:29 +0800
- 来源 主对话 · 2026-12-27 · [剧本 1.1.13-month](../../../scripts/manifest.json) · [分场](../scenes.json) 双星绫恋爱线第 25 天傍晚 `sc_c05_lc023`。[第五章](../../../scripts/ch05_gemini.json) `c05_lc023` 下班到达玻璃门廊，双星绫从立柱后迎来。`c05_lc024` 在门口邀男主进去，`c05_l060` 进店即切回四号桌。
- 画面 傍晚从人行道斜看门廊。立柱能遮住人物一侧，双星绫走近后露出双耳和星形发卡，合影仍收着。墨绿窗框内能辨藤椅和拼桌，整面玻璃映着晚霞和梧桐，沿窗望见石砌花坛。空景不画人物、人形倒影、相机、黄铜夹子、桌外茶案、招牌字、青花或布幡。
- 复用 现用[贴膜摊](../../../assets/backgrounds/bg_overpass_day.jpg)缺少咖啡馆玻璃门廊。[清晨茶席](bg_cafe_front_day.md)的桌子挡住步道，正面机位缺少柱后现身的遮挡。参照[门外](../../../assets/backgrounds/bg_cafe_front_day.jpg)与[室内](../../../assets/backgrounds/bg_cafe_morning.jpg)重取黄昏侧向机位。
- 目标 P1 · 1 张 16:9 无人底画，1920 × 1080 JPG 与 WebP，拟入库 `assets/backgrounds/bg_cafe_window_dusk.{jpg,webp}`。
- 验收要求 `c05_lc023` 柱缘可遮住部分发梢和肩线，`c05_lc024` 走出后两耳完整，眼线平稳。空窗、步道、尽头花坛可同时辨认。按[画风规范](../art-direction.md)检查双格式、透视、主光与底部 26% 留白。
  - 第 23 天 `sc_c05_l026` 的散步只作构图参照。`c05_l034` 至 `c05_l034_again` 沿用 `bg_cafe_morning`，错肩和并肩倒影只交给旁白，不切本图，不叠人形。朋友线 `c05_f034`、`c05_f035` 的汽水瓶反光、清晨店外茶席与夜里回家也不沿用本景。
- 交付 按上述两张参考用内置 imagegen 绘制，原画 `.raw_assets/backgrounds/macro/bg_cafe_window_dusk.png` 为 1672 × 941，Sharp 等比放大、居中裁齐。[JPG](../../../assets/backgrounds/bg_cafe_window_dusk.jpg) 与 [WebP](../../../assets/backgrounds/bg_cafe_window_dusk.webp) 均回读为 1920 × 1080 RGB，无透明通道。画右暖光沿窗框映入，步道和低窗墙落在对白区内。
  - 自检 [离线试排 · 4 镜](../../../studio/scenes/acceptance/macro.html#bg_cafe_window_dusk) 已用 Chrome 核对两种格式、关对白及关闭全部叠层。`c05_lc023` 在 x=1110 的柱缘遮住人物左侧，`c05_lc024` 走近后耳尖与发卡清楚，两镜眼高分别为 341、342 px。空镜可见窗内藤椅、窗外绣球花坛，玻璃没有人影。第 23 天 `c05_l034_pair` 对照仍是四号桌。
- 复核 独立验收组·方岑（`wandan_qa` · `/root/art_qa`） · 2026-12-27 23:33 +0800 · **BG-53 美术通过**。双格式可追溯到同名 PNG 原画。第 25 天 `c05_lc023` 柱缘遮挡成立，`c05_lc024` 走近后双耳完整。第 23 天 `c05_l034_pair` 沿用室内四号桌，倒影只在旁白中出现。
- 接入 1.2.5-month · 当前未取用，保留为[场景库](../../../studio/scenes/library.html)参照。c05_lc023 使用 bg_cafe_glazing_dusk，按同一块玻璃的反射交接。
- 变更 2026-12-27 · 江岸复查同版 `1.1.13-month` 分场更新。第 23 天试走已明确保留四号桌静帧，主用改为第 25 天傍晚门廊会面。

[认领与完成标准](README.md#谁更新原单)
