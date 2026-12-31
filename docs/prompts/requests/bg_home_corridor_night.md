# bg_home_corridor_night · 家门外 · 夜间消防连廊

- 状态 **已完成**
- 岗位 `wandan_scenes` · 认领人 场景组·江岸（`/root/street_art`） · 认领时间 2026-12-27 23:09 +0800
- 来源 主对话 · 2026-12-27 · 提单版本 `1.1.12-month` · [分场](../scenes.json) 第 25 天独占线 `sc_c10_s14_01` 由 `c10_s14_01` 持至 `c10_s15_02` 的门外选择。按[剧本 1.1.13-month](../../../scripts/manifest.json)复查[第十章](../../../scripts/ch10_exclusive.json)，等候与闯入分别至 `c10_s15x_01` 和 `c10_s15y_01`，短暂查看经 `c10_s15p_open`、`c10_s15p_close` 接回 `c10_s15x_01`。第 30 天门前读信可复用门扇局部，见 `c05_l179`、`c05_f214`、`c07_l30b_app1`、`c07_f30b_sty1`、`c09_n581` 等。
- 画面 十七楼室外侧消防连廊，人在门外，平视近处关严的深色住宅防盗门，门和把手落在左半。右侧沿廊灯、护栏望见远处弯曲高架。夜蓝和一小池杏色暖光。给前景留出持机空位，门牌、指示牌均留白，不画手机、门内、人物、镜像。
- 复用 [1704 玄关](../../../assets/backgrounds/bg_1704_entry_night.jpg)是室内，不能透露本拍屋内情形。参照[窗外](../../../assets/backgrounds/bg_1704_window_night.jpg)高架与夜色新画。暂用外景和动作字幕。
- 目标 P0 · 1 张 16:9 无人底画，1920 × 1080 JPG 与 WebP，拟入库 `assets/backgrounds/bg_home_corridor_night.{jpg,webp}`。
- 验收要求 第 25 天门外三条来路都不提前显示室内、验证结论或六人。第 30 天只复用不辨住址的门侧近景，地点未确定时避开全景，进门即切走。按[画风规范](../art-direction.md)核对双格式、人物或动作留白与底部 26% 对白区。
  - 直接等候全程不显示曲线。`c10_s15x_01` 20:31 收到许可后才拧钥匙，`c10_s15x_02` 切回 1704 书桌。
  - 短暂查看只在 `c10_s15p_open` 叠加先升后降的曲线，保护仍在运行。`c10_s15p_close` 收起曲线，查看两秒的访问记录由消息层另加。门仍关闭，钥匙仍在口袋里，接回等候许可。
  - 闯入路 `c10_s15y_01` 20:18 显示曲线，手搭上锁，门仍关闭。到 `c10_s15y_02` 20:19 撞开门才切回 1704 书桌。
- 交付 按上述参考用内置 imagegen 绘制，原画 `.raw_assets/backgrounds/macro/bg_home_corridor_night.png` 为 1672 × 941，Sharp 等比放大、居中裁齐。[JPG](../../../assets/backgrounds/bg_home_corridor_night.jpg) 与 [WebP](../../../assets/backgrounds/bg_home_corridor_night.webp) 均解码为 1920 × 1080 RGB，无透明通道。消防连廊外有高架弯道与江面，门把手在画面左半，门扇无号码。
  - 自检 [离线试排 · 6 镜](../../../studio/scenes/acceptance/macro.html#bg_home_corridor_night) 已在 Chrome 核对 JPG、WebP 和关闭试排与对白后的底画。门外等候与等待许可时没有曲线，准备闯入及短暂查看时可见手机波峰，收起页面后曲线消失。五镜中门一直关着。`c05_l179` 只截门侧 796 × 448 区域，避开江景与门牌。
- 复核 独立验收组·方岑（`wandan_qa` · `/root/art_qa`） · 2026-12-27 23:33 +0800 · **BG-39 美术通过**。双格式可追溯到同名 PNG 原画。等候路始终关门，`c10_s15p_open` 看两秒后在 `c10_s15p_close` 撤曲线。`c10_s15y_01` 手搭上锁时仍在门外，下一拍才入内。
- 接入 1.2.5-month · 当前未取用，保留为[场景库](../../../studio/scenes/library.html)参照。c10_s14_01 取 bg_home_landing_night，背江的一侧看吊臂和楼顶。
- 变更 2026-12-27 · 江岸按 `1.1.13-month` 补查短暂查看与收起页面两镜。底画沿用，曲线与访问记录分层。

[认领与完成标准](README.md#谁更新原单)
