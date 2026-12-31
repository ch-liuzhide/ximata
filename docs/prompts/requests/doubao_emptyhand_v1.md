# doubao_emptyhand_v1 · 窦暖 · 来不及拿画板

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组·桥西（/root/staging） · 认领时间 2026-12-29 20:42 +0800
- 来源 主对话 · 2026-12-29 · 1.1.23-month · 初次跳出红格 c01_n018a 及现实客厅，另用于取出手织围巾之前。
- 画面 奶白短上衣、黑色内搭、珍珠耳钉、斜挎包与灰裤。神色惊喜，双手空着。无围巾、无纸笔和画板。屏内沿用小像，尚未实体化的角色不能站在真实空间。
- 复用 核过[立绘实物](../../../studio/cast/catalog.json)。现有[基准](../../../assets/characters/doubao/doubao_base_v1.png)含次要物件，近景可裁并只露头像。需要展现当事人实际站姿时使用本键。只准以本人原始 base_v1 为参考。
- 目标 一套透明 PNG 与 WebP，1368 × 1824，[资产目录](../../../assets/characters/doubao) 下的 doubao_emptyhand_v1。
- 验收要求 眼位、动作与衣着一致，去底不伤发丝与异色物件。人物不拿未到手的道具，黑白底、实景和对白区均复核。先在本单登记认领。
- 交付 内置 imagegen 单独编辑本人原稿 `.raw_assets/characters/doubao_base_v1.png`，成图原稿 `.raw_assets/characters/doubao_emptyhand_v1.png`，1024 × 1536。完整提示词在[配方](../cast-editions.json)的 `rendered.doubao_emptyhand`。经 `intake.mjs` 与 `matte.mjs` 用 rembg isnet-anime 去背、清边。正式 [量化 PNG](../../../assets/characters/doubao/doubao_emptyhand_v1.png) 和 [WebP](../../../assets/characters/doubao/doubao_emptyhand_v1.webp) 均为 1368 × 1824。
- 自检 [试排](../../../tools/web-staging/wardrobe.html#doubao_emptyhand_v1)对照本人基准、黑底、白底和实景。暖灯桌前耳钉、指尖与包带清晰，胸前没有围巾与速写本。透明图眼位 (652, 551)。两格式以透明度 128 为界的轮廓差异占并集 0.045%。`npm --prefix tools/room1704 run cast:check` 与 `node tools/web-staging/check-wardrobe.mjs` 通过。窗口、单人、双人和窄屏试排完成，剧情接入另记。
- 复核 2026-12-29 20:53 +0800，主对话（/root）独立运行 `node tools/web-staging/check-wardrobe.mjs` 并逐张检查 WebP 原图及 Chromium 黑白底、实景。18 组裁切和双格式通过，头饰、衣装、空手、眼位、轮廓均可用。此处验收素材，剧情另验。
- 接入 2026-12-29 · 1.1.23-month · [Web 演出表](../../../scripts/performance/staging.json)生效。[Chrome 159 工程回放](../../../tools/web-staging/check-camera.mjs)从第 1 天按合法按钮恢复，常规与紧凑布局均在 `c01_n018a` 绘制本图。c02_bay_gold5 长围巾未到位，c09_n596 已能穿有围巾的风衣。
- 变更 —
