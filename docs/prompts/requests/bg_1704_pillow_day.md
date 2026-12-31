# bg_1704_pillow_day · 枕边书友群

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 主对话（/root） · 认领时间 2026-12-29 22:24 +0800
- 来源 用户要求的独立场景 · 主对话 2026-12-29 · 自 1.1.23-month 调整。c01_n001 至 c01_p04_send。不用于地点只在台词中提到的分支。
- 画面 [分场与出图配方](../web-first-day.md)。枕边手机界面由游戏另叠，借书页的蓝床单与青绿书签。
- 复用 已核[地点](../../design/locations/1704-geek-studio/location.md)与[场景库](../../../studio/scenes/library.html)，有第十二卷特写，欠枕边读屏视角。缺件暂以原分场文字叙述。
- 目标 高 · 无人横屏一张，assets/backgrounds/bg_1704_pillow_day.{jpg,webp}。
- 验收要求 1920 × 1080 RGB 双格式，生活尺度、手绘材质与参考一致，无字无人，不遮主要动作。实景核查字幕安全区及反例。
- 交付 主对话 · 2026-12-30 · [JPG](../../../assets/backgrounds/bg_1704_pillow_day.jpg) 和 [WebP](../../../assets/backgrounds/bg_1704_pillow_day.webp)。内置 ImageGen 同源无损原图 `.raw_assets/backgrounds/first-day/bg_1704_pillow_day.png`，经 `node tools/web/first-day.mjs` 导出，双轨解码 1920 × 1080，RGB。晨光、两只象牙枕、木床头、蓝被、书签。周五刷牙前，翻到后记时给原书页特写。
- 复核 2026-12-30 · 独立验收组（wandan_qa · /root/art_review）通过。两种 1920 × 1080 成品均由母图重压复查，像素与方向核对通过。两只枕头、书签与手机安全区吻合。
- 接入 [分场](../scenes.json)与[演出表](../../../scripts/performance/staging.json) · 1.2.4-month · 4 拍。c01_n001、c01_p_work、c01_p03。已查运行时构图、分支与 [取景簿](../../../studio/scenes/continuity/index.html)。
- 变更 2026-12-30 · 按[整屋和街区位置](../../design/locations/spatial.md)校对。正式分镜以[本次交接](../web-first-day.md)为准。
