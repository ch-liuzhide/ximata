# `ximata` 开源精简、渐进式资源加载与 GitHub Pages 部署方案

2026-12-31 · 面向公开仓库 `https://github.com/ch-liuzhide/ximata` 与在线游玩地址 `https://ch-liuzhide.github.io/ximata/`（纯 Web 开源项目，仅提供在线静态网页试玩，不上传离线压缩包 Release）。

## 1. 核心目标与变更范围

1. **项目更名为 `ximata`**：GitHub 仓库名、工程包名、内部模块标识（`virtual:ximata`）、本地存储键前缀（`ximata.*`）与离线试读全局变量统一为 `ximata`（保留游戏画面内标题排版《完蛋！我被AI包围了！· 下班后的 1704》）。
2. **彻底移除微信与抖音小游戏计划**：移除全部双端小游戏模板（`templates/`）、上架与软著目录（`release/`）、`wx`/`tt` 编译目标、双轨 `.png`/`.jpg` 小游戏冗余图片副本（节省 `279 MB`）以及文档与接口中的小游戏/IAA 残留，回归纯粹的 `TypeScript + Canvas 2D` 独立网页架构。
3. **清理无用工作台与试玩记录**：删除无用的静态图鉴/三维调景工作台、配套三维离线工具缓存及全部模拟试玩批次记录与对照页；完整保留源码与 `docs/design/` 设定文档。
4. **改造渐进式提前预加载与 Loading 反馈**：禁止一次性全量拉取 `4,578` 份媒体资源，改为基于剧情可达分支的**有界渐进预加载（提前 5 步，覆盖图片、语音、音效、配乐与短片）**；当网络较慢导致当前拍资源尚未就绪时，冻结上一帧完整画面并展示无闪烁的 **Loading 加载态与进度反馈**。
5. **GitHub Actions 自动静态部署**：每次推送 `main` 分支自动执行校验与 `npm run build:web`，通过 `actions/deploy-pages` 发布 `dist/game/` 至 `https://ch-liuzhide.github.io/ximata/`。

## 2. 渐进式资源预加载与 Loading 态设计

### 2.1 现有实现在外网静态托管下的不足
- **音频与视频零预载**：现有 `preload()` 仅串行预载最多 8 张图片，完全未预载人物语音（`vo_*.mp3`）、情境音效（`sfx_*.mp3`）、下一场配乐或视频短片；在外网高延迟下翻页后才临时 `fetch` 语音，易导致字音脱节。
- **分支预判与缓存淘汰冲突**：原 `story.nearby(7)` 未处理即时挑战回复页（`node#tag`）、未优先过滤已锁定选项、未按当前 `flags` 裁剪 `nextIf` 线性条件分支；且 `Pictures` 仅锁定当前拍图片、像素上限仅 `36M`（约 14 张图），预载的后续立绘易在抵达前被挤出缓存。
- **弱网 Loading 体验缺失**：原 `v.loading` 仅在背景底图变化且开启动效时保留旧画面，同场景换新立绘或读档时会出现残缺画面或空底色，且仅在右下角绘制一颗 `12px` 小星点，无明确的「加载中」视觉与进度提示。

### 2.2 改造方案
1. **按真实可达路径提前 5 步寻路（`Story.lookahead`）**：
   - 从当前阅读位置沿**未锁定选项**、即时挑战回复页（`node#tag` → `tag.next`）以及满足当前状态标记的 `nextIf` 分支做广度优先遍历，向前探测 **5 步（最多 16 个可达拍）**，并携带 `previous` 节点上下文确保 `hold` 插画与入座差分解析一致。
