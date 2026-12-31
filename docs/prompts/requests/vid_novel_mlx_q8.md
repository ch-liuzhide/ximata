# vid_novel_mlx_q8 · 《ai 美女包围我》LTX-2.5 Q8 对照

- 状态 **已完成**（首轮与补试均为技术对照）
- 岗位 wandan_scenes · 认领人 主对话（本地试拍与对照） · 认领时间 2026-12-29 06:18 UTC · N01 第二章两条本地模型短片
- 来源 2026-12-29 用户指定用 LTX-2.5 Q8 跑「男主拍桌」「沈浔挪位」，与[当前高清版](vid_novel_mlx_motion.md)比较。单独试验，不修改正片或游戏。
- 画面 C04 男主听到第七响后，右掌拍在鼠标旁的木桌上，笑容收住。B08 屏幕内的沈浔双手抱空碗，向右挪位，尾巴展开后坐稳。只验本地生成的镜头，无声。
- 首尾 C04 用[男主 H02、H03](novel_02_host.md)生成的 [start.png](../../../.raw_assets/novel-video-02/shots/C04/start.png) 与 [end.png](../../../.raw_assets/novel-video-02/shots/C04/end.png)，41 帧、种子 664。B08 用[沈浔 P01、P03](novel_02_pair.md)生成的 [start.png](../../../.raw_assets/novel-video-02/shots/B08/start.png) 与 [end.png](../../../.raw_assets/novel-video-02/shots/B08/end.png)，97 帧、种子 378。实际输入按第 0 帧与最后一帧分别绑定。
- 验收 [对照方案](../../plans/42-novel-mlx-motion.md) · 1920 × 1088 生成，成片 1920 × 1080、24 fps、H.264 yuv420p。核对两端、最高速动作、接缝、手指、眼镜、碗与单尾，保留动作瑕疵作为对照依据。未制作不得作为实测。
- 准备 已核对两组实图及旧片，[实参预检](../../../.raw_assets/novel-mlx-motion/q8/preflight.json)通过。2026-12-29 06:27 UTC 经用户授权，Hugging Face 已授予本仓库访问权限，嵌入配置和蒸馏权重可读。已下载 [Q8 蒸馏与默认解码所需文件](../../../.raw_assets/novel-mlx-motion/q8/pack.json) 共 18 个，43,124,677,258 字节。06:27:48 至 07:18:38 UTC，含一次断点续传，共 50 分 50 秒。07:18:53 [全部权重摘要核对通过](../../../.raw_assets/novel-mlx-motion/q8/weights-conv.json)。
- 试拍 07:19:10 已提交 [C04 首尾两帧与命令](../../../.raw_assets/novel-mlx-motion/q8/C04-conv/submit.json)，[首轮拍桌](../../../.raw_assets/novel-mlx-motion/q8/C04-conv/review.mp4)含 41 帧原速和 82 帧半速，[逐帧检查](../../../.raw_assets/novel-mlx-motion/q8/checks/C04-conv-verified.json)通过。07:24:10 已提交 [B08 首尾两帧与命令](../../../.raw_assets/novel-mlx-motion/q8/B08-conv/submit.json)。
- 补拍 C04 首轮有鼠标弹起、亮光及镜框错位。沿用同一对实图，分开验证 Q8 开启两个生成关键帧的情况，保留首轮直接对照。
- 交付 [逐帧页](../../../novel/video/LTX-2.5-Q8对照/index.html) · [原速及半速](../../../novel/video/LTX-2.5-Q8对照/拍桌与挪位-高清对照.mp4) · [Q8 两镜直出裁切](../../../novel/video/LTX-2.5-Q8对照/拍桌与挪位-LTX-2.5-Q8.mp4) · [输出摘要](../../../.raw_assets/novel-mlx-motion/q8/output.json)。
- 核验 [拍桌](../../../.raw_assets/novel-mlx-motion/q8/C04-conv/done.json) 299.69 秒，[挪位](../../../.raw_assets/novel-mlx-motion/q8/B08-conv/done.json) 874.54 秒。首尾图、种子、帧数、提示词与两个旧高清拍次逐项相同。主对照 414 帧，纯 Q8 连播 138 帧。均为 1080p、24 fps、H.264 yuv420p，无音轨。上排全景、下排局部、原速和半速重复、时间戳与裁切样本逐帧检查完毕。见 [C04](../../../.raw_assets/novel-mlx-motion/q8/checks/C04-conv-verified.json)、[B08](../../../.raw_assets/novel-mlx-motion/q8/checks/B08-conv-verified.json)及[五种窗口尺寸回归](../../../.raw_assets/novel-mlx-motion/q8/checks/live-page.json)。
- 画面 C04 首轮 F19 提前触桌，F19–20 出现闪光，鼠标翘起后回落，F25 镜框与眼睛变形。B08 首轮移动时双手仍分列碗的两侧，F44 屈膝落座清楚，F12–16 尾巴解开时短暂模糊。全部原样保留。
- 首轮复核 wandan_qa / review25 · 2026-12-29 07:43 UTC · 技术对照通过。检查两对来源、四次模型提交、八条交付视频、接缝与页面停帧证据，四个单镜逐帧等于裁切源片，原速及半速、Q8 连播均与对应片段一致。确认 C04 F18 至 F19 手势跳变、F21–22 鼠标翘起、F25–26 镜框错位，另见 B08 F11–17 侧发与碗口重叠、约 F17 眼形短暂不稳。未将技术样片验收为成片。未测真机、音画和游戏接入。
- 补试核验 [C04-keys2 实参](../../../.raw_assets/novel-mlx-motion/q8/C04-keys2/submit.json) · [结果](../../../.raw_assets/novel-mlx-motion/q8/C04-keys2/done.json) · [裁切直出](../../../novel/video/LTX-2.5-Q8对照/拍桌-两个生成关键帧-Q8.mp4) · [与原高清对照](../../../novel/video/LTX-2.5-Q8对照/拍桌-两个生成关键帧-对照.mp4) · [逐帧检查](../../../.raw_assets/novel-mlx-motion/q8/checks/C04-keys2-verified.json)。两端、种子和提示不变。只增加两个模型内的生成关键帧，352.06 秒，F21 首次触桌，不见闪光，F20–21 仍有手势跳变，随后鼠标跳起。
- 补试复核 wandan_qa / review25 · 2026-12-29 07:47 UTC · 技术对照通过。核实除输出路径与两个生成关键帧外命令一致。41 帧直出逐帧等于源片裁切，123 帧对照在 F40→41 回到起点。F20→21 手势突变，F21–26 鼠标晃动、F27 恢复，F24–26 眼睑与镜框上沿局部重叠。补试有停顿感。主对话已实播[首轮](../../../.raw_assets/novel-mlx-motion/q8/checks/playback.json)及[补试](../../../.raw_assets/novel-mlx-motion/q8/checks/playback-extra.json)，并复测页面五种窗口尺寸和补试链接。
- 接入 无。保留首尾静帧和既有高清版。未变更章节成片、游戏演出、音轨及剧本。
