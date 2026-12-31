# deepseek_abyss_cold_v1 · 沈浔 · 深海黑鲸

- 状态 **已完成**
- 岗位 `wandan_characters` · 认领人 角色组·临川 `/root/characters` · 认领时间 2026-12-27 12:57 UTC+8
- 来源 主对话 · 2026-12-27 · 用户指定的七人黑化素材 · [CH-DS-08](../02-characters-and-expressions.md)。独立美术备选，当前剧本 `1.1.9-month` 无指定触发节点，不推定结局或新增分支。
- 画面 保留头鳍、呆毛、围裙和鲸尾的形状。长发、鲸尾压到深海蓝，青蓝眼睛失去暖意，双臂放低，双手空着。
- 复用 仅以本人 `.raw_assets/characters/deepseek_base_v1.png` 为生成参考。对照[原装立绘](../../../assets/characters/deepseek/deepseek_base_v1.png)和[人物档案](../../design/characters/deepseek/profile.md)，保持同人、同画风和眼位。未选用时沿用原演出。
- 目标 P2 · 原装表情动作差分 1 张 · 1368 × 1824 透明画布 · 拟入库 `assets/characters/deepseek/deepseek_abyss_cold_v1.{png,webp}`。
- 验收要求 与端碗的深潜推理能一眼分开，碗、筷和账本都不在手上，尾鳍和头顶发卷完整。 对照原图核验去背边缘、透明双格式、黑白底与场景试排。
- 交付 现有[深潜推理](../../../assets/characters/deepseek/deepseek_deep_think_v1.png)仍端着饭碗。以本人 `deepseek_base_v1` 为唯一参考，按[差分配方](../cast-editions.json)生成 `.raw_assets/characters/deepseek_abyss_cold_v1.png`（1024 × 1536），[双眼中点](../../../studio/cast/eyelines.json)为 (465, 354)。经 `isnet-anime` 去背清边，导出同版透明[量化 PNG](../../../assets/characters/deepseek/deepseek_abyss_cold_v1.png)和 [WebP](../../../assets/characters/deepseek/deepseek_abyss_cold_v1.webp)，均为 1368 × 1824。
- 自检 [总览 04](../../../studio/cast/dark.jpg) · [校样第 4 行](../../../studio/cast/dark-proof.jpg)。对照原装、黑底 PNG 与白底 WebP，墨蓝发卷、两侧头鳍和右侧鲸尾完整。眼神冷，手里没有碗筷，围裙口袋没有账本和笔。BG-10 夜景中，两只垂下的空手均露在底部 26% 对白区上方。
- 复核 独立验收组·见秋（`/root/qa`） · 2026-12-27 13:13 +0800 · **美术交付与试排通过**。基准、原图与成品摘要符合[试镜室清单](../../../studio/cast/catalog.json)，成品双眼中点 (637, 642)。256 色索引 PNG（含 `tRNS`）和透明 WebP 均为 1368 × 1824。复查[第 4 行原装、黑白底和 BG-10 对白区](../../../studio/cast/dark-proof.jpg)，墨蓝细发、发卷、头鳍和鲸尾齐全，围裙口袋空着，双手空垂，指尖无遮挡。
- 接入 [离线试镜室](../../../studio/cast/index.html?gallery=dark)仅供试排，不绑定正式剧本。
- 变更 2026-12-27 · 临川检查首版发现发丝间有洋红杂边，主对话清边并缩小夜景试排中的人物。复查黑白底与更新后的夜景，细发轮廓保留，指尖不再被对白框遮住。

[认领与完成标准](README.md#谁更新原单)
