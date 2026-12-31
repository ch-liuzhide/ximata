# Wandan 素材配方

在含 `agents.md`、`docs/prompts/`、`assets/` 的项目根目录使用。先读 `docs/prompts/art-direction.md`，按事件、时间和分支核对出场条件。先看 `studio/scenes/catalog.json` 或 `studio/cast/catalog.json` 与实际文件，避免重复生成。需要复用三维布景、换机位或布光时，沿用项目的 `ximata-scenes` 流程。

| 任务 | 找配方 | 约束 |
| --- | --- | --- |
| 空景、时段变化 | `docs/prompts/01-backgrounds-and-environments.md`、`docs/prompts/scenes.json` | 16:9，保留立绘区和对白区，核对左右位置、道具和透视 |
| 立绘差分 | `docs/prompts/02-characters-and-expressions.md` | 只用本人的 `.raw_assets/characters/<char_id>_base_v1.png` 原始基准图，按档案选色。基准缺失时先确认来源，禁止用上次差分做下一次参考 |
| 道具和叠片 | `docs/prompts/03-items-props-and-overlays.md` | 对齐机位和遮挡，文字或可变信息单独合成 |
| 静态 CG、桥接短片与视频高光 | `docs/prompts/04-cg-and-motion-videos.md` | 逐人用各自基准图锁脸，合成两端的完整定帧。生成视频时分别把两张实图传给模型首帧与尾帧，留存输入对应证据。详见[双帧交接](video.md) |

## 差分示例

```sh
python3 "$AGY_ASSETS" image --ratio 2:3 --ref .raw_assets/characters/claude_base_v1.png \
  --prompt '保持基准脸型、发饰、眼镜、衣装、眼位和取景，只让表情变为忍笑，嘴角微微上扬。头部和衣袖各留足 12% 安全边距。纯色底 #00FF66，无光斑、投影、字样或背景物。'
```

示例只预览。这里的 2:3 来自实测的 1024 × 1536 原图。其他人物先核对尺寸和 `docs/prompts/cast-editions.json` 中的角色要求。若生图工具没能读取被 Git 忽略的原图，先核对可访问的同一基准图。例如 `assets/characters/claude/claude_base_v1.png` 是 1368 × 1824 的去背版，改用它时相应调整为 3:4 并核对眼位。只向生成服务提供需要的画面说明和参考图，禁止使用 `release/04-企业资质与素材/` 下的证照或身份资料。

## 验收与入库

- 会话原件和本地候选保留来源。需要项目暂存时放在 `.raw_assets/agy/<任务名>/`，记录素材 ID、参考图、提示词、模型、实际尺寸和已知成本。用户只要候选时到此为止。
- 正式背景和 CG 为 1920 × 1080，按项目命名导出 WebP。角色先用 `rembg` 的 `isnet-anime` 去背、清边，对齐相同画布和眼位后导出透明 WebP。
- 关键视频验收 1920 × 1080、24 fps、H.264、yuv420p、MP4。区分源分辨率和后期放大。保留可独立使用的静帧。正式入库按 `agents.md` 的路径与命名，并同步对应背景描述和复用提示词。
