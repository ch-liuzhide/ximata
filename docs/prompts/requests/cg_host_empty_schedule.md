# cg_host_empty_schedule · 剩下的第一口

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 finales（结局插画） · 认领时间 2026-12-29 22:13 UTC+8
- 来源 主对话 · 2026-12-29 提单 · 2026-12-30 复核 1.2.3-month · 仅在 c02_be01_noodles 的 BE-01 末拍和本路的回忆手册，其他收尾不出现。
- 画面 1704 桌面夜里近景，单人份面吃完，一个浅碗只剩汤痕与一双搁下的筷子。桌边一张只有格线的明晚预约单，空无一人。不要满锅、第二套餐具、人物或签名。
- 复用 已核对[空景](../../../assets/backgrounds/bg_1704_supper_night.jpg)、[立绘库](../../../studio/cast/catalog.json)、[剧情高光](../web-keyart.md)与[现有实物](../../../assets/cg/)。独立收尾动作见[出图配方](../web-finale.md#剩下的第一口)和[镜头规范](../art-direction.md)。
- 目标 高优先级。1 张 1920 × 1080，assets/cg/cg_host_empty_schedule.{jpg,webp}。
- 验收要求 关键主体和表情保留在上半部，避开下方字幕和居中结局标题，手、物件数量与剧本一致。有人物时逐一对照本人 base_v1。可变文字不烙进画面。核对画面与双格式、全屏原画和该路线缩图。
- 交付 finales · 内置 imagegen 原画 `.raw_assets/web-cg/cg_host_empty_schedule.png` 经 `node tools/web/plates.mjs` 同源导出 [JPG](../../../assets/cg/cg_host_empty_schedule.jpg) 和 [WebP](../../../assets/cg/cg_host_empty_schedule.webp)。已解码核对 1920 × 1080 RGB，检查全图与 420 × 236 双格式缩图。斜俯 1704 桌面，左侧白碗底留清汤痕，碗沿平放一双筷，右边一张空预约单，只有格线。上沿 y=0..530 能看清碗底、筷子与空格，至 660 可见整张纸。无需叠字。
- 复核 主对话 · 2026-12-30 · 通过。空碗、汤痕、筷子与空白预约单核对无误。
- 接入 1.2.5-month · `c02_be01_noodles`。
- 变更 2026-12-30 12:09 UTC+8 · finales · 主对话按 1.2.3-month 确认。保留空碗、单副筷与空预约单的位置关系。
