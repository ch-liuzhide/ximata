# 走位、环境与拍照时机

《完蛋！我被AI包围了！》 · 1.2.4-month · 2026-12-30

承接[空间定位](../design/locations/spatial.md)和[男主镜头](web-player.md)。先定桌、窗和人物的相对位置，再按剧情换机位。室内的同角度变化由[1704 道具](web-table-props.md)及[实景分场](scenes.json)约束。不同楼层俯视同一条街时，按照本次实际住址选图。

## 画面与分场

| 分镜与原单 | 首次使用与路线 | 画面 | 双轨 |
| --- | --- | --- | --- |
| [那只杯子朝上](requests/bg_1704_amber_night.md) | c10_s31_05。在已独占的第三十夜，水烧开后看见红茶杯。c10_b31 没有这只杯子。 | 照厨房原有七杯，矮琥珀红茶杯冲洗过，朝上放在另外六只倒扣杯子的右边，杯面还有水珠。 | [JPG](../../assets/backgrounds/bg_1704_amber_night.jpg) · [WebP](../../assets/backgrounds/bg_1704_amber_night.webp) |
| [沥干了第七只](requests/bg_1704_cups_closed_night.md) | c10_end2_14 克劳迪娅离开以后走到水吧台。只有她离开的这一路，别的结局没有把七只都倒扣的镜头。 | 同一行七只杯子。这次琥珀小杯也是倒扣。 | [JPG](../../assets/backgrounds/bg_1704_cups_closed_night.jpg) · [WebP](../../assets/backgrounds/bg_1704_cups_closed_night.webp) |
| [双星绫 · 跑慢一点](requests/cg_gemini_lookback.md) | c05_l034_again 先请你来追，c05_l035 首句才追过两扇橱窗。入夜后撤下。 | 同一条人行道，落日映在绿框玻璃上。她轻轻跑出两步，衣摆和发辫因运动扬起，从肩后笑着回望，等他追上。 | [JPG](../../assets/cg/cg_gemini_lookback.jpg) · [WebP](../../assets/cg/cg_gemini_lookback.webp) |
| [文印窗口 · 晚霞](requests/bg_copyshop_dusk.md) | c03_n066、c05_n079_print、c06_n072_head、c07_d16c_01、c08_n064_seven 等傍晚下班的文印时段。回到街口后不沿用。 | 白天原图的机位和室内物件不动，窗外接天桥下金橙色落日与树冠，柜台反光、室内灯暖起来。 | [JPG](../../assets/backgrounds/bg_copyshop_dusk.jpg) · [WebP](../../assets/backgrounds/bg_copyshop_dusk.webp) |
| [格洛克希娅 · 马路对面](requests/cg_grok_across.md) | c08_n064_seven 写完下月去向，只有读到「你一抬眼」以后看见，n064_print 回到柜台。 | 文印店门口朝对街看，B 口天桥另一端，金色双马尾女孩在马路另一边朝玩家挥手。她和你隔着整条斑马线。 | [JPG](../../assets/cg/cg_grok_across.jpg) · [WebP](../../assets/cg/cg_grok_across.webp) |
| [天将黑](requests/bg_building_lobby_dusk.md) | c10_s30_04 从书店绕回楼下，准备上十七层。其他晴日及深夜仍用既有光色。 | 沿用单元门与树，天光没褪尽，暖壁灯刚开，室内没有黑夜时明亮。 | [JPG](../../assets/backgrounds/bg_building_lobby_dusk.jpg) · [WebP](../../assets/backgrounds/bg_building_lobby_dusk.webp) |
| [货车后视镜](requests/bg_van_day.md) | c04_n461 搬家时。旧居关机后和小租处落地之间这一拍，不把 B 口摊位当成车厢。 | 从副驾驶靠玻璃望出去，江城科技园高架路和成排金黄梧桐，后视镜里映出搬家货厢的一角。侧窗边缘与窗外的微弱移动方向感。 | [JPG](../../assets/backgrounds/bg_van_day.jpg) · [WebP](../../assets/backgrounds/bg_van_day.webp) |
| [徽章下还有一行](requests/bg_sandbox_grok_folio.md) | c07_d15d_x_01 发来邀请读页脚、x_02 翻页前、x_03 至 cal_03 重新开书与挪徽章。合上和粘贴截图后回到火星酒吧。 | 同一张木吧台的纸页特写。旧科幻书摊开，画面中间偏左露出一行页脚的空白，徽章、页脚与被遮住的字留在游戏层。 | [JPG](../../assets/backgrounds/bg_sandbox_grok_folio.jpg) · [WebP](../../assets/backgrounds/bg_sandbox_grok_folio.webp) |
| [沈浔 · 也有你的份](requests/cg_deepseek_porridge.md) | c06_n596–598，一人一边拎锅，电梯上行。取粥前不用。 | 铜色电梯门与右手扶手前，同一口盖紧的搪瓷锅。第一人称左手拎住左把手，对面的沈浔提着右把手，正跟主人商量那行最要紧的话。 | [JPG](../../assets/cg/cg_deepseek_porridge.jpg) · [WebP](../../assets/cg/cg_deepseek_porridge.webp) |
| [沈浔 · 差半句](requests/cg_deepseek_nap.md) | c06_n404 至 n407 午餐前，改问欢迎回家前不用。 | 1704 折桌，软榻一边，早晨斜射的光。沈浔侧脸趴在手臂上，呆毛垂下来，眼睛还没睁开，画外尾巴拍鞋。 | [JPG](../../assets/cg/cg_deepseek_nap.jpg) · [WebP](../../assets/cg/cg_deepseek_nap.webp) |
| [白璃 · 第三页](requests/cg_chatgpt_asleep.md) | c03_n511_read 后半、n512–513 拢回开衫前。 | 旧家工位侧面，白璃坐在旁边木椅里安静睡着。毛衣边松松披在肩头，白尾勾着画面下沿玩家网椅的扶手。小说一角还在眼前。 | [JPG](../../assets/cg/cg_chatgpt_asleep.jpg) · [WebP](../../assets/cg/cg_chatgpt_asleep.webp) |
| [沈浔 · 往下看](requests/cg_deepseek_downstairs.md) | c06_n852–855 从 17 楼窗前应电话，n856 到楼下后不再用。 | 从江侧高窗沿往下俯看，临街建筑遮住一角，沿树旁的街灯看向远处亮黄的小摊。摊旁很小的深蓝影子，一手电话，另一只手抬起来。 | [JPG](../../assets/cg/cg_deepseek_downstairs.jpg) · [WebP](../../assets/cg/cg_deepseek_downstairs.webp) |
| [沈浔 · 六个字](requests/cg_deepseek_answer.md) | c09_n164_read 提起鲸纹碗以后，之前不揭底。 | 1704 主屏前的浅红胡桃木面，鲸纹空碗倒扣在旁边，一张白纸条摊开来露出全部六字。空纸等游戏层题写。 | [JPG](../../assets/cg/cg_deepseek_answer.jpg) · [WebP](../../assets/cg/cg_deepseek_answer.webp) |
| [文具店 · 两种纸色](requests/bg_stationery_day.md) | c10_s10_01、s10_02，午后进店比色。s10_03 开始人已出门。 | 路口文具店室内，对着铺开的暖白、冷白两沓 A4 纸，身后是文件夹、各式纸张与笔。 | [JPG](../../assets/backgrounds/bg_stationery_day.jpg) · [WebP](../../assets/backgrounds/bg_stationery_day.webp) |
| [巷口 · 鲜虾干贝粥](requests/bg_claypot_dusk.md) | c06_n286、n287，傍晚在巷口预订，回到家以前。 | 街角砂锅铺靠巷口的窗口，架上同一套小砂锅，粥里有鲜虾、干贝和小葱。 | [JPG](../../assets/backgrounds/bg_claypot_dusk.jpg) · [WebP](../../assets/backgrounds/bg_claypot_dusk.webp) |
| [窗帘拉严 · 夜](requests/bg_desk_curtain_night.md) | c05_n113 当晚的单路试验。拉帘前与离开工位以后不用。 | 1704 夜晚桌前，窗帘拉严，主屏左小右大、摄像头、右方窗台上的掌机原位。 | [JPG](../../assets/backgrounds/bg_desk_curtain_night.jpg) · [WebP](../../assets/backgrounds/bg_desk_curtain_night.webp) |
| [窗帘拉严 · 早上](requests/bg_desk_curtain_day.md) | c07_l22a_02 清早拉帘以后。拍到窗上倒影时仍用原帧。 | 1704 工位晨色，右边同一幅窗帘拉严，台灯未开，掌机和支架在帘前。 | [JPG](../../assets/backgrounds/bg_desk_curtain_day.jpg) · [WebP](../../assets/backgrounds/bg_desk_curtain_day.webp) |
| [桌角那道光](requests/bg_desk_curtain_slit.md) | c10_s16_01 周二早上起，开帘前。 | 1704 晨色，帘缝正好透进一线暖阳落在桌角牛皮纸夹上。 | [JPG](../../assets/backgrounds/bg_desk_curtain_slit.jpg) · [WebP](../../assets/backgrounds/bg_desk_curtain_slit.webp) |
| [沈浔 · 锅烫，小心手](requests/cg_deepseek_hot.md) | c06_n599 电梯里说烫，回屋之前。 | 同一口白搪瓷锅往画右稍移，她心急低头看手，被烫到的表情。 | [JPG](../../assets/cg/cg_deepseek_hot.jpg) · [WebP](../../assets/cg/cg_deepseek_hot.webp) |
| [沈浔 · 哪儿押韵了](requests/cg_deepseek_one_eye.md) | c06_n408 到 n409，人还趴在桌边，听见转速才睁一只眼睛。 | 暖阳仍在同一边，一只眼睛醒过来，忍住笑。 | [JPG](../../assets/cg/cg_deepseek_one_eye.jpg) · [WebP](../../assets/cg/cg_deepseek_one_eye.webp) |
| [白璃 · 拢好开衫](requests/cg_chatgpt_cardigan.md) | c03_n513 后半至 n516，调整闹钟前。 | 睡得很安稳，针织开衫被人替她往上拢了一点，主屏余光消失，只剩暖灯。 | [JPG](../../assets/cg/cg_chatgpt_cardigan.jpg) · [WebP](../../assets/cg/cg_chatgpt_cardigan.webp) |
| [小租处 · 水池边](requests/bg_rental_counter_night.md) | 签约并已搬家后 c08_d30_05_dinner、meal 从准备晚饭到水池洗手。未签约仍在 1704。 | 沿小厨房同侧操作台拍到靠右水池单槽，简易木架与小青壶保留，夜晚没有树影。砧板边放葱。 | [JPG](../../assets/backgrounds/bg_rental_counter_night.jpg) · [WebP](../../assets/backgrounds/bg_rental_counter_night.webp) |
| [他的麦关了](requests/bg_1704_pillow_phone.md) | c01_n075 至 n077_2 周日早晨窦暖叫醒主人，没摸到手机前。其余两条约定走床侧。 | 同角度早晨灰蓝床单、头边两只白枕和旧书，中央一只黑色手机背面朝上。只有听筒传出拌嘴声。 | [JPG](../../assets/backgrounds/bg_1704_pillow_phone.jpg) · [WebP](../../assets/backgrounds/bg_1704_pillow_phone.webp) |
| [琴还在原处](requests/bg_1704_bass_night.md) | c07_l25c_a1、f25c_a1 以及补测。手离弦后，同一把黑色四弦贝斯仍被演奏架托着。 | 收起床后的沙发前。床尾放临时演奏架。贝斯横向斜置，琴身画左、琴颈画右。琴身、琴颈各有一道托槽，画面不见人也不见窗。 | [JPG](../../assets/backgrounds/bg_1704_bass_night.jpg) · [WebP](../../assets/backgrounds/bg_1704_bass_night.webp) |
| [格洛克希娅 · 让它停](requests/cg_grok_frets.md) | c07_f28c_x_04、x_05，友谊线上沙发边学按弦。没坐上沙发前不用。 | 从男主角视角低头看向左手的贝斯琴颈。格洛克希娅蹲下来，在他身旁看他的手指搭在最粗弦上。 | [JPG](../../assets/cg/cg_grok_frets.jpg) · [WebP](../../assets/cg/cg_grok_frets.webp) |
| [沈浔 · 树下那盏灯](requests/cg_deepseek_treetops.md) | 卖掉旧屋且已经搬家后 c06_n852 至 n855。仍住 1704 时保留十七楼俯看的 cg_deepseek_downstairs。 | 在新租住处窗前，视线低一些，隔着近树枝杈顺人行道望向八十米外一盏摊灯。蓝影一手电话一手挥得很高。 | [JPG](../../assets/cg/cg_deepseek_treetops.jpg) · [WebP](../../assets/cg/cg_deepseek_treetops.webp) |
| [格洛克希娅 · 第五小节](requests/cg_grok_count_in.md) | c07_l25c_a_03、f25c_a_03，停供后重新来到演奏架前。选择以后再试或补测时只有她确实在弹才用。 | 琴颈不动。她从架后低头看琴弦，双手准备，一边看向正在数拍的人。 | [JPG](../../assets/cg/cg_grok_count_in.jpg) · [WebP](../../assets/cg/cg_grok_count_in.webp) |
| [租处窗台 · 八个杯印](requests/bg_rental_rings_day.md) | 已交钥匙后 c06_sat_after 回家。未搬家仍是 1704 窗台。 | 窄桌右边的低窗台，外面树叶与邻居窗子。八个干掉的水圈。 | [JPG](../../assets/backgrounds/bg_rental_rings_day.jpg) · [WebP](../../assets/backgrounds/bg_rental_rings_day.webp) |
| [周六 · 多赚二十分钟](requests/bg_eatery_afternoon.md) | c06_n782 至 sat_stamp2 或 sat_early2。从试茶摊去吃饭，两条住房线共用。 | 在街口一家小吃店临窗的桌前，下午两碗冒热气的米饭。窗外只有街景。沈浔坐在对面。 | [JPG](../../assets/backgrounds/bg_eatery_afternoon.jpg) · [WebP](../../assets/backgrounds/bg_eatery_afternoon.webp) |
| [刚搬来 · 冰箱](requests/bg_rental_fridge_night.md) | c11_b17_join 已经搬进新家。旧居仍在时不出现。 | 正对新冰箱。朴素奶白色单门小冰箱放在租处料理区附近。新家的米棕瓷砖、封边、平直冷暖光。门板正对镜头，门上无器物，留白可叠七张新家愿望卡。 | [JPG](../../assets/backgrounds/bg_rental_fridge_night.jpg) · [WebP](../../assets/backgrounds/bg_rental_fridge_night.webp) |
| [十秒 · 先摆好椅子](requests/bg_cafe_chairs_dusk.md) | c05_ls023 在窗廊旁摆好藤椅、等你启动定时相机。只用于选了补拍合照的路线。 | 沿用最终照片的构图，左边靠近门口的两把藤椅间暂空出一人肩宽。原夕阳、绿窗、蓝紫绣球。 | [JPG](../../assets/backgrounds/bg_cafe_chairs_dusk.jpg) · [WebP](../../assets/backgrounds/bg_cafe_chairs_dusk.webp) |
| [十秒 · 假装各看各的](requests/cg_gemini_timer.md) | c05_ls024 快门前两秒。到举书笑场、快门声响才显示 cg_gemini_window。 | 男主举书挡脸，双星绫坐直了，眼睛看向他。椅子还隔着一段距离。 | [JPG](../../assets/cg/cg_gemini_timer.jpg) · [WebP](../../assets/cg/cg_gemini_timer.webp) |

