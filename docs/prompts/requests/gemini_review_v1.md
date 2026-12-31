# gemini_review_v1 · 双星绫 · 回看照片

- 状态 **已完成**
- 岗位 wandan_characters · 认领人 角色组 expressions · 认领时间 2026-12-30 13:24 +0800
- 来源 主对话 · 1.2.4-month 的 c05_n126、n127 围到一起查看相机，n181 至 n183 翻照片、关机前。n206_keep 为远端，不出立绘。仅同装实体，远端及 CG 不用。
- 画面 紫色原装，垂耳聚精会神低头翻看手中微单机背，略惊讶。无第二台设备。
- 复用 已查[人物表](../../../studio/cast/catalog.json)与[同场差分](../../../assets/characters/gemini/)，普通表情不能交代此动作。沿用本人 base_v1 脸和饰物，常服另核对 casual。参见[分场](../web-gestures.md)。
- 目标 高 · 透明人物层一张，assets/characters/gemini/gemini_review_v1.{png,webp}。1368 × 1824。
- 验收要求 高反差无光斑纯色底，isnet-anime 去背，实物核对眼位、手部、服装、轮廓和道具，试排字幕遮挡与双格式清边。
- 交付 角色组 expressions · 2026-12-30 · [透明 PNG](../../../assets/characters/gemini/gemini_review_v1.png) 与 [WebP](../../../assets/characters/gemini/gemini_review_v1.webp)，均为 1368 × 1824。内置 imagegen 参考 `gemini_base_v1` 作画，isnet-anime 去背并清边。[完整编辑词 CH-GEM-18](../cast-editions.json)和原稿 `.raw_assets/characters/gemini_review_v1.png` 已留存。
  - [造型基准、黑底 PNG、白底 WebP 和实景试排](../../../studio/cast/gesture-gemini.jpg)第二行。双耳垂向两侧，低头把微单举到胸前，指尖回拨照片，眼里一愣，嘴唇微张。看机背时蓝眼仍在发卡下方。`n206_keep` 的远程镜头不切此图。
  - [动作复测](../../../tools/web-staging/check-actions.mjs)通过。成图眼位 (704, 727)，双格式轮廓差 0.089%。按倍率 0.447、眼位 y = 202 试排，关键部位距对白框上沿 y = 630 留 199 像素。
- 复核 主对话（/root） · 2026-12-30 · 通过。[试排第二行](../../../studio/cast/gesture-gemini.jpg)已独立复核，双手持相机、低头回看和耳朵动作清楚。
- 接入 1.2.5-month · 共 5 拍，如 `c05_n126`、`c05_n181`、`c05_n183`。
- 变更 2026-12-30 13:38 +0800 · 角色组 expressions 核对手上设备、动作对象和远端条件后调整。
