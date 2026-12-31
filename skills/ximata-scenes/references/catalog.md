# 场景目录与引用规则

## 使用

在项目根目录执行。`summary`、`find`、`uses` 读取当前磁盘数据。`brief` 只依赖设计资料和已有场景声明，在新地点尚未渲染时也能使用。

```sh
python3 skills/wandan-scenes/scripts/scenes.py summary
python3 skills/wandan-scenes/scripts/scenes.py find 手柄
python3 skills/wandan-scenes/scripts/scenes.py uses 1704/milkTea
python3 skills/wandan-scenes/scripts/scenes.py uses 1704/cad/tea
python3 skills/wandan-scenes/scripts/scenes.py uses cafe/two
python3 skills/wandan-scenes/scripts/scenes.py uses bg_cafe_morning
python3 skills/wandan-scenes/scripts/scenes.py brief bg_office_day
python3 skills/wandan-scenes/scripts/scenes.py changes
python3 skills/wandan-scenes/scripts/scenes.py audit
```

若审计发现问题，先用 `changes` 读取上次成功生成的快照。它会列出已登记文件的变更、缺失、主要目录的新文件，以及与部件直接相关的受影响布景。即使当前尚有缺件也能查阅，适合在刷新前使用。不要用刷新来掩盖来源不明的替换。确认出片后按顺序执行以下命令。

```sh
python3 skills/wandan-scenes/scripts/scenes.py refresh
python3 skills/wandan-scenes/scripts/scenes.py audit
python3 -B skills/wandan-scenes/scripts/test_catalog.py
```

`refresh` 调用同一组校验，成功才替换 `studio/scenes/catalog.json` 和 `studio/scenes/library.html`，按内容判断是否需要写入。库按相对路径工作，保留项目目录结构后可以直接离线打开。`library.html?q=奶茶` 搜索，`library.html?id=1704/milkTea` 直达详情。浏览器“复制 ID”可把稳定标识带回对话。

## 如何登记

每个地点使用 `studio/scenes/<id>/scene.json`。以仓库内 `studio/scenes/1704/scene.json` 的完整制作工程或 `studio/scenes/cafe/scene.json` 的跨景装配为样例。

仅登记一个已产出底画的地点时，最少可用下列结构。路径和 ID 应改成实际项目值。`stills` 中的每一项都必须已存在 JPG 和 WebP。

```json
{
  "schema": "wandan.scene/1",
  "id": "office",
  "title": "科技园办公室",
  "location": "office-desk",
  "origin": "填写真实来源、生成方式与授权条件",
  "prompt": "docs/prompts/01-backgrounds-and-environments.md",
  "stills": {"bg_office_day": {"label": "日间工位"}}
}
```

- `id` 和文件夹一致，用稳定的短 ID。`location` 对应 `docs/design/locations/<location>/location.md`。`tool`、`prompt` 从仓库根目录解析。`reference`、`viewer`、`shots`、`dressing`、`sources` 文件名从当前场景目录解析。`sources` 是文件名到人类可读名称的映射。
- `stills` 键为 `bg_*`，值可带 `shot`、`dressing`、`mood`。`videos` 键为 `vid_*`，值为展示名。正式底画归 `assets/backgrounds`，正式视频归 `assets/videos`。教学演示、原画、网格、GLB 和 Blender 放在创作目录。仅有文案的需求留在 `docs/prompts`。
- `shots.json` 记录机位、运镜和演出节拍。`dressing.json` 记录独立布景和物件。`parts.json` 与 `items.json` 分别声明建模来源和可拖动项。`parts/index.json` 由导出器生成，包含源数据哈希、包围盒、三角面数、引用和可用性。`imports` 记录跨景实例。模型存在项目相对路径 `studio/scenes/<来源>/parts/<部件>.glb`。跨景只引用源模型并在离线预览里嵌入必要数据。
- 资产库把布景的启用清单和剧本引用分开。布景启用表示装配时物件存在，某个机位可能看不到它。`story` 仅统计 `docs/prompts/scenes.json` 中的显式分场与 `scripts/**/*.json` 的 `anchors.bg`、`anchors.video`，不猜剧情继承和间接引用。脚本中没有入口时仍允许制作独立美术方案。
- `files` 记录相对路径、字节数、SHA-256 和常用图片尺寸。只扫描明确的创作及成片目录。`.raw_assets`、模型权重、`build/` 缓存、企业资料及密钥不进入索引。未关联的底画和疑似重复资产会提示复核，缩略图相同也不自动合并。例如两种水杯摆位各有引用。

## 修改与故障恢复

1. 改共享资产前查 `uses`。修改原模型时复核本地布景和所有 `imports`。只改一处外观时派生新 ID，修改这一处引用并保留原件。改动核心几何、光照、工厂函数后主动重建受影响资产。
2. 若单边缺图，从同一镜头重出 JPG 和 WebP，避免把不同版本配成一对。若装配指纹过期，依次重建来源模型、引用它的预览和所需出片。若只有一项重名，明确区分归属或版本，避免按名称覆盖。
3. 移除或替换前另查待审稿、代码中的路径和未入库配方，`uses` 不能覆盖任意自由文本。未经授权不批量删除、改名、上传或把疑似重复项覆盖成同一个文件。
4. 文件验证包含格式头、尺寸、引用和哈希。最终仍需实际回读 GLB、浏览器运行与 FFmpeg 解码。测试脚本使用临时项目模拟缺件、引用变更与冲突，不修改现有素材。
