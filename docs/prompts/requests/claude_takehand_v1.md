# claude_takehand_v1 · 克劳迪娅 · 空着的那只手

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 14:40 +0800
- 来源 主对话 · 用户授权 · 1.2.4-month。c01_n094_count 数到二之前冲过来、c04_n551_other 得到答复后递右手。c04_n560_warm 的下一拍是左手放进掌心，右手仍在够键盘，不用此图。
- 画面 眼镜清晰，铜橙发和白披肩，身体往前赶了半步，右手从披肩里伸向玩家，掌心斜向上等待握住，左手下意识按住披肩。眼睛里透一点担忧，不递笔。
- 复用 已查[基准](../../../assets/characters/claude/claude_base_v1.png)和[镜次](../web-moments.md)。场合、物品和服装与相邻拍连续。暴露旧道具或错误服装的拍次不用。
- 目标 透明人物层 assets/characters/claude/claude_takehand_v1.{png,webp}。
- 验收要求 男女主不同时入图。五指、眼线、持物与服装对照本人，高反差纯色底，isnet-anime 去背清边。黑底、白底和字幕试排，双格式可读。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/claude/claude_takehand_v1.png) 和 [WebP](../../../assets/characters/claude/claude_takehand_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `claude_base_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `claude_takehand` 查找，原稿留在 `.raw_assets/characters/claude_takehand_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/moment-claude.jpg)第一行。她越过披肩向前探，右掌斜向上等人握，左手拢住胸前的披肩。重画后发丝和右手指尖都完整。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (684, 713)，动作取样点 (582, 1255)。单人试排倍率 0.691、眼位 y = 229，取样点比对白框上沿 y = 630 高 26 像素，双格式轮廓差 0.042%。
- 复核 主对话（/root） · 2026-12-30 · 独立素材验收通过。重画后保住两侧发梢，右手伸出，左手按住披肩。黑白底、实景叠图和双轨复测通过。
- 接入 1.2.5-month · `c01_n094_count`、`c04_n551_other`。
- 变更 2026-12-30 14:43 +0800 · 角色组 expressions 与主对话复核。按右手动作排除 c04_n560_warm。
