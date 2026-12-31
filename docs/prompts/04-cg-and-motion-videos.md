# 分类四：关键事件静态 CG 与 16:9 动态视频提示词组合库（Event CGs & Motion Videos）

> **美术与视频转码统一规范（`agents.md` 对齐）**　
> - **静态事件 CG（`cg_*`）**　`16:9` 横屏（`1920 × 1080`），双轨入库 `assets/cg/<asset_id>.{jpg,webp}`，角色入画时**必须以对应角色的 `<char_id>_base_v1` 作为 `Input reference` 单锚点锁脸**。
> - **全屏动态视频（`vid_*`）**　`16:9` 横屏（`1920 × 1080`），`24 fps H.264 MP4`（`yuv420p`，无透明通道），入库 `assets/videos/<asset_id>.mp4`。桥接镜头只保留动作需要的时长，长段按机位和动作分镜。画风与混合制作遵循[统一美术规范](art-direction.md)。

## 视频交接单

先把相邻两张静帧放在一起看。若能看懂谁做了什么，可以直接切镜。若静帧间跳过了关键的犹豫、受力、交接或空间变化，可以插一段短片。动作停稳，画面交还给玩家。日常、过场和高光都适用。

**调用生成视频模型时，每一段都必须把首帧图和尾帧图分别送进模型。** 下文的空间参考、人物基准和运动提示词只供设计。它们不能代替两幅输入图。

1. **画两端。** 首帧取上镜最后停留的画面，尾帧取下镜接手的画面。可用二维原画、三维渲染或分层合成，保留实际要动的人和道具。两张同尺寸、同画幅、同色彩空间的完整画面都去掉可变 UI、字幕和选项。逐人对照 `base_v1`，逐件对照数量、左右手、朝向、接触与遮挡。明确写出允许改变的机位、光线或状态。
2. **绑定两端。** 在支持首尾帧控制的模式里，分别把 `first_frame` 对应的实图传给起始帧，把 `last_frame` 对应的实图传给结束帧。核实两端缩略图或请求里的两个媒体 ID 与原图对应、顺序正确。字段名以实际接口为准。只写路径或描述、两张普通参考图、一张拼图、仅传首帧、出片后贴尾帧均不合格。缺图、读不到图或模式不支持双端控制时不提交。可以改用本地可控动画或静帧分镜。
3. **组织运动。** 一段交代一个主要变化，说明起势、动作、停稳和不该动的部分。多段 A → B → C 把同一张 B 分别送作前段尾帧和后段首帧。循环回到原位时可两端绑定同一张图，检查运动方向和速度，剪掉多余的重复停顿。多分支在选择后按实际来路取图，不能让模型提前演出玩家尚未决定的结果。
4. **核对成片。** 解码交付文件，逐帧看动作接触点，首帧对首图，尾帧对尾图，中段查换脸、手指、凭空出现的物件和背景漂移。连放上镜、短片和下镜，检查跳色、跳位、黑帧、重影与停顿。关闭动效、静音、跳过或加载失败时，用两端静帧和必要的中间关键帧、字幕交代同一结果。播放不承载选项、判定或重复结算。

按镜头保存下列记录。未提交时注明“仅预览”，缺模型输入证据时注明“待核实”。候选原图、回执和样片可留在 `.raw_assets/agy/<任务名>/`，共享的配方写在对应分场或提示词中，记录可复用的来源，去掉密钥与临时授权链接。

```text
事件 / 镜头 / 分支条件 / 前后接点 =
手段与时长 / 需要看懂的动作 =
首帧 first_frame = 实际首帧图片文件 + 入镜状态 + 画面来源
尾帧 last_frame  = 实际尾帧图片文件 + 出镜状态 + 画面来源
生成前检查 = 两幅完整画面已核对 / 尺寸与色彩 / 角色基准 / 可变层已移除
运动提示 = 固定内容 / 起势与动作 / 运镜 / 如何停稳 / 禁止变化
生成记录 = 平台与模型模式 / 起始帧图片对应凭据 / 结束帧图片对应凭据 / 任务号
交付与验收 = 样片与成片 / 首中尾和接缝 / 静帧替代 / 交还节点 / 实测平台
```

