# ui_web_reflection · 满员了喵

- 状态 **已完成**
- 岗位 wandan_engineering · 认领人 主对话（/root） · 认领时间 2026-12-30 18:10 +0800
- 来源 1.2.4-month · c11_b16_window 仅选拍旧屋时，c11_b16_glass 看放大。举手机失败的两张片子是这一路后续专属。
- 画面 同一张八人照微微映在窗户，按「放大窗户」后才看清被手机挡住脸的男主。
- 复用 复用[打包的傍晚](bg_1704_packed_dusk.md)、[八个人](cg_ensemble_old_glass.md)及演出表。
- 目标 高 · 1920 × 1080 · Canvas 2D 复用资产，程序层文字与绘制
- 验收要求 没选拍照的来路不显示。小影像边缘自然，无穿窗框，按钮不遮窗。
- 交付 [绘制](../../../src/ui/stage.ts) · [分镜](../../../scripts/performance/shots.json) · [验收](../../../tools/web-staging/check-camera.mjs)。取景和整屏放大分开实测。未拍照来路不含倒影。
- 复核 独立验收组（wandan_qa · /root/review_glass） · 2026-12-30 · 通过。取景和整屏放大分开实测。未拍照来路不含倒影。与另十二项合并复跑 161 帧 × 两种布局。
- 接入 c11_b16_window 到 c11_b16_keep，c11_b17_window。Web 标准和紧凑布局同序。
- 变更 —
