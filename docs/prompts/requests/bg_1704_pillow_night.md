# bg_1704_pillow_night · 灯灭了才想起

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 主对话（/root） · 认领时间 2026-12-30 16:15 +0800
- 来源 1.2.4-month · sc_c01_n021 的 c01_n037_dark，c10_s01z_03 听隔床的风扇。天亮不用。关屏前另叠显示器的光。
- 画面 贴同一对枕头和叠书，只有左侧窗帘漏进的蓝光，室内全黑。关屏后留在床边，不跳回亮灯书桌。
- 复用 [枕边晨光](../../../assets/backgrounds/bg_1704_pillow_day.jpg)，原夜景桌灯仍亮，也不在床边。参见[分场与复用](../web-daily.md)、[空间与视线](../../design/locations/spatial.md)。
- 目标 高 · 1920 × 1080 · assets/backgrounds/bg_1704_pillow_night.{jpg,webp}
- 验收要求 枕头、木床头、蓝被角和青绿书签对齐，不开窗不亮灯。核对双轨和实机接缝、前后物品、表情和遮挡。
- 交付 [JPG](../../../assets/backgrounds/bg_1704_pillow_night.jpg) 与 [WebP](../../../assets/backgrounds/bg_1704_pillow_night.webp) 经 [first-day.mjs](../../../tools/web/first-day.mjs) 导出解码 1920 × 1080，母版 .raw_assets/backgrounds/first-day/bg_1704_pillow_night.png。Chrome 重放已查。贴同一对枕头和叠书，只有左侧窗帘漏进的蓝光，室内全黑。关屏后留在床边，不跳回亮灯书桌。
- 复核 独立验收组（wandan_qa · /root/review_camera） · 2026-12-30 · 通过。Chrome 159 实测两种布局，JPG、WebP 各解码为 1920 × 1080。与晨光枕头、绿书签对齐，三条晚饭来路及独占熄灯后无强光，次晨切回。
- 接入 1.2.5-month · 共 8 拍，如 `c01_n037_group`、`c01_n037_dark`、`c10_s01z_03`。
- 变更 2026-12-30 · c01_n037_group 与三种答复共用夜间枕边底图，未熄屏时光由[手机与屏幕层](ui_web_handset.md)叠加，静态底画不变。
