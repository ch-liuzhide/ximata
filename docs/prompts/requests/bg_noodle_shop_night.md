# bg_noodle_shop_night · 首夜 · 雨檐下的小馆

- 状态 **已完成**
- 岗位 `wandan_scenes` · 认领人 场景组·江岸（`/root/street_art`） · 认领时间 2026-12-27 23:15 +0800
- 来源 主对话 · 2026-12-27 · [剧本 1.1.12-month](../../../scripts/manifest.json) · [分场](../scenes.json) M02 · `c01_n016` 选择下楼后，`sc_c01_n017c` / `c01_n017c` 到 `c01_n020c1`。`c01_n020c_home` 进屋切回桌前。
- 画面 小馆廊下的木桌、空凳与立柱，隔街能望见夜色里的地铁口。杯子、手机、粉碗和小像随动作分开。立柱可遮住格洛克希娅出现前的切换。
- 复用 [同名储备图](../../../studio/scenes/reserve/plates/bg_noodle_shop_night.jpg)按原始双格式核对，符合下述条件可转正。[街口夜景](bg_overpass_night.md)只交付了 B 口。暂用原街口和动作文字。
- 目标 P0 · 1 张 16:9 无人底画，1920 × 1080 JPG 与 WebP，拟入库 `assets/backgrounds/bg_noodle_shop_night.{jpg,webp}`。
- 验收要求 从空凳到 `c01_n018c` 粉格消失、柱后现身，回拐角后才再开粉格。煮面和外卖不切小馆。 按[画风规范](../art-direction.md)核对双格式、人物或动作留白与底部 26% 对白区。
- 交付 用同名[储备底图](../../../studio/scenes/reserve/plates/bg_noodle_shop_night.jpg)的两份原件转正，分别回读并逐字节比对一致。[JPG](../../../assets/backgrounds/bg_noodle_shop_night.jpg) 与 [WebP](../../../assets/backgrounds/bg_noodle_shop_night.webp) 均解码为 1920 × 1080 RGB，无透明通道。折回拐角可见遮挡，凳面空，桌面可以单独摆手机和两杯水。
  - 自检 [离线试排 · 4 镜](../../../studio/scenes/acceptance/macro.html#bg_noodle_shop_night) 已在 Chrome 核对 JPG、WebP 和关闭试排与对白后的底画。`c01_n017c` 空凳可见，`c01_n018c` 柱边遮住人物左侧，`c01_n018c2` 移出柱后不叠通话小像。靴子勾凳动作另排。`c01_n020c_home` 回到 1704。
- 复核 独立验收组·方岑（`wandan_qa` · `/root/art_qa`） · 2026-12-27 23:33 +0800 · **BG-42 美术通过**。JPG 与 WebP 分别与同名储备原件逐字节一致。`c01_n018c` 廊柱能遮住人物一侧，走出后没有重复通话小像。只有下楼路线见到小馆，外卖路线不切。
- 接入 1.2.5-month · 共 44 拍，如 `c01_n017c`、`c01_n019c_phone`、`c10_s27_01`。
- 变更 —

[认领与完成标准](README.md#谁更新原单)
