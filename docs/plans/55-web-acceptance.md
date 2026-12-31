# 《完蛋！我被AI包围了！》网页版验收

**剧本 1.2.5-month**　预览号 `d8d5ae992734`　2026 年 12 月 31 日（北京时间）

[直接开始](../../dist/game/index.html) · [下载离线包](../../dist/wandan-web-1.2.5.zip) · [标题画面](../../dist/web-proof/01-title.jpg) · [首日实机](../../dist/web-proof/02-opening.jpg) · [分场试听](../../studio/scenes/audition/index.html) · [取景簿](../../studio/scenes/continuity/index.html)

解压后在浏览器打开 `game/index.html`，保留同目录的 `assets`。点「开始故事」进入第一天。自动进度、九个手动档和回忆手册保存在当前浏览器。要换电脑或换路径，先导出存档码。存档码只带这一局的选择和阅读位置，不含已读、设置或整本收藏。

## 可以从这里看起

| 想看什么 | 画面和操作 |
| --- | --- |
| 早上的两页书 | [床边的书友群](../../dist/web-proof/c01_p03.jpg)问昨晚牵上手没有。点进[最后两页](../../dist/web-proof/c01_p04.jpg)，发出去，等到[刷牙](../../dist/web-proof/c01_p04_hand.jpg)时再替书里的人写一句。 |
| 同一段下班路 | [地铁](../../dist/web-proof/c01_p_rail.jpg)到站，[便利店](../../dist/web-proof/c01_p10.jpg)挑晚饭，在[走廊](../../dist/web-proof/c01_p_hall.jpg)查看送达时间。如果选择点外卖，能看到[出门等餐](../../dist/web-proof/c01_n019b_wait_hall.jpg)、[取餐](../../dist/web-proof/c01_n019b_pickup.jpg)和[回到桌前](../../dist/web-proof/c01_n019b_bell.jpg)。 |
| 她们什么时候有了自己的想法 | [先试音](../../studio/scenes/audition/index.html#c01_p_mic)。发出晚饭问题后，[粉勾晚亮半拍](../../dist/web-proof/c01_n010.jpg)。七份晚饭答案里，查不到她们刚接出的那句「欢迎回家」。[打开这一处选择](../../studio/scenes/audition/index.html#c01_n013c)，可以试[不发草稿](../../studio/scenes/audition/index.html#c01_n013_draft)、[关掉桌麦](../../studio/scenes/audition/index.html#c01_n013_mute)或[朝镜头比三](../../studio/scenes/audition/index.html#c01_n013_fingers)。三条路都留在同一工位。镜头、桌麦和输入框的内容都来自剧本，游戏不采集玩家的声音或影像。 |
| 人物动作与空间 | [新男主立绘](../../studio/cast/player.jpg)定身形和轮廓。看[咖啡馆废片《都很会装》](../../dist/web-proof/c05_ls024.jpg)、[橱窗逆光](../../dist/web-proof/cg_gemini_side_by_side.jpg)和[新家合影](../../dist/web-proof/c11_b17_window.jpg)。[东湾相册](../../studio/scenes/audition/index.html#c02_n098_zoom)能逐张放大。[窦暖递画](../../dist/web-proof/c09_n986.jpg)时，字幕给她笔下的另一只手让开。 |
| 只听一句的情绪 | [沈浔的吸气](../../studio/scenes/audition/index.html#c01_n031b)、[窦暖的栗子](../../studio/scenes/audition/index.html#c09_n706)、[格洛克希娅在红灯前数拍](../../studio/scenes/audition/index.html#c07_d19b_cal_01)、[克劳迪娅的「欢迎回家」](../../studio/scenes/audition/index.html#c04_n464_poem)。切换人声、拟音和现场混音，点「连听至选项」听上下文。 |

[首夜双屏](../prompts/web-desk.md) · [空间定位图](../design/locations/spatial.md) · [住处变化](../../dist/web-proof/space-rental.jpg) · [配音调整](../prompts/web-voice.md) · [拟音和环境声](../prompts/web-foley.md) · [人物反应](../prompts/web-reactions.md) · [男主遮挡](../prompts/web-player.md)

## 验收范围

- **整局回放**　在 Chrome 用优化包从新档开始，交替走离线文件和本机 HTTP 地址。99 条路线累计读到 162,195 拍，完成 8,085 次选择，去重后覆盖 9,510 个阅读位置和 1,052 个可选按钮，抵达 25 个终点、20 个结局。每拍检查字幕、动作按钮和自动存档。此项用瞬显和低动效加速，不计入正常阅读时长。
- **首夜实速**　在 Chrome 直接打开游戏，默认文字速度、声音和动效，从新档走到刷牙、核对欢迎词、选择下一位追问对象三处选择。三次都选第 2 条书页批注，再分走草稿、静音、比三。50、49、49 拍的页面与台本逐句一致，每条路线的 14 条人声均自然结束。播完到换页的最短间隔分别为 395、385、385 毫秒。读取播放完毕标志与结束事件，避免媒体先被释放时漏记。此处只测开篇。
- **剧本**　11 章、684 场、9,491 个节点，另有 19 条挑战回复。按两种住所状态逐拍还原。共 973 拍随住所切换。取景簿检查 43 个位置、79 个视角、21 对画面。1704 临江窗共用一张城市远景，背江的外廊只见街区。搬家后窗外改为近树和邻楼。
- **构图**　9,510 拍分别试桌面和紧凑版的三档字号。617 种菜单各查两种布局。专项取 1,783 拍检查两种画幅中的 4,918 张脸和 2,022 个按钮。双屏、手机和放大检视另做 9,915 项检查。东湾九宫格检查单张放大、边缘翻页、横滑、缺件、返回与读档。
- **声音**　4,001 处人声调用对应 3,944 条合成音频，含现场应声和旧录音。男主与叙述本身保留文字。Chrome 解码总时长 25,307.63 秒，跨多条互斥路线。逐章[听审和补录](../../tools/web-voice/director/listen-pickups.md)覆盖情绪、重读、停顿、气口和轻重音。385 处按人声停字的场次分别走 Web Audio 和本地媒体播放。合成声音在很短的语气词、长句换气和上下句的连贯性上仍可能有偏差。
- **收藏与媒体**　84 张手册插画、18 首配乐、13 条环境声、137 个情境音效和 5 个界面音效。浏览器也分别解码了这 173 份非人声 MP3，两声道都有信号，单轨采样峰值均小于 1。游戏使用一段视频。正常播放、跳过、关闭动效和缺片都会回到同一个剧情节点。场景库的储备图和其余视频不计入游戏体积。
- **浏览器**　macOS 上的 Chrome 159、Playwright WebKit 27.2、Firefox 162.0.1 都检查了直接打开和本机 HTTP 子目录、静音与恢复、存读和导入、禁用存储、回看、晚饭分支与结局手册。WebKit 与 Firefox 分别从新档走完一条 1,764 拍、84 次选择的路线。触控使用 844 × 390、667 × 375、390 × 844 视口模拟。未在实体手机或小游戏客户端验收，未对外部署。
- **工作台**　[分场试听](../../studio/scenes/audition/index.html)支持 30 个选段和全篇搜索。连听在选择处停止，同一配乐不中断。Chrome、WebKit、Firefox 都核对了切轨、暂停、重听、翻页、缺图、非正常链接和 12 处插画字幕位置。视频在工作台显示静帧。工作台独立于游戏包。

## 网页文件和首屏

[制作方案](52-web-continuity.md#网页首屏与离线打开)保留一个可直接双击打开的入口。打包时把重复的地点、日期和人物表集中存放。每次构建会把完整剧本还原后逐字段对比。新旧两包分别跑同一组 99 局，逐局比对终点、结局、选择次数、阅读拍数、入册画数，结果相同。

| 入口脚本 | 调整前 | 本次交付 | 减少 |
| --- | ---: | ---: | ---: |
| 原始字节 | 4,287,716 | 3,236,719 | 24.5% |
| gzip 字节 | 1,012,188 | 931,973 | 7.9% |

长路线结束后，用 Chrome 独立会话计时。从打开页面到可以点「开始故事」，每种情况新旧交替各 7 次取中位数。通过本机 HTTP 子目录访问，关闭缓存，模拟 10 Mbps 下行和 75 毫秒延迟，用时从 1,540 毫秒降到 1,407 毫秒。封面只请求一次。直接打开本地文件从 76 毫秒增到 91 毫秒。以上是本机观测，不代表外网或手机性能。

共 4,578 个文件。4,117 份 MP3、457 张 WebP、一段 MP4、一个 SVG、一个 HTML 和一个 JS。其中 4,568 份剧情媒体与项目原文件逐字节一致。157 张场景、96 张插画的 WebP 和 JPG 都是 1920 × 1080。197 张人物的 WebP 与 PNG 分别成对，尺寸相符并保留透明通道。另 7 张 WebP 为桌面小人图集。标题和脚本在入口加载，剧情图片和声音按需读取。ZIP 只含 `game/`，不含原稿、工程、工作台、玩家报告或存档。

离线包为 487,137,796 字节，约 464.6 MiB。连续两次打包的 SHA-256 均为 `4e0e1c5987578268d8ed5c458989eb3fb712181fa9d19a34ef31680236c626c6`。校验时对照游戏的媒体清单、入口和图集，逐份读取压缩内容对比正式目录。另用缺文件、内容错误和混入旧脚本三个样本验证会报错。

## 九局独立模拟试玩

[九份原始报告及汇总](../playtests/2026-12-30-02/README.md)来自文字试玩，九局共 14,263 拍、676 次选择、8 个不同结局。八局读到第 30 天，一局在第 14 天提前结束。首读、规则回看、个人偏好和未覆盖的内容分开记。玩家意见只归档待定，未据此修改剧本、选项或数值。技术回放不计入模拟玩家评价。

[听雨的第 55 选](../../studio/scenes/audition/index.html#story/c03_n190)可以切换到骰子那一局。展开「当局记录」→「从这里试玩」，复制本拍存档码。先手动保存原进度，再到游戏「读取存档」→「导入存档码」。成功导入会更新自动进度。核验过本批汇总中的 114 个位置以及一条挑战回复，导入后页码、当前节点、此前选择与选项数量一致。

[早期技术回放](54-routes.md)的预览号为 `226d2be3ff43`。本页使用当前剧本重新执行的结果。用预览号区分同一剧本版本中的不同快照。

## 复验

仓库根目录使用项目现有的 Node.js、Python 3、FFmpeg 和浏览器测试依赖。前两条构建并核验游戏。工作台、整局覆盖和专项检查可单独重跑。

```sh
npm run package:web
npm run verify:web
npm run typecheck
npm run story:check
npm run story:balance
npm run story:playtest
node tools/web/paths.mjs
node tools/web/parity.mjs --coverage
node tools/web/layout.mjs
node tools/web/browser.mjs --proof
node tools/web/browser.mjs --only=opening
node tools/web/browser.mjs --only=coverage --jobs=3
node tools/web-voice/browser.mjs --all
node tools/web-staging/check-timing.mjs
npm run studio:listen
node tools/web-voice/check-audition.mjs
node tools/web-voice/check-audition.mjs --browser=webkit
node tools/web-voice/check-audition.mjs --browser=firefox
node tools/players.mjs verify docs/playtests/2026-12-30-02
node tools/web/parity.mjs docs/playtests/2026-12-30-02
```

使用 `--browser=webkit` 或 `--browser=firefox` 选择已安装的 Playwright 浏览器，`--only=long` 从新档跑一条长路线。默认用本机 Chrome。若浏览器另装在项目缓存，运行前设置 `PLAYWRIGHT_BROWSERS_PATH`。
