# 下班后的 1704 · Web 镜头交接

2026-12-31 · [1.2.5-month](../../scripts/manifest.json) · [制作计划](../plans/52-web-continuity.md) · [宏观分场](requests/macro-scenes.md) · [实物目录](../../studio/scenes/library.html)

## 取景与读表

[分场](scenes.json)使用 21 个分场背景键，另有 179 张底图的机位、用途和复拍说明。Web 依据[演出表](../../scripts/performance/staging.json)安排 11 章、684 场、9,491 拍。每拍用哪张图、说话者在哪一侧，按节点和来路确认。通勤与晚饭见[取景说明](web-camera-revisions.md)，日常动作与表情见[对白反应](web-reactions.md)，分支衔接与继续键见[转场复核](../plans/53-story-continuity.md)。

[取镜函数](../../src/core/frame.ts)以当前分场为底，按节点覆盖同名项。每拍重新求值，`moods` 整组替换。台词、数值、跳转和在场依据来自现行剧本。[特殊镜头表](../../scripts/performance/shots.json)另管插镜和视频。

| 字段 | 使用时机 |
| --- | --- |
| `bg`、`saleBg` | 前者替代本场常规机位。后者只给交钥匙后可达的镜头，播放时再检查 `flag_house_signed`。 |
| `mode`、`cast` | 通常按本拍 `stageCast` 入镜。`stage` 为现场人物，`empty` 留空，`remote` 用一至三人的屏内画面。显式名单按画面次序给出，人物说话本身不增席。 |
| `emotions`、`moods` | 先顾及当拍是否持物，再选说话者表情。服装、动作和道具按角色单独指定。咖啡馆员工分别用 `lin` 与 `zhou`。 |
| `cutaway`、`inset`、`desk` | 过场可以让玩家看到主角不知情的现场。沙盒在屏内独立取景。双屏拍只有已离窗、确在现场的人能入画，名单与 `omni.away` 取交集。 |
| `crop`、`close`、`portrait` | 背景裁切依次给放大倍数和 1920 × 1080 原图的中心坐标。单人、双人可走近景。手上物品尚未出现或收起时可只拍脸。 |
| `enter`、`leave`、`beats` | 按当拍对话里的动作进出。实景人物与小窗的交接分开，见[按字同步](../design/script-schema.md#同一拍里的动作和可翻看的相片)。 |
| `photos`、`detail`、`hand` | 照片由玩家翻，翻书和握笔的动作近景留在同一盏灯下。手和书的定位使用原立绘坐标。 |
| `hold` | 从上一个有效节点取插画。只写在需要沿用前一幅的节点，不能用统一的结局图覆盖不同选择。 |

## 逐场复核入口

| 事件与入口 | 应看到的变化 | 反向检查 |
| --- | --- | --- |
| 上班到回家 | `c01_p04` 书友群里的末页照，`p04_hand` 浴室刷牙，`p_rail` 地铁，`p10` 避雨进便利店，`p_hall` 站在 1704 门外选晚饭。 | 此时没叫外卖。稍后真选了点餐才去连廊等，取餐时才出现餐袋。坐到桌边讨论牛肉汤不切回地铁。 |
| 首夜 N01、M01 | `c01_n002a` 至 `c01_n016` 保持同一桌面。`c01_n010` 粉勾亮，两人挤在蓝格。白璃在 `c01_n014c` 学男主抬手，到 `c01_n014_turn` 仍在抽尾巴。 | 首夜提问没有七次异地切镜。三种晚饭只在各自来路出现。`c01_n017a_water` 先去厨房烧水，`c01_n017a` 再给锅沿近景。点外卖去 `c01_n019b_wait_hall`、`c01_n019b_pickup`，进屋后回到桌边。 |
| 首次实体、回窗 | `c01_n017a3` 到 `c01_n018a` 先看筷子，`c01_n018a1` 才看清窦暖的反应。格洛克希娅勾凳后，`c01_n018c2` 才看到手机空窗。苏千问在 `c01_n019b_bell` 才端杯，`c01_n019b4` 已收起。 | `c01_n030` 仍用 `bg_desk_midnight` 便于读第 743 条记录。`c01_n154b` 和 `c01_n154b_1` 将沈浔的厨房放进沙盒，不再叠一层双屏。 |
| 走出屏幕 | `c01_n056` 先在手机亮琥珀灯，人离开手机后从店门绕进来。`c01_n064` 天青和琥珀两格同时亮足三秒。 | 不要一听到声音就把人摆到桌边。`c09_n243` 从 `n236_draw` 来保留窦暖，余五灯。从 `n242` 来先留六灯。 |
| 东湾相册 | `c02_n098` 起用[九张相片](web-east-album.md)，原图里找汽水瓶和湿沙上的人影。 | 回答前三个按钮只在缩图页可用。找不出答案也能选，合上手机后留在天桥。 |
| 夜灯与书页 | `c03_n321` 至 `n323`、`n325` 至 `n328` 及 `n339` 共八个动作近景。对白移到心事时轻推近 8%。 | `n324` 留给尾巴。`n332` 用台灯，不引入傍晚树影。换租后来路换成新家的同方向光。 |
| 小票背后 | 读「怕」字和男主的「也」时，`c01_n028_fear`、`c01_n028_also` 看展开的小票。抬眼见到另外六张脸，`c01_n028_wait` 回双屏。 | 点桌麦和镜头可定位两个不同的回答，确认前仍处于静音、合盖状态。 |
| 四号桌与街角 | `c08_n257` 六点半试茶。`n262` 挪板避光，换同一桌的雨夜。端空杯到吧台后 `n264–n266` 只让玩家看见。男主回来时板上已经擦净，借了伞才出门。 | `c07_te_ind_d1`、`c07_te_sty_d1` 仍在书桌或电梯旁接听电话。走到下一拍才看街角。 |
| 首夜发信、次晨回信 | `c01_n031` 至 `c01_n031_sent` 留在原有房间与屏幕。拖动录音和两次刷收件箱用文字交代。次晨 `c01_n040_letter` 至 `c01_n040_lips` 镜头给沈浔，信件无声，问候播放两次。 | 林砚舟不在 1704 现身。没有附件回放的场次不重放吸气声。上述增补无需新增画面。 |
| 远端与配角 | `c02_n176_bill`、`_run`、`_next` 是老李的电话。杭州、审核室、边缘机房各有独立过场。六处星港广播间都只有陆父。 | 老李不会从电话里站到家中。陆父语音不等于他在现场。工位不出现现实中的同伴。 |
| 东湾与天台 | `c02_bay7` 更衣帘前先空镜，`c02_bay8` 开始泳装，`c02_bay_gold5` 已换常服。重游后 `c06_bay_home` 用海盐工装。第 17 天黄昏，第 23 天多云。 | 两条 `c07_*23b_06` 都让位给耳饰、发梢特写。现实天台与街角不出现巨斧。 |
| 书、镜片与晨间 | 白璃的小夜谈 `c03_n321` 用针织开衫。`c03_n795` 空手出来听他招呼，再挑茶。恋人线交给腕部与合书 CG，朋友线 `c03_n818` 才出现声波球。`c04_n005` 的雾眼镜只用一拍。 | `c06_n364` 至拥抱后保持发带、蓝裙与白围裙，不端饭碗。`c06_n368` 至 `c06_n370` 只显示拥抱 CG。 |
| 厨房、卧房与 H21 | `c03_n390`、`c03_n590`、`c06_n507`、`c06_n729` 转厨房。`c09_n165` 至 `c09_n180` 对准床沿。十三条长凳来路都在两位画手返家时转向门内反打。 | `c06_n639` 至 `c06_n641` 人已离开。`c09_n430`、`c09_n778` 门外脚步先响。沈浔从 `c09_n433` 进洗手间，到 `c09_n440` 才回来。 |
| 窦暖的请假条 | `c09_n429`、`c09_n777` 到傍晚才收到玄关的照片。`c09_n439_draw` 至 `c09_n439_two` 只留窦暖，复用 `doubao_emptyhand`，火柴人只用文字。 | `c09_n520` 至 `c09_n524_two` 留桌边空镜。只在合作画过火柴人的路线上看到猫改掉的话。没约好暗号不能勾指，任何一路都能改选借笔。 |
| 受保护测试与独占 | `c08_n150_off`、`c08_n150_watch` 空景，苏千问只远看，`c08_n150_blue` 才回到沈浔。独占后六人录音、存档、回放均不入场。 | `c10_s15p_open`、`c10_s15p_close`、`c10_s15y_01` 仍在门外看手机。`c10_s15x_02`、`c10_s15y_02` 已进门。克劳迪娅读完诗离开后，`c10_end1_15` 不留人。 |
| B16、B17 搬家 | `c04_n462` 午后、`c11_b16_socket` 夜里先放大空插座。接到 `c04_n463`、`c11_b16_seven` 切开机全景。主屏六点、再一点。第一次回话留在窗口，`c04_n464_photo`、`c11_b16_chair` 才到桌边。 | `c11_b15_sign` 签字、`c11_b16_off` 关机、`c04_n461` 搬运途中均未进新家。`c04_n481` 仍在工位。交房后不再显示 1704 原桌。 |
| 同句异图 | `c04_n562` 从 `c04_n560_palm` 接牵手，从 `c04_n561` 接摘镜写诗。两次都保持上一拍的 CG。 | 用 `currentFrame(story)` 或向 `resolveFrame` 传入上一节点复查。无前序的静态枚举无法确定该镜。 |

## 实物、复建与限制

- [动作与换装对照](../../tools/web-staging/wardrobe.html)可离线看基准、黑白底、实景和对白遮挡。十四套日常与泳装从既有候选中按分场转正。另有[白璃空手](requests/chatgpt_emptyhand_v1.md)、[沈浔空手](requests/deepseek_emptyhand_v1.md)、[窦暖空手](requests/doubao_emptyhand_v1.md)、[格洛克希娅收斧](requests/grok_unarmed_v1.md)。新图分别由内置 imagegen 只参照本人基准图制作。原稿存于 `.raw_assets/characters/`，按[角色管线](../../studio/cast/README.md)去背、清边和双轨导出，眼位与[配方](cast-editions.json)独立保留。
- [午后接电](requests/bg_rental_desk_powered_day.md)、[夜间接电](requests/bg_rental_desk_powered_night.md)由原关机图与[同机位三维差分](../../studio/scenes/rental/README.md)合成。底画为单屏一杯，主屏七点由画布叠加。双屏七杯仍留在调景台。地面线头在对白区内，隐藏界面可看，正常阅读时从空插、暗扇到接线、亮扇即可分辨通断。
- 旧版未用的四个机位继续留作储备。`bg_1704_side_night` 和 `bg_1704_wide_night` 自带锅，可能把晚饭带进别的路线。`bg_rooftop_starry` 与两次天台天气不合。`bg_desk_overload` 未找到相符的过载拍。
- [编排程序](../../tools/web-staging/build.py)读 Studio 当前稿。按事件调整机位后，用 `--print` 在标准输出预览差异，通过编辑器更新演出表。范围含首尾两拍，按稿件顺序取值。条件切换另沿真实跳转图检查。

## 封版技术验收

在仓库根目录执行，均为项目本地检查。

```sh
python3 -B tools/web-staging/build.py
node --experimental-strip-types tools/web-staging/check-frames.mjs
node tools/web-staging/check-camera.mjs --all-remote
node tools/web-staging/check-space.mjs --proof
node tools/web-staging/check-timing.mjs
node tools/web-desk/check.mjs --proof
node tools/web-staging/check-expressions.mjs
node tools/web-staging/check-actions.mjs
node tools/web-staging/check-neighbors.mjs
node tools/web-staging/check-moments.mjs
node tools/room1704/check-macro.mjs
node tools/web-staging/check-wardrobe.mjs
node tools/web-staging/rental.mjs
npm --prefix tools/room1704 run cast:check
npm --prefix tools/room1704 run assemble -- rental check
python3 -B skills/wandan-scenes/scripts/scenes.py audit
```

- 9,491 拍逐拍传入有、无签约标记。按签约前的取景分类，双屏或手机 603 拍，远端 914，现场 6,748，空镜 1,049，显式 CG 177。175 拍有过场标记，已计入上述分类。两种签约状态相比 973 拍实际换底。另走两条来路检查 `c04_n562`。取镜枚举不代表每个标记组合都可达。
- [Chrome 159 复查](../../tools/web-staging/check-camera.mjs)从[合法选项路径](../../tools/web/paths.mjs)恢复，调用正式取镜、双屏、立绘及阅读界面。1,783 个画面在 1600 × 900 常规布局和 844 × 390 紧凑布局各绘制一次。4,918 处面部位置与 2,022 个按钮通过遮挡检查。七人同桌时用前后两排，操作双屏仍能分清桌旁同伴。
- [场景试排](../../studio/scenes/acceptance/macro.html)按现行预览对照 21 张底图、64 个不同节点，离线完成 264 次渲染、130 次原图切换、101 个链接与六种宽度检查。原始构图用来比较机位，最终入镜按演出表。对照[取景簿](../../studio/scenes/continuity/index.html)检查 43 个位置、79 幅视图和 21 组对照。
- 换装与动作差分十八套。对话表情 21 套，动作 59 套，配角与邻里 13 套，特定场合姿态 53 套。各项检查有复用，不能相加当成独立素材总数。租处午后、夜间分别核对墙插、地面、风扇、灯具和屏幕。
- 这里记录桌面 Chrome 与手机布局模拟。实际手机及真人试玩均未列入。音轨另看[对白复核](web-voice.md)。
