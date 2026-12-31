# bg_wonton_order_night · 巷口馄饨 · 点餐

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 主对话（/root） · 认领时间 2026-12-30 14:15 +0800
- 来源 主对话 · 用户授权的 空间与街景 · 1.2.4-month。c09_n137 点一碗带三份面，c05_n147_boil 说加紫菜。
- 画面 走到同摊锅前，紫菜、虾皮和待用空碗可见。桌后两碗不入画。 参照[分镜与配方](../web-daily.md)。
- 复用 已查[现有素材](../../../assets/backgrounds/)、[空间定位](../../design/locations/spatial.md)与[分场](../scenes.json)。保留原机位能确定的方向。缺件由原场景承接。
- 目标 高 · 一张 1920 × 1080，assets/backgrounds/bg_wonton_order_night.{jpg,webp}。
- 验收要求 手部与物件有依据，窗与门方向、光线和时段正确，字幕区不遮主要动作，去掉文字与非现场人员。核对原图、双格式与实际播放。
- 交付 [JPG](../../../assets/backgrounds/bg_wonton_order_night.jpg) 与 [WebP](../../../assets/backgrounds/bg_wonton_order_night.webp) 已解码为 1920 × 1080 RGB。依据[灯位与参照](../scenes.json)比对日夜、门窗、光向和临近物件。
- 复核 独立验收组（wandan_qa · /root/review_camera） · 2026-12-30 · 通过。Chrome 159 离线回放，对照 1920 × 1080 的 JPG 和 WebP。左边锅有蒸汽、青瓷空碗，右边紫菜虾皮，没有提前上桌。
- 接入 1.2.5-month · `c05_n147_boil`、`c09_n137`。
- 变更 —