## 人物入场

许可信号和本人的出现分开。沿用主屏上边缘，桌前才有灯，声先于人时灯可留在空屏上。入场时从文字里的应允位置算起。旁人在原先位置等，缺席的人不由画面补齐。缩放、隐藏控件、选择、跳字、读档以本拍结果为准。详见[出窗](requests/ui_web_permission.md)及[镜头表](../../scripts/performance/shots.json)。

## 拍照和纪念品

- 只在选了补拍合影的来路出现[窗廊十秒](requests/ui_web_timer.md)。空椅之间有间距，最后两秒书已经举起来。两次椅响后快门落下，椅子腿靠在了一起。[私册](requests/cg_gemini_window.md)保留这张。
- 交钥匙前只在选拍空屋时见到[玻璃倒影](requests/ui_web_reflection.md)。小图位于旧窗的一格里。新家继续拍，外面没有十七层的景色。捡红袜的路线不出现任一张照片。
- [冰箱七张卡](requests/ui_web_wishes.md)共用折扇排法，位置以冰箱门为准。只看正面的人见不到背后的字。搬家后换顶上那张晚霞。

## 复拍配方

复拍时先选本节的实景和人物，统一规格与单镜头说明连用。引用已完成的照片时，保留正在用的美术档，仅作为下一幅的定位。

