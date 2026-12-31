# bg_rooftop_dusk · 68 楼天台 · 江风薄暮

- 状态 **已完成**
- 岗位 `wandan_scenes` · 认领人 场景组·江岸（`/root/street_art`） · 认领时间 2026-12-27 23:14 +0800
- 来源 主对话 · 2026-12-27 · [剧本 1.1.12-month](../../../scripts/manifest.json) · [分场](../scenes.json) 第 17 天 `sc_c07_d17c_a1` / `c07_d17c_a1` 至 `c07_d17c_a3`。只限 `c07_d17c_04` 选上楼，设置 `flag_c07_rooftop_map`。
- 画面 沿用 BG-12 的护栏内机位、地砖接缝、盆栽、江面、桥和天际线。晚霞渐暗，西边一抹珊瑚金，天顶由蓝向紫过渡，城市少量亮灯。护栏内有空地。毯子、背包、星图和角色另叠。
- 复用 [原机位](../../../assets/backgrounds/bg_rooftop_starry.jpg)适合晴夜，本单新绘同机位薄暮。暂缺用赴约文字。
- 目标 P1 · 1 张 16:9 无人底画，1920 × 1080 JPG 与 WebP，拟入库 `assets/backgrounds/bg_rooftop_dusk.{jpg,webp}`。
- 验收要求 与 BG-12 对照地标同向，站位都在栏内，保留天色亮度，不出现银河。改约 `c07_d17c_b1` 留在街口。第 23 晚改用[密云](bg_rooftop_cloudy.md)。 按[画风规范](../art-direction.md)核对双格式、人物或动作留白与底部 26% 对白区。
- 交付 按上述参考用内置 imagegen 绘制，原画 `.raw_assets/backgrounds/macro/bg_rooftop_dusk.png` 为 1672 × 941，Sharp 等比放大、居中裁齐。[JPG](../../../assets/backgrounds/bg_rooftop_dusk.jpg) 与 [WebP](../../../assets/backgrounds/bg_rooftop_dusk.webp) 均解码为 1920 × 1080 RGB，无透明通道。双塔与花槽位于右侧，桥在画面中央，左侧高架弯道可辨。暮光倒映江面，天顶无银河。
  - 自检 [离线试排 · 2 镜](../../../studio/scenes/acceptance/macro.html#bg_rooftop_dusk) 已在 Chrome 核对 JPG、WebP 和关闭试排与对白后的底画。`c07_d17c_a1` 栏内站位露出左侧滨江弯道和桥，暮云可见，无银河。与[晴夜对照](../../../studio/scenes/acceptance/macro.html#bg_rooftop_cloudy)的双塔、花槽同侧。`c07_d17c_b1` 仍在街口。
- 复核 独立验收组·方岑（`wandan_qa` · `/root/art_qa`） · 2026-12-27 23:33 +0800 · **BG-44 美术通过**。双格式可追溯到同名 PNG 原画。`c07_d17c_a1` 赴约时人物在栏内，天空保留薄暮余光。`c07_d17c_b1` 改约后仍在街口。
- 接入 1.2.5-month · `c04_n094`、`c07_d17c_a1`、`c07_d17c_a2`、`c07_d17c_a3`。
- 变更 —

[认领与完成标准](README.md#谁更新原单)
