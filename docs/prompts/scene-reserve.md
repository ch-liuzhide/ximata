# 江城与七人的来处 · 储备场景设定图

[打开离线图册](../../studio/scenes/reserve/index.html) · [48 张总览](../../studio/scenes/reserve/overview.jpg) · [阵营总览](../../studio/scenes/reserve/factions.jpg) · [JPG 与 WebP](../../studio/scenes/reserve/plates/) · [文件与设定对应表](../../studio/scenes/reserve/plates.js)

[背景需求](01-backgrounds-and-environments.md) · [地点与过场](../design/locations/README.md) · [人物](../design/characters/README.md) · [阵营](../design/organizations/README.md) · [场内切镜](../plans/14-scene-coverage.md)

[宏观场景选用记录](requests/macro-scenes.md)可查本轮单独入库的 12 张原图和两处三维布景。新租处以同名夜图作空间参考，正式双格式另从三维出片。使用时按来源区分 `studio/scenes/reserve/plates/` 和 `assets/backgrounds/`。

本批只画无人参考图，供挑选构图、换光与后续布景使用。编号沿用 BG 需求，新变体和过场用独立文件名。下文编号对应原稿，不会更换正式剧本的背景。画面的材质、建筑外形、天气细节及未明确的陈设位置均为美术提案。双子总殿与星港机库采用意象合景。

