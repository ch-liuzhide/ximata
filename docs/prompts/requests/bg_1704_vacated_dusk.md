# bg_1704_vacated_dusk · 交还钥匙 · 晚霞

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 场景与演出组 supper · 认领时间 2026-12-30 18:27 +08:00
- 来源 1.2.4-month · `c11_b16_off` 说到装箱后才看见空桌，下一次推进进入新房插线。
- 画面 沿用傍晚的同一眼位、柜子、桌、窗景。主机、键鼠、线、两块显示器和台灯已经收走。留下胡桃木桌和封箱的最后两箱，画面不亮电器灯。
- 复用 [bg_1704_packed_dusk](../../../assets/backgrounds/bg_1704_packed_dusk.jpg)、[bg_desk_day](../../../assets/backgrounds/bg_desk_day.jpg)。参见[复用与分镜](../web-table-props.md)、[空间与视线](../../design/locations/spatial.md)。
- 目标 高 · 1920 × 1080 · assets/backgrounds/bg_1704_vacated_dusk.{jpg,webp}
- 验收要求 核对关机、收走主机前后平面关系和买房人留的桌。 复核双轨与实景前后接缝、光色、视点和遮挡。
- 交付 2026-12-30 18:30 +08:00 · [JPG](../../../assets/backgrounds/bg_1704_vacated_dusk.jpg) 和 [WebP](../../../assets/backgrounds/bg_1704_vacated_dusk.webp) 均为 1920 × 1080 RGB，逐通道平均绝对误差 1.380。[复拍检查](../../../tools/room1704/table-props/capture.mjs)按[同一组标定](../../../studio/scenes/1704/examples/handover.json)核对桌沿和窗格。晚霞保留原江岸和双楼。远处高架与天际线的前后 JPG、WebP 误差分别为 0.206、1.374，均不到移动一像素时的一半。工位只余原桌和抽屉，灯与主机光源均为零。最后两箱的封箱带在 (241, 681) 和 (1458, 667)。
- 复核 2026-12-30 · 主对话（`/root`）独立复核 · `1.2.4-month` · 通过。台灯已撤，双楼仍在原窗格内，空桌和左右高箱的落位通过。
- 接入 主对话指定的 Web 用法。`c11_b16_off` 的停帧用这幅空桌。装箱前先显示接线晚霞和七格，最后熄灭沈浔的蓝灯。程序接入与实机证据见[关机演出单](ui_web_sleep.md)。
- 变更 将原先落进字幕区的矮箱换成收纳显示器和主机的两只带绑带高箱，保留原桌与原窗。
