# bg_starport_radio_dusk · 得州星港广播间

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 主对话（/root） · 认领时间 2026-12-29 20:30 +0800
- 来源 主对话 · 2026-12-29 · 1.1.22-month · 玩家过场 c03_n069…071、c04_n072…074、c05_n082…083、c06_n076…078、sc_c07_d16d_01、c08_n067…069，兼容既有 cg_grok_starport_radio。
- 画面 桌面与悬臂麦克风保持位置，陆星野只在上述当地过场入镜。听女儿讲往事仍用无人空景。
- 复用 [广播间底图](../../../studio/scenes/reserve/plates/bg_starport_radio_dusk.jpg)、[异地过场](../../design/locations/remote-cutaways/location.md)。按原构图转正，原来 CG 的叠字与来路不变。
- 目标 1 张 1920 × 1080，assets/backgrounds/bg_starport_radio_dusk.{jpg,webp}。
- 验收要求 与储备原件逐字节一致。玩家过场与实际接通视频区分，不作本地工作台。
- 交付 [JPG](../../../assets/backgrounds/bg_starport_radio_dusk.jpg) 与 [WebP](../../../assets/backgrounds/bg_starport_radio_dusk.webp)，均经 [出片工具](../../../tools/web/plates.mjs) 解码为 1920 × 1080 RGB。逐字节比对双格式与同名储备原图一致。已核对镜位、天空或桌面留白，底图无 UI。
- 复核 独立验收组（wandan_qa · /root/art_review） · 2026-12-29 · 通过。与储备图逐字节一致，两种格式的画幅、空景和可用区域均合格。
- 接入 第 1 章经 cg_grok_starport_radio 进入分支空镜。第 3 至 8 章由 [演出表](../../../scripts/performance/staging.json) 按场切换广播间。Chrome 159 核对 c01_n025a_port 一类的回忆插页和 c03_n069 远端实景，另以静态检查确认陆父的画面没有借给房间里的其他人。
- 变更 —
