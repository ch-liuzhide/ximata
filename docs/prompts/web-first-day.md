# 从 1704 的早晨到「我回来了」

基于本轮对序章和人物动作的明确委托。独立版沿用项目的二维绘制、分场、三项内选择和分支结构。用 [wandan-scenes](../../skills/wandan-scenes/SKILL.md) 核对库存。固定视点用二维空景，书页、消息、送达时间和播放器按钮各自留给游戏层。主角手机和桌麦只操作故事数据。没有任何真实群聊发送、摄像头或录音权限请求。

## 从哪一拍开始

现稿 `1.2.5-month` 先让男主说清自己的住处、工作和写 OmniAI 的缘由。前三拍只见晨光里的枕头和小说。第四拍提起昨晚装第七个 AI 时读的小说，才出现书友群。拍照发群后去刷牙，想好要写的话，选完在书桌前落笔。两路都先发「早」试通本地 DeepSeek，随后只关显示器。见[开头原文与两种选法](../plans/54-script-clarity.html#OPEN)。

午饭榜第一名是白米饭。下班刚挤到地铁窗边就闻见牛肉汤味，出站躲雨买挂面，到家先查外卖时间。按亮显示器，才看到六个云端窗口和一台本机。怕七个声音同时报菜名听不清，先点白璃的试音。选外卖才下单。先在桌边腾椅子，两个人盯了好一会儿地图，他坐不住才跑到连廊等。骑手挂好袋子还是顺手按了门铃，两人隔着一步对看。镜头沿用[现有空间](../design/locations/spatial.md)。原需求单保留提单时的节点，本页标明当前用法。

从试音、松开群发、雨滴落桌到听见「欢迎回家」，[首夜的书桌](../plans/14-scene-coverage.md#首夜的书桌)保持同一个视角。玩家能在左屏查问候语，在主屏看她们抢座。请她们等一秒，窦暖抢着答应，才有理由去试键盘、桌麦和镜头。等白璃也抬手要一秒，男主才犹豫要不要退出。饭后再问从哪里来，现场证据留给小票和当晚试验。

`c01_n014_self` 男主怕重开后只剩下自己画的那张图，才问自己不说话时她们还会不会接着想。留一拍安静，再听克劳迪娅反问。三种晚饭分别用纸巾、耳机和老板的反应试探。饭后回到原双屏核对回执。饭后的 `c01_n028_pick` 提供三种追问，原话只在调出来核对时显示。折痕和手抖沿用小票与文字。到 `c01_n028_yes` 男主才答「信」。窦暖的关灯玩笑接原有深夜室内。无需新增。见[分支与复用说明](web-desk.md)和[试读](../plans/50-script-rewrite.html#questions)。

## 新画面与可复用提示词

以下均用内置 ImageGen。共用画风和逐图提示依次拼接。原图存于 `.raw_assets/backgrounds/first-day/`，游戏读取对应双格式。

A single wide full-bleed 16:9 landscape key background painting for an original high-budget East Asian romantic anime visual novel. Requested 1920x1080 ratio. Fine delicate warm-colored ink lines, confident clean perspective and a few planes of subtle cel shadows, layered hand-painted gouache textures and natural bounced light. A production anime illustration, quiet and specific, never a photo. Allow the bottom 26% to lose contrast under dialog. No people, lettering, typography, logos, product text, game UI, watermark, panels, picture frames or borders. 

### [枕边书友群](requests/bg_1704_pillow_day.md)

`c01_n001` 至 `c01_p03` 复用 [`bg_1704_pillow_day`](requests/bg_1704_pillow_day.md)。仅 `c01_p03` 叠群聊，`c01_p04` 改看 `cg_host_volume_twelve` 的左右两页。无需新增。

Repaint the first illustration with the same composition and fine line-art fidelity. A reader has woken up at 7:20 am in the morning. Keep the stack of two worn pastel light novels and a frayed teal ribbon on LEFT, the muted cornflower blue cotton duvet with softly wrinkled folds in the foreground. Remove the sofa cushions behind, replace with a LOW straight warm walnut wooden headboard with subtle vertical wood grain and two ivory white rectangular cotton sleeping pillows lying side by side. Remove the jointed desk lamp and the table altogether from view, just bedding. Natural gentle honey-colored sunlight in ONE broad diagonal strip across these folds from the unseen window, NO horizontal blinds, no harsh striped glare. Leave soft negative space in center and right of blue quilt for a phone to be added in game. NO phone or tablets, hands, people, clock, bedside object, lamps, furniture, room, background, visible windows or lettering. The second reference is only for design continuity of pillows, bedding, headboard.

### [含着牙刷](requests/bg_1704_basin_day.md)

`c01_p04_hand` 复用 [`bg_1704_basin_day`](requests/bg_1704_basin_day.md)，只想要写的句子。`c01_p05` 或 `c01_p04_free` 切到 `bg_desk_day`，用文字说明页边批注，本机对话框只显示早安问答。无需新增。

Edit the illustration. Preserve its exact basin, toothbrushing foam, stream of water, running chrome faucet, blue cup, open toothpaste tube, little shelf with plant and folded teal towel, color and framing. Replace the entire doorway and everything beyond including the city and furniture on the far right with the continuing tiled wall of this tiny interior bathroom. Soft warm light from a source out of sight, diffuse reflection. In this spot add a brushed chrome hook with a rumpled pale cream washcloth, hanging over the same pale sage square tiles. No window, no city, no furniture or other room outside or reflected. No toothbrush visible because it is in use by the unseen player.

### [渡江时，雨来了](requests/bg_metro_car_rain.md)

c01_p_rail 下班途中 · 已接入 [`bg_metro_car_rain`](requests/bg_metro_car_rain.md) · [地点](../design/locations/overpass-night-street/location.md)

Edit the given illustration of the local riverside metro. Keep the exact camera, chrome handles, left door panels, sky blue seat and soft hand painted materials. A beautiful storm approaching in early evening: cool thin violet rainclouds sweeping over a still warm apricot sunset, gold towards the horizon rim. The distant low bridge and a patch of pale silver river are recognizable. Big glass window with isolated pinpoints of actual rain just starting. Very few droplets, street lights reflecting on the glass, as the first splashes hit the glass. Warm ceiling lights. Emptiness in a single section of the car. Do not add text, figures, signage or people.

### [躲进便利店](requests/bg_corner_store_rain.md)

c01_p10 · 已接入 [`bg_corner_store_rain`](requests/bg_corner_store_rain.md) · [地点](../design/locations/overpass-night-street/location.md)

Cozy neighborhood convenience store by a raised metro viaduct in a contemporary Chinese city at rainy blue hour. A shopper's eye looking diagonally across a small wooden endcap shelf by a fogged glass storefront and entrance door. Clear focal point at middle LEFT: a small neat row of a few tall bundles of pale dried thin straight Chinese noodles standing upright, wrapped in clear cellophane with plain narrow blue and ivory bands, not ramen cups. Beyond, warm glowing shelves and a refrigerator stocked with orange juice and green tea bottles. Right half is a picture window streaked with rain and a glimpse of an empty city crosswalk, concrete bridge pier, bus shelter and shop lamps reflecting in fresh puddles outside. Dark umbrella stand with one transparent folded umbrella, ochre entry mat, polished tiles, warm indoor strip lights reflected on the window. Rich painterly detail and quiet atmosphere, 37mm, natural perspective. No people, no cashier, NO signage, no letters or logos anywhere. Through the window we see an indoor view out to the sheltered station in the reference, a glimpse of the B staircase and the blue-tarpaulin stall to the far right outside, soft and defocused, no legible signs. Teal door frame, blond wood shelves and coolers along the street window.

### [楼下便利店](requests/bg_storefront_night.md)

c07_f26b_m1、c07_f30a_app5、c07_f30a_sty5、c08_n146、c08_l_005_x1、c08_f_005_x1 各自停在店前的段落 · 已接入 [`bg_storefront_night`](requests/bg_storefront_night.md) · [地点](../design/locations/overpass-night-street/location.md)

Exterior reverse angle looking into the SAME store from under the awning on the sidewalk. The tall single dark teal framed entrance door from reference is now on the LEFT, amber doormat and umbrella inside to the RIGHT of it. Warm wooden endcap shelf of the dry thin noodles on the far RIGHT, and fridge of bottled golden tea and green tea with pale caps behind. Do not mirror frame. The black railings, blue stall and stair or street outside in the reference are BEHIND the camera. The awning is a narrow pale golden ochre. Wide eye-level view, three-quarter angle, see the sidewalk and storefront, clear middle for a visitor. Just after rain, dark silky navy and warm city streetlamp reflections on pavement, no more falling rain, paving slabs. No letters, text or signage at all. Revision. Edit the FIRST image. Do not change camera, store architecture, lighting, shelving layout, empty sidewalk or colour direction. Preserve exactly this 16:9 anime illustration. Apply these three small continuity corrections only. 1. In the narrow strip immediately LEFT of the glass entrance door, replace the solid panel of wall between tree and door with a vertical narrow rectangular clear glass sidelight with dark teal frame all around matching the glass panel on the other side of the door. We see the shop through this panel. Keep the single door at the same position. 2. The dark umbrella stand behind the glass pane at the right of the door must be INSIDE. Show continuous sill of the dark teal lower window frame passing horizontally uninterrupted IN FRONT OF and occluding the bottom of the umbrella stand. Top of the umbrella entirely visible behind the glass. 3. On the noodle stand far RIGHT there are three long plastic bundles of noodles. Change ONLY the center one’s narrow paper band to ivory cream, so they are blue, ivory, blue as seen inside in the second illustration. No text, no logos, no characters.

### [雨夜刷外卖](requests/bg_home_corridor_rain.md)

c01_p_hall，进门前看送餐时间。c01_n019b_wait_hall，外卖一路在连廊等。c01_p11 和 c01_n019b_wait 均已在屋里 · 已接入 [`bg_home_corridor_rain`](requests/bg_home_corridor_rain.md) · [地点](../design/locations/1704-geek-studio/location.md)

Edit this exact rear apartment corridor. Preserve all architecture, door panels, horizontal silver handle on the LEFT edge, hinges right, lamps, same roofline silhouette beyond the black railings, and exact perspective. Change ONLY weather to a rainy night, translucent fine drops of cold rain visible outside the right railing, subtle warm purple and blue wet reflections on tiles by railing; dry by door under shelter. The inland amber rooftop water tank and the small red tower crane on the right remain. No river, no waterfront, no viaduct. Door closed, bare, no bag, no text.

### [门把上的晚饭](requests/bg_home_delivery_night.md)

c01_n019b_pickup，仅外卖一路。c01_n019b_bell 已提袋回到桌前 · 已接入 [`bg_home_delivery_night`](requests/bg_home_delivery_night.md) · [地点](../design/locations/1704-geek-studio/location.md)

Edit the rain-night corridor in the reference. Same wooden apartment door on the left and rain-streaked dark railings and blurred city rooftops at right. Cinematic intimate 50mm close shot of the LEFT door's horizontal satin silver lever handle visible near top left, properly mounted. Hooked on that handle is ONE translucent milky takeaway bag, weight pulling its two handles straight up. Through it the silhouettes of two distinct tall sealed takeaway tea drinks with pale and brown sides and two stacked low rectangular takeaway food boxes are visible, unbranded, no visible lettering. A small folded blank paper receipt stapled to the bag. The bag fills the middle left of the composition, whole bag visible against dark walnut at 25-65% of frame height, bottom well clear of the floor. Droplets on the plastic catch warm lamplight, shadow of bag on wood. Distant railing and rooftop lights out of focus, absolutely no river. No hands or people, no doorknob on the wrong side, no on-screen labels.

### [入户连廊 · 背江](requests/bg_home_landing_night.md)

c10_s14_01、c03_n144、c07_te_sty06 等站在 1704 门外的晴夜。其他住处只取门页局部。 · 已接入 [bg_home_landing_night](requests/bg_home_landing_night.md)

Edit this exact anime background. Preserve the left two-thirds as closely as possible, perspective and precise position of the apartment door, door handle and hinges, wall lamp, ceiling, gray tiled floor and black railings. The door is bare, no bag. Completely replace the view beyond the right railings. The corridor on the seventeenth floor looks INLAND away from the river. It looks down on contiguous dry lower office rooftops, soft varied residential windows and distant blue hills behind, a tiny ochre cylindrical water tank on one rooftop near the right edge and a distant silhouetted small red construction crane to the left of the tank. Deep indigo violet clear evening, warm points of gold and lights, gently luminous cloud streaks. No twin towers, high-rise pair, river, any body of water, bridge, viaduct, rain or city signage.

### [厨房 · 晨光](requests/bg_1704_counter_day.md)

c03_n390、c03_n590、c06_n507、c06_n729 等 1704 早间备餐。 · 已接入 [bg_1704_counter_day](requests/bg_1704_counter_day.md)

Re-establish the kitchenette from the full apartment view in the first illustration, eye level straight on from the open kitchen aisle FACING THE WALL, tightly framed. ONLY in the far LEFT fifth of the frame a narrow pale dusty mint two-door retro fridge, silver handles on its right. Extend to its RIGHT a compact 2 meter WHITE countertop with muted mint-sage fronts and slatted warm walnut upper cabinets. Small chrome tap over a stainless sink near the LEFT by the fridge. A single portable small ivory oven with dark glass in the far RIGHT, on this countertop. Warm white small square tiled backsplash, two spice jars and a little hanging whisk. Please use the SECOND reference for exact oven, materials and illustration style NOT layout. A light wood cutting board on a narrow wooden prep trolley in the immediate foreground, empty, soft grain. Calm bright morning daylight coming from far OFFSCREEN LEFT projects shadows to the right. No beams, no window at all, no exterior, no desk, no bed, no curtain, no second room. No prepared food or dishes, no person. The spacious composition leaves the back wall and a little open space in the middle for the character to be layered later.

### [厨房 · 灯下](requests/bg_1704_counter_night.md)

c01_n017a_water、c02_be01_stove 等 1704 夜间烧水煮面。 · 已接入 [bg_1704_counter_night](requests/bg_1704_counter_night.md)

Relight this same morning view for a rainy NIGHT indoors. Keep EXACT composition, identical fridge at LEFT, countertop, oven at RIGHT, fixtures, scale, shadows direction, edges and perspective. Warm peach under-cabinet lamp and apricot ceiling light mix with faint ambient indigo spill from offscreen left, beautiful glowing tile reflections, moody quiet. No daylight, window, door, view of outdoors, food or pots.

### [街角店 · 签书桌](requests/bg_cafe_corner_day.md)

c08_fe_02、c08_fes_02，室外签书。 · 已接入 [bg_cafe_corner_day](requests/bg_cafe_corner_day.md)

View from OUTSIDE an understated dark pine-green corner cafe on a leafy Chinese city street by day. This is the shop in the references approached from the street. THREE-QUARTER angled view emphasizing its architectural CORNER: from the corner pillar near 45 percent width a line of large rectangular green framed side windows recedes into the distance to the RIGHT under narrow dark awning, reflecting trees, walk, railings and the sky, interior mostly hidden by reflections with the narrow END of one blond oak table and two bentwood cane chairs faintly visible side by side along the receding wall through glass. Facing us to LEFT of the corner on a separate short facade is a single closed green door with narrow frosted glass panes, brass handle, small brass bell. Leaf shadows, trailing vines, blue hydrangeas, tidy stone paving, dappled morning. In FRONT of the cafe on the sidewalk across lower center place a separate totally bare warm wooden rectangular signing table, its rear edge at 68 percent height, clear stage for guests. Absolutely NO second door, no extra window looking at a bar from the front, no words. Revision. Keep this exact daytime composition, table and architecture, sunlight, objects. ONLY retouch the brass chime on the LEFT DOOR. It hangs on the INTERIOR of the door BEHIND the fluted frosted glass, so the pane obscures nearly all details. There is NO metallic ornament on our side of the door, no chain or tassel. Show only a very blurry hint of pale gold BEHIND THE GLASS and entirely occluded by the uninterrupted dark green horizontal door bar, just as in the SECOND reference but daytime. No other changes.

### [街角店 · 看过玻璃](requests/bg_cafe_glazing_dusk.md)

c05_lc023、c05_ls024_print、c09_n224 等店外。 · 已接入 [bg_cafe_glazing_dusk](requests/bg_cafe_glazing_dusk.md)

Edit this exact reference illustration. Same camera, one green bell door on the left of the corner and the long glazed side on the right. ONLY remove the outdoor wooden signing table, replace its footprint by original empty clean paving slabs. Change time of day to luminous apricot sunset, tiny warm light pools inside, warm reflections of trees and sky on the same panes, indigo leaf shadows, painted golden silhouettes, leave middle right free to overlay a standing visitor. No added objects. Please place the windchime behind the textured door glass instead of on its outside, only a faint golden glint remains. Revision. Retain the FIRST image absolutely intact, same orange sunset, framing, colors, tree branches, hydrangeas, glass shop and paving. Correct just the small wind bell on the left green door. There is NO ornament whatsoever on the outside of the door. Delete all of the dangling chime and its tubes. The green door has continuous clean dark horizontal green rails, nothing drawn on those dark rails, NO METAL LINES crossing the dark rails. Only frosted, opaque fluted glass with softly glowing light from behind. Brass door handle unchanged, no signage, no new furniture.
