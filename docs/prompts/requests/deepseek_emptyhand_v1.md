# deepseek_emptyhand_v1 · 沈浔 · 手边没有账本

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组·桥西（/root/staging） · 认领时间 2026-12-29 20:42 +0800
- 来源 主对话 · 2026-12-29 · 1.1.23-month · c06_n366…370 玄关、见面和约会、登上天台等不持饭碗的现实场合。
- 画面 保留原装、鲸鳍与鲸尾。小心翼翼抬头，温柔微笑，双手自然搭在身前。不能端饭碗或拿计算器。屏内沿用小像，尚未实体化的角色不能站在真实空间。
- 复用 核过[立绘实物](../../../studio/cast/catalog.json)。现有[基准](../../../assets/characters/deepseek/deepseek_base_v1.png)含次要物件，近景可裁并只露头像。需要展现当事人实际站姿时使用本键。只准以本人原始 base_v1 为参考。
- 目标 一套透明 PNG 与 WebP，1368 × 1824，[资产目录](../../../assets/characters/deepseek) 下的 deepseek_emptyhand_v1。
- 验收要求 眼位、动作与衣着一致，去底不伤发丝与异色物件。人物不拿未到手的道具，黑白底、实景和对白区均复核。先在本单登记认领。
- 交付 内置 imagegen 单独编辑本人原稿 `.raw_assets/characters/deepseek_base_v1.png`，成图原稿 `.raw_assets/characters/deepseek_emptyhand_v1.png`，1024 × 1536。完整提示词在[配方](../cast-editions.json)的 `rendered.deepseek_emptyhand`。经 `intake.mjs` 与 `matte.mjs` 用 rembg isnet-anime 去背、清边。正式 [量化 PNG](../../../assets/characters/deepseek/deepseek_emptyhand_v1.png) 和 [WebP](../../../assets/characters/deepseek/deepseek_emptyhand_v1.webp) 均为 1368 × 1824。
- 自检 [试排](../../../tools/web-staging/wardrobe.html#deepseek_emptyhand_v1)对照本人基准、黑底、白底和实景。街口保留呆毛、两侧头鳍和鲸尾。双手轻搭手腕，围裙前袋为空。透明图眼位 (634, 640)。两格式以透明度 128 为界的轮廓差异占并集 0.053%。`npm --prefix tools/room1704 run cast:check` 与 `node tools/web-staging/check-wardrobe.mjs` 通过。窗口、单人、双人和窄屏试排完成，剧情接入另记。
- 复核 2026-12-29 20:53 +0800，主对话（/root）独立运行 `node tools/web-staging/check-wardrobe.mjs` 并逐张检查 WebP 原图及 Chromium 黑白底、实景。18 组裁切和双格式通过，头饰、衣装、空手、眼位、轮廓均可用。此处验收素材，剧情另验。
- 接入 2026-12-29 · 1.1.23-month · [Web 演出表](../../../scripts/performance/staging.json)生效。[Chrome 159 工程回放](../../../tools/web-staging/check-camera.mjs)从第 1 天按合法按钮恢复，常规与紧凑布局均在 `c06_n364`、`c06_n366` 绘制本图。c06_n369 已切拥抱 CG，c09_n433 已进洗手间，两处都不另画她。
- 变更 —
