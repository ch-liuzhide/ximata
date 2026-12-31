# vid_promo_signal · 同一个坐标

> 2026-12-27 13:27 +0800 / 用途调整 · 仅存作江城夜雨的楼外斜拍意象。此角度无法交代玩家从工位右窗看向江面的空间关系，不可用作 1704 室内镜头或严格对应的外景反打。本次推荐剪辑改用 [PV04 窗外是江城](vid_promo_river.md)。以下保留原有交付与验收记录。

- 状态 **已完成**
- 岗位 `wandan_scenes` · 认领人 场景组·潮汐（`/root/promo_scenes`） · 认领时间 2026-12-27 13:07 +0800
- 来源 主对话 · 2026-12-27 · 宣传片与周边储备 PV01。参照 [1.1.9-month 的觉醒设定](../../design/worldview.md#七个人只选了一个家)，不绑定剧本节点。
- 画面 江城雨夜，沿江弯道和万家灯火中，一扇暖窗里有深海蓝的微光。五道彩光趋近，第七道粉光晚半拍。光是观众视角的意象。无人、无文字，不把轨迹画进屏幕。
- 复用 已查 [1704 原画](../../../studio/scenes/1704/reference.jpg)与[江城天台远景](../../../studio/scenes/reserve/plates/bg_rooftop_starry.jpg)。缺窗外看向公寓的宣传视角。由 agy 绘制，保留可单独使用的完整起止画面。
- 目标 储备短片一条，Google Flow 双帧模式，16:9，8 秒，单份。创作区 `studio/scenes/reserve/motion/alternates/exterior/vid_promo_signal.mp4`。记录实测原生尺寸、帧率和点数。
- 验收要求 房间与江面的方向稳定，深海蓝在本地，粉光最后。核对首尾帧原图、分别绑定的凭据、成片首中尾及接缝。无自行合成的本地动画。
- 静帧 agy [首图](../../../.raw_assets/agy/promo_20261227/signal/signal_start.jpg)、[窗边星芒尾图](../../../.raw_assets/agy/promo_20261227/signal/signal_end.jpg)均为原生 1344 × 756，工作副本 [首帧](../../../studio/scenes/reserve/motion/alternates/exterior/frames/01_signal_start.png)和[尾帧](../../../studio/scenes/reserve/motion/alternates/exterior/frames/01_signal_end.png)均为 1920 × 1080。[本机静帧记录](../../../.raw_assets/agy/promo_20261227/signal/frames.md)保存会话、配方与摘要。六处建筑与江景的局部对齐检查均无整体位移。机箱蓝灯、五颗彩星和稍远处的粉星清晰可辨。
- 生成 2026-12-27 13:16 +0800，Google Flow `/animate` · Veo 3.1 - Lite · 16:9 · 8 秒 · x1 · [界面报价 5 点](../../../studio/scenes/reserve/motion/evidence/00_flow_rate.png)。主对话分别绑定 `01_signal_start.png` 为首帧、`01_signal_end.png` 为尾帧，核实两端文件及[双缩略图和运动提示](../../../studio/scenes/reserve/motion/alternates/exterior/evidence/01_signal_inputs.png)。Flow 下载源标识 `8a56711e`。
- 交付 [Flow 720p 原片](../../../studio/scenes/reserve/motion/alternates/exterior/originals/vid_promo_signal.mp4)与 [Flow 1080p 高清重塑版](../../../studio/scenes/reserve/motion/alternates/exterior/vid_promo_signal.mp4)原样归档。两版均为 H.264、yuv420p、24 fps、8 秒 MP4，AAC 48 kHz 双声道。实听为雨声，未听见对白。
- 自检 场景组·潮汐于 macOS 用 ffprobe 和 FFmpeg 解码两版各 192 帧。远桥、弯道和暖窗保持原位，蓝灯从机箱内亮起，粉星从左上方稍晚追到。另将 [第 58 帧](../../../studio/scenes/reserve/motion/alternates/exterior/stills/01_signal_f058.png)和[第 174 帧](../../../studio/scenes/reserve/motion/alternates/exterior/stills/01_signal_f174.png)的 PNG 分别与 1080p 影片对应帧比对，RGB 像素逐字节一致。
- 证据 [720p 首中尾](../../../.raw_assets/agy/promo_20261227/verification/01_signal_1280_48d7dffb.jpg)及[全帧检查](../../../.raw_assets/agy/promo_20261227/verification/01_signal_1280_48d7dffb.json) · [1080p 首中尾](../../../.raw_assets/agy/promo_20261227/verification/01_signal_1920_6ecc9b26.jpg)及[全帧检查](../../../.raw_assets/agy/promo_20261227/verification/01_signal_1920_6ecc9b26.json)。宽 384 像素下，两版首帧与首图的平均 RGB 绝对差分别为 2.877、3.532，末帧与尾图分别为 3.438、4.074。均未发现空白帧或完全重复帧。
- 复核 独立美术验收组·澄镜（`/root/promo_review`） · 2026-12-27 13:23 +0800 · **通过宣传储备验收**。两版均为 8 秒、192 帧，有雨声，无对白。江桥、弯道、窗框和本地蓝灯稳定，粉星从左上方晚入画。约 4–6 秒有额外的大星及交叠的光尾，部分掠过玻璃，限氛围剪辑，不宜精准计数。
- 剪辑 两版第 174–182 帧（从 0 计，约 7.25–7.58 秒）可见窗外六色星芒与窗内一盏蓝灯。第 191 帧的星芒较独立尾图明显变暗，建议第 174 帧切出，不作无缝循环。周边可取[独立尾图](../../../studio/scenes/reserve/motion/alternates/exterior/frames/01_signal_end.png)或[第 174 帧](../../../studio/scenes/reserve/motion/alternates/exterior/stills/01_signal_f174.png)。
- 接入 无。仅为宣传储备，不进入正式脚本或游戏包。
- 变更 2026-12-27 13:12 +0800 场景组·潮汐核对尾图会话 `50903618-2651-4775-95fc-c30fa2c11677`。agy 生成服务暂时无容量，HTTP 503，未产出独立尾图。未自动重发。可将汇聚设计在中段，光迹收尽后回到同一窗景，两端分别绑定原画。
- 变更 2026-12-27 13:13 +0800 主对话指定新构图，场景组·潮汐另做一次收束画面。沿用首图，窗外五颗小星芒聚向原有蓝灯，稍远处一颗粉星追上来，只画短尾迹。该图另供周边选用。若本次未能取得合格静帧，回到同图双端方案。
- 变更 2026-12-27 13:16 +0800 场景组·潮汐核实会话 `eef20a3a-67a2-4b2e-ae36-51d68474949a` 已交付新构图和实际图片。采用窗边星芒作为独立尾帧。
