# novel_01_chibi_bowl · 沈浔的四格点击动作

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 /root/lunch · 认领时间 2026-12-28 13:10 UTC
- 来源 主对话，2026-12-28。《ai 美女包围我》拆章版第一章，短片 D03–D05。仅小说短片内的屏幕叠层。
- 画面 男主点鼠标，屏幕内的蓝发鲸尾小人连碗蹦起，着地时碗一歪，赶紧扶正。四张预绘程序图，主动权在鼠标点击。禁止离开屏幕、异变发光或主动答话。
- 复用 已查 deepseek_chibi_base_v1、deepseek_chibi_surprise_v1、deepseek_chibi_happy_v1 及 deepseek_chibi_parts_v1，现有小像皆空手。比照 deepseek_base_v1 手中青花碗和[人物造型](../02-characters-and-expressions.md)。
- 目标 .raw_assets/novel-video-01/bowl/ 内交付一组对齐的透明 PNG 四帧，可直接叠在深蓝桌面上，单帧 512×512 或更高。仅供视频合成，不入游戏包。
- 验收要求 四帧同一角色，头顶呆毛、鲸尾、裙摆、手、碗、鞋尖完整，边缘干净，着地时碗歪得可辨，扶稳后能接回静止帧。
- 交付 /root/lunch，2026-12-28。[0.png 至 3.png 的动作说明](../../../.raw_assets/novel-video-01/bowl/README.md)及[深蓝和浅灰试排](../../../.raw_assets/novel-video-01/bowl/proof.png)。以本人三张 chibi 和 base_v1 核对造型，按小说绘制青花鲸纹空碗。imagegen 透明四格补绘，鲸尾绕到碗底。FFmpeg 拆帧、对齐，ffprobe 验证四张均为 512 × 512 RGBA PNG。呆毛、双鳍、鲸尾、手、裙摆及鞋尖完整。0 捧好，1 笑着跳起，2 眼睛睁大、两脚分开、碗斜向画面右边，3 双手收紧扶正，可切回 0。
- 复核 /root/filmreview，2026-12-28，四幅原画通过。0 至 3 均为 512 × 512 RGBA。逐幅对照本人 deepseek_base_v1 和三张 chibi，蓝发呆毛、双鳍、鲸尾、围裙与青花鲸纹碗相符。深浅底试排和 128 像素小图均能看清跳起、碗右斜、双手扶正。0、2、3 三帧鞋底位置相差不超过一像素，3 可接回 0。
- 接入 本单验收范围仅含小说短片原画，视频合成由 vid_novel_01_dinner 另行核对。
- 变更 —