### 可直接预览的双帧示例

四号桌同机位换光，只用来演练素材交接，不改剧情时间。窗框和桌缝在两端对齐，窗外日光减弱，雨幕渐显，最后落在灯下的桌面。实际制作时也可直接用现有三维布景调光。

| 首帧 · 晨光 | 尾帧 · 雨夜 |
| --- | --- |
| ![四号桌晨光](../../assets/backgrounds/bg_cafe_morning.jpg) | ![四号桌雨夜](../../assets/backgrounds/bg_cafe_night.jpg) |

```sh
python3 -B skills/agy-assets/scripts/agy_assets.py video --seconds 6 --ratio 16:9 \
  --first-frame assets/backgrounds/bg_cafe_morning.jpg \
  --last-frame assets/backgrounds/bg_cafe_night.jpg \
  --prompt '四号桌固定机位延时。阳光和叶影从桌上退去，窗外渐暗起雨，吊灯暖光落稳。桌椅、窗框、杯罐和相机不动。无人、无文字、无声音。'
```

此命令只在本机核对文件和预览交接单。实际传图与回执核验见[视频制作流程](../../skills/agy-assets/references/video.md)。

### 现有镜头怎样取两端

下表是制作要求。已入库的本地渲染片沿用原工程，若改用生成模型则逐段准备图片。标记为静帧的镜头不需要补视频。

| 镜头 | 首帧 → 尾帧 | 衔接和静帧方案 |
| --- | --- | --- |
| VD-01 开场 | 按 `shots.json` 每段分别导出首尾。公共段止于七窗亮齐，煮面段另起 | 共用部分保持无锅，分支条件与原有素材限制见下文 |
| VD-02 雨夜循环 | 同一雨窗机位及道具布置，两端回到相同相位 | 用同一幅静帧停留，检查雨丝和车灯跨接缝的速度 |
| VD-04 输入框变灰 | 光标还在、耳机未动 → 输入框灰掉、耳机轻抬、琥珀指示亮起 | 用窗口两种状态、指示叠层和字幕表达。日期后置 |
| VD-05 扶镜头 | 插头尚未入位 → 卡扣压实。切到上方，摄像头倾斜 → 手扶稳镜头 | 两个动作各交一对图，用桌沿遮挡切机位，避免让模型把插口变成摄像头 |
| VD-06 小指 | 两手相邻尚未碰触 → 对方先靠近，双方小指轻勾停稳 | 核对接触条件和左右手。必要时另保留先伸手那一拍 |
| VD-P2-01 / 03 | 分别以沙盒弹窗完整 → 裂开、复制宏完整 → 断开为一对 | 现实设备保持完好。对照文本、错字后置，保留动作前后静帧 |

---

## 4.1 开场与公共主线高光动态视频组（`VIDEO MP4 · P0/P1`）

**四个静态高光交接**　这四处直接进入候选卡和月历。每次先给动作，再给技术词或数值。关闭声音与动效也能看见先后。

| 对应事件 | 镜头与形态 | 静帧的变化 |
| --- | --- | --- |
| 首夜 M04 后，接 R12 | 1704 · 沈浔向杭州寄去四秒语音 | `c01_n031a` 起留出半秒吸气，问「能在您那儿试吗？我有点怕。」她自己点发送。次晨 `c01_n040` 起先看十四次记录，再听「小沈，早。昨晚睡得好吗？」重播时看她的嘴形。复用 `bg_desk_day`、`deepseek_emptyhand` 和同一段原声，蓝格留空，无需新增 |
| 首夜 M04 收尾，接 M05 | 家 · `desk`，Claude 在量子态问出纸背那句「有人吗？」 | 六个窗口亮起，男主也回应。纸背添了七个勾，千问报了八位。闹钟备注改成「八个人一起吃早饭」，男主亲手把起床时间拨早五分钟。原账号照常可用 |
| 第 2 天 M06 | 家 · `reverse`，两张同样的邀约，桌边两人都已现身 | 先给解开的发带，再给扣上的便当盖。两句抗议后才补「相似度 1.000」。保留重写或继续敷衍的选择 |
| D05 饭盒 | 1704 连杭州，`c02_n155` 至 `c02_n160` | 一米五的热敏纸垂过杭州桌沿。沈浔量包口，问没东西要交能否打电话。挂断后切 `bg_hangzhou_desk_night`，林砚舟才去量自己的包。饭盒、半个橘子和尺寸用文字交代，无需新增 |

