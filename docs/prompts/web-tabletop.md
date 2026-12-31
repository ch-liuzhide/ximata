# 1704 的两顿饭

[丸子停帧单](requests/bg_1704_last_meatball_night.md) · [短片单](requests/vid_host_1704_last_meatball.md) · [搬家照片单](requests/bg_desk_moving_night.md) · [空间与视线](../design/locations/spatial.md) · [1704 取景台](../../studio/scenes/1704/index.html)

剧本 `1.2.4-month`。两顿饭相隔很久。首夜的锅在当下的推车上，搬家那晚还没有书桌。照片保留同一扇窗、同一排塔，男主和白璃说话时才回到现在的书桌。

## M01 · 第 1 天夜里，留在碗底的一颗丸子

`sc_c01_p11` 的 `c01_n017a` 只接 `c01_n016` 选煮面的一路。从 `c01_n017a_water` 的厨房切到窗边，空锅让人看出面已倒出来，筷子放下，热气还在往上冒。男主换勺的动作由旁白接下去。外卖 `c01_n017b` 和下楼 `c01_n017c` 各走原来的画面。

| 入镜 | 推近 | 停住 |
| --- | --- | --- |
| ![左后是空锅，右侧筷子已放下](../../studio/scenes/1704/examples/last_meatball_first.jpg) | ![银勺仍在右，热气从丸子上方升起](../../studio/scenes/1704/examples/last_meatball_middle.jpg) | ![蓝边碗、金色汤底和一颗丸子](../../assets/backgrounds/bg_1704_last_meatball_night.jpg) |

这两秒是玩家低头看的角度。主屏摄像头还看不见丸子。`c01_n017a_spoon` 回主屏，窦暖在窗口里只提到勺背。男主在 `c01_n017a1` 挪碗，她才认出牛肉丸。`c01_n017a2` 红格空了，`c01_n017a3` 才切[筷尖戳破丸子](../../assets/cg/cg_doubao_splash.jpg)。空锅、白瓷蓝边、木筷、银勺和左侧暖光贯穿这组镜头。短片与停帧都没有手、人、眼镜、字条、倒计时或溅出的汤。

### 视频交接单

