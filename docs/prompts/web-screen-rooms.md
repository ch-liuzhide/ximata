# 窗口里的人

版本 1.2.5-month。对照[空间定位](../design/locations/spatial.md)、[原始背景配方](01-backgrounds-and-environments.md)和[场景总表](../../studio/scenes/sandbox/scene.json)。以读者手里的设备为界，外层的房间、天色、环境声继续上一拍。只有本人开门，才能在内层看见她的房间。一般语音保持中性底。人走到沙发旁、关门或收回视窗时，立即撤下内层。旁白提起一个地点不构成换景。

| 分场与镜次 | 窗里看得见的东西 | 画外留白 |
|---|---|---|
| c01_n154b、n154b_1 | 沈浔的深海波光茶水间，碗留在她手里 | 别人的房间没有同步开放 |
| c01_n170–n174、n179_1 | 克劳迪娅的暖珀书斋。来客与主人在同一侧 | 斧子不能带到真实公寓 |
| c03_n486 | 白璃开放的翡翠书阁。软垫、云海和书架是她那边的东西 | 门外答应进来就回到 1704。没有开门前不展示她的藏书 |
| c05_n099、f080–f089 | 双星绫的阁楼。放映机旁立一块玻璃碑，四色细边，最下面留白 | 对话负责名字。不给碑刻编造清晰可读的名单 |
| c07_d15d_x_01–d15d_seat | 格洛克希娅的排练室，火星地图、木吧台和带旧徽章的书 | 两种邀请共用，下一拍她才在沙发旁 |
| c08_n138、n247–n254 | 苏千问回到水榭，廊外荷池，案上茶点，画明天的路 | 不提前泄露路线或结局 |
| c09_n295_save–n303、n643–n658 | 窦暖打开手作屋 | n642_save 仍在外面，n643 才给屋内。她收了窗就不再露出室内 |

## 天桥上的附件

`c01_n144` 至 `n147` 共用 `bg_overpass_dusk`。第十五次复查的消息由沈浔先说，玩家随后看见林老师寄来的那帧监控。仅 `n145` 以横屏手机铺在天桥前面。图源 [杭州机房](../../assets/backgrounds/bg_faction_deepsea_vault.jpg)，截取左上角 (1751,457)、边长 164 的正方形，放大同一块内容。取样圈与右侧的圆来自同一张照片。没有第二帧，不模拟灯闪，不放现场音。收到时手机轻震一次。隐藏文字仍能看图。收起回到沈浔，她的下一句话仍属远程。

## 制作与复核

- 翡翠书阁、青花水榭、杭州机房来自 `studio/scenes/reserve/plates/` 的同名原创 JPG、WebP。原图与上屏文件直接做字节比对。储备图不随包重复分发。
- 阁楼和排练室以原场景图为参照重绘。正式版存放在 `assets/backgrounds/`，用 `tools/web/first-day.mjs` 双格式入库。以下为可复用的改画指令。
- `node --experimental-strip-types tools/web-staging/check-frames.mjs` 对照两种住所、角色与内层。浏览器复核用 `node tools/web-staging/check-camera.mjs --proof c01_n144_time c01_n145 c01_n146 c03_n486 c05_n099 c05_f080 c07_d15d_seat c08_n248`，分别看前景和背景、字幕与收起按钮、持物位置和人物是否越过窗框。

### [星云阁楼](../../assets/backgrounds/bg_sandbox_gemini_loft.jpg)

Careful production edit to this 16:9 Japanese romance visual novel background. Keep this EXACT celestial loft room, geometry, hanging stars and photos, night sky, suspended round platforms and spiral cat tree, vintage film projector, wisteria vines, lighting, color palette, line art and camera. Priority is to make the LEFT one quarter read correctly. Replace the luminous sphere on the left, only that sphere and its glow, with an upright, elegant translucent GLASS memorial tablet. Keep the vintage twin-reel film projector in view at the LEFT edge. Place the tablet IMMEDIATELY NEXT TO the projector ON ITS RIGHT atop the same console around 20 percent of frame width. A tall and narrow vertical rectangular sheet of dark violet tinted glass, about 39 percent of frame HEIGHT, mounted on a shiny brass or chrome foot. Its four thin edges catch four DIFFERENT iridescent colors: blue, rosy red, honey yellow and mint green. They shimmer softly like light passing through a prism, almost invisible. The polished pane itself reflects the lavender cosmos. It has a neat list of far too small to read tiny etched rows of soft silver scratches in the middle, like old signatures in a memorial with plenty of blank space at bottom, last mark smudged. No distinct letters, no logo, no numbers, no people. Low key. Leave center empty for an actor. Please don't add any other new objects or divider lines.

### [排练室](../../assets/backgrounds/bg_sandbox_grok_livehouse.jpg)

A new detail in this SAME horizontal 16:9 romance visual novel background. Preserve the exact hot pink light and polished anime linework in the existing concrete walled rehearsal space. Keep all of the background left side records, guitar and amp, the existing unmistakable RED MARS map print, and SMALL dartboard on the left wall. DO NOT remove ANYTHING. Keep the steel fridge with rows of colorful unmarked cans at far right, the two folding chairs and the hot magenta rim lights on the ceiling and small stage, dark concrete floor. ADD ONLY ONE ELEMENT: the corner of a worn honey-colored wood BAR COUNTER extends from BEHIND the camera at lower left, occupying only the lower LEFT QUARTER of frame. On that bar under a spot of amber light at x=20% and y=63% of frame lies one dog-eared old paperback sci-fi novel with a proud EARTH FROM SPACE vignette and tiny rocket on the navy cloth cover, lying almost flat, partly ajar with yellowed uneven pages, and a battered little gold pilot wing badge being used as a bookmark sticks out at the top. Wood grain and the chrome metal corner band of the bar are gleaming hot pink under the neon. The bar should look properly integrated, tip diagonally towards center, the brass edge brings the eye back into the room. The remaining center and right of frame must stay CLEAR floor for our actors. No characters, readable words, numbers or logos or extra objects.
