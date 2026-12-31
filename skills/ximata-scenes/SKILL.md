---
name: ximata-scenes
description: 为《完蛋！我被AI包围了！》(ximata) 制作和维护视觉小说场景。用户要生成无人场景、从参考图分件重建三维布景、用 Sculta 做道具、三渲二、安排二维立绘入景、复用表情和服装差分、换光改镜、出背景或动效、跨景复用 GLB、查找资产、追溯引用或检查缺件时使用。适用 1704 和新增地点。单独写台词或绘制无场景的立绘无需此技能。
---

# Wandan 场景工作流

先按项目 `docs/prompts/art-direction.md` 统一视觉效果。固定视点可画二维空景，多视角可搭三维场景和道具，按运动范围混用手绘贴图、分层景片、投影和遮罩。人物保留二维原画与透明立绘，不重建人物三维模型，也不把三维人物渲染成差分。表情、服装和姿势沿用角色的二维素材。

在包含 `agents.md`、`docs/design` 和 `studio/scenes` 的项目根目录工作。先读项目约定、目标地点的 `location.md`，按需核对 `docs/design/items/`、`docs/prompts/scenes.json` 与正在使用的剧本。不要把陈设编号自动当作剧情节点。正式三端的架构变更遵循项目调研、计划和确认流程。

## 先查再做

以下命令在项目根目录执行。若从已安装副本运行，可把脚本路径替换为本技能下的 `scripts/scenes.py`，加 `--root <项目根目录>`。只依赖 Python 3 标准库。

```sh
python3 skills/ximata-scenes/scripts/scenes.py summary
python3 skills/ximata-scenes/scripts/scenes.py find 奶茶
python3 skills/ximata-scenes/scripts/scenes.py uses 1704/milkTea
python3 skills/ximata-scenes/scripts/scenes.py brief bg_cafe_morning
```

先看实物缩略图和尺寸，再读出处。可用 `studio/scenes/library.html` 离线浏览。命中提示词只表示有设计稿。命中道具后按以下顺序缩小工作量。

1. 同一空间只改时间、机位、摆放或演出，复制一条镜头配方或新建布景。保留原画和房间。读 [复用与出片](references/reuse.md)。
2. 换地点但保留物件，用 `<房间>/<物件>` 引用现有 GLB。需要改形时找回建模源，先查谁会受影响。读 [复用与出片](references/reuse.md)。
3. 新地点先写可复用提示词。固定构图在原画上试排人物、物件和对白。需要侧移、反打、布光或反复摆件时再读[新建三维场景](references/new-scene.md)，按可见范围标定和建模。
4. 盘点、查缺、入库或重命名，读 [目录与引用](references/catalog.md)。只查找时保持只读。先用 `changes` 与上次快照对比，确认交付件后再刷新并审计。
5. 七位角色入景、按道具和服装挑选已画表情、复用单人或双人机位，读 [复用与出片](references/reuse.md#七人试排)。先对照 `studio/cast/catalog.json`，不要给单条待补配方编造素材路径。
6. 静帧难交代的动作可以用短片连接。使用 Flow 时先按 [`$agy-assets` 的模型选择表](../agy-assets/references/video.md#google-flow-模型选择)核对镜头用途、双帧时长和积分。用生成模型时按 `docs/prompts/04-cg-and-motion-videos.md` 的视频交接单，制好两幅无界面定帧并分别传入模型的开始帧和结束帧。普通参考图不能替代，缺任一端就停止该次生成。保留输入对应证据和静帧替代。

## 交付

- 展示实际出片或调景入口，写清复用了什么、这次新建了什么、哪些只是推断。交付可再编辑的源文件和配方，附最短复现命令。
- 固定空景看原图与叠放效果。三维场景另看正面、明显侧移和关键特写。检查遮挡、地面接触、立绘区与对白区。视频核对格式、首尾帧与两端输入图、运动中段和前后接缝。报告实测平台。
- 把原稿、创作工程、临时出片和正式游戏资产分开。只交付用户需要的变体，避免把整个模型库和每个中间帧放进游戏包。
