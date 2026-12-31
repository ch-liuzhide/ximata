# set_kitchen · 1704 · 开放小餐台三维布景

- 状态 **已完成**
- 岗位 `wandan_scenes` · 认领人 场景组·灶青（`/root/kitchen_3d`） · 认领时间 2026-12-27 23:12 +0800
- 来源 主对话 · 2026-12-27 · [剧本 1.1.12-month](../../../scripts/manifest.json) · [分场](../scenes.json) R17 `c03_n390`、`c03_n590`，另见 `c06_n507`、`c06_n729`。
- 画面 同一间 28 平方米公寓的开放餐台。正面看晨光台面与烤箱，斜侧看案板、烤盘、柜深与窄冰箱，近景看烤箱或操作面。台前给人物和手部动作留遮挡边。
- 复用 查[1704](../../design/locations/1704-geek-studio/location.md)既有材质和 `1704/whiteTray`、`1704/emptyBowl` 等可复用件，沿用现有 [scene-kit](../../../tools/room1704/scene-kit/)。新绘参考稿先按单中餐台要求，缺景时用桌面动作字幕。
- 目标 P0 · 1 套可编辑布景 `tools/room1704/sets/kitchen/`、`studio/scenes/kitchen/`，含来源、尺寸、分件、机位、离线调景与可独立导入的 `kitchen.glb`。另交[日景](bg_1704_kitchen_day.md)双格式。
- 验收要求 正面、明显侧移、台面或烤箱特写至少三机位。能看见真实厚度、物件落在台面，近景无穿插。空台与备餐摆位能区分，画面不泄露饼干结果。可离线检查实景、白模、GLB 及构图。
- 原画提示词 同一间 28 平方米高层单间的开放小餐台。16:9，32mm 坐姿偏高、正面轻俯，右窗晨光斜落。左边是奶油色小烤箱与木搁板，中后方米白浅砖，右边是浅青窄冰箱。前景深色胡桃木台上放一块空白浅木案板。右侧留人位，画底留 26% 对白。细彩线、赛璐璐暖光和冷青暗面，不画人、文字、屏幕、青花装饰、面团或成品。
- 交付 [离线调景](../../../studio/scenes/kitchen/index.html?scene=clear&shot=counter) · [实体模型](../../../studio/scenes/kitchen/kitchen.glb) · [可编辑源](../../../tools/room1704/sets/kitchen/) · [原画、标定和复现说明](../../../studio/scenes/kitchen/README.md) · [五机位与白模](../../../studio/scenes/kitchen/proof.jpg)。以 1704 原画和 45 厘米烤箱定尺度。7 组 Sculta 共 30 个实体，配原公寓木纹、日光江景和可移动餐具。
- 自检 2026-12-27 · `kitchen publish` 与 `kitchen check` 通过。4 种摆位、5 个机位、6 种窗口宽度，离线存取和再导出可用。实体与诊断 GLB 均无校验错误或警告。独立空白页离线导入 `kitchen.glb`，读到 256 个网格、65,286 个三角、6 张内嵌贴图、5 个机位和当前视角。
- 试排 [斜侧](../../../studio/scenes/kitchen/index.html?scene=prep&shot=angle)查看空烤盘和柜深，[开炉](../../../studio/scenes/kitchen/index.html?scene=open&shot=oven)查看炉门与同一烤盘。[几何检查](../../../tools/room1704/sets/kitchen/proof.mjs)通过。两台净距约 630 毫米，开门净空 10 毫米，烤盘底贴钢丝架，四套摆位的台上物均贴面且边界分离。[人物试排](../../../studio/scenes/acceptance/macro.html#bg_1704_kitchen_day)可关掉图层看净底。
- 复核 2026-12-27 23:33 +0800 · 独立验收组·方岑（`wandan_qa`，`/root/art_qa`）通过。核查[实体 GLB](../../../studio/scenes/kitchen/kitchen.glb)共 65,286 个三角、256 个网格、6 张内嵌贴图，无外链，glTF 校验零错误、零警告。[5 机位 × 4 摆位及斜侧白模](../../../studio/scenes/kitchen/proof.jpg)通过。炉门下翻 83.88°，最低净距 9.56 毫米，空盘底与炉架在 1.0196 米处接触。
- 接入 仅用于创作端，三端仍用预渲染画面。成片接入另记。
- 变更 —

[认领与完成标准](README.md#谁更新原单)
