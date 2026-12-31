# qwen_tap_v1 · 苏千问 · 扇骨又靠过来

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c08_n130 至 n131，扇骨已收给对方按住前。n123 仍摇扇时暂不用。仅同装实体，远端及 CG 不用。
- 画面 原装，一手轻握收拢的蓝白折扇，犹豫着把扇骨一端略向画面左边靠，另一只手悬在扇骨上，垂眸紧张。手和扇骨抬到胸口附近。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/qwen/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/qwen/qwen_tap_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/qwen/qwen_tap_v1.png) 与 [WebP](../../../assets/characters/qwen/qwen_tap_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `qwen_base_v1`、`qwen_manager_ready_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-QWN-16](../cast-editions.json)和原稿 `.raw_assets/characters/qwen_tap_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-qwen.jpg)第一行。左手轻握合扇的转轴，扇头向画面左方，右手悬在上方。她皱起眉低头看扇骨，紫穗仍朝一侧摆。`n130` 扇子才合拢，扇骨已经递近，停在被按住前。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (722, 700)，双格式轮廓差 0.039%。按倍率 0.508、眼位 y = 202 试排，关键部位距对白框上沿 y = 630 留 172 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第一行](../../../studio/cast/gesture-qwen.jpg)已独立复核，递来合扇的方向和悬在扇骨上方的手清楚。
- 接入 1.2.5-month · `c01_n045_tap`、`c08_n130`、`c08_n131`。
- 变更 2026-12-30 13:44 +0800 · 角色组 expressions 按实物在手与情境核对时点，主对话同意后调整。
