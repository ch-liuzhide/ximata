# bg_fins_closeup_night · 散热片边沿的一线细光

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 主对话（/root） · 认领时间 2026-12-29 21:11 +0800
- 来源 [首夜七镜](../../plans/14-scene-coverage.md#首夜七镜) · 1.1.23-month · N01。c01_n002_sun 进入散热片特写，c01_n003 … c01_n009 用一道相同的细光联系主观镜头。c01_n010 返回 1704 双屏。
- 画面 风扇与散热片暗下，金属边缘上一道冷光向远处延伸。仅供玩家过场，无人，不能先显示锅、跳出小窗的人物或男主看见各地设施。
- 复用 [储备图](../../../studio/scenes/reserve/plates/bg_fins_closeup_night.jpg)和现有双格式，不重绘。亮线由画布添加。
- 目标 assets/backgrounds/bg_fins_closeup_night.{jpg,webp} 各一张 1920 × 1080。
- 验收要求 比对两种格式与原图，风扇和鳍片有暗部细节。确认三路晚饭选项之前共用，字幕和状态不写入底图。
- 交付 [JPG](../../../assets/backgrounds/bg_fins_closeup_night.jpg) 与 [WebP](../../../assets/backgrounds/bg_fins_closeup_night.webp)。[出片工具](../../../tools/web/plates.mjs) 逐字节确认与储备一致，复解码 1920 × 1080 RGB。核对左侧风扇、鳍片边缘和字幕暗部留白，已在 [异地过场](../../../studio/scenes/cutaways/scene.json) 登记来源，场景库审计通过。
- 复核 分场组（/root/staging） · 2026-12-29 21:14 +0800 · 独立验收通过。JPG、WebP 与储备逐字节一致，均为 1920 × 1080 RGB。打包版采用同源 WebP。
- 接入 1.2.5-month 无调用。原版 `c01_n002_sun` 特写及其后的七次异地过场已撤下，原画留作储备。
- 变更 从 `c01_n002a` 到 `c01_n010` 一直留在 1704 双屏，靠滴水、回执声、最后一枚勾和挪座位交代变化。见[当晚演出](../web-staging.md)。
