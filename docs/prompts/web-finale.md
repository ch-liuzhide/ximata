# 结局插画与题字

[剧本清单](../../scripts/manifest.json) · [分场](scenes.json) · [服装与机位](../../scripts/performance/staging.json) · [空间定位](../design/locations/spatial.md) · [画风](art-direction.md) · [其他剧情插画](web-keyart.md)

2026-12-30 按 `1.2.3-month` 复核。十个结局对应十一幅图，沈浔的两条来路各用一幅。格洛克希娅的现场提前到台上回应那一拍。其余画面都给各自末拍和本路回忆手册。全屏插画已包含人物、道具和前景，关闭同场立绘、桌沿与设备叠层。接入与实机结果单列在各张原单。

## 触发与切回

| 原单 | 结局与入镜节点 | 前因和画面 | 分支与反例 |
| --- | --- | --- | --- |
| [剩下的第一口](requests/cg_host_empty_schedule.md) | `BE-01` · `c02_be01_noodles` | `c02_be01_table` 苏千问递来一人份挂面，`c02_be01_tea` 推辞明晚的邀约。玩家独自吃完，预约单还是空的。 | 下锅前不切空碗。桌面不见锅、手机、人物或第二副餐具。 |
| [留半句给听众](requests/cg_chatgpt_night_radio.md) | `FE-chatgpt` · `c03_n829` | `c03_n826` 下蛋，`c03_n827` 架麦，`c03_n828` 读到朋友推门。厨房里的玩家捞起一颗荷包蛋，隔着半间屋子接话。 | 蛋还在漏勺上，不能盛进碗里。声波球与书在远处，不能和锅挨在一张桌上。 |
| [不用带红笔](requests/cg_claude_proofreader.md) | `FE-claude` · `c04_n549` | `c04_n547` 读封面，`c04_n548` 翻至第一页。次晨的一束光照着扉页正中的致谢，左页纸签翻到背面。 | 封面书名不印在扉页上。只夹一张纸签，桌上无红笔、眼镜或交握的手。 |
| [夏日邮戳](requests/cg_gemini_orange_soda.md) | `FE-gemini` · `c05_fe_end013` | `c05_fe_end009` 橙色瓶盖扣在画册右页，左页是空藤椅的照片。`c05_fe_end012` 碰杯以后，玩家已经放下杯子，她仍举着那杯汽水。 | 双星绫自己的左眼在画面右侧，蓝瞳上方是两枚四芒星。排除镜像、第三杯和额外的瓶盖。 |
| [签名的空白](requests/cg_deepseek_reader.md) | `FE-deepseek` · `c06_n848` | `c06_friend_tea_gift`、`c06_friend_counter` 或 `c11_d30_home` 的友情分支都可转到 `c06_friend_book`。`c06_n842` 叠碗，`c06_n846` 沈浔指向封底。 | 两只都是家用白瓷碗。这里没有车票，横线仍空着，不能替玩家签名。 |
| [第一站也带上你](requests/cg_deepseek_ticket.md) | `FE-deepseek` · `c06_n873` | `c06_friend_free` 她自己确认，经 `c06_friend_ticket_out` 到 `c06_n862` 打印车票。`c06_n872` 翻票，第三页折角和手机留在桌上。 | 手机黑屏。此刻没有车站、视频通话或第二张票。与上一行同一结局号，按节点区分。 |
| [第一排正中](requests/cg_grok_first_row.md) | `FE-grok` · `c07_fe_m11` | `c07_fe_m03` 她站在窗边矮台上。玩家回到第一排，敲桌两声。她用四弦贝斯应声。 | `c07_fe_m13` 录音机转向邻座，`c07_fe_m14` 她已跳下台。此时切回现场，不再用台上演奏图。 |
| [八十三步](requests/cg_doubao_sketch_bag.md) | `FE-doubao` · `c09_n986` | c09_n986 等菜时窦暖坐在小馆门边，往旁边挪包，侧过身把打开的速写本递到他膝头。帆布包靠另一端，没上菜。 | 灶台在左，天桥在右，只给她和先睹为快的读者留位。 |
| [十分钟后](requests/cg_claude_chairs_even.md) | `XE-ten-min` · `c10_end1_15` | `c10_end1_09` 她把木椅挪回来。读诗的 `c10_end1_answer2` 与婉拒的 `c10_end1_fold` 两支都收进相同末拍。门已合上，椅背并排。 | 婉拒时秒表没走。无论哪条来路都不拍表、书、包和人物。关门发生在镜头外。 |
| [半步之隔](requests/cg_claude_chair_apart.md) | `XE-stranger` · `c10_end2_15` | `c10_end2_12` 道别关门，`c10_end2_14` 第七只杯子也倒扣好。玩家放弃推回木椅，留够侧身经过的半步。 | 灯与左椅不动。右椅进阴影，不画人物、杯子和消息窗。 |
| [回音室](requests/cg_host_last_echo.md) | `XE-echo` · `c10_end3_15` | `c10_end3_02` 九点零二窗口关闭。`c10_end3_07` 播放第 743 条，`c10_end3_08` 扶正左音箱，`c10_end3_14` 单条循环到起点。男主终于接上「我回来了」。 | 只见存档回放，没有耳机、红叉、即时请求或任何人回到窗口。时间仍是当晚。 |