Landscape 16:9 full bleed production illustration, 1920x1080 composition. Single image for our original contemporary Chinese urban romance visual novel. Match these exact licensed project references. Fine warm colored lineart, crisp cels plus delicate hand-painted background brush work, subtle small highlights, polished high-end anime theatrical film frame. Keep the bottom quarter visually quiet for game text, which we add later. No titles, UI, numbers, logos, labels, watermarks, borders or legible text.

### 那只杯子朝上 · `bg_1704_amber_night`

定位参考 `bg_1704_seven_cups_night`。

Precise change to the first reference, camera, perspective, lighting and materials locked. This is one horizontal row of EXACTLY SEVEN CERAMIC OBJECTS on the same kitchen counter with the original handles, as seen from table height. The amber small cup needs to move to the far right of the row. The other six must now be UPSIDE DOWN with rims resting directly flat on the wood, their circular pale foot rings showing. The six INVERTED cups and mugs are rinsed, a few clean little water drops. From LEFT to RIGHT: (1) dark bottle green inverted mug, (2) lavender inverted mug, (3) sky blue inverted mug with tiny white whale upside down, (4) dusty pink inverted mug, (5) small pale mint inverted teacup, (6) tall reddish terra cotta orange inverted mug. Small space to (7) ONLY the small golden amber teacup on the far right is STANDING UPRIGHT with its empty, damp interior visible, handle right. All on the same level and visible. No sauces, no saucers, no steam, no people, no extra cups. Keep perspective and shape of each vessel, tabletop, lines left and right and colors of original kitchen unchanged.

### 沥干了第七只 · `bg_1704_cups_closed_night`

定位参考 `bg_1704_amber_night`。

Time passes in the EXACT SAME 16:9 game still. Only ONE change: finally, turn the single short GOLDEN AMBER teacup on the extreme RIGHT upside down, rim down on wood, glazed foot ring visible at its top. Preserve its golden hue and its size. Its handle can point the same way, but must clearly be inverted. Now absolutely EVERY CUP IS UPSIDE DOWN. Leave the rest untouched! Do not move the other six inverted cups. Same count, seven cups, same positions, sizes, shapes, colors, light, water drops on the kitchen counter, no people or additions.

### 双星绫 · 跑慢一点 · `cg_gemini_lookback`

定位参考 `bg_cafe_glazing_dusk`、`cg_gemini_window`、`gemini_base_v1`。

Reverse angle looking down this exact sidewalk beside the cafe window from image 1 at sunset. A lovely spontaneous, romantic anime cut in motion. The young grown woman from images 2 and 3, 23 years old, the ONLY person in view, is running AWAY from us, slowly, light on her toes, then looking BACK over her near shoulder with a carefree laughing, blushing smile AT THE VIEWER. A mischievous invitation to catch her. Exact original character of #3, midnight violet furry ears, fluttering long lavender-blue twin ponytails, double 4-point stars on her temple at image RIGHT, heterochromia: image LEFT iris violet, RIGHT iris bright blue. Keep the same white and purple long sleeved cropped sailor jacket with gold piping, prism-edged pleated violet skirt, dark stockings, purple boots. Her shoulders and arms have a soft natural jogging swing, one hand putting a flyaway strand back behind her ear as she looks around, both arms fully covered in the white striped cuffs sleeves, upright posture, photographed at eye level. Not looking up under clothes. Large airy medium-full figure, head center x=52% y=28%, eyes level, occupy much of frame from top of ears to knees. Sunlit green hydrangea planters, same dark pine painted multiple glass shop windows and cafe receding along the LEFT, tree shadows cast on brick walkway on RIGHT, low honey light, delicate glints in the glass. Do not draw any second person, text, glass reflections of people, bags or cameras. Just one girl, no man, no chairs.

