# bg_home_corridor_rain · 雨夜刷外卖

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 主对话（/root） · 认领时间 2026-12-29 22:24 +0800
- 来源 用户要求的独立场景 · 主对话 2026-12-29 · 自 1.1.23-month 调整。c01_p11、c01_p11_door、c01_n019b_wait_hall。不用于地点只在台词中提到的分支。
- 画面 [分场与出图配方](../web-first-day.md)。门外能看见雨与灯。未下单前和等餐时绝不出现餐袋。
- 复用 已核[地点](../../design/locations/1704-geek-studio/location.md)与[场景库](../../../studio/scenes/library.html)，原有 bg_home_corridor_night 是晴夜。缺件暂以原分场文字叙述。
- 目标 高 · 无人横屏一张，assets/backgrounds/bg_home_corridor_rain.{jpg,webp}。
- 验收要求 1920 × 1080 RGB 双格式，生活尺度、手绘材质与参考一致，无字无人，不遮主要动作。实景核查字幕安全区及反例。
- 交付 主对话 · 2026-12-30 · [JPG](../../../assets/backgrounds/bg_home_corridor_rain.jpg) 和 [WebP](../../../assets/backgrounds/bg_home_corridor_rain.webp)。内置 ImageGen 同源无损原图 `.raw_assets/backgrounds/first-day/bg_home_corridor_rain.png`，经 `node tools/web/first-day.mjs` 导出，双轨解码 1920 × 1080，RGB。雨只在栏外与外侧地砖，门把是空的，没到铃响就不见袋。
- 复核 2026-12-30 · 独立验收组（wandan_qa · /root/art_review）通过。两种 1920 × 1080 成品均由母图重压复查，像素与方向核对通过。走廊同门，取餐前把手为空。
- 接入 [分场](../scenes.json)与[演出表](../../../scripts/performance/staging.json) · 1.2.4-month · 4 拍。c01_p_hall、c01_n019b_wait_hall、c08_f_008。已查运行时构图、分支与 [取景簿](../../../studio/scenes/continuity/index.html)。
- 变更 2026-12-30 · 按[整屋和街区位置](../../design/locations/spatial.md)校对。正式分镜以[本次交接](../web-first-day.md)为准。
