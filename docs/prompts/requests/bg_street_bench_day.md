# bg_street_bench_day · 江城街角 · 梧桐长凳

- 状态 **已完成**
- 岗位 `wandan_scenes` · 认领人 场景组·江岸（`/root/street_art`） · 认领时间 2026-12-27 23:09 +0800
- 来源 主对话 · 2026-12-27 · [剧本 1.1.12-month](../../../scripts/manifest.json) · [分场](../scenes.json) H21 续 · 第 25 天 `sc_c09_n425` / `c09_n425`、`sc_c09_n773` / `c09_n773`，同拍见 `c03_n437/637`、`c04_n357`、`c05_l070/f100`、`c06_n419/648`、`c07_l25b_cut_01/f25b_cut_01`、`c08_l_043/f_043`。
- 画面 在科技园街角树下对着能坐两人的长凳，梧桐叶影斜洒，树干、步道、远处铺面与 B 口有连续关系。时段取午后偏晚的暖光。中间留出共用一块画板和手机的位置，人物、手机、鲸鱼速写与笔帽都另叠。
- 复用 [街口日景](../../../assets/backgrounds/bg_overpass_day.jpg)只有贴膜摊视角，需新绘长凳中景。缺图时用原日景与画板动作字幕。
- 目标 P1 · 1 张 16:9 无人底画，1920 × 1080 JPG 与 WebP，拟入库 `assets/backgrounds/bg_street_bench_day.{jpg,webp}`。
- 验收要求 坐面与靠背明确，坐姿双人有空间，画板可在对白区上方读清。仅切到两人画画时用，回玄关收起，不让男主在过场里目睹画画，独占线不出。 按[画风规范](../art-direction.md)核对双格式、人物或动作留白与底部 26% 对白区。
- 交付 按上述参考用内置 imagegen 绘制，原画 `.raw_assets/backgrounds/macro/bg_street_bench_day.png` 为 1672 × 941，Sharp 等比放大、居中裁齐。[JPG](../../../assets/backgrounds/bg_street_bench_day.jpg) 与 [WebP](../../../assets/backgrounds/bg_street_bench_day.webp) 均解码为 1920 × 1080 RGB，无透明通道。梧桐与远处天桥同向。长凳无中隔，坐面约在画高 62% 至 72% 之间，能让两人共用一块画板。
  - 自检 [离线试排 · 3 镜](../../../studio/scenes/acceptance/macro.html#bg_street_bench_day) 已在 Chrome 核对 JPG、WebP 和关闭试排与对白后的底画。`c09_n425` 用便装立绘测双人肩线，正式坐姿另排。共用画板底边在 y=760，距对白区约 39 px。`c05_f102` 才叠手机，`c05_l073` 切回玄关，画板撤下。
- 复核 独立验收组·方岑（`wandan_qa` · `/root/art_qa`） · 2026-12-27 23:33 +0800 · **BG-41 美术通过**。双格式可追溯到同名 PNG 原画。`c09_n425` 两人肩线之间能放共用画板，画纸高于对白区。`c05_l073` 回玄关时收起画板，长凳不再出镜。
- 接入 1.2.5-month · 共 10 拍，如 `c09_n425`、`c09_n774`、`c10_s10_05`。
- 变更 —

[认领与完成标准](README.md#谁更新原单)
