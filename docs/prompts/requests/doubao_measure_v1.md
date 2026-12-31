# doubao_measure_v1 · 窦暖 · 给椅子量袜子

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 15:42 +0800
- 来源 主对话 · 用户授权 · 1.2.4-month。c01_n045_wrap 到椅边勾住红线、n045_size 量椅腿。n045_turn 打结后松手回到红格，立绘撤下。
- 画面 未围围巾的米白短袖。她半弯腰凑向画左下，抬眼看玩家。小指勾住一根红毛线的一端，两手把同一根线拉开约一掌宽，余线垂下。椅腿和线团在画外，没有软尺或袜子。
- 复用 已对照[基准](../../../assets/characters/doubao/doubao_base_v1.png)、[现有透明素材](../../../assets/characters/doubao/)及[首周编排](../web-week-one.md)。除单内注明外均为本人的基准装束。
- 目标 高 · 透明人物层 assets/characters/doubao/doubao_measure_v1.{png,webp}。
- 验收要求 一张只画本人。手部、握法、重心、衣着和眼线符合场次。纯色底，isnet-anime 去背清边。黑底、白底、字幕和实景试排，双格式检查。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/doubao/doubao_measure_v1.png) 和 [WebP](../../../assets/characters/doubao/doubao_measure_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `doubao_base_v1`、`doubao_emptyhand_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `doubao_measure` 查找，原稿留在 `.raw_assets/characters/doubao_measure_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/moment-week-doubao.jpg)第一行。她向画左俯身，抬起眼。左手手背朝外微张，小指单独勾住红毛线，右手捏住另一端，余线沿短袖外套垂下来。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (562, 721)，动作取样点 (505, 1359)。单人试排倍率 0.595、眼位 y = 224，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.034%。
- 复核 主对话（/root） · 2026-12-30 · 独立素材验收通过。红毛线只勾住摊开的左手小指，另一端从右手垂下。黑白底、实景试排和双格式检查通过。
- 接入 1.2.5-month · `c01_n045_wrap`、`c01_n045_size`、`c01_n213a`。
- 变更 2026-12-30 15:44 +0800 · 角色组 expressions 与主对话核对。量椅腿用 n045_wrap 已经勾在小指上的红毛线，两个结在 n045_turn 打好。