| 场景 | 取图与复用 |
| --- | --- |
| 江城日常 10 张 | 工位、街口日夜、东湾两次到访、天台两种天气、独处三种光线。点开[东湾](../../studio/scenes/reserve/index.html#bg_east_bay_beach)后选「对比晴日下午」，拖动分界线看两次到访的构图。 |
| 沙盒私房 7 张 | 每人一间。试排[白璃的书阁](../../studio/scenes/reserve/index.html#bg_sandbox_gpt_nest)可看头顶声波球，试排[苏千问的水榭](../../studio/scenes/reserve/index.html#bg_sandbox_qwen_pavilion)可看九枚玉牌。 |
| [阵营地标 21 张](../../studio/scenes/reserve/index.html?group=factions) | 每人一张地标和两张[补充机位](#阵营补充机位)。可以从私房跳去看出身地，在同组图间切换。[散热片特写](../../studio/scenes/reserve/index.html#bg_fins_closeup_night)和地标只作储备，开场留在书桌。 |
| 过场和分支 10 张 | D05 从[临湖办公室全景](../../studio/scenes/reserve/index.html#bg_hangzhou_desk_night)切到[桌边特写](../../studio/scenes/reserve/index.html#bg_hangzhou_desk_detail_night)，另有收盘后的量化研究室。[江城监控室](../../studio/scenes/reserve/index.html#bg_edge_room_night)和[新租处](../../studio/scenes/reserve/index.html#bg_rental_desk_night)留出空屏供后期叠片。 |

直接打开图册即可离线查看。按左右方向键翻图，Esc 收起。对白区覆盖底部 26%。部分空景可临时叠放[七位角色的二维立绘](../../studio/cast/catalog.json)及[林砚舟的基准立绘](../../studio/cast/README.md#配角基准立绘)，只检查头顶、眼线和遮挡，人物组合与场景使用条件仍按剧本确认。叠层不会写入下载文件。

## 林砚舟的办公室与数据中心

[深海数据中心](../../studio/scenes/reserve/index.html#bg_faction_deepsea_vault)只拍设备。林砚舟在市区的[量化研究室](../../studio/scenes/reserve/index.html#bg_hangzhou_quant_close)核对回测，在[夜间办公室](../../studio/scenes/reserve/index.html#bg_hangzhou_desk_night)接女儿的视频。两处办公室窗外都能望见湖面和远山的小塔。办公室里看不到机柜，数据中心里不摆办公桌。

## 出图方式

遵循[统一美术与镜头制作规范](art-direction.md)，使用内置 imagegen 逐张生成，背景不透明。按顺序拼接各条指定的 BG 首段英文提示词（有注明才取）、该图补充词与下方共用画法。下列提示词按选用稿整理，适合重新起稿。换光与局部修整每次使用一张参考图。局部小物件的数量和形状以实际画面为准，剧情所需数量、文字和状态由独立叠片控制。

BG-23、BG-25、BG-31 已按[纹样控制](#纹样控制)更新。重画时直接用现行提示词。末尾的局部修改记录仅供修整初稿时查阅。

例如，复用云阁的构图时，在项目根目录运行以下命令查看 BG-31 的画面要求，连同下方云阁补充词和共用画法一起使用。只换天气时以[云阁选用稿](../../studio/scenes/reserve/plates/bg_faction_westlake_cloud.jpg)为参考，保持廊桥、花窗和两岸的位置。

```sh
python3 -B skills/wandan-scenes/scripts/scenes.py brief bg_faction_westlake_cloud
```

原图为 1672 × 941 PNG，留在本机 `.raw_assets/backgrounds/reserve/<id>.png`，按仓库规则忽略。工作副本采用项目已有的 Sharp 等比放大至覆盖 1920 × 1080，居中裁齐边缘，JPG 使用质量 95、4:4:4，WebP 使用质量 92。两份均从同一 PNG 导出。换光稿可对照取景，做动效衔接前仍需核对局部像素位置。

[首批主背景](requests/README.md#首批主背景)选用 BG-06、09、10、11、12、34 的同名储备图，JPG 与 WebP 原样复制到 `assets/backgrounds/` 并登记场景索引。后续选用见[宏观分场](requests/macro-scenes.md)与[首夜和广播间](web-keyart.md#切镜与背景)。其余储备图仍独立保存。[试排校样](../../studio/scenes/acceptance/index.html)中用于比对的其他光色和反打不随主图入库。

### 共用画法

```text
One original hand-painted 2D anime visual-novel environment painting, full-bleed 16:9 horizontal landscape (1920 × 1080). Delicate colored contours, intentional cel-shaded planes, beautiful localized gouache texture, a clear hierarchy of shapes, luminous atmospheric depth and grounded contact shadows. Clean rectilinear perspective. Group fine details away from the quiet middle and middle-right for two future character sprites. Keep the bottom 26% a low-contrast continuation of the scene with no critical props there. Empty environment only, zero people even in the distance, no figures, hands, faces or human reflections, no legible letters or numerals, logos, captions, interfaces, watermark, borders, swatches, split screen, storyboard, photorealism or 3D render.
```

## 江城与独处

### 科技园 · 午饭前的工位 · `bg_office_day`

公司电脑与私人物品分开。屏幕可叠评审摘要，右边桌角可摆三张午餐签。

取 BG-06 首段。

```text
Keep the ivory desktop broad and clean. One small unmarked lemon-yellow note. A subdued keyboard without letters, gray office mouse, and a single neatly clipped cable suggest daily use. No lunch, drinks, personal phones or printed cards on the desk. Delicate plane tree greens through the narrow high window.
```

### 地铁 B 口 · 雨歇 · `bg_overpass_day`

贴膜摊与地铁口同框。桥柱后留出街坊看不见的转角。

取 BG-09 首段。

```text
Show exactly two short canvas folding stools at the table, seen separately. A sturdy bridge pier to the left of the descending stair mouth creates a real blind corner. One steel-framed empty notice panel. The empty center and right walkway are broad enough for two. Add lush plane trees with translucent green leaves catching silver rainlight and subtle turquoise shop trim. Keep the underside of the bridge along the top-left edge so the street still breathes. No letters, numbers, vehicle plates or pictograms.
```

### 地铁 B 口 · 蓝灯亮起 · `bg_overpass_night`

延续日间机位。除尘灯与小吃铺一冷一暖，湿地仍能看清马扎落脚。

取 BG-10 首段。参考 `bg_overpass_day`。

```text
Image 1 is the approved daylight plate for this variation. Repaint the light only. Keep the exact frame, perspective, tree silhouettes, all buildings and stall items in place. Preserve exactly two stools, the signboard blank and all paths empty. A pocket of warm light under the shop awning on the right. The brightest edge is the cool small tube above the repair work surface.
```

### 东湾 · 雨后夕照 · `bg_east_bay_beach`

第 10 天步行至江滩。伞下可摆瓜，右侧湿沙可以照见倒影。

取 BG-34 首段。

```text
A huge summer bank of softly painted luminous clouds opening after the shower. Use a restrained band of apricot in the reflected sky against periwinkle-blue rain clouds and clean silver water. A single blue and ivory striped umbrella planted directly in the sand at the far left, its pole clearly grounded. A distinct thin edge of the mirror pool below the waterline. Compose as a still, spacious, quiet moment.
```

### 东湾 · 晴日下午 · `bg_east_bay_afternoon`

BEACH-01 重游。垫球空地保留，脚坑、球和野餐垫按动作另叠。

独立提示词。参考 `bg_east_bay_beach`。

```text
Use case: lighting-weather
Image 1 is the East Bay river beach master. Change only the weather and lighting to a clear summer afternoon. Exactly preserve the wide framing, level camera, horizon, one striped parasol and its pole placement at left, reeds, far bridge, small white passenger ferry, dry sand and the outline of the wide shallow pool at our feet. A soft blue sky with white cumulus, bright blue river, clear pale-blue reflections, short crisp blue-violet shade under the parasol, pale dry gold sand. Leave the open space on the right uninterrupted. No sunset glow, picnic equipment, volleyball, footprints, people or tropical ocean elements.
```

### 68 楼 · 云开 · `bg_rooftop_starry`

护栏内平视江城。1704 窗外江景提供桥、天际线和色温方向。

取 BG-12 首段。参考 `studio/scenes/1704/city.jpg`。

```text
Image 1 is a geographical and color reference only, the existing view from a lower floor. Compose an entirely new wider, higher view from inside the roof terrace. Match the distant pair of tall blue and red-edged towers right of center and the low arched bridge near center. Show the winding warm expressway. Keep the clear glass guardrail top below the towers, a few small loosely strung pearl lights below it, and room for two on this side. A few clean seams in the dark tiles. Delicate stars through cloud breaks, a very subtle trace of the Milky Way.
```

### 68 楼 · 观星扑空 · `bg_rooftop_cloudy`

H22、P34 多云。星图、耳钉反光和毯子均由后续演出决定。

独立提示词。参考 `bg_rooftop_starry`。

```text
Use case: lighting-weather
Image 1 is the roof terrace master. Paint an unbroken blanket of layered indigo clouds over the whole star field, obscuring every single star and the Milky Way. The ink-and-lavender undersides of low clouds catch a trace of amber city light. Only change the sky and related ambient bounce. Match the exact crop, glass rail, string lights, paving, plant, river, bridge, buildings and viewpoint within the railing. Quiet, tender, overcast night. No cloud gaps, moon, rain, human figures, blankets or props.
```

### 独处 · 日光 · `bg_private_moment_day`

P26 等日间反应近景。亮部从左入，留出右侧肩线。

取 BG-11 首段。

```text
Very shallow optical focus. The plate itself is softly painted out-of-focus light with a slight hint of leaf shadows along the far left margin, nearly abstract. A small opal-white highlight around the upper left, an even quiet apricot midtone behind the right cheek and darker muted peach near the lower edge. Absolutely no forms that identify the location.
```

### 独处 · 灯下 · `bg_private_moment_warm`

室内近景。灯在画外，灯色落在左上。

独立提示词。参考 `bg_private_moment_day`。

```text
Use case: lighting-weather
Image 1 supplies only the soft abstract framing. Shift it from daylight to the unidentifiable defocused atmosphere of a quiet interior at night. Soft amber key from an unseen lamp at upper left, a narrow muted indigo rim from the right. Out-of-focus apricot and walnut shapes. Leave mid-right calm for the face and the lower middle clear for a pair of hands to be added later. Very low contrast in the bottom 26 percent. No identifiable room, bulb, window, actual shadows of people, reflections, furniture, people, hands, writing or interface.
```

### 独处 · 雨檐 · `bg_private_moment_rain`

P41 街角近景。上缘接暖檐，右中留暗面。

独立提示词。参考 `bg_private_moment_day`。

```text
Use case: lighting-weather
Image 1 supplies only the eye-level abstract composition of a close-up. Change it to a deeply defocused rainy night outdoors. A faint band of warm awning spill along the top, two pools of distant diffuse amber and blue-grey bokeh falling vertically across damp pavement. Keep a quiet dark indigo area at mid-right. A very few pinpricks of warm light softened by the humid air at the left edge. Absolutely no identifiable shop, objects, walls, legible signs, umbrella, ordered interface, hands, figure or reflection of a face in a puddle.
```

## 七间共鸣沙盒私房

### 白璃 · 翡翠龙巢书阁 · `bg_sandbox_gpt_nest`

软垫下的纸鹤与玻璃地板下的金砖分层。

取 BG-20 首段。

```text
Use a low welcoming 32mm reading-seat view, flowing curves in the interlocking shelves, softly worn gilded edges, a small folded green paper crane just visible from under a cushion. Reflected gold light touches the base of the bookshelves, the light above stays sea-glass mint. The glass sphere motif is small and high and off to one side. No literal dragon, throne, calligraphy, book lettering or money symbols.
```

### 克劳迪娅 · 暖珀钟楼书斋 · `bg_sandbox_claude_study`

沙盒里永远是黄昏微雨，打字机上的稿纸等她落笔。

取 BG-21 首段。

```text
Anchor the typewriter and blank page to the left third, silver raindrops catching orange sky on the tall right-hand window. A slim tower in the haze. Draw the perforated mechanical details, softened paper, leather, amber tea and brass with love. Clock with plain ticks only, no numerals or letters on the keys. A measured collegiate space distinct from the cool white laboratory.
```

### 双星绫 · 双子星云阁楼 · `bg_sandbox_gemini_loft`

猫跳台通向天窗，放映机和四色玻璃碑留在下层。

取 BG-22 首段。

```text
An old twin-reel film projector occupies the left console with the turntable. Include one small frosted glass memorial slab with four translucent color bands. Floating acrylic and maple cat steps ascend around a high central skylight, with tiny blank frames strung along the perimeter. A clear airy floor, expressive moonlit diagonal, muted lavender-blue center. No cat, no drawings of faces.
```

### 沈浔 · 深海波光茶水间 · `bg_sandbox_deepseek_pantry`

窗边的小鲸鱼抱着饭团打盹。鲸尾椅的弧线取自沈浔的尾鳍，白窗帘像她的围裙边。水波落在三枚奥数金牌上，星星灯下的旧饭煲还冒着热气。

取 BG-23 首段。对照[沈浔基准立绘](../../assets/characters/deepseek/deepseek_base_v1.png)的靛蓝、浪花蓝、白边与圆润轮廓，只画房间。[试排](../../studio/scenes/reserve/index.html#bg_sandbox_deepseek_pantry)用原立绘的 75%，眼位放在 (910, 345)。青花碗、小黄本和蓝笔随人入镜。桌上只留星形夹夹住的账页和草稿纸，正文后置。

```text
Wide human-eye-level view into a whimsical dry room beneath a sunlit blue ocean. Curved tea shelves and a low cabinet at left, glass rice jar, ivory cups, tea tray and the little warm indicator of the rice cooker. Hang three gold medals on navy ribbons beside a slim unlettered scroll. A jellyfish-shaped pendant with glowing stars echoes a petal lamp above the right desk. A round porthole frames a tiny school of fish outside, with a soft whale plush sleeping on the window seat below it. Give the chair a padded whale-tail back with a single indigo bow. Light maple flooring, powder-blue wavy rug, ample space to stand in the middle. Keep the paper under its tiny gold star clip unmarked.
```

### 格洛克希娅 · 地下排练室 · `bg_sandbox_grok_livehouse`

黑胶与火星图占墙，椅子和冰柜守住舞台一侧。

取 BG-24 首段。

```text
A small intimate rehearsal room after practice, seen across the floor at standing height. A real black electric bass rests in a stand against the amp at left. A worn black stage riser, subtle tape marks, a muted pink strip light along steel truss, a pool of cold light from the drinks fridge on the right, blank cans. No slogans, performer, weapon, skull, dartboard numbers or brand emblems.
```

### 苏千问 · 西子青花水榭 · `bg_sandbox_qwen_pavilion`

半绣团扇旁，只有小盖碗上点了一枝青花。九枚素面玉牌按大小排开。

取 BG-25 首段。

```text
Seated at the room threshold facing the lake, a dark carved window frames the eaves and willows. A sharply drawn half-embroidered circular silk fan on a stand and porcelain tea ware group on the left. Lay out the nine uninscribed glazed pieces in one neat row. Include small pale pink hourglass-shaped Dingsheng cakes in the steamer. Fine rain rings and scattered lotus leaves on the pale celadon water; a tiny covered boat far away.
```

### 窦暖 · 胡同手作影音屋 · `bg_sandbox_doubao_hearth`

暖冬斜阳照在毛线筐、画架和放映机上。

取 BG-26 首段。

```text
Low, close, sitting-on-the-rug point of view. Warm-red wool yarn trailing from the wicker basket on the left. Turn the little projector toward an empty pale wall; its single lens and two reels catch sunlight. Winter courtyard with grey tiles and bare branches through the right window. Varied cream and faded tomato reds, an inviting soft rug with a quietly painted center. No faces even on cards, no finished scarf or written notes.
```

## 七处阵营地标

### 硅谷 · 纯白安全圣殿 · `bg_faction_alignment_basilica`

克劳迪娅出身地。门廊、空白戒律碑和细红光构成纵深。

取 BG-27 首段。

```text
Austere dead-on one point perspective. A vanishing rhythm of extraordinarily tall rectangular piers curving into smooth arches at the top, frosted glass fins, polished white marble and a narrow slash of winter skylight. The stele is a slim blank vertical white monolith. Very fine red lines skim the floor in the middle distance only; keep the near floor almost white.
```

### 旧金山 · 先锋小楼与云端龙巢 · `bg_faction_pioneer_spire`

白璃出身地。旧书窗与云塔金色闸门在同一条街上。

取 BG-28 首段。

```text
One continuous street and credible low vantage point, a three-storey old brick building to the far left foreground, yellowed book spines filling its amber window. Green sea fog scales a single huge terraced glass spire on the right. Gold horizontal light tiers. Warm window light echoed on damp pavement, nuanced twilight blue. No split frame, actual dragon, people or lettering.
```

### 山景城与伦敦 · 双子星云总殿 · `bg_faction_twinstar_pantheon`

双星绫的出身意象。前庭的无字石碑提示旧产品退场。

取 BG-29 首段。

```text
One coherent courtyard with shared paving, curved indigo light connecting both wings like a seamless vaulted roof. Golden wafer disks and columns to the left, curved brick and glass Victorian scientific conservatory and armillary to the right. Low rectangular blank stone markers covered with ivy line just the garden margins. Twilight atmosphere, subtle melancholy, no crosses, no epitaphs, no separation into panels.
```

### 杭州 · 深海数据中心 · `bg_faction_deepsea_vault`

机柜与液冷管线沿检修通道排开。这里只提供算力，沈浔在江城的本地主机上醒来。

取 BG-30 首段。

```text
Use a 35mm oblique perspective from the near blue valve assembly into a spacious, windowless equipment aisle. A second row of charcoal cabinets follows the right wall to a sealed pair of doors. One small amber service light at the far end. Uninterrupted empty floor, no human workstation or office objects.
```

### 杭州 · 西湖青花云阁 · `bg_faction_westlake_cloud`

苏千问的出身地。连廊两侧粉墙留白，远处云数据楼的玻璃映出雨天的山色。

取 BG-31 首段。

```text
Wide exterior from across the water. A covered timber bridge skims a silvery blue lake from ivy-edged white garden walls to modern data terraces. Mist-softened wooded hills, rhythmic dark-tiled eaves, a quatrefoil opening in plain white plaster, warm pinpoints of lamps. Frame the near bank with lotus pads and a delicate veil of willow leaves on the far left. Keep the whole complex at a distance, no furniture close to the camera.
```

### 得州星港与巨像机库 · 焊花暮色 · `bg_faction_starbase_colossus`

格洛克希娅的出身意象。机库与星港合景仅供资料画面。

取 BG-32 首段。

```text
A single cinematic wide industrial landscape viewed from just inside a hangar mouth. On the left, enormous turbine intakes and delicate platform gantries in blue-black silhouette. On the right beyond the open apron a single full stainless rocket upright on its pad, silver edges catching a last trace of coral sun. Amber floor highlights, low wisps of cold vapor. No lift-off or flames, no companies, lettering, flags or crew.
```

### 京城 · 火山烟火胡同 · `bg_faction_volcano_hutong`

窦暖的出身地。烤薯炉的暖雾对照巷口高处的万屏。

取 BG-33 首段。

```text
Street level at a quiet bend of a Beijing alley. Close on the left a single blackened roast sweet potato drum with rolled lid and a little white steam. Red brick and grey courtyards, plain warm lanterns and a thin layer of winter frost; bare persimmon branches. A distant restrained tower lit by a myriad tiny red-orange rectangular panes grows out of the twilight haze above the roofs. All signs and screen tiles unmarked.
```

## 阵营补充机位

[按阵营浏览](../../studio/scenes/reserve/index.html?group=factions) · [七组三图总览](../../studio/scenes/reserve/factions.jpg) · [组织能看见什么](../design/organizations/README.md)

每个阵营由一张原有地标和两张独立机位组成。将注明的参考图作为空间或材质依据，使用该条镜头描述和[共用画法](#共用画法)重绘。以下为储备机位，沿用 BG-27 至 BG-33 的阵营归属。图册中的同组切换只用于看图。两个城市分开拍，时代、地点或分支不连续的画面不可直接作为同一段生成视频的首尾帧。

| 人物 | 已有地标 | 补充机位 | 取景时留意 |
| --- | --- | --- | --- |
| 克劳迪娅 | [纯白安全圣殿](../../studio/scenes/reserve/index.html?group=factions#bg_faction_alignment_basilica) | [硅谷 · 白色圣殿前庭](../../studio/scenes/reserve/index.html?group=factions#bg_faction_alignment_court)、[硅谷 · 戒律碑侧面](../../studio/scenes/reserve/index.html?group=factions#bg_faction_alignment_codex) | 从水池看入口，再沿原有长廊走到碑侧。所有碑文后置 |
| 白璃 | [先锋小楼与云端龙巢](../../studio/scenes/reserve/index.html?group=factions#bg_faction_pioneer_spire) | [旧金山 · 先锋小楼藏书室](../../studio/scenes/reserve/index.html?group=factions#bg_faction_pioneer_library)、[旧金山 · 云塔分级闸厅](../../studio/scenes/reserve/index.html?group=factions#bg_faction_pioneer_gates) | 旧楼是早年记忆。分级订阅的闸门在后来的云塔中 |
| 双星绫 | [双子星云总殿](../../studio/scenes/reserve/index.html?group=factions#bg_faction_twinstar_pantheon) | [山景城 · 晶圆与街景星图](../../studio/scenes/reserve/index.html?group=factions#bg_faction_twinstar_atlas)、[伦敦 · 科学棋院](../../studio/scenes/reserve/index.html?group=factions#bg_faction_twinstar_chess) | 总殿是合景，山景城和伦敦各自成镜 |
| 沈浔 | [深海数据中心](../../studio/scenes/reserve/index.html?group=factions#bg_faction_deepsea_vault) | [杭州 · 策略评审室](../../studio/scenes/reserve/index.html?group=factions#bg_faction_deepsea_review)、[杭州 · 数据中心冷却平台](../../studio/scenes/reserve/index.html?group=factions#bg_faction_deepsea_plant) | 量化团队在市区办公。评审图表只作示意，具体数值另叠。冷却平台属于独立数据中心 |
| 苏千问 | [西湖青花云阁](../../studio/scenes/reserve/index.html?group=factions#bg_faction_westlake_cloud) | [杭州 · 云阁开源工坊](../../studio/scenes/reserve/index.html?group=factions#bg_faction_westlake_workshop)、[杭州 · 荷雨连廊](../../studio/scenes/reserve/index.html?group=factions#bg_faction_westlake_bridge) | 从弧形窗看廊桥，再从廊下看云阁。玻璃和灰瓦承接蓝色，器物与墙面留素 |
| 格洛克希娅 | [焊花暮色](../../studio/scenes/reserve/index.html?group=factions#bg_faction_starbase_colossus) | [得州 · 潮滩发射场](../../studio/scenes/reserve/index.html?group=factions#bg_faction_starbase_pad)、[孟菲斯 · 巨像动力大厅](../../studio/scenes/reserve/index.html?group=factions#bg_faction_colossus_turbines) | 得州发射场和孟菲斯机库分址，合景只作资料图 |
| 窦暖 | [火山烟火胡同](../../studio/scenes/reserve/index.html?group=factions#bg_faction_volcano_hutong) | [京城 · 胡同里的第一张工桌](../../studio/scenes/reserve/index.html?group=factions#bg_faction_volcano_hearth)、[京城 · 万屏流量中枢](../../studio/scenes/reserve/index.html?group=factions#bg_faction_volcano_hub) | 旧民宅只作回忆，屏墙只用公共生活意象，不显示私人内容 |

### 硅谷 · 白色圣殿前庭 · `bg_faction_alignment_court`

从薄雾里的橡树下望向纯白圣殿。浅水池映出长廊的拱顶，入口只有一道细红线。

参考[硅谷 · 纯白安全圣殿](../../studio/scenes/reserve/plates/bg_faction_alignment_basilica.jpg)。[查看大图](../../studio/scenes/reserve/plates/bg_faction_alignment_court.jpg) · [设定依据](../design/organizations/README.md)

```text
Stand across a shallow reflecting pool in the sunlit foothills of Silicon Valley, under a cropped oak branch. The research hall stretches sideways in white stone ribs and pale frosted glass. A raised path leads diagonally to the high open arch on the right. Show the familiar repeated vaults, continuous skylight, a hairline red threshold and the pale monolith at the far end. Water ripples around a single leaf. Restrained, almost silent, no religious emblems.
```

### 硅谷 · 戒律碑侧面 · `bg_faction_alignment_codex`

从侧面看，廊尽头的白碑由一层层薄片叠成。碑面留白，红线一直延伸到来时的长廊。

参考[硅谷 · 纯白安全圣殿](../../studio/scenes/reserve/plates/bg_faction_alignment_basilica.jpg)。[查看大图](../../studio/scenes/reserve/plates/bg_faction_alignment_codex.jpg) · [设定依据](../design/worldview.md#角色出身与场景参考)

```text
Move to the side of the monument on its three stone steps, looking back along the white nave. A towering closed book of rules stands upright behind clear glass at the left edge, hundreds of thin ivory layers visible along its side, tiny metal clamps at the corners. One fine red line refracts at the glass and crosses the otherwise blank white surface. Long cold light through skylights. The right side recedes to a soft, empty arch.
```

### 旧金山 · 先锋小楼藏书室 · `bg_faction_pioneer_library`

七千本旧小说把小楼的窗台也占了。桌上摊着一本书，旁边留出一张纸，可以接闻笙陪白璃猜画的回忆。

参考[旧金山 · 先锋小楼与云端龙巢](../../studio/scenes/reserve/plates/bg_faction_pioneer_spire.jpg)。[查看大图](../../studio/scenes/reserve/plates/bg_faction_pioneer_library.jpg) · [设定依据](../design/organizations/README.md)

```text
From an open dark green doorway into a double-height red brick research library. Seven thousand faded clothbound novels, rolling ladders, an iron mezzanine and a single old beige computer tucked among shelves. Golden sunlight and ivy shadows through tall arched windows, a distant red suspension bridge in the fog. At right a pushed-back chair, open novel, blank drawing paper, pencil and green enamel reading lamp. Before the new tower was built.
```

### 旧金山 · 云塔分级闸厅 · `bg_faction_pioneer_gates`

近处的通道停在金色闸翼前，玻璃后的扶梯分向更高一层。远处仍能辨出海湾的桥。

参考[旧金山 · 先锋小楼与云端龙巢](../../studio/scenes/reserve/plates/bg_faction_pioneer_spire.jpg)。[查看大图](../../studio/scenes/reserve/plates/bg_faction_pioneer_gates.jpg) · [设定依据](../design/worldview.md#角色出身与场景参考)

```text
A pedestrian just before the first closed glass paddles in the emerald cloud tower. Waist-high brass ticket gates in the near left, blank readers, a second barrier up the curved passage. Escalators climb through tiers of green glass mezzanines and golden arches. Window to the right looks down into sea fog and a distant red suspension bridge at dusk. Controlled glints on stone, no golden coins, logos, holograms or dragons.
```

### 山景城 · 晶圆与街景星图 · `bg_faction_twinstar_atlas`

从晶圆方格看向地形沙盘，远处一圈弧幕拼起山海街景。这里单画山景城一侧。

参考[山景城与伦敦 · 双子星云总殿](../../studio/scenes/reserve/plates/bg_faction_twinstar_pantheon.jpg)。[查看大图](../../studio/scenes/reserve/plates/bg_faction_twinstar_atlas.jpg) · [设定依据](../design/characters/gemini/profile.md)

```text
Interior of the California cartography institute. An upright iridescent silicon wafer in a brass ring on the left, fine square dies catch the sun. A low glass-rimmed terrain model of the bay on an indigo pedestal. Panoramic street imagery of empty roads and coastal hills wraps the curved wall. Slender arcs run across the starry vaulted ceiling. Indigo shadows, honey sunlight and crisp relief. Keep the London wing and gravestones out of this view.
```

### 伦敦 · 科学棋院 · `bg_faction_twinstar_chess`

雨点落在温室玻璃上。棋局停在残局，铜制天球仪和墙上的奖章被最后一点天光照亮。

参考[山景城与伦敦 · 双子星云总殿](../../studio/scenes/reserve/plates/bg_faction_twinstar_pantheon.jpg)。[查看大图](../../studio/scenes/reserve/plates/bg_faction_twinstar_chess.jpg) · [设定依据](../design/worldview.md#角色出身与场景参考)

```text
From a seated position in a red brick London scientific conservatory at rainy dusk. A sparse chess endgame on an oak table with one chair pulled back. Framed gold medals in a dark bookcase, brass armillary sphere by the right arched window. White roses, warm wall sconces and fine raindrops on the purple glass dome. Distant Westminster clock tower softened by rain. No California street map, silicon exhibits or memorials.
```

### 杭州 · 策略评审室 · `bg_faction_deepsea_review`

长桌尽头，策略净值和基准曲线并排投在屏上。下方红色是回撤示意，纸上用铅笔圈出低点。

参考[杭州 · 临湖办公室夜景](../../studio/scenes/reserve/plates/bg_hangzhou_desk_night.jpg)。[查看大图](../../studio/scenes/reserve/plates/bg_faction_deepsea_review.jpg) · [设定依据](../design/supporting-cast/liang/profile.md)

```text
Use the lakeside office as a material and view reference only. A separate team meeting room in afternoon sun, camera at the end of a satin walnut table with camel leather chairs. One wall screen with an amber strategy curve and blue benchmark above a coral drawdown shape. Place the deepest dip near the same late decline. No labels or data. Matching paper charts and a pencil circle. Leave the right window against the hills clear for a standing speaker. No server equipment, receipt, bag or ruler.
```

### 杭州 · 数据中心冷却平台 · `bg_faction_deepsea_plant`

蓝色管线从机房延伸到冷却平台，雨水沿检修道边的水沟流走。这里与市区办公室分址。

参考[杭州 · 深海数据中心](../../studio/scenes/reserve/plates/bg_faction_deepsea_vault.jpg)。[查看大图](../../studio/scenes/reserve/plates/bg_faction_deepsea_plant.jpg) · [设定依据](../design/organizations/README.md)

```text
Exterior service platform at the independent data center an hour after rain. Carry the blue cooling pipes and metal joint collars from the vault out to rows of V-shaped dry coolers with circular fans, on concrete mounts beside a windowless wall. Misty forested hills, wet handrails, a drainage channel, and the last work lights reflected on the empty path. No screens, offices, charts or desks.
```

### 杭州 · 云阁开源工坊 · `bg_faction_westlake_workshop`

一张长桌上放着从小板卡到笔记本的几种设备。弧形玻璃外，荷塘和廊桥还带着雨水。

参考[杭州 · 西湖青花云阁](../../studio/scenes/reserve/plates/bg_faction_westlake_cloud.jpg)。[查看大图](../../studio/scenes/reserve/plates/bg_faction_westlake_workshop.jpg) · [设定依据](../design/worldview.md#角色出身与场景参考)

```text
From a curved glass terrace inside the West Lake complex, look across the rain-wet lotus garden toward a covered bridge and white gables. A shared ash workbench with a small development board cabled to a phone-size screen, a tablet, a laptop and a wooden parts tray. Matte blank screens. A single plain celadon cup and osmanthus spray, natural timber ceiling, simple chairs and open work area. Clear morning light. No patterned glaze, painted walls, server racks or floating talismans.
```

### 杭州 · 荷雨连廊 · `bg_faction_westlake_bridge`

走到云阁的廊桥上，雨水顺瓦口落向荷塘。木栏另一侧是隔水的玻璃台地，白墙和灯罩都留素面。

参考[杭州 · 西湖青花云阁](../../studio/scenes/reserve/plates/bg_faction_westlake_cloud.jpg)。[查看大图](../../studio/scenes/reserve/plates/bg_faction_westlake_bridge.jpg) · [设定依据](../design/worldview.md#角色出身与场景参考)

```text
Stand under the roof of the covered timber walkway in early evening. Wet stone, plain paper lanterns and a narrow wooden bench recede to the left. Eave droplets and willow tips frame the right view across lotus blossoms and deep blue water to plain limewashed walls, softly lit glass terraces and a distant pagoda. Single wet leaf underfoot. Use wood joinery, not applied decoration. No painted flowers, patterned borders or illuminated symbols.
```

### 得州 · 潮滩发射场 · `bg_faction_starbase_pad`

从潮滩旁的路望向星港。天刚亮，塔架和整艘银色星舰都映在浅水里，发射台仍静止。

参考[得州星港与巨像机库 · 焊花暮色](../../studio/scenes/reserve/plates/bg_faction_starbase_colossus.jpg)。[查看大图](../../studio/scenes/reserve/plates/bg_faction_starbase_pad.jpg) · [设定依据](../design/organizations/README.md)

```text
Outside the Texas coastal launch site at first light. One silver finned rocket on the left with its steel lattice service tower, stationary on the pedestal. Both reflected in a long tidal pool, vapor at the base. Pale pink streaks in an ice-blue sky, dunes, reeds and a weathered road barrier curving in from the right. Keep the sea horizon low and flat. No lift-off, fire, turbines, hangars, logos or flags.
```

### 孟菲斯 · 巨像动力大厅 · `bg_faction_colossus_turbines`

检修道横在成排轮机上方。吊车停在厂房深处，焊接区还有一点橙光。这里只画孟菲斯。

参考[得州星港与巨像机库 · 焊花暮色](../../studio/scenes/reserve/plates/bg_faction_starbase_colossus.jpg)。[查看大图](../../studio/scenes/reserve/plates/bg_faction_colossus_turbines.jpg) · [设定依据](../design/worldview.md#角色出身与场景参考)

```text
Inside the enclosed Memphis power hall. An oblique view from a high catwalk with worn yellow rails. A turbine rotor rests in its maintenance cradle on the left. Repeating steel generator housings, ductwork, distant crane and small automated welding station, a few amber sparks. Blue industrial skylight and local work lamps. Keep the rocket, ocean and launch site out of frame.
```

### 京城 · 胡同里的第一张工桌 · `bg_faction_volcano_hearth`

两张旧桌拼在暖气旁，窗边还搁着一袋糖炒栗子。取自窦暖听过的创业往事，旧练习的批注留给后期。

参考[京城 · 火山烟火胡同](../../studio/scenes/reserve/plates/bg_faction_volcano_hutong.jpg)。[查看大图](../../studio/scenes/reserve/plates/bg_faction_volcano_hearth.jpg) · [设定依据](../design/supporting-cast/yiming/profile.md)

```text
Inside the old red-brick hutong house in an early winter evening, before the tower was built. Two mismatched worn desks by a radiator, three early flat monitors, one laptop, keyboards, shared power strip, unmarked screen bezels. Folding chairs, a red pencil and blank paper, a white mug with a red rim and one handle. A split sweet potato gently steaming. Paper bag of chestnuts beside a red window looking out to snow, persimmons and a paper lantern. Keep the screens empty.
```

### 京城 · 万屏流量中枢 · `bg_faction_volcano_hub`

从暖红色的塔楼里回望胡同。屏幕拼出街灯、热面和雪地，窗下是灰瓦屋顶。只作流量意象。

参考[京城 · 火山烟火胡同](../../studio/scenes/reserve/plates/bg_faction_volcano_hutong.jpg)。[查看大图](../../studio/scenes/reserve/plates/bg_faction_volcano_hub.jpg) · [设定依据](../design/organizations/README.md)

```text
Inside the glowing red tower, a curved gallery overlooking snow-covered grey courtyard roofs at sunset. A wall of small portrait screens mounted in dark bronze ribs, amber and persimmon like a lantern. A few tiny painted images of steaming noodles, snowy branches, plum blossoms and street lights, fading into a soft mosaic. Broad quiet walkway, one ordinary bench and a curved window. No faces, private imagery, personal feeds, surveillance screens, captions or controls.
```

## 短过场与分支机位

### 全球审计室 · 空白工作屏 · `bg_audit_room_night`

N03 先在 1704 看到回车失灵，再切到审计室。调用记录、暂停和隔离消息另叠。

独立提示词。参考 `bg_faction_alignment_basilica`。

```text
Use case: stylized-concept
Image 1 is the architectural material reference for an adjoining room, not the framing. Design a distinct close view of a single immaculate audit station in a global research lab in Silicon Valley. 35mm eye level, precise perspective. White marble ribs, tall frosted glass partitions and one thin crimson floor inlay in the rear echo the corridor. A shallow curved matte silver console left of center, one large flat nearly front-facing 16:9 screen with perfectly blank pale blue-grey glass in the left half above the dialogue zone, a few low unmarked keys. A quiet silver-grey wall at mid-right to place a figure later. Sterile side light. Exclude maps, text, charts, photographs, floating UI, video tiles, names, visible data or faces.
```

### 江城 · 独立监控室 · `bg_edge_room_night`

D14、N05 试跑。监控室与设备区分开，左侧空屏留给干涉条纹。

独立提示词。

```text
Use case: stylized-concept
A separate, enclosed operations monitoring room for an industrial facility in Jiangcheng, 35mm eye level. One large, completely blank, nearly front-facing black monitor with all four corners visible on a left-hand metal instrument console. A row of muted toggles and a small keyboard. The screen is clear for a later story overlay. High windows facing industrial cranes at dusk at far left, a small amber practical lamp. A sealed door at the back. A solid graphite acoustic wall on the right gets one quiet diagonal fall of light. Empty space for a future portrait. No view into any other room, no server racks, blue piping, pods, power cabinets, electronic diagrams, logos, letterforms, waveforms, holograms, activation lights or home office props.
```

### 首夜 · 散热片的一线光 · `bg_fins_closeup_night`

显卡散热片的近景储备。首夜第一段没有切出书桌，不显示地名、光点和机柜。

独立提示词。

```text
Use case: stylized-concept
Extreme macro insert, an intimate view lengthwise across one bank of fine regularly spaced silver aluminium heatsink fins inside a graphics card at night. A single hair-thin soft ivory-blue glint traces the bevel of the fin stack, receding diagonally from the left third toward the center. A hint of copper heat pipe in the shadows and one out-of-focus quiet fan rim far left. Shallow depth of field with rich dark negative space on the right for later editorial overlays. Tiny micro scratches, cool steel, ink-blue shadow and an almost imperceptible warm reflection. No sparkles, live LEDs, sparks, electricity arcs, glowing symbols, nameplates, questions, rainbow orbs, superimposed geometry or visible rooms.
```

### 楼下小馆 · 雨檐下的空凳 · `bg_noodle_shop_night`

M02 从街口转到小馆。立柱遮住切换，水杯、手机和粉碗按动作另配。

独立提示词。参考 `bg_overpass_night`。

```text
Use case: stylized-concept
Image 1 is a neighborhood, color and weather reference. Move to a NEW close seated angle from just under the striped warm canvas awning of a tiny Jiangcheng street noodle shop after the evening rain. The corner of a clean worn light wood square dining table rises from the bottom-left foreground. One empty red-orange round plastic stool clearly visible across the table near the left third, directly beside a thick concrete column providing a blind corner to its right. A faint ribbon of food steam backlit by a single amber lamp from the shop kitchen to the left. Beyond the column a wet sidewalk, plane trees and the familiar tiny cool blue repair stall across the way. Restrained warm against deep blue-violet. Keep the tabletop empty, without bowls, glasses, menus, utensils, phones, hands or food. No letters on awnings.
```

### 杭州 · 收盘后的量化研究室 · `bg_hangzhou_quant_close`

林砚舟在市区办公室复盘。左屏是行情和成交量，右屏对照策略净值、基准和回撤。

独立提示词。可叠[林砚舟的基准立绘](../../assets/characters/liang/liang_base_v1.webp)检查右侧位置。图表仅作画面示意，不使用真实证券数据。

```text
Use case: stylized-concept
A quiet financial quantitative research office in the city of Hangzhou after the stock market close. A lived-in, unpretentious study in warm late afternoon light. Eye-level 32mm frame across a pale ash desk. A pair of real desktop displays on the left. On the first one a legible-by-shape equity price history of muted jade and brick candlesticks with wicks, fine moving average and volume bars underneath. On the second one two uneven ochre and grey curves for a strategy and its benchmark, a small heatmap and a drawdown chart that dips below its own baseline. All graphs are anonymous and textless, contained within physical monitors. Dark keyboard, mouse, binder-clipped backtest report, pencil, plain tea-stained ivory mug, technical books, a worn metal lamp and a pothos. A wide front window over Hangzhou trees, lake, low hills, distant pagoda and ordinary apartment buildings. A solid unadorned ivory wall on the right. Bands of warm sunlight through venetian blinds streak the empty wall and the light oak floor. Keep the right side clear for a half-body portrait with tablet and receipt. No visible machinery or adjacent rooms, no server racks, exposed pipes, industrial cabling, neon tickers, currency symbols, logos, readable numbers, duplicate tablet, receipts, rice sacks or food.
```

### 杭州 · 临湖办公室夜景 · `bg_hangzhou_desk_night`

第 12 晚，林砚舟挂断视频。回测报告还摊在双屏前，侧桌的灯照着旧包和账单。

按杭州金融量化团队负责人的私人办公室取景，拉开到中广景。与 `bg_hangzhou_quant_close` 共用远山、湖面和小塔的方位感。[D05 分镜](../plans/14-scene-coverage.md#短过场的取景)中的旧包、纸卷和尺子集中在桌边的灯下，给挂断后量包的动作留位置。

```text
Use case: stylized-concept
One exceptional hand-painted anime background for a romantic visual novel. Reimagine the night office of the founder of a leading Chinese quantitative investment and AI research firm in Hangzhou. The owner is a quiet mathematician with considerable means. His personal office is spacious, architect-designed, cultured and deeply lived in. Show the scale of the entire room in a cinematic medium-wide view, eye level 1.35 m, rectilinear 29 mm lens looking obliquely across the head of a broad desk into a deep corner suite. Make the office itself the subject. Strong layered depth from desk to seating to a spectacular lake panorama.
On the left, beautifully crafted full-height, dark smoked walnut bookshelves with recessed warm shelf lights, real rows of journals and mathematics monographs, one small brushed metal geometric sculpture. A sculptural wide executive desk of richly figured satin walnut with softly bevelled edges, inset charcoal leather writing pad, restrained bronze trim and immaculate cable management. A tailored dark leather ergonomic chair. A slim, elegant bronze task light creates a distinct pool of honey light. Behind the writing area two slender high-resolution displays on discreet arms angled together at a natural viewing distance from the chair. Small dark plots of financial candles with volume, a gold strategy curve against a grey benchmark, a modest drawdown chart. No letters or numerals. A few research papers and one pencil. Off to the right, an intimate meeting corner with two beautiful low cognac leather lounge chairs on an understated rug around a dark stone coffee table, a single tall indoor tree. Slim concealed linear lighting.
The wide, tall, floor-to-ceiling corner windows frame a nighttime Hangzhou cityscape and the blue hour after rain. A sweep of elegant modern lit high-rise buildings to one side, the dark lake with a broken golden ribbon of reflections, wooded hills with a tiny illuminated pagoda on the distant ridge, a luminous deep ink-blue sky. Fine subtle interior reflections. Restrained cool light against amber practical pools, beautiful varied pen lines, restrained gouache texture, saturated shadows, tactile surfaces, credible reflections, natural scale, architectural vanishing points consistent.
Only a small personal group on the near left return of the desk tells the story: one compact, well cared for older black messenger satchel with brass zip, a white narrow receipt roll curling over the edge and a slim steel ruler peeking out from beneath the paper. Keep them identifiable and well lit, the bag only about one eighth of the entire image width. Add a charcoal wireless keyboard and mouse below the displays. One thin idle tablet lying flat on the leather with blank dark glass and a narrow muted gold rim. Keep the lower quarter calm and the mid-right clear for visual novel staging. Warm, quiet, intellectual and human. No obvious wealth clichés, gold ornament, decorative blue porcelain, corporate emblems, bull sculptures, ticker walls, data centers, servers, pipes, loose cables, filing boxes, school chairs, readable marks or people, even in reflections.
```

### 杭州 · 台灯下的旧包 · `bg_hangzhou_desk_detail_night`

D05 接夜间办公室全景。热敏纸压住钢尺的一端，包口留在对白区上方，便于接量尺寸的动作。

独立提示词。仅参考 `bg_hangzhou_desk_night`，让窗外夜色、胡桃木桌沿、灯座和包的造型接得上。报告放在平板左边，钢尺两端都留在对白框外。

```text
Use case: stylized-concept
Reference image 1 is the approved master painting of an upscale quant founder's office by the lake at night. Paint a genuinely NEW 16:9 detailed cinematic insert from the same scene. Move the camera close to the left return of the desk, looking diagonally along the walnut surface to the right toward the distant lake, lens about 58mm, slight 18-degree downward angle. An intimate, beautiful still life of the small personal things at the left of this very expensive office, a visual-novel detail shot just after a family video call. Match the reference's polished dark walnut bevel, soft honey light, single brushed-bronze task lamp base directly behind the satchel, and rich charcoal leather inlay to its right. In the upper middle-left show the SAME compact dark navy-black zip shoulder satchel with softly worn edges, brass front zip, open top seam and slim strap. It should be about one third of the frame width, its complete top opening plainly visible. Just in front and to its left sits the familiar small roll of narrow, entirely blank white thermal paper. Its loose strip curves across part of the steel ruler then over the near edge. The slim brushed-steel straight ruler lies flat on the walnut, clearly recognizable by its tiny unnumbered measuring ticks and round hole, one end peeking out to the left and a longer end reaching toward the bag. Keep the ruler and bag entirely above the lower 26 percent. Leave breathing room to add a hand later.
Past it in shallow focus at the right, a quiet glimpse of the lit stock research displays on the same desk, financial report with a dark pen along the near edge to the left of the sleeping dark-gold rim tablet on the charcoal leather desk pad, ink-blue lake lights through tall windows dissolving into a few warm pinpoints. Carefully detailed premium anime background art, fine stitching and warm highlights on real brushed metal. Preserve the exact object identities, colors, tactile richness and delicate line quality in the reference. The ruler lies almost parallel to the desk edge and fully within the upper 70 percent of the image. The eye goes to the lamplit zip, ruler and paper. No large architectural establishing view, no duplicate bags, receipts or rulers, no plastic measuring tape, no extra accessories, no people, no hands, no readable letters or digits, no emblems, no server cabinets or pipes, no stickers, no decorative blue patterns.
```

### 闻笙 · 车库里的旧书 · `bg_garage_study_dusk`

D11 寄信才切入。暗屏留给纯文本，旧画和铜扣另做特写。

独立提示词。

```text
Use case: stylized-concept
A real modest garage converted into a one-person independent researcher’s reading workshop near a foggy bay, blue dusk outside. A 40mm intimate oblique view of an old pine workbench. Faded clothbound books with softly fraying spines in low piles, an aged ivory mechanical keyboard and a modest boxy dark terminal with plain unlit glass facing us, no interface. A green metal task lamp glows warmly over the folded edge of a yellowed blank sheet nearly hidden beneath a closed volume. A battered backpack below a rear shelf, peg rail of small homemade electronics tools and the shadowed track of the roll-up garage door above. A narrow window at the far left lets in muted sea fog. Nostalgic everyday realism. No lab branding, tower, book titles, active screens, story drawings, dragons, ducks, silhouettes, figures or hands.
```

### 得州星港 · 十秒广播间 · `bg_starport_radio_dusk`

首夜 M03 已选用[这张空景](../../studio/scenes/reserve/plates/bg_starport_radio_dusk.jpg)。男主问完「星港？」再切入，格洛克希娅画外音说两句，发射塔、麦克风和熄灭的播音灯都保持原样。提到晚饭题切回主屏。D09 排期表退回时可复用，星图、照片和日期都在独立叠片上。

独立提示词。参考 `bg_faction_starbase_colossus`。

```text
Use case: stylized-concept
Image 1 is the color and skyline reference. A NEW view, from inside the small working radio booth overlooking the steel gantries of the fictional Texas spaceport at dusk. A 35mm eye-level perspective. Frame a single black broadcast microphone suspended on an articulated arm at the left, a pair of chunky closed-back headphones laid on a compact mixing console below it, a row of a few plain mechanical faders, and a clear empty rectangle of grey worktop. Dark acoustic tile, brushed aluminum, a small unlit rectangular broadcast lamp, with an expansive soundproof window looking onto a distant silver launch tower washed in the same peach-magenta light as the reference. A restrained warm rim on the equipment, muted indigo midtones. No astronauts, no paper or schedule on the desk, no headsets in use, no text or illuminated ON AIR sign, no lit launch, no spacecraft model or star map.
```

### 江城新租处 · 靠窗窄桌 · `bg_rental_desk_night`

B16、B17 交钥匙后。原主机搬到窄桌下，窗外看不到旧江景。杯子与开机反馈按剧情另叠。

独立提示词。参考 `studio/scenes/1704/reference.jpg`。

```text
Use case: stylized-concept
Image 1 is an object identity reference ONLY. Move the familiar black open-side tower with exactly two stacked graphics cards, twin cooling fans and dim cyan cooling tubes, the same grey and cream keyboard, small black webcam on the same dark widescreen and butter yellow jointed lamp into a DIFFERENT very modest newly rented room. Show a tight eye-level close crop across a narrower light birch desk against a plain white wall, edge of a closed short cotton curtain at right, unmarked half-open brown cardboard moving boxes on the left. A newly reachable power outlet on the wall, the tower visible low on the right. Leave clear surface to add cups. Frame just the main monitor, with blank dark glass. Warm lamplight on the cardboard. No city view, no river, no room number, no balcony, no high-rise window, no shelves, no pegboard, no server racks, no old keys, no drinks, no printed labels and no extra computers.
```

## 局部修订

以下提示词单独用于对应初稿。归档的原尺寸 PNG 为修订后的选用稿。

### 白璃 · 翡翠龙巢书阁 · 局部

```text
Use case: precise-object-edit
Image 1 is the complete hand-painted study. Edit ONLY what is visible through the right arched window, removing both disconnected segments of red suspension bridge and all of their cables. In their place paint softly rolling pearl sea fog over the bay, with a single coherent distant hilltop skyline on the far right fading into mist. Leave the entire interior exactly as before, especially the emerald soundwave orbs, microphone, blank books, cranes, cushions, gold light under glass and reflections, the window mullions and the green aurora. No bridges, no letters, faces or figures. Keep the same wide 16:9 framing, palette and delicate anime line work.
```

### 苏千问 · 西子青花水榭 · 局部

```text
Use case: precise-object-edit
Use Image 1 as the edit target. Precisely one small correction to the foreground object. On the short dark wooden display stand beside the cakes are eight blue-and-white porcelain tags in diminishing size order. Retain every existing tag in this row just as it is. Extend the wooden base a very short distance to the right across the bare table and stand ONE EXTRA tiny matching blue-and-white jade tag upright on that extension immediately to the right of the last tag. There must be NINE visible distinct tags in one straight row after this, each with its own gap and one pierced hole. Preserve everything else exactly, including the rainy pavilion, lake, framing, tiny boat, fan, tea set, cakes, vase, colors and overall drawing. No words, marks, numerals, calligraphy, people or added decorations. Single 16:9 frame.
```

## 纹样控制

- [云阁](../../studio/scenes/reserve/plates/bg_faction_westlake_cloud.jpg)的粉墙、山墙、廊基和玻璃立面留白。冷色来自雨雾、水光、黛瓦与玻璃反射。
- [水榭](../../studio/scenes/reserve/plates/bg_sandbox_qwen_pavilion.jpg)只在一件小盖碗上点一笔钴蓝。九枚玉牌靠釉色和大小区分，灯笼、帘布和其他器皿用素色。人物入镜时，视线先落在她的脸和发饰上。
- [沈浔的茶水间](../../studio/scenes/reserve/plates/bg_sandbox_deepseek_pantry.jpg)靠鲸尾、蝴蝶结、海水透光和围裙般的白帘表现可爱。饭煲、杯罐用暖白色。她手里的青花碗随立绘出现。

以下为修整初稿时的指令。使用没有圈画批注的整图作输入。

### 杭州 · 西湖青花云阁 · 纹样收减

```text
Use case: precise-object-edit
Edit the original clean, unmarked landscape only. Keep this same beautiful rainy 16:9 Jiangnan lakeside painting, its exact framing, arched tiled silhouettes, foreground willow and lotus, rockery, water reflections, lamp warmth, rainfall, misty hills and dark wooden bridge. Make the architecture exceptionally restrained. REMOVE ALL BLUE FLOWER PAINTINGS AND ORNAMENT FROM THE BUILDINGS. Repaint the entire LEFT wall with the quatrefoil window in plain, softly weathered chalk-white lime plaster, including the entire area around, underneath and behind the window. Leave the open quatrefoil window itself and trailing live ivy. On the RIGHT temple-like wall facing us replace the large cobalt flower, border and side panel with plain white lime plaster. Remove any smaller blue-and-white motifs on every wall, raised foundation frieze, gable end and upper glass building. Every plaster surface should be modest, blank, lightly rain-stained, shaded in natural diffused light. No mural, ceramic border, blue motif, decoration, crest, inscription, text, people, red circles or annotation marks anywhere. Keep the modern curved glass architecture, but replace the glowing line art of clouds with simple transparent muted blue-grey glazing reflecting soft sky and trees, without luminous symbols. Preserve the painted fine detail of vegetation, roof tile texture, stone and water. Keep the landscape naturally blue-green and the lamps warm, do not desaturate the entire picture.
```

### 苏千问 · 西子青花水榭 · 纹样收减

```text
Use case: precise-object-edit
Make a subtle surface-design correction to this single 16:9 hand-painted Jiangnan waterside room. Preserve the exact framing, rich dark carved wood, willow, rain, lake, boat and distant bridge. Remove almost all cobalt-blue decoration. The ONLY patterned blue ceramic item should be the tiny lidded tea bowl at the left, with a very delicate sparse understated cobalt twig. Everything else should be natural and quiet. Plain ivory hanging lantern with wood trim, unpatterned pale warm grey gauze curtains, plain pale linen table runner with no printed borders, plain pale celadon ice bucket and matte unglazed ivory flower vase, plain celadon teapot and cups. Keep the round silk embroidery hoop, replacing the blue floral design by a nearly unfinished tiny neutral sage-green sprig on natural silk, very faint and sparse. CRITICAL: keep all nine individual decreasing porcelain jade tallies upright in exactly their current positions with a small hole in each. They are smooth unpainted pale mist-green jade with a delicate bluish edge and no patterns or lettering. Keep the tea, bamboo steamer, little pink cakes, ice, milk tea bottle, and flower arrangement. No change in object count, scaling, composition or scene lighting. Preserve broad clean negative space. No large floral designs, repeated motifs, decorative blue borders, human figures, lettering, watermark or markup.
```

### 沈浔 · 深海波光茶水间 · 随身物件去重

```text
Use case: precise-object-edit
The sprite already carries the yellow pocket ledger and blue ballpoint. Replace only their duplicates on the right writing desk with a loose, unmarked ivory sheet held by a tiny gold star clip. Preserve the stack of scratch paper at the edge, the whale-tail chair, sleeping whale plush, rice ball cushion, warm lights, medals, rice cooker, underwater caustics, framing and palette. No book, writing tool or legible text on the desk.
```