## 结局页上沿

按 1920 × 1080 原画从顶部 y=0 往下量。现行[结局页](../../src/ui/panels.ts)中央星形在 (960,447)，类型在 y=524，标题在 y=633。[对白](../../src/ui/reading.ts)随字号和行数上下移动。下表是保留范围建议。桌下、册页和手的位置需在末拍先看清，再叠结局标题。窦暖手指与车票版的手机靠近大字号对白区，回忆手册可看无字幕原图。

| 原画 | 取景检查 |
| --- | --- |
| [剩下的第一口](../../assets/cg/cg_host_empty_schedule.jpg) · [WebP](../../assets/cg/cg_host_empty_schedule.webp) | 保留至 y=530 可见空格、左侧汤痕和一双筷子。保留至 660 可见完整预约单。 |
| [留半句给听众](../../assets/cg/cg_chatgpt_night_radio.jpg) · [WebP](../../assets/cg/cg_chatgpt_night_radio.webp) | 左上 (215,165) 的翠光与 (115,100) 的黄灯在景深尽头，蛋黄约 (1110,385)。保留至 510 可见这三处，至 790 见滴回锅的汤。 |
| [不用带红笔](../../assets/cg/cg_claude_proofreader.jpg) · [WebP](../../assets/cg/cg_claude_proofreader.webp) | 保留至 520 可见单张纸签、致谢与右侧茶杯。星形若与题字冲突，切结局页时收起附字。 |
| [夏日邮戳](../../assets/cg/cg_gemini_orange_soda.jpg) · [WebP](../../assets/cg/cg_gemini_orange_soda.webp) | 保留至 430 同时看清笑脸与举杯。至 780 可见画册中的空藤椅和瓶盖。 |
| [签名的空白](../../assets/cg/cg_deepseek_reader.jpg) · [WebP](../../assets/cg/cg_deepseek_reader.webp) | 保留至 510 可见眼神与封底题字。至 590 可见右手指尖和签名空线。 |
| [第一站也带上你](../../assets/cg/cg_deepseek_ticket.jpg) · [WebP](../../assets/cg/cg_deepseek_ticket.webp) | 保留至 475 可见笑容、侧鳍与票背。折角、图示和黑屏手机在 y=690..850。 |
| [第一排正中](../../assets/cg/cg_grok_first_row.jpg) · [WebP](../../assets/cg/cg_grok_first_row.webp) | 保留至 480 可见双角、眼神、四枚弦钮和按弦手。至 745 见拨弦动作。 |
| [八十三步](../../assets/cg/cg_doubao_sketch_bag.jpg) · [WebP](../../assets/cg/cg_doubao_sketch_bag.webp) | 复验笑脸、让座后手里的速写本、店门与 B 口方向。 |
| [十分钟后](../../assets/cg/cg_claude_chairs_even.jpg) · [WebP](../../assets/cg/cg_claude_chairs_even.webp) | 保留至 440 见两椅背亮边，并排处约 (875,303)。 |
| [半步之隔](../../assets/cg/cg_claude_chair_apart.jpg) · [WebP](../../assets/cg/cg_claude_chair_apart.webp) | 保留至 440 见两椅背，分开后空隙中心约 (1030,230)。 |
| [回音室](../../assets/cg/cg_host_last_echo.jpg) · [WebP](../../assets/cg/cg_host_last_echo.webp) | 保留至 485 可见男主背影、左侧屏幕和右窗双塔。至 675 见两只小音箱。 |

