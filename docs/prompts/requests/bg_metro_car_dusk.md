# bg_metro_car_dusk · 江城地铁 · 跨江暮色

- 状态 **已完成**
- 岗位 `wandan_scenes` · 认领人 场景组·江岸（`/root/street_art`） · 认领时间 2026-12-27 23:09 +0800
- 来源 主对话 · 2026-12-27 · [剧本 1.1.12-month](../../../scripts/manifest.json) · [分场](../scenes.json) D11 · 第 14 天 `sc_c02_n199` 的 `c02_n199_train` 与 `c02_n199_sketch` 均在上车后使用。读回信坐过站 `c02_n206`，给小龙补画翅膀 `c02_n211`。另可在第 27 天沈浔线 `sc_c06_n690` 中单独给 `c06_n694` 过江夕照空镜，前一拍仍在工位，后一拍回家。沙盒水纹只作比喻。
- 画面 35mm 第一人称坐在地铁长椅，横向望向对面空座与大窗。侧边留扶杆、车门和吊环。车窗外是江城高架段的晚霞与细长江面，窗边留出白璃的发梢轮廓。站名、练习册、邮箱和对话后置。
- 复用 [B 口](../../../assets/backgrounds/bg_overpass_night.jpg)只能交代上车前的街景。[江面参考](../../../assets/backgrounds/bg_east_bay_beach.jpg)沿用岸线、暮光。需新画车厢，缺图时用车窗与报站文字。
- 目标 P0 · 1 张 16:9 无人底画，1920 × 1080 JPG 与 WebP，拟入库 `assets/backgrounds/bg_metro_car_dusk.{jpg,webp}`。
- 验收要求 从车门和窗框辨出车内。两入口均可摆白璃，车库仅在 `c02_n201_send` 后切入，`c02_n205` 切回。画鸭子不切车库。不得固定车站名和回信。 按[画风规范](../art-direction.md)核对双格式、人物或动作留白与底部 26% 对白区。
- 交付 按上述参考用内置 imagegen 绘制，原画 `.raw_assets/backgrounds/macro/bg_metro_car_dusk.png` 为 1672 × 941，Sharp 等比放大、居中裁齐。[JPG](../../../assets/backgrounds/bg_metro_car_dusk.jpg) 与 [WebP](../../../assets/backgrounds/bg_metro_car_dusk.webp) 均解码为 1920 × 1080 RGB，无透明通道。对面空座的靠背不挡车窗，车门在左，江面与渡轮从大窗可见。
  - 自检 [离线试排 · 3 镜](../../../studio/scenes/acceptance/macro.html#bg_metro_car_dusk) 已在 Chrome 核对 JPG、WebP 和关闭试排与对白后的底画。`c02_n199_train` 与 `c02_n199_sketch` 两张白璃立绘眼高同为 357 px，龙角未切，左门与江面仍可见。`c06_n694` 窗外留夕照，不切茶水间。寄补信后回车厢见[车库试排](../../../studio/scenes/acceptance/macro.html#bg_garage_study_dusk)。
- 复核 独立验收组·方岑（`wandan_qa` · `/root/art_qa`） · 2026-12-27 23:33 +0800 · **BG-40 美术通过**。双格式可追溯到同名 PNG 原画。`c02_n199_train` 看信与 `c02_n199_sketch` 画画共用同一车厢。两处均可见车门和跨江窗景，画画路未提前切入车库。
- 接入 1.2.5-month · 共 24 拍，如 `c02_n199_sketch`、`c02_n208`、`c06_n694`。
- 变更 —

[认领与完成标准](README.md#谁更新原单)
