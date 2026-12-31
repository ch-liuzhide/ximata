# vid_promo_pantry · 给你盛了一碗

- 状态 **已完成**
- 岗位 `wandan_scenes` · 认领人 场景组·潮汐（`/root/promo_scenes`） · 认领时间 2026-12-27 13:07 +0800
- 来源 主对话 · 2026-12-27 · 宣传片与周边储备 PV02。参照 [1.1.9-month 沈浔档案](../../design/characters/deepseek/profile.md#她会给自己盛半碗)，不绑定剧本节点。
- 画面 深海茶水间，沈浔双手捧一只青花碗，抬眼邀请玩家一起吃饭。半透明鳍、呆毛和围裙清晰，热气不遮眼。水纹映在圆窗和墙上，画面不叠文字。
- 复用 已查 [本人造型](../../../assets/characters/deepseek/deepseek_base_v1.png)、[茶水间](../../../studio/scenes/reserve/plates/bg_sandbox_deepseek_pantry.jpg)与既有 CG。由 agy 以本人 `base_v1` 为造型基准画人物场景。首尾同构的轻动作可用同一原画分绑两端。
- 目标 储备短片一条，Google Flow 双帧模式，16:9，8 秒，单份。创作区 `studio/scenes/reserve/motion/vid_promo_pantry.mp4`。保留干净定帧和原生规格记录。
- 验收要求 角色、双手、碗和热气前后一致，手与瓷碗接触可信。核对双端原图与输入、首中尾、接缝及点数。无自行合成的本地动画。
- 静帧 agy [原画](../../../.raw_assets/agy/promo_20261227/pantry/pantry.jpg)原生 1344 × 756，等比放大为 [1920 × 1080 工作副本](../../../studio/scenes/reserve/motion/frames/02_pantry_start.png)。[本机静帧记录](../../../.raw_assets/agy/promo_20261227/pantry/frames.md)保留配方、来源与摘要。周边截取、关闭动效时可直接用无字工作副本。
- 生成 2026-12-27 13:13 +0800，Google Flow `/animate` · Veo 3.1 - Lite · 16:9 · 8 秒 · x1 · [界面报价 5 点](../../../studio/scenes/reserve/motion/evidence/00_flow_rate.png)。首尾两个输入均为 `02_pantry_start.png`，主对话核对两端文件名及[双缩略图和运动提示](../../../studio/scenes/reserve/motion/evidence/02_pantry_inputs.png)。Flow 下载源标识 `5935b416`。
- 交付 [Flow 720p 原片](../../../studio/scenes/reserve/motion/originals/vid_promo_pantry.mp4)和 [Flow 1080p 高清重塑版](../../../studio/scenes/reserve/motion/vid_promo_pantry.mp4)原样归档。两版均为 H.264、yuv420p、24 fps、8 秒 MP4。实听 AAC 48 kHz 双声道含连续气泡声及柔和琴音，无对白。有独立配乐时宜将原声静音。
- 自检 场景组·潮汐于 macOS 用 ffprobe 和 FFmpeg 解码两版各 192 帧。沈浔低头眨眼，再抬眼递碗，最后回到原位。双鳍、双手、鲸纹碗及横搭的两根筷子保持稳定。蒸汽向左上方消散，首尾未见明显跳位。两版在第 36–75 帧（从 0 计，约 1.50–3.17 秒）发卷顶部短暂出框。取完整发卷可用工作副本或第 104 帧。
- 证据 [720p 首中尾](../../../.raw_assets/agy/promo_20261227/verification/02_pantry_1280_2d3fe4c2.jpg)及[全帧检查](../../../.raw_assets/agy/promo_20261227/verification/02_pantry_1280_2d3fe4c2.json) · [1080p 首中尾](../../../.raw_assets/agy/promo_20261227/verification/02_pantry_1920_c1fdf9e4.jpg)及[全帧检查](../../../.raw_assets/agy/promo_20261227/verification/02_pantry_1920_c1fdf9e4.json)。缩至宽 384 像素计算，首尾平均 RGB 绝对差为 2.149 和 3.140，均低于各版相邻帧差的第 99 百分位。
- 复核 独立美术验收组·澄镜（`/root/promo_review`） · 2026-12-27 13:20 +0800 · **通过宣传储备验收**。两版均完整解码 192 帧。双鳍、手、鲸纹和两根筷子稳定，画面接缝可用。1.5–3.2 秒发卷顶部短暂出框，周边候选取[干净原画](../../../studio/scenes/reserve/motion/frames/02_pantry_start.png)或从 0 计第 104 帧（4.33 秒）。原声含气泡和柔和琴音，无对白，未保证音频无缝循环。
- 接入 无。仅为宣传储备，不进入正式脚本或游戏包。
- 变更 —
