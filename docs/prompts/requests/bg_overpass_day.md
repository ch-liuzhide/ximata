# bg_overpass_day · 地铁 B 口日景

- 状态 **已完成**
- 岗位 `wandan_scenes` · 认领人 场景组·渡川（`/root/scenes`） · 认领时间 2026-12-27 12:56 +0800
- 来源 主对话补录 · 2026-12-27 · `1.1.9-month` · [分场](../scenes.json)中 `bg = bg_overpass_day` 的 52 场。第 3 天 `sc_c01_n084` / `c01_n084` 和第 9 天贴膜摊 `sc_c02_n053` / `c02_n053`。
- 画面 32mm 平视，日光落在湿路上。左前蓝雨布、贴膜折桌和马扎，中景地铁口、告示框和电动车，右侧坡道与雨檐。告示、手机和倒影随分场叠加。
- 复用 先核对[同名储备图](../../../studio/scenes/reserve/plates/bg_overpass_day.jpg)与[BG-09 配方](../01-backgrounds-and-environments.md)。与[夜景](bg_overpass_night.md)对照固定物位置。暂缺时按地点文字和动作描述试读。
- 目标 P0 · 无人底画 1 张 · 1920 × 1080 · 拟入库 `assets/backgrounds/bg_overpass_day.{jpg,webp}`。
- 验收要求 日夜切换时地铁口和坡道保持原位。只在贴膜过场展示玻璃倒影，男主排队时看不到该画面。
- 交付 复用同名储备图。[JPG](../../../assets/backgrounds/bg_overpass_day.jpg) 与 [WebP](../../../assets/backgrounds/bg_overpass_day.webp) 均为 1920 × 1080，已解码并逐字节比对相应储备文件。[场景登记](../../../studio/scenes/overpass/scene.json)已通过目录审计。
- 自检 [分支试排](../../../studio/scenes/acceptance/index.html#bg_overpass_day) · [总览第 03–06 帧](../../../studio/scenes/acceptance/proof.jpg)。对齐日夜两幅的地铁台阶、告示框、立柱与坡道。排队视角不叠倒影，`c02_n054` 至 `c02_n056` 的贴膜过场才加双机倒影示意，回到 `c02_n057` 撤下反射。
- 复核 独立验收组·见秋（`/root/qa`） · 2026-12-27 13:02 +0800 · **主底画通过**。双格式与储备原件一致，目录审计通过。Chrome 离线复核[第 03–06 帧](../../../studio/scenes/acceptance/proof.jpg)。日夜台阶和坡道对齐。取号无倒影，贴膜过场才叠，取机只留两台手机的背盖。
- 接入 1.2.5-month · `c02_n053`、`c10_s10_03`、`c10_b30_01`、`c10_b30_02`。
- 变更 —

[认领与完成标准](README.md#谁更新原单)
