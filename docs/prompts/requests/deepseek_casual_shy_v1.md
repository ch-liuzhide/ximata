# deepseek_casual_shy_v1 · 沈浔 · 地图背面

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c06_d19_think、d19_answer、d19_bye 收起纸前。看见她抬脸或合起地图便换。仅同装实体，远端及 CG 不用。
- 画面 外出背带裤便装，低头抿着下唇，手指捏住已折了一角的地图看那条没走过的路线。尾巴也落下。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/deepseek/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/deepseek/deepseek_casual_shy_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/deepseek/deepseek_casual_shy_v1.png) 与 [WebP](../../../assets/characters/deepseek/deepseek_casual_shy_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `deepseek_base_v1`、`deepseek_casual_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-DS-20](../cast-editions.json)和原稿 `.raw_assets/characters/deepseek_casual_shy_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-deepseek.jpg)第三行。唇线抿平，低眼看着地图，手指捏紧半折纸页，右侧露出蓝线，尾鳍向下垂。保持纸张在手，见折角和空白。`d19_bye` 对折收起后退。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (621, 696)，双格式轮廓差 0.079%。按倍率 0.620、眼位 y = 353 试排，关键部位距对白框上沿 y = 630 留 26 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第三行](../../../studio/cast/gesture-deepseek.jpg)已独立复核，同一折角、低头抿唇和半收的地图对得上。
- 接入 1.2.5-month · 共 6 拍，如 `c06_d19_more`、`c06_d19_finish`、`c06_d19_bye`。
- 变更 2026-12-30 13:32 +0800 · 角色组 expressions 复核剧本中的持物和站位，挪回实际动作发生时。
