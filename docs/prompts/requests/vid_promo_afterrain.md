# vid_promo_afterrain · 雨歇，江还亮着

- 状态 **已完成** · 宣传储备，连续室内江景主选
- 岗位 `wandan_scenes` · 认领人 场景组·潮汐（`/root/promo_scenes`） · 认领时间 2026-12-27 13:38 +0800
- 来源 主对话 · 2026-12-27 · PV05，用户强调玩家从房内看见江面，并同意追加生成。不绑定剧本。PV04 中段出现少量水纹越过玻璃叠到桌面，需保留更干净的连续镜头。
- 画面 与 [PV04](vid_promo_river.md) 同一工位。开场右窗外仍有雨线，夜雨渐歇，屋内木桌干燥。车灯沿近岸高架弯过江面，远岸灯光映在水上。主屏七点固定，一道青光沿轨迹划过。
- 复用 已查 [1704 室内图](../../../studio/scenes/1704/reference.jpg)以及同机位 [agy 原画](../../../studio/scenes/reserve/motion/artwork/04_river_end.jpg)。直接复用 [04_river_end.png](../../../studio/scenes/reserve/motion/frames/04_river_end.png) 分别绑定起止两端，不追加生图。
- 目标 选片候选一条，Google Flow 双帧 16:9、8 秒，单份。交付 `studio/scenes/reserve/motion/vid_promo_afterrain.mp4`、原生版和输入记录。不在本地制作动画。
- 验收要求 重点逐帧核对右窗、近岸高架、江面与对岸、主屏七点和杯子四周桌面。不得在室内出现下雨效果。按实物与 PV04 比较，注明两版用途与接缝。
- 静帧核查 [归档原画](../../../studio/scenes/reserve/motion/artwork/04_river_end.jpg)与 [agy 原件](../../../.raw_assets/agy/promo_20261227/river/river_end.jpg)逐字节一致。项目 `inspect` 核对双端共用的 PNG 为 1920 × 1080、RGB24。杯旁桌面只有木纹和纵向光影，窗台上掌机与烙铁之间有小螺丝。江水、弯道和远岸都在右窗外。
- 对照位置 在 1920 × 1080 画面，以左上角为原点，检查从 (1104,500) 起宽 808、高 236 像素的区域。[PV04 高清片](../../../studio/scenes/reserve/motion/vid_promo_river.mp4)第 108 帧（从 0 计，第 4.50 秒）在蓝花杯右侧、鼠标上方和掌机旁出现亮圈，第 174 帧（第 7.25 秒）鼠标上方仍有一处。PV05 重点复查这三处，区分固定反光与扩散的水圈。
- 生成 2026-12-27 13:38 +0800，系统 Chrome 中的 Google Flow `/animate` · Veo 3.1 - Lite · 16:9 · 8 秒 · x1。[界面报价 5 点](../../../studio/scenes/reserve/motion/evidence/05_afterrain_rate.png)，主对话核实账户余额实扣 5 点。起始、结束均分别绑定 `04_river_end.png`，已查[两端缩略图与运动提示](../../../studio/scenes/reserve/motion/evidence/05_afterrain_inputs.png)。下载标识 `6803779c`。
- 交付 [Flow 720p 原片](../../../studio/scenes/reserve/motion/originals/vid_promo_afterrain.mp4)与 [Flow 1080p 高清重塑版](../../../studio/scenes/reserve/motion/vid_promo_afterrain.mp4)原样归档。场景组·潮汐用 ffprobe 解码两版各 192 帧，均为 8 秒、24 fps、H.264、yuv420p、MP4，AAC 48 kHz 双声道。实听均有环境底声，约第 1 秒响起短促电子提示音，无对白。
- 自检 核对 [720p 抽帧](../../../.raw_assets/agy/promo_20261227/verification/05_afterrain_1280_03cd9af1.jpg)与[全帧记录](../../../.raw_assets/agy/promo_20261227/verification/05_afterrain_1280_03cd9af1.json)、[1080p 抽帧](../../../.raw_assets/agy/promo_20261227/verification/05_afterrain_1920_fb6d3531.jpg)与[全帧记录](../../../.raw_assets/agy/promo_20261227/verification/05_afterrain_1920_fb6d3531.json)，文件 SHA-256 与各自记录一致。未发现空白或完全重复帧。缩至宽 384 像素时两版首尾帧 RGB 平均绝对差分别为 1.974、4.172，不标作无缝循环。
- 机位 [十处位置核查](../../../.raw_assets/agy/promo_20261227/verification/05_afterrain_landmarks.json)将两版逐帧缩至 640 × 360 与各自首帧对照。原生版各区均未测出整像素位移，高清版局部横移最多 1 像素。右窗、江面、沿岸弯道与远岸清晰。七个固定光点始终可辨，另有一束青光沿主屏轨迹移动。
- 桌面 [三处逐帧对照](../../../.raw_assets/agy/promo_20261227/verification/tabletop.json)统一到 1280 × 720，统计比首帧对应位置 5 × 5 邻域最大亮度高出 34 以上的像素。按鼠标、杯旁、掌机的顺序，PV04 高清片单帧峰值为 91、147、204，PV05 高清片降到 2、11、7，原片为 0、9、6。逐一放大 PV05 高清片杯旁达到 10 个亮像素的第 105、111、113、118 帧，另查对照帧 108、174，均见木纹与纵向反光，未见 PV04 的扩散水圈。
- 复核 独立美术验收组·澄镜（`/root/promo_review`） · 2026-12-27 13:43 +0800 · **通过宣传储备验收，推荐为连续室内江景主选**。工位、右窗、高架、江面与远岸位置正确。逐帧检查未见 PV04 的室内水圈。主屏原有七点和独立青光可辨。高清版按原分辨率比对九处特征，相对首帧最多横移 2 像素、纵移 1 像素，第 77、93 帧前后有轻微抖动，720p 原片更稳。约第 1 秒有电子提示音，无对白。
- 选片 帧号从 0 起算，优先剪取第 0–58 帧或第 164–186 帧。末帧青光与首帧位置略有偏差，不保证无缝衔接。[第 88 帧](../../../studio/scenes/reserve/motion/stills/05_afterrain_f088.png)可见青光划过七点上方，收尾首选[第 184 帧](../../../studio/scenes/reserve/motion/stills/05_afterrain_f184.png)。澄镜复核两个 PNG 的 RGB 均与高清片对应帧一致。静帧替代使用起止共用原画，密集雨声和雨滴片段可另选 PV04。
- 接入 无。仅用于宣传储备。
- 变更 2026-12-27 13:38 +0800，沿用已查验的 PV04 七点图，独立制作雨歇镜头。保留 PV04 原交付及其验收记录。