### 文印窗口 · 晚霞 · `bg_copyshop_dusk`

定位参考 `bg_copyshop_day`、`bg_overpass_dusk`。

Image 1 is our copy shop at the foot of the stairs on the day before. Change ONLY the time and lighting to match the peach-orange, dusky pink city sunset and low amber light from image 2. Do not move camera, printer, cabinets, aluminum glass windows with green canvas awning, sidewalk, highway rail or trees. Keep exact composition and line drawing. Light the glass and paper with patches of warm amber light filtered through tree leaves. Golden rim on high-rise buildings, purple shade on the ground outside. Indoor fluorescent panel lights on. No blue daylight. No people. No text.

### 格洛克希娅 · 马路对面 · `cg_grok_across`

定位参考 `bg_crossing_dusk`、`grok_base_v1`、`grok_casual_v1`。

Preserve the entire street with its sidewalk and crosswalk from reference 1 precisely. Add ONE human girl to the FAR SIDE OF THE STREET, on the sidewalk in front of the baker’s green windows, centered horizontally, standing near the end of the zebra crossing far away. We see her full head-to-toe figure, including shoes, feet at 54 PERCENT of the image height, tip of head at about 28 percent. Realistic distance, about a quarter of the image height. She has recognized us from across the street and is waving an arm ABOVE HER HEAD at us with an open palm and a bright playful smile, body leaning sideways so we notice her. Her identity is the same original 23-year-old anime woman as in reference 2, adult, golden blond high twin ponytails with hot pink ends and two small black and red horns, two small pink leathery wings, pointed ears, crimson eyes. Costume MUST BE EXACT street outfit in ref THREE: casual black jacket with red piping, black top and high waisted baggy black CARGO TROUSERS to her ankles, dark casual shoes. ABSOLUTELY NO AXE, NO weapon or other person, no cars. Backlit by the warm sunset. Keep her small, NO women on this side, foreground is empty asphalt and the wide zebra crossing going all the way to the opposite sidewalk. Respect perspective and lens.

### 天将黑 · `bg_building_lobby_dusk`

定位参考 `bg_building_lobby_night`、`bg_building_lobby_day`。

Time of day and lighting only. The front of this exact entrance just after the sun has slipped below the horizon, in the very last light of day, BETWEEN reference 2 daylight and ref 1 night. Keep the perspective, tree trunks, glass door heights, windows, bronze handles, hydrangeas, plaques in precisely the same positions as #1. Rosy lilac twilight, apricot reflections in the glass and the upper leaves of the tree. Last pink light touches the wall. Outdoor wall lights just switched on, golden lights in lobby on, pavement and tree shadows soft blue. Not bright daytime or full night. No people.

### 货车后视镜 · `bg_van_day`

定位参考 `bg_crossing_day`、`bg_overpass_dusk`。

A new shot in the same city block with Chinese plane trees, low futuristic viaduct and office buildings as references 1 and 2. First person near a side window of a little box delivery van in motion, looking out from the passenger cab. In the lower LEFT foreground, see just the dark rounded high side mirror on a sturdy stalk, reflecting a very narrow strip of the white cargo box and golden trees receding behind, not a driver. A thin strip of dark charcoal door and rubber window trim across bottom, dark pillar toward left. HIGH PRIORITY: through broad clear side window a long row of beautiful Chinese parasol / PLANE TREES, distinctive mottled peeling pale bark and golden yellow late autumn foliage filling the sky along the bright leafy viaduct. Going past the science park in DAYLIGHT. Lower highway railing in motion, very subtle horizontal blur along bottom third. Only a thin layer of reflections. Foreground interior dark, golden sun scattered through the yellow canopy, a distant few modern Chinese blue office buildings visible. Quiet sense of leaving home, clear autumn daylight. No human characters or body parts at all. No shop fronts or subway signs. No steering wheel, sunshade at top, dashboard or skyline from high above. No text or numbers.

### 徽章下还有一行 · `bg_sandbox_grok_folio`

定位参考 `bg_sandbox_grok_livehouse`。

Point of view looking straight DOWN at the same single old book now opened on the same worn honey brown wooden corner of the bar beneath hot pink neon light. Almost overhead close-up, a gentle 4 degree tilt. Filling the LEFT 70% of the frame from top to bottom, in strong focus, there is ONE worn old paperback novel splayed open on the bar, really a double page spread. The far left page of the book is partially cropped at the LEFT frame edge. The right-hand facing page is entirely visible and ENORMOUS, center-left on screen, its inner edge at 10 percent of the image width and its right edge at 63 percent of image width. It has ragged worn edges, slightly curved top and bottom, aged creamy honey ivory paper, visible dark navy cover underneath at the edge. Faint horizontal rows of unreadably tiny grey dashes representing old printed lines in the UPPER 25 PERCENT ONLY. Absolutely blank golden ivory paper in the entire lower three quarters of the facing page, for us to typeset this scene later. No markings, NO GOLD BADGE OR CLIP OR BOOKMARK on the paper (designed as its own separate cutout later), no diagrams, no visible characters, NO LEGIBLE TEXT OR LETTERS. Folded and nicked lower right corner. On rightmost side of image show the diagonal pink neon-reflecting edge of wood bar and hazy pink concrete floor. No people, hands, glasses, other books or objects.

### 沈浔 · 也有你的份 · `cg_deepseek_porridge`

定位参考 `bg_building_lift_night`、`deepseek_base_v1`、`deepseek_emptyhand_v1`。

One warm, funny romantic moment in the familiar apartment ELEVATOR from first reference. Use images 2 and 3 for our character, Shen Xun, a petite adult woman in her exact navy buttoned maid dress and white ruffle apron, long dark blue hair fading to sea blue, single curved ahoge, translucent head fins, white frill headband, large blue whale tail, notebook and blue pen. Remove bowl completely. First person boyfriend viewpoint, clearly TWO DIFFERENT PEOPLE ARE SHARING THE LOAD. The central subject is a single domed LIDDED ivory enamel STOCK POT of hot congee with a small cobalt knob and a blue rim. It has exactly TWO matching horizontal loop HANDLES, one on the far left and one on the far right. A little wisp of steam escapes the lid and curls up. Show a close view slightly from above. At the viewer left, the young adult man is only visible as his one hand rising from the lower LEFT corner wrapping through the LEFT handle from above. At picture RIGHT the young woman facing us holds ONLY THE RIGHT handle in one hand with a folded cream tea towel, her other hand out of frame. She is peeking over the pot, leaning in from picture right to talk directly to us, eyes gentle and earnest, lips parted animatedly, lightly flushed by steam. A human moment, we feel the weight they share. Place both handles at 54 percent frame height, allow good separation of both grips and the pot lid. The pot seen from above has elliptical rim and lid. Behind them softly out of focus: the two bronze elevator doors and two small buttons to the left. Golden elevator ceiling light, soft pool of warmth on her face. Clear correct fingers and gestures. NO more hands, signs, trays, no bowls or phones, no floating props.