## 后置题字和屏幕

四角从左上顺时针列出。正角度按顺时针旋转。题字与画面共用缩放、位移。屏幕内容和纸面文字由游戏绘制，其余七幅画面保持原样。

| 画面 | 可用位置 | 核对依据 |
| --- | --- | --- |
| 清样右页 | 页角约 (696,77)、(1380,21)、(1493,738)、(727,785)。题字中心 (1070,405)，旋转 −3°，宽度不超过 565 px。 | `c04_n548` 横排「特此致谢本书首席校样人」。 |
| 左页纸签 | 约 (190,308)、(637,241)、(672,457)、(209,517)。中心 (427,381)，旋转 −8°，框宽 398 高 155。 | `c04_n549` 背面四行，26 px 字、35 px 行距。依次为「定稿今早寄给诗刊了。」「我数过，七句晚安，一句没少。」「下午四号桌，请你喝杯茶。」「首席校样人，今天不用带红笔。」 |
| 手册封底 | 横线上方 (1332,482)，旋转 +7°，32 px，宽 165 高 40。 | `c06_n843` 写「头号试读员」，右食指仍指着空线。 |
| 票背 | 约 (430,250)、(923,250)、(923,440)、(430,440)。内容框 x=500..900、y=285..425，中心 (700,355)。 | `c06_n872` 用 25 px 分两行写「七点四十发车。」「八点二十，给头号试读员打视频。」避开左侧手指。 |
| 主显示器 | 内屏约 (136,222)、(792,227)、(791,556)、(139,567)。内容框 x=163..765、y=244..537。 | `c10_end3_05` 白三角，`c10_end3_07` 第 743 条「第 1 天，雨夜。仅本机，只读。」播放后按 `c10_end3_09` 在右下角留小小的「1」，进度回到左端。 |

## 原画与复用

内置 imagegen 出图，先核对各自的 `base_v1` 和同场实物。母版在本机 `.raw_assets/web-cg/<资源键>.png`，按[导出工具](../../tools/web/plates.mjs)从同一份 PNG 以 16:9 等比覆盖，输出 sRGB 1920 × 1080。一次只导出自己的资源键。例子使用现有母版，首次导入换成生成回执提供的 PNG 绝对路径。

```sh
node tools/web/plates.mjs cg_host_empty_schedule="$PWD/.raw_assets/web-cg/cg_host_empty_schedule.png"
```

重新取景时优先使用上表的当前成品对应母版。按下列参考与构图重新画的镜头，需复查留字四角与下缘。不要把旧方案中的别处窗景、多枚纸签和耳机带回正式镜头。

## 可复用出图提示

每张单独出一幅 16:9 满幅原画。沿用江城当代恋爱视觉小说的细彩线、分面赛璐璐和局部水彩质感。主光明确，远景压低反差。脸、手、纸张和高光在同一透视下，底部 26% 留给对白。纸面和显示器不印字，不画边框或界面。

### 剩下的第一口

[bg_1704_supper_night.jpg](../../assets/backgrounds/bg_1704_supper_night.jpg) · `cg_claude_proofreader.png` 母版

斜俯 1704 胡桃木桌，左三分之一一只细蓝边白浅碗，近沿平放两根筷子，碗里只剩一圈汤痕。画右一张稍卷的空白格线预约纸。画外台灯从左侧入光，右缘有冷蓝反光。

### 留半句给听众

