# bg_crossing_day · 等红灯的三秒

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 主对话（/root） · 认领时间 2026-12-30 14:02 +0800
- 来源 主对话 · 用户授权的 空间与街景 · 1.2.4-month。c03_n136、c04_n113、c06_n143 等经过十字路口时。
- 画面 路缘上等灯，前方过街线向远，地面黄色触觉条，天桥斜坡在画面右远处。红绿灯留在镜外，跑过的人由文字交代。 参照[分镜与配方](../web-daily.md)。
- 复用 已查[现有素材](../../../assets/backgrounds/)、[空间定位](../../design/locations/spatial.md)与[分场](../scenes.json)。保留原机位能确定的方向。缺件由原场景承接。
- 目标 高 · 一张 1920 × 1080，assets/backgrounds/bg_crossing_day.{jpg,webp}。
- 验收要求 手部与物件有依据，窗与门方向、光线和时段正确，字幕区不遮主要动作，去掉文字与非现场人员。核对原图、双格式与实际播放。
- 交付 [JPG](../../../assets/backgrounds/bg_crossing_day.jpg) 与 [WebP](../../../assets/backgrounds/bg_crossing_day.webp) 已解码为 1920 × 1080 RGB。依据[灯位与参照](../scenes.json)比对日夜、门窗、光向和临近物件。
- 复核 独立验收组（wandan_qa · /root/review_camera） · 2026-12-30 · 通过。Chrome 159 离线回放，对照 1920 × 1080 的 JPG 和 WebP。c05_n142 补齐两根熄灯灯杆 x148、1450。斑马线、坡道和树位与夜景相同。
- 接入 1.2.5-month · `c01_n051`、`c01_n051a`、`c01_n052`。
- 变更 2026-12-30 夜景两根路灯在旧日景中缺失。以夜景立柱为准重绘相同白天。