### 沈浔 · 差半句 · `cg_deepseek_nap`

定位参考 `bg_1704_table_day`、`deepseek_base_v1`、`deepseek_emptyhand_v1`。

Illustrate a beautiful sleepy closeup based on room in image 1 and Shen Xun image 2 and image 3. Bright delicate early Monday morning sunlight from LEFT. Same two small framed paintings far left, slate blue sofa cushions, little white lamp to right, no window. Bring camera much closer and lower to wood table surface, almost level. Our adult woman, still in the EXACT navy and white maid dress with white ruffled hairband, translucent pale blue FIN ear ornaments, long dark blue hair with fine periwinkle tips, white ribbon and ONE slim curved strand hanging over her head. NO rice bowl, no chopsticks. Seen intimately from across the table: she has nodded off, laying her head ON her crossed forearms on this wood table. One cheek squished softly against her sleeve, lips faintly parted as though mumbling in her sleep, both eyes peacefully CLOSED, long lashes. The sunlight illuminates one cheek and her drooping ahoge. A quiet funny moment in the morning, not posed. Make the face large and central and charming, readable against the sofa. The blue whale tail is UNDER the table so not visible here. No other people or props. Keep the entire head, hands and arms above lower quarter, the bottom is plain tabletop with dappled sun.

### 白璃 · 第三页 · `cg_chatgpt_asleep`

定位参考 `bg_desk_midnight`、`chatgpt_base_v1`、`chatgpt_casual_v1`。

Use image 1 as location, images 2 and 3 as character references. Candid quiet late-night close-up by her boyfriend from the black mesh chair beside the desk, looking to his LEFT at the young woman ASLEEP on a honey colored walnut dining chair next to his. We see the black mesh armrest of HIS chair in foreground and a blurred corner of an open well worn paperback. No man in frame. Middle distance, adult woman from images 2 and 3 in the warm casual outfit from image 3 ONLY: ribbed high-neck emerald green dress, cream cable knit open cardigan with two slim green stripes at each cuff and along the edge. Ivory twirled horns, pearl long hair fading to mint on the ends. Her eyes are fully closed, long lashes, dreamy delicate smile, head leaning back and a little sideways on her chair, hands relaxed in her lap. Cardigan loosely slipping off one shoulder but still modestly covered by green knit. The tip of her slender scaly white dragon tail loosely hooked over his black armrest in the foreground. A tender, restful image with a lovely warm halo from the desk lamp. Background seen obliquely, faces the shelves on LEFT solid wall of reference, only the familiar yellow anglepoise light, a little trailing pothos and a few books, and the corner of a tall dark monitor behind at RIGHT edge. Do not include the window, any skylines or any other furniture. Thin amber highlights, dramatic quiet indigo shadows, art-directed layers of depth, full face and both horns in top 60%. No white lab coat or lab uniform. No bowl. No other person.

### 沈浔 · 往下看 · `cg_deepseek_downstairs`

定位参考 `bg_eighty_steps_night`、`cg_deepseek_eighty_metres`、`deepseek_base_v1`、`bg_1704_window_night`。

Redraw the attached location as seen from A MUCH HIGHER WIDER VIEWPOINT. The separation in floors is CRITICAL. Extreme long shot looking FAR DOWNWARD from the 17th floor apartment. Move the camera UP by ~40 metres and PULL WAY BACK, the girl's figure and the little lit stall should be LESS THAN HALF their size in the reference, tiny, surrounded by NEW surroundings. Strong plunging top-down perspective. It should feel like looking down at a miniature world. Show a much longer span of the same pedestrian lane diagonally from top left to lower right with many glowing street lamps receding. See the ROOFS of low-rise apartment buildings in the lower front corners with warm rectangles of light coming out of the windows far below the camera. See the TOPS of the many big tree canopies studded with little firefly pools of light. See the roof of the stall, and the tops of the street lamps. The street and canopies and rooftops FILL the entire frame, no sky or horizon. Keep a tiny sliver of the dark out of focus apartment window frame on far left edge. Tiny warm spot on the brightly lit pavement just off center at x=48% y=43%: the ONE woman from reference, standing in the pool of orange light and facing up towards us, white frilled headpiece, long indigo hair, navy and white apron, aqua whale tail, small offwhite tote, one hand at her ear holding the smartphone, her OTHER hand held up high waving at us. She MUST be very small about 7 percent frame height, a little blue shadow with an outstretched waving hand and a long cast shadow in the warm light. Quiet intimacy. No other people. Keep the painterly theatrical anime quality and rich dappled lighting, golden halos vs deep midnight blue shadows.

### 沈浔 · 六个字 · `cg_deepseek_answer`

定位参考 `bg_desk_midnight`、`deepseek_bowl_v1`、`deepseek_base_v1`。

An intimate CLOSEUP insert looking down at the reddish brown polished walnut desktop of reference 1 from a very steep near overhead angle in the warm light of the yellow lamp on the LEFT, subtle cool light from right. Far top edge a sliver of the original white keyboard beyond focus. At x=26% y=42%, a single EMPTY SMALL INVERTED simple rice bowl placed upside down with rim flat on table and base foot ring at top. Use the exact white porcelain rice bowl with cobalt wave rim and a blue whale from reference 2 and 3, but INVERTED, so whale is upside down! To its RIGHT is the focus: a single beautiful unlined warm white long landscape RECTANGULAR STRIP of paper, horizontal, slightly curled at edge, blank surface. It lies with all four corners visible, at x=64% y=44%, width 48% of image and height 27% of the frame. Clean soft shadows. No text anywhere on paper, no doodles or patterns. No other items on this portion of the desk. No person, hands, computer screens, lamps, chopsticks or food.

### 文具店 · 两种纸色 · `bg_stationery_day`

定位参考 `bg_copyshop_day`。

An independent small Chinese STATIONERY SHOP near the same street as the print shop reference. Daylight filters through leaves at left, fresh late summer. At customer eye level from just inside. Close-up focus on a simple blond wood sales countertop. At its center, side by side, two simple opened samples of A4 printing paper just placed there by the shopkeeper: two clearly different piles of loose BLANK sheets, one WARM IVORY cream and one BRIGHT COOL WHITE. They fill the horizontal middle third of the composition, beautiful sharp paper edges. A few metal binder clips aside. Background has shelves of neatly organized colorful folders, blue and green pen pots, pencils, sketchbooks and colored paper. Pale sage green and natural wood, little brass bell on counter to one side. Facing into the stationery store, no printing machines, no computer, no road visible. Absolutely empty, no hands, people or silhouettes. All blank.

### 巷口 · 鲜虾干贝粥 · `bg_claypot_dusk`

