# 复用、调镜和出片

## 七人试排

在仓库根目录用 `npm --prefix tools/room1704 run cast:find -- 奶茶` 搜索成图。加 `-- --brief` 后跟关键词可查待补稿。图鉴和命令行共用搜索逻辑。核对 `visible` 里的实际动作，`base` 是唯一参考图，`suit=casual` 是便装提案，`suit=swim` 是泳装派对提案。`fullLength` 只收录服装全身参考，不参与对话试排。需要补图或改尺寸时按 `studio/cast/README.md` 更新源稿、双格式、眼位和索引。

在 `studio/cast/index.html` 试排，或从 `studio/cast/shots/cafe.json` 派生镜头，用 `npm --prefix tools/room1704 run cast:shot -- ../../studio/cast/shots/cafe.json cafe_check` 直接渲染。入参相对 `tools/room1704`，输出在该目录的 `build/cast/exports/`。角色版镜头使用 `wandan.cast.shot/1`，与无人环境的相机 JSON 分开保存。检查主屏与实体互斥、回归物件保持、眼位、桌沿和手持道具是否重复，双星绫不能镜像。角色合成样片与无人背景分开归档。

人物使用二维透明立绘。换表情或服装时以双眼中点对齐，检查头饰留白、桌沿遮挡和手持物。镜头变化优先调整三维布景、灯光、道具位置与相机。确实缺少侧面、背面或动作时，按对应角色的 `base_v1` 补二维差分，不做人物三维重建。

## 在原场景改戏

先在 `studio/scenes/library.html` 找到最接近的效果。打开对应的三维布景，或在浏览器打开 `studio/scenes/1704/index.html?scene=C09`。默认页支持离线使用。`?shot=side`、`?scene=clear&shot=wide`、`?film` 分别打开侧拍、雨停远景和开场。

- 只要一张临时图时，在编辑器选布景与机位，拖动画面旋转、滚轮推拉。用“挪道具”拖动标记，双击复位。正面和侧面都要看。物件有桌沿限位，物件之间仍需要检查穿插。
- 需要运镜时先摆好全镜头共用的布景、椅子和杯子预设，再设运镜起点。改机位、光圈、灯雨或道具位置作为终点，选 1 到 12 秒，预览后保存 JSON。换布景或离散状态应分镜剪辑。浏览器可导出静态 GLB、JPG 和受支持环境下的 H.264。完整动画工程另存于 `room1704.glb` 和 `room1704.blend`。
- 自动执行时，从 `studio/scenes/1704/examples/tea.json` 或用户给的配方派生副本。`camera.eye`、`target` 是以米为单位的世界坐标，`fov` 为垂直角度。`state.offsets` 的每项为相对当前底位的 `[dx,dz]`（米），正 X 向右，正 Z 向坐在桌前的人。只想挪好后推镜时把同一偏移写入 `motion.from.offsets`。若希望物件移动，给出不同的起止偏移。去掉 `motion` 即静帧。以 `tools/room1704/view/recipe.js` 的校验为准。
- 可重用的新布景在 `dressing.json` 新增一个有 `caption` 的唯一键。`name` 表示基础气氛，不进分场联系表。选一个现有布局，按 `parts.json` 的实例键改 `props`，不要把家具节点名直接写进 `props`。`items.json` 只列可拖物件。若改剧情，将真实入口写在独立的剧本或提示词数据里。

## 1704 命令

在 `tools/room1704` 运行。需 Node 22+、本机 Chrome。缺依赖时按锁文件 `npm ci`。MP4 和验收需 FFmpeg 与 ffprobe。独立 Blender 转换和深度估计使用 uv。已有离线页及现成模型可直接用。

```sh
npm run build
npm run shot -- ../../studio/scenes/1704/examples/tea.json tea
npm run plates -- A04 C09
```

`shot` 只写 `build/exports` 文件夹的同名输出，变体名用小写英文、数字、下划线。`plates -- ID` 写 `build/plates` 的对应双格式空景。整套 `npm run plates` 才更新完整索引和 `plates.jpg`。不要把这些本地缓存当作已入库。

按变动范围重建。批量命令会覆盖同名生成物，先核对已有手改或保留另外的文件名。

| 改动 | 执行 |
| --- | --- |
| CAD、布景、道具、贴图 | `npm run parts` 重新打包预览、导出散件并逐一回读，随后刷新受影响的底画和联系表 |
| 摄影机与正式底画 | `npm run build` → `npm run stills` → `npm run build`，最后一次把新的缩略图装进预览器 |
| 交换模型、动画工程 | `npm run model` → `uv run blender.py --test-frame 121`。先生成时间线再转 Blender |
| 开场、循环、流程演示 | 先构建，再分别按需执行 `npm run movie`、`npm run loop`、`npm run tour` |
| 整套回归 | `npm run check`，再回到项目根目录按 [目录与引用](catalog.md) 刷新、检查 |

## 从另一个场景借道具

1. 运行 `uses 1704/milkTea`，打开对应 GLB、缩略图和源定义，核对尺寸与材质。`parts/index.json` 中的 `dimensions` 依次为包围盒 X、Y、Z 尺寸，单位米。竖直 Y，原点是底面中心。桌面高 0.76 米时把模型原点放在 0.76 米。导入 Blender 时让 glTF 导入器完成坐标轴转换，无需再旋转一次。
2. **保留来源**。让新房间的装配代码从原 GLB 实例化，例如 Three.js 的 `GLTFLoader.parseAsync(bytes, '')` 后克隆场景树，设世界变换。创作端可在构建时内嵌文件。实例改色前克隆材质。PBR 模型先试光，需要一致的三渲二时复用同一套着色规则。原房间里顺墙下垂的接线不随电器散件带走，应按新环境重新布线。
3. 在目标房间 `scene.json` 的 `imports` 登记，例如 `{"asset":"1704/milkTea","as":"guestCup","looks":["morning"]}`。此条只建立追踪关系。还需要在目标场景放入模型，渲染检查实际出现。显式读取新房间用到的可复用资产，避免连带打包整个源房间。
4. 新增可拆件时更新对应的 `parts.json`、生成模块和布景。若只在一处改变形状，为它创建新 ID，保留原件。修改共享源后通过 `uses` 找出全部受影响的布景和跨景引用，选择重建范围。