按[视频交接规范](04-cg-and-motion-videos.md#视频交接单)使用本地可控三维渲染。动的是相机、焦点、热气和房内原有环境动效。三维道具固定，屏幕、人物、字幕、选项与音轨不烘进片子。没有调用生成视频模型，没有远端任务或首尾图上传。

| 交接项 | 文件和核对方法 |
| --- | --- |
| 成片 | [vid_host_1704_last_meatball.mp4](../../assets/videos/vid_host_1704_last_meatball.mp4) · 2.000 秒 · 48 帧 · 24 fps · 1920 × 1080 · H.264 High · yuv420p · BT.709 · 单视频流，静音 |
| 首帧 `first_frame` | [第 0 帧 JPG](../../studio/scenes/1704/examples/last_meatball_first.jpg) 与左后空锅一起入镜。起始相机 `[0.900, 1.239, 1.560]`，看向 `[1.109, 0.745, 0.957]`，垂直视场 30°，景深参数 4.6 |
| 中段 | [第 24 帧 JPG](../../studio/scenes/1704/examples/last_meatball_middle.jpg)。镜头向前降低，锅沿逐渐出左边界，碗内始终只有一颗丸子，银勺留在右边 |
| 尾帧 `last_frame` | [JPG](../../assets/backgrounds/bg_1704_last_meatball_night.jpg) 与 [WebP](../../assets/backgrounds/bg_1704_last_meatball_night.webp) 共用第 47 帧的原始曝光。相机 `[0.914, 1.162, 1.420]`，看向 `[1.136, 0.756, 1.015]`，视场 24.2°，景深参数 8。终点速度为零 |
| 交还 | 正常播放、跳过、关闭动效或视频加载失败都应停在 `c01_n017a` 这张尾图，让玩家读完旁白。下一次推进才到 `c01_n017a_spoon`。分支判定和结算均留给游戏层 |

[机位文件](../../studio/scenes/1704/examples/last_meatball.json) 继承 `supper`，单独选 `lastMeatball` 布景。[推车](../../tools/room1704/view/supper.js) 台面中心为 `[1.075, 0.706, 0.871]`，宽 0.550 米、深 0.495 米。以台面为原点，空锅在 `[-0.134, 0, 0.007]`，碗在 `[0.083, 0, 0.111]`，勺窝在 `[0.223, 0, 0.110]`。沿用原锅耳与炉座，换成可见锅底的敞口内胆。[餐具与食物](../../tools/room1704/view/tabletop.js) 的釉面、汤边、油星和丸子高光随视角变化。颗粒与凹凸固定在丸子表面，三缕水汽各自向上散开。

## Q13 · 第 27 天夜里，翻到搬入第一晚

[旧照片 JPG](../../assets/backgrounds/bg_desk_moving_night.jpg) · [旧照片 WebP](../../assets/backgrounds/bg_desk_moving_night.webp) · [现在的书桌](../../assets/backgrounds/bg_desk_midnight.jpg)

| 分场 | 何时翻照片 | 切出和反例 |
| --- | --- | --- |
| `sc_c03_n485` | `c03_n488` 选纸箱照才到 `c03_n489`。男主指照片右边，给白璃看一碗刚盛的饭 | `c03_n490` 回现在的书桌。选隔着零点的消息去 `c03_n491`，不出旧照片 |
| `sc_c03_n686` | `c03_n688` 翻回最早一页，还是同一张照片。两个选项放在上方，给蒸汽让位 | `c03_n689` 回现在的白璃。`c03_n691` 的拖鞋特写另交接 |

白璃在第 27 天听男主讲搬家往事。那张照片里，暗着的单屏架在纸箱上，没有她、双屏或电台界面。`A04` 复用 `desk` 相机 `[-0.136, 1.181, 1.833]` 看向 `[-0.020, 0.900, 0.237]`，垂直视场 39.3°。保留窗框、窗外两塔和沿江高架的位置。右侧两只封好的纸箱托住蓝布，箱组中心的地面坐标为 `[0.573, 0, 0.404]`。碗底离地 0.795 米，饭面铺 632 粒米，热气停在曝光的一刻。实物见[搬家纸箱](../../studio/scenes/1704/parts/packing.glb)与[夜宵推车](../../studio/scenes/1704/parts/lastMeatball.glb)。散件供换角度和测遮挡，水汽及视角相关的反光在取景台计算。

## 复现与自检

在离线取景台的布景下拉框选「夜宵 · 最后一颗丸子」，点「预览」看两秒运镜。改选「A04　纸箱与空屋」检查同一扇窗。取景台也支持 `?scene=lastMeatball` 和 `?scene=A04`。正式图与片用项目原有 Three.js、Chrome、Sharp 和 FFmpeg 从仓库根目录定向输出。

```sh
npm --prefix tools/room1704 run parts -- packing lastMeatball
npm --prefix tools/room1704 run plates -- --sheet A04
npm --prefix tools/room1704 run stills -- bg_desk_moving_night
npm --prefix tools/room1704 run insert -- bg_1704_last_meatball_night
npm --prefix tools/room1704 run check
```

第一条同时构建离线取景台。第二条只重拍 A04，用 `tools/room1704/build/plates` 内其余 50 张缓存更新[联系表](../../studio/scenes/1704/plates.jpg)。新工作区若没有这批缓存，先用 `npm --prefix tools/room1704 run plates` 建立分场预览。`insert` 在 2880 × 1620 逐帧渲染，室内时钟从 0.75 到 2.75 秒。首尾精确取样，中间每帧三次短曝光。编码前同步存下首帧、中帧和尾图双格式。无需重拍原有 22 秒开场和 12 秒雨夜循环。

2026-12-30 的制作自检，位置以 1920 × 1080 左上角为原点。

- **静帧**　两组 JPG 和 WebP 均为 1920 × 1080、RGB。逐格式核对文件，搬家照片分别与 A04 两份分场输出的 SHA-256 一致。对照更新前的目录，1704 其余 32 个背景文件、两段视频和 140 个散件文件的校验值均未变，包括原满锅[夜宵图](../../assets/backgrounds/bg_1704_supper_night.jpg)。
- **遮挡**　48 帧逐帧投影，碗底最低到 `y=687`，丸子最低到 `y=624`。尾帧碗在 `x=650–1297、y=216–684`，勺柄止于 `y=662`。下方 35% 自 `y=702` 开始。照片右侧的米饭在 `x=1470–1664、y=560–637`，整碗止于 `y=675`。
- **接缝**　看过 48 帧连续画面和解码首、中、尾，空锅与筷子没有跳位，热气随推近散开。解码帧与三张对应 JPG 的逐通道平均绝对误差依次为 1.451、1.306、1.399，尾帧与 WebP 为 1.474，量程 0–255。两种尾图都沿用同次曝光。
- **试排**　Chrome 159 下用 `node tools/web-staging/check-camera.mjs --proof` 加上表中节点编号检查标准与紧凑布局。停帧时旁白不压碗和丸子，搬家照两次出现时蒸汽和饭顶都露出。按钮、动效开关、跳过和加载失败的整段交互由工程组另验，接入结果记在三张原单。