定位参考 `bg_wonton_order_night`、`bg_fried_noodles_dusk`。

A cozy little congee shop stall in a narrow pedestrian alley, under a faded ochre tile canopy in the blue-orange dusk. Same neighborhood and quality as both images, but NOT those stalls. Intimate view from just outside the open window. A row of small bulbous dark ochre and black clay casserole bowls with lids on an old steel burner. Center and slightly left, one open pot with its round clay lid set aside. Steaming white rice porridge with pink shrimp, white scallops and a sprinkle of minced chives. In the warmly lit shop behind, immaculate green and ivory square tiles, plates and more clay pots on wooden shelves, bamboo scoops. Narrow rightmost slice shows fading orange sky, branches and rooftops across a quiet alley with a few facade lanterns, no bridges or transit structures. Let steam curl up from the porridge in amber light. Beautiful tactile glazes. No people or hands, no menu, no writing, no wok or boiling metal pot.

### 窗帘拉严 · 夜 · `bg_desk_curtain_night`

定位参考 `bg_desk_midnight`。

This is a LOCAL EDIT to the FIRST reference, maintain exact composition shot positions geometry proportions of everything to the pixel as far as possible. Change ONLY the night skyline and glass on the RIGHT side behind the computer to full-height CLOSED heavy muted slate blue grey fabric curtains. Their close vertical folded pleats also extend right behind the top right corner of the larger monitor. ABSOLUTELY NO GLASS OR EXTERIOR VISIBLE. The small aqua handheld console and the black hinged soldering arm on the sill stay IN FRONT OF THE CURTAIN, intact. Same left yellow task lamp, plants, keyboard, PC, dark blank navy screens, thin black bezels, webcam, table and chair. No other changes. No character or people. NIGHT, keep original lamp lit and same pools of amber task lighting, a dim soft blue reflection across the curtain folds.

### 窗帘拉严 · 早上 · `bg_desk_curtain_day`

定位参考 `bg_desk_day`。

Local lighting edit, preserve the absolute scale perspective and placement of the FIRST image down to each detail: original double monitor arrangement, desk, camera, plants, unlit yellow lamp, PC, keyboard, blank monitors, solder iron, teal handheld. Daylight around the edges. Change ONLY the window on the right. Follow image 2 exactly for the curtains: dusky slate blue gray pleated full HEIGHT heavy curtains, drawn in front of the city view BEHIND the teal handheld console and soldering arm, both stay visible. No scenery, lights off on desk, NO artificial lights or any other people or changes. Curtain completely CLOSED. Broad daylight diffused by the curtain, a few glowing pleats. Everything still visible in calm luminous muted morning blue color. No visible view of the city, no gaps, no direct sunlight or hard shadows.

### 桌角那道光 · `bg_desk_curtain_slit`

定位参考 `bg_desk_day`。

Local lighting edit, preserve the absolute scale perspective and placement of the FIRST image down to each detail: original double monitor arrangement, desk, camera, plants, unlit yellow lamp, PC, keyboard, blank monitors, solder iron, teal handheld. Daylight around the edges. Change ONLY the window on the right. Follow image 2 exactly for the curtains: dusky slate blue gray pleated full HEIGHT heavy curtains, drawn in front of the city view BEHIND the teal handheld console and soldering arm, both stay visible. No scenery, lights off on desk, NO artificial lights or any other people or changes. Early morning, a thin VERTICAL SLIT of brilliant soft gold sunshine (about 2 percent of the entire image width) between two sections of the heavy closed curtains on the RIGHT at x=81 percent. Its NARROW warm beam slants from right to left onto one brown kraft paper A4 folder lying on the RIGHT corner of the wooden table, just to right of mouse. Beautiful dust motes in the beam. No sunlight elsewhere. The paper folder is closed, unmarked, entirely visible, without writing, lying flat on the wood.

### 沈浔 · 锅烫，小心手 · `cg_deepseek_hot`

定位参考 `cg_deepseek_porridge`、`deepseek_base_v1`。

Direct edit of image 1, an exact animation match cut. Image 2 for ID only. Keep both grips, both people, the same woman, hairband, steam, ivory big enamel pot with blue lidded rim AND its left and right handles, identical hands, man only seen through his left forearm and the bronze lift set. Change ONE thing: as she cries out about how hot the pot is, she glances DOWN in alarm toward the PLAYER’S hand on the left handle. Both eyes open wide in surprise, pupils directed down-left at the hand. Eyebrows lifted, lips open in a startled small O, concerned, not smiling. She pulls the pot 8 percent of the image width to the right and away from the viewer, stretching his arm a bit. Keep both hands correctly on the grips. Widen the framing a tiny bit to show the whole curve of the long delicate strand above her head, both hands on handles above 65 percent of frame. No added props or people, NO sweat drops, no graphic symbols.

### 沈浔 · 哪儿押韵了 · `cg_deepseek_one_eye`

定位参考 `cg_deepseek_nap`、`deepseek_base_v1`。

EXTREMELY FAITHFUL local facial edit of picture 1. Keep exact same composition, expression otherwise, head, dress, hair, folds, hand positions, crossed arms, lighting, background, face proportions. Picture 2 for blue eye & character design only. The ONLY change is that she cracks one of her eyes OPEN, the larger one on picture RIGHT, just halfway, and looks straight at the viewer with her one clear lovely blue iris while keeping the OTHER eye squeezed SHUT. Her lips part in an amused crooked half-smile as she hears a terrible joke. Drowsy playful teasing. NO upward head motion, no other changes.

### 白璃 · 拢好开衫 · `cg_chatgpt_cardigan`

定位参考 `cg_chatgpt_asleep`、`chatgpt_casual_v1`。

LOCAL EDIT of picture 1. Keep the EXACT same framing, scene, tail and character from image 1. The man has just finished tucking her into her cardigan. Change ONLY the SHOULDER of her cream cable knit cardigan at picture right: pull it up high, the cream knitted cardigan now ENTIRELY COVERS her shoulder and upper arm, right to the side of her neck. Maintain the same beautiful braid-knit wool texture and two slim dark green stitched stripes as image 2. She is still sleeping with both eyes closed. No hands except her own, completely relaxed. The monitor has been switched off. Background slightly dimmer with only the golden lamp on the left. No new props. Preserve the exact linework, highlights, camera, shadows.

### 小租处 · 水池边 · `bg_rental_counter_night`

定位参考 `bg_rental_counter_day`、`bg_rental_table_night`。

Wide horizontal field of view looking straight at the same little rental house kitchenette in reference 1, later at NIGHT, same subtle color style and nighttime light as second picture. Move the camera about one meter back and a little to the right to include adjacent little sink and tap. This is the SAME wall of creamy white square tiles with the same simple thin beechwood shelf for white ceramics. On counter in left half, same portable black single induction hob at far LEFT with single EMPTY skillet and wooden spatula (NO egg), then the small jade teal kettle with curved wicker handle. In right half of the picture in the continuation of the same narrow blond wood counter is a small clean rectangular brushed steel sink with high curved mixer tap. Between stove and sink a small plain chopping board with several fresh thin stalks of scallions with roots on them. A simple light blue dish towel. Tiny economical home. Warm low-key cozy amber light from top LEFT, moody blue shadows, soft gradients. Night, no sunlight, no windows, no people, no extra cabinets, no bowls of food or rice. Quiet uncluttered.

