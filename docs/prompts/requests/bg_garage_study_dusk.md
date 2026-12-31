# bg_garage_study_dusk · 闻笙 · 车库里的旧书

- 状态 **已完成**
- 岗位 `wandan_scenes` · 认领人 场景组·江岸（`/root/street_art`） · 认领时间 2026-12-27 23:15 +0800
- 来源 主对话 · 2026-12-27 · [剧本 1.1.12-month](../../../scripts/manifest.json) · [分场](../scenes.json) D11 · `sc_c02_n199`，`c02_n198` 有 `flag_alec_letter` 进入 `c02_n199_train`，`c02_n199` 选看邮箱，纯文字补信 `c02_n201_send` 后 `c02_n202`–`c02_n204`，`c02_n205` 回车厢。
- 画面 旧书堆、素木工作台、车库工具墙和一台小终端。屏面留给纯文字。右侧给闻笙留位，旧画和铜扣后置。
- 复用 [同名储备图](../../../studio/scenes/reserve/plates/bg_garage_study_dusk.jpg)按原始双格式核对，符合下述条件可转正。与[车厢](bg_metro_car_dusk.md)交接。缺图仅给车库地点与文字回执。
- 目标 P1 · 1 张 16:9 无人底画，1920 × 1080 JPG 与 WebP，拟入库 `assets/backgrounds/bg_garage_study_dusk.{jpg,webp}`。
- 验收要求 没寄信的 `c02_n199_sketch` 或寄了先画的 `c02_n207` 都不切。看不到邮件图片和白璃当前位置，画面不把闻笙放回实验室。 按[画风规范](../art-direction.md)核对双格式、人物或动作留白与底部 26% 对白区。
- 交付 用同名[储备底图](../../../studio/scenes/reserve/plates/bg_garage_study_dusk.jpg)的两份原件转正，分别回读并逐字节比对一致。[JPG](../../../assets/backgrounds/bg_garage_study_dusk.jpg) 与 [WebP](../../../assets/backgrounds/bg_garage_study_dusk.webp) 均解码为 1920 × 1080 RGB，无透明通道。终端为空，旧书与工具墙分开，没把信件、童画或铜扣画死。
  - 自检 [离线试排 · 3 镜](../../../studio/scenes/acceptance/macro.html#bg_garage_study_dusk) 已在 Chrome 核对 JPG、WebP 和关闭试排与对白后的底画。`c02_n203` 小终端仅用三行短线标示补信，未出现图片或位置。`c02_n205` 回信时已回车厢，`c02_n207` 先画画也留在车厢。
- 复核 独立验收组·方岑（`wandan_qa` · `/root/art_qa`） · 2026-12-27 23:33 +0800 · **BG-52 美术通过**。JPG 与 WebP 分别与同名储备原件逐字节一致。发出文字补信后才在 `c02_n203` 切到车库，`c02_n205` 回到车厢。`c02_n207` 先画画不切车库。
- 接入 1.2.5-month · `c02_n202`、`c02_n203`、`c02_n204`。
- 变更 —

[认领与完成标准](README.md#谁更新原单)
