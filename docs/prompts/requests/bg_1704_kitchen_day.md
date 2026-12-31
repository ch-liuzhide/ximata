# bg_1704_kitchen_day · 1704 · 开放小餐台晨光

- 状态 **已完成**
- 岗位 `wandan_scenes` · 认领人 场景组·灶青（`/root/kitchen_3d`） · 认领时间 2026-12-27 23:12 +0800
- 来源 主对话 · 2026-12-27 · [剧本 1.1.12-month](../../../scripts/manifest.json) · [分场](../scenes.json) R17 · 第 24 天 `sc_c03_n390` / `c03_n390`、`sc_c03_n590` / `c03_n590` 烘饼干。第 29 天早 `c06_n507`、`c06_n729` 复用料理台近处。
- 画面 28 平方米单间的一角，暖木台面和窄冰箱、紧凑型台式烤箱、墙面收纳同框。晨光照到案板，画面中右留白。烤盘、愿望卡、便当、面团、饼干形状按拍另放。
- 复用 查[1704](../../design/locations/1704-geek-studio/location.md)和[夜宵](../../../assets/backgrounds/bg_1704_supper_night.jpg)，现有机位未含烤箱与餐台。由[开放餐台布景](set_kitchen.md)渲染，暂缺用案板文字。
- 目标 P0 · 1 张 16:9 无人底画，1920 × 1080 JPG 与 WebP，拟入库 `assets/backgrounds/bg_1704_kitchen_day.{jpg,webp}`。
- 验收要求 恋人和知己都能站在烤箱旁。分支选择前不提前给出炉的形状，便当场不见饼干和暧昧动作。避免第二间厨房、餐厅和重复家电。 按[画风规范](../art-direction.md)核对双格式、人物或动作留白与底部 26% 对白区。
- 交付 [JPG](../../../assets/backgrounds/bg_1704_kitchen_day.jpg) 427,281 字节 · [WebP](../../../assets/backgrounds/bg_1704_kitchen_day.webp) 159,542 字节。均从[餐台晨光](../../../studio/scenes/kitchen/index.html?scene=clear&shot=counter)空台第 1 秒渲染，2560 × 1440 缩至 1920 × 1080。原画、标尺与命令见[制作说明](../../../studio/scenes/kitchen/README.md)。
- 自检 2026-12-27 · 两种格式均可解码，无透明通道，逐通道平均绝对偏差 1.512 / 255。主机位台面后沿中心 (960, 666)，指孔 (497, 683)，案板近右上角 (802, 743)。底部 26% 对白从 y = 799 起，未遮住烤箱、案板或空盘。
- 试排 [白璃、独自烘焙和早晨装便当](../../../studio/scenes/acceptance/macro.html#bg_1704_kitchen_day)各试两种底图、开关试排图层，共 12 次离线查看。白璃在 y = 666 由桌沿遮住，烤箱完整。[备餐](../../../studio/scenes/kitchen/previews/prep.jpg)有空碗和空金属烤盘，[便当](../../../studio/scenes/kitchen/previews/lunch.jpg)只留白托盘和筷子。两张摆位试片仅供合成，关图层后三个镜头的同格式截图一致。
- 复核 2026-12-27 23:33 +0800 · 独立验收组·方岑（`wandan_qa`，`/root/art_qa`）通过。[BG-36 试排](../../../studio/scenes/acceptance/macro.html#bg_1704_kitchen_day)中白璃与台后沿遮挡吻合，案板和金属盘底高均为 0.832 米，便当摆位换成白盘与筷子。本批 3 张三维底画的正式双轨分别与复拍图比较，通道均差均不超过 1.478 / 255。按 `1.1.13-month` 复核 8,439 节点、668 分场、715 入口。目录审计 47 对、388 文件，66 镜 × 两种格式 × 图层开关共 264 次通过。
- 接入 1.2.5-month · 当前未取用，保留为[场景库](../../../studio/scenes/library.html)参照。烤箱预热的 c03_n390 使用 bg_1704_counter_day，保持操作台贴实墙。
- 变更 —

[认领与完成标准](README.md#谁更新原单)
