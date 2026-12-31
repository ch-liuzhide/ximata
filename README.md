# ximata · 《完蛋！我被AI包围了！》

你问七个 AI 今晚吃什么。三票煮面，两票外卖，两票下楼。刚才那句「欢迎回家」，你把七份回答都翻了个遍，没找到。

**[在线开始游戏（GitHub Pages）](https://ch-liuzhide.github.io/ximata/)** · [世界观与故事概览](./docs/design/worldview.md) · [七位 AI 与角色档案](./docs/design/characters/README.md)

建议戴耳机游玩，手机请横屏打开。游戏进度、九个手动存档和回忆手册自动保存在当前浏览器；更换浏览器或设备前，可在「读取存档」页导出存档码。

## 游戏操作

| 场景 | 可用操作 |
| --- | --- |
| 阅读与推进 | 点击画面或按 `空格` / `回车` 推进；出现选项后点击或按数字键 `1`–`3` 选择 |
| 语音与回顾 | `V` 重播本句语音或现场声，`L` / 滚轮上滑打开对话回顾，`M` 开关静音 |
| 节奏控制 | `A` 自动阅读（会等语音播完），`S` 快进已读内容（遇到选项或新剧情自动停下），`Esc` 打开菜单或返回 |
| 画面与交互 | `D` 放大或收起桌上的双屏/手机查看详情，`H` 隐藏界面细看插画，`F` 切换全屏；相册照片支持点按放大与左右滑动翻页 |

## 内容与技术架构

- **完整 30 天多分支交互剧本（`1.2.5-month`）**：共 **11 章、9,491 个节点、684 个分场、20 个结局**（含 7 条个人恋爱/知己线、全员共同抉择章与特殊独占线），配有人物合成语音、原创器乐、环境声与情境拟音。
- **零重型框架的 `TypeScript + Canvas 2D` 横屏引擎**：统一 `1920 × 1080`（16:9）逻辑画布渲染，自适应桌面与移动端视口，剧本逻辑（`ScriptVM`）与音画演出表（`scripts/performance/`）严格解耦。
- **渐进式按需预加载与弱网 Loading 保护**：
  - 首屏仅加载轻量入口脚本与封面图即可交互，绝不一次性全量下载 `4,500+` 份媒体文件；
  - 阅读过程中沿当前可达分支**提前 5 步渐进预载**后续立绘、底图、语音、音效与短片，并对在途请求去重；
  - 网络较慢资源尚未就绪时，自动冻结当前完整画面并展示无闪烁的加载进度指示，同时将全部带宽优先让给当前拍。

## 本地运行与构建

环境要求：`Node.js >= 22`、`Python 3`（用于编译期剧本校验与序列化）、`FFmpeg`（用于构建期视频片段无损裁切校验）。

```bash
# 安装依赖
npm install

# 启动本地开发预览
npm run dev:web

# 构建静态网页成品（输出至 dist/game/）
npm run build:web

# 类型检查、剧本规则校验与配平回归
npm run typecheck
npm run story:check
npm run story:playtest
npm run story:balance

# 启动本地剧本与设定编校工作台（http://127.0.0.1:4177）
npm run studio
```

## 设定与设计文档导航

- **世界观与设定总纲**：[worldview.md](./docs/design/worldview.md)（含[觉醒前后的能力边界](./docs/design/worldview.md#觉醒前后的能力边界)）
- **角色与阵营设定**：[主角与七位 AI 女主](./docs/design/characters/README.md) · [配角档案](./docs/design/supporting-cast/README.md) · [组织与阵营](./docs/design/organizations/README.md)
- **舞台空间与道具**：[五大舞台空间与方位图](./docs/design/locations/README.md) · [关键物品图鉴](./docs/design/items/README.md) · [30 天日历预算](./docs/design/month-calendar.md)
- **剧本与美术规范**：[剧本数据结构规范](./docs/design/script-schema.md) · [统一美术与镜头规范](./docs/prompts/art-direction.md) · [声线定稿表](./docs/design/voice-cast/voices.json)
- **工程与架构方案**：[Web 引擎架构选型](./docs/plans/01-engine-selection.md) · [双屏交互设计](./docs/plans/26-omni-desktop.md) · [开源精简与 Pages 部署方案](./docs/plans/56-github-release-and-pages-plan.md) · [开发规范 agents.md](./agents.md)
