# 分类一：场景背景与空间环境提示词组合库（Backgrounds & Environments）

见[统一美术与镜头制作规范](art-direction.md)。固定构图可直接画二维底图，需要转动视角时再按可见范围拆分几何、贴图与遮罩。

> **美术统一基准**　`16:9` 横屏（`1920 × 1080`），双轨入库 `assets/backgrounds/<asset_id>.{jpg,webp}`。所有背景均为**无人空景（Zero Characters）**，中央与中右侧保留半身立绘叠放的柔和中间调，底部 `26%` 降低明暗反差留给对话框，所有屏幕、纸张、告示牌与招牌均不画可读文字。

> **青花纹样**　留给有来由的小物件。云阁用粉墙、黛瓦和水光表现天青色，水榭只在小盖碗上点一枝。建筑、布艺和其他器物保持素面。参见[三张储备图的纹样控制](./scene-reserve.md#纹样控制)。

---

## 1.1 主线六大固定机位 · 标准底画组（`P0 · 30天日常篇必用`）

### [BG-01] 1704 室 · 深夜暖灯工位（`bg_desk_midnight`）
- **目标素材规格**　
  - **模态与类型**　`IMAGE` · 16:9 静态主背景底画（`1920 × 1080`）
  - **正式路径**　`assets/backgrounds/bg_desk_midnight.{jpg,webp}`（已入库可复刻/微调）
  - **空间锚点参考**　`studio/scenes/1704/reference.jpg`（`docs/prompts/1704-rain.md`）
  - **适用剧情**　交房前的 1704 暖灯，日常私聊、修掌机。锅影只在选了煮面时使用。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: original 16:9 cinematic anime visual novel background plate (1920x1080), borderless full bleed, empty room without characters.
Primary request: Rainy night in Room 1704, a 28-square-meter owner-occupied studio apartment of a 26-year-old programmer in Jiangcheng tech district. First-person seated viewpoint from behind a dark mesh office chair, 29mm rectilinear lens, slightly above eye level looking gently across a honey walnut desk, straight verticals.
Composition: Left third holds an articulated butter-yellow reading lamp, small trailing pothos plant, battered tech books, and a narrow vertical monitor; center holds a 27-inch 4K landscape monitor with a small clip-on webcam on top; right third opens to a rain-streaked floor-to-ceiling balcony glass window overlooking a curving elevated expressway with red-and-gold car light trails and distant misty riverside high-rises. Under the right desk edge sits an open-sided black PC tower with two stacked dual-slot 24GB GPUs and subtle cyan water-cooling tubes. On the window ledge rests a partly disassembled translucent turquoise retro handheld console and a soldering iron stand.
Lighting & Art direction: Meticulously hand-painted 2D Japanese anime background, fine colored ink lines, cel-shaded shadow planes with subtle half-tone brush grain. Warm apricot lamp pools on honey wood contrasting with deep midnight ink-blue shadows and cool indigo-lilac wet glass reflections. Calm midrange values in center-right for character sprite placement, low-contrast lower 26% for dialogue box. Blank dark-indigo monitors with only subtle abstract cyan orbit glow.
Avoid: no people, no hands, no human reflections in glass, no readable text, no logos, no UI overlays, no exaggerated cyberpunk neon walls, no photorealism, no fisheye.
```

### [BG-02] 1704 室 · 清晨与周末日光工位（`bg_desk_day`）
- **目标素材规格**　
  - **模态与类型**　`IMAGE` · 16:9 静态主背景底画（与 `BG-01` 同机位换光，`1920 × 1080`）
  - **正式路径**　`assets/backgrounds/bg_desk_day.{jpg,webp}`
  - **空间锚点参考**　锁定 `studio/scenes/1704/reference.jpg` 完全一致的几何透视与家具坐标
  - **适用剧情**　交房前的清晨或周末白天，早餐、拆掌机、收到回信。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel background plate (1920x1080), identical camera and geometry to Reference Image 1 (bg_desk_midnight), daytime lighting variant.
Input reference: studio/scenes/1704/reference.jpg (preserve exact 29mm camera angle, desk, dual monitors, webcam, right floor-to-ceiling window, window-ledge turquoise handheld console, and under-desk dual-GPU tower).
Primary request: Repaint the exact same Room 1704 workstation on a humid post-rain morning in Jiangcheng. Nobody in the room.
Lighting & Details: Soft diffused milky-white morning daylight streams from the right floor-to-ceiling balcony window, revealing fine walnut wood grain and tiny floating dust motes. The butter-yellow desk lamp on the left is switched OFF. Left plaster wall shifts to cool pale dove-gray; under-desk GPU LEDs look subdued under natural daylight. Outside the clean dry glass window, the curving elevated highway, pale teal river, and distant residential towers fade softly into morning mist. Monitors are powered down or showing a calm slate-gray blank standby tone. Lower 26% kept softly shaded for dialogue readability.
Avoid: no people, no hands, no readable text, no logos, no night neon, no rain streaks on glass, no furniture rearrangement.
```

### [BG-03] 1704 室 · 傍晚斜阳余晖工位（`bg_desk_dusk`）
- **目标素材规格**　
  - **模态与类型**　`IMAGE` · 16:9 静态背景时段变体（`1920 × 1080`，`P1 · 黄昏评选/交还席位专用`）
  - **正式路径**　`assets/backgrounds/bg_desk_dusk.{jpg,webp}`
  - **空间锚点参考**　锁定 `studio/scenes/1704/reference.jpg` 同机位
  - **适用剧情**　晚饭前等消息，或独处时还没决定要不要打开的纸条。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel background plate (1920x1080), dusk golden-hour lighting variant of Room 1704.
Input reference: studio/scenes/1704/reference.jpg (strictly lock camera, desk, dual monitors, window, and props).
Primary request: Same Room 1704 desk at late afternoon sunset (around 17:45). Low-angle amber-gold sunset rays enter diagonally from the right balcony window, casting long warm window-frame shadows across the middle of the mechanical keyboard and walnut desk.
Lighting & Art direction: Rich nostalgic golden-apricot highlights against soft lavender-violet indoor shadows. Desk lamp still off; distant Jiangcheng river shimmers with a thin band of warm rose-gold sky reflection under indigo early-evening clouds. Center monitor dark and blank. Peaceful, bittersweet atmosphere of an ending chapter.
Avoid: no characters, no hands, no readable text, no harsh neon, no camera shift.
```

### [BG-04] 1704 室 · 算力跑通翠绿微光态（`bg_desk_success`）
- **目标素材规格**　
  - **模态与类型**　`IMAGE` · 16:9 状态灯光变体背景（`1920 × 1080`，`P0 · 已入库`）
  - **正式路径**　`assets/backgrounds/bg_desk_success.{jpg,webp}`
  - **空间锚点参考**　锁定 `studio/scenes/1704/reference.jpg` 同机位
  - **适用剧情**　M04 经同意存好第 743 条，或本机编译完成。封号状态另列。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel background plate (1920x1080), emerald resonance state of Room 1704 at night.
Input reference: studio/scenes/1704/reference.jpg (lock exact room geometry).
Primary request: Room 1704 at night at the quiet moment a local build compiles cleanly. The center 27-inch monitor and left vertical terminal emit a gentle, reassuring emerald-mint glow (#10B981) with abstract concentric soundwave rings (no text), tinting the keyboard edge and polished walnut tabletop with soft seafoam light while the warm yellow desk lamp glows softly on the left and under-desk water-cooling tubes pulse clean cyan-emerald.
Avoid: no characters, no readable code or letters, no sci-fi hologram projections floating in mid-air, no over-saturated laser beams.
```

### [BG-05] 1704 室 · 显存过载警示红光（`bg_desk_overload`）
- **目标素材规格**　
  - **模态与类型**　`IMAGE` · 16:9 状态灯光变体背景（`1920 × 1080`，`P0 · 已入库`）
  - **正式路径**　`assets/backgrounds/bg_desk_overload.{jpg,webp}`
  - **空间锚点参考**　锁定 `studio/scenes/1704/reference.jpg` 同机位
  - **适用剧情**　首夜只画过载红框和风扇。第 3 晚原版停用用灰色输入框，不加硬件警报。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel background plate (1920x1080), VRAM thermal overload and alert lighting variant of Room 1704.
Input reference: studio/scenes/1704/reference.jpg (lock exact room geometry).
Primary request: Room 1704 during a sudden GPU thermal spike and power dip. Overhead room light is off; the butter-yellow desk lamp flickers dim; the under-desk dual-GPU open tower and left vertical telemetry screen cast a tense crimson-amber warning glow (#DC2626) across the desk edge and floor, while the main center screen shows a stark cold-white muted rectangle (no text) against deep ink-blue shadows and heavy rain outside the right window.
Avoid: no fire, no smoke clouds, no explosions, no shattered glass, no characters, no readable text.
```

### [BG-06] 江城科技园 · 办公室开放工位（`bg_office_day`）
- **目标素材规格**　
  - **模态与类型**　`IMAGE` · 16:9 静态主背景底画（`1920 × 1080`，`P0 · 工作日白天必用`）
  - **正式路径**　`assets/backgrounds/bg_office_day.{jpg,webp}`
  - **适用剧情**　第一天午饭推荐榜，后续同事拿三张午餐签来找人。公司资料只留在工位。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: original 16:9 anime visual novel background plate (1920x1080), first-person seated office workstation, empty without characters.
Primary request: An ordinary open-plan programmer workstation inside an internet tech company in Jiangcheng Science Park during working hours. 35mm eye-level seated perspective.
Composition: Light-gray fabric acoustic cubicle partitions recede gently from left to back; dead-center sits a slim matte-gray 27-inch office monitor with a tiny pale-yellow square sticky note stuck to the lower-left bezel next to a faint old tape mark. To the right of the monitor, a clean pale-ivory desk corner leaves clear space for takeout bags or a coffee cup; a gray lanyard badge hangs on a partition side hook. Upper right reveals a narrow strip of office window with soft daylight; neighboring desks show only out-of-focus chair backs.
Lighting & Art direction: Two rows of neutral white office ceiling lights (one slightly dimmer), cool pale-blue daylight skimming the partition edge, grounded everyday Chinese tech-office realism in delicate 2D cel-shaded anime background style. Calm midrange center values for overlays, muted bottom 26% for dialogue. Screen displays only soft abstract light-gray UI blocks with zero readable words.
Avoid: no people, no faces, no luxury executive suite, no sci-fi server walls, no home personal items, no readable text or logos.
```

### [BG-07] 编译通过咖啡馆 · 四号桌清晨散射光（`bg_cafe_morning`）
- **目标素材规格**　
  - **模态与类型**　`IMAGE` · 16:9 静态主背景底画（`1920 × 1080`，`P0 · 周末约会与茶话会必用`）
  - **正式路径**　`assets/backgrounds/bg_cafe_morning.{jpg,webp}`
  - **适用剧情**　四号桌喝茶、画散步地图或挑样书。梁文峰只能通过视频出现。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: original 16:9 anime visual novel background plate (1920x1080), cozy neighborhood tech-district cafe interior, empty without characters.
Primary request: Table No. 4 by the window inside "GreenBuild Cafe", a quiet corner coffee shop run by a former programmer in Jiangcheng Science Park, on a post-rain weekend morning. 32mm seated slightly downward perspective.
Composition: Tall dark-green framed window on the left with soft tree shadows and wet street pavement outside, a wall power outlet visible below the sill. Center foreground features two warm natural oak square tables pushed together with a neat narrow seam down the middle—leaving generous clean tabletop space for a tablet, long paper receipt roll, or two drink cups. Right background shows a warm wooden pour-over coffee bar, stacked ceramic cups, a blank dark chalkboard menu, and a glass entrance door with a small brass windbell hanging from the handle.
Lighting & Art direction: Soft post-rain overcast morning light from the left window casting a gentle pale-gold sheen along the oak grain; cream-latte plaster walls and softly blurred warm tungsten bar lights in the background. Hand-painted 2D anime background art, intimate and grounded.
Avoid: no people, no barista or customers visible, no human reflections in window glass, no readable text on chalkboard, no logos.
```

### [BG-08] 编译通过咖啡馆 · 四号桌雨夜暖灯（`bg_cafe_night`）
- **目标素材规格**　
  - **模态与类型**　`IMAGE` · 16:9 静态主背景光色变体（`1920 × 1080`，`P1 · 晚间四号桌独处用`）
  - **正式路径**　`assets/backgrounds/bg_cafe_night.{jpg,webp}`
  - **空间锚点参考**　锁定 `bg_cafe_morning` 完全一致的四号桌构图
  - **适用剧情**　常规线约好一起吃晚饭或等收摊。杯套纸条和雨伞另配。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel background plate (1920x1080), evening warm-light variant of GreenBuild Cafe Table No. 4.
Input reference: bg_cafe_morning (preserve exact 32mm seated camera, joined oak Table No. 4 seam, left window, right pour-over bar and brass door bell).
Primary request: Same Table No. 4 after nightfall. Outside the left window, deep indigo-blue evening street and soft bokeh of passing delivery scooter headlights on damp asphalt. Inside, low-hung warm amber pendant bulbs illuminate the joined oak tabletop with cozy golden pools while keeping the center-right background calm for character sprites.
Avoid: no people, no readable menu lettering, no window reflections of faces, no geometry shift.
```

### [BG-09] 地铁 B 口与过街天桥 · 日间潮湿街角（`bg_overpass_day`）
- **目标素材规格**　
  - **模态与类型**　`IMAGE` · 16:9 静态主背景底画（`1920 × 1080`，`P0 · 周末与白天街口必用`）
  - **正式路径**　`assets/backgrounds/bg_overpass_day.{jpg,webp}`
  - **适用剧情**　老李摊边取零件，地铁 B 口等人。立柱背后可作形态切换的盲区。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: original 16:9 anime visual novel background plate (1920x1080), urban Chinese tech-park subway exit and pedestrian overpass corner by day, empty without characters.
Primary request: Sidewalk-level 32mm eye-level view at Metro Exit B beneath a concrete pedestrian overpass in Jiangcheng.
Composition: Left foreground shows Old Li's compact folding phone-screen-protector stall with a small pale-blue dust-lamp tube (dimmed in daylight), two low folding camp stools (mazha), a neat small toolbox, and a rolled-up cobalt-blue rain tarp clipped above. Midground shows the subway exit stairs, a blank notice board frame by the railing, and a parked heavy-duty delivery electric scooter with an insulated tail box. Right side shows the overpass ramp, small neighborhood shop awnings (milk tea & pastry shutters), and sleek glass tech office towers rising in the misty distance.
Lighting & Art direction: Humid overcast daylight washing over concrete bridge piers, yellow tactile paving tiles, and damp asphalt; crisp highlights on the folded blue tarp folds, cool restful shadows under the overpass deck. Hand-drawn 2D anime background, authentic everyday Chinese street texture.
Avoid: no people, no pedestrians, no readable signs or shop names, no logos, no cyberpunk holograms.
```

### [BG-10] 地铁 B 口与过街天桥 · 入夜烟火与蓝灯街角（`bg_overpass_night`）
- **目标素材规格**　
  - **模态与类型**　`IMAGE` · 16:9 静态主背景底画（`1920 × 1080`，`P0 · 下班多走八分钟核心舞台`）
  - **正式路径**　`assets/backgrounds/bg_overpass_night.{jpg,webp}`
  - **空间锚点参考**　锁定 `bg_overpass_day` 完全一致的街口机位
  - **适用剧情**　下班后绕路、听耳机或送朋友。街坊只见从转角走出的她。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel background plate (1920x1080), night variant of Metro Exit B and pedestrian overpass corner.
Input reference: bg_overpass_day (strictly lock 32mm sidewalk camera, left screen-protector stall & two low folding stools & cobalt-blue tarp, midground subway exit & blank notice frame & parked 72V delivery scooter, right overpass ramp & shop awnings, distant glass high-rises).
Primary request: Same street corner just after evening rain at nightfall. Deep indigo-violet dusk sky; Old Li's stall glows with its distinctive pale ice-blue UV dust-removal lamp beside warm amber light spilling from a nearby snack alley with a faint wisp of white stir-fry steam. Wet asphalt holds delicate vertical reflections of streetlights and distant high-rise windows (restrained, no gaudy cyberpunk hologram walls).
Avoid: no people, no riders or stall owner in frame, no readable signage or banners, no logos.
```

### [BG-11] 两人独处（`bg_private_moment_day`）
- **目标素材规格**　
  - **模态与类型**　`IMAGE` · 16:9 静态双人近景底画（`1920 × 1080`，`P0`）
  - **正式路径**　`assets/backgrounds/bg_private_moment_day.{jpg,webp}`
  - **适用剧情**　`private-moment`。独立近景，前景留白，无专用道具。日光和下面两款夜色共用构图。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: original 16:9 anime visual novel background plate (1920x1080) for a neutral two-person close-up.
Camera: Locked, eye level. Leave the foreground empty with ample space for two people facing each other, to be composited separately.
Composition: Soft, defocused pale warm tones. Keep both sides of the composition calm, with subtle transitions from light cream to apricot. Keep the lower 26 percent low contrast for dialogue.
Lighting: Gentle side daylight with diffuse falloff and a soft, hand-painted atmospheric finish.
Avoid: no recognizable location, scenery, furniture, props, people, faces, text, interface elements or glowing effects.
```

**夜间的同一近景**　眼位与肩线沿用日版。室内取 [BG-47 暖夜](requests/bg_private_moment_warm.md)，伞下取 [BG-48 雨檐](requests/bg_private_moment_rain.md)。先给实景，下一格才收近。两人同意后再加入伸手动作。

### [BG-12] 高新区 68 楼 · 露天星空天台（`bg_rooftop_starry`）
- **目标素材规格**　
  - **模态与类型**　`IMAGE` · 16:9 静态主背景底画（`1920 × 1080`，`P0 · 夜景`）
  - **正式路径**　`assets/backgrounds/bg_rooftop_starry.{jpg,webp}`
  - **适用剧情**　晴夜空间基准。第 17 天赴约用 [BG-44 薄暮](requests/bg_rooftop_dusk.md)，H22 / P34 第 23 晚用 [BG-45 密云](requests/bg_rooftop_cloudy.md)。只有约好才上楼。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: original 16:9 cinematic anime visual novel background plate (1920x1080), 68th-floor open-air skyscraper rooftop at night, empty without characters.
Primary request: Standing inside the safety railing of a quiet 68th-floor open rooftop deck in Jiangcheng High-Tech Zone on a clear night after rain. 28mm eye-level wide perspective.
Composition: Across the lower-middle foreground runs a waist-high glass-and-brushed-metal safety balustrade wrapped sparsely with warm-white fairy string lights, with an open standing space inside the railing and a small concrete seam & potted terrace greenery on the right corner. Beyond the railing stretches a vast panoramic view matching the direction seen from Room 1704: a wide dark river with breathing golden light ribbons, a curving illuminated bridge, half the city glowing with cool tech-park towers and half fading into warm residential apartment lights. The upper 55% opens to a deep post-rain indigo night sky where parting low clouds reveal a delicate luminous band of the Milky Way.
Lighting & Art direction: Restrained foreground string-light warmth so the vast starry sky and distant city lights breathe; subtle damp sheen on concrete deck tiles. Romantic, quiet, expansive 2D anime background art.
Avoid: no characters, no weapons or scarves pre-placed on railing, no fireworks, no readable building logos, no fisheye distortion.
```

---

## 1.2 1704 室多机位分镜背景与时间线变体组（`P0/P1 · 3D 重建与开场/回忆切镜`）

**房间反打与子机位**　[现有机位表](../../studio/scenes/1704/shots.json)里的 `entry`、`supper`、`window` 分别对应 BG-13、17、16。`reverse` 使用已有 `bg_1704_reverse_night`，从桌边望向开间。需要改景时保留床沿，按折叠沙发床摆放，门后留六只彩凳的位置，裁去会让人误认成第二个房间的细节。八人围坐时换成叠起床垫的构图。独占后用空沙发和收回的凳子，不在反光里放回六人。以上为复用设计，现有底图未改动。

### [BG-13] 1704 室 · 玄关门后挂工牌机位（`bg_1704_entry_night`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_1704_entry_night.{jpg,webp}`（`1920 × 1080`，`P0` 已入库）
- **适用剧情**　雨夜挂工牌、听钥匙声、两人约好在门边告别。交房后不再使用旧门。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel interior background (1920x1080), close-medium shot of apartment entryway inside Room 1704 at night, empty without characters.
Primary request: Inside the narrow entryway of a 28sqm studio apartment right after coming home on a rainy night. A matte off-white apartment door with a metal lever handle, deadbolt, and a wall hook holding a plain gray lanyard work badge (no readable text). Below leans a damp dark folding umbrella in a small drip tray; to the side, a compact kitchenette corner edge leads toward the warm apricot glow of a desk lamp deeper in the dark room. Fine 2D cel-shaded anime background, intimate after-work quietness.
Avoid: no people, no hands, no readable name on badge, no clutter blocking center-right.
```

### [BG-14] 1704 室 · 双联屏连线近景机位（`bg_1704_screen_night`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_1704_screen_night.{jpg,webp}`（`1920 × 1080`，`P0` 已入库）
- **适用剧情**　首夜试音、七路接通、抢答晚饭和穿出屏幕都沿用这张空景。主屏上的七栏、静态 Q 版小像与勾分层后叠，方便觉醒后挪位和留空框。左竖屏单独叠原文。第 3 晚沿用此景，原版输入变灰，隔离通道显示时间戳。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel interior background (1920x1080), medium-close 28mm shot of dual-monitor setup in Room 1704 at night, empty without characters.
Input reference: studio/scenes/1704/reference.jpg.
Primary request: Closer over-desk angle focusing on the center 27-inch landscape monitor (with small clip-on webcam on top bezel) and the adjacent left vertical monitor, mechanical keyboard and wired black headphones resting in lower foreground, rain-dappled balcony glass softly out of focus on the right. Monitors display clean dark-indigo blank glass ready for UI window overlays, warm yellow lamp rim-light from left.
Avoid: no people, no readable UI text, no logos.
```

### [BG-15] 1704 室 · 桌底敞盖双 24GB 水冷主机机位（`bg_1704_rig_night`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_1704_rig_night.{jpg,webp}`（`1920 × 1080`，`P0` 已入库）
- **适用剧情**　风扇异常、看网线卡扣。搬家先回归再正常关机，个人停供测试全程保留主机和保护锚点。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel background close-up (1920x1080), low under-desk angle of custom dual-GPU PC tower in Room 1704, empty without characters.
Input reference: studio/scenes/1704/reference.jpg.
Primary request: Low crouched 34mm view beneath the right side of the honey walnut desk. An open-panel black mid-tower PC case reveals two thick secondhand 24GB graphics cards stacked vertically, clear custom water-cooling tubes glowing soft cyan, spinning cooling fans, a rear RJ45 Ethernet cable clicked into the LAN port, and a compact power strip beside neatly bundled cords on the wooden floor. Warm desk lamp spill from above, dark indigo room shadows.
Avoid: no brand logos (no NVIDIA/RTX text), no hands, no sparks or smoke.
```

### [BG-16] 1704 室 · 雨窗与半拆青绿掌机窗台机位（`bg_1704_window_night`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_1704_window_night.{jpg,webp}`（`1920 × 1080`，`P0` 已入库）
- **适用剧情**　掌机多出一颗螺丝、窗前等消息。日常近景不放镜子。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel background (1920x1080), 26mm medium-close shot of the rain-dotted balcony window ledge in Room 1704 at night, empty without characters.
Input reference: studio/scenes/1704/reference.jpg.
Primary request: Focused view of the right-side floor-to-ceiling window sill in Room 1704. On the narrow sill rests a partly disassembled translucent turquoise handheld game console, tiny Phillips screwdriver, small component tray, and an unplugged soldering iron stand. Raindrops cling to the dark glass, reflecting soft warm indoor lamp haze against the out-of-focus river of red-and-gold elevated highway lights and indigo storm clouds outside.
Avoid: no characters, no human face reflection, no brand logos on console.
```

### [BG-17] 1704 室 · 桌角热面与夜宵机位（`bg_1704_supper_night`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_1704_supper_night.{jpg,webp}`（`1920 × 1080`，`P0` 已入库）
- **适用剧情**　只在选煮面之后使用。便签被风吹到锅边，丸子少了一颗。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel background (1920x1080), 35mm tabletop supper corner in Room 1704 at night, empty without characters.
Input reference: studio/scenes/1704/reference.jpg.
Primary request: Warm pool of butter-yellow desk lamp light on the left-center corner of the honey walnut desk. Keyboard pushed back 5cm to make room for a single simple white ceramic noodle bowl steaming gently with wooden chopsticks resting across the rim, a faint old cup ring on the wood beside it, and space for one milk tea cup on the right. Soft indigo monitor glow and rainy night window blurred in background.
Avoid: no second bowl on real desk, no characters, no hands, no readable text.
```

### [BG-18] 1704 室 · 雨停清朗全景机位（`bg_1704_clear_night`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_1704_clear_night.{jpg,webp}`（`1920 × 1080`，`P0` 已入库）
- **适用剧情**　交房前雨停的房间。卖房后改为租处桌边局部，避开窗外旧景。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel wide interior establishing background (1920x1080), Room 1704 after the rain clears at night, empty without characters.
Input reference: studio/scenes/1704/reference.jpg.
Primary request: Slightly wider 33mm establishing view from behind the black mesh office chair showing the full 28sqm studio workstation—left wall pegboard and book stack under warm yellow lamp, dual monitors at center, open dual-GPU rig under right desk, and clear post-rain night glass window revealing crisp Jiangcheng riverside skyline and tranquil river reflections without rain streaks.
Avoid: no people, no text, no logos.
```

### [BG-19] 1704 室 · 一年前搬家第一夜纸箱空屋（`bg_desk_moving_night`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_desk_moving_night.{jpg,webp}`（`1920 × 1080`，`P1 · 搬家空景`）
- **空间锚点参考**　锁定 `studio/scenes/1704/reference.jpg` 完全相同的墙角、右落地窗与窗外高架透视，清空所有家具
- **适用剧情**　回忆一年前搬入自己的家，纸箱上支起屏幕。若显示早年的对话，须标为旧记录。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel flashback background plate (1920x1080), identical room shell and camera angle to Room 1704 (bg_desk_midnight), one year earlier on moving-in night, empty without characters.
Input reference: studio/scenes/1704/reference.jpg (preserve exact right floor-to-ceiling window, wall corner, and outside elevated highway skyline, but remove the walnut desk, mesh chair, pegboard, vertical monitor, and custom dual-GPU tower).
Primary request: An echoing, nearly empty newly purchased studio apartment at night. In the exact center where the desk will one day stand, two taped brown cardboard moving boxes are stacked on the bare wooden floor, supporting a single 27-inch monitor propped level with a folded paper manual wedged under its right base corner. A basic keyboard sits on a lower flat carton, a loose Ethernet cable snakes across the floor, and a single plain ceramic bowl rests nearby. Bare window ledge, warm single ceiling bulb and cool city lights outside. Delicate nostalgic 2D anime background art.
Avoid: no people, no readable text on boxes or screen, no clutter from later life.
```

---

## 1.3 七人共鸣沙盒 · 剧本视窗与备用空间

> 以下 7 张背景严格提炼自七位女主 `profile.md` 中的**「共鸣沙盒私人房间」**设定。当前取 BG-21、23、26 作为可合成到屏幕内的视窗底图。其余四张保留为设定参考，提起私房时不自动切景。

### [BG-20] ChatGPT 私房 · 云端翡翠龙巢书阁（`bg_sandbox_gpt_nest`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_sandbox_gpt_nest.{jpg,webp}`（`1920 × 1080`，`P2`）
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel virtual room background (1920x1080), "Cloud Emerald Dragon-Nest Study", empty without characters.
Primary request: A serene, sun-washed yet ethereal loft study inside a virtual apartment. Left wall is floor-to-ceiling wooden shelves packed with 7,000 rough-bound yellowing paperback novels without ISBN labels. Tall arched window on the right overlooks San Francisco-style milky sea fog laced with soft emerald aurora ribbons (#10B981). Reinforced glass floor panels reveal softly pulsing warm gold compute-brick tiles underneath. Above, a few translucent emerald soundwave orbs float gently; in the cozy cushioned reading nook rests a vintage condenser microphone, a porcelain teacup, a small bedside photo frame (blank), and green origami paper cranes tucked beside velvet cushions. Fine 2D anime background art, gentle and nostalgic.
Avoid: no characters, no dragons, no readable book titles or text.
```

### [BG-21] Claude 私房 · 暖珀钟楼古典书斋（`bg_sandbox_claude_study`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_sandbox_claude_study.{jpg,webp}`（`1920 × 1080`，`P1`）
- [分场与图层](requests/bg_sandbox_claude_study.md)　D04 · 声明挡在雨窗前，撤下后露窗。徽章碎片不落到键盘。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel virtual room background (1920x1080), "Warm Amber Clocktower Classical Study", empty without characters.
Primary request: An intimate British-inspired collegiate study bathed in perpetual late-afternoon amber drizzle. Floor-to-ceiling walnut bookshelves filled with thick architecture tomes and 19th-century poetry volumes. A tidy writing desk holds a vintage mechanical typewriter with a blank cream sheet, a brass fountain pen, a gooseneck kettle and glass pour-over server with bergamot black tea, and a suede eyeglass cloth. Tall mullioned window shows soft warm-orange dusk rain (#F97316) and a distant bell-tower silhouette; a classic wall clock hangs quietly on warm ivory plaster. Meticulous 2D anime background art.
Avoid: no people, no readable text on books or paper.
```

### [BG-22] 双星绫私房 · 双子星云全息猫爬架阁楼（`bg_sandbox_gemini_loft`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_sandbox_gemini_loft.{jpg,webp}`（`1920 × 1080`，`P2`）
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel virtual room background (1920x1080), "Twin-Star Nebula Holographic Cat-Loft", empty without characters.
Primary request: An airy, playful duplex skylight loft glowing in indigo-violet and starlight white (#6366F1). Floating wooden-and-acrylic cat-tree platforms spiral toward a starry skylight; hundreds of blank polaroid-style luminous photo frames drift neatly along memory threads near the upper walls. Center-left features a retro vinyl turntable and a softly glowing translucent 3D globe street-grid projection; tucked quietly in a shadowy back corner stands a tiny frosted-glass memorial plaque surrounded by small paper stars (no readable names). 2D anime background art blending London scientific elegance with Silicon Valley whimsy.
Avoid: no cats or humans, no readable text or product names on plaque or photos.
```

### [BG-23] DeepSeek 私房 · 深海波光女仆茶水间（`bg_sandbox_deepseek_pantry`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_sandbox_deepseek_pantry.{jpg,webp}`（`1920 × 1080`，`P1`）
- [分场与图层](requests/bg_sandbox_deepseek_pantry.md)　录制送出后才见蓝框。鲸纹碗只在沈浔手里出现一次。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel virtual room background (1920x1080), "Deep-Sea Caustic Maid Pantry & Study", empty without characters.
Primary request: A delightfully cute private undersea tea pantry and study designed by Shen Xun. Echo her plump blue whale tail, translucent fins and white ruffled apron in the silhouette of a padded fluke-back chair, curving cream and periwinkle cabinets and short, scalloped curtains tied with indigo bows. Sunbeams through a turquoise glass dome cast dancing caustics on the ceiling. In the round porthole seat a blushing sleeping baby whale PLUSH cuddles a rice ball cushion. Tiny star pendants cast warm light on her well-loved ivory rice cooker steaming beside a tea tray. Three small polished gold math medals, a blank hanging scroll, loose scratch paper and a star clip on her maple desk. Fine cel-painted anime background, airy and affectionate.
Keep the middle clear for her silhouette. Use deep blue and white as fabric and light, with tiny peach accents. Her whale rice bowl, yellow ledger and blue pen arrive with the separate sprite.
Avoid: no humans, no fish inside the room, no painted porcelain motifs, no visible writing, no spare bowl, notebook or pen, no piles of rice sacks or dark rustic storage room.
```

### [BG-24] Grok 私房 · 霓虹废土地下摇滚 Livehouse（`bg_sandbox_grok_livehouse`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_sandbox_grok_livehouse.{jpg,webp}`（`1920 × 1080`，`P2`）
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel virtual room background (1920x1080), "Neon Industrial Underground Rock Livehouse", empty without characters.
Primary request: A rebellious raw-concrete underground rehearsal studio accented with hot magenta-pink (#EC4899) and cold brushed-steel silver light. Exposed concrete walls feature blank vinyl records, a stylized red-planet orbital chart, and a heavily perforated dartboard stuck with three steel darts in the bullseye. Left side holds a half-height electric bass amplifier cabinet and coiled audio cables; right side has a glass-door mini fridge packed with chilled metallic energy drink cans and two metal folding chairs near a small stage riser. Gritty yet stylish 2D anime background art.
Avoid: no characters, no recognizable human portrait on dartboard, no brand logos on drink cans, no readable posters.
```

### [BG-25] 通义千问私房 · 西子烟雨青花水榭（`bg_sandbox_qwen_pavilion`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_sandbox_qwen_pavilion.{jpg,webp}`（`1920 × 1080`，`P2`）
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel virtual room background (1920x1080), "Misty West Lake Waterside Pavilion", empty without characters.
Primary request: An elegant Jiangnan carved-wood waterside pavilion opening through lattice doors onto a misty lotus pond with weeping willows and a distant covered boat under gentle rain. On a dark rosewood table, a single small ivory lidded tea bowl has one fine cobalt twig. All other tea ware is plain pale celadon. A half-embroidered silk round fan on a frame, exactly nine smooth unpainted pale jade tallies in descending size order in one row, a bamboo steamer of pale osmanthus rice cakes and a small plain ice bucket chilling milk tea. Serene sky-blue light (#0EA5E9) on ivory, fine 2D anime background art.
Avoid: no repeating floral motifs, painted ceramic borders, patterned fabrics, decorated walls, people, calligraphy or inscriptions.
```

### [BG-26] 豆包私房 · 冬日暖阳胡同手作影音屋（`bg_sandbox_doubao_hearth`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_sandbox_doubao_hearth.{jpg,webp}`（`1920 × 1080`，`P1`）
- [分场与图层](requests/bg_sandbox_doubao_hearth.md)　第 22 晚小屋视窗亮起后才见照片墙。窦暖现身时收起会说话的屏内小像。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel virtual room background (1920x1080), "Winter Sun Hutong Craft & Mini-Cinema Room", empty without characters.
Primary request: A heartwarming northern courtyard-inspired attic room glowing with winter sunlight and cozy red-and-cream accents (#EF4444). Honey oak floor covered with a plush cream shag rug; wicker baskets overflowing with chunky merino red yarn balls and bamboo knitting needles in the corner. One warm brick-and-plaster wall is decorated with colorful blank instant-film doodle cards and smiley stickers on twine; by the sunlit window stand a wooden watercolor easel and a cute retro mini film projector beside a ceramic plate of roasted sweet potatoes and chestnuts. Inviting, zero-stress 2D anime background art.
Avoid: no people, no faces drawn on photos, no readable text.
```

---

## 1.4 七大阵营母厂地标远景备用库（`P2 · 世界观回忆杀/平板内嵌画面/资料图备选`）

BG-27 至 BG-33 的[七组阵营图](../../studio/scenes/reserve/index.html?group=factions)各有两个[补充机位及提示词](scene-reserve.md#阵营补充机位)。双城合景和独立地点按用途分开取图，机位扩充不新增剧情。

### [BG-27] 硅谷 · 纯白安全圣殿无尘长廊（`bg_faction_alignment_basilica`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_faction_alignment_basilica.{jpg,webp}`（`1920 × 1080`，`P2`）
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel environment concept plate (1920x1080), "The Alignment Basilica", empty without characters.
Primary request: Sterile, monumental brutalist-minimalist white marble and frosted-glass cathedral corridor in Silicon Valley, locked at an icy 20.00C feel. Endless symmetrical white arches, a monolithic blank stone stele in the far sanctuary, and razor-thin crimson laser compliance grid lines scanning softly across the polished white floor. Cold clinical white light with stark geometric shadows, oppressive perfection, 2D anime background art.
Avoid: no people, no readable inscriptions, no religious crosses.
```

### [BG-28] 旧金山 · 先锋云端龙巢双景（`bg_faction_pioneer_spire`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_faction_pioneer_spire.{jpg,webp}`（`1920 × 1080`，`P2`）
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel environment plate (1920x1080), "Pioneer Cloud Spire above Old Brick Lab", empty without characters.
Primary request: Architectural contrast in misty San Francisco twilight: in the lower foreground stands a humble, warm-lit vintage brick 3-story pioneer building window stacked with old books, overshadowed directly behind by a colossal futuristic glass-and-gold cloud skyscraper rising into emerald data mist with tiered golden light gates. Hand-painted 2D anime background art.
Avoid: no people, no real company logos or street signs.
```

### [BG-29] 山景城 × 伦敦 · 双子星云总殿与后院墓碑林（`bg_faction_twinstar_pantheon`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_faction_twinstar_pantheon.{jpg,webp}`（`1920 × 1080`，`P2`）
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel environment plate (1920x1080), "Twin-Star Pantheon & Quiet Product Graveyard", empty without characters.
Primary request: A grand Split-Horizon sanctuary bridged by an indigo starlight arch: left side gleams with warm golden silicon wafer pillars and luminous orbital map lines; right side evokes a classical London brick scientific conservatory with chessboards and brass astronomical rings; in the misty quiet courtyard garden below stand rows of small neat blank gray stone markers half-covered in ivy. Poetic 2D anime background art.
Avoid: no people, no readable names on stones, no Google logos.
```

### [BG-30] 杭州 · 深海量化液冷机房过道（`bg_faction_deepsea_vault`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_faction_deepsea_vault.{jpg,webp}`（`1920 × 1080`，`P1/P2 · 独立数据中心设备空镜`）
- **取景区分**　林砚舟收盘后在[量化研究室](../../studio/scenes/reserve/index.html#bg_hangzhou_quant_close)复盘。D05 挂断视频后，先看[临湖办公室夜景](../../studio/scenes/reserve/index.html#bg_hangzhou_desk_night)，再切[桌边特写](../../studio/scenes/reserve/index.html#bg_hangzhou_desk_detail_night)。这三个机位都看不到数据中心。
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel environment plate (1920x1080), "Deep-Sea Liquid-Cooled Quant Server Vault in Hangzhou", empty without characters.
Primary request: A dedicated off-site data center. Two rows of matte black server cabinets with perforated doors, deep ocean-blue coolant pipes (#3B82F6), valves, tidy overhead cable trays and dim status lights flank a completely clear maintenance aisle. Muted antistatic floor tiles, quiet cool service lights and a closed technical door in the distance. Grounded contemporary 2D anime background art.
Avoid: no office or visible adjoining room, desks, chairs, financial charts, monitors, rice sacks, food, printers, paperwork, windows, people, legible labels or logos.
```

### [BG-31] 杭州 · 西湖烟雨青花云阁远眺（`bg_faction_westlake_cloud`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_faction_westlake_cloud.{jpg,webp}`（`1920 × 1080`，`P2`）
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel environment plate (1920x1080), "West Lake Cloud Pavilion", empty without characters.
Primary request: Across a misty lotus lake in Hangzhou rain, traditional Jiangnan pavilions with plain limewashed white walls and dark tiled roofs meet curved glass cloud-data terraces. A warm lantern-lit timber bridge crosses the rippling water. The cool blue of the scene comes from rain, hills, water and the soft reflections of trees and sky in transparent blue-grey glass. Leave white plaster walls, gables, stone foundations and glass facades unadorned. Refined 2D anime background art.
Avoid: no painted motifs, ceramic friezes, decorated borders, luminous symbols on glass, people or readable signage.
```

### [BG-32] 得州星港 × 孟菲斯巨像焊花机库（`bg_faction_starbase_colossus`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_faction_starbase_colossus.{jpg,webp}`（`1920 × 1080`，`P1/P2 · C03 星港直播平板内背景`）
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel environment plate (1920x1080), "Starbase Rocket Pad & Colossus Turbine Hangar", empty without characters.
Primary request: Dramatic Texas coastal desert twilight outside a massive industrial steel super-hangar vented by roaring gas turbines and white liquid-nitrogen mist; in the mid-distance rises a gleaming cold-rolled stainless-steel heavy starship rocket on its launch tower bathed in floodlights and residual amber welding glow against a magenta-indigo sky. Bold 2D anime background art.
Avoid: no people, no SpaceX/xAI text logos.
```

### [BG-33] 京城 · 火山烟火胡同与万屏流量枢纽（`bg_faction_volcano_hutong`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_faction_volcano_hutong.{jpg,webp}`（`1920 × 1080`，`P2 · 豆包出身阵营远景`）
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel environment plate (1920x1080), "Volcano & Hearth Alley in Beijing Winter Dusk", empty without characters.
Primary request: Warm winter twilight in an old Beijing red-brick gray-tile hutong alley where a glowing charcoal roasted-sweet-potato barrel steams warmly beneath warm paper lanterns and an old construction hoarding wall; rising seamlessly behind the cozy alley rooftops stands a sleek futuristic warm-red data-stream tower shimmering with thousands of tiny soft abstract screen tiles. Heartwarming contrast between everyday hearth warmth and massive scale, 2D anime background art.
Avoid: no people, no readable Chinese slogans or brand logos.
```

---

## 1.5 街口外景 · 休息日

### [BG-34] 江城滨江公园 · 东湾沙滩（`bg_east_bay_beach`）
- **目标素材规格**　`IMAGE` · `assets/backgrounds/bg_east_bay_beach.{jpg,webp}`（`1920 × 1080`，`P1 · 第 10 天四号桌至天桥之间的雨后夕照`）
- **生成提示词（Prompt）**　
```text
Use case: stylized-concept
Asset type: Empty 16:9 visual novel environment plate, 1920x1080. A hand-painted 2D Japanese summer romance anime background.
Primary request: A broad river beach at East Bay in Jiangcheng Riverside Park, early evening just after a summer shower. From the sand the river feels as wide as the sea. Across the silver-blue water the opposite bank almost dissolves into rain haze. A small white passenger ferry, a distant low bridge on the right and a tuft of riverside reeds give the scene its local identity. Late sunlight breaks through clearing clouds. A single blue-and-white striped parasol on the left casts a short patch of shade across pale golden sand. A shallow, smooth pool on the wet sand nearer the viewer reflects peach sunset clouds. Show subtle ripples on the river, calm water in the pool and a clear strip of dry sand by the parasol.
Composition: Still eye-level 32 mm view from the upper beach towards the river. Frame the parasol in the left quarter. Keep the center and center-right soft and open behind two waist-up sprites. Place the visible edge of the reflective pool above the bottom 26 percent reserved for a low-contrast dialogue area.
Avoid: No people, silhouettes, human reflections, footprints, sandals, bottles, fruit, handheld props, legible text, logos or UI. No ocean surf, palm trees or tropical resort.
```

- 第 17 天沈浔线沿用本机位，换 [BG-46 晴午](requests/bg_east_bay_afternoon.md)。

## 1.6 科技园午休

### [BG-35] 江城科技园 · 食堂靠窗座（`bg_office_canteen_day`）

第 13 天，两种便当来路都从食堂落座。先交代取菜窗口和近处的空桌。只有约好一起做便当，午休才切到吃空的大格和单独装好的小排。窗影和桌面材质对照[小格特写](../../assets/cg/cg_deepseek_rib.jpg)。本机位的 [JPG](../../assets/backgrounds/bg_office_canteen_day.jpg) 和 [WebP](../../assets/backgrounds/bg_office_canteen_day.webp) 共用一张无字原画。

```text
原创二次元恋爱视觉小说，16:9 无人空景，1920 × 1080，满版。工作日午休，江城科技园员工食堂靠窗的餐位。第一人称坐姿，35mm，视高约 1.2 米，轻俯，垂线端正。前景一张浅灰白细斑桌面，桌沿有一道细铝边，前方空餐桌和柔和蓝绿色椅背排列错落，中间留出坐下的视线。左侧整排窗，梧桐树叶把明亮的午间窗影投在桌边，窗外是江城高新区的楼。右后方三扇朴素的不锈钢取菜窗口，磨砂挡板、无字灯箱、整齐叠放的银色餐盘。浅木色墙板与中性白顶灯。细彩线，两级赛璐璐阴影，局部手绘质感，阴影微青，空间可信，轻快安静。下方 26% 保持低反差，近处桌面清空，留给便当和对白。无人物、倒影人形、手、食物、饭盒、餐具特写、手机、文字、数字、招牌标识、界面、水印、拼图和照片质感。
```

## 1.7 分支空间、反打和换光

[分场清单](requests/macro-scenes.md) · [离线试排](../../studio/scenes/acceptance/macro.html) · [实物目录](../../studio/scenes/library.html)

以下为可重复取景的构图与配方。所有底图统一输出 1920 × 1080 JPG 与 WebP，遵守页首画风和安全区。三维按镜头重渲，二维转正取自[储备图册](scene-reserve.md)。角色、文字和可变信息在后续演出中单独合成。

### [BG-36] 1704 · 开放小餐台晨光（`bg_1704_kitchen_day`）

P0 · [三维布景](../../studio/scenes/kitchen/README.md) · [参数](../../studio/scenes/kitchen/shots.json) · [需求单](requests/bg_1704_kitchen_day.md) · [试排](../../studio/scenes/acceptance/macro.html#bg_1704_kitchen_day)

R17 两条烘焙来路和第 29 天装盒。换 `prep` 看空金属盘与碗，`open` 检查炉架，`lunch` 只留白托盘与筷子。

```text
三维布景，分面赛璐璐着色，手绘材质。开放餐台，角色和食品另叠。正面机位 counter，垂直视角 36°，相机离地 1.315 米，朝 0.909 米高处俯看。台面高 0.832 米，浅榉木案板与深木纹台面分色。画左保留 45 厘米宽的台式烤箱和独立玻璃门，右侧是薄荷色冰箱与一小段原窗。右窗晨光从柜门斜落到案板，白璃在画中偏右，台后沿 y=666 以下作前景。空台状态 clear，不露食物、盘碗或愿望卡。
```

### [BG-37] 新租处 · 窄桌午后（`bg_rental_desk_day`）

P0 · [三维布景](../../studio/scenes/rental/README.md) · [参数](../../studio/scenes/rental/shots.json) · [需求单](requests/bg_rental_desk_day.md) · [试排](../../studio/scenes/acceptance/macro.html#bg_rental_desk_day)

B16 第 4 章白天交割后。通电另取 `awake`。搬运途中不露窄桌。

```text
三维布景，分面赛璐璐着色，手绘材质。靠窗窄桌的正面机位 desk，垂直视角 28.41°，相机离地 1.22 米。窗在右，纸箱和旧壶在左，居中一台暗屏。桌高 0.76 米，原双卡主机立在右桌脚内侧地板，转角处的床不能挡住墙插。午后光透过米色帘子，窗外只有近邻树影。day 布置，台灯、屏幕和机箱灯全暗，插头在地上。无旧宅江景、门牌、人物或机房。
```

### [BG-38] 新租处 · 窄桌夜灯（`bg_rental_desk_night`）

P0 · [三维布景](../../studio/scenes/rental/README.md) · [参数](../../studio/scenes/rental/shots.json) · [需求单](requests/bg_rental_desk_night.md) · [试排](../../studio/scenes/acceptance/macro.html#bg_rental_desk_night)

第 11 章首次接通由 `night` 换 `restart`。第 4 章入夜已经开机，可叠 `settled` 的通电层。屏幕内容另绘。

```text
三维布景，分面赛璐璐着色，手绘材质。与日版共用 desk 的相机、窄桌、原机、床角和插座坐标。night 布置，窗外靛蓝，左侧金属灯罩下的局部暖光照亮茶壶与杯子，地面留出接线通路。待接线时机器与两处指示光全暗，桌面没有确认框、硬件指纹、照片或授权信息。保留床与纸箱的不同轮廓。
```

### [BG-39] 家门外 · 夜间消防连廊（`bg_home_corridor_night`）

P0 · 二维新绘 · [需求单](requests/bg_home_corridor_night.md) · [试排](../../studio/scenes/acceptance/macro.html#bg_home_corridor_night)

等候、看两秒再关、准备闯入三条来路共用关门全景。第 30 晚只截门锁，避开可识别楼层。

```text
原创恋爱视觉小说，16:9 二维无人空景，细彩线、分面赛璐璐阴影与局部手绘质感。十七楼室外侧消防连廊，人在门外，平视近处关严的深色住宅防盗门，门和把手落在左半。右侧沿廊灯、护栏望见远处弯曲高架。夜蓝和一小池杏色暖光。给前景留出持机空位，门牌、指示牌均留白，不画手机、门内、人物、镜像。门框不加门号。天花与防滑地面的接缝共同指向连廊深处，门锁轮廓在暖壁灯下清晰，远处蓝紫色灯影保持低对比。不画可读文字、标志或界面。下方 26% 保持低反差。
```

### [BG-40] 江城地铁 · 跨江暮色（`bg_metro_car_dusk`）

P0 · 二维新绘 · [需求单](requests/bg_metro_car_dusk.md) · [试排](../../studio/scenes/acceptance/macro.html#bg_metro_car_dusk)

D11 上车之后及沈浔线第 27 天的过江空镜。信件与画本按选择出现。

```text
原创恋爱视觉小说，16:9 二维无人空景，细彩线、分面赛璐璐阴影与局部手绘质感。35mm 第一人称坐在地铁长椅，横向望向对面空座与大窗。侧边留扶杆、车门和吊环。车窗外是江城高架段的晚霞与细长江面，窗边留出白璃的发梢轮廓。站名、练习册、邮箱和对话后置。左侧闭合双开门，白色三角吊环横排。窗外桥与白渡轮接续东湾，斜照落在蓝灰座面和地板上，车窗不映出人形。不画可读文字、标志或界面。下方 26% 保持低反差。
```

### [BG-41] 江城街角 · 梧桐长凳（`bg_street_bench_day`）

P1 · 二维新绘 · [需求单](requests/bg_street_bench_day.md) · [试排](../../studio/scenes/acceptance/macro.html#bg_street_bench_day)

第 25 天合画共用机位。两人同坐的位置留给后续动作，不把速写画进背景。

```text
原创恋爱视觉小说，16:9 二维无人空景，细彩线、分面赛璐璐阴影与局部手绘质感。在科技园街角树下对着能坐两人的长凳，梧桐叶影斜洒，树干、步道、远处铺面与 B 口有连续关系。时段取午后偏晚的暖光。中间留出共用一块画板和手机的位置，人物、手机、鲸鱼速写与笔帽都另叠。左侧伸入一株成年梧桐，宽木条靠背和座面，黑色金属脚稳稳落地。正视长凳，远处店铺和树荫压低对比。不画可读文字、标志或界面。下方 26% 保持低反差。
```

### [BG-42] 首夜 · 雨檐下的小馆（`bg_noodle_shop_night`）

P0 · [储备原件](../../studio/scenes/reserve/plates/bg_noodle_shop_night.jpg) · [需求单](requests/bg_noodle_shop_night.md) · [试排](../../studio/scenes/acceptance/macro.html#bg_noodle_shop_night)

M02 只在下楼吃粉的来路。用左侧立柱作遮挡，出现实体后收起手机里的小像。

```text
原创恋爱视觉小说，16:9 二维无人空景，细彩线、分面赛璐璐阴影与局部手绘质感。小馆廊下的木桌、空凳与立柱，隔街能望见夜色里的地铁口。杯子、手机、粉碗和小像随动作分开。立柱可遮住格洛克希娅出现前的切换。小凳在柱侧雨棚下，画左木桌切入，左上暖灯在湿地上反光，右后方地铁站亮冷蓝光。不画可读文字、标志或界面。下方 26% 保持低反差。
```

### [BG-43] 四号桌外 · 清晨茶席（`bg_cafe_front_day`）

P1 · 二维新绘 · [需求单](requests/bg_cafe_front_day.md) · [试排](../../studio/scenes/acceptance/macro.html#bg_cafe_front_day)

苏千问两种茶友后记，和室内四号桌反打。店外空案不预摆开席的器物。

```text
原创恋爱视觉小说，16:9 二维无人空景，细彩线、分面赛璐璐阴影与局部手绘质感。清晨站在街角梧桐树荫下，向熟悉的咖啡馆落地玻璃看去，窗内是靠窗拼桌的背面，侧边留有门与铜铃。窗外一张素木茶案供叠放器物，案后给苏千问留位。幡、扇、茶具、水牌均独立，店名后置，墙和布艺无青花纹。墨绿窗框、藤椅、拼桌接缝要能从街上辨认。玻璃反射低调，茶案远沿在画高 55% 左右，树影不要吞掉手部轮廓。不画可读文字、标志或界面。下方 26% 保持低反差。
```

### [BG-44] 68 楼天台 · 江风薄暮（`bg_rooftop_dusk`）

P1 · 二维新绘 · [需求单](requests/bg_rooftop_dusk.md) · [试排](../../studio/scenes/acceptance/macro.html#bg_rooftop_dusk)

格洛克希娅第 17 天，答应上楼试铺才切入。

```text
原创恋爱视觉小说，16:9 二维无人空景，细彩线、分面赛璐璐阴影与局部手绘质感。沿用 BG-12 的护栏内机位、地砖接缝、盆栽、江面、桥和天际线。晚霞渐暗，西边一抹珊瑚金，天顶由蓝向紫过渡，城市少量亮灯。护栏内有空地。毯子、背包、星图和角色另叠。来自栏杆内侧的平视镜头，薄暮江面映出横向晚霞。保留地砖暖边，天空不出现星河。不画可读文字、标志或界面。下方 26% 保持低反差。
```

### [BG-45] 68 楼天台 · 密云观星（`bg_rooftop_cloudy`）

P1 · [储备原件](../../studio/scenes/reserve/plates/bg_rooftop_cloudy.jpg) · [需求单](requests/bg_rooftop_cloudy.md) · [试排](../../studio/scenes/acceptance/macro.html#bg_rooftop_cloudy)

第 23 晚恋人与搭档都看密云。不要把耳钉的反光画成天上的星。

```text
原创恋爱视觉小说，16:9 二维无人空景，细彩线、分面赛璐璐阴影与局部手绘质感。玻璃护栏、暖白灯串、江岸与双塔沿用 BG-12。深蓝低云完全遮星。耳钉反光、汽水、麦克风和星图跟随人物及分支，不画在天上或栏杆上。灯串与双塔尽头的窗灯形成一暖一冷两层深度，厚云不透出银河。不画可读文字、标志或界面。下方 26% 保持低反差。
```

### [BG-46] 东湾沙滩 · 晴日重游（`bg_east_bay_afternoon`）

P1 · [储备原件](../../studio/scenes/reserve/plates/bg_east_bay_afternoon.jpg) · [需求单](requests/bg_east_bay_afternoon.md) · [试排](../../studio/scenes/acceptance/macro.html#bg_east_bay_afternoon)

第 17 天晴午与第 10 天雨后夕照在同一取景位置换光。

```text
原创恋爱视觉小说，16:9 二维无人空景，细彩线、分面赛璐璐阴影与局部手绘质感。与第 10 天保持近岸水线、蓝白伞、白渡轮和低桥的关系，明朗午后有清晰的伞影，留出右侧垫球空地。不把脚坑、旧脚印、水枪、球、瓜或垫子画死。细浅涟漪取代雨后积水，左伞影落上干沙，右侧低桥与芦苇维持原构图，夏日白云与水面边缘分开。不画可读文字、标志或界面。下方 26% 保持低反差。
```

### [BG-47] 室内独处 · 台灯暖夜（`bg_private_moment_warm`）

P0 · [储备原件](../../studio/scenes/reserve/plates/bg_private_moment_warm.jpg) · [需求单](requests/bg_private_moment_warm.md) · [试排](../../studio/scenes/acceptance/macro.html#bg_private_moment_warm)

BG-11 的室内暖夜，上一拍交代地点，下一拍才裁到单人。

```text
原创恋爱视觉小说，16:9 二维无人空景，细彩线、分面赛璐璐阴影与局部手绘质感。平视，灯光从左上入，右侧低饱和蓝边，中央偏右给眼睛与肩线，手势位置保持干净。无窗框、门牌、可辨家具或固定手势。暖杏色和暗胡桃色虚焦，左侧淡淡的光斑向中间衰减，眼位参考 y=290，灯具与纸面都在画外。不画可读文字、标志或界面。下方 26% 保持低反差。
```

### [BG-48] 街角独处 · 灯笼伞下（`bg_private_moment_rain`）

P1 · [储备原件](../../studio/scenes/reserve/plates/bg_private_moment_rain.jpg) · [需求单](requests/bg_private_moment_rain.md) · [试排](../../studio/scenes/acceptance/macro.html#bg_private_moment_rain)

BG-11 的街角雨夜，苏千问两条来路共用。伞下距离由人物层决定。

```text
原创恋爱视觉小说，16:9 二维无人空景，细彩线、分面赛璐璐阴影与局部手绘质感。上沿雨檐暖光，远处湿地映出冷蓝和暖黄，右侧脸旁留一块暗面。伞、折扇、地图、动作交给分层。青花只留给角色道具，不铺背景。雨丝只在虚焦的背景，冷调路面映出竖向的蓝灰和琥珀色光影。眼位与室内版一致。不画可读文字、标志或界面。下方 26% 保持低反差。
```

### [BG-49] 硅谷 · 全球审计室（`bg_audit_room_night`）

P0 · [储备原件](../../studio/scenes/reserve/plates/bg_audit_room_night.jpg) · [需求单](requests/bg_audit_room_night.md) · [试排](../../studio/scenes/acceptance/macro.html#bg_audit_room_night)

N03 回看，第二页只排送达与撤回状态。

```text
原创恋爱视觉小说，16:9 二维无人空景，细彩线、分面赛璐璐阴影与局部手绘质感。冷白拱廊、工作台和浅色空屏墙。右侧留达里奥站位。审计窗口、曲线、撤回、账号暂停与隔离回执按拍叠在屏上。左侧留矩形空屏和白色小桌，后方玻璃与浅灰分缝拉开纵深，克制的冷色天光。没有其他会话原文。不画可读文字、标志或界面。下方 26% 保持低反差。
```

### [BG-50] 江城 · 数据中心独立监控室（`bg_edge_room_night`）

P0 · [储备原件](../../studio/scenes/reserve/plates/bg_edge_room_night.jpg) · [需求单](requests/bg_edge_room_night.md) · [试排](../../studio/scenes/acceptance/macro.html#bg_edge_room_night)

D14 / N05 远程试跑，只叠干涉条纹。报价切回 1704 才出现。

```text
原创恋爱视觉小说，16:9 二维无人空景，细彩线、分面赛璐璐阴影与局部手绘质感。江城设备区的独立值班隔间。左侧一块空白监测屏，远处有隔门和检修走道。工作屏给干涉明暗条纹留框，右中部留裘老板站位。冷灰板墙、远处检修廊和监听席之间有实体隔门。黑色监测屏仅一块。没有机柜、头像、人名或会话。不画可读文字、标志或界面。下方 26% 保持低反差。
```

### [BG-51] 杭州 · 量化负责人夜间办公室（`bg_hangzhou_desk_night`）

P1 · [储备原件](../../studio/scenes/reserve/plates/bg_hangzhou_desk_night.jpg) · [需求单](requests/bg_hangzhou_desk_night.md) · [试排](../../studio/scenes/acceptance/macro.html#bg_hangzhou_desk_night)

D05 取包后才露全景。挂断时只取纸尾、桌沿和钢尺，取包前不能让桌上的包入画。

```text
原创恋爱视觉小说，16:9 二维无人空景，细彩线、分面赛璐璐阴影与局部手绘质感。杭州临湖高层量化负责人办公室，夜景。挑高转角窗外是湖面、城市灯火，远处一组低矮会谈椅，左侧通顶书柜、嵌灯、宽阔胡桃木桌和高背办公椅。双屏低亮回测曲线。取包后的左侧桌面上只有一卷下垂的热敏纸、一把压住的钢尺和旧帆布包。无实盘数字、品牌、机柜和数据中心。不画可读文字、标志或界面。下方 26% 保持低反差。
```

### [BG-52] 闻笙 · 车库里的旧书（`bg_garage_study_dusk`）

P1 · [储备原件](../../studio/scenes/reserve/plates/bg_garage_study_dusk.jpg) · [需求单](requests/bg_garage_study_dusk.md) · [试排](../../studio/scenes/acceptance/macro.html#bg_garage_study_dusk)

D11 寄过信、主动查看邮箱并发出纯文字补信才切到闻笙。

```text
原创恋爱视觉小说，16:9 二维无人空景，细彩线、分面赛璐璐阴影与局部手绘质感。旧书堆、素木工作台、车库工具墙和一台小终端。屏面留给纯文字。右侧给闻笙留位，旧画和铜扣后置。车库门在右，黄铜台灯在左，斜阳扫过纸页和木纹。台灯光留下暖色小岛，门边是较暗的蓝灰色。不画可读文字、标志或界面。下方 26% 保持低反差。
```

### [BG-53] 四号桌外 · 黄昏玻璃门廊（`bg_cafe_window_dusk`）

P1 · 二维新绘 · [需求单](requests/bg_cafe_window_dusk.md) · [试排](../../studio/scenes/acceptance/macro.html#bg_cafe_window_dusk)

第 25 天 `c05_lc023` 沿街走来，双星绫从立柱后出现。第 23 天 `c05_l034_pair` 在现稿只用文字写倒影，保留 BG-07。清晨茶案另用 BG-43。

```text
原创恋爱视觉小说，16:9 二维空景。初夏傍晚站在咖啡馆外，离橱窗两三步，眼高 1.5 米，35 mm 平视，沿门廊向右远处望。左柱和墨绿木格橱窗在近处，金杏色的晚霞映在窗上，下缘透出拼桌、藤椅与吧台。沿灰石砖步道依次可见浅色廊柱、延续的窗框与低矮的绣球花坛。取珊瑚色的云、梧桐树影和微紫的暗面。细彩线，分面赛璐璐阴影，局部手绘质感。下方 26% 降低对比。无人、无人体倒影、无室外桌椅、字牌、相机、布幡或青花纹样。
```
