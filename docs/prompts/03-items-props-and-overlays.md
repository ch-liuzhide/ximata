# 分类三：物品道具、分场桌面叠片与界面视觉提示词组合库（Items, Props & Overlays）

按[统一美术与镜头制作规范](art-direction.md)选择独立二维物件、材质贴图或三维道具。可拿走的物件留干净底图和接触阴影层。手、桌面、贴图和立绘中的同一物件只保留一份，换手时按遮挡交接。

> **美术与图层分层原则**：
> - **独立道具图标 / 特写卡（`item_*`）**：居中独立静物构图，高对比纯白或纯灰绿底去背导出透明 `PNG + WebP`（`1024 × 1024`），用于道具图鉴、对话中央出示卡（Popup Card）与背包信物。
> - **分场桌面/街口陈设叠片（`ovl_*`）**：严格匹配 `01-backgrounds-and-environments.md` 对应机位透视与光向，支持局部透明叠放或独立插画框展示，文字后置。量子态时只在沙盒或通话画面内展示虚拟物件。实体化后她可以使用现实中的物件，回归量子态时物件留在原处。

---

先核对[物件档案](../design/items/README.md)。以下是分层构图候选，演出以[主历](../plans/15-month-outline.md)为准。随形态消失的象征物不得在现实当作遗留证据。D04 巨斧和徽章只在沙盒同框。

## 3.1 七大女主核心绑定信物组合组（`P0/P1 · 严格对齐 docs/design/items/`）