### 他的麦关了 · `bg_1704_pillow_phone`

定位参考 `bg_1704_pillow_day`。

A faithful LOCAL object insertion EDIT to this EXACT pillow and books shot. Place ONE small graphite black smartphone in a simple dark navy rubber case, lying FACE DOWN, directly on the blue bedding near the pillow edge, just to right of center at x=53%, y=53%. Its back facing the viewer, two small round black camera lenses in one corner. Its long axis gently diagonal, slight fabric indentation, realistic soft cast shadow. Only one phone with dark back, no logos, no charger, no screen, the phone is still face DOWN. A small warm slanting strip of light grazes it from the upper left, seen through a narrow gap in curtains off-camera. The early morning lighting, the pillow and headboard, the books on the left and the entire room are otherwise IDENTICAL to reference. Quiet, somewhat dim and sleepy. NO other props, no hands or people.

### 琴还在原处 · `bg_1704_bass_night`

定位参考 `bg_1704_lounge_night`、`grok_bass_v1`。

Edit FIRST image, preserve EXACT wall above the blue couch, lighting, oak side table with the softly glowing table lamp on RIGHT, two dark blue paintings high on the LEFT, trailing plant on the right, view at about standing chest height. Add only the following in the FOREGROUND directly in front of the sofa. A full length professional MATTE BLACK FOUR STRING ELECTRIC BASS GUITAR, precise copy of guitar in reference 2, with silver metal components. Nobody in room. Display the guitar HORIZONTALLY as a musician would play at standing height, bass body on the LEFT at x=29% and y=53%, the long fretted neck rising in a shallow diagonal up to the headstock at RIGHT x=86%, y=22%, 4 silver tuning keys on the same edge. The whole instrument fills 80% of frame width, four strings pass from the chrome bridge over two slender dark rectangular pickups and along the straight dark maple fretboard. This bass is held up by a special black steel hands-free PLAYING STAND. Two sturdy black metal poles rise from below frame, with two small rubber padded U-shaped cradles: one at lower left supporting the bottom of bass body, one at upper right supporting the middle of the long neck. The two supports are distinct and BOTH touch the bottom edge of the guitar. One black instrument cable plugs into socket low on the body and hangs down. No strap or case. No person, NO girl, NO horns or wings. No text. It matters that there is NO ONE behind the bass. Delicate warm lamp reflections on the black satin lacquer and silver strings. Focus on the bass, room softly blurred.

### 格洛克希娅 · 让它停 · `cg_grok_frets`

定位参考 `bg_1704_lounge_night`、`grok_base_v1`、`grok_bass_v1`。

Original romantic POV from the couch in picture 1, looking down obliquely across the bassist’s own left hand as a friend teaches him at home. Warm gentle tungsten glow from RIGHT. A CLOSE DETAIL of the dark fretted maple neck of a BLACK FOUR STRING ELECTRIC BASS crossing the foreground diagonally from lower RIGHT to upper LEFT, exactly FOUR taut parallel bright metallic strings, the top one thickest, just the long fretted fingerboard visible, the body and headstock extend out of frame. In the center-left, one bare adult man’s LEFT hand gently wrapped round the neck from below, palm on back of neck, four fingers loose, their tips LIGHTLY touching the strings on top to mute them, thumb hidden behind neck. The rest of the man is invisible. Our character from 2 and 3, the adult woman with long high twin ponytails golden blonde ending neon pink, two tiny red and black devil horns, red eyes and small dark bat wings in her exact black punk biker jacket is crouching down at our knee level beyond the neck at right, her chin resting on ONE black nail polished fist, looking intently down-left at the finger placement, eyebrows lifted, a caring, instructive little half smile, expression softer than the references. Her FACE fills much of the right top half, eyes clearly watching the man’s finger tips. The only hands visible are his on the neck of the instrument and her chin resting on her own curled fist, well separated, correct anatomy. No other instrument or person, absolutely NO weapon or axe. Softly blurred flooring and a sliver of the blue cushion at the bottom. No window, no city, no furniture in the distance.

### 沈浔 · 树下那盏灯 · `cg_deepseek_treetops`

定位参考 `bg_rental_lobby_night`、`cg_deepseek_downstairs`、`deepseek_base_v1`、`bg_rental_desk_powered_night`。

Preserve this image’s exact character, outfit, gesture, window, colors and luminosity, only CHANGE DISTANCE AND EYE LEVEL. Correct the perspective. Our eye is much further from the single woman in blue and HIGHER UP, at a third floor window 10 metres off the ground, looking down at a much smaller version of the exact same tiny woman under warm orange lights in the distance. Camera elevated so we see more rooftops of the kiosk, NOT at human eye height. We see the tops of the street lamps. She and the street food kiosk must both be MOVED AWAY from the viewer a long distance, far down the lane, size of both decreased to 50% of present size, in a pool of amber light, surrounded by lots of paving stones, gently bathed in amber light. Still keep her at x 60%, y 48%, with her same arm raised high, other hand at ear as she looks up. Her canvas bag, white frilled maid apron, flared blue whale tail, lovely blue hair and shape of white hairband still readable, but seen at a distance. Tall trees and leafy branches right outside the window in the near foreground. In the foreground keep the creamy beige curtain on the left and the light gray metal window frame on the right. Preserve blue indigo sky glow with no visible sky and warm amber lighting. No other people, no city skyline or bridges, no text.

### 格洛克希娅 · 第五小节 · `cg_grok_count_in`

定位参考 `bg_1704_bass_night`、`grok_base_v1`、`grok_bass_v1`。

This is a STRICT matching edit on the FIRST image. A locked camera foreground insertion. Keep the precise composition, dimensions, all colors, background, furniture, bass support structure and particularly the exact placement of the FOUR-string matte BLACK ELECTRIC BASS, four silver keys. It is resting on the same stands, both black supports remain visible in exactly their original position. Add ONLY our adult woman from 2 and 3 exactly matching face, red eyes, black-and-red horns, black studded ribbons on big blonde twin ponytails turning vibrant pink at tips, little dark bat wings, black punk biker jacket with rolled red cuffs and open neckline over black crop top marked with a weathered gray X, black shorts, silver chains, bracelets, dark maroon nails. NO weapons. No strap around shoulder. She is leaning in from DIRECTLY BEHIND the bass, standing between sofa and bass looking at the viewer from over the strings with a very focused, almost serious expression of anticipation, eyes lively, the ghost of a small hopeful smile. Woman’s FACE at x=43% y=24%, make sure her eyes and her caring look are clear. Tilt head slightly to avoid horns cropped at top. She is a professional musician getting ready to play an instant after we count her in. Her RIGHT hand hangs down from LEFT side of image ready to pluck the bass, index and middle fingertips just touching the strings over two pickups near the body of guitar. Her LEFT hand at x=65% of image reaches from below around the neck, loose fingers over the fretboard. Five correct and elegant digits on each hand. Match her scale to the instrument in image 3. No second bass. Absolutely preserve the stands and render the four strings clearly. Warm amber light from picture right. No microphone.

