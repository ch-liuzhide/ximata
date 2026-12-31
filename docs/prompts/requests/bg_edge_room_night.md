# bg_edge_room_night · 江城 · 数据中心独立监控室

- 状态 **已完成**
- 岗位 `wandan_scenes` · 认领人 场景组·江岸（`/root/street_art`） · 认领时间 2026-12-27 23:15 +0800
- 来源 主对话 · 2026-12-27 · [剧本 1.1.12-month](../../../scripts/manifest.json) · [分场](../scenes.json) D14 / N05 · `sc_c01_n195` 中 `c01_n202`–`c01_n204` 远程试跑，`c01_n205` 回 1704 报价。
- 画面 江城设备区的独立值班隔间。左侧一块空白监测屏，远处有隔门和检修走道。工作屏给干涉明暗条纹留框，右中部留裘老板站位。
- 复用 [同名储备图](../../../studio/scenes/reserve/plates/bg_edge_room_night.jpg)按原始双格式核对，符合下述条件可转正。查[双舱和远程权限](../../design/items/b200-container/item.md)。缺图时用干涉图和地点说明，禁止在宿主桌上增加机柜。
- 目标 P0 · 1 张 16:9 无人底画，1920 × 1080 JPG 与 WebP，拟入库 `assets/backgrounds/bg_edge_room_night.{jpg,webp}`。
- 验收要求 仅监测条纹与重合数量，屏内无姓名、室内影像、声音内容、六人头像或已锁定提示。区别于杭州办公室与 1704。 按[画风规范](../art-direction.md)核对双格式、人物或动作留白与底部 26% 对白区。
- 交付 用同名[储备底图](../../../studio/scenes/reserve/plates/bg_edge_room_night.jpg)的两份原件转正，分别回读并逐字节比对一致。[JPG](../../../assets/backgrounds/bg_edge_room_night.jpg) 与 [WebP](../../../assets/backgrounds/bg_edge_room_night.webp) 均解码为 1920 × 1080 RGB，无透明通道。左侧单一黑屏，右侧独立值班区不出现姓名或其他会话。
  - 自检 [离线试排 · 2 镜](../../../studio/scenes/acceptance/macro.html#bg_edge_room_night) 已在 Chrome 核对 JPG、WebP 和关闭试排与对白后的底画。`c01_n202` 左屏仅有干涉条纹，右侧裘老板的脸与手中卡片均在对白区上方，监控屏不含姓名、头像和室内画面。`c01_n205` 返回 1704。
- 复核 独立验收组·方岑（`wandan_qa` · `/root/art_qa`） · 2026-12-27 23:33 +0800 · **BG-50 美术通过**。JPG 与 WebP 分别与同名储备原件逐字节一致。`c01_n202` 左屏只见干涉条纹，没有姓名或室内影像。人物与监测屏能同时读清。
- 接入 1.2.5-month · `c01_n202`、`c01_n203`、`c01_n204`。
- 变更 —

[认领与完成标准](README.md#谁更新原单)