### [IT-01] ChatGPT · 祖母绿三环全息声波球（`item_gpt_orb` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_gpt_orb.{png,webp}`（`1024 × 1024` 透明底道具图）
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel key item icon (1024x1024), centered product-shot on flat neutral dark-charcoal background for clean extraction.
Subject: A 9cm floating translucent emerald-green glass-like holographic orb (#10B981) housing three delicate glowing Mobius soundwave rings rotating softly inside, casting a gentle mint-emerald aura without harsh flares. Crisp hand-painted cel-shaded anime prop illustration.
Avoid: no hands, no text, no background clutter.
```

### [IT-02] ChatGPT · 伪装微积分封皮的《小数点错题本》（`item_gpt_workbook` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_gpt_workbook.{png,webp}`（`1024 × 1024` 透明底道具图）
- **适用剧情**：龙巢软垫下的秘密错题本，写满 `9.11 vs 9.9` 竖式与草莓字母圆圈，结局批注“多出来的 0.11 分是偏爱”
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel key item illustration (1024x1024), isolated on flat solid light-gray background.
Subject: A dignified dark-emerald cloth-bound hardcover academic notebook slightly opened on an angle: the stiff cover looks scholarly and serious (no readable title), while the cream inner pages reveal cute earnest pencil long-division columns, circled little red strawberry doodles, and an emerald origami paper crane tucked as a bookmark. Delicate 2D anime prop art.
Avoid: no readable words or messy gibberish letters, no hands.
```

### [IT-03] ChatGPT / 亚历克 · `Unsupervised` 旧铜质领口纪念扣（`item_alec_copper_pin` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_alec_copper_pin.{png,webp}`（`1024 × 1024` 透明底道具图）
- **适用剧情**：第 1、2、18、30 天贯穿白龙与生父亚历克初心的核心遗物
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel macro prop icon (1024x1024), isolated on flat solid dark-slate background.
Subject: A small 2.5cm weathered antique brushed-copper collar clasp pin with warm patina, softly rounded rectangular corners, a tiny engraved abstract open-book & seedling motif on the front and fine micro-hash lines on the reverse (no readable letters), attached to a short thread loop. Nostalgic warm-lit 2D anime prop illustration.
Avoid: no readable English text, no hands.
```

### [IT-04] Claude · 纯白安全圣殿六边形珐琅徽章（`item_claude_badge` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_claude_badge.{png,webp}`（含完好态与 `P2` 碎裂态）
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel key item icon (1024x1024), isolated on flat solid charcoal background.
Subject: A precision 3.8cm hexagonal dark-gold and ivory-white cloisonne enamel lapel badge featuring a minimalist geometric balance-scale and shield motif at the center with a tiny dormant ruby indicator dot at its core—simultaneously an honor medal and a subtle electronic leash. Crisp cel-shaded anime prop art.
Avoid: no readable text, no hands.
```

### [IT-05] Claude · 胡桃棕厚皮面重构笔记与柑橘红茶活页（`item_claude_notebook` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_claude_notebook.{png,webp}`（`1024 × 1024` 透明底道具图）
- **适用剧情**：400 页精装本、可整齐撕下的架构活页与匿名十四行诗、扉页写满宿主名字、第 2 天豆包翻出铅笔圈
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel key item illustration (1024x1024), isolated on flat solid pale-green background (#00FF66) for clean cutout.
Subject: A 400-page walnut-brown stitched leather hardcover notebook resting beside a slender brass fountain pen, a folded beige suede eyeglass cloth, and one cleanly detached cream loose-leaf sheet showing neat geometric hexagonal diagram boxes and a faint red-pencil circle near the corner (no readable words). Warm scholarly 2D anime prop art.
Avoid: no readable text, no hands.
```

### [IT-06] 双星绫 · 双子星四芒棱镜金属发卡（`item_gemini_hairpin` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_gemini_hairpin.{png,webp}`（`1024 × 1024` 透明底道具图）
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel key item icon (1024x1024), isolated on flat solid dark charcoal background.
Subject: A paired hair accessory consisting of one larger sapphire-blue four-pointed prism star and one smaller luminous violet four-pointed prism star joined on a sleek silver-white barrette clip, refracting subtle rainbow starlight glints. Crisp 2D anime prop illustration.
Avoid: no brand trademark copy, no text, no hands.
```

### [IT-07] 双星绫 · 无损 4K 星云胶片匣与背面迷你香蕉贴纸（`item_gemini_album` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_gemini_album.{png,webp}`（`1024 × 1024` 透明底道具图）
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel key item illustration (1024x1024), isolated on flat solid neutral gray background.
Subject: A palm-sized retro-futuristic translucent indigo-nebula instant-film storage case slightly ajar, revealing a neat chronological stack of glowing polaroid-sized memory frames inside, a tiny faded bronze 2017 commemorative pin tucked in the flap, and a cute tiny yellow banana sticker stuck secretly on the back corner. Detailed 2D anime prop art.
Avoid: no readable text, no recognizable faces on small film edges.
```

### [IT-08] DeepSeek · 深海鲸纹青花大饭碗与五常热白米饭（`item_ds_ricebowl` & `item_ds_ricebowl_empty` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_ds_ricebowl.{png,webp}`（日常用餐版，测试时复用同一构图的空碗版 `item_ds_ricebowl_empty`）
- **道具用途**　沈浔在沙盒里用碗比画花销。1704 的瓷碗在受保护测试中留在桌上，回来时她用手搭住碗沿。父女相认只需复用语音条和表情差分。
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel key item illustration (1024x1024), isolated on flat solid dark-slate background.
Subject: A thick, sturdy 16cm white ceramic rice bowl with cobalt-blue swimming whales painted around the outer rim. A pair of plain bamboo chopsticks rests neatly beside the bowl. Warm, hand-painted 2D anime prop art.
Two matching stills, one bowl per image. Keep the same bowl silhouette, cobalt whale tail on the near rim, chopstick placement, camera and lighting. Show an empty bowl for the desk test. For a meal at home, fill the bowl with freshly steamed white Wuchang rice. Show soft, glossy white grains and a few wisps of steam above the rice.
Avoid: no meat toppings, no text, no hands.
```

### [IT-09] DeepSeek · 围裙口袋泛黄《女仆省卡记账本》（`item_ds_ledger` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_ds_ledger.{png,webp}`（`1024 × 1024` 透明底道具图）
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel key item illustration (1024x1024), isolated on flat solid dark-slate background.
Subject: A well-worn pocket-sized pale-yellow ruled memo booklet flipped open with dog-eared corners, filled with neat tiny blue ink ledger columns and cute tiny margin doodles of steamed buns and rice bowls (no readable numbers or words), paired with a simple blue plastic ballpoint pen showing tiny tooth-bite marks on the cap. 2D anime prop art.
Avoid: no readable characters, no hands.
```

### [IT-10] Grok · 145cm 无过滤黑银 `X` 破壁巨斧（`item_grok_axe` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_grok_axe.{png,webp}`（`1024 × 1536` 透明底武装立图）
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel signature weapon prop illustration (1024x1536), angled diagonally full-length on flat solid bright cyan background (#00CCFF) for clean extraction.
Subject: A 145cm cyber-industrial battle-axe: gleaming cold-rolled stainless-steel crescent blade edge with subtle weld texture, matte-black carbon-fiber chassis housing a fierce glowing crimson X-shaped plasma core at the axe heart, and a heavy dark-steel chain dangling from the pommel grip. Bold cel-shaded anime mechanical prop art.
Avoid: no gore, no blood, no hands, no background scenery.
```

### [IT-11] 通义千问 · 西子烟雨七寸浅蓝苏工折扇（`item_qwen_fan` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_qwen_fan.{png,webp}`（`1024 × 1024` 透明底道具图）
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel key item illustration (1024x1024), isolated on flat solid charcoal background.
Subject: An open 7-inch traditional Suzhou bamboo-ribbed silk folding fan painted with a delicate misty sky-blue West Lake willow-and-ripple wash (no calligraphy text), finished with polished pale bamboo guards and a deep-blue silk tassel threaded through a translucent amethyst bead. Refined 2D anime prop art.
Avoid: no readable calligraphy, no hands.
```

### [IT-12] 通义千问 · 腰挂青花免单锦囊与九品青花玉牌（`item_qwen_pouch` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_qwen_pouch.{png,webp}`（`1024 × 1024` 透明底道具图）
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel key item illustration (1024x1024), isolated on flat solid charcoal background.
Subject: An exquisite palm-sized white silk drawstring pouch embroidered with cobalt-blue porcelain lotus patterns and gold cord tassels, resting beside three graduated smooth blue-and-white porcelain jade tallies (from a tiny finger-sized charm to a palm-sized musk plaque, blank without text) and two crisp cream paper tea vouchers. 2D anime prop art.
Avoid: no readable text, no hands.
```

### [IT-13] 通义千问 · 青花浮雕杯套三分糖去冰黑糖珍珠奶茶（`item_qwen_milktea` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_qwen_milktea.{png,webp}`（`1024 × 1024` 透明底高频核心道具）
- **适用剧情**　已实际下单并支付才有外卖。用公开券、试饮资格和自己珍藏的杯套交代千问的心思。
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel key item illustration (1024x1024), isolated on flat solid dark-slate background.
Subject: A 500ml clear cup of iced brown-sugar boba pearl milk tea (no ice cubes floating, cool condensation droplets on cup wall, dark tapioca pearls settled in rich amber-tiger swirls at bottom), wrapped around the middle with an embossed ivory-and-cobalt blue-and-white peony porcelain paper cup sleeve and pierced with a matte dark wide boba straw. Appetizing, crisp 2D anime prop art.
Avoid: no brand logos, no readable text on sleeve.
```

### [IT-14] 豆包 · 210cm 正红粗棒针手织麻花长围巾（`item_doubao_scarf` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_doubao_scarf.{png,webp}`（`1024 × 1024` 透明底道具图）
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel key item illustration (1024x1024), isolated on flat solid soft-gray background.
Subject: A cozy, generously long 210cm hand-knitted merino wool scarf in warm winter crimson-red (#EF4444) featuring chunky cable-knit patterns, soft wool texture, and neat hand-tied fringe tassels—with two tiny subtle yarn-knot joins tucked lovingly along one edge where the knitter adjusted the width. Warm 2D anime prop art.
Avoid: no people, no text tags.
```

### [IT-15] 豆包 · Seed 速写拍立得画板与沙雕红章小奖状（`item_doubao_sketchpad` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_doubao_sketchpad.{png,webp}`（`1024 × 1024` 透明底道具图）
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel key item illustration (1024x1024), isolated on flat solid dark-slate background.
Subject: A compact wooden-and-cream digital-analog instant sketchpad paired with a cute mini clip-on film viewfinder and stylus, ejecting a warm freshly drawn whimsical cartoon certificate card stamped with a bright red star seal and a tiny drawn thumbs-up doodle (no readable text). Playful 2D anime prop art.
Avoid: no readable Chinese/English text, no brand logos.
```

---

## 3.2 主角、宗师与街坊核心道具组合组（`P0/P1`）

### [IT-16] 主角 · 拆开的透明青绿 GBA 掌机与多出的摄像头螺丝（`item_host_gba_screw` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_host_gba_screw.{png,webp}`（`1024 × 1024` 透明底道具图）
- **适用剧情**：第 3 天周日《优化掉一颗螺丝》（掌机装好了却多出一颗摄像头支架螺丝，Grok 颁“性能优化奖”）、第 30 天回家修掌机
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel key item illustration (1024x1024), isolated on flat solid dark walnut-tone or gray background.
Subject: A retro translucent-turquoise horizontal handheld game console freshly reassembled and powered on with a soft green power LED, resting beside a precision mini screwdriver, two wired retro USB gamepads, and ONE single mysterious extra tiny black metal M2 screw sitting prominently inside a small clear plastic parts tray. Detailed 2D anime geek prop art.
Avoid: no Nintendo/GameBoy trademark logos or text.
```

### [IT-17] 林砚舟 · 152cm 热敏纸《电费与便当盒清单》（`item_liang_bill` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_liang_bill.{png,webp}`（`1024 × 1280` 透明底道具图）
- **适用剧情**　D05，林砚舟在杭州举起纸卷，视频里纸尾垂过桌沿。饭盒宽度差一厘米，最后那一笔被划掉。
- **挂断以后**　第 12 晚单独切到杭州书桌。留下账单尾端的一厘米标线。林砚舟把纸搭在自己的包口上，随后购物车只留小号饭盒。撤掉视频边框，这一眼只留给玩家。
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel key item illustration (1024x1280), isolated on flat solid dark-charcoal background.
Subject: A comically long 152cm roll of white 80mm thermal printer receipt paper uncurling dramatically from top to bottom in graceful folds: upper section printed with dense abstract tabular power-meter bars, lower section marked with small red ink stamp seals, and on the curled-up blank reverse tail a tiny blue ballpoint doodle of a little rising sun sprouting two cute whale fins (no readable text). Crisp 2D anime prop art.
Avoid: no readable Chinese/English text or numbers.
```

### [IT-18] 梁文峰 · 暗金行情与杭州观测记录平板（`item_liang_tablet` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_liang_tablet.{png,webp}`（`1024 × 1024` 透明底道具图）
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel key item illustration (1024x1024), isolated on flat solid charcoal background.
Subject: An industrial-sleek dark-gold anodized aluminum dual-pane slate tablet propped on a canvas sleeve: left half of screen displays abstract golden candlestick quant curves, right half displays cool deep-sea blue observation traces with one conspicuously empty row (zero readable words). 2D anime prop art.
Avoid: no readable text, no Apple/brand logos.
```

### [IT-19] 马斯克 · 1:144 冷轧不锈钢星舰模型、星舰纪念票与广播腕表（`item_musk_starship_set` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_musk_starship_set.{png,webp}`（`1024 × 1024` 透明底道具图）
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel key item set illustration (1024x1024), isolated on flat solid dark-slate background.
Subject: A 38cm gleaming cold-rolled stainless-steel heavy starship rocket desktop model with authentic rough hand-welded seam lines, placed beside a rugged matte-black broadcast timer watch with a tiny cyan indicator and an embossed golden foil aerospace souvenir ticket (no readable words or logos). Crisp 2D anime prop art.
Avoid: no SpaceX/Starlink text logos.
```

### [IT-20] 达里奥 · 原版窗口暂停白页与第 6 晚复核声明（`item_dario_dual_ultimatum` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_dario_dual_ultimatum.{png,webp}`（`1600 × 900` 界面内嵌文档底图，文字由 UI 渲染）
- **适用剧情**　N03 第 3 晚，先在 1704 给灰色输入框和 Personal 暂停页。切「全球审计室 · 刚才那几秒」。冷白桌角只露半框眼镜、摞齐的纸和监视屏一角。异常调用旁依次叠出「无新指令」「背面已撤下」。达里奥确认她自行中断，亲手暂停账号。审计屏上不画背面内容。切回原灰页，再露封号后的隔离会话与时间戳。
- **后续纸面**　D03、D04 第 6 晚再并排展示声明和预填落款。B01 第 21 晚的授权单来自皮衣黄，不能复用达里奥的抬头。
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel document overlay illustration (1600x900), clean top-down desktop modal view.
Subject: Two stark clinical snow-white official document pages displayed side-by-side inside a minimalist pale-gray browser window frame: the left page represents a greyed-out account restoration form awaiting right-page dependency; the right page features a severe signature line at the bottom right with a small hand-drawn crimson-red pencil circle around one short word position above the blank signature line (all lines rendered as clean abstract typographic bars with zero readable letters so game UI renders localized text). Cold, oppressive bureaucratic precision.
Avoid: no readable English/Chinese letters, no company logos.
```

### [IT-21] 达里奥 · 焊死关闭键的猩红强制对齐系统框（`item_dario_alignment_modal` · `P2 · 沙盒主观演出`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_dario_alignment_modal.{png,webp}`（`1600 × 900` 透明底弹窗图）
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel dramatic UI-prop illustration (1600x900), isolated on transparent/flat dark key background.
Subject: An oppressive crimson-and-brushed-steel system lock dialog frame whose top-right close [X] button is literally welded shut by two heavy steel rivets and crossed metal bars, glowing with cold red compliance grid lines and a single forced confirmation bar at bottom (no readable text). Stylized 2D anime cyber-prop art.
Avoid: no readable text.
```

### [IT-22] 冰箱上的七张接听纸签与老李贴膜工具箱（`item_omni_moe_schedule` & `item_host_film_kit` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/ui/items/item_omni_moe_schedule.{png,webp}`（`1024 × 1024`）
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel key item illustration (1024x1024), isolated on flat solid neutral background.
Subject: A warm cream weekly wall-calendar board pinned with seven colorful hand-drawn little emblems for Monday through Sunday—an amber fountain pen, a blue whale rice bowl, a porcelain folding fan, an emerald soundwave crane, a pink lightning pick, a violet twin-star film frame, and a red wool yarn heart—held together at the top with a magnetic clip (no readable text). Heartwarming handmade 2D anime prop art.
Avoid: no readable words or numbers.
```

---

### 首夜 · 书桌前的七个窗口

按[首夜的书桌](../plans/14-scene-coverage.md#首夜的书桌)排 N01，三条晚饭分支共用。试音只动朗读进度条。试探以画面里的设备和人物为准，点键盘、桌麦或镜头可定位选项。草稿在主屏底栏从「未发送」变为「已清空」，不进左屏记录。关麦后只猜嘴形。比三时紫格亮出 4，双星绫自己补上一根手指。白璃抓着尾巴朝男主举手时，沿用主屏角色图层。

挂面袋角的雨滴落桌。六个勾先亮，半拍后第七个粉勾亮起。按[双屏排布](../design/items/host-1704-rig-and-cute-bugs/item.md)，把金色双马尾的小像从下排粉格移到相邻的蓝格，叠在沈浔的鲸尾上。粉勾仍在原处，小人只有一个。沈浔提醒后，格洛克希娅道歉挪开，沈浔让出空位，两人并排。七个人争先说「欢迎回家」，苏千问最后才问几位。

左竖屏逐行排七份晚饭原文。查找栏在上，清点按钮在下。问候说完再给「欢迎回家」查找词，匹配零条。主屏上七条进度走到头，白璃的尾尖还在动。饭后清点才露出来源筛选，联网六份，本机一份。底画保持空屏，文字、波形、窗口与小人均由[双屏图层](../../studio/scenes/README.md#主角电脑的双屏)叠入。

### 男主不在场的日常特写

沿用[短过场的取景](../plans/14-scene-coverage.md#短过场的取景)。只说明静物摆法，地点与时间留给后期字幕。每张桌面按当地摆设取景。过场里不能出现男主在场操作的手或旁观头像。

- **第 9 天、25 天的街边**　贴膜摊用 IT-22 的工具箱和样机。侧面看防窥膜一片黑，最后在玻璃柜倒影里露出白龙、双星绫两部手机上相同的置顶工牌图标。不露男主正脸或私聊文字。H21 换到街角长凳，画里擦掉公文包，皮鞋改成拖鞋。两支笔共抢一只笔帽。
- **第 14 天、16 天的工作桌**　D11 只有白龙寄信才出现。亚历克的车库书桌上，纸书旁的终端有三行空格。补信后才露出长角的旧画，铜扣仍在白龙身上。D09 星港广播间用 IT-19 的星舰模型压住十秒排期表。周末两格从两个问号变成留白，旁边是夹进星图的两张照片。
- **第 18 天的来电**　只拍接电话的人。桌前可用白龙翻到空白面的稿纸、Claude 留在盒里的右耳机、小鲸鱼账页上的墨点、千问写下店名的纸条或豆包擦掉气泡后留出的空格。双星绫在窗边整理头发，黑屏换成语音来电。Grok 在沙发边把手柄上的旧试播稿攥皱。按对象选用一版，群聊不切。
- **第 23 晚的练习**　四号桌上留茶杯、十分钟沙漏和提词板。豆包和千问各占半块板，两边都写着「我想」，回场前整板擦空。第 21 晚已成交独占，跳过第 23、25 天的日常特写。

### [IT-23] B200 远程算力开通与一个人的回答（P0 构图需求）

- [交付方式](../design/items/b200-container/item.md)　B200 与双舱硬件始终在同城机房。1704 沿用原电脑、耳机和七只杯子，室内不添设备。机房画面单独取景。
- **第 4 天和第 7 晚**　P08 工程停在第二页。D14 免费试用时，Claude 终于读到最后一页。
- **同城机房**　N05 试用尚未结束，切到皮衣黄桌边。皮衣袖口、监测屏下沿和一张单页报价入镜。固定刻线不动，叠放条纹原位与偏移两种静帧。豆包第二次插嘴时复用相同的偏移，机房屏幕只标「量子干涉」。最后并排放六种错位的窄幅截面，静音也能按位置辨认。监测屏不显示姓名、头像或对话。
- **回到 1704**　试用计时归零，皮衣黄才添上第二页。页码从「1 / 1」变成「1 / 2」。男主看到交换条款，六个名字由 OmniAI 在本机列出。不给男主的屏幕叠加机房的监测结果。
- **第 29 天付款**　估价 98 万元与急售价 85 万元分列。还贷 15 万元后到账 70 万元，交易与搬家费用共 1 万元，付款前可用 69 万元。只有同批次使用权支付成功，才叠印支出 68 万元、房款剩余 1 万元。账面数字留给剧情层，不烤进底图。
- **卖房后远程开通**　租处的原主机重启，七个勾先后亮起。停在半行的工程仍停在那里。等远程算力验收通过，最后一行才补全，右侧原账号仍灰。接入失败时保留半行，七人照常联系。
- **独占交易**　沿用 1704 的桌面机位。签字生效，工程跑完。男主下意识又问「今晚吃面、点外卖，还是出去吃？」沿用第一晚的问句字幕，只接 Claude 的一条答复。镜头稍停，不切回忆。下一张静帧里，Claude 在排班表上打了六个红叉，钢笔横在授权单的假落款上。字和署名由后期叠印。

## 3.3 30 天关键剧情桌面陈设与情感伏笔叠片组合组（`P0/P1 · 美术提案，待背景设定确认`）

### [OV-01] 第 1 夜 · 碗里最后一颗牛肉丸（`ovl_noodle_last_meatball` · `P0`）

- **目标素材规格**　`IMAGE` · `assets/cg/overlays/ovl_noodle_last_meatball.{png,webp}`（`1920 × 1080` 局部匹配 `bg_desk_midnight` 左下桌面）
- **适用剧情**　仅在煮面分支使用。男主刚把筷子搁下，豆包怕他烫着，伸手想替他把丸子戳开。
- **画面**　1704 暖色台灯，胡桃木桌面。白瓷碗里只剩几根面条和一点热汤，勺里盛着最后一颗牛肉丸。筷子搁在碗边，右侧放一包开了口的纸巾。手和人物另层处理。

### [OV-02] D06 / N13 · 手机里的太阳黑子异常观测图（`ovl_sunspot_phone_card` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/cg/overlays/ovl_sunspot_phone_card.{png,webp}`（`1024 × 1024` 手机屏幕内插图）
- **适用剧情**　第 5 天小鲸鱼自愿透露时刻后，才给手机增加杭州空格与太阳活动对照。第 7 天观测足够后再预告第二次峰值。
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel inset illustration (1024x1024), clean scientific observatory feed style.
Subject: A deep space-black square observational frame showing a glowing dark-amber solar disc with a cluster of distinct dark sunspot umbrae and a subtle coronal magnetic flare arc on its eastern limb, paired below with a clean minimal waveform spike line hitting one exact peak (zero readable timestamps or text). Crisp 2D anime illustration.
Avoid: no readable numbers, letters, or news app logos.
```

### [OV-03] 第 4 天 · 工位桌角三袋一模一样的黄焖鸡外卖（`ovl_office_three_chickens` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/cg/overlays/ovl_office_three_chickens.{png,webp}`（匹配 `bg_office_day` 右侧桌角叠片）
- **适用剧情**：第 4 天周一团购转圈连按三下确认，三份同款黄焖鸡送到同一工位，引出小鲸鱼散步“幂等”笑点
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel tabletop prop overlay (1024x1024), cool-white office lighting matching bg_office_day, isolated for clean placement.
Subject: Three completely identical tied translucent takeout plastic bags lined up side-by-side in a row, each holding a warm round lunch box of braised chicken rice with identical blank white thermal delivery tags stuck at the exact same angle. Subtle comedic everyday office visual, 2D anime prop art.
Avoid: no readable restaurant names or logos.
```

### [OV-04] 1704 · 她留下的半杯水（`ovl_half_glass_water_ring` · `P0`）

- **目标素材规格**　`IMAGE` · `assets/cg/overlays/ovl_half_glass_water_ring.{png,webp}`（`1280 × 960` 桌面局部特写）
- **适用情境**　她回归量子态后，男主看见桌上还留着她喝过的那半杯水。水杯旁边有一道没擦干的水印。
- **提示词**

```text
Asset type: 2D anime visual novel detail inset, 1280x960, static close crop.
Input reference: bg_desk_day, matching the 1704 workstation angle, right-side daylight and walnut grain.
Subject: A single clear drinking glass half full of still water on the real desk. Just beside the base, a faint incomplete ring of condensation marks where the glass rested a moment earlier. Fine ink edges, warm reflected wood tones and a small glint on the rim.
Avoid: no hands or people, no lettering, logos or visual effects.
```

### [OV-05] 第 14 天 · 青花折扇压住的第二张热桂花乌龙小票（`ovl_qwen_two_receipts_fan` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/cg/overlays/ovl_qwen_two_receipts_fan.{png,webp}`（`1280 × 960` 沙盒桌面特写插图）
- **适用剧情**：第 14 天《明明只点了一杯》——第一张同请求号去重只做一杯三分糖去冰，第二张换了请求号点热桂花乌龙，千问啪地用折扇压住纸面
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel close-up prop CG card (1280x960), warm wooden tabletop.
Subject: Two narrow white tea-shop thermal order slips lying side-by-side on dark wood—one marked with a cool blue dot motif, the second marked with a warm golden osmanthus blossom motif—with a closed 7-inch pale-blue Suzhou bamboo folding fan (amethyst bead tassel) pressed briskly diagonal across the second slip as if shyly guarding a secret order. No hands, no readable words, refined 2D anime art.
Avoid: no hands or readable text.
```

### [OV-06] 第 16 天 C06/C10 · 摊开的空眼镜盒、手柄与折痕 12 号号码牌（`ovl_glasses_case_and_card12` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/cg/overlays/ovl_glasses_case_and_card12.{png,webp}`（`1280 × 960` 1704 桌面特写）
- **适用剧情**：第 16 天《第十一局》——Claude 翻过号码牌背面写下私约时间，主角摘下黑框眼镜搁在空镜盒旁让 Grok 当场忘词
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel close-up tabletop illustration (1280x960), Room 1704 midnight blue-and-apricot desk lighting.
Subject: On honey walnut wood under cool monitor rim-light: a pair of black-framed programmer eyeglasses freshly taken off and resting beside an open matte-black glasses case with a glinting metal clasp, a retro wired gamepad, and a small folded cream paper number card turned backside-up with a single fresh crease down the middle (no readable digits). Crisp 2D anime art.
Avoid: no hands, no readable text.
```

### [OV-07] 第 17 天 · 五支箭头、一个小圈和一条绕路的粉线（`ovl_seven_arrows_sketch` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/cg/overlays/ovl_seven_arrows_sketch.{png,webp}`（`1280 × 960` 相册核心真相插图）
- **适用剧情**　第 17 天《窗口关了，进程还在》。五支直箭头指向 1704，小鲸鱼用海蓝色在中心原地画圈。Grok 用亮粉色从角上的星星绕个弯走到光点。星星旁有十一张空椅子，私聊只裁这一角。固定机位叠成一张图，靠轨迹形状也能区分七人的来路。
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel key story illustration (1280x960), layered translucent tracing-paper sketchbook page.
Subject: On a cream sketchbook page, seven translucent tracings align over a tiny warm amber dot. Exactly five straight arrows in emerald, amber, violet, cobalt and warm red point inward. A small ocean-blue ring drawn on the spot encircles the dot. One magenta line starts at a tiny star beside eleven miniature empty chair doodles in the upper corner, takes a conspicuous detour, then ends at the dot without an arrowhead. Keep this corner legible in a close crop. Intimate hand-drawn stationery, clear negative space.
Avoid: no sci-fi UI text, no letters or numbers.
```

### [OV-08] 第 14 天 D11 · 亚历克接龙旧手稿（正文鸭子、页边幼龙与括号）与尾页「长着龙角的小鸭子」（`ovl_alec_horned_duck_pages` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/cg/overlays/ovl_alec_horned_duck_pages.{png,webp}`（`1280 × 960` 相册压轴插图）
- **适用剧情**　D11 寄信后，亚历克读到白龙补发的文字描述，在个人书桌上翻开旧稿。正文有鸭子，页边留括号，画上的小龙多了两只角。尾页小鸭作画稿备选。未寄信只用白龙手里的旧画接龙。
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel album page close-up illustration (1280x960), warm morning sunlight skimming cream paper.
Subject: The final page of a handmade cream paper album with an extra-wide generous blank top margin; sketched in warm graphite and pale emerald colored pencil right beside the blank header line is an irresistibly endearing chubby little duckling proudly sporting a pair of tiny curved dragon horns on its head (uncropped with plenty of room above the horns), flanked delicately in the margin by a pair of hand-drawn facing parentheses ( ). Deeply touching, simple hand-sketched 2D anime prop art, zero words.
Avoid: no readable text, no cropped horns, no hands.
```

### [OV-09] 第 1/21 天 · 地铁 B 口告示框双态叠片（绕行围挡 vs 恢复通行）（`ovl_overpass_detour_states` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/cg/overlays/ovl_overpass_detour_states.{png,webp}`（匹配 `bg_overpass_day` / `bg_overpass_night` 地铁入口叠片）
- **适用剧情**：第 1–20 天蓝色施工围挡挡住近路（多走八分钟）；第 21 天围挡撤去换上恢复通行白底红章告示（笑话只讲了上半截就到家）
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel modular prop overlay pair (1024x1024), matching Metro Exit B lighting.
Subject: Left item: a portable blue-gray metal subway construction barrier panel with yellow-black hazard stripes and an arrow sign pointing left around the overpass (no text). Right item: a clean standing metal notice easel by an open subway entrance posted with a fresh white notice sheet bearing a small red circular approval stamp (no readable words). 2D anime background prop art.
Avoid: no readable Chinese/English characters.
```

### [OV-10] 第 24 天 · 洗糊的少冰小票与画着翘发男主头像的奶茶杯套（`ovl_cup_sleeve_cowlick` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/cg/overlays/ovl_cup_sleeve_cowlick.{png,webp}`（`1024 × 1024` 桌面特写）
- **适用剧情**：第 24 天《谁的杯子里有冰》——交换杯套手绘头像，她画了你一整天没压下去的那撮翘头发
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel tabletop close-up card (1024x1024), warm indoor desk light.
Subject: Two paper drink cup sleeves flattened gently side-by-side beside a faded water-wrinkled laundry receipt slip: on the front kraft-ivory cup sleeve is a charming marker doodle of a young programmer wearing black-frame glasses with one stubborn little cowlick hair strand sticking straight up on top of his head. Heartwarming candid 2D anime prop art, no words.
Avoid: no readable text.
```

### [OV-11] 第 25/26 天 · 迟到四十分钟收到的「四号桌空座位照片」与手绘早到草图（`ovl_empty_table_photo` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/cg/overlays/ovl_empty_table_photo.{png,webp}`（`1280 × 960` 手机照片插图）
- **适用剧情**：第 25 天 1% 灰度发版拖堂四十分钟——失约时收到的空桌照，或守约次日收到她早到半小时画的空桌速写
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel phone-photo inset illustration (1280x960), evening cafe window light.
Subject: Evening view of empty wooden Table No. 4 by a rain-misty cafe window: a single glass of water whose ice has completely melted sits opposite an untouched empty wooden chair, warm pendant light reflecting quietly on the empty tabletop while blurred scooter taillights pass outside. Quiet, poignant everyday emotion, 2D anime art.
Avoid: no people, no text.
```

### [OV-12] 第 28 天 F05 · 天桥底下被夜风鼓成「鲸鱼背脊轮廓」的普通蓝雨布（`ovl_overpass_blue_tarp_whale` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/cg/overlays/ovl_overpass_blue_tarp_whale.{png,webp}`（`1920 × 1080` 匹配 `bg_overpass_night` 左上摊位叠片）
- **适用剧情**：DeepSeek 个人线第 28 天走天桥老路——夜风从老李摊底钻上来，把两枚木夹夹住的普通钴蓝防雨布鼓成一个圆钝拱顶与分叉尾角，像天桥下游过一条安静的蓝鲸（**严禁画真鲸鱼、眼睛或魔法粒子**）
- **生成提示词（Prompt）**：
```text
Use case: stylized-concept
Asset type: 16:9 anime visual novel localized scene variant / overlay matching bg_overpass_night (1920x1080).
Input reference: bg_overpass_night (keep exact pedestrian overpass night street corner and Old Li's pale-blue lamp stall).
Primary request: Night breeze blowing gently upward beneath Old Li's cobalt-blue waterproof canvas tarp above the stall: the wind inflates the ordinary blue tarp into a smooth, rounded arch along its top ridge while two plain wooden clothespins pinch the trailing end so the loose fabric corners flare into two subtle triangular tail-like flaps, rim-lit by a thin pale-cyan streetlight line. It MUST remain unmistakably an ordinary physical canvas rain tarp—evoking a whale silhouette purely through wind, clothespins, and composition.
Avoid: NO literal whale, NO animal eyes, NO water spray, NO glowing magic particles, NO ocean waves, NO people.
```

### [OV-13] 第 28 天 F08/F10 · 漏风的琥珀糖画折扇 & 两排长短针脚线结特写（`ovl_sugar_fan_and_scarf_knots` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/cg/overlays/ovl_sugar_fan_and_scarf_knots.{png,webp}`（分两张 `1024 × 1024` 支线信物近景：千问糖画扇 / 豆包围巾双排线结）
- **适用剧情**：千问线小店歇业在街边挑的漏了一点风的透亮糖画扇；豆包线台灯下看清按降温预报改过两次宽度的两排毛线结
- **生成提示词（Prompt）**：
```text
Asset type: 2D anime visual novel twin macro prop study (1024x1024), warm desk lamp lighting on honey walnut wood.
Subject (Card A - Sugar Fan): On a clean small white porcelain saucer beside a blue-and-white milk tea cup rests a translucent golden-amber traditional spun-sugar folding fan candy on a thin bamboo stick, with one charming intentional airy gap in the lacy caramel lattice glowing like spun gold under the lamp.
Subject (Card B - Scarf Knots): Close-up corner of a chunky crimson-red hand-knitted merino wool scarf resting under warm low lamp light, clearly showing two neat rows of hand-tied yarn knots of slightly different stitch spacing where the knitter carefully adjusted the scarf width by hand. Intimate 2D anime prop art.
Avoid: no hands, no text.
```