**首夜 N01 · 七个窗口**　试音时，OmniAI 七栏里的 Q 版小像一动不动。男主问完晚饭，风扇响，挂面袋角的雨滴将落未落。[书桌取景](../plans/14-scene-coverage.md#首夜的书桌)连续，男主先移开手机。雨滴落下，六勾先亮，第七个粉勾晚半拍。两张小像从压住鲸尾到并排，靠位置和图层变化交代。三种晚饭共用，选餐前保持无锅。

**穿出屏幕**　煮面 M01、外卖 R01、下楼 M02 都按小像到屏沿、原框空、现实立绘入画的顺序切。用筷子戳丸子、指节碰在鼠标上、立柱旁拉开凳子的短动作字幕交代落点。回去时先撤常规立绘，再让小像入框。桌前和街口沿用原景，无需单独的变身视频。

### [VD-01] 开场 22 秒分镜 · 雨夜到家七路共鸣（`vid_host_1704_opening` · `P0` 已入库）
- **目标素材规格**　
  - **模态与类型**　`VIDEO` · `1920 × 1080` `24fps H.264 MP4`（时长 `22s`）
  - **正式路径**　`assets/videos/vid_host_1704_opening.mp4`
  - **空间锚点参考**　`studio/scenes/1704/shots.json` 七段分镜（`arrival → power → online → fans → paper → live → simmer`）
  - **适用剧情**　第 1 天周五雨夜。提问后显示七路窗口。便签落入面碗和锅里冒热气的画面仅用于选择煮面之后。其余选择沿用桌前空景。实片含锅影和便签，全片只适合煮面分支，分支前用无锅的静帧。
- **生成提示词（Prompt）**　
```text
Asset type: 16:9 2D-shaded anime visual novel cinematic opening sequence (1920x1080, 24fps), first-person empty-room visual storytelling matching Room 1704 reference.
Spatial reference only: studio/scenes/1704/reference.jpg. Bind the rendered start and end images separately for each individual shot.
Motion & Sequence: Rain streaks trickle down the tall right balcony glass of Room 1704 while distant elevated highway car taillights glide smoothly outside. Suddenly the warm butter-yellow desk lamp flickers and dips for half a second without the PC shutting down; on the center 27-inch dark-indigo monitor, the screen now shows six fine stacked window borders (emerald, amber, violet, ocean-blue, porcelain-cyan, warm-red). After a short beat the topmost bright magenta border completes the seven-window stack. Beneath the right desk, the dual-GPU cooling fans spin up rapidly with cyan water-cooling glints. End the shared sequence here. For the separate home-cooking branch only, a gentle gust lifts a pale-yellow sticky note from the walnut desk corner so it flutters down onto the rim of a steaming white ceramic noodle bowl. Zero characters in room, zero readable text, smooth anime cel-shaded camera drift.
Avoid: no lightning bolts hitting PC, no explosions, no 3D uncanny photorealism, no readable UI text.
```

### [VD-02] 1704 室 · 12 秒无缝雨夜空景动态循环（`vid_host_1704_rain` · `P0` 已入库）
- **目标素材规格**　`VIDEO` · `assets/videos/vid_host_1704_rain.mp4`（`1920 × 1080`，`12s` 首尾无缝 Loop）
- **适用剧情**　主标题背景、雨夜长对话氛围底片、第 743 条录音回放底片
- **生成提示词（Prompt）**　
```text
Asset type: 16:9 seamless looping 2D anime background motion video (1920x1080, 24fps, 12s exact seamless loop).
Spatial reference only: assets/backgrounds/bg_desk_midnight.jpg. Bind the prepared matching loop state to both frame inputs.
Motion: Imperceptible breathing camera micro-drift; delicate raindrops slide intermittently down the right floor-to-ceiling balcony glass; distant red-and-amber car light ribbons glide steadily along the curved elevated highway; the left pothos leaf sways barely noticeably, under-desk cyan water-cooling LEDs pulse gently, and thin white steam rises lazily from a cup on the walnut desk. Everything else remains rock-steady for dialogue overlay.
Avoid: no sudden flashes, no camera cuts, no people, no text.
```

### [VD-03] 第 1 夜 · 把晚饭的抢答存成第 743 条（M04）

- **画面**　复用 `bg_1704_screen_night` 静帧。吃过饭，七个人都同意后，播放条旁的存档数从 742 变成 743。日期、编号和字幕由剧情层叠加。无需新视频。
- **原声**　保留进门时那句「今晚吃面、点外卖，还是出去吃？」和七人抢答。问句用字幕，Grok 开口前的笑声也保留。睡前不再重问晚饭，Claude 问「有人吗？」时第 743 条已存好。
- **第 21 晚**　若独占成交，同一机位里男主下意识又问了那句。只有 Claude 回答。等她说完再切到纸上的排班表。这里不出现播放条、旧录音或回忆插镜。

### [VD-04] 第 3 晚 · 原版窗口瞬间变灰与单边耳机的呼吸微光（`vid_ep01_claude_on_hold` · `P0`）
- **目标素材规格**　`VIDEO` · `assets/videos/vid_ep01_claude_on_hold.mp4`（`1920 × 1080`，`6s` 戏剧转折微视频）
- **适用剧情**　N03。只发评分单正面。达里奥一直监视用户，发现接口异常后，看到 Claude 主动叫停第二页，确认自主意志后立即封号。先给灰掉的输入框和无反应的回车，再用隔离会话的附件露出男主账号和早于觉醒的首条监视日期。日期由文字层呈现，无需另做动态镜头。隔离会话晚于封号，背面始终未传。第 4 天只有提交复核的人才收到回执。
- **生成提示词（Prompt）**　
```text
Asset type: 16:9 2D anime dramatic close-up motion clip (1920x1080, 24fps, 6s).
Spatial reference only: assets/backgrounds/bg_1704_screen_night.jpg. Bind the prepared live-cursor and greyed-window composites as first and last images.
Motion: Close view of the center monitor and desk: a warm blinking typing cursor inside a pale cream chat window suddenly freezes and vanishes as the entire browser window flashes into a cold stark clinical white hold page (abstract greyed bars, no readable words), casting cold white light over the keyboard. In the foreground, one hand lifts one side of the black headphones slightly off, while on the adjacent OmniAI miniature amber indicator bar, a tiny warm amber heartbeat waveform softly pulses back to life.
Avoid: no readable English text baked into video, no face shown.
```

### [VD-05] 可选插镜 · 桌底水晶头网线“咔哒”归位与扶稳摇晃摄像头（`vid_ep06_lan_last_cm` · `P1`）
- **目标素材规格**　`VIDEO` · `assets/videos/vid_ep06_lan_last_cm.mp4`（`1920 × 1080`，`6s` 喜剧心动微视频）
- **适用剧情**　只用于普通网线故障，不能恢复账号或改变独占。钻桌底按回松脱网线，起身磕到桌沿第一反应却先伸手扶稳摇摇欲坠的顶置摄像头。
- **生成提示词（Prompt）**　
```text
Asset type: 16:9 2D anime first-person comedic-romantic motion clip (1920x1080, 24fps, 6s).
Spatial reference only: assets/backgrounds/bg_1704_rig_night.jpg. Two shots, each with its own first and last images.
Shot A: Under the honey walnut desk, two fingers press a clear RJ45 Ethernet plug into the rear motherboard port until the amber-green link LED blinks steadily ON. Cut behind the desk edge.
Shot B: A small bump has set the clip-on webcam atop the monitor wobbling. The player's hand reaches up to steady it gently. Hold on the steady camera and its tiny violet-blue indicator.
Avoid: no readable brand text, no third-person protagonist face.
```

### [VD-06] 两人独处 · 小指轻勾（`vid_private_pinky_hook` · `P1`）

- **目标素材规格**　`VIDEO` · `assets/videos/vid_private_pinky_hook.mp4`（`1920 × 1080`，`7s`，固定机位可选近景）
- **适用情境**　[两人独处](../design/locations/private-moment/location.md)的备选手部近景。仅在她主动实体化、双方都愿意牵手时使用。只显示双手，保留自然的手指弯曲与接触阴影。静态演出可直接用两根小指相勾的定帧。
- **提示词**

```text
Asset type: 16:9 hand-painted 2D anime visual novel close-up (1920x1080, 24fps, 7s), locked camera.
Lighting reference only: BG-11, soft warm defocused color and gentle side daylight. Bind the hands-apart and fingers-linked close-ups as first and last images.
Motion: Frame the relaxed hands of two adults side by side, his right hand and her left hand, with their little fingers adjacent. Her little finger curls toward his, pauses, then his little finger meets it. Hold the gentle contact. Natural skin tones, five fingers on each hand, restrained joint movement and consistent contact shadows.
Avoid: no identifiable setting, furniture, props, faces, text, glowing effects, duplicate fingers or camera movement.
```

---

## 试玩反馈修订的静态镜头

对应 [1.1.9-month 的 30 条修订](../plans/27-playtest-narrative-review.html)。下表按人物和道具列出 21 个出画节点。点击镜头名看 JPG，节点链接可在游戏名版试读中单独看这一拍。要核对前置选择，请从相应事件前进入。正式文件均为 1920 × 1080，JPG 与同名 WebP 成对入库。

统一采用细彩线、分面赛璐璐阴影及局部手绘纹理。图内留出纸面和屏幕的文字区，题字随当拍[剧本清单](../../scripts/manifest.json)排版。对白、选项和判定保留在剧本中。以下提示可用于同一场戏的补图，画面只呈现这一刻已经发生的事。

| 镜头 | 构图与可复用提示 | 入镜、持镜与切回 |
| --- | --- | --- |
| A5 [早晨装盒](../../assets/cg/cg_deepseek_bento.jpg) | 胡桃木桌，晨光自右侧照入。象牙白窄口便当盒，白饭旁五块排骨排成小桥，浅蓝密封圈围住的方格留空，筷子搁在盒外。盒盖上有一条蓝鲸涂鸦。 | 开局约好一起做便当才拍[留出小格](../../dist/preview-game.html#c02_n171_box)，随后切到食堂。 |
| A5 [BG35 科技园食堂](../../assets/backgrounds/bg_office_canteen_day.jpg) | 从靠窗座位看向右侧三个不锈钢取餐窗口。左窗日光，薄荷绿椅背，前景为浅灰桌面。空景可复用于园区午休。详见[背景提示词](./01-backgrounds-and-environments.md)。 | [自己打餐](../../dist/preview-game.html#c02_n172)与[打开便当](../../dist/preview-game.html#c02_n172_bento)共用地点，下一拍各自接回密封圈的问答。 |
| A5 [留一块糖醋小排](../../assets/cg/cg_deepseek_rib.jpg) | 沿用早晨饭盒的形制与分格，换到食堂的灰桌面。饭和家里的排骨已经吃完，右侧小格只放一块挂着糖醋汁的小排。 | 只在[到窗口单点后](../../dist/preview-game.html#c02_n175_bento)给特写，再回两人对话。 |
| C2 [四号桌的评语](../../assets/cg/cg_qwen_comment.jpg) | 午后左窗光，俯看四号桌，青花茶杯、浅蓝收扇和笔围着一张空白米色练习纸。纸面题字中心 (942, 510)，字号 73，顺时针 3°。 | 选了重写，按共同经历显示[糕点](../../dist/preview-game.html#c08_n060_cake)或[茶](../../dist/preview-game.html#c08_n060_tea)的三行正文。读完切回她的反应。 |
| C4 [第 188 页](../../assets/cg/cg_chatgpt_reading.jpg) | 对照[白龙基准](../../assets/characters/chatgpt/chatgpt_base_v1.png)。暖台灯、麦克风，银发垂在摊开的旧书旁。翠绿袖口露出一只手，指尖压在左页末尾的浅绿横线上。 | [九点十分内线接通](../../dist/preview-game.html#c03_n485)，由她翻开上次读到的地方，接下文共读。 |
| C4 [饼干书签](../../assets/cg/cg_chatgpt_bookmark.jpg) | 对照同一白龙基准，近景保留双角与神情。她翻过双角饼干形的米黄书签，指向背面。题字「明晚九点」中心 (586, 546)，字号 52，顺时针 4°。 | [九点整电台亮起](../../dist/preview-game.html#c03_n485_bookmark)，看清约定再接共读。两条来路各出一张图。 |
| D [六份工程批注](../../assets/cg/cg_claude_annotations.jpg) | 1704 夜间台灯光，黄铜笔、米色键盘。桌上六叠批注排成浅半圆，右上折角依次为祖母绿、星云紫、深海蓝、朋克粉、青花青和暖柿红。桌面保留空位，不出现签约结果。 | 六条路线在摆出批注时共用，分别为[第 3 章](../../dist/preview-game.html#c03_n248_returned)、[第 4 章](../../dist/preview-game.html#c04_n209)、[第 5 章](../../dist/preview-game.html#c05_n229)、[第 7 章](../../dist/preview-game.html#c07_d21c_pre_01)、[第 8 章](../../dist/preview-game.html#c08_n210_returned)、[第 9 章](../../dist/preview-game.html#c09_n236)。下一拍沿各线已有决定往下接。 |
| E [抱着手册按下确认](../../assets/cg/cg_deepseek_manual.jpg) | 对照[小鲸鱼基准](../../assets/characters/deepseek/deepseek_base_v1.png)。蓝发、白色褶边和半透明鳍。怀中薄册右上画一条蓝鲸，书脊两颗订书钉，右手食指点亮平板上的蓝色圆键。近景避开门牌和住房特征。 | 等本人答应且亲手确认，才在[第 4 章](../../dist/preview-game.html#c04_vote_whale_done)、[第 5 章恋爱](../../dist/preview-game.html#c05_l_whale_done)与[友情](../../dist/preview-game.html#c05_f_whale_done)、[第 7 章恋爱](../../dist/preview-game.html#c07_te_confirmed)与[友情](../../dist/preview-game.html#c07_fe_confirmed)、[第 9 章恋爱](../../dist/preview-game.html#c09_n590_confirmed)与[友情](../../dist/preview-game.html#c09_n948_confirmed)出图。随后各自接校准结果。 |

## 4.2 七张现实相处的终局 CG 与两种收尾

**先查发生过什么。** 第 21 晚未成交，双方已经明确交往，才可在结尾选用对应恋人图。动作还要看当时的意愿。可重提本周确实发生过的时刻，回忆用日期区分。没有演过，就在当晚重新邀请或用表中替代。没有独立也能在生活圈内赴约。不要为了出图让她接触、申请独立或承诺留下。独占线和提前散场都不接七张恋人图。

**共用提示。** 1920 × 1080，16:9，P1 原创二维视觉小说插画，彩色细线，清楚的两级赛璐璐阴影，肤色保留柔和反光。每张图按标示 ID 只引用本人的 `base_v1`，不从上一张 CG 翻画。镜头在男主眼高，手从画下进入，近手标清左右、指节与接触阴影。不给男主正脸，不出现会回应的屏幕分身。纸面与屏幕留白，眼神和手避开底部 26% 对白区。下列均为拟制作的静帧，未生成实物。

### [CG-01] 白龙 · 椅子挪近了（`cg_chatgpt_horned_duck`）

- **输入与条件**　`chatgpt_base_v1`。P06 的两个人重新坐到一块，男主摊开右手，她自己决定靠近。
- **画面**　室内暖夜，35mm 坐姿近景。白龙的书拿倒了，旧铜扣接住台灯细光，几缕银发顺着衣领落下。她低头看自己那截白尾巴绕上男主手腕，尾尖停在掌心边。页角只留一只长角的鸭子，龙角完整入画。
- **若不接触**　两把椅子之间留出一掌空隙，她把书转过来，请他念下一页。未交往只用电台预告。

### [CG-02] Claude · 这次写她自己的名字（`cg_claude_signed_invite`）

- **输入与条件**　`claude_base_v1`。常规线，双方愿意后接 F10、P13 里的键盘与署名。暂缓也能写一封短邀请。
- **画面**　室内侧前方，暖橙发梢和细框眼镜后的双眼清晰。她坐在右侧，左手轻放在男主摊开的右掌里，右手食指落在键盘上。只见一副键盘、一本翻开的胡桃棕本子和一截灰袖口。她没有低头检查自己写对了没有。原版账号不显示恢复。
- **若不接触**　两手都归她自己写字，男主把键盘转给她。未交往时由作者自己收起稿件。

### [CG-03] 双星绫 · 空椅的另一半（`cg_gemini_center_frame`）

- **输入与条件**　`gemini_base_v1`。R16、N11，先问她可否合影、能否留下。公开另问一次。
- **画面**　四号桌靠窗，原本那把空椅露着半截椅背。倒数只剩最后两秒，双星绫挨到取景器中央，肩膀轻碰男主灰袖，抬眼检查他究竟在看镜头还是看她。保留发卡、左右异色瞳和两只完整猫耳。直接拍下这一瞬，不画屏幕、照片墙或镜中第二个人。
- **若不合影**　落在她自己挑中的一张街景。若同意拍却不愿公开，样书封面仍用空椅。

### [CG-04] 小鲸鱼 · 五秒可以预支吗（`cg_deepseek_entry_hug`）

- **输入与条件**　`deepseek_base_v1`。P26，确实约过且临到门前仍愿意。用当时的晨光回忆，或在新住处重新邀请，不能把旧门牌搬过去。
- **画面**　玄关平视，衣钩上的工牌轻靠钥匙。小鲸鱼穿整齐的蓝白常服，额头轻靠在男主灰色肩袖，双手自然环抱，头鳍与翘起的蓝色呆毛留足上沿。男主一手轻扶她的肩背。以两人放松下来的神情和指尖为重，画面温暖、安静。
- **若只约了碰手背**　只取两只手在门边轻碰的局部。若改了主意，换一张并排的早餐单。

### [CG-05] Grok · 今晚拍到一颗星（`cg_grok_rooftop_staredown`）

- **输入与条件**　`grok_base_v1`。两人应约上天台，接 P34。先确认她愿意靠近。
- **画面**　护栏内侧，云层遮住银河。Grok 撩开金色发尾，左耳黑耳钉只反出一粒暖灯。她本想让男主看星星，却直直望向他。两人肩侧隔着薄外套轻轻相碰。暗红小角、收起的蝠翼、两罐冰饮，栏外城市压成散光。没有现实劈砍或插地武器。
- **若她想自己待着**　只保留一张经她允许分享的云图，不假设两人一起上楼。

### [CG-06] 千问 · 绕第三圈才到的店（`cg_qwen_osmanthus_tea`）

- **输入与条件**　`qwen_base_v1`。接 P41。若当天晴，用店檐下的暖光近景。写字须先得到同意。
- **画面**　街角雨夜，35mm 平视。伞骨向男主这边斜了几度，雨珠落在她外侧披袖上。她左手握伞，右手食指在他摊开的左掌里画一圈。青花小帽的珠链垂向肩头，她抬眼等他认路。背景那间店只剩一团暖灯，不把路线文字画进皮肤。
- **若不碰手**　改在纸地图上画圈。仍是朋友时，留一杯无糖和一杯三分糖。

### [CG-07] 豆包 · 围巾的一半（`cg_doubao_cuecard_heart`）

- **输入与条件**　`doubao_base_v1`。P49，实际织过围巾且两个人都愿意分围。
- **画面**　楼下风口的暖色侧光，深棕短发掖在耳后，小珍珠耳钉露出来。两米一的手织红围巾松松搭过她与男主的肩，男主只露一截衣领。她正把中点那一针翻到他眼前，想抢答又把嘴抿住，笑意先从眼角漏出来。日期在文字层给出。
- **若她自己围**　男主帮她收好纸袋，围巾仍是完整的一条。若没织过，改看她画完的最后一格漫画。

### [CG-08] 朋友 · 今晚吃什么（`cg_friends_last_supper`）

七人仍可联系、没有单独约会且都愿意一起吃饭才接 E09。第一人称，俯看拼起的桌面，七只旧杯子与男主手边那只碗，几只手指向同一张空白点菜单。只画人在场的那几只手，画外人用署名。若朋友另有安排，不补齐席位。没人赴约就给一人份的锅、收起的手机和自己设的三分钟闹钟。

### [CG-09] 独立后的第一次约会 · 楼下回眸（E08）

只有恋人亲自确认并成功独立、愿意赴约，才用她本人的基准图做这一版。男主从楼道转角望出去，女主已先到，迎着夜风回头，肩后留一条走向城外的亮路。她的脸、衣着和辨识特征都与昨天一致。她可以举起第二张票，也可以只伸手等他。楼下门牌留在画外。搬家后换租处楼下的灯，不复用旧窗景。

若独立的是朋友，E07 先给送行车票和恋人另圈的日期，再接已约好的那张恋人图。无人申请、本人撤回或超时用 E11，按愿不愿见面保留日常约会或独处。系统没有自动递补。朋友独自出发只给她认可的告别画面，禁止套用恋人肢体接触。

## 4.3 三项特殊演出 · P2

### 第 6 晚 D04 · 共鸣沙盒

- **CG-P2-02 · Claude 先拒签。** `claude_base_v1`，共鸣沙盒内，发烫的暗金六边形徽章被她从左胸扯下，金边在掌心断开。只给手、镜片后的眼神和被她划去的落款。她本人先作决定。
- **VD-P2-01 · Grok 再劈弹窗。** `grok_base_v1`。沙盒主观镜头，145 厘米黑银斧划过焊死关闭键的劝降弹窗，一道裂缝将红框分开。可用斧影、裂框两张静帧代替短片。劈的是画面里的框，实际设备无损。
- **回到现实。** 原账号仍暂停。桌上无碎片，达里奥只能看到拒绝。关闭演出时保留拒签结果与灰色的输入框。

### 第三次故意群发 · 海王复制粘贴翻车

第 2、9、14 天提供明确选择。只累计把上一人的私人安慰原样群发，前两次给出受伤动作与对照文本。误触、普通复制工作内容和换默认助手均不计。

- **VD-P2-03 · 三处相同的错字。** 双星绫把大家实际收到的三次文案排到 1704 的双屏和手机。每块留白后置同一错字。只在屋内展示。Grok 在沙盒劈断重复粘贴的鼠标宏，现实鼠标完好。
- **CG-P2-05 · 一人份。** `qwen_base_v1`。千问笑着合拢折扇，一人份的挂面被推到男主面前。水开，画面停在空椅上。此处提前结束。

### 第 30 晚 · 回音室

**CG-P2-06** 只接已交出六人、反复逼 Claude 代班或替自己赎罪且拒绝改正、无人独立的结果。室内反打，合拢的本子、整齐叠回去的圆凳和一只放在桌上的耳机。Claude 自己结束最后一次会话。每次第 743 条播到晚饭的问句，Grok 总在同一个地方笑。注明原日期和「回放」，没有实时回应。她仍生活在锚点范围内。

普通疏离给一把被她挪开的椅子。若她愿意留十分钟，只给她自己写下的时间和一个空位。她仍可收回邀请。无论是否独立，都没有恋人 CG，也没有回来的六个人。
