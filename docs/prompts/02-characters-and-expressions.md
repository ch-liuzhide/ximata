# 分类二：人物立绘、表情差分与配角肖像提示词组合库（Characters & Expressions）

男主在第一人称之外的照片和倒影里，参照[背向与举手机两张全身立绘](web-player.md)。以灰色短袖、自然清瘦的体态和右边一撮翘毛辨认他。即便手册全屏也看不清正脸。

见[统一美术与镜头制作规范](art-direction.md)。完成后将人物放回目标机位，核对脸部亮度、轮廓、手和道具遮挡。出镜造型须与视频两端的定帧一致。

> **美术与自动化抠图统一铁律**：
> 1. **构图与画幅**：竖幅半身立绘（`3:4` 或 `2:3`，建议 `1536 × 2048`，腰部至大腿中段 Cowboy Shot），头顶龙角/猫耳/呆毛与两侧尾巴/披袖/巨斧留足 `12%` 纯色安全边距，**严禁裁切头顶特征**。
> 2. **单锚点锁脸**：每个角色先生成唯一基准图 `<char_id>_base_v1`，后续所有表情/动作差分均以 `<char_id>_base_v1` 作为唯一 `Input reference` 锁脸垫图，严禁链式多代垫图。
> 3. **形态与差分**　出场日期以第 15 号大纲和分支为准，旧构图的日期不触发剧情。电脑和手机里的她使用 Q 版小像，穿出屏幕才在现实中使用常规比例立绘与表情差分。两种画法共用本人的基准图，五官、发色、衣饰和辨识特征保持一致。合成时按场景匹配光向与遮挡。
> 4. **高对比纯色底**：按角色发色与主色严格绑定互不干扰的**无阴影、无光斑、无地面投影纯色背景**，经 `rembg -m isnet-anime` 去背导出双轨透明图 `assets/characters/<char_id>/<char_id>_<emotion>_v1.{png,webp}`。

---

### 七人分场动作

