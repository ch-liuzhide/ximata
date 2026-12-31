# grok_unarmed_v1 · 格洛克希娅 · 收起战斧

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组·桥西（/root/staging） · 认领时间 2026-12-29 20:42 +0800
- 来源 主对话 · 2026-12-29 · 1.1.23-month · 首夜小馆 c01_n018c2 至 c01_n019c3、两条天台及街角恋人线 c07_te_clink01 前后。
- 画面 保留原装、铆钉夹克与腰链。双手空出，一只手自然叉腰，另一只手放松。笑露虎牙，双翼不遮脸，无斧、无麦克风。屏内沿用小像，尚未实体化的角色不能站在真实空间。
- 复用 核过[立绘实物](../../../studio/cast/catalog.json)。现有[基准](../../../assets/characters/grok/grok_base_v1.png)含次要物件，近景可裁并只露头像。需要展现当事人实际站姿时使用本键。只准以本人原始 base_v1 为参考。
- 目标 一套透明 PNG 与 WebP，1368 × 1824，[资产目录](../../../assets/characters/grok) 下的 grok_unarmed_v1。
- 验收要求 眼位、动作与衣着一致，去底不伤发丝与异色物件。人物不拿未到手的道具，黑白底、实景和对白区均复核。先在本单登记认领。
- 交付 内置 imagegen 单独编辑本人原稿 `.raw_assets/characters/grok_base_v1.png`，成图原稿 `.raw_assets/characters/grok_unarmed_v1.png`，1024 × 1536。完整提示词在[配方](../cast-editions.json)的 `rendered.grok_unarmed`。经 `intake.mjs` 与 `matte.mjs` 用 rembg isnet-anime 去背、清边。正式 [量化 PNG](../../../assets/characters/grok/grok_unarmed_v1.png) 和 [WebP](../../../assets/characters/grok/grok_unarmed_v1.webp) 均为 1368 × 1824。
- 自检 [试排](../../../tools/web-staging/wardrobe.html#grok_unarmed_v1)对照本人基准、黑底、白底和实景。夜晚小馆中保留蝠翼、腰链和标尺。原斧柄与金属链未带入，左手叉腰可见。透明图眼位 (808, 704)。两格式以透明度 128 为界的轮廓差异占并集 0.091%。`npm --prefix tools/room1704 run cast:check` 与 `node tools/web-staging/check-wardrobe.mjs` 通过。窗口、单人、双人和窄屏试排完成，剧情接入另记。
- 复核 2026-12-29 20:53 +0800，主对话（/root）独立运行 `node tools/web-staging/check-wardrobe.mjs` 并逐张检查 WebP 原图及 Chromium 黑白底、实景。18 组裁切和双格式通过，头饰、衣装、空手、眼位、轮廓均可用。此处验收素材，剧情另验。
- 接入 2026-12-29 · 1.1.23-month · [Web 演出表](../../../scripts/performance/staging.json)生效。[Chrome 159 工程回放](../../../tools/web-staging/check-camera.mjs)从第 1 天按合法按钮恢复，常规与紧凑布局均在 `c01_n018c2`、`c07_d17c_a1`、`c07_te_clink01` 绘制本图。c02_bay8 切泳装，未把斧带到现实场合。
- 变更 —
