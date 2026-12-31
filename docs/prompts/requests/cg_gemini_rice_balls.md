# cg_gemini_rice_balls · 双星绫 · 一勺两只汤圆

- 状态 **已完成**
- 岗位 wandan_scenes · 认领人 主对话（/root） · 认领时间 2026-12-30 16:15 +0800
- 来源 1.2.4-month · sc_c01_n038 · c01_n045_round、n045_two，只有选择自己挤进倒影才出现。翻勺路线仍回紫格。
- 画面 玩家举银勺，凸面放大出两张夸张圆脸。画左偏出一只猫耳，留住另一只和星星发卡。男主从画面右侧挤进来，只见部分脸。两人都在偷笑。
- 复用 [双星绫](../../../assets/characters/gemini/gemini_base_v1.png)、[对照勺背](../../../assets/characters/gemini/gemini_spoon_v1.png)、[桌上灯](../../../assets/backgrounds/bg_desk_day.jpg)，原动作空手，不能交代倒影。。参见[分场与复用](../web-camera-revisions.md)、[空间与视线](../../design/locations/spatial.md)。
- 目标 高 · 1920 × 1080 · assets/cg/cg_gemini_rice_balls.{jpg,webp}
- 验收要求 仅勺背有人像，夸张来自曲面，反射里只见两人。男主不露全脸，无屏内分身。核对双轨和实机接缝、前后物品、表情和遮挡。
- 交付 [JPG](../../../assets/cg/cg_gemini_rice_balls.jpg) 与 [WebP](../../../assets/cg/cg_gemini_rice_balls.webp) 已用 tools/web/plates.mjs 导出并分别解码，1920 × 1080 RGB。原画见 .raw_assets/web-cg/cg_gemini_rice_balls.png 。串起星星卡、单只紫耳与凸勺里两张挤圆的笑脸。第二版将错误的窗前树冠撤下，恢复左低蓝塔右高粉塔。桌沿右手，没画同屋第二个双星绫。
- 复核 独立验收组（wandan_qa · /root/review_camera） · 2026-12-30 · 通过。Chrome 159 实测两种布局，JPG、WebP 各解码为 1920 × 1080。n045_round 与 two 才出现两张圆脸。只剩一只猫耳，男主露半张脸，左低蓝塔、右高粉塔。翻勺与回屏后不见倒影。
- 接入 1.2.5-month · `c01_n045_round`、`c01_n045_two`。
- 变更 —
