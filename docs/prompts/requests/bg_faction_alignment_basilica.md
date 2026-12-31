# bg_faction_alignment_basilica · 纯白安全圣殿

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 主对话（/root） · 认领时间 2026-12-29 20:29 +0800
- 来源 主对话 · 2026-12-29 · 1.1.22-month · N01 过场 c01_n004
- 画面 白拱廊。问号和聚拢的光点留在画面中上部。仅供玩家的主观镜头，不是实体到场或男主看见。
- 复用 核对[同名底图](../../../studio/scenes/reserve/plates/bg_faction_alignment_basilica.jpg)、[阵营配方](../scene-reserve.md)和[首夜七镜](../../plans/14-scene-coverage.md#首夜七镜)。依原构图转正，两份实物原样保留。
- 目标 1 张 1920 × 1080，assets/backgrounds/bg_faction_alignment_basilica.{jpg,webp}。
- 验收要求 对照储备实物，双格式逐字节一致，单独出片时无角色与界面。只在觉醒主观过场用，切回主屏后不留光点。
- 交付 [JPG](../../../assets/backgrounds/bg_faction_alignment_basilica.jpg) 与 [WebP](../../../assets/backgrounds/bg_faction_alignment_basilica.webp)，均经 [出片工具](../../../tools/web/plates.mjs) 解码为 1920 × 1080 RGB。逐字节比对双格式与同名储备原图一致。已核对镜位、天空或桌面留白，底图无 UI。
- 复核 独立验收组（wandan_qa · /root/art_review） · 2026-12-29 · 通过。与储备图逐字节一致，两种格式的画幅、空景和可用区域均合格。
- 接入 [特殊镜头表](../../../scripts/performance/shots.json) 仅在 c01_n004 的第 2 个光点使用。Chrome 159 用实际选择生成存档，核对 硅谷 · 纯白安全圣殿、字幕及光点。仅玩家可见的过场，无立绘与桌面叠加。c01_n010 已回 1704。
- 变更 —