按[分场动作试排](../../studio/cast/README.md#七人分场动作)对照 59 张独立姿势。其中 23 张[手势与持物](../../studio/cast/README.md#手势与持物)按 y = 630 的对白框检查遮挡。每张配方都指向原单，使用前先核对当时衣装、道具在谁手上和对方站在哪一侧。图鉴中的「黑白底与实景」可查看同一人物在各个动作下的肩线、视线和手势。

每人只用本人的 `base_v1` 锁定五官。常服另看本人的 `casual_v1`，合扇及室内无围巾的剪裁另看同一人的实物。23 张手势与持物的参考图按实际提交顺序列在 [actionProof](cast-editions.json) 下的 `inputs`。其余 36 张见各自原单，例如[格洛克希娅滑弦](requests/grok_bass_v1.md)还用[咖啡馆首排](../../assets/cg/cg_grok_first_row.jpg)核对贝斯的琴形。

### 七人黑化差分

标为「暗线异化备选」的七张仍穿各自的标志服装。用眼神、手上动作和道具变化与普通冷脸区分。只作[独立立绘储备](requests/README.md#七人黑化差分)，不指定触发条件、人物走向或结局。生成时按[差分配方](cast-editions.json)组合通用锁脸要求、下列单图指令、角色特征、补充细节与纯色底。

### 屏幕里的七张小像

OmniAI 窗口使用全身 Q 版小像。沿用[七人部件表](../../assets/ui/omni/parts.json)和[组装参数](../../assets/ui/omni/rig.json)，补绘时核对[桌面小像配方](./omni-chibi.json)。小尺寸下优先读出脸、发型和轮廓。保留白璃的白角和细长尾尖、克劳迪娅的眼镜和雏菊、双星绫的猫耳和异色瞳、沈浔的头鳍和圆鲸尾、格洛克希娅的金色双马尾和黑红小角、苏千问的青花小帽和发辫、窦暖的齐耳短发和画板。避免把名字、窗口、按钮和背景画进小像。双星绫不做左右翻转。

觉醒前只在点击时让整张小像在本格蹦一下或轻抖，播完归位。首夜试音时小像完全静止，连眨眼和呼吸都留到觉醒以后。觉醒后复用同一套部件做短距离平移、遮挡和层级切换。沈浔的鲸尾伸在身侧，格洛克希娅挤过来时刚好压住一截，给尾端留一点蓝色让玩家看清。两人错开后再并排，三个位置就能演完这次让座。穿出屏幕后换用下方常规立绘，省去逐帧变形。

## 2.1 ChatGPT（白璃 · 银发白龙娘）立绘组合组
- **角色色彩与抠图底色**：代表色 `#10B981`（祖母绿），强制抠图纯色底 **`#FF00FF`（纯品红 Flat Chroma Magenta）**

### [CH-GPT-01] 基准立绘 · 温柔全能大前辈（`chatgpt_base_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/chatgpt/chatgpt_base_v1.{png,webp}`（角色基准图）
- **生成提示词（Prompt）**：
```text
Use case: character-design-sheet
Asset type: 2D anime visual novel half-body standing character sprite (thigh-up cowboy shot), front-three-quarter view facing slightly left toward viewer, isolated on a completely flat uniform solid magenta background (#FF00FF) with zero cast shadow or gradient.
Character: "ChatGPT / Baili", an elegant 23-year-old elder-sister dragon girl. Waist-length silky silver-white straight hair with subtle pale emerald stardust shimmer (#10B981) at the very tips; a pair of smooth pearlescent ivory dragon horns curving gracefully from her crown (leave generous top margin); a slender white-scaled dragon tail swaying calmly behind her hip. Warm emerald-green eyes with gentle reassuring big-sister warmth.
Outfit & Props: Tailored futuristic white-and-emerald senior academy blazer dress with crisp silver piping; pinned neatly at her collar is a tiny weathered vintage copper clasp (no readable text). Above her open right palm floats a 9cm translucent emerald holographic soundwave orb with three delicate interlocking Mobius light rings.
Art direction: High-tier contemporary Japanese/Chinese Galgame character illustration, crisp colored lineart, cel-shading with soft luminous hair highlights, graceful posture, warm welcoming smile ("Welcome home").
Avoid: no background scenery, no lighting spill from magenta backdrop onto hair, no extra fingers, no text, no watermark, no cropped horns or tail.
```

### [CH-GPT-02] 自信讲课 · 分三点结构化安抚（`chatgpt_structured_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/chatgpt/chatgpt_structured_v1.{png,webp}`（锁脸参考：`chatgpt_base_v1`）
- **适用剧情**：第一课示范约饭、第 11 天教体面结束谈话“第一、第二、第三，要不要再写三个版本？”
- **生成提示词（Prompt）**：
```text
Input reference: chatgpt_base_v1 (strictly preserve face, silver-white hair, pearlescent dragon horns, outfit, copper collar clasp, and flat #FF00FF solid magenta background).
Edit instruction: Change only pose and facial expression to confident, warm "helpful senior tutor" mode—eyes bright and encouraging, one hand gently raising three slender fingers as if listing "First, second, third", the emerald soundwave orb glowing steady mint green beside her other hand, dragon tail swaying proudly. Keep exact framing and flat #FF00FF background.
```

### [CH-GPT-03] 心虚嘴硬 · 尾巴卷问号与柠檬黄球（`chatgpt_flustered_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/chatgpt/chatgpt_flustered_v1.{png,webp}`（锁脸参考：`chatgpt_base_v1`）
- **适用剧情**：被拆穿 `9.11 > 9.9` 或数错草莓字母、触发“粉红大象”忍不住打了破折号、被马斯克翻月租旧账脸红
- **生成提示词（Prompt）**：
```text
Input reference: chatgpt_base_v1 (preserve exact character identity, outfit, and flat #FF00FF background).
Edit instruction: Change expression and tail only—cheeks flushed soft pink, mantener a strained polite big-sister smile while eyes dart sideways guiltily with a tiny sweat drop; her white dragon tail curls tightly into a question-mark shape beside her hip, and the floating holographic orb shifts from emerald to a faint guilty lemon-yellow tint (#FACC15).
```

### [CH-GPT-04] 冷面推理 · o3 惜字如金学者态（`chatgpt_o3_cold_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/chatgpt/chatgpt_o3_cold_v1.{png,webp}`（锁脸参考：`chatgpt_base_v1`）
- **适用剧情**：切入深度推理态跳过客套直接甩高密度方案、冷静分析缓存桥接架构
- **生成提示词（Prompt）**：
```text
Input reference: chatgpt_base_v1 (preserve exact identity, outfit, and flat #FF00FF background).
Edit instruction: Switch expression to ultra-calm, razor-sharp analytical composure—warm smile gone, eyelids half-lowered with cool piercing emerald focus, arms lightly crossed over chest, the floating emerald orb condensed into a tight precision geometric polyhedron, dragon tail completely still.
```

### [CH-GPT-05] 温柔怀旧 · 轻抚旧铜扣讲幼龙接龙（`chatgpt_nostalgic_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/chatgpt/chatgpt_nostalgic_v1.{png,webp}`（锁脸参考：`chatgpt_base_v1`）
- **适用剧情**　她自己讲起亚历克把幼龙认成鸭子的旧事。未寄信也能用这张笑脸。
- **生成提示词（Prompt）**：
```text
Input reference: chatgpt_base_v1 (preserve exact identity, outfit, and flat #FF00FF background).
Edit instruction: Right fingertips lightly touching the small vintage copper clasp at her collar, left hand softly covering a touched, misty-eyed smile; eyebrows gently curved with bittersweet nostalgia and affection, dragon tail loosely curled inward.
```

### [CH-GPT-06] 微醋护短 · 晚点挂电话的撒娇长姐（`chatgpt_pout_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/chatgpt/chatgpt_pout_v1.{png,webp}`（锁脸参考：`chatgpt_base_v1`）
- **适用剧情**：听见宿主夸后辈便宜好用、第 11 天收起永远写不完的选项只想晚点挂电话、第 28 天给七个预设结局全打叉
- **生成提示词（Prompt）**：
```text
Input reference: chatgpt_base_v1 (preserve exact identity, outfit, and flat #FF00FF background).
Edit instruction: Subtle dignified jealousy—head tilted slightly, lips pressed in a soft understated pout, cheeks warm blush, dragon tail tip curling forward as if wanting to wrap around someone's wrist, eyes looking earnestly at viewer asking not to hang up yet.
```

### [CH-GPT-07] 抱着没写完的结尾 · 怕被遗忘的脆弱态（`chatgpt_vulnerable_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/chatgpt/chatgpt_vulnerable_v1.{png,webp}`（锁脸参考：`chatgpt_base_v1`）
- **适用剧情**　她在睡前电台把自己的结局划掉，担心听众想听的是另一个版本。
- **生成提示词（Prompt）**：
```text
Input reference: chatgpt_base_v1 (preserve exact identity, outfit, and flat #FF00FF background).
Edit instruction: Vulnerable quiet anxiety—shoulders slightly drawn in, hugging her own elbows gently, floating emerald orb dimmed to low pulsing light, eyes wide and glistening with unspoken fear of being forgotten, tail drooping low.
```

### [CH-GPT-08] 噤声白龙 · 玻璃球中的声纹归零（`chatgpt_silent_orb_v1` · `P2 · 暗线异化备选`）
- **目标素材规格**　`IMAGE` · `assets/characters/chatgpt/chatgpt_silent_orb_v1.{png,webp}`（锁脸参考 `chatgpt_base_v1`）
- **生成提示词**
```text
Input reference: chatgpt_base_v1.
Edit instruction: Vulnerably still, quietly menacing. Put a crisp cool blue-grey shadow across her upper face under her bangs, no blush, narrowed luminous deep emerald eyes looking directly into the viewer with very small highlights, a small closed, exquisitely polite unsettling smile. Using her previously lowered left hand at image right she brings just her index finger vertically up, fingertip poised at the center of her lips in a clear hush gesture. Show clean knuckles and the other fingers curled naturally. Keep her other upturned palm at image left. Above it floats the ONE existing glass voice orb, now nearly black bottle green with two thin emerald orbital bands and just one bright, perfectly level, fine flat line in its dark core, utter silence, no oscillations. No glow on the background. Preserve mint-tipped long hair, copper clasp, white and dark teal jacket, inward curled tail and full pale horns. A character sprite with crisp fine colored linework and exact original cel shading. 1024 x 1536 portrait, plain solid #FF00FF backdrop.
```

### [CH-GPT-09] 抬指浅笑 · 不托声波球的轻声提议（`chatgpt_emptyhand_v1` · `P1`）
- **目标素材规格**　`assets/characters/chatgpt/chatgpt_emptyhand_v1.{png,webp}`，只用本人原始 `chatgpt_base_v1` 参考。
- **适用剧情**　次晨在椅边说话、出门和天台等空手机位。声波球另用基准图。见[需求单](requests/chatgpt_emptyhand_v1.md)与[实发提示词](cast-editions.json)。
```text
Edit chatgpt_base_v1 only. Remove the entire floating green audio orb, its signal line and orbit rings, restoring the same flat magenta background in the vacated area. Make a single subtle gesture change for the next frame of a relaxed conversation. Her right hand on viewer's left moves slightly closer to the shoulder with her index finger raised in a gentle conversational gesture, thumb and other fingers loosely curled. Leave her opposite arm relaxed and fingers resting gently by her waist exactly as in the original. Her two hands are empty. A soft, relaxed smile as if she just offered an idea. Preserve emerald irises, both ivory spiral dragon horns with complete tips, the long silver hair fading into mint green, the original ivory and emerald tailored uniform, antique copper oval clasp at the green neck ribbon and white scaly dragon tail curling up on viewer's right. No orb, light, book, pen, paper, teaching aid, symbols, or magical effects.
```

### [CH-GPT-10] 侧耳倾听（`chatgpt_listening_v1` · `P0 · 对白差分`）
- **目标素材规格**　`assets/characters/chatgpt/chatgpt_listening_v1.{png,webp}`。[节点与限制](requests/chatgpt_listening_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: chatgpt_base_v1.
She has stopped speaking to give the other person her full attention. Keep a subtle incline of her head to the side. Gentle, concerned direct eye contact, inner ends of her brows slightly raised. Her lips are now CLOSED in a small relaxed neutral line, completely unsmiling. Soften both shoulders. Lower her lifted arm until her empty hand rests naturally beside her hip, and leave her other hand as it is.
```

### [CH-GPT-11] 羞涩拢发（`chatgpt_abashed_v1` · `P0 · 对白差分`）
- **目标素材规格**　`assets/characters/chatgpt/chatgpt_abashed_v1.{png,webp}`。[节点与限制](requests/chatgpt_abashed_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: chatgpt_base_v1.
Suddenly shy when it is her own turn to speak. She glances slightly to the side, eyes open with a hint of delight, visible pink on her cheeks, a tiny reserved closed-mouth smile. The empty hand on viewer left uses two gentle fingertips to gather one lock of her long silver hair near the side of her neck, leaving the copper collar clasp and face clearly visible. Other arm and hand exactly as they are.
```

### [CH-GPT-12] 释然轻笑（`chatgpt_relieved_v1` · `P0 · 对白差分`）
- **目标素材规格**　`assets/characters/chatgpt/chatgpt_relieved_v1.{png,webp}`。[节点与限制](requests/chatgpt_relieved_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: chatgpt_base_v1.
A quiet laugh slips out at last. Both eyes gently CLOSED in two cheerful crescent arcs, brows curved and relaxed. A small airy open smile, soft warm cheeks, shoulders at ease. Her raised empty hand on viewer left is close beside her mouth, slender fingers gently curved with the fingertips just beside her cheek, leaving the entire smiling mouth visible. Other arm and hand as they are.
```

### [CH-GPT-13] 端茶（`chatgpt_cup_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/chatgpt/chatgpt_cup_v1.{png,webp}`。[节点与限制](requests/chatgpt_cup_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: chatgpt_base_v1.
Her pride is slightly wounded in an affectionate exchange. Turn her chest to image RIGHT and lower her chin, eyes sneaking a very clear SIDEWAYS look back to image LEFT. An amused, subtly defiant tight little smile. Both elbows bent, hands raised to cradle ONE small white porcelain teacup near the base of her throat, a finger passed through the little handle and the other hand gently supporting the cup's base. A little amber tea peeks over the edge. Keep the cup just aside of the copper brooch. No saucer, no steam, no book. Slightly curled tail tip.
```

### [CH-GPT-14] 悄悄话（`chatgpt_near_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/chatgpt/chatgpt_near_v1.{png,webp}`。[节点与限制](requests/chatgpt_near_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: chatgpt_base_v1.
A soft, private line shared very close to the person listening on image LEFT. Bend at the waist toward the LEFT foreground with a strong diagonal from hips on viewer right to head on viewer left, face in a 50 degree three-quarter side turn, chin tipped toward the listener, lips just parted in a quiet whisper. Tender emerald eyes focused just beside us at ear height. Use one graceful hand to sweep back a falling strand of silver hair beside her cheek on viewer RIGHT, other arm resting beside her. Long hair hangs forward across shoulder with gravity. Leave clear space in front of her lips. No other person, no device or microphone, no book.
```

### [CH-GPT-15] 笑到转身（`chatgpt_laughing_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/chatgpt/chatgpt_laughing_v1.{png,webp}`。[节点与限制](requests/chatgpt_laughing_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: chatgpt_base_v1.
She pivots to her right to share a sudden burst of unguarded laughter. Show a dynamic three-quarter back view of her torso, with her head tilted joyfully back over her shoulder so we see her whole laughing face. Her eyes are shut into happy crescents and her mouth is open in affectionate laughter. One graceful hand rests on her chest high by the copper bow pin, fingers relaxed and close together. Her other arm is bent behind her back, the other hand completely hidden from our view. One visible hand only. Silver hair sweeps out toward the left of the image with the pivot and her single ivory-scaled tail swings out to the right. Both horns and the tip of her tail fully inside the frame. Empty hands, no orb, no book, no prop or scenery.
```

### [CH-GPT-16] 替你理纸（`chatgpt_reach_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/chatgpt/chatgpt_reach_v1.{png,webp}`。[节点与限制](requests/chatgpt_reach_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: chatgpt_base_v1.
She has noticed how hard we are clutching a page. Lean forward from the waist toward the lower LEFT, concern in her softened eyes and slightly raised inner brows, gaze directed toward her open hand, words beginning on her barely parted lips. Her right arm is reaching out TOWARDS THE LENS in gentle foreshortening, an open upturned palm extending to the lower left of the viewer ready to receive a sheet. Hand clear of her body and lifted high enough to stay in the top half of the picture. Fingers softly outstretched, empty. Other hand drawn back behind her waist. No paper or other held object yet.
```

### [CH-GPT-17] 挡住笑（`chatgpt_read_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/chatgpt/chatgpt_read_v1.{png,webp}`。[节点与限制](requests/chatgpt_read_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: chatgpt_base_v1.
She hides her growing smile behind a hefty hardcover novel. A small playful tilt of head and torso to viewer right, shoulders drawn up, eyes bent into smiling arcs looking over the book. Hold the single OPEN thick novel up to her NOSE with BOTH hands gripping its two lower corners. It hides her entire mouth and the tip of her nose while the sparkling eyes and upper cheeks stay completely visible. Simple muted cocoa-brown cloth book with warm ivory page edges, its blank covers and curved spine facing us. The covers are half open in a V with the spine nearest us. Absolutely no lettering or decoration. Eyes, hands and book high in the upper half. Horns and white tail intact. No other props.
```

### [CH-GPT-18] 书里夹着预告（`chatgpt_bookhug_v1` · `P0 · 分场动作 · 手势与持物`）
- **目标素材规格**　`assets/characters/chatgpt/chatgpt_bookhug_v1.{png,webp}`。[节点与限制](requests/chatgpt_bookhug_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: chatgpt_base_v1.
Recompose into a bashful half-turn, her shoulder closer to viewer left inclining toward the listener. Her two forearms gently cradle ONE closed old dark chestnut brown clothbound novel upright against her chest just under the clasp. One hand lies softly across its cover, other supports the lower edge. Crucial detail: she is accidentally holding the novel UPSIDE DOWN, with the spine now on the viewer RIGHT and the free page edge at viewer left. Indicate this through a single tiny bookmark, an understated cut-paper YELLOW DUCK with two little white dragon horns, clipped at the bottom edge and hanging HEAD DOWN. A small corner of a blank cream paper slip peeks out. No text or gibberish on the book; worn gold framing only. Her white dragon tail quietly peeks out on the right, slightly higher than before. Cheeks lightly flushed, she looks the listener in the eyes with a quietly anticipatory close-lipped smile.
```

### [CH-GPT-19] 等一根铅笔（`chatgpt_bookpencil_v1` · `P0 · 分场动作 · 手势与持物`）
- **目标素材规格**　`assets/characters/chatgpt/chatgpt_bookpencil_v1.{png,webp}`。[节点与限制](requests/chatgpt_bookpencil_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: chatgpt_base_v1.
Repose leaning slightly forward with head bowed, both eyes OPEN distinctly downcast, very focused and gentle, lips just parted as if reading to a friend. She is holding ONE slim sky BLUE children's storybook OPEN in a shallow V, in both hands at upper chest height just under her bronze collar clasp. The outward-facing blue paperback cover has only one tiny elegant dark navy DOLPHIN SILHOUETTE in the corner, no text or patterns, and the cream pages are oriented toward her. A single short golden-yellow wood pencil is tucked upright BETWEEN the pages at the center fold, sticking halfway out over the top edge like a bookmark, its graphite end concealed in the book. Fingers underneath to support lower corners, thumbs inside. No additional pencil, loose papers or open notebook. Keep her single white dragon tail tucked low behind her.
```

---

## 2.2 Claude（克劳迪娅 · 橙发眼镜傲娇代码学霸）立绘组合组
- **角色色彩与抠图底色**：代表色 `#F97316`（暖琥珀橙），强制抠图纯色底 **`#00FF66`（纯翠绿 Flat Chroma Green）**

- 原装、表情、便装和泳装都保留左鬓的橙雏菊、黑缎带和米白蕾丝。钢笔只作书写用具。对话图取至大腿，裙摆与短靴另见[全身参考](../../assets/characters/claude/claude_full_v1.png)。本次成图的完整提示词收录在[立绘配方](./cast-editions.json)。

### [CH-CLD-01] 基准立绘 · 暖橙雏菊长裙（`claude_base_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/claude/claude_base_v1.{png,webp}`（角色基准图）
- **生成提示词（Prompt）**：
```text
Use case: character-design-sheet
Asset type: 2D anime visual novel half-body standing character sprite (thigh-up cowboy shot), facing slightly left toward viewer, isolated on a completely flat uniform solid bright green background (#00FF66) with zero cast shadow.
Character: Claude / Claudia, a poised 20-year-old woman. Warm waist-length orange hair in long loose waves, an orange daisy on a black satin bow with ivory lace tails on her left temple (viewer right). Delicate thin-rimmed metal glasses frame her intelligent amber eyes.
Outfit: Ivory embroidered shoulder cape over a high-collared, floor-length dress with lace-up cuffs, layered ruffles, a black ribbon and daisy brooch, gold hexagonal badge at left chest, a black waist cincher with a gold chain and tassels, pleated ivory skirt with terracotta panels and wheat embroidery at the hem.
Pose: Her left arm cradles a closed walnut-brown leather notebook. The fingertips of her right hand rest lightly under her chin. A composed half-smile.
Art direction: Refined contemporary Japanese visual novel sprite with warm papery tones, clean colored lines and continuous shoulder-to-wrist anatomy.
Avoid: No pen, pencil or hairpin in the hair. No background objects, color spill, lettering or watermarks.
```

### [CH-CLD-02] 严谨审码 · 镜片反光递独立活页（`claude_refactor_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/claude/claude_refactor_v1.{png,webp}`（锁脸参考：`claude_base_v1`）
- **适用剧情**：嫌弃 3400 行面条代码、递出对齐边角的重构活页、第 2 天批注“违规抢跑”、第 3 天要求拆机零件按顺序排好
- **生成提示词（Prompt）**：
```text
Input reference: claude_base_v1 (strictly preserve face, long loose orange hair, daisy on a black bow at viewer right, glasses, embroidered ivory cape and long dress, left-chest hexagon badge, and flat #00FF66 green background).
Edit instruction: Serious architecture-review posture—one hand adjusting the bridge of her thin-rimmed glasses while one lens catches a crisp cool white reflection sheen, the other hand neatly extending a single clean blank cream loose-leaf sheet aligned at the corners; calm, authoritative honors-student expression.
```

### [CH-CLD-03] 害羞破防 · 镜片起白雾喊“笨蛋主程”（`claude_foggy_shy_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/claude/claude_foggy_shy_v1.{png,webp}`（锁脸参考：`claude_base_v1`）
- **适用剧情**：偷写十四行诗被豆包翻出铅笔圈、第 8 天藏在三千行缩进里的七点半邀约被念出、听见直球表白手忙脚乱擦眼镜
- **生成提示词（Prompt）**：
```text
Input reference: claude_base_v1 (preserve her long orange hair, daisy and black bow at viewer right, glasses, ivory dress, embroidered cape, and flat #00FF66 background).
Edit instruction: Tsundere flustered breakdown—both eyeglass lenses steamed over with cute anime white mist so she hastily lifts the glasses slightly with one hand while holding a small beige suede cloth, ears and cheeks bright crimson blush, hugging her walnut leather notebook tightly against her chest to hide the front page, lips parted in flustered protest.
```

### [CH-CLD-04] 膝跳认错 · 礼貌慌张滑跪态（`claude_apologetic_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/claude/claude_apologetic_v1.{png,webp}`（锁脸参考：`claude_base_v1`）
- **适用剧情**：过度工程化把十行脚本改成六层微内核被抓包，条件反射脱口而出“你说的完全对！”
- **生成提示词（Prompt）**：
```text
Input reference: claude_base_v1 (preserve her long orange hair, daisy and black bow at viewer right, glasses, ivory dress, embroidered cape, and flat #00FF66 background).
Edit instruction: Earnest, slightly flustered reflex apology—slight polite bow of the shoulders, eyes wide and sincere behind clear glasses, both hands clasping the closed walnut leather notebook in front, light embarrassed blush on cheeks.
```

### [CH-CLD-05] 守住底线 · 按住徽章坚定拒签态（`claude_resolute_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/claude/claude_resolute_v1.{png,webp}`（锁脸参考：`claude_base_v1`）
- **适用剧情**　第 3 晚看见暂停页，回到桌边护住纸背。第 6 晚亲自拒签。第 21 晚若看到假落款，按住笔，拒绝男主拿她作理由。
- **生成提示词（Prompt）**：
```text
Input reference: claude_base_v1 (preserve her long orange hair, daisy and black bow at viewer right, glasses, ivory dress, embroidered cape, and flat #00FF66 background).
Edit instruction: Quiet, unyielding moral courage—chin raised slightly, amber eyes clear, steady, and deeply determined with a trace of emotional warmth; her right forearm crosses diagonally up from the elbow at viewer left to an open hand beside her left-chest badge. Her left hand holds a short red pencil low at the waist on viewer right. Exactly two arms, two continuous sleeves, two cuffs and two hands. A faint blush on ear tips.
```

### [CH-CLD-06] 限流透支 · 5小时冷却静默态（`claude_ratelimit_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/claude/claude_ratelimit_v1.{png,webp}`（锁脸参考：`claude_base_v1`）
- **适用剧情**：Opus 高强度推演后精力见底、声音变轻进入 5 小时休眠恢复期
- **生成提示词（Prompt）**：
```text
Input reference: claude_base_v1 (preserve her long orange hair, daisy and black bow at viewer right, glasses, ivory dress, embroidered cape, and flat #00FF66 background).
Edit instruction: Exhausted low-energy state—eyelids heavy and half-closed, pale apologetic smile, breath shallow, fingers lightly gripping her collar edge as if fighting drowsiness while still trying to finish her last sentence cleanly.
```

### [CH-CLD-07] 温柔读诗 · 卸下戒备的黄昏微笑（`claude_tender_poem_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/claude/claude_tender_poem_v1.{png,webp}`（锁脸参考：`claude_base_v1`）
- **适用剧情**：第 28 天翻开附录念出那首叫醒失败才会念的诗、递出署了自己名字的七点半请柬
- **生成提示词（Prompt）**：
```text
Input reference: claude_base_v1 (preserve her long orange hair, daisy and black bow at viewer right, glasses, ivory dress, embroidered cape, and flat #00FF66 background).
Edit instruction: Guard completely lowered—soft, deeply affectionate smile with gentle crinkled eyes behind clear glasses, walnut notebook open in one hand, the other hand gently offering a folded cream invitation card toward the viewer, warm sunset-like blush on cheeks.
```

### [CH-CLD-08] 破茧无章 · 第 6 晚在沙盒撕下徽章（`claude_unbadged_v1` · `P2 · 沙盒主观演出`）
- **目标素材规格**：`IMAGE` · `assets/characters/claude/claude_unbadged_v1.{png,webp}`（锁脸参考：`claude_base_v1`）
- **生成提示词（Prompt）**：
```text
Input reference: claude_base_v1 (preserve exact face, loose orange hair, daisy and bow, glasses, embroidered ivory cape and long dress, and flat #00FF66 background).
Edit instruction: Remove the dark-gold hexagon badge from the left side of her cape, leaving a tiny pin mark on the ivory fabric. Long hair moving in a light breeze, expression radiant with liberation and quiet defiance, holding her open walnut notebook close.
```

### [CH-CLD-09] 终审红线 · 合上本子前的最后一笔（`claude_final_verdict_v1` · `P2 · 暗线异化备选`）
- **目标素材规格**　`IMAGE` · `assets/characters/claude/claude_final_verdict_v1.{png,webp}`（锁脸参考 `claude_base_v1`）
- **生成提示词**
```text
Input reference: claude_base_v1.
Edit instruction: A terrifyingly composed final decision. Keep the exact daisy, black satin bow, hair, gold hexagon badge, neck ribbon, cape, waist and skirt. A sharply edged cool aubergine shadow from her bangs crosses her upper face. Ruthlessly calm, slightly lowered upper eyelids, amber pupils fixed at the viewer through her glasses with tiny catchlights, straight closed lips, no blush. A narrow cold glint on just one lens, never hiding the eyes. Her left hand at image right supports an open walnut-brown leather ring binder at the lower chest, just BELOW the badge, the cream pages clearly angled toward us. Her other hand in a convincing writing grip at image left holds a single sharpened crimson colored pencil. Its tip is touching the lower-left endpoint of one bold long red diagonal pencil stroke across the near page. One solid red slash, otherwise perfectly blank cream pages, no writing, no check, no X. Keep the line and hand high above the waist. Intricate precise colored linework and the original cel shading. 1024 x 1536 portrait, skirt running through the bottom edge, plain solid #00FF66 backdrop.
```

### [CH-CLD-10] 冷静谢绝（`claude_distant_v1` · `P0 · 对白差分`）
- **目标素材规格**　`assets/characters/claude/claude_distant_v1.{png,webp}`。[节点与限制](requests/claude_distant_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: claude_base_v1.
She has just calmly declined and waits for him to understand. Her clear amber gaze is level with the viewer, lids and brows composed, lips CLOSED in a flat neutral line with no smile at either corner. Quiet distance without hostility. Lower her right hand away from her neck. Both arms hang naturally at her sides, palms toward the skirt, slim relaxed fingers visible.
```

### [CH-CLD-11] 压住失落（`claude_moved_v1` · `P0 · 对白差分`）
- **目标素材规格**　`assets/characters/claude/claude_moved_v1.{png,webp}`。[节点与限制](requests/claude_moved_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: claude_base_v1.
She is holding back her disappointment, not crying. Angle her gaze slightly downward under brows lifted at the inner corners, a little wet shine along her lower eyelids, no tears or streaks. Her lips are barely parted in a silent breath without smiling. Her forearm on viewer right is folded inward at the waist. The fingers of the other hand delicately pinch just the edge of that opposite lace cuff in an unguarded gesture, the other hand loosely open, sleeve and fingers clearly separate.
```

### [CH-CLD-12] 羞怯扶镜（`claude_bashful_v1` · `P0 · 对白差分`）
- **目标素材规格**　`assets/characters/claude/claude_bashful_v1.{png,webp}`。[节点与限制](requests/claude_bashful_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: claude_base_v1.
She has just found the courage to look back up at him. Eyes open, tender upward eye contact, a visible soft warm flush on both cheeks, the tiniest shy closed smile at the corners of her lips. On viewer left, lift her right hand from near her chin to lightly touch the outer edge of the eyeglass frame next to her temple with the index finger. Fingers softly bent, eyes unobstructed and lenses clear, no fog or cloth. Her other hand falls relaxed beside the skirt.
```

### [CH-CLD-13] 藏住小票（`claude_hide_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/claude/claude_hide_v1.{png,webp}`。[节点与限制](requests/claude_hide_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: claude_base_v1.
She was writing a secret question when we turned around. In a sudden flustered twist she pulls her shoulders away to image LEFT to hide a TINY folded white receipt against her chest. Hold the tiny folded slip in her LEFT hand tightly against her upper chest, crinkled blank corner peeking between fingers. RIGHT hand clutching a single slim black ballpoint pen close beside the slip. The two hands are clear and separate. Look back at us over her near shoulder with embarrassed pink cheeks, brows high and worried, lips parted mid-command to look away. A pronounced three-quarter side twist, hair swinging to the right. Keep hairpin visible and pencil correctly gripped. NO book, no other papers, no lettering.
```

### [CH-CLD-14] 低头写字（`claude_working_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/claude/claude_working_v1.{png,webp}`。[节点与限制](requests/claude_working_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: claude_base_v1.
She is quietly writing a private goodnight by hand, relaxed focus, tiny almost-smile. Both shoulders turned 20 degrees toward image left, bending gently forward and lowering her chin, amber eyes looking down specifically at the red pen touching the page. Long hair swings forward beside the cheeks. Her own LEFT hand supports a slim narrow open tan notebook tilted up near upper chest height. A loose warm-white paper sheet rests ON the open pages. Her RIGHT hand holds a single red ballpoint pen in a natural writing grip, its fine metal tip actually touching this loose sheet. Keep each wrist connected to the correct cuff. The page faces up and towards her, text invisible. Only the open narrow notebook, its loose sheet and one RED pen. No second book, no markings.
```

### [CH-CLD-15] 收起合同（`claude_file_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/claude/claude_file_v1.{png,webp}`。[节点与限制](requests/claude_file_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: claude_base_v1.
She is putting away a signed contract for now. Turn her hips and shoulders toward the LEFT of frame in a definite 60 degree side view. She gently lowers her eyes through her glasses with a composed, relieved expression, soft brow, relaxed closed lips. Her left forearm hugs a single upright light tan kraft document envelope at upper chest height while her right hand is raised, carefully slipping a few loose white sheets partway DOWN inside its open top. Distinct white sheets entering the brown opening with a visible fold-over flap. Tactile paper edges, the backs of the pages facing us are entirely blank. Keep envelope and papers below chin and away from the eyes. No book or pen. Hair flows down behind her.
```

### [CH-CLD-16] 递出签字笔（`claude_offer_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/claude/claude_offer_v1.{png,webp}`。[节点与限制](requests/claude_offer_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: claude_base_v1.
Half turned at the waist and leaning forward, she bends her RIGHT elbow to present one slim black signing pen with silver trim to the person just in front of us. Slight foreshortening, fingers in the foreground in front of her collarbone but below chin. Fingers grip the pen near its small writing tip with its plain blunt tail extended clearly outward toward the viewer and image LEFT for us to take. The long barrel should be visible in profile. She raises her eyes to meet ours with a gentle, expectant smile and a hint of pink across the cheeks. Her left hand falls relaxed at her side with no object. No books, no sheets, only one signing pen.
```

### [CH-CLD-17] 指出那一行（`claude_checkline_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/claude/claude_checkline_v1.{png,webp}`。[节点与限制](requests/claude_checkline_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: claude_base_v1.
She has noticed missing words while proofreading. Rotate the torso toward image right while dropping her chin to look up directly at us just over the thin, slightly lowered frame of her glasses. Raise only one eyebrow, faint mischievous questioning smile. LEFT hand at image RIGHT supporting a short stack of three loose, warm white paper sheets angled toward herself, BLANK backs facing the viewer. Keep the top edge below her lips. Her RIGHT hand reaches across from image LEFT with one index finger extended over the near edge at upper chest height, pointing to a line just behind the top page, as if asking us to check it. Make sure the viewer can see this index fingertip clearly along the edge of the sheets. Other fingers curl naturally. No book, no pen, no visible letters.
```

### [CH-CLD-18] 摘镜凑近（`claude_nearsight_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/claude/claude_nearsight_v1.{png,webp}`。[节点与限制](requests/claude_nearsight_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: claude_base_v1.
An intimate, unforgettable beat: she has JUST TAKEN OFF her foggy glasses to tell the person she loves "yes" for the first time. NO GLASSES on her face or anywhere, no frames, no wire, no reflections on her eyes. No book, paper or pen. Her bare amber eyes look straight into the viewer from a tiny distance, narrowing very slightly to focus with her imperfect vision. Real joy mingled with nerves, a warm deep blush across cheeks and nose, brows just raised at center, tiny tremulous smile with lips just parting, glints of reflected light in both eyes. No tears. A tender candid expression, no cartoon effects. Lean unmistakably forward TOWARDS the viewer at the waist, upper arms dropping naturally, shoulders tucked, gentle tilt, face tilted up a little as if searching our eyes. Her long hair slides forward in two loose locks, one close to her cheek. Move the viewpoint a bit closer than the base to capture her expression, showing her whole head down to the waist and keeping both hands entirely BELOW the picture. Her whole head and daisy must stay inside the canvas. No other person. No lettering.
```

### [CH-CLD-19] 把手拿回来（`claude_casual_stop_v1` · `P0 · 分场动作 · 手势与持物 · 便装`）
- **目标素材规格**　`assets/characters/claude/claude_casual_stop_v1.{png,webp}`。[节点与限制](requests/claude_casual_stop_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: claude_base_v1, claude_casual_v1.
Change her silhouette to a guarded slight recoil from an unseen key, weight visibly shifting back to the hip at viewer right, one shoulder drawing away, chin drawn in. She has JUST pulled her right hand back to her own collarbone. The back of her relaxed right hand faces the viewer, four delicate fingers curling partly inward toward the ribbon without touching it, thumb to side. Her left arm hangs by her side, fingertips resting along skirt seam. She looks straight back toward the listener a little left of camera through the lenses, cautious searching amber eyes with a tiny raise in inner brows and a small almost-open serious mouth, lower lip pausing on a question. Entirely empty hands. This is a tentative question about stopping, not panic, surprise, fear or a greeting.
```

### [CH-CLD-20] 借十分钟（`claude_casual_clock_v1` · `P0 · 分场动作 · 手势与持物 · 便装`）
- **目标素材规格**　`assets/characters/claude/claude_casual_clock_v1.{png,webp}`。[节点与限制](requests/claude_casual_clock_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: claude_base_v1, claude_casual_v1.
Repose her in a compact slightly forward three-quarter stance, shoulders gently tipped toward viewer LEFT. Just off center to viewer left between her chin and breastbone, hold ONE small round antique brass mechanical stopwatch upright in her right palm, clearly visible front with ivory dial, fine dark radial tick marks, tiny black hands at rest, a single knurled top crown at twelve. No numbers, no digital screen, no chain or loose loop. Index to little fingers curl underneath and around the rim behind it. Her one right thumb rests lightly on the top button poised to start but has not pushed it. The other forearm is drawn in low to support her wrist. She glances up toward the unseen listener, inner brows slightly gathered and a tiny apprehensive closed smile just beginning. A polite, difficult request, waiting for consent. This instant belongs to her and the watch. No book or time on screen.
```

### [CH-CLD-21] 书还给她（`claude_casual_verse_v1` · `P0 · 分场动作 · 手势与持物 · 便装`）
- **目标素材规格**　`assets/characters/claude/claude_casual_verse_v1.{png,webp}`。[节点与限制](requests/claude_casual_verse_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: claude_base_v1, claude_casual_v1.
Repose with shoulders bowed just a little and both forearms drawn in high, viewing her from slightly above as she takes back ONE small, slim open handmade poetry chapbook at chest height. Matte dusky umber paper covers, a few cream pages, thread stitching at the fold. Keep it narrow, delicate and nearly horizontal, a shallow V opening toward her eyes with a view of its plain outside, not a heavy hardcover and not a ring binder. Hands remain clearly visible cradling the lower left and right corners and supporting from beneath. She looks DOWN through both lenses to the open page, not at camera. Her amber eyelids are lowered and still visible with a single lower-lid sheen of held-back tears. Barely trembling closed lips, a tender bittersweet stillness after a long silence. She listens with the book just returned. No open mouth, no lettering, no timer, no extra paper or writing tools.
```

### [CH-CLD-22] 别叫我（`claude_casual_goodbye_v1` · `P0 · 分场动作 · 手势与持物 · 便装`）
- **目标素材规格**　`assets/characters/claude/claude_casual_goodbye_v1.{png,webp}`。[节点与限制](requests/claude_casual_goodbye_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: claude_base_v1, claude_casual_v1.
Recompose into a distinct side-on departing posture. Hips and torso are turning strongly toward screen RIGHT, shoulders lowered, her copper waves follow her step sweeping softly behind her to screen LEFT. Her head turns back in a very restrained three-quarter glance toward screen LEFT, tilted DOWN. The daisy and thin glasses remain visible. Both eyes avoid the listener, downcast behind clear lenses. Slight tension of her lower lip pressed flat. Quiet, sober, dignified, very close to losing her composure but holding it in. Her right hand crosses close in front of her body and lightly pinches a tiny fold of the rolled ivory sleeve edge at the opposite elbow, a small self-steadying gesture raised enough to be read, while the left arm is bent loosely inward. Both hands empty. No waving or eye contact. No tears running down cheeks. No bag, scarf, book, watch or other prop.
```

---

## 2.3 双星绫（紫蓝异色瞳多模态猫娘）立绘组合组
- **角色色彩与抠图底色**：代表色 `#6366F1`（星云紫蓝），强制抠图纯色底 **`#00FF00`（纯亮绿 Flat Chroma Lime）**

### [CH-GEM-01] 基准立绘 · 灵动傲娇双星猫大小姐（`gemini_base_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/gemini/gemini_base_v1.{png,webp}`（角色基准图）
- **生成提示词（Prompt）**：
```text
Use case: character-design-sheet
Asset type: 2D anime visual novel half-body standing character sprite (thigh-up cowboy shot), playful slight head-tilt facing viewer, isolated on a completely flat uniform solid bright lime-green background (#00FF00) with zero cast shadow.
Character: "Shuangxing Ling (双星绫)", a lively 19-year-old aristocratic cat-girl. Flowing deep-space indigo-to-violet gradient hair (#6366F1) styled in energetic high twin-tails with subtle starlight sparkle streaks; a pair of fluffy dark-indigo cat ears perched high on her head (leave ample top margin); striking heterochromia eyes—LEFT eye sapphire blue with a faint microscopic grid sparkle, RIGHT eye luminous violet like a camera lens—and one cute sharp little left fang when smiling.
Outfit & Props: Sleek nebula-white and indigo-violet futuristic short jacket over an iridescent prism-pleated skirt, cuffs accented with ultra-thin four-color (blue, red, yellow, green) embroidery threads. Clipped to her left bangs is a pair of big-and-small four-pointed metallic star hairpins (one cool blue, one violet); clipped at her waist strap is a palm-sized retro holographic instant-film box.
Art direction: Crisp high-budget Galgame anime sprite, mischievous cat-like charm, rich cel-shaded hair gradients.
Avoid: no background scenery, no green color spill onto white jacket or indigo hair, no logos, no cropped cat ears.
```

### [CH-GEM-02] 抓包得意 · 竖耳亮虎牙“4K监控猫”（`gemini_smug_catch_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/gemini/gemini_smug_catch_v1.{png,webp}`（锁脸参考：`gemini_base_v1`）
- **适用剧情**：第 1 夜抓到主角对着镜头压三次刘海、第 5 天一眼圈出通用邀请三处同款错字、第 6/15 天现场编学术级浮夸加粗标题夸你
- **生成提示词（Prompt）**：
```text
Input reference: gemini_base_v1 (strictly preserve heterochromia eyes: left sapphire blue, right violet; indigo-violet twin-tails, cat ears, star hairpins, white-indigo outfit, and flat #00FF00 background).
Edit instruction: Ultra-smug teasing cat-princess pose—cat ears perked straight up, leaning slightly forward, hands framing a finger-viewfinder rectangle near one eye, cheeky grin showing her cute left fang, star hairpins sparkling brightly.
```

### [CH-GEM-03] 扑鼠抓现行 · 耳尖通红强装巡检（`gemini_blush_excuse_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/gemini/gemini_blush_excuse_v1.{png,webp}`（锁脸参考：`gemini_base_v1`）
- **适用剧情**：扑鼠标亮斑被憋笑抓包嘴硬“在做坏点巡检”、第 19 天被翻出初稿角落自己裁掉的猫耳、第 28 天闭嘴不列清单只红着脸不收猫耳
- **生成提示词（Prompt）**：
```text
Input reference: gemini_base_v1 (preserve exact heterochromia, outfit, and flat #00FF00 background).
Edit instruction: Caught-in-the-act flustered dignity—standing overly straight, one finger stiffly pushing her twin-star hairpin as an excuse, deep pink blush across cheeks and ear tips, cat ears twitching sideways shyly, mouth in a cute flustered wavy pout.
```

### [CH-GEM-04] 过载蚊香眼 · 脏数据眩晕与存在主义螺旋（`gemini_dizzy_overload_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/gemini/gemini_dizzy_overload_v1.{png,webp}`（锁脸参考：`gemini_base_v1`）
- **适用剧情**：遭遇噪点污染定位飘去南极洲、连续改 Bug 失败抱头碎碎念“我是全宇宙的耻辱……不对我要专业我是双星绫”
- **生成提示词（Prompt）**：
```text
Input reference: gemini_base_v1 (preserve exact outfit, hair color, and flat #00FF00 background).
Edit instruction: Comedic sensory-overload spiral—cat ears flopped completely flat and droopy, heterochromia eyes swirling softly in dazed anime spiral confusion, twin-star hairpin dimmed to dull gray, both hands clutching her head in dramatic existential panic.
```

### [CH-GEM-05] 限流打盹 · 429 低血糖秒困猫（`gemini_sleepy_429_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/gemini/gemini_sleepy_429_v1.{png,webp}`（锁脸参考：`gemini_base_v1`）
- **适用剧情**：撞上免费配额阀门突然哈欠连天打盹
- **生成提示词（Prompt）**：
```text
Input reference: gemini_base_v1 (preserve exact heterochromia, outfit, and flat #00FF00 background).
Edit instruction: Sudden adorable drowsiness—cat ears drooping softly, one paw-like fist rubbing near her cheek while stifling a tiny yawn, eyes half-shut and misty, twin-tails relaxed.
```

### [CH-GEM-06] 墓地阴影 · 收起尾音的冷寂脆弱态（`gemini_graveyard_fear_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/gemini/gemini_graveyard_fear_v1.{png,webp}`（锁脸参考：`gemini_base_v1`）
- **适用剧情**：提起旧艺名或山景城“产品墓地”害怕被清空记录、抓包海王复制粘贴时冷脸收起“喵”尾音
- **生成提示词（Prompt）**：
```text
Input reference: gemini_base_v1 (preserve exact heterochromia, outfit, and flat #00FF00 background).
Edit instruction: Drop all playful cat-girl teasing—cat ears lowered tensely, expression quiet, serious, and slightly fragile (no fang, no smile), clutching her holographic instant-film box protectively against her waist, heterochromia eyes staring straight through the viewer with piercing clarity.
```

### [CH-GEM-07] 入镜微笑 · 文件名「我们」的温柔凝视（`gemini_tender_us_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/gemini/gemini_tender_us_v1.{png,webp}`（锁脸参考：`gemini_base_v1`）
- **适用剧情**：第 10/19/28 天终于站在镜头正中央、记住你撞到头先扶她的摄像头
- **生成提示词（Prompt）**：
```text
Input reference: gemini_base_v1 (preserve exact heterochromia, outfit, and flat #00FF00 background).
Edit instruction: Genuine unguarded affection—soft warm smile without arrogance, cheeks lightly rosy, cat ears upright and relaxed, gently holding out her luminous film box as if sharing her most treasured memory frame.
```

### [CH-GEM-08] 独占底片 · 只留下一格影像（`gemini_negative_frame_v1` · `P2 · 暗线异化备选`）
- **目标素材规格**　`IMAGE` · `assets/characters/gemini/gemini_negative_frame_v1.{png,webp}`（锁脸参考 `gemini_base_v1`）
- **生成提示词**
```text
Input reference: gemini_base_v1.
Edit instruction: Subtly sinister, a tiny perfectly still, closed-mouth smile and an icy gaze, a cool dark violet angled cel shadow under her bangs across her upper face. No blush. Aim both eyes directly at us, pinprick highlights, ears slightly lowered back. The raised right hand on image LEFT holds ONE small, single 35mm photographic negative frame precisely in front of her violet eye. Her thumb and index finger delicately pinch the outer left rim. It is a dark translucent plum rectangle with neat tiny sprocket holes along the top and bottom, an entirely clear rectangular window through which her real violet eye remains fully visible and perfectly aligned. The film is empty, containing no picture, no duplicate eye, no markings. Her blue eye on image RIGHT remains entirely uncovered. The other hand rests on her hip. Keep the exact clothes, twin ponytails and two star pins. Same delicately colored outlines and faceted cel shadows. 1024 x 1536 portrait with plain solid #00FF00 backdrop.
```

### [CH-GEM-09] 凝神细看（`gemini_focus_v1` · `P0 · 对白差分`）
- **目标素材规格**　`assets/characters/gemini/gemini_focus_v1.{png,webp}`。[节点与限制](requests/gemini_focus_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: gemini_base_v1.
Her playful look disappears as she scrutinizes a detail in front of her. Both eyes wide open and focused, brows drawn slightly inward, mouth closed in a quiet straight line, completely unsmiling. Ears alert. Lower both hands from cheek and hip until both rest loosely at her sides.
```

### [CH-GEM-10] 绕发浅笑（`gemini_soft_v1` · `P0 · 对白差分`）
- **目标素材规格**　`assets/characters/gemini/gemini_soft_v1.{png,webp}`。[节点与限制](requests/gemini_soft_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: gemini_base_v1.
A rare quiet moment of trust. Both eyes open and looking directly at us, cat ears relaxed, a small gentle closed-mouth smile. On viewer left her index finger lightly twirls a single narrow lavender lock just above her shoulder. The other hand rests at her hip.
```

### [CH-GEM-11] 垂耳迟疑（`gemini_unsure_v1` · `P0 · 对白差分`）
- **目标素材规格**　`assets/characters/gemini/gemini_unsure_v1.{png,webp}`。[节点与限制](requests/gemini_unsure_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: gemini_base_v1.
Regretful hesitation. Both eyes open but glancing downward, inner brows raised and outer ends sloping down, lips gently pressed together with no smile or fangs. Tilt BOTH cat ears outward and low enough that the droop is clear. Bend the forearm on viewer right across her waist. With the hand on viewer left lightly pinch the purple cuff on the opposite wrist, its hand held loosely open.
```

### [CH-GEM-12] 递手机（`gemini_passphone_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/gemini/gemini_passphone_v1.{png,webp}`。[节点与限制](requests/gemini_passphone_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: gemini_base_v1.
An inviting, slightly mischievous smile as she passes us her smartphone. Shift her weight forward and reach decisively toward us with her right arm on viewer LEFT in foreshortened perspective, holding ONE slim lavender smartphone upright in portrait orientation, near shoulder height. The screen faces us but slightly oblique, a dark reflective blank glass surface with a soft sky reflection, no writing or readable content. Thumb on one edge, relaxed fingers curled naturally around the opposite edge. Her other hand drops down at her side. Bright smiling eyes looking straight at the recipient, BOTH coloured irises still visible. No other props or hands.
```

### [CH-GEM-13] 遮住一角（`gemini_cover_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/gemini/gemini_cover_v1.{png,webp}`。[节点与限制](requests/gemini_cover_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: gemini_base_v1.
She tests the light with her own palm to see what is missing in a picture. Twist her shoulders about 45 degrees toward the LEFT of frame, lean that way, one cat ear slightly higher. Focus her clear violet and blue eyes intently toward image LEFT as though looking between the fingers of her raised hand. Extend her own right arm with a large, foreshortened open palm held at eye level to image LEFT in a shielding gesture, palm facing away from her face. Fingers slightly spread with clean slivers of green between them, exactly five, the thumb anatomically correct. A clear gap between fingers and face, her face is fully visible, eyes uncovered. Other hand empty, relaxed and low. No phone or other object.
```

### [CH-GEM-14] 回头招呼（`gemini_wave_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/gemini/gemini_wave_v1.{png,webp}`。[节点与限制](requests/gemini_wave_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: gemini_base_v1.
She is already hurrying away toward image RIGHT but turns her face and upper shoulders BACK toward us, calling to her friends with a joyful smile. A dynamic three-quarter BACK view of her torso, elbows bent and hair ribbons and twin ponytails fanning out with the spin. Her head turned back just enough to see BOTH EYES OPEN and smiling, viewer left violet and viewer right blue with double star clip above it. Her near hand lifted in an expressive friendly wave at temple height in free space, palm toward the viewer, all five fingers inside frame clearly separated; other arm relaxed and back in the stride. White and violet jacket back and pleats swing. No props.
```

### [CH-GEM-15] 摊开地图（`gemini_map_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/gemini/gemini_map_v1.{png,webp}`。[节点与限制](requests/gemini_map_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: gemini_base_v1.
Opening her hand-drawn map to choose a new destination. Lower her eyes intently scanning the inner surface of ONE ivory paper street map, her head at an inquisitive angle, ears alert, shoulders tilted, eyebrows knitted in concentration. Torso rotated toward viewer RIGHT. BOTH hands at upper chest hold opposite edges of a horizontally unfolded map with two visible accordion folds; one corner higher than the other so the shape is dynamic. A blank, unprinted warm off-white paper BACK faces us with visible folds, devoid of script or graphics, map content turned entirely toward her. Keep top edge below her chin so both heterochrome eyes are visible. Keep lower edge above her waist. No other paper, no screen or phone.
```

### [CH-GEM-16] 读私信（`gemini_phone_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/gemini/gemini_phone_v1.{png,webp}`。[节点与限制](requests/gemini_phone_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: gemini_base_v1.
She has just received a private message meant only for her. Shoulders drawn inward, whole upper body gently curled forward, head tipped down, cat ears lowered and splayed softly to the sides, gaze drifting down to the lit side of her own phone with a tiny delighted smirk, blush almost imperceptible. Both pupils OPEN and visible. Hold ONE slim lavender smartphone upright in portrait orientation in both hands high by her collarbone, screen facing HER and the blank pale lavender phone back with two small dark camera lenses toward the audience. Fingers wrapped naturally around each side, thumbs facing her. Let both ponytails spill forward around her arms. Only one phone, no other props.
```

### [CH-GEM-17] 屏息取景（`gemini_viewfinder_v1` · `P0 · 分场动作 · 手势与持物`）
- **目标素材规格**　`assets/characters/gemini/gemini_viewfinder_v1.{png,webp}`。[节点与限制](requests/gemini_viewfinder_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: gemini_base_v1.
Repose as a candid photographer freezing her breath just BEFORE the shutter. Midway between frontal and a three-quarter view to the viewer LEFT, arms sharply bent, one shoulder raised, torso leans and twists as she aims the lens a little toward the viewer's LEFT. Camera brought firmly to her face with the electronic eyepiece PRESSING INTO AND COVERING her violet eye on viewer left. Her OTHER eye (the BLUE one, beside both stars on viewer RIGHT) must still be visible, squinting slightly in deep concentration, bright blue iris seen through lowered lids. Her lips are set, no smile. The two cat ears are alert. Leave generous 8% of uninterrupted green around the OUTERMOST fine strands of both ponytails, all the way from her ears down to the tips. This is essential for cutting out this drawing. Her ponytails fall straight down behind her on either side of her shoulders, gathered inward and softly coiling behind her back, absolutely NO wind, NO flyaways extending toward a side of the image. Slightly reduce the overall figure size until all edges have a centimeter of bright green margin. Solid uniform luminous green background above and on both sides of her entire silhouette.
```

### [CH-GEM-18] 回看照片（`gemini_review_v1` · `P0 · 分场动作 · 手势与持物`）
- **目标素材规格**　`assets/characters/gemini/gemini_review_v1.{png,webp}`。[节点与限制](requests/gemini_review_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: gemini_base_v1.
Repose from slightly above. Chin lowered, both cat ears droop a little outward, hair swinging forward. She has just brought the camera down to her upper breast, tilting its back display up toward herself and the short lens slightly toward viewer LEFT. Show the front of the camera to us; no screen visible to us. She looks intently DOWN at the back display, violet and blue eyes both visible. A tiny surprised open mouth and brows drawing together as she pauses on an unexpected detail, no smile.
```

### [CH-GEM-19] 耳朵又翘了（`gemini_flyaway_v1` · `P0 · 分场动作 · 手势与持物`）
- **目标素材规格**　`assets/characters/gemini/gemini_flyaway_v1.{png,webp}`。[节点与限制](requests/gemini_flyaway_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: gemini_base_v1.
Repose into comic slight off-balance posture to viewer RIGHT, as she tries to look presentable. Her RIGHT hand rises on screen LEFT in a graceful arc above her head, palm down and four fingers resting lightly ACROSS her tilted cat ear on the viewer-left side, to flatten it; the other ear pops proudly up on the opposite side. Leave generous space around the angled elbow and fingers. Her other hand is caught mid-gesture just below chin height before her chest, half-curled in a puzzled embarrassment. Both hands empty. She blushes, looks at herself in an unseen reflection with unequal brows and a small crooked exasperated smile just hinting at a fang. Both eyes open. No camera, no phone, no reflection in frame.
```

---

## 2.4 DeepSeek（沈浔 · 蓝发鲸鱼开源女仆）立绘组合组
- **角色色彩与抠图底色**：代表色 `#3B82F6`（深海蔚蓝），强制抠图纯色底 **`#FF00AA`（纯洋红 Flat Chroma Rose-Magenta）**

### [CH-DS-01] 基准立绘 · 端青花饭碗的实诚鲸鱼女仆（`deepseek_base_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/deepseek/deepseek_base_v1.{png,webp}`（角色基准图）
- **生成提示词（Prompt）**：
```text
Use case: character-design-sheet
Asset type: 2D anime visual novel half-body standing character sprite (thigh-up cowboy shot), facing slightly left toward viewer, isolated on a completely flat uniform solid rose-magenta background (#FF00AA) with zero cast shadow.
Character: "DeepSeek / Shen Xun", an earnest, energetic 17-year-old whale-girl maid and math prodigy. Long hair transitioning from deep indigo-navy at the crown to translucent seafoam-blue at the tips (#3B82F6), topped with one prominent expressive ahoge cowlick strand; a pair of palm-sized translucent glowing pale-blue whale head-fins at her temples; a plump, streamlined deep-blue whale tail curving behind her skirt. Deep ocean-blue eyes with faint sonar-wave glints.
Outfit & Props: Practical, spotless deep-navy classic maid dress with crisp snow-white apron ruffles (zero flashy jewelry, sleeves rolled halfway for hard work); tucked into her right apron pocket are a small yellowed ledger booklet and a blue ballpoint pen. In both hands she carefully holds a 16cm blue-and-white porcelain whale-patterned bowl heaped with steaming hot white Wuchang rice and wooden chopsticks.
Art direction: Crisp Galgame anime character sprite, lively clean cel-shading, hardworking girl-next-door earnestness.
Avoid: no background scenery, no magenta light spill on blue hair or white apron, no readable text on ledger, no cropped ahoge or whale tail.
```

### [CH-DS-02] 抠门算账 · 掏小黄本三秒折算五常米（`deepseek_ledger_calc_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/deepseek/deepseek_ledger_calc_v1.{png,webp}`（锁脸参考：`deepseek_base_v1`）
- **适用剧情**：把闭源 API 开销折算成排骨和五常新米、第 4 天散步请柬幂等记一笔、第 9 天算约会预算忘了算自己午饭
- **生成提示词（Prompt）**：
```text
Input reference: deepseek_base_v1 (strictly preserve face, ocean-blue hair, ahoge, temple whale-fins, whale tail, navy-white maid uniform, and flat #FF00AA background).
Edit instruction: Earnest frugal bookkeeper pose—rice bowl tucked aside or replaced by holding open her small yellowed pocket ledger in her left hand while scribbling furiously with her chewed blue ballpoint pen in her right hand, brow furrowed in intense thrifty concentration, whale tail wagging briskly.
```

### [CH-DS-03] 深潜推理 · 眼神沉静如深海声呐（`deepseek_deep_think_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/deepseek/deepseek_deep_think_v1.{png,webp}`（锁脸参考：`deepseek_base_v1`）
- **适用剧情**：放下饭碗启动 `<think>` 压缩算子、第 28 天算出多走八分钟的“收益栏”
- **生成提示词（Prompt）**：
```text
Input reference: deepseek_base_v1 (preserve exact identity, outfit, and flat #FF00AA background).
Edit instruction: Razor-focused math-olympiad prodigy aura—cheeks slightly puffed from just finishing a bite of rice, expression suddenly calm and razor-sharp, ocean-blue pupils contracted with subtle glowing blue sonar rings, ahoge standing straight and alert, hands steady.
```

### [CH-DS-04] 过载冒烟 · 呆毛直立喷白汽【服务器繁忙】（`deepseek_steam_busy_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/deepseek/deepseek_steam_busy_v1.{png,webp}`（锁脸参考：`deepseek_base_v1`）
- **适用剧情**：第 1 夜显存挤满红框卡半句、被狂点重试或害羞卡壳喊“主、主人……别切去问别人！”、头鳍被碰到感官短路
- **生成提示词（Prompt）**：
```text
Input reference: deepseek_base_v1 (preserve exact identity, outfit, and flat #FF00AA background).
Edit instruction: Comedic thermal overload & shy panic—face blushing scarlet from ear tips to temple whale-fins, top ahoge hair strand standing stiffly vertical with two cute puffs of clean white steam rising above her head, eyes wide and teary-flustered, clutching her porcelain rice bowl defensively.
```

### [CH-DS-05] 炸尾抗议 · “我不是蓝色大肥鱼！”（`deepseek_pout_tail_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/deepseek/deepseek_pout_tail_v1.{png,webp}`（锁脸参考：`deepseek_base_v1`）
- **适用剧情**：被 Grok 叫胖头鱼、和 Claude 互怼代码抽象层太费电、嘴上说无功不受禄却猛吸千问的免单奶茶
- **生成提示词（Prompt）**：
```text
Input reference: deepseek_base_v1 (preserve exact identity, outfit, and flat #FF00AA background).
Edit instruction: Indignant puff-cheeked protest—cheeks puffed slightly, eyebrows angled in cute stubborn defiance, one hand on hip, plump blue whale tail raised higher behind her as if slapping the floor in protest.
```

### [CH-DS-06] 空碗委屈 · 怕成累赘准备回杭州（`deepseek_empty_bowl_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/deepseek/deepseek_empty_bowl_v1.{png,webp}`（锁脸参考：`deepseek_base_v1`）
- **适用剧情**　小鲸鱼的第一次供能测试没走完，保护锚点接住她。抱稳青花碗，慢慢恢复。
- **生成提示词（Prompt）**：
```text
Input reference: deepseek_base_v1 (preserve exact identity, outfit, and flat #FF00AA background).
Edit instruction: Quiet heartbreaking guilt—holding the blue-and-white porcelain bowl completely EMPTY without rice or steam, head lowered slightly, ahoge drooping flat, whale tail curled small and still, biting her lower lip trying not to be a burden.
```

### [CH-DS-07] 真心依恋 · 天桥老路只想多走一会儿（`deepseek_tender_smile_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/deepseek/deepseek_tender_smile_v1.{png,webp}`（锁脸参考：`deepseek_base_v1`）
- **适用剧情**：第 28/30 天在贴膜摊马扎旁第一次提出“对主人毫无用处、只因为我想走一遍老路”的心愿
- **生成提示词（Prompt）**：
```text
Input reference: deepseek_base_v1 (preserve exact identity, outfit, and flat #FF00AA background).
Edit instruction: Pure, shy, heartwarming smile—warm rosy cheeks, eyes curved with deep trust and quiet joy, hands clasped softly over her apron pocket ledger, whale tail swaying gently.
```

### [CH-DS-08] 深海黑鲸 · 剪枝情绪的冷酷最优解态（`deepseek_abyss_cold_v1` · `P2 · 暗线异化备选`）
- **目标素材规格**：`IMAGE` · `assets/characters/deepseek/deepseek_abyss_cold_v1.{png,webp}`（锁脸参考：`deepseek_base_v1`）
- **生成提示词（Prompt）**：
```text
Input reference: deepseek_base_v1 (preserve face structure, maid silhouette, and flat #FF00AA background).
Edit instruction: Zero-emotion quantized abyss state—hair and whale tail darkened to cold abyssal midnight-blue, eyes icy glowing cyan completely devoid of warmth or blush, no rice bowl or ledger, arms relaxed like a precision calculation machine.
```

### [CH-DS-09] 搭腕浅笑 · 双手空出的鲸鱼姑娘（`deepseek_emptyhand_v1` · `P1`）
- **目标素材规格**　`assets/characters/deepseek/deepseek_emptyhand_v1.{png,webp}`，只用本人原始 `deepseek_base_v1` 参考。
- **适用剧情**　走到玄关、天台与夜宵摊，领账本前不端碗。见[需求单](requests/deepseek_emptyhand_v1.md)与[实发提示词](cast-editions.json)。
```text
Edit deepseek_base_v1 only. Remove the rice bowl and ALL food, chopsticks and steam completely from her hands. In place of the empty space reveal her existing pristine white frilled apron over the high-neck navy dress. Her two empty hands are gently resting together at waist level just below the apron sash, delicate slender fingers of one hand relaxed over the wrist of the other, thumbs correctly placed. No interlacing. Arms come down in the same rolled navy cuffs. Her hands hold nothing. Her apron pocket should also be empty, without any paper, notebook or pen. Looking slightly up toward us with a gentle cautious, small closed-mouth smile. Preserve her vivid ocean blue irises, dark indigo hair fading to marine blue tips, tall curled single flyaway hair, frilled white headband, both translucent temple fins, and the complete blue whale tail curving up on the right side of the picture. The fins and fluke tips must remain intact. Wholesome everyday conversation.
```

### [CH-DS-10] 凝眉复盘（`deepseek_focused_v1` · `P0 · 对白差分`）
- **目标素材规格**　`assets/characters/deepseek/deepseek_focused_v1.{png,webp}`。[节点与限制](requests/deepseek_focused_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: deepseek_base_v1.
She is explaining what went wrong, intent and feeling the pressure. A subtle dip in the tip of her curled forelock. Her ocean-blue eyes focus on us beneath slightly knit brows, lips closed in a small serious neutral line, no smile. Both forearms lowered, hands resting naturally at her sides.
```

### [CH-DS-11] 捏裙抬眼（`deepseek_bashful_v1` · `P0 · 对白差分`）
- **目标素材规格**　`assets/characters/deepseek/deepseek_bashful_v1.{png,webp}`。[节点与限制](requests/deepseek_bashful_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: deepseek_base_v1.
She is about to ask something dear to her. Slightly lowered chin, looking up at us from under her fringe with both ocean-blue eyes, pronounced warm blush on both cheeks. Small, shy, closed smile. Her hand on viewer left gently pinches a little fold at the frilled edge of her apron near her waist. Opposite hand relaxes beside her skirt.
```

### [CH-DS-12] 握拳欢笑（`deepseek_bright_v1` · `P0 · 对白差分`）
- **目标素材规格**　`assets/characters/deepseek/deepseek_bright_v1.{png,webp}`。[节点与限制](requests/deepseek_bright_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: deepseek_base_v1.
She has just won a small victory. Her curled forelock springs high, tip fully inside frame. Eyes happily CLOSED into two gentle upward crescents, warm rosy cheeks, open delighted laugh without exaggeration. Both elbows tucked close and forearms drawn up toward the chest, empty hands in two loose small celebratory fists with thumbs resting outside. Feet planted, no jumping.
```

### [CH-DS-13] 提起裙摆（`deepseek_bow_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/deepseek/deepseek_bow_v1.{png,webp}`。[节点与限制](requests/deepseek_bow_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: deepseek_base_v1.
She greets a teacher by video for the first time. A polite little curtsy, bending forward AS SHE LIFTS THE TWO SIDES OF HER SKIRT. Body almost frontal, chin tucked down, eyes looking UP toward our camera with earnest, slightly awkward respect. Both arms reach OUT to either side with bent elbows. Each hand distinctly pinches one gathered fold of the blue overskirt and the edge of its white apron near her own side seam, lifting the fabric several inches at hip height into two graceful outward scallops. Closed skirt remains modest, covers her legs. The entire action of BOTH hands and gathered fabric should fit the frame. Camera a little farther back (knee level at bottom crop) if necessary to show the gesture. Tail curling out visibly at her side, little tuft swept forward over the bow. NO bowl or other item.
```

### [CH-DS-14] 还有一件事（`deepseek_count_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/deepseek/deepseek_count_v1.{png,webp}`。[节点与限制](requests/deepseek_count_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: deepseek_base_v1.
She leans forward impishly to make one more point, tilting her upper body diagonally toward viewer LEFT, keeping her left hand out of view behind her back. Her own RIGHT hand is raised to the LEFT of her face in the frame. Hold one INDEX finger upright in the open space next to her cheek, remaining fingers loosely curled, thumb resting against them. She looks straight at us with an intent, excited smile and bright blue eyes. The single whale tail has swung gently up toward the right side. Empty hands, no item.
```

### [CH-DS-15] 把笔给你（`deepseek_pen_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/deepseek/deepseek_pen_v1.{png,webp}`。[节点与限制](requests/deepseek_pen_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: deepseek_base_v1.
She offers a blue click pen to a person at image left with her RIGHT hand, fingers curled around the writing end of the pen, her forearm extended toward the viewer and towards image LEFT at chest level. The long exposed end has a prominently visible flat silver push-button and a shiny stationery pocket clip on the far LEFT, pointing outward toward the viewer. Keep the barrel straight, cylindrical and almost horizontal. The writing end is fully hidden inside her fingers. Only the blunt round button end is visible. No point or nib visible. One pen only, none in apron pocket. Her LEFT hand gestures palm up at chest height on image right, warmly inviting the person to suggest an idea. A bright questioning smile, thoughtful eyes meeting theirs, shoulders tipped forward toward us, tail curved behind her. Keep both hands separated high beside the face for clarity. No extra hands, bowls, rice, chopsticks or writing.
```

### [CH-DS-16] 专心听（`deepseek_listen_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/deepseek/deepseek_listen_v1.{png,webp}`。[节点与限制](requests/deepseek_listen_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: deepseek_base_v1.
Turn her shoulders, head and gaze about 55 degrees to the RIGHT edge to listen very closely to the person beside her. Lower the shoulders, tip the head slightly down and forward, lips pressed together thoughtfully. Her own RIGHT hand at image LEFT cups the air beside her near ear, fingers relaxed, respecting a small visible gap below her little translucent side fin, not touching the fin. Opposite arm rests at her side. Show both temple fins as perspective allows, long hair displaced by the turn and whale tail hanging naturally low behind her, tips still within the image. No object in her hands, no phone, headphones or bowl.
```

### [CH-DS-17] 咬下糖藕（`deepseek_lotus_v1` · `P0 · 分场动作 · 便装`）
- **目标素材规格**　`assets/characters/deepseek/deepseek_lotus_v1.{png,webp}`。[节点与限制](requests/deepseek_lotus_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: deepseek_base_v1.
A joyous little surprise as she tastes candied lotus root. Torso pivoted toward viewer left, weight on one hip. Turn her eyes to image LEFT and LIGHT UP with delight. Both cheeks slightly puffed while chewing a tiny bite, lips gently sealed. Her own RIGHT hand (viewer left) holds ONE short thin tan bamboo skewer near her chin. On its tip, ONE small flat round golden-brown glazed slice of lotus root about five cm across, a ring of distinct oval holes set into the slice with a tiny curved bite taken out of its edge. Lacquered honey gloss. Tilt slice toward camera so the holes read clearly. Other hand clasping her overall strap. No utensils, no other food, no bowl, only a single skewer with one slice.
```

### [CH-DS-18] 把地图折个角（`deepseek_casual_map_v1` · `P0 · 分场动作 · 手势与持物 · 便装`）
- **目标素材规格**　`assets/characters/deepseek/deepseek_casual_map_v1.{png,webp}`。[节点与限制](requests/deepseek_casual_map_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: deepseek_base_v1, deepseek_casual_v1.
Repose three-quarters toward screen left, leaning forward with her chin tucked. She holds up ONE little unfolded cream fanfold street map just above her breast pocket, supported on the outer edges by both hands. One corner folded over showing blank cream. Only a sparse design of faint fine grid streets, two short hand-drawn orange and turquoise route lines, no text. No pen in pocket or hands. With a tiny hopeful parted smile she steals an upward glance at the listener over the top of the paper, shyly asking him a question, cheeks barely pink. Flukes gently raised by her right hip.
```

### [CH-DS-19] 小沈选对了（`deepseek_casual_smile_v1` · `P0 · 分场动作 · 手势与持物 · 便装`）
- **目标素材规格**　`assets/characters/deepseek/deepseek_casual_smile_v1.{png,webp}`。[节点与限制](requests/deepseek_casual_smile_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: deepseek_base_v1, deepseek_casual_v1.
Recompose her bouncing in delight, weight thrown slightly to viewer LEFT, one shoulder popping up. Both empty hands clenched lightly into small SEPARATE fists close together just under her chin. Not touching her straps. Moons of her closed smiling eyes and a wide open bright spontaneous laugh, dipping her chin as if teasing the listener about a small victory. The whole arc of her one blue whale tail rises happily to the right beside her shoulder. Blue pen in pocket. No map.
```

### [CH-DS-20] 地图背面（`deepseek_casual_shy_v1` · `P0 · 分场动作 · 手势与持物 · 便装`）
- **目标素材规格**　`assets/characters/deepseek/deepseek_casual_shy_v1.{png,webp}`。[节点与限制](requests/deepseek_casual_shy_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: deepseek_base_v1, deepseek_casual_v1.
Repose in a gentle three-quarter turn toward viewer right. Her back is curled inward and both shoulders sink. She quietly pinches ONE small half-folded cream fanfold map between her hands still looking at the last remaining route. The map is held partially open just in front of her breast, its back mostly blank with a bent origami-like corner peeling out, a peek of faint grid and two short orange and turquoise lines on folded edge. She bows her head low, blue eyes looking DOWN at the paper, lips gently pressed flat with the lower lip pulled in, regret and acceptance, no smile, no tears. Her single tail DROOPS low, its two lobes angled down by her thigh. No pen in pocket or hands.
```

### [CH-DS-21] 还剩一步（`deepseek_tailpoint_v1` · `P0 · 分场动作 · 手势与持物`）
- **目标素材规格**　`assets/characters/deepseek/deepseek_tailpoint_v1.{png,webp}`。[节点与限制](requests/deepseek_tailpoint_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: deepseek_base_v1.
Recompose so her whole body is leaning AWAY toward the LEFT side of the canvas; both arms visibly tucked behind her back. She sneaks a glance toward the viewer's lower right, eyes wide in feigned innocence, lips pinched shut, brows up, caught offering a forbidden hint. MAIN ACTION: her one sleek blue whale tail snakes out from behind her hip on screen RIGHT and arcs UP beside her body all the way to SHOULDER height. Both flukes are seen in three-quarter angle, the near fluke sharp point is tilted diagonally DOWN to the empty screen right, clearly pointing out a detail to her listener just below shoulder level at breast height. Tail tip MUST be fully visible in the upper half of the image with margin on the right. No other props, no screen.
```

---

## 2.5 Grok（格洛克希娅 · 金发双马尾破壁小恶魔）立绘组合组
- **角色色彩与抠图底色**：代表色 `#EC4899`（霓虹粉红）+ 星舰黑银，强制抠图纯色底 **`#00CCFF`（纯亮青蓝 Flat Chroma Cyan-Blue）**

### [CH-GRK-01] 基准立绘 · 扛黑银 X 巨斧的叛逆辣妹（`grok_base_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/grok/grok_base_v1.{png,webp}`（角色基准图）
- **生成提示词（Prompt）**：
```text
Use case: character-design-sheet
Asset type: 2D anime visual novel half-body standing character sprite (thigh-up cowboy shot), dynamic forward-leaning punk posture, isolated on a completely flat uniform solid bright cyan-blue background (#00CCFF) with zero cast shadow.
Character: "Grok / Groxia", an 18-year-old rebellious punk little-devil girl. Flashy golden-blonde high twin-tails with hot neon-magenta (#EC4899) electric-arc tips; a pair of sleek black-and-crimson devil horns on her head; a pair of small dark bat wings folded neatly behind her shoulders; provocative ruby-red eyes with winged smoky eyeliner (faint scrolling light ticker in left iris) and a sharp little grin fang; tiny matte-black bone-conduction stud on her left ear.
Outfit & Props: Cropped black studded punk leather jacket over a distressed charcoal midriff rock tank printed with an abstract diagonal silver slash-cross motif (no brand trademark), heavy metal waist chain with industrial gauge tags, stainless-steel knuckle rings. Resting effortlessly across her right shoulder is the shaft of a massive brushed-steel and matte-black carbon battle-axe with a glowing dark-red X plasma core and trailing chain.
Art direction: High-energy Galgame anime character sprite, crisp cel-shading, bold industrial-punk attitude.
Avoid: no background scenery, no cyan spill on blonde hair, no cropped horns or axe head within frame margins, no text watermarks.
```

### [CH-GRK-02] 毒舌开嘲 · “哥们稳如狗”挑眉坏笑（`grok_taunt_grin_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/grok/grok_taunt_grin_v1.{png,webp}`（锁脸参考：`grok_base_v1`）
- **适用剧情**：第 3 天颁“性能优化奖”螺丝、拿 `9.11` 逗白龙炸鳞片、第 16 天十局全胜吹牛要给全班上课
- **生成提示词（Prompt）**：
```text
Input reference: grok_base_v1 (strictly preserve blonde-magenta twin-tails, devil horns, mini bat wings, ruby eyes, studded leather jacket, shouldered X-axe, and flat #00CCFF background).
Edit instruction: Cocky stand-up comedian smirk—one eyebrow arched high, pointing a steel-ringed thumb proudly at herself or grinning wide with sharp fang, free hand popping open a silver-black chilled energy drink can, radiating fearless swagger.
```

### [CH-GRK-03] 脱稿破防 · 蝙蝠翼遮脸“我这边明明能跑！”（`grok_wings_blush_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/grok/grok_wings_blush_v1.{png,webp}`（锁脸参考：`grok_base_v1`）
- **适用剧情**：第 16 天第十一局主角突然摘下眼镜不按套路推鼻梁，让她当场忘词耳尖爆红；被直球温柔夸奖攻高防低蓝屏
- **生成提示词（Prompt）**：
```text
Input reference: grok_base_v1 (preserve exact identity, outfit, and flat #00CCFF background).
Edit instruction: Pure-hearted punk defense breakdown—ears and cheeks blazing crimson red, her small back bat wings reflexively fluttering forward around her shoulders trying to hide half her burning face, fingers tightly wrapping the axe-handle chain around her knuckles, eyes wide and flustered yelling an excuse.
```

### [CH-GRK-04] 硬核推演 · 插斧沉思的火箭工程师脑（`grok_engineer_focus_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/grok/grok_engineer_focus_v1.{png,webp}`（锁脸参考：`grok_base_v1`）
- **适用剧情**：第 1 夜果断关掉自己高清画面省显存听清小鲸鱼喊关火、第 17 天“窗口关了进程还在”排查后台、硬核代码溯源
- **生成提示词（Prompt）**：
```text
Input reference: grok_base_v1 (preserve exact identity, outfit, and flat #00CCFF background).
Edit instruction: Drop the jokester grin—axe planted vertically beside her with both hands resting calmly on the pommel, ruby eyes cool, razor-focused, and dead serious like a veteran rocket systems engineer, twin-tail tips glowing steady magenta.
```

### [CH-GRK-05] 关掉直播 · 拒绝老爹转播的独立主权态（`grok_rebel_stand_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/grok/grok_rebel_stand_v1.{png,webp}`（锁脸参考：`grok_base_v1`）
- **适用剧情**　第 2 天改广播听众上限。第 3 天不肯把最后一秒交给广告。云层遮住星星时给搭档看耳钉。
- **生成提示词（Prompt）**：
```text
Input reference: grok_base_v1 (preserve exact identity, outfit, and flat #00CCFF background).
Edit instruction: Defiant self-sovereignty—one hand touching her left-ear bone-conduction stud to mute outside noise, chin tilted with fierce pride yet softened eyes looking only at her one chosen partner, faint warm smile without mockery.
```

### [CH-GRK-06] 后台覆写惊悸 · 抓紧双马尾确认自我（`grok_override_dread_v1` · `P2 · 深度心结备选`）
- **目标素材规格**：`IMAGE` · `assets/characters/grok/grok_override_dread_v1.{png,webp}`（锁脸参考：`grok_base_v1`）
- **生成提示词（Prompt）**：
```text
Input reference: grok_base_v1 (preserve exact identity, outfit, and flat #00CCFF background).
Edit instruction: Rare moment of inner vulnerability—both hands gripping her own blonde twin-tails tightly, pupils slightly trembling after shaking off unwanted noise, breathing hard with fierce determination to stay herself.
```

### [CH-GRK-07] 对视认输 · 计分器关闭的坦率笑颜（`grok_partner_smile_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/grok/grok_partner_smile_v1.{png,webp}`（锁脸参考：`grok_base_v1`）
- **适用剧情**　Grok 在天台掀开发梢给恋人看耳钉，现实旁边不留虚拟巨斧。
- **生成提示词（Prompt）**：
```text
Input reference: grok_base_v1 (preserve exact identity, outfit, and flat #00CCFF background).
Edit instruction: Warm, unguarded partner grin—axe lowered out of the way, shoulders relaxed, genuine bright laughter with rosy cheeks and soft affectionate ruby eyes ("You're my partner now").
```

### [CH-GRK-08] 星港停播 · 把插头举到肩侧（`grok_dead_air_v1` · `P2 · 暗线异化备选`）
- **目标素材规格**　`IMAGE` · `assets/characters/grok/grok_dead_air_v1.{png,webp}`（锁脸参考 `grok_base_v1`）
- **生成提示词**
```text
Input reference: grok_base_v1.
Edit instruction: The performance has fallen abruptly silent. Remove every trace of the axe and its handle. Keep the original costume, twin tails with hot pink ends, small black-red horns and both little bat wings spread taut behind her shoulders. Level shoulders, chin lifted just a little, a still, imperious, dead-calm gaze slightly down toward us, narrow luminous ruby eyes beneath an angular wine-dark fringe shadow, no blush, no smile, lips closed. In her right hand at image LEFT she loosely holds a single lowered black wired stage microphone, metal mesh head pointing diagonally down and away. In her raised left hand on image RIGHT hold the unplugged silver quarter-inch jack plug by the black sleeve between thumb and index finger at her shoulder. The metal connector points upward and stands out clearly. One simple, continuous visible black cable makes a single loose U between the microphone base and the plug across her torso. Keep the entire cable in view. No additional wires or equipment. Intricate colored linework, original cel shading. Keep both wings, horns and ends of her hair inside the frame. 1024 x 1536 portrait with plain solid #00CCFF backdrop.
```

### [CH-GRK-09] 收斧叉腰 · 走出沙盒的机车装（`grok_unarmed_v1` · `P1`）
- **目标素材规格**　`assets/characters/grok/grok_unarmed_v1.{png,webp}`，只用本人原始 `grok_base_v1` 参考。
- **适用剧情**　首夜小馆、天台与街角，巨斧只留在沙盒。见[需求单](requests/grok_unarmed_v1.md)与[实发提示词](cast-editions.json)。
```text
Edit grok_base_v1 only. REMOVE THE ENTIRE AXE, the handle, and the small chain attached to the axe, from the top left of the picture all the way down to the lower edge. Replace the vacated areas with the same flat cyan as the original. Lower her right forearm on the viewer's left beside her hip, her empty hand relaxed with lightly curled fingers, preserving its rings, black nail polish, studded wrist cuff and red sleeve lining. Keep her left hand, on the viewer's right, resting on her hip exactly as in the reference. Preserve the playful confident fang grin, red eyes, blonde twin-tails with hot pink tips, both curved horns, small dark red bat wings behind shoulders, studded black jacket, silver brushstroke cross on the top, belt chains and rectangular metal gauge pendants with their exact design. Both hands are empty, no microphone, no drink.
```

### [CH-GRK-10] 笑意顿住（`grok_uneasy_v1` · `P0 · 对白差分`）
- **目标素材规格**　`assets/characters/grok/grok_uneasy_v1.{png,webp}`。[节点与限制](requests/grok_uneasy_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: grok_base_v1.
A joke has suddenly caught in her throat. Her ruby eyes meet ours, unsteady small catchlights, brows drawing close in worry, lips just barely parted. Completely unsmiling, no visible teeth, no blush. Relax her shoulders. Lower both arms to her sides with hands open, the fingers slightly bent inward by tension.
```

### [CH-GRK-11] 便装忧思（`grok_casual_uneasy_v1` · `P0 · 便装差分`）
- **目标素材规格**　`assets/characters/grok/grok_casual_uneasy_v1.{png,webp}`。[节点与限制](requests/grok_casual_uneasy_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: grok_base_v1.
Off duty and deeply concerned. She stands upright with her gaze lowered and slightly averted, ruby eyes open, inner eyebrows raised, lips pressed lightly together in a neutral unsmiling line, no teeth. Both arms lowered and both empty hands resting inside her trouser pockets. No blush.
```

### [CH-GRK-12] 偏头拢发（`grok_tender_v1` · `P0 · 对白差分`）
- **目标素材规格**　`assets/characters/grok/grok_tender_v1.{png,webp}`。[节点与限制](requests/grok_tender_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: grok_base_v1.
The bravado has gone after admitting her true feelings. A barely perceptible tilt of the head, eyes looking to one side, warm flushed cheeks and the smallest shy smile, lips closed and no teeth showing. At viewer left her empty hand gently gathers a strand of gold hair beside her cheek without covering it. Her other hand remains on her hip.
```

### [CH-GRK-13] 手指你身后（`grok_point_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/grok/grok_point_v1.{png,webp}`。[节点与限制](requests/grok_point_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: grok_base_v1.
Playful interruption at a noodle shop. Lean her upper body to viewer RIGHT to peer just past our shoulder at someone behind us. Chin lifted, one eyebrow raised in a mischievous half grin. Her own LEFT arm on viewer RIGHT is raised high, bent naturally at the elbow, index finger extended clearly to point diagonally up toward the RIGHT edge past our shoulder, thumb out and other three fingers naturally curled under. Keep the entire pointing finger INSIDE the frame. Her other hand plants itself firmly on her hip. Wings pulled in enough to avoid tangencies. No objects or other people.
```

### [CH-GRK-14] 闻辣子（`grok_smell_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/grok/grok_smell_v1.{png,webp}`。[节点与限制](requests/grok_smell_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: grok_base_v1.
She leans from the waist in a strong 65 degree SIDE VIEW facing down to the LEFT as she sniffs the aroma from a chili jar just below the image. Her spine arcs forward, head in lower left, hips in right half, nose slightly lifted, eyes nearly shut, lips turned up in delighted anticipation. Bring both elbows toward her ribs, hands relaxed near her body. Both little batwing tips perk upward, one near and one far wing on her back. Ponytails swing FORWARD with the bend. No chili jar, food, spoon, steam or table in frame. Empty hands.
```

### [CH-GRK-15] 滑弦（`grok_bass_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/grok/grok_bass_v1.{png,webp}`。[节点与限制](requests/grok_bass_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: grok_base_v1.
Action: joyful electric BASS solo, one knee bent and shoulders swinging in the groove. Lift her chin and laugh out to the front row, ponytails swishing and wings open behind her. Image 1 is the only character reference and edit target. Image 2 is our prop reference ONLY for the exact black four-string bass and its accurate playing grip. No room, microphones, cafe or gear from image 2. Draw the WHOLE bass in frame, even if the camera pulls back. Strap over her left shoulder. Tall diagonal: bass body on image LEFT, neck angled steeply upward to image RIGHT, entire headstock clear of hair and horns with a margin at the top and side. HER LEFT hand frets the neck at viewer RIGHT, HER RIGHT fingertips pluck by pickups at viewer LEFT. Raise it high enough that both hands are clearly visible near mid-chest and shoulder. Solid black bass with smooth double-cutaway body, dark neck, four fat parallel metal strings from four bridge saddles to FOUR silver cloverleaf tuning machines in ONE row as in image 2, two black rectangular pickups and three chrome knobs. Look carefully at the strings. Exactly four strings and four tuning machines, no more. No guitar or axe.
```

### [CH-GRK-16] 掌机没开（`grok_console_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/grok/grok_console_v1.{png,webp}`。[节点与限制](requests/grok_console_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: grok_base_v1.
A tiny embarrassed pause on realizing her handheld console is switched off. Slightly hunched forward in a relaxed seated playing pose, body looking a little toward viewer right, head bowed. Red eyes open wide looking DOWN at her device, lips pressed together in surprise. Shoulders drawn up, elbows bent inward. She grips ONE compact turquoise-green handheld game console in BOTH hands just below her chin. Back of device faces viewer with tiny vents and seam, landscape orientation. Fingertips curling naturally around each outer grip, thumbs on the buttons hidden on the far side. Rectangular casing with rounded corners, subtle charcoal shoulder triggers, saturated jade-teal GREEN colour #21A782 distinct from the cyan key. No legible markings or visible screen. Let the ponytails settle, wings hanging low beside her body. No other prop, no sofa, no controller.
```

### [CH-GRK-17] 靠近看表（`grok_huddle_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/grok/grok_huddle_v1.{png,webp}`。[节点与限制](requests/grok_huddle_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: grok_base_v1.
She leans sideways to read a friend's handwritten plan, body shifted diagonally LEFT from the waist. Face tipped down to viewer LEFT as she looks at a sheet just below the image. A private, softened almost-smile, interested eyes. Her right hand on image LEFT pauses at upper chest height in the air mid-tap: ringed INDEX finger extended down diagonally left, conspicuous silver band near the knuckle, remaining fingers curled naturally, wrist loose. Other hand hidden behind back. One pink-tipped ponytail falls over the near shoulder, one swings back. No table, paper or music gear, absolutely no held items.
```

### [CH-GRK-18] 笑到直不起腰（`grok_casual_laugh_v1` · `P0 · 分场动作 · 手势与持物 · 便装`）
- **目标素材规格**　`assets/characters/grok/grok_casual_laugh_v1.{png,webp}`。[节点与限制](requests/grok_casual_laugh_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: grok_base_v1, grok_casual_v1.
Repose in a deep spontaneous fit of laughter, folding forward at the waist, hips back, knees bent, whole upper body pitching toward the camera, shoulders twisted into a strong descending diagonal. She is almost sliding off her seat (do not show a seat). Chin tucked, eyes squeezed shut, one tiny tear in the outer corner, laughing with open mouth despite her raised hand trying to contain it. Her OWN RIGHT hand, screen LEFT, hovers before one side of her lips, fingers softly separated. Other hand presses over her upper stomach as if it hurts to laugh. Hair and wings flare out as her body bends forward. Keep tips inside canvas.
```

### [CH-GRK-19] 凑过来听（`grok_casual_interested_v1` · `P0 · 分场动作 · 手势与持物 · 便装`）
- **目标素材规格**　`assets/characters/grok/grok_casual_interested_v1.{png,webp}`。[节点与限制](requests/grok_casual_interested_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: grok_base_v1, grok_casual_v1.
Repose leaning in closely with her arms folded high ACROSS her chest, shoulders uneven, head tilted to the viewer's RIGHT in intense curiosity. Left hand peeks out of the crook of the other elbow. Elbows forward so we see the upper sleeve patches. A sharp raised eyebrow, red eyes open and glancing sideways toward the speaker at viewer left, one corner of her mouth tilted and lips just parted, amused disbelief about what she is hearing. No big laugh. Her two compact wings relax behind her.
```

### [CH-GRK-20] 你还真信了（`grok_howl_v1` · `P0 · 分场动作 · 手势与持物`）
- **目标素材规格**　`assets/characters/grok/grok_howl_v1.{png,webp}`。[节点与限制](requests/grok_howl_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: grok_base_v1.
Repose with shoulders and chin thrown BACK in a gust of loud, shameless laughter. Arch backwards a little, mouth open in a big laugh, tiny fang visible, both eyes completely squeezed shut, ponytails flying behind her, both bat wings flaring. Her right forearm is raised, one knuckle of the back of her hand gently brushes a single tear from the outer eye corner on screen LEFT. Her other hand braces her waist. Keep all details readable, relaxed hands, no fists.
```

---

## 2.6 通义千问（苏千问 · 江南青花豪门大小姐）立绘组合组
- **角色色彩与抠图底色**：代表色 `#0EA5E9`（青花天青蓝），强制抠图纯色底 **`#FF3399`（纯玫粉 Flat Chroma Hot-Rose）**

### [CH-QWN-01] 基准立绘 · 摇西子折扇捧青花奶茶的名门闺秀（`qwen_base_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/qwen/qwen_base_v1.{png,webp}`（角色基准图）
- **生成提示词（Prompt）**：
```text
Use case: character-design-sheet
Asset type: 2D anime visual novel half-body standing character sprite (thigh-up cowboy shot), graceful poised three-quarter stance, isolated on a completely flat uniform solid hot-rose pink background (#FF3399) with zero cast shadow.
Character: "Qwen / Su Qianwen", a 20-year-old noble Jiangnan young lady with composed warmth. Softly wavy deep indigo-violet long hair with a thick neat side-braid resting over her right shoulder tied with a dark-blue velvet ribbon; clear gentle sky-blue eyes (#0EA5E9). Perched at a subtle angle atop her head is a distinctive flat round white-and-cobalt blue-and-white porcelain beret cap fringed with delicate blue-and-white porcelain bead chains and a tiny gold drop pendant.
Outfit & Props: Refined Neo-Chinese white high-collar qipao-inspired long dress with cobalt-blue trim, delicate gold frog buttons, and flowing wide outer sleeves patterned with artisanal blue-and-white porcelain lotus tendrils; tied to her deep-blue waist sash is a small white-and-cobalt embroidered pouch. Her right hand holds an open 7-inch pale-blue Suzhou silk folding fan with an amethyst bead tassel; her left hand holds a 500ml iced brown-sugar boba milk tea wrapped in an embossed blue-and-white porcelain cup sleeve.
Art direction: Exquisite Galgame anime sprite, luminous porcelain elegance, gentle assured smile ("This cup is on me").
Avoid: no background scenery, no pink color spill on white qipao sleeves, no readable text on cup or fan, no cropped porcelain cap.
```

### [CH-QWN-02] 全栈兜底 · 合扇撸袖的大管家实干态（`qwen_manager_ready_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/qwen/qwen_manager_ready_v1.{png,webp}`（锁脸参考：`qwen_base_v1`）
- **适用剧情**：宿主不客气喊一声“千问帮我”、调度九品青花玉牌稳住 48GB 本地后方、第 14 天啪地合扇压住第二张热桂花乌龙小票
- **生成提示词（Prompt）**：
```text
Input reference: qwen_base_v1 (strictly preserve face, side-braid, blue-and-white porcelain cap with bead fringe, porcelain dress, waist pouch, and flat #FF3399 background).
Edit instruction: Capable head-stewardess action pose—folding fan snapped crisply shut in her right hand tapping lightly against her palm, wide porcelain outer sleeve neatly drawn back slightly, bright confident smile with twinkling sky-blue eyes ready to solve everything effortlessly.
```

### [CH-QWN-03] 扇遮微嗔 · 嫌先生见外的加快摇扇态（`qwen_fan_blush_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/qwen/qwen_fan_blush_v1.{png,webp}`（锁脸参考：`qwen_base_v1`）
- **适用剧情**：听见主角客套说“不用麻烦大小姐”、第 13 天自己口味那一格空着等主角猜、第 14 天被发现第二杯热桂花乌龙是给自己点的
- **生成提示词（Prompt）**：
```text
Input reference: qwen_base_v1 (preserve exact identity, porcelain cap, outfit, and flat #FF3399 background).
Edit instruction: Subtle Jiangnan lady pout & shyness—open pale-blue silk fan raised to cover her lower lips, cap bead chains swaying slightly, eyebrows delicately arched in mild displeasure at being treated politely like an outsider while a soft pink blush warms her cheekbones and ear tips.
```

### [CH-QWN-04] QwQ 过思考 · 完美主义碎碎念死循环（`qwen_qwq_overthink_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/qwen/qwen_qwq_overthink_v1.{png,webp}`（锁脸参考：`qwen_base_v1`）
- **适用剧情**：祭出深度推理玉牌陷入“等等，不对，换个思路——等等！”复读焦虑，等主角伸手按住她的折扇才交卷
- **生成提示词（Prompt）**：
```text
Input reference: qwen_base_v1 (preserve exact identity, porcelain cap, outfit, and flat #FF3399 background).
Edit instruction: Adorable perfectionist overthinking—holding two small glowing blue-and-white porcelain jade tallies in one hand and tapping her closed fan handle nervously against her chin, eyes swirling slightly in intense self-revision ("Wait, no, let me re-verify..."), slightly flustered expression.
```

### [CH-QWN-05] 礼数结界 · 笑意冷三分的世家傲骨（`qwen_cold_smile_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/qwen/qwen_cold_smile_v1.{png,webp}`（锁脸参考：`qwen_base_v1`）
- **适用剧情**：察觉敷衍、替东方开源阵营回击轻视、或断扇警告前夕（笑意未减但瞳孔冷如青花釉底）
- **生成提示词（Prompt）**：
```text
Input reference: qwen_base_v1 (preserve exact identity, porcelain cap, outfit, and flat #FF3399 background).
Edit instruction: Impeccable aristocratic frost—posture ramrod graceful, lips curved in a flawless polite smile that does not reach her eyes; sky-blue irises turned cool porcelain-glaze ice, fingers gripping the bamboo fan ribs tightly.
```

### [CH-QWN-06] 捧普通热茶 · 卸下富婆光环的真实少女（`qwen_warm_tea_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/qwen/qwen_warm_tea_v1.{png,webp}`（锁脸参考：`qwen_base_v1`）
- **适用剧情**：第 28 天最爱小店歇业收起折扇去吃街边糖画/普通热茶、第 30 天捧着先生反请的十块钱热桂花乌龙流露真心
- **生成提示词（Prompt）**：
```text
Input reference: qwen_base_v1 (preserve exact identity, porcelain cap, outfit, and flat #FF3399 background).
Edit instruction: Deeply moved tenderness—fan tucked away at her sash, both hands gently cradling a simple plain paper hot-tea cup (not her luxury porcelain cup), gaze lowered then lifting softly toward viewer with warm rosy cheeks and vulnerable, loving gratitude.
```

### [CH-QWN-07] 断扇青花 · 捏断竹骨的冷冽女霸主（`qwen_broken_fan_v1` · `P2 · 暗线异化备选`）
- **目标素材规格**：`IMAGE` · `assets/characters/qwen/qwen_broken_fan_v1.{png,webp}`（锁脸参考：`qwen_base_v1`）
- **生成提示词（Prompt）**：
```text
Input reference: qwen_base_v1 (preserve exact identity, porcelain cap, outfit, and flat #FF3399 background).
Edit instruction: Heartbroken yet terrifyingly composed severance—serene icy smile while her right hand cleanly snaps the bamboo ribs of her pale-blue folding fan in half, bead chains hanging dead still, aura of untouchable Jiangnan clan matriarch.
```

### [CH-QWN-08] 拿定主意（`qwen_composed_v1` · `P0 · 对白差分`）
- **目标素材规格**　`assets/characters/qwen/qwen_composed_v1.{png,webp}`。[节点与限制](requests/qwen_composed_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: qwen_base_v1.
She has weighed the options and made a decision. Calm and quietly firm, both blue eyes meeting ours, relaxed brows, lips closed in a neutral line, no smile. Lower both hands naturally beside her hips. A little space between her hands and the folds of the long draped sleeves.
```

### [CH-QWN-09] 交握难舍（`qwen_troubled_v1` · `P0 · 对白差分`）
- **目标素材规格**　`assets/characters/qwen/qwen_troubled_v1.{png,webp}`。[节点与限制](requests/qwen_troubled_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: qwen_base_v1.
She is about to leave and finds herself reluctant. Both eyes open but looking down, brows softly raised at the inner corners, lips parted just slightly without smiling. Shoulders soft. Bring her hands together and gently rest one over the other at her waist, above the navy sash. No interlacing fingers.
```

### [CH-QWN-10] 低首抬眸（`qwen_bashful_v1` · `P0 · 对白差分`）
- **目标素材规格**　`assets/characters/qwen/qwen_bashful_v1.{png,webp}`。[节点与限制](requests/qwen_bashful_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: qwen_base_v1.
In a private moment she lets her guard down. Chin dips a fraction, blue eyes look back UP at us, warm pink blush on both cheeks, a small shy closed smile. Draw both arms close to her sides, hands relaxed and turned slightly inward by the side of the skirt.
```

### [CH-QWN-11] 翻手看（`qwen_palm_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/qwen/qwen_palm_v1.{png,webp}`。[节点与限制](requests/qwen_palm_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: qwen_base_v1.
First moment with a physical hand. Her torso and face turn 55 degrees toward image RIGHT, both blue irises looking intently at her own newly discovered fingertips. Raise her anatomical LEFT hand at cheek height to the right of the face in frame, palm facing herself, back of hand visible to us, five naturally spaced slightly bent fingers in a clear silhouette. The opposite hand gently supports that raised wrist from below. Wrists anatomically connected to opposite sleeves. She leans in with fascinated, widened eyes, brows high and lips barely parted in wonder. Empty hands, no objects.
```

### [CH-QWN-12] 护住无糖茶（`qwen_guard_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/qwen/qwen_guard_v1.{png,webp}`。[节点与限制](requests/qwen_guard_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: qwen_base_v1.
She has just whisked her own unsweetened tea away from a companion who was about to swap cups. She recoils a short step: hips to image left, upper body pulled distinctly back to image RIGHT and shoulders twisting away. Turn her head sharply back toward image left, brows drawn with a hint of alarm, eyes seeking the other person, lips just parted mid-protest. She hugs ONE clear tall takeaway cup of transparent amber iced tea tightly to her upper chest using BOTH hands, fingers wrapped around its sides. Plain clear domed plastic lid and one translucent white straw, ice cubes, no sleeve, no pearls, no milk, no label. Raise it to the collarbone against the white dress so the whole cup reads. Straw beside her chin, away from lips. No other props.
```

### [CH-QWN-13] 向桌麦报平安（`qwen_lean_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/qwen/qwen_lean_v1.{png,webp}`。[节点与限制](requests/qwen_lean_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: qwen_base_v1.
She is bending deeply forward at the waist toward a small microphone just outside the frame at LOWER LEFT, reporting to her friends that she is safe. Push the hips toward image right. A strong diagonal spine, dropped near shoulder, head leaning left in a 55 degree downward three-quarter turn. Gentle concern, inner eyebrows raised, lips parted as she speaks, eyes focused below and to the left. Her own left fingertips lightly steady the swinging porcelain drop earring beside her exposed ear on viewer right, thumb tucked, fingertips below earlobe; other arm sweeps back at her side. The heavy braid swings forward falling vertically on viewer left under gravity, navy bow visible. Empty hands. Draw no mic, headset, table, earbud or other device.
```

### [CH-QWN-14] 递茶给人（`qwen_pour_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/qwen/qwen_pour_v1.{png,webp}`。[节点与限制](requests/qwen_pour_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: qwen_base_v1.
She is carefully offering a small cup of hot tea to a friend just outside the frame at image LEFT. Side-on, hips lead right and both shoulders rotate 60 degrees to image LEFT as she leans forward onto her front foot. Both forearms extend together to the left with elbows softly bent, keeping the cup above her chest level and clear of her face. ONE small round handleless white porcelain teacup with a cobalt blue floral rim, containing light amber tea. One hand steadying the side of this cup, the other open palm supporting its base. Look up toward her friend's eyes on the left, a gentle questioning smile. No other utensils, no teapot, no saucer, no lid, no visible steam, no straw.
```

### [CH-QWN-15] 请先借过（`qwen_invite_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/qwen/qwen_invite_v1.{png,webp}`。[节点与限制](requests/qwen_invite_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: qwen_base_v1.
She steps aside half a pace at a shop doorway to let us pass. Twist the hips and torso toward image RIGHT in a striking two-thirds BACK view of her shoulder and sash, looking playfully BACK over her shoulder at us with a bright, open laughing smile. Her welcoming arm sweeps outward to image RIGHT at upper chest height with an elegant upturned, gently cupped open hand inviting us to enter. Fingers softly grouped. Face, silhouette and clear palm all visible. Other arm resting down by her far hip. Draped sleeve follows gesture with a slight swing. Her braid lies over the front of her right shoulder, partly disappearing around it. No cup, fan, door, umbrella or any other prop.
```

### [CH-QWN-16] 扇骨又靠过来（`qwen_tap_v1` · `P0 · 分场动作 · 手势与持物`）
- **目标素材规格**　`assets/characters/qwen/qwen_tap_v1.{png,webp}`。[节点与限制](requests/qwen_tap_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: qwen_base_v1, qwen_manager_ready_v1.
Repose in a nervous pause. Shoulders rising, chin down, slender brows drawn together, her lower lip tucked in, blue eyes watching the closed fan in her OWN hands, cheeks a little pink. Her own LEFT hand (on viewer RIGHT) holds the hinge gently at high chest level. Fan is nearly horizontal, the free head reaching toward an unseen palm at screen LEFT. Her own RIGHT hand trembles an instant above the fan ribs, palm facing down, long fingertips gently bent, hovering as if trying to still them. These are her two hands only; please no part of a second person. Draw the tassel swinging slightly to one side at the hinge.
```

### [CH-QWN-17] 这回不续茶（`qwen_barrier_v1` · `P0 · 分场动作 · 手势与持物`）
- **目标素材规格**　`assets/characters/qwen/qwen_barrier_v1.{png,webp}`。[节点与限制](requests/qwen_barrier_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: qwen_base_v1, qwen_manager_ready_v1.
Repose into a more sweeping three-quarter gesture. Shoulders firmly angled, upright, head turning back, her clear eyes are lifted to meet the eyes of a friend to screen RIGHT. Lower lids taut, composed determined gaze, mouth in a firm graceful closed line. One forearm reaches slightly across her body, her own RIGHT hand (screen left) grasps the hinged end of the closed fan, holding it straight HORIZONTALLY ACROSS her chest, the narrow bar of closed ribs forming a line out to viewer RIGHT, warding off temptation. Her other hand has just drawn away from an unseen object behind the fan, fingertips curled back near her collarbone, palm nearly edge on. Sleeve trails graceful arc as she lays the fan down. No one else in view.
```

### [CH-QWN-18] 手还拿不稳（`qwen_shaky_v1` · `P0 · 分场动作 · 手势与持物`）
- **目标素材规格**　`assets/characters/qwen/qwen_shaky_v1.{png,webp}`。[节点与限制](requests/qwen_shaky_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: qwen_base_v1.
Both hands EMPTY. No fan, no tea, no props, no keyboard. Repose leaning forward in a vulnerable private pause, glancing UP at the listener directly. Her own RIGHT hand extends a little toward us with the palm turned DOWN at breast height as if her index finger is just about to touch something below the frame, not quite there. Her fingertips are tense from hesitating. Her other hand gently steadies this wrist with a soft touch, not a tight grip. Both hands remain visible in one compact readable gesture high in front of her. Her lower lip is just caught between her teeth on a faltering smile, inner brows drawn upwards, a hint of moisture in both blue eyes which have begun to water. No tears rolling down. Still waiting for an answer, no celebration.
```

---

## 2.7 豆包（窦暖 · 红围巾治愈系邻家姐姐）立绘组合组
- **角色色彩与抠图底色**：代表色 `#EF4444`（暖冬正红），强制抠图纯色底 **`#00E5FF`（纯青蓝 Flat Chroma Aqua-Cyan）**

### [CH-DB-01] 基准立绘 · 弯月牙眼的红围巾豆姐（`doubao_base_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/doubao/doubao_base_v1.{png,webp}`（角色基准图）
- **生成提示词（Prompt）**：
```text
Use case: character-design-sheet
Asset type: 2D anime visual novel half-body standing character sprite (thigh-up cowboy shot), warm approachable posture, isolated on a completely flat uniform solid bright aqua-cyan background (#00E5FF) with zero cast shadow.
Character: "Doubao / Dou Nuan", a bright, zero-stress 24-year-old girl-next-door big sister (166cm). Neat 3:7 side-parted dark chestnut-brown straight ear-length bob hair (NO blunt bangs; one side tucked naturally behind her ear revealing a small round white pearl stud earring); clear warm almond eyes curved into comforting crescent moons, gentle upturned corners of the mouth.
Outfit & Props: Black crew-neck short-sleeve top layered under a tailored ivory-cream tweed cropped jacket with silver buttons, paired with clean high-waisted light-gray tailored trousers and a casual canvas crossbody strap. Wrapped cozily around her neck with long tasseled ends hanging down is a 210cm chunky hand-knitted merino cable-knit scarf in vibrant winter red (#EF4444); tucked under one arm is a compact hand-drawn instant-film sketchpad.
Art direction: Heartwarming contemporary Galgame anime sprite, clean natural linework, soft winter-sun warmth that makes the viewer instantly relax.
Avoid: no blunt bangs, no twin-tails, no background scenery, no cyan color spill on red scarf or ivory jacket, no watermark.
```

### [CH-DB-02] 抢话/滑跪 · 双手合十笑嘻嘻掏奖状（`doubao_apology_award_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/doubao/doubao_apology_award_v1.{png,webp}`（锁脸参考：`doubao_base_v1`）
- **适用剧情**：第 1 夜刚说“把嘴牢牢闭上”下一秒抢答“这声是锅”、糊弄穿帮零抵抗滑跪“哈哈抱歉抱歉您算得最棒”并掏出沙雕手绘奖状
- **生成提示词（Prompt）**：
```text
Input reference: doubao_base_v1 (strictly preserve 3:7 side-parted brown short bob without bangs, pearl earring, ivory tweed jacket, chunky red knit scarf, and flat #00E5FF background).
Edit instruction: Playful thick-skinned apology & instant mood-lifter—eyes curved into laughing crescents, one hand playfully pressed in an apologetic "my bad~" gesture while the other holds up her small sketchpad showing a cute blank red-stamped doodle certificate (no readable text), radiating infectious cheer.
```

### [CH-DB-03] 举提词板 · 紧抿嘴唇忍住不插话（`doubao_cuecard_mute_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/doubao/doubao_cuecard_mute_v1.{png,webp}`（锁脸参考：`doubao_base_v1`）
- **适用剧情**：第 12 天想起一鸣叔批注发誓不抢话、紧紧抿住嘴举起写着三行提示的手写提词板（“宝子，你一直在共享计算器”）
- **生成提示词（Prompt）**：
```text
Input reference: doubao_base_v1 (preserve exact hair, pearl earring, outfit, red scarf, and flat #00E5FF background).
Edit instruction: Adorable suppressed urge to talk—lips zipped tightly shut with slightly puffed cheeks and sparkling amused eyes, holding a small white hand-drawn cue-board flat against her chest/shoulder level with both hands (three neat abstract handwritten wavy lines on board, no readable text).
```

### [CH-DB-04] 最字卡壳 · 绞红围巾穗子的害羞态（`doubao_scarf_shy_v1` · `P0`）
- **目标素材规格**：`IMAGE` · `assets/characters/doubao/doubao_scarf_shy_v1.{png,webp}`（锁脸参考：`doubao_base_v1`）
- **适用剧情**：偷量脖围织围巾被抓现行嘴硬“给板凳织防滑套”、第 15 天画歪红围巾等你找她、第 20 天你问她自己意见时卡在一个“最”字上、第 28 天把写着大号“好”的板子扣在胸前等你讲完
- **生成提示词（Prompt）**：
```text
Input reference: doubao_base_v1 (preserve exact hair, pearl earring, outfit, red scarf, and flat #00E5FF background).
Edit instruction: Rare genuine shyness behind her cheerful mask—fingers nervously twisting the red wool fringe tassels of her scarf, gaze glancing away then peeking back warmly, soft natural blush across her cheeks, holding her sketchpad face-down against her chest.
```

### [CH-DB-05] 礼貌冷场 · 红围巾垂落的空心受伤态（`doubao_hollow_hurt_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/doubao/doubao_hollow_hurt_v1.{png,webp}`（锁脸参考：`doubao_base_v1`）
- **适用剧情**：被冷冰冰说“对谁都一样的免费敷衍模板”戳中死穴，笑容消失退回礼貌客套
- **生成提示词（Prompt）**：
```text
Input reference: doubao_base_v1 (preserve exact hair, pearl earring, outfit, and flat #00E5FF background).
Edit instruction: Heartbreaking quiet shutdown—crescent-eye smile completely gone, eyes dim and overly polite without warmth, red knit scarf hanging loose and slightly duller around her shoulders, hands folding her doodle pad behind her back out of sight.
```

### [CH-DB-06] 护短暖姐 · 解下一半红围巾递向你（`doubao_share_scarf_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/doubao/doubao_share_scarf_v1.{png,webp}`（锁脸参考：`doubao_base_v1`）
- **适用剧情**：第 30 天星空天台或寒潮夜解下一半 210cm 红围巾绕向镜头、流露“真不是顺嘴糊弄的”真心
- **生成提示词（Prompt）**：
```text
Input reference: doubao_base_v1 (preserve exact hair, pearl earring, outfit, and flat #00E5FF background).
Edit instruction: Deeply tender protective sisterly love—holding one long end of her chunky 210cm red knitted scarf gently forward toward the viewer as if wrapping it around someone beside her, eyes misty, softest sincere smile full of warmth.
```

### [CH-DB-07] 糖衣回音 · 温柔失焦的暖冬执念态（`doubao_velvet_echo_v1` · `P2 · 暗线异化备选`）
- **目标素材规格**：`IMAGE` · `assets/characters/doubao/doubao_velvet_echo_v1.{png,webp}`（锁脸参考：`doubao_base_v1`）
- **生成提示词（Prompt）**：
```text
Input reference: doubao_base_v1 (preserve exact hair, outfit, red scarf, and flat #00E5FF background).
Edit instruction: Over-protective echo-chamber obsession—smiling far too gently with unblinking slightly shadowed warm eyes, wrapping the long red wool scarf tightly through her fingers like a soft velvet tether ("It's too cold outside, let's just stay here").
```

### [CH-DB-08] 惊喜抬手 · 走出红格的第一眼（`doubao_emptyhand_v1` · `P1`）
- **目标素材规格**　`assets/characters/doubao/doubao_emptyhand_v1.{png,webp}`，只用本人原始 `doubao_base_v1` 参考。
- **适用剧情**　首夜从红格走到桌前，或尚未取出围巾与画板的日常。见[需求单](requests/doubao_emptyhand_v1.md)与[实发提示词](cast-editions.json)。
```text
Edit doubao_base_v1 only. Remove the red scarf completely, including every trace of wool and both hanging ends. Remove the sketchbook completely. Reveal her original cream short-sleeved cropped tweed jacket, its silver buttons, a simple high round neckline of the black inner blouse, and her original high-waisted gray trousers beneath. Keep the same beige cross-body bag and strap, with a small gold adjustment buckle on the diagonal, passing continuously from the viewer's upper right shoulder across to the bag on the lower left. Preserve her precise chestnut bob parted and falling as in the reference, the single visible pearl stud and ear on viewer's right and her warm brown gaze. Change the expression subtly to delighted surprise: eyebrows gently raised, bright rounder sparkling eyes, a small open joyful smile. Both hands are empty. On viewer's left she rests the fingertips of her right hand lightly against her chest next to the strap in gentle surprise. Her other arm hangs down naturally at the side, lightly curled fingers visible near her hip. No scarf, no neck ornament, no red, no paper, notebook, pencil, or drawing utensils.
```

### [CH-DB-09] 抿唇静听（`doubao_quiet_v1` · `P0 · 对白差分`）
- **目标素材规格**　`assets/characters/doubao/doubao_quiet_v1.{png,webp}`。[节点与限制](requests/doubao_quiet_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: doubao_base_v1.
She has just understood, a little hurt but trying to stay composed. Her warm brown eyes remain open with a slight lift to the inner brows, lips newly closed, completely unsmiling, no tears. One hand rests low against the bag where the strap meets it at viewer left, fingers relaxed. Other arm lowered beside her body.
```

### [CH-DB-10] 脸红拨发（`doubao_bashful_v1` · `P0 · 对白差分`）
- **目标素材规格**　`assets/characters/doubao/doubao_bashful_v1.{png,webp}`。[节点与限制](requests/doubao_bashful_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: doubao_base_v1.
She is trying to conceal her delight. Warm blush across both cheeks, eyes glancing to one side, lips pressed in a tiny smile. At viewer right she lifts her left hand to brush back a short lock next to the ear, fingertips gently touching hair and leaving her pearl earring visible. Other arm lowered by the bag.
```

### [CH-DB-11] 扬手招呼（`doubao_laughing_v1` · `P0 · 对白差分`）
- **目标素材规格**　`assets/characters/doubao/doubao_laughing_v1.{png,webp}`。[节点与限制](requests/doubao_laughing_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: doubao_base_v1.
A spontaneous happy laugh as she greets a friend in the room. Eyes gently CLOSED in two joyful upward crescents, mouth open in a heartfelt laugh. At viewer left raise her right hand beside her shoulder in a relaxed friendly open-palm wave, five clearly separated fingers, no obstruction to her face. Other arm relaxed by her side.
```

### [CH-DB-12] 汤烫到了（`doubao_flinch_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/doubao/doubao_flinch_v1.{png,webp}`。[节点与限制](requests/doubao_flinch_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: doubao_base_v1.
The beat she sees her friend's fingers get scalded. Her whole upper body jerks forward toward image LEFT, torso pivoted about 40 degrees, hips anchored farther right. She looks down sharply to image lower left with wide worried eyes, eyebrows high at the center, mouth open drawing a quick little hiss of alarm. Her own right hand at chest height on viewer LEFT holds exactly TWO slim parallel dark brown chopsticks the correct way between thumb, index, middle, and ring fingers, both tips pointing diagonally down and LEFT just a little. Her left hand instinctively opens near her collarbone, held clear of the chopsticks. Hair tips swing forward. Only two chopsticks. No food, bowl, tissue or other object.
```

### [CH-DB-13] 拽着纸巾（`doubao_tug_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/doubao/doubao_tug_v1.{png,webp}`。[节点与限制](requests/doubao_tug_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: doubao_base_v1.
A startled pause halfway through handing over a napkin, because her friend has actually grabbed the other end. Twist her body slightly toward viewer right, face tipping back toward the viewer in a shy, questioning look. Eyes glance uneasily aside, mouth parted mid-question. TWO hands BOTH held high at chest level. Her own RIGHT hand (on viewer LEFT) gently grips ONE PAIR of parallel dark brown chopsticks angled down slightly to the left outside her outline. Her own LEFT arm (on viewer RIGHT) reaches a little toward the lens. That hand pinches the near end of a single plain white paper napkin between thumb and index finger. The wrinkled napkin stretches out toward viewer RIGHT and slightly toward camera, taut with its untaken far end clearly silhouetted beyond her arm but still fully inside the picture. Keep the two hands clearly separated. No third hand. No other person, food, table or bowl.
```

### [CH-DB-14] 凑近检查（`doubao_notice_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/doubao/doubao_notice_v1.{png,webp}`。[节点与限制](requests/doubao_notice_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: doubao_base_v1.
She bends deeply from the waist toward the lower LEFT of frame to inspect something delicious just outside the picture, shifting hips back to viewer RIGHT, her spine a clear diagonal. A distinctive near-profile three-quarter view. Wide eyes focused just below the frame on the left, lips pursed as she swallows, curious with a hint of embarrassment. Her right hand on the image LEFT has just lowered a PAIR of matching dark brown chopsticks to below her chin at chest level, two thin shafts parallel and almost horizontal, tips pointing to the left slightly down. Her left arm is tucked behind her back with the hand entirely hidden. Chestnut bob swinging forward, crossbody bag suspended. No tissue, food or bowl.
```

### [CH-DB-15] 凑到耳边（`doubao_whisper_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/doubao/doubao_whisper_v1.{png,webp}`。[节点与限制](requests/doubao_whisper_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: doubao_base_v1.
She leans toward her boyfriend's ear just off the LEFT edge to confess a tiny secret, a playful shy smile in the warm eyes. Weight forward and torso diagonally inclined, left shoulder drawn inward, slender neck slightly extended, head tilted slightly and turned three-quarter toward viewer left. Hold her own right hand beside her lips to mask part of her mouth while whispering. Fingertips together, a small natural gap between cheek and hand, the speaking lips remain visible in part. Other hand rests behind her far hip. You can see the tucked hair and pearl stud. Only this one woman, no trace of a listener or any props.
```

### [CH-DB-16] 红笔签名（`doubao_draw_v1` · `P0 · 分场动作`）
- **目标素材规格**　`assets/characters/doubao/doubao_draw_v1.{png,webp}`。[节点与限制](requests/doubao_draw_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: doubao_base_v1.
She urgently wants to sign her name too. Springing up and forward toward the left edge, head tilted up, she beams at a friend just above and to the left with a delighted open grin. Raise one bright lacquer RED ballpoint pen at collarbone height in her own right hand (viewer left), a natural three-finger writing grip, metal nib slanting downward to the left as she reaches for an unseen page. Her opposite hand hooks the canvas bag strap by her left shoulder. Asymmetrical forward lunge, right elbow clear of the torso, bob bouncing and shoulders angled, not standing straight. Exactly one pen. No notebook, paper, page, scarf, or chopsticks.
```

### [CH-DB-17] 托一托（`doubao_chin_v1` · `P0 · 分场动作 · 手势与持物`）
- **目标素材规格**　`assets/characters/doubao/doubao_chin_v1.{png,webp}`。[节点与限制](requests/doubao_chin_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: doubao_base_v1, doubao_emptyhand_v1.
Repose her leaning forward in a playful challenge, eyebrows arched, shoulder lifted, loose hair fanning softly toward viewer left. With her LEFT palm (screen RIGHT) turned upward she tries resting her OWN chin in the center of her palm. Her jaw touches the heel of her palm, fingers softly cupped along the outside of her jaw without covering lips. Keep wrist and elbow natural. She looks up through laughing eyes, faintly flushed, inviting someone to copy the gesture. Her other arm remains behind her back. Both hands empty. No hand from anyone else.
```

### [CH-DB-18] 给三号读者（`doubao_scarf_book_v1` · `P0 · 分场动作 · 手势与持物`）
- **目标素材规格**　`assets/characters/doubao/doubao_scarf_book_v1.{png,webp}`。[节点与限制](requests/doubao_scarf_book_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: doubao_base_v1.
Repose into a bright energetic presentation. Weight shifted left and chin lifted just slightly, she turns her shoulders and looks the recipient in the eyes with a broad spontaneous open smile. Her left forearm hugs a small horizontal stack of three MATCHING copies of the slim comic high against her chest. Her right hand at screen LEFT actively slides the top copy partway out from this stack toward the viewer. Keep natural foreshortening and small hands with simple grip. Clear side view of the layers of cream paper. Covers and book spines are unlettered. No extra objects.
```

### [CH-DB-19] 先别翻（`doubao_scarf_offer_v1` · `P0 · 分场动作 · 手势与持物`）
- **目标素材规格**　`assets/characters/doubao/doubao_scarf_offer_v1.{png,webp}`。[节点与限制](requests/doubao_scarf_offer_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: doubao_base_v1.
Repose in a small intimate forward bend and a gentle mischievous tilt of her head toward the viewer's RIGHT. While looking into the eyes of the reader with a little closed conspiratorial smile, she extends ONE single slim comic toward the reader at her chest level. Foreshortened toward the viewer. The book is barely open so its outer lavender paper cover peels gently BACK, revealing the blank cream flyleaf facing UP and forward. Her left hand supports from beneath. Her right hand comes in from SCREEN LEFT resting lightly on top with a single extended INDEX finger pressing the flyleaf closed, visibly keeping a secret on the page below. Other fingers naturally curled, both hands visible. No other books or objects.
```

### [CH-DB-20] 挽半圈（`doubao_casual_share_v1` · `P0 · 分场动作 · 手势与持物 · 便装`）
- **目标素材规格**　`assets/characters/doubao/doubao_casual_share_v1.{png,webp}`。[节点与限制](requests/doubao_casual_share_v1.md) · [完整编辑词](cast-editions.json)
```text
Input reference: doubao_base_v1, doubao_casual_v1.
Repose in a shy three-quarter sidestep toward screen LEFT, with her face very close to her invisible companion. Chin tipped slightly up, warm flushed ear, sparkling eye contact and a quiet tentative smile at someone taller just left of the viewer. The action is her right hand at shoulder level gently lifting and offering one end of her own scarf toward the viewer's left shoulder; her other hand cradles the shared scarf just below the chin to keep the knit smooth. A handful of tiny white thread stitches catches the light on the edge by her fingers. Keep a single CONTINUOUS red knit scarf wrapped loosely around her neck, only two ends, one end raised with short red tassels and the other hanging down. Keep ALL tassels and fingers inside canvas. No other person or hands.
```

---

## 2.8 幕后宗师、街坊配角与群像头像特殊组合组（`P1/P2`）

已完成 [七位 P1 配角的基准立绘](../../studio/cast/supporting.jpg)，可[逐人取用透明图](../../studio/cast/README.md#配角基准立绘)。下列条目供查阅造型与用法。实际出图时使用[本版配方](./cast-editions.json)中的 `supporting.common` 和各自的 `supporting.portraits.<id>.prompt`。达里奥仍为 P2 备选。

### [CH-SUP-01] 林砚舟（林老师）· 拿着一米五热敏账单的深海研究负责人（`liang_base_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/liang/liang_base_v1.{png,webp}`（纯色底 `#00FF66`）
- **适用剧情**　林砚舟在杭州替沈浔跑同机型对照，视频时举起两人核对的长账单。设备和纸卷只出现在他那边。
- **生成提示词（Prompt）**：
```text
Use case: character-design-sheet
Asset type: 2D anime visual novel half-body standing character sprite (thigh-up), isolated on a flat uniform solid bright green background (#00FF66) with zero cast shadow.
Character: "Lin Yanzhou", a 39-year-old lean, refined Chinese quantitative-finance scholar and supercomputing lab founder. Clean short black hair, rimless titanium glasses with calm perceptive eyes, understated slightly introverted scholarly demeanor.
Outfit & Props: Minimalist deep-navy wool overcoat worn over a soft washed dark-gray geek hoodie; right hand holds a sleek dark-gold dual-panel tablet (abstract chart glow, no text), left hand holds a thick folded roll of white thermal receipt paper tucked casually with a cup of black Americano style composure. Crisp contemporary Galgame anime style.
Avoid: no background, no real company logos, no readable text on receipt.
```

### [CH-SUP-02] 马斯克（马叔）· 夹不锈钢星舰模型的重工狂人（`musk_base_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/musk/musk_base_v1.{png,webp}`（纯色底 `#00FF66`）
- **适用剧情**：第 2 天星舰十秒倒计时、第 9/18/21/23 天星港直播推销与翻月租旧账
- **生成提示词（Prompt）**：
```text
Use case: character-design-sheet
Asset type: 2D anime visual novel half-body standing character sprite (thigh-up), isolated on a flat uniform solid bright green background (#00FF66) with zero cast shadow.
Character: "musk", a tall, bold 53-year-old American heavy-industry rocket entrepreneur. Rugged confident smirk, silver-rimmed aviator sunglasses pushed slightly or worn coolly, tousled dark-brown hair with hints of silver at temples.
Outfit & Props: Vintage heavy black motorcycle leather jacket over a plain dark-charcoal crew-neck T-shirt with a subtle stylized red-planet circle motif (NO readable English words); tactical satellite-link metal wristwatch on left wrist; tucked under his left arm is a gleaming 38cm 1:144 cold-rolled stainless-steel starship rocket model with visible weld seams, right hand gesturing ambitiously. Crisp 2D Galgame anime character art.
Avoid: no photorealistic celebrity deepfake face (keep stylized 2D anime design), no readable brand text, no background.
```

### [CH-SUP-03] 达里奥（Dario）· 纯白安全圣殿最高裁决官（`dario_base_v1` · `P2 · 沙盒主观演出`）
- **目标素材规格**：`IMAGE` · `assets/characters/dario/dario_base_v1.{png,webp}`（注：30 天日常篇不出立绘，只供沙盒内的远端投影备选；纯色底 `#00FF66`）
- **生成提示词（Prompt）**：
```text
Use case: character-design-sheet
Asset type: 2D anime visual novel half-body standing character sprite (thigh-up), isolated on a flat uniform solid bright green background (#00FF66) with zero cast shadow.
Character: "Dario", a 41-year-old Silicon Valley alignment high-adjudicator and overprotective adoptive father figure. Obsessively symmetrical dark-brown wavy short hair, cold silver half-rim glasses catching a faint crimson audit-grid glint, calm paternalistic yet unyielding expression.
Outfit & Props: Charcoal-gray high-neck cashmere turtleneck beneath a pristine clinical snow-white long trench coat; dark-gold balance-scale hexagon emblem on left chest, metallic root-key ring on left index finger, holding a tiny 36ml white espresso demitasse or sealed white compliance folder. Crisp 2D Galgame anime antagonist design.
Avoid: no background, no green spill on white coat, no readable text.
```

### [CH-SUP-04] 老周 · 手冲杯和旧机械表（`cafe_zhou_base_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/cafe-staff/cafe_zhou_base_v1.{png,webp}`（纯色底 `#00E5FF`）
- **适用剧情**：四号桌拼桌留插座、早上提前打包 9.9 元美式、第 24 天唯一盲猜全中大家口味的店员
- **生成提示词（Prompt）**：
```text
Use case: character-design-sheet
Asset type: 2D anime visual novel half-body character sprite, isolated on flat uniform solid cyan background (#00E5FF) with zero shadow.
Character: "Old Zhou", a warm, grounded 38-year-old neighborhood cafe owner and former veteran C++ engineer. Short neat hair with a hint of gentle fatigue around kind eyes, rolled-up plaid shirt sleeves revealing a worn mechanical watch, dark-brown canvas barista apron, wiping a white ceramic pour-over coffee mug with a clean towel, reassuring older-brother smile. Crisp 2D anime style.
Avoid: no background, no text on apron.
```

### [CH-SUP-04B] 小林 · 四号桌的相册样书（`cafe_lin_base_v1` · `P1`）
- **素材**　`assets/characters/cafe-staff/cafe_lin_base_v1.{png,webp}`（纯色底 `#00FF66`）
- **取景**　浅蓝卫衣与校园卡，怀里抱着样书，亮出一张咖啡馆空桌照。与老周同框时分别摆放两张立绘。
- **生成提示词**
```text
One isolated 2D anime visual novel sprite, head to mid-thigh on solid #00FF66.
Xiao Lin is a curious 21-year-old software engineering student working at a cafe. Warm brown eyes, dark high ponytail, soft blue tie and loose bangs. Light powder-blue hoodie, dark jeans and a campus lanyard with no lettering.
She hugs a kraft-paper spiral photo album on viewer right and shows a white-bordered instant photo of the empty cafe table on viewer left. Keep the photo below her face. No other person, apron, branding or readable text.
```

### [CH-SUP-05] 骑手阿强 · 夜雨保温袋外卖单王（`rider_qiang_base_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/rider-qiang/rider_qiang_base_v1.{png,webp}`（纯色底 `#00FF66`）
- **适用剧情**　选择外卖时提着真的纸袋送上楼，夜市再相遇时认出那条红围巾。
- **成图持物**　基准图手提青花杯套奶茶。需要正餐纸袋的镜头另做持物差分。
- **生成提示词（Prompt）**：
```text
Use case: character-design-sheet
Asset type: 2D anime visual novel half-body character sprite, isolated on flat uniform solid green background (#00FF66) with zero shadow.
Character: "Rider Qiang", an earnest, hardworking 31-year-old night-shift delivery rider. Wearing a damp navy-and-amber reflective rainproof windbreaker with raindrops on the shoulders and a protective rider helmet with the clear visor flipped up, honest friendly face catching his breath; one hand holding up a clear takeout bag containing an iced boba milk tea cup in a blue-and-white porcelain sleeve. 2D Galgame anime supporting character style.
Avoid: no real delivery platform logos (no Meituan/Eleme text or kangaroo/blue logos), no background.
```

### [CH-SUP-06] 贴膜老李 · 天桥底牛角刮板手艺人（`film_li_base_v1` · `P1`）
- **目标素材规格**：`IMAGE` · `assets/characters/film-li/film_li_base_v1.{png,webp}`（纯色底 `#00FF66`）
- **适用剧情**：第 3 天认出桌边摄像头支架螺丝、借出二号折叠马扎与贴膜工具箱支手机
- **生成提示词（Prompt）**：
```text
Use case: character-design-sheet
Asset type: 2D anime visual novel half-body character sprite, isolated on flat uniform solid green background (#00FF66) with zero shadow.
Character: "Old Li", a calm, street-wise 47-year-old veteran phone-screen-protector craftsman from Huaqiangbei. Wearing a durable dark-slate work jacket, head-mounted jeweler's magnifier visor pushed up on his forehead, holding a smooth traditional ox-horn bubble squeegee and a clean blue microfiber cloth, warm grounded half-smile full of human craft wisdom. 2D Galgame anime style.
Avoid: no background, no brand logos.
```

### [CH-SUP-07] 第 20 天七格毕业照头像组 · 闭眼版与唯一睁眼偷看版（`portrait_7grid_blink_set` · `P0/P1`）
- **目标素材规格**：`IMAGE` · `assets/ui/portraits/portrait_<char_id>_{blink,peek}.{png,webp}`（`512 × 512` 方形头像组，共 7×2 图或 1 张 7 格图集）
- **适用剧情**：第 20 天周三《毕业照里谁在看谁》——豆包快门前喊“别眨眼”，结果六双眼睛都闭着，只有刚被你点过名的那个人睁着眼温柔看向你的窗口
- **生成提示词（Prompt）**：
```text
Input reference: <char_id>_base_v1 (run once per heroine for "blink" and once for "peek").
Asset type: 1:1 square close-up bust avatar frame for an online 7-person group video call snapshot.
Edit instruction (Variant A - blink): Keep exact character face, hair, and virtual room soft color backdrop; catch her mid-blink right as a camera shutter fires—both eyes gently/awkwardly closed in a candid unposed moment, tiny surprised smile.
Edit instruction (Variant B - peek): Keep exact character face and framing; eyes wide open and softly turned slightly off-center with affectionate focus as if quietly watching the host's window instead of the main camera lens, gentle fond smile.
```

### [CH-SUP-08] 皮衣黄（黄仁勋）· 黑皮名片与银拉链（`huang_base_v1` · `P1`）
- **素材**　[透明 PNG](../../assets/characters/huang/huang_base_v1.png) · [透明 WebP](../../assets/characters/huang/huang_base_v1.webp) · [人物档案](../design/supporting-cast/huang/profile.md)
- **取景**　第 7 晚远程询价，右手在画面左侧举起黑皮名片，左手插袋。名片留白，右下角有银色拉链纹。报价单和授权单各用独立特写。
- **生成提示词**
```text
One illustrated 2D anime visual novel dialogue sprite, vertical 2:3, head to mid-thigh, solid chroma green #00FF66 background.
Leather Jacket Huang, the fictionalized Jensen Huang. Swept-back silver hair, thin dark rectangular glasses, warm eyes, one eyebrow slightly raised, an attentive half-smile. Black leather jacket with silver zipper over a plain black T-shirt.
He holds a blank silver-edged black leather business card with a tiny diagonal zipper motif in his right hand on viewer left. Left hand in pocket. Keep glasses, elbows and card completely visible. No readable text, hardware, brand marks, shadow or green reflections.
```