2. **有界并发的渐进式媒体预载队列（图片 + 音频字节 + 视频）**：
   - **标题页闲置预热**：首屏仅等待标题封面图即可交互；随后后台按优先级（并发度 `2`）依次预热：桌面小人图集与界面音效 → 自动存档续玩点及其后 5 步（若存在存档）→ 第一天开篇前 5 步的图片与语音/配乐。
   - **阅读中滑动窗口预载**：每进入新的一拍，后台队列按距离（第 1 步优先，再到第 2–5 步）渐进预载可达拍的立绘/底图、`voice`/`sfx`/`layer`、`music`/`ambience` 与 `video`；一旦玩家翻页或选支，旧队列立即让路并重算新窗口。
   - **内存与带宽上限控制**：
     - `Pictures` 缓存预算提升至 `84M` 像素（约 35 张高清图），并将「当前拍 + 下一步可达拍」纳入保护集防止提前淘汰；
     - `WebMixer` 新增 `28 MB` 上限的压缩 MP3 `ArrayBuffer` LRU 缓存与 `inFlight` 请求去重——即使玩家在预载中途点击翻页，也会复用同一个在途请求而不会重复下载；`file://` 离线协议自动跳过 `fetch` 保持本地兼容。
   - **相册与存读档按页加载**：打开回忆手册或存读档页时，仅预载当前可见页的缩略底图，绝不全量拉取 84 张插画。
3. **当前拍未就绪时的防闪烁 Loading 态**：
   - **紧急通道**：进入某一拍时，若该拍必需的图片或同步对白音频（开启声音且非快进时）尚未就绪，暂停后台预载并发，把全部带宽让给当前拍资源。
   - **冻结完整底画 + 120ms 防闪烁阈值**：进入等待前始终快照上一屏完整画布（含读档与同景换人）；`120 ms` 内完成加载则无感平滑衔接，超过 `120 ms` 绘制深色磨砂胶囊 Loading 面板（动态星芒旋转指示器 + `正在加载资源…` + 已就绪进度），插画大图检视、相册放大与短片缓冲同样展示加载指示；超时（`6s`）后自动降级放行阅读并在资源晚到时自动补绘。

## 3. 目录裁剪与小游戏剥离清单

### 3.1 直接删除的内容
- **微信/抖音小游戏与软著材料**：`release/`、`templates/`（含 `wx`/`tt`）、`docs/plans/2026-12-24-stage1-tech-and-pipeline-research.md`，以及 `assets/` 下仅服务于小游戏白名单的 `279 MB` `.png`/`.jpg` 重复副本和未接入剧情的储备视频（`vid_host_1704_opening.mp4`、`vid_host_1704_rain.mp4`）。
- **无用工作台与三维离线工具**：`studio/scenes/`、`studio/wenhu/`、`studio/chibi/`、`studio/cast/`（仅保留 `catalog.json` 与 `eyelines.json`）、`tools/room1704/`、`tools/web-desk/build/`、`tools/web-voice/{audition,check-audition}.mjs`、空目录 `plans/` 与 `tmp/`。
- **试玩记录与历史试玩报告**：`docs/playtests/` 全部记录，`docs/plans/` 下 `*playtest*`、`23-playtest-common-issues.*` 与 `voice-study/`。

### 3.2 代码与文档纯 Web 化及更名
- `package.json`、`vite.config.ts`、`src/`、`studio/server/`、`studio/web/`、`play/index.html`、`tools/`：移除 `wx`/`tt`/`review` 分端逻辑、小游戏 `.jpg` 存在性断言与 IAA 激励接口，项目标识统一改为 `ximata`；`docs/prompts/` 元数据中的图片引用统一指向 `.webp`。
- `agents.md`、`README.md`、`docs/design/script-schema.md`、`docs/plans/01-engine-selection.md`：更新为 `ximata` 纯 Web 架构说明，置顶 `https://ch-liuzhide.github.io/ximata/` 在线游玩入口。
- `.gitignore`：忽略本地非游戏目录 `novel/`、`.raw_assets/`、`dist/`、`node_modules/` 与 `.env*`。

## 4. 验收标准

1. **纯净度核查**：仓库内无 `wx`/`tt`/微信小游戏/抖音小游戏计划残留，无 `.env*` 密钥，无单文件 `> 50 MB`（最大单文件 `< 5 MB`）。
2. **自动化测试与构建全绿**：`npm run typecheck`、`npm run story:check`、`npm run story:playtest`、`npm run build:web`、`node tools/web/paths.mjs` 全部通过，浏览器实测弱网节流下渐进预载按步触发、未就绪时正确展示 Loading 面板且不发全量请求。
3. **线上验收**：`https://github.com/ch-liuzhide/ximata` 推送成功，GitHub Actions 自动部署完成，`https://ch-liuzhide.github.io/ximata/` 在线访问与音画加载正常。