### 租处窗台 · 八个杯印 · `bg_rental_rings_day`

定位参考 `bg_rental_desk_powered_day`、`bg_1704_rings_day`。

Insert shot of the window sill on the RIGHT of the single desk in the FIRST reference, late afternoon. The camera has moved in close and looks down slightly onto the warm stone-white window ledge at 30 degrees. A few folds of that same pale beige curtain on the far left, same grey aluminum frame across the top, close softly defocused green broad leaves and a nearby beige building visible out the glass in warm hazy light. The desk is out of frame. MAIN SUBJECT: exactly EIGHT transparent, dry whitish water rings left from the bottoms of eight cups that have just been taken away, irregular interrupted outlines, subtle sunlight glint. EIGHT TOTAL simple circles in TWO ROWS OF FOUR as in image 2, all readable and taking up about two thirds of the width and y=20 to 62 percent of the screen. One ring is a little larger and the rest all the same. Image 2 is for the ring size and spacing ONLY. The window sill is completely BARE except for those eight ring-shaped water stains: no actual cups, no computer, no game console, no lamp, no soldering iron, no brush, no keyboard. Pale cream wall fills lower quarter. Soft dappled warm green-gold late daylight, hand-painted textures and restrained simple cel shadows, understated visual storytelling.

### 周六 · 多赚二十分钟 · `bg_eatery_afternoon`

定位参考 `bg_noodle_shop_night`、`bg_claypot_dusk`。

Contemporary cozy modest Chinese rice eatery at the corner of a small side street on a SUNNY EARLY AFTERNOON, same neighborhood as the other similar shops in these references but bright daylight. Seated diner's point of view from across a small table facing the seat opposite. Empty warm honey wooden dining table across the entire LOWER 42% of frame, straight back edge level at y=58%. Two steaming porcelain white bowls filled with fluffy white rice, one left x=24% and one right x=75%, set on opposite sides of the table with a little blue patterned rim and two neat pairs of plain dark wooden chopsticks on ceramic rests. One little sharing dish of home-cooked food in between. Make both rice bowls distinct at y=61%. Behind, empty low wooden chair at middle, empty tiled floor and a cozy casual local restaurant interior and a window through which the quiet warm tree lined street of eastern China can be seen with striped awnings and shafts of sunlight. Simple box of paper napkins and two condiment jars on the sill far left. No utensils in rice, no people, no phones, no writing, no soup or noodles, no alcohol. Romantic low-key mood of late lunch for two, gorgeous quiet warm detail, subtle steam. The center BEHIND the far edge of the table will be covered by a character portrait later. Keep it simple.

### 刚搬来 · 冰箱 · `bg_rental_fridge_night`

定位参考 `bg_rental_counter_night`、`bg_rental_table_night`。

Create an EMPTY new background for the same house in references 1 and 2. The camera has moved just to the side of the counter and stepped close to a rental apartment refrigerator. EXTREME CLOSE-UP, completely head-on, straight on, front view, flat elevation of the clean plain vintage warm ivory painted steel upper door of a modest refrigerator. It takes up about 68% of the canvas width, from x=16% to x=84%, from just beyond the TOP edge of the frame to the bottom. Subtle rolled edge and a thin bevel on both sides at most. NO HANDLE ACROSS THE DOOR. No writing, pictures, magnets, notes, drawings, logos, buttons, characters, food or other objects on the broad empty door. Reserve all this flat ivory area strictly empty for the game to place its seven paper cards there. To the right rear beyond its edge, a narrow view of the muted brown tiled kitchen and edge of the floating wooden shelf with two cream mugs in reference 1, on left a sliver of dark beige wall. Single warm tungsten lamp off-screen to the left, soft reflected glow on aged enamel, cool blue-grey cast shadow to the right, quiet night, domestic small rental apartment. No windows visible. Same palette, cel-shaded details and gentle brushwork as reference 1 kitchen.

### 十秒 · 先摆好椅子 · `bg_cafe_chairs_dusk`

定位参考 `cg_gemini_window`、`bg_cafe_glazing_dusk`。

This is a precise scene edit to the FIRST reference image. It is the SAME PLACE with THE EXACT SAME CAMERA and glowing golden evening light. ERASE BOTH people completely along with their clothing, shoes, book, hands. Redraw the TWO now EMPTY golden honey wicker chairs seen in image 1 as two individual single-person rattan chairs, same design with rounded arch wicker backs, curved armrests, four legs each, sitting facing the camera. Slide the left one to the left by 8% of frame width, the right one to the right by 8%, to create a very clear GAP of about one adult shoulder-width of bare pavement separating them. Center each at x=29% and x=66%. Soft dappled leaf shadows cast on warm sunlit pavement, chair feet at 71% frame height well above the bottom quarter. Absolutely NO people anywhere, no extras, no book. Retain the shape of the green-framed glass facade, door and flowers. Image 2 is just a background reference. No additional furniture.

### 十秒 · 假装各看各的 · `cg_gemini_timer`

定位参考 `cg_gemini_window`、`player_base_v1`。

Image 1 is a photo taken at a romantic coffee shop. Draw the preceding instant of the SAME COMPOSITION. Show this SAME duo in the SAME dusk light, same poses of legs, same clothes and golden wicker chairs, EVERYTHING in the same place EXCEPT: 1. Slide BOTH CHAIRS apart a little, with their seated occupants. The chair legs are NOT touching yet, leave a slim gap of warm pavement, at least 9% of the entire image width between chairs. Make sure legs and shoes are still fully visible. 2. The young man at left is turned subtly AWAY from her to his left toward the doorway, hiding behind the SAME sea-green paperback in his hands. Slender body, gray T shirt, one stray cowlick. His face is entirely concealed by the book, keep ALL his eyes, mouth, facial details HIDDEN by the paperback. He does NOT wear glasses. 3. The long purple-haired cat-eared woman at right in her white-violet fantasy dress and purple boots is seated very upright, both hands daintily holding the armrests as if to scoot the chair, trying ever so hard to look innocent and casual. Her head turned to screen RIGHT facing the sunset, her face in three quarter view with her pretty violet eyes OPEN and looking sideways toward him out of the corner of her eye, a tiny closed mouth smile. Keep all the intricate costume and hair details. First image governs all background and character look. Perspective, angle, distance exactly locked to shot one. The sky's golden light reflected in the cafe windows. No graphic overlay.