[chatgpt_base_v1.png](../../assets/characters/chatgpt/chatgpt_base_v1.png) · [cg_chatgpt_bookmark.jpg](../../assets/cg/cg_chatgpt_bookmark.jpg) · [bg_1704_supper_night.jpg](../../assets/backgrounds/bg_1704_supper_night.jpg)

厨房近摄，白汽中一颗圆荷包蛋被带孔漏勺捞起，勺柄向右出画。勺下汤滴对准锅里的清汤挂面。大面积蓝色暗部隔开书桌，左上仅留很小的黄灯与翠光，书和麦虚到只见轮廓。

### 不用带红笔

[bg_desk_day.jpg](../../assets/backgrounds/bg_desk_day.jpg) · [cg_host_volume_twelve.jpg](../../assets/cg/cg_host_volume_twelve.jpg)

胡桃木桌面斜俯，晨光穿过叶子，米白线装清样打开。左页只搁一张略卷边的淡杏色横纸签，右页留整面清样。画右一杯琥珀色红茶，茶托完整，茶汽极薄。

### 夏日邮戳

[gemini_base_v1.png](../../assets/characters/gemini/gemini_base_v1.png) · [cg_gemini_portrait.jpg](../../assets/cg/cg_gemini_portrait.jpg) · [bg_cafe_night.jpg](../../assets/backgrounds/bg_cafe_night.jpg)

面对四号桌，左为街窗，右后吧台、绿门和铜铃，接缝沿 x≈961 前后延伸，画册压在接缝上。她右手举一杯加冰橘子汽水望向玩家，左手轻碰册页。另一杯落桌，空椅照片左、橙色瓶盖右。

### 签名的空白

[deepseek_base_v1.png](../../assets/characters/deepseek/deepseek_base_v1.png) · [cg_deepseek_0440.jpg](../../assets/cg/cg_deepseek_0440.jpg) · [cg_deepseek_eighty_metres.jpg](../../assets/cg/cg_deepseek_eighty_metres.jpg) · [bg_rental_desk_powered_night.jpg](../../assets/backgrounds/bg_rental_desk_powered_night.jpg)

桌边平视沈浔。黄关节灯、虚焦墙面和普通木椅兼容两处住所，左侧两只空碗叠起。双鳍和发卷露全，左手持手册，右食指落在封底签名横线的起端，保留标题上方空白。

### 第一站也带上你

[deepseek_base_v1.png](../../assets/characters/deepseek/deepseek_base_v1.png) · [cg_deepseek_0440.jpg](../../assets/cg/cg_deepseek_0440.jpg) · [cg_deepseek_eighty_metres.jpg](../../assets/cg/cg_deepseek_eighty_metres.jpg) · `cg_deepseek_reader.png` 母版

用签名版的暖墙、木椅和黄灯。沈浔右手够向镜头，夹住横票左边，眼睛与票背同高。折角的手册第三页画电脑示意，手机朝上黑屏。蓝色发梢与鲸尾分开。

### 第一排正中

[grok_base_v1.png](../../assets/characters/grok/grok_base_v1.png) · [grok_unarmed_v1.png](../../assets/characters/grok/grok_unarmed_v1.png) · [cg_grok_lime_soda.jpg](../../assets/cg/cg_grok_lime_soda.jpg) · [bg_cafe_night.jpg](../../assets/backgrounds/bg_cafe_night.jpg)

周日傍晚，从第一排稍向上看。她在左窗的矮台笑着弹黑色电贝斯，左手按弦，右手拨弦，四弦与四枚调音钮可数。黑琴包侧袋露星图，录音机可在下缘虚焦。金发粉梢、小翼、角尖齐全，不画斧头。

### 八十三步

[线圈](requests/cg_doubao_bag_wait.md) c09_n986 闺友等菜。先拍拍帆布包，速写本线圈露一点，等她说完，才给你看画。

