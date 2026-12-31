# bg_home_landing_night · 入户连廊 · 背江

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 主对话（/root） · 认领时间 2026-12-30 12:12 +0800
- 来源 主对话 · 用户授权的 空间与街景 · 1.2.3-month。c10_s14_01、c03_n143、c05_n295、c07_te_sty06 等站在 1704 门外的晴夜。其他住处只取门页局部。
- 画面 左侧木门右侧外廊，背江，不露高架江景。 参照[分镜与配方](../web-first-day.md)。
- 复用 已查[现有素材](../../../assets/backgrounds/)、[空间定位](../../design/locations/spatial.md)与[分场](../scenes.json)。保留原机位能确定的方向。缺件由原场景承接。
- 目标 高 · 一张 1920 × 1080，assets/backgrounds/bg_home_landing_night.{jpg,webp}。
- 验收要求 手部与物件有依据，窗与门方向、光线和时段正确，字幕区不遮主要动作，去掉文字与非现场人员。核对原图、双格式与实际播放。
- 交付 主对话 · 2026-12-30 · [JPG](../../../assets/backgrounds/bg_home_landing_night.jpg) 和 [WebP](../../../assets/backgrounds/bg_home_landing_night.webp)。内置 ImageGen 同源无损原图 `.raw_assets/backgrounds/first-day/bg_home_landing_night.png`，经 `node tools/web/first-day.mjs` 导出，双轨解码 1920 × 1080，RGB。栏杆朝背江的水箱和塔吊，门轴在右、把手在左。
- 复核 2026-12-30 · 独立验收组（wandan_qa · /root/art_review）通过。两种 1920 × 1080 成品均由母图重压复查，像素与方向核对通过。同门左把右轴、栏外为背江楼顶。
- 接入 [分场](../scenes.json)与[演出表](../../../scripts/performance/staging.json) · 1.2.4-month · 139 拍。c03_n143、c03_n144、c10_b30_08。已查运行时构图、分支与 [取景簿](../../../studio/scenes/continuity/index.html)。
- 变更 2026-12-30 · 按[整屋和街区位置](../../design/locations/spatial.md)校对。正式分镜以[本次交接](../web-first-day.md)为准。
