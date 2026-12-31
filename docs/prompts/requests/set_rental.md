# set_rental · 江城新租处 · 可换光的窄桌布景

- 状态 **已完成**
- 岗位 `wandan_scenes` · 认领人 场景组·栖川（`/root/rental_3d`） · 认领时间 2026-12-27 23:11 +0800
- 来源 主对话 · 2026-12-27 · [剧本 1.1.12-month](../../../scripts/manifest.json) · [分场](../scenes.json) B16–B17，钥匙交割后 `c04_n462`、`c04_n465` 和 `c11_b16_socket`，旧屋和独占分支不出现。
- 画面 一居室靠窗的窄木桌、原主机与纸箱。床挪开让墙插露出。主机放在地面，屏幕和键盘各一次。视线从正对窄桌到侧面，再看桌下接线。不带旧居江景、门牌、数据中心机柜。
- 复用 按[储备图](../../../studio/scenes/reserve/plates/bg_rental_desk_night.jpg)标定，查 `1704/tower`、`1704/mainDisplay`、`1704/keyboard`、`1704/movingBox` 等实物。沿用 [scene-kit](../../../tools/room1704/scene-kit/) 与项目着色。缺景时只排接线与关机文字。
- 目标 P0 · 1 套可编辑布景 `tools/room1704/sets/rental/`、`studio/scenes/rental/`，含来源、尺寸、分件、换光、镜头、离线调景、可独立导入的 `rental.glb`。另交[午后](bg_rental_desk_day.md)与[夜间](bg_rental_desk_night.md)双格式。
- 验收要求 正面、明显侧移、接线近景至少三机位。两时段同一套几何，侧拍可看见桌板厚度与设备接地。关机时屏幕和机箱灯都暗，插座没有被床堵住。复核 GLB 结构、材质和离线运行。
- 交付 [装配源与分件](../../../tools/room1704/sets/rental/) · [尺寸、标定与复建](../../../studio/scenes/rental/README.md) · [七机位离线调景](../../../studio/scenes/rental/index.html) · [十二张试片](../../../studio/scenes/rental/contact.jpg) · [夜间独立 GLB](../../../studio/scenes/rental/rental.glb)。桌面高 760 mm，床墙间隔约 93 cm。原机和纸箱落地，日夜同景。七个原屋部件分时复用，夜间接电前模型含六个可见件。
- 自检 2026-12-27 23:28 +0800 按剧本 `1.1.13-month` 复看[午后](../../../studio/scenes/acceptance/macro.html#bg_rental_desk_day)和[夜间](../../../studio/scenes/acceptance/macro.html#bg_rental_desk_night)共八拍。离线 Chrome 验过 5 种状态、7 机位、6 档宽度、调位保存与 GLB 导出。主模型 180898 三角面、7 张内嵌贴图、无外链，模型和诊断面经 glTF Validator 均为 0 错误 0 警告。[专项校验](../../../tools/room1704/sets/rental/proof.mjs)确认双叶轮启停、灯与电源、单杯与七杯，复核[床侧](../../../studio/scenes/rental/index.html?scene=day&shot=side)和[低位墙插](../../../studio/scenes/rental/index.html?scene=night&shot=socket)。
- 复核 独立验收组·方岑（`wandan_qa`，`/root/art_qa`）于 2026-12-27 23:33 +0800 验收通过，23:34 补验通过。按 `1.1.13-month` 核对[实体 GLB](../../../studio/scenes/rental/rental.glb)，共 180898 个三角面、294 个网格、7 张内嵌贴图，无外链，glTF 校验零错误、零警告。[调景台](../../../studio/scenes/rental/index.html)的 7 个机位与 5 种状态组合全部通过。主机、纸箱底部在地面，键盘、主屏、台灯底部均为 0.760 m。场景库审计覆盖 47 对背景、388 个文件。
- 接入 成片待接入。三维布景仅用于创作端，三端使用预渲染画面。
- 变更 —

[认领与完成标准](README.md#谁更新原单)
