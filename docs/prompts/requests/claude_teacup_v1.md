# claude_teacup_v1 · 克劳迪娅 · 捏着杯沿

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 14:40 +0800
- 来源 主对话 · 用户授权 · 1.2.4-month。c02_invite_project_2、c02_n217 至 n220_sip 和他喝茶。
- 画面 基准披肩眼镜，白色矮瓷茶杯几乎空了，两手捏着，杯沿举到快碰到嘴唇，越过杯口偷看玩家。眼神舍不得，脸颊略红，不遮眼嘴。
- 复用 已查[基准](../../../assets/characters/claude/claude_base_v1.png)和[镜次](../web-moments.md)。场合、物品和服装与相邻拍连续。暴露旧道具或错误服装的拍次不用。
- 目标 透明人物层 assets/characters/claude/claude_teacup_v1.{png,webp}。
- 验收要求 男女主不同时入图。五指、眼线、持物与服装对照本人，高反差纯色底，isnet-anime 去背清边。黑底、白底和字幕试排，双格式可读。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/claude/claude_teacup_v1.png) 和 [WebP](../../../assets/characters/claude/claude_teacup_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `claude_base_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `claude_teacup` 查找，原稿留在 `.raw_assets/characters/claude_teacup_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/moment-claude.jpg)第二行。双手捏着矮白瓷杯，杯口离嘴唇还隔着一点距离。她从镜片后面望向对方。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (645, 681)，动作取样点 (731, 1018)。单人试排倍率 0.885、眼位 y = 305，取样点比对白框上沿 y = 630 高 27 像素，双格式轮廓差 0.072%。
- 复核 主对话（/root） · 2026-12-30 · 独立素材验收通过。双手和杯沿清楚，眼镜、视线和唇部无遮挡。黑白底、实景叠图和双轨复测通过。
- 接入 1.2.5-month · 共 12 拍，如 `c01_n128_tea`、`c01_n139_again`、`c02_invite_project_2`。
- 变更 —
