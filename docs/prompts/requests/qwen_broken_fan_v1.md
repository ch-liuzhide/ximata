# qwen_broken_fan_v1 · 苏千问 · 断扇青花

- 状态 **已完成**
- 岗位 `wandan_characters` · 认领人 角色组·临川 `/root/characters` · 认领时间 2026-12-27 12:57 UTC+8
- 来源 主对话 · 2026-12-27 · 用户指定的七人黑化素材 · [CH-QWN-07](../02-characters-and-expressions.md)。独立美术备选，当前剧本 `1.1.9-month` 无指定触发节点，不推定结局或新增分支。
- 画面 珠链停止晃动，冰冷的礼貌微笑下，一柄折扇的竹骨断在手中。移去奶茶，保留原装瓷帽、画面左侧长辫与青花披袖。
- 复用 仅以本人 `.raw_assets/characters/qwen_base_v1.png` 为生成参考。对照[原装立绘](../../../assets/characters/qwen/qwen_base_v1.png)和[人物档案](../../design/characters/qwen/profile.md)，保持同人、同画风和眼位。未选用时沿用原演出。
- 目标 P2 · 原装表情动作差分 1 张 · 1368 × 1824 透明画布 · 拟入库 `assets/characters/qwen/qwen_broken_fan_v1.{png,webp}`。
- 验收要求 扇骨的断处、折角与受力点在对白区上方可读，两截属于同一柄扇。发辫和珠链不翻面。 对照原图核验去背边缘、透明双格式、黑白底与场景试排。
- 交付 现有[合扇接手](../../../assets/characters/qwen/qwen_manager_ready_v1.png)没有断骨。以本人 `qwen_base_v1` 为唯一参考，按[差分配方](../cast-editions.json)生成 `.raw_assets/characters/qwen_broken_fan_v1.png`（1024 × 1536），[双眼中点](../../../studio/cast/eyelines.json)为 (545, 354)。经 `isnet-anime` 去背清边，导出同版透明[量化 PNG](../../../assets/characters/qwen/qwen_broken_fan_v1.png)和 [WebP](../../../assets/characters/qwen/qwen_broken_fan_v1.webp)，均为 1368 × 1824。
- 自检 [总览 06](../../../studio/cast/dark.jpg) · [校样第 6 行](../../../studio/cast/dark-proof.jpg)。对照原装、黑底 PNG 与白底 WebP，瓷帽珠链与画面左侧长辫方向一致，已移去奶茶。右手握带穗扇柄，左手握莲花扇面，中间两截断骨相对。BG-10 夜景中，断口、双手和整条紫穗均露在底部 26% 对白区上方。
- 复核 独立验收组·见秋（`/root/qa`） · 2026-12-27 13:13 +0800 · **美术交付与试排通过**。基准、原图与成品摘要符合[试镜室清单](../../../studio/cast/catalog.json)，成品双眼中点 (717, 642)。256 色索引 PNG（含 `tRNS`）和透明 WebP 均为 1368 × 1824。复查[第 6 行原装、黑白底和 BG-10 对白区](../../../studio/cast/dark-proof.jpg)，瓷帽珠链与左辫方向未变，手中没有奶茶，竹骨断口、握扇手势和穗尾均可辨。紫穗中央 963 个像素在两种格式中的 alpha 均为 255。
- 接入 [离线试镜室](../../../studio/cast/index.html?gallery=dark)仅供试排，不绑定正式剧本。
- 变更 2026-12-27 · 临川发现首版去背误伤紫穗和发辫，主对话保护实心区域并调整夜景试排比例。复测扇穗中央（成品像素 x = 515–523、y = 1348–1454），PNG 和 WebP 的平均 alpha 从 98.84、96.11 恢复到 255，紫色保留。

[认领与完成标准](README.md#谁更新原单)