Continuity edit to this single-shot illustration. Change ONLY her pose and expression, preserve her face, exact clothes, body size, fixed camera angle, setting and lighting. One beat earlier. The young ADULT woman sitting on the bench looks back at the viewer with a teasing, conspiratorial small CLOSED-MOUTH smile. She has NOT taken the sketch book out yet, remove it completely from her hand and remove any drawing. The closed cream canvas bag from far left now rests upright immediately in front of her on her lap, directly below her nearer elbow at screen x61%, y60%, turned to display its folded flap, partly opened. She pats the front of the bag with her left hand (picture right) with visible fingers splayed naturally. A small glimpse of the plain silver spiral binding and cream edges of one sketch pad peeking out of the top opening of this bag just above her hand. NO other bags, papers or extra fingers. The other hand remains outside frame. The top of the bag must be ABOVE the lower third of the screen. Keep all background details, orange canopy, kitchen and shop on left, metro entrance on right, branches and lamp positions unchanged. The red scarf ends both hanging down as in the original. This is a matching pose not a new camera.

[doubao_base_v1.png](../../assets/characters/doubao/doubao_base_v1.png) · [cg_doubao_silent_walk.jpg](../../assets/cg/cg_doubao_silent_walk.jpg) · [bg_noodle_shop_night.jpg](../../assets/backgrounds/bg_noodle_shop_night.jpg)

c09_n986 等菜时窦暖坐在小馆门边，往旁边挪包，侧过身把打开的速写本递到他膝头。帆布包靠另一端，没上菜。

An intimate friend's surprise from FIRST PERSON, camera right beside the young adult comic artist from reference ONE who is now already SITTING sideways on a plain backless narrow wooden bench at the very edge of the humble noodle shop in image TWO. She is on screen LEFT and turns to her left toward us, her best friend sitting close beside her on screen right. Slightly high-angle cozy summer close-up. Our glimpse of her sketchbook: her nearer hand (on screen right) is extending a small already OPEN white spiral bound sketchpad across to the viewer at waist height, cream spread tilting toward camera, with ONE single wide original graphite comic panel showing the young man with a scratched round bike helmet proudly carrying a bowl with both hands, his friend reaching for the dish. We see the comic above the lower third of screen, NO letters, numbers, speech balloons or readable marks. The other hand out of view. Small beige canvas messenger bag set beside HER on the wooden bench at far left. Medium-close fresh and gleeful grin like she's trying to get us to laugh. Warm brown bob haircut (uncovered ears) and brown eyes, red chunky two-ended knit scarf, ivory short-sleeved cardigan with grey buttons over black tank and high-waisted gray trousers from images ONE and THREE. Behind her, a small softly blurred warm open kitchen at far left and warm orange striped awning up above. A glimpse of the wet night sidewalk, trees and the metro booth across on far right as in image TWO. NOT a standing or walking portrait, show her seated pose. No other people, hands, no rain or meal served, no chopsticks or writing or letters. Keep her face at x38%, y31%, drawing and hands around x58% y59%. This is a lighthearted happy friendship ending.

### 十分钟后

[bg_1704_clear_night.jpg](../../assets/backgrounds/bg_1704_clear_night.jpg) · [bg_1704_reverse_night.jpg](../../assets/backgrounds/bg_1704_reverse_night.jpg) · [cg_host_volume_twelve.jpg](../../assets/cg/cg_host_volume_twelve.jpg)

主屏端往下斜拍，黄灯罩在左缘虚焦，桌面只留窄角。两把相同的空胡桃木椅在桌边挨齐，琥珀亮边几乎相触。门、窗、床和大件家具留在镜头外。

### 半步之隔

`cg_claude_chairs_even.png` 母版

以并排版最终母版作为唯一编辑底图。灯、桌沿、左椅及其投影不动。离灯较远的右椅平行离桌约四十厘米，仅够侧身经过，座面稍暗，投影随之移动。

### 回音室

[bg_1704_clear_night.jpg](../../assets/backgrounds/bg_1704_clear_night.jpg) · [bg_1704_desk_night.jpg](../../assets/backgrounds/bg_1704_desk_night.jpg) · `cg_claude_chairs_even.png` 母版

从男主背后看工位。左边仅露没亮的竖屏边，主屏暗蓝、顶部摄像头、下方两只小音箱。男主深色短发低头，双耳无遮挡。右窗外江面左低蓝塔、右高粉塔、匝道从右入画，窗边一把空木椅。
