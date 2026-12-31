# grok_earbud_v1 · 格洛克希娅 · 头号听众

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 14:40 +0800
- 来源 主对话 · 用户授权 · 1.2.4-month。c07_l27b_front_mic，耳机只分一只。无台上麦克风。
- 画面 基准短夹克造型。举起一枚小的入耳式耳机递向玩家，另一手按着自己左耳，头略侧，眯起一只眼冲对方笑。无兵器、乐器和手柄。
- 复用 已查[基准](../../../assets/characters/grok/grok_base_v1.png)和[镜次](../web-moments.md)。场合、物品和服装与相邻拍连续。暴露旧道具或错误服装的拍次不用。
- 目标 透明人物层 assets/characters/grok/grok_earbud_v1.{png,webp}。
- 验收要求 男女主不同时入图。五指、眼线、持物与服装对照本人，高反差纯色底，isnet-anime 去背清边。黑底、白底和字幕试排，双格式可读。
- 交付 角色组 expressions · 2026-12-30 · 透明 [PNG](../../../assets/characters/grok/grok_earbud_v1.png) 和 [WebP](../../../assets/characters/grok/grok_earbud_v1.webp)，均为 1368 × 1824。内置 imagegen 按 `grok_base_v1` 作画，以 isnet-anime 去背并清边。[完整编辑词、眼位和手势坐标](../moment-poses.json)按 `grok_earbud` 查找，原稿留在 `.raw_assets/characters/grok_earbud_v1.png`。
  - [参考图、黑底 PNG、白底 WebP 与实景试排](../../../studio/cast/moment-grok.jpg)第一行。左手指尖按着左耳，右手朝玩家递出一只黑底红圈的入耳式耳机。她眨眼笑开，两侧翼尖完整。
  - [双格式与遮挡检查](../../../tools/web-staging/check-moments.mjs)通过。成图眼位 (725, 743)，动作取样点 (779, 1279)。单人试排倍率 0.659、眼位 y = 250，取样点比对白框上沿 y = 630 高 27 像素，双格式轮廓差 0.090%。
- 复核 主对话（/root） · 2026-12-30 · 独立素材验收通过。左耳和递出的单只耳机能分清，双翼完整。黑白底、实景叠图和双轨复测通过。
- 接入 1.2.5-month · `c07_l27b_front_mic`。
- 变更 —
