# gemini_flyaway_v1 · 双星绫 · 耳朵又翘了

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c05_n138 亲手压住一边猫耳，ls022 取笑彼此藏不住时可用。n215_mirror 比框、ls021 拨对方头发时不用。仅同装实体，远端及 CG 不用。
- 画面 紫色原装，臊得笑了，一只手想压平自己翘起的猫耳，另一只手在空中欲言又止。留出完整轮廓。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/gemini/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/gemini/gemini_flyaway_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/gemini/gemini_flyaway_v1.png) 与 [WebP](../../../assets/characters/gemini/gemini_flyaway_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `gemini_base_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-GEM-19](../cast-editions.json)和原稿 `.raw_assets/characters/gemini_flyaway_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-gemini.jpg)第三行。右手越过头顶，轻轻压平一只猫耳，另一只又翘起来。左手停在领结旁，红着脸露了半颗虎牙。`n138` 对着玻璃压耳，`ls022` 也可用。玄关镜前比框动作另取 `smug_catch`。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (722, 675)，双格式轮廓差 0.086%。按倍率 0.612、眼位 y = 353 试排，关键部位距对白框上沿 y = 630 留 26 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第三行](../../../studio/cast/gesture-gemini.jpg)已独立复核，压住猫耳的动作和双星发夹位置清楚。
- 接入 1.2.5-month · `c05_n138`、`c05_n206_keep`、`c05_ls022`。
- 变更 2026-12-30 13:38 +0800 · 角色组 expressions 核对手上设备、动作对象和远端条件后调整。
