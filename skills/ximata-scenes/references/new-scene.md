# 新建三维场景

## 定稿与原画

先看 `docs/design/locations/<location>/location.md`、`docs/prompts/00-story-and-character-visual-bible.md`、`docs/prompts/01-backgrounds-and-environments.md` 与 `docs/prompts/scenes.json`。用 `scenes.py brief bg_cafe_morning` 之类的命令汇总已有需求。列出一个已知尺寸的物体、主要遮挡、三种镜头和准备从资产库借用的物件。

把提示词先写在 `docs/prompts/`，让用户看到本轮方向，再用可用的 imagegen 能力自动生成。以 `docs/prompts/1704-rain.md` 为例。模板可以直接换入场景资料。

```text
原创二次元视觉小说，16:9 单幅无人环境，1920×1080。
地点、时间、叙事用途、自然光方向：[填写]。
摄影机：[视高、朝向、焦段、消失点]。垂线端正，保持前中后景分离。
左侧：[固定锚点]。中央：[已知尺寸的物件]。右侧：[窗或入口]。
[可移动物件] 各有清晰外轮廓，支撑面可见。同一物件只出现一次。
细彩色轮廓、赛璐璐明暗层次、手绘质感。中央与中右留立绘空间，底部 26% 降低反差。
排除人物、手脸、人体倒影、可读文字、商标、悬浮界面、拼贴分镜和鱼眼畸变。
```

原图留在 `.raw_assets/backgrounds/<id>/`，工作参考放在 `studio/scenes/<id>/`。如有需要，单独生成远景和可平铺材质，避免把近景烘进远景。贴图和色彩参考与真实生成的几何分开登记。记录生成方式、授权边界和使用的外部项目。角色差分另按项目锁脸流程处理。不要擅自将原稿传到外部建模服务。

## 从图到可编辑的空间

1. 参考 `tools/room1704/depth.mjs`、`infer.py` 和 `reproject.mjs`。本地估计相对深度，选有已知长度的边，分别标注原图像素位置和实际物距或尺寸，用消失线和相机视角校正投影。**1704 的坐标、27 英寸参考边、焦距及输出路径仅适用于原房间**。新建地点时分离输入、标注和输出路径，避免调用会写回原工程的命令。
2. 断开深度突变处的三角形，检查前后层次。将单视角网格留作对照。重建有实际厚度的地面、墙体、窗框与家具，补齐被挡住的背面，说明推断范围。近景需要几何和接触阴影。远处天际线可用受限视角的曲面贴图。
3. 先摆入可用的 [库内物件](reuse.md)。硬表面用 `tools/room1704/cad/*.sculta` 的实体做范例。源文件声明毫米，导出 GLB 后在以米为单位的场景检查尺寸，不额外重复缩放。用 `cad.mjs` 同等的严格求值、闭合性、法线及退化面检查。材质色块、描边、阴影、冷暖光和景深见 `view/paint.js` 与 `view/render.js`。保持灯、镜头、移动道具、透明特效独立。
4. 正面与原图对照，侧移看视差，反打找露空。关键动作围绕实际转轴或接触点运动。先验收静帧，再做起止位与时间线。循环的转速、随机相位、纹理位移和镜头周期要一致。分开检查第一帧、末帧、切点与运动中段。
5. 输出可编辑源、通用交换文件、离线预览及需要的成片。在 `scene.json` 登记来源和输出，按 [目录与引用](catalog.md) 验收。正式背景为 1920×1080 JPG + WebP，高光视频为 H.264 MP4。微信、抖音本地包不放 WebP。保持美术生产端与 Canvas 2D 游戏运行时分离。

## 实测路径 · 四号桌

在 `tools/room1704` 运行，沿用该目录的锁定依赖。已有素材重建可以略过导入和深度步骤。下列 `cafe` 是已有样例。新地点用自己的目录与 ID，先完成文件定义，再运行对应命令。

```sh
node import-art.mjs --scene cafe reference=/path/to/reference.png street=/path/to/street.png
npm run depth -- --scene cafe
npm run assemble -- cafe preview day two notes:paper rain:bell
npm run assemble -- cafe publish
npm run assemble -- cafe movie
npm run assemble -- cafe check
```

- 导入支持 `reference`、`street`、`city`、`atlas` 四个键。首次导入保留原 PNG，已存在同名原稿时保留原稿，不静默换图。`survey.json` 填原图实际宽高、相机眼位、俯角（弧度）、像素焦距和标记点。`anchor.metres` 为假定或测得的现实宽度，`anchor.pixels` 为原图对应宽度，`anchor.mark` 指向同一平面上的采样点。若输出有零视差或后景失真，用 `depthConstraint` 记录第二个点和假设的相机深度，写清原因。检查 `depth.png`、`calibration.json` 和 `reference-depth.glb`。
- 维护 `studio/scenes/<id>/{scene,shots,dressing,survey}.json`，参考 `studio/scenes/cafe`。`scene.json.tool` 设为 `tools/room1704/sets/<id>`。`kit.images` 的图片路径相对项目，`kit.level` 是桌面或反射面高度，`kit.main` 是默认布景，`kit.sun` 记录投影相机，`kit.film` 指定创作样片。`imports` 每项有 `asset`、唯一 `as`、`looks`、`at`（XYZ 米）及 `yaw`（弧度）。同一个 GLB 可以有多个实例，按别名在 `dressing.json` 的 `props` 中引用。装配器会校验两份引用是否一致。
- 跨景模型以底部中心为原点。默认摆在台面，`at[1]` 等于 `kit.level`。落地的机箱、纸箱等在该实例写 `"support": "floor"`，`at[1]` 取 0。装配检查同时比对每个实例的初始坐标和朝向。
- 按目标空间写 `tools/room1704/sets/<id>/set.js`，导出 `buildSet(root, calibration, cfg)`，返回 `{lamps, tick(t, look)}`。`lamps` 最多四个点光位置，`tick` 按绝对秒数算运动，重复采样同一时间须得到同一姿态。参考 `sets/cafe/set.js` 的桌椅、相对深度点及铜铃。需要新实体时把同名源放在 `sets/<id>/cad`，登记 `scene.json.cad`。每个地点仍需为其几何和遮挡面建模。
- `shots.json.presets` 填固定机位，`tour` 填升序切点、机位、布景和相机位移。样例的帧率是 24，切点需落在完整帧。`preview` 只生成调景页及本地预览帧，`publish` 会重建清单上的正式图像对、缩略图及交换模型，`movie` 单独生成室内动效，`check` 核对 GLB、格式、布景、交互和视频。正式入库前先核对名称、已有文件和实际画面。
- `build.json` 自动记录装配使用的模型、贴图和代码的哈希。若源文件改变，先复查影响，再重建对应预览和成片。最后回仓库根目录运行 `scenes.py refresh` 与 `audit`。只用 `build` 更新预览并不能代表已更新全部成片。
