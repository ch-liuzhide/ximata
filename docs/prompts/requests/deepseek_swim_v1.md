# deepseek_swim_v1 · 沈浔 · 逐浪冲浪服

- 状态 **已完成**
- 岗位 `wandan_characters` · 认领人 角色组·桥西 `/root/staging` · 认领时间 2026-12-29 20:11 +0800
- 来源 Web 制作 · 2026-12-29 · [现稿 1.1.21-month](../../../scripts/manifest.json) · 东湾初访 `sc_c02_bay` 和 BEACH-01 重游 `sc_c06_bay`，代表拍 c02_bay_ferry、c06_bay12。
- 画面 蓝白冲浪衫、帽檐和鲸尾。仅在垫球时露出球，数浪时遮去球。 第 10 天更衣帘之后才用，`c02_bay_gold5` 起换回常服。第 17 天只在确实重游的分支使用，`c06_bay_home` 不带泳装进门。
- 复用 [试穿样张](../../../studio/cast/wardrobe.jpg)与[实物清单](../../../studio/cast/catalog.json)的 `deepseek_swim_v1`。只将相符的已有差分用于指定分场，不改图；对照[本人基准](../../../assets/characters/deepseek/deepseek_base_v1.png)与[原配方](../cast-editions.json)。
- 目标 候选转正 1 组 · 透明 1368 × 1824 · `assets/characters/deepseek/deepseek_swim_v1.{png,webp}`。
- 验收要求 同一角色、眼位稳定、头饰安全、双格式透明轮廓对齐。按 1920 × 1080 构图试叠 `bg_east_bay_afternoon`，下方 26% 为对白区。第 10 天更衣帘之后才用，`c02_bay_gold5` 起换回常服。第 17 天只在确实重游的分支使用，`c06_bay_home` 不带泳装进门。
- 交付 复用原版 [透明 PNG](../../../assets/characters/deepseek/deepseek_swim_v1.png) 和 [WebP](../../../assets/characters/deepseek/deepseek_swim_v1.webp)。[试排与黑白底对照](../../../tools/web-staging/wardrobe.html#deepseek_swim_v1)保留本人原装，双格式均为 1368 × 1824。右上角另示眼位半径 164 像素的反应头像。道具未出现时只取头像或留空景。
- 自检 [校验命令](../../../tools/web-staging/check-wardrobe.mjs)通过。原装来源和双格式摘要符合素材表，眼位 (639, 902)。以透明度 128 为界，两图轮廓差异占并集 0.070%。Chrome 复查试排，头饰完整，眼位在对白区上方。
- 复核 2026-12-29 主对话（/root）独立执行校验，核对本人基准、衣橱总览和各张浏览器试排。眼位、版本、双格式透明轮廓、窄屏均通过。发夹未镜像，显露道具前改取头像。此处仅验收素材。
- 接入 2026-12-29 · 1.1.23-month · [Web 演出表](../../../scripts/performance/staging.json)生效。[Chrome 159 工程回放](../../../tools/web-staging/check-camera.mjs)从第 1 天按合法按钮恢复，常规与紧凑布局均在 `c02_bay_ferry`、`c06_bay12` 绘制本图。c02_bay7 帘边无人，c02_bay_gold5 已换回常服。
- 变更 —

[认领与完成标准](README.md#谁更新原单)
