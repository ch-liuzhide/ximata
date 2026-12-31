# bg_1704_counter_day · 厨房 · 晨光

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 主对话（/root） · 认领时间 2026-12-30 12:12 +0800
- 来源 主对话 · 用户授权的 空间与街景 · 1.2.3-month。c03_n390、c03_n590、c06_n507、c06_n729 等 1704 早间备餐。
- 画面 沿床头冰箱向门收进两米的操作台。冰箱必须在左侧，墙上无窗，左侧来光。 参照[分镜与配方](../web-first-day.md)。
- 复用 已查[现有素材](../../../assets/backgrounds/)、[空间定位](../../design/locations/spatial.md)与[分场](../scenes.json)。保留原机位能确定的方向。缺件由原场景承接。
- 目标 高 · 一张 1920 × 1080，assets/backgrounds/bg_1704_counter_day.{jpg,webp}。
- 验收要求 手部与物件有依据，窗与门方向、光线和时段正确，字幕区不遮主要动作，去掉文字与非现场人员。核对原图、双格式与实际播放。
- 交付 主对话 · 2026-12-30 · [JPG](../../../assets/backgrounds/bg_1704_counter_day.jpg) 和 [WebP](../../../assets/backgrounds/bg_1704_counter_day.webp)。内置 ImageGen 同源无损原图 `.raw_assets/backgrounds/first-day/bg_1704_counter_day.png`，经 `node tools/web/first-day.mjs` 导出，双轨解码 1920 × 1080，RGB。冰箱在左，烤箱在右，水槽靠冰箱，右端无窗。
- 复核 2026-12-30 · 独立验收组（wandan_qa · /root/art_review）通过。两种 1920 × 1080 成品均由母图重压复查，像素与方向核对通过。实墙左冰箱右烤箱对应反打。
- 接入 [分场](../scenes.json)与[演出表](../../../scripts/performance/staging.json) · 1.2.4-month · 31 拍。c03_n390、c03_n391、c06_n730。已查运行时构图、分支与 [取景簿](../../../studio/scenes/continuity/index.html)。
- 变更 2026-12-30 · 按[整屋和街区位置](../../design/locations/spatial.md)校对。正式分镜以[本次交接](../web-first-day.md)为准。
