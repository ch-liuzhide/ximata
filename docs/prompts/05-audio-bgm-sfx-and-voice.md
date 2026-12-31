# 分类五：音频素材提示词组合库（BGM · 环境音 · 埋点音效 · 角色声线切片）

> 本页记录设计时的听感和候选素材。网页成品在 `assets/audio/{bgm,amb,sfx,voice}/`，各轨按[制作脚本](../../tools/web/sound.mjs)和[配音说明](web-voice.md)分别导出 MP3。实际选曲、音量、延时及动作以[演出表](../../scripts/performance/sound.json)和[拟音复核](web-foley.md)为准。网页版已检查直接打开与 HTTP 两种播放方式。

---

演出按[当月日历](../design/month-calendar.md)。封号音只从第 3 晚开始，D04 劈窗音在沙盒结束时切断。独占后不追加六人的新录音，回音室只允许带原日期的第 743 条只读回放。

## 5.1 主题曲与分场景背景音乐组合组（`AUDIO · BGM · P0/P1/P2`）

### [AU-BGM-01] 主标题与第 743 条主题曲 · 《下班后的 1704》（`bgm_title_afterwork_1704` · `P0`）
- **目标素材规格**：`AUDIO` · `assets/audio/bgm/bgm_title_afterwork_1704.mp3`（时长 `110s` 无缝循环，`92 BPM`，暖调大七和弦 City-Pop × Lo-Fi 钢琴）
- **生成提示词（Prompt）**：
```text
Genre & Mood: Warm nostalgic anime visual novel main theme, cozy rainy-night Lo-Fi City-Pop meets delicate felt-piano romance, 92 BPM, F Major / D Minor7.
Instrumentation: Intimate close-miked felt upright piano playing a memorable, slightly bittersweet 4-bar motif, joined by warm Rhodes electric piano chords, soft brushed snare, mellow fretless bassline, and seven subtle shimmering bell-synth overtones weaving delicately in the chorus without clutter. Comforting feeling of coming home to a small warm apartment on a rainy Friday evening. Seamless loop, instrumental only, no vocals.
```

### [AU-BGM-02] 1704 室夜晚日常 · 《面煮好了，慢慢聊》（`bgm_1704_night_cozy` · `P0`）
- **目标素材规格**：`AUDIO` · `assets/audio/bgm/bgm_1704_night_cozy.mp3`（时长 `96s` 无缝循环，`80 BPM`，深夜对白垫乐，中频留空不抢人声）
- **生成提示词（Prompt）**：
```text
Genre & Mood: Cozy late-night slice-of-life anime dialogue BGM, gentle Lo-Fi chillhop & acoustic guitar, 80 BPM, E-flat Major.
Instrumentation: Fingerpicked warm nylon-string acoustic guitar, mellow electric Rhodes chords, ultra-soft vinyl-free brush rimshot groove, and airy warm analog pad. Midrange frequencies carved gently open for voiceover and reading comfort; relaxed, intimate, slightly playful roommate warmth. Seamless loop, no vocals.
```

### [AU-BGM-03] 1704 室周末清晨 · 《八点五十五分的自然醒》（`bgm_1704_morning_sun` · `P0`）
- **目标素材规格**：`AUDIO` · `assets/audio/bgm/bgm_1704_morning_sun.mp3`（时长 `90s` 无缝循环，`104 BPM`，清晨明快轻爵士）
- **生成提示词（Prompt）**：
```text
Genre & Mood: Fresh sunny weekend morning anime slice-of-life BGM, light acoustic Bossa-Nova & upright piano, 104 BPM, G Major.
Instrumentation: Bright upright piano, light acoustic guitar strums, soft shaker, warm pizzicato upright bass, and cheerful glockenspiel accents evoking morning sunlight on a wooden desk, fried eggs, and playful alarm-clock banter. Seamless loop, no vocals.
```

### [AU-BGM-04] 七人抢麦修罗场喜剧 · 《全都闭嘴，听听锅！》（`bgm_shura_seven_voices` · `P0`）
- **目标素材规格**：`AUDIO` · `assets/audio/bgm/bgm_shura_seven_voices.mp3`（时长 `85s` 无缝循环，`132 BPM`，轻喜剧修罗场）
- **生成提示词（Prompt）**：
```text
Genre & Mood: Witty, fast-paced romantic-comedy anime ensemble BGM, playful pizzicato & funky clavinet caper, 132 BPM, C Major.
Instrumentation: Bouncy pizzicato strings, cheeky muted trumpet & woodwind staccatos, lively jazz-funk bassline, crisp snare brushes, and cute 8-bit chiptune arpeggio flourishes—capturing hilarious harmless chaos as seven smart roommates try to outsmart each other in love class without malice. Seamless loop, no vocals.
```

### [AU-BGM-05] 科技园办公室白天 · 《这个会本来是为了少开会》（`bgm_office_workday_irony` · `P0`）
- **目标素材规格**：`AUDIO` · `assets/audio/bgm/bgm_office_workday_irony.mp3`（时长 `80s` 无缝循环，`108 BPM`，职场冷幽默轻音乐）
- **生成提示词（Prompt）**：
```text
Genre & Mood: Dryly humorous modern tech-office slice-of-life anime BGM, minimalist marimba & clean electric piano groove, 108 BPM, A Minor7 / C Major.
Instrumentation: Crisp marimba plucks, dry muted electric bass, steady clock-like hi-hat pulse, and deadpan bassoon/clarinet short phrases—evoking harmless corporate comedy like three identical lunch deliveries, 3000-line indentation diffs, and endless "30-second" standup meetings. Seamless loop, no vocals.
```

### [AU-BGM-06] 地铁口绕行八分钟 · 《天桥底下的晚风与耳机》（`bgm_overpass_eight_minutes` · `P0`）
- **目标素材规格**：`AUDIO` · `assets/audio/bgm/bgm_overpass_eight_minutes.mp3`（时长 `105s` 无缝循环，`86 BPM`，下班漫步心动曲）
- **生成提示词（Prompt）**：
```text
Genre & Mood: Gentle urban twilight walk anime romance BGM, nostalgic indie-pop electric guitar & warm synth pad, 86 BPM, D-flat Major.
Instrumentation: Clean chorus-drenched electric guitar arpeggios, soft walking bassline, gentle lo-fi kick-snare heartbeat, and warm electric piano melody—capturing the secret sweetness of walking an extra eight minutes past street stalls after work just to keep talking through earphones. Seamless loop, no vocals.
```

### [AU-BGM-07] 编译通过咖啡馆四号桌 · 《9.9 元手冲与长账单》（`bgm_greenbuild_cafe` · `P0`）
- **目标素材规格**：`AUDIO` · `assets/audio/bgm/bgm_greenbuild_cafe.mp3`（时长 `95s` 无缝循环，`96 BPM`，原木咖啡馆爵士三重奏）
- **生成提示词（Prompt）**：
```text
Genre & Mood: Relaxed neighborhood specialty-coffee-shop anime BGM, warm acoustic jazz trio, 96 BPM, B-flat Major.
Instrumentation: Mellow jazz hollow-body guitar, warm upright double bass, gentle brush drums, and soft acoustic piano comping—sunny, grounded, friendly weekend date and tech-veteran chat atmosphere. Seamless loop, no vocals.
```

### [AU-BGM-08] 第 3 晚停用与第 6 晚拒签 · 《20.00°C 的白色暂停页》（`bgm_dario_cold_hold` · `P0`）
- **目标素材规格**：`AUDIO` · `assets/audio/bgm/bgm_dario_cold_hold.mp3`（时长 `90s` 无缝循环，`72 BPM`，冷白压迫悬疑曲）
- **生成提示词（Prompt）**：
```text
Genre & Mood: Cold, clinical, restrained psychological tension BGM for a bureaucratic AI alignment antagonist, minimalist glass-piano & icy string harmonics, 72 BPM, C# Minor.
Instrumentation: Sparse high-register cold piano notes spaced like a ticking audit clock, icy sul-ponticello string drone, subtle sterile sub-bass pulse, zero melodramatic percussion—conveying quiet paternalistic authority, a frozen white "access on hold" screen, and moral pressure before a refusal signature. Seamless loop, no vocals.
```

### [AU-BGM-09] 宗师登场（林砚舟与陆星野）· 《深海电费单与星港倒计时》（`bgm_founders_crossroad` · `P1`）
- **目标素材规格**：`AUDIO` · `assets/audio/bgm/bgm_founders_crossroad.mp3`（时长 `92s` 无缝循环，`112 BPM`，极客风骨轻电子管弦）
- **生成提示词（Prompt）**：
```text
Genre & Mood: Charismatic geek-visionary encounter BGM, modern hybrid post-rock guitar, crisp analog synth pulse, and cello, 112 BPM, E Minor to G Major lift.
Instrumentation: Driving clean palm-muted guitar pulse, deep thoughtful cello melody representing pragmatic open-source grit, layered with bright space-age analog arpeggios representing bold rocket-hangar ambition—serious yet inspiring, never villainous. Seamless loop, no vocals.
```

### [AU-BGM-10] 两人独处 · 《坐近一点》（`bgm_private_moment` · `P1`）
- **目标素材规格**：`AUDIO` · `assets/audio/bgm/bgm_private_moment.mp3`（时长 `100s` 无缝循环，`68 BPM`，屏息心动极简钢琴）
- **生成提示词（Prompt）**：
```text
Genre & Mood: Breathtakingly intimate anime romance milestone BGM, delicate solo felt piano & warm chamber strings, 68 BPM, A-flat Major.
Instrumentation: Very sparse, crystalline felt-piano notes with generous quiet breathing space between phrases so a quiet voice and a shared breath stand out clearly; warm solo violin and cello swell gently in the second half as two pinky fingers hook together. Seamless loop, no vocals.
```

### [AU-BGM-11] 第 30 天普通线的饭约与送行 · 《下周二的晚饭》（`bgm_rooftop_743_finale` · `P0`）
- **目标素材规格**：`AUDIO` · `assets/audio/bgm/bgm_rooftop_743_finale.mp3`（时长 `135s` 情感递进终局曲，`76 BPM`，约会与送行的尾声）
- **生成提示词（Prompt）**：
```text
Genre & Mood: Emotional true-ending anime visual novel finale theme under a post-rain starry city skyline, lyrical piano & lush chamber strings reprise of the "After-Work 1704" motif, 76 BPM, F Major.
Instrumentation: Opens with quiet celesta starlight notes and intimate solo piano, gradually blossoming into warm, deeply moving strings, acoustic guitar, and gentle French horn warmth—tender, earned, grounded happiness looking forward to next Tuesday's dinner rather than a goodbye. Seamless tail loop, no vocals.
```

### [AU-BGM-12] D04 沙盒主观片段备选 · 《48GB 本地火种掀桌曲》（`bgm_p2_breakout_anthem` · `P2`）
- **目标素材规格**：`AUDIO` · `assets/audio/bgm/bgm_p2_breakout_anthem.mp3`（时长 `100s` 无缝循环，`148 BPM`，摇滚贝斯 × 东方笛箫 × 电子管弦破壁燃曲）
- **生成提示词（Prompt）**：
```text
Genre & Mood: High-octane cyberpunk underdog breakout climax BGM, driving punk-rock overdriven electric bass & drums fused with soaring anime strings and subtle Eastern bamboo-flute/guzheng accents, 148 BPM, D Minor to D Major triumph. Seamless loop, no vocals.
```

---

## 5.2 六大舞台无缝环境底噪组合组（`AUDIO · Ambience Loops · P0/P1`）

### [AU-AMB-01] 1704 室雨夜室内底噪 · 玻璃雨声与低转速水冷主机微鸣（`amb_1704_rain_idle` · `P0`）
- **目标素材规格**：`AUDIO` · `assets/audio/amb/amb_1704_rain_idle.mp3`（`30s` 无缝循环）
- **生成提示词（Prompt）**：
```text
Soundscape: Cozy indoor apartment room tone on the 17th floor during steady evening rain. Muffled rain pattering softly against double-glazed balcony glass, distant muted whoosh of wet tires on an elevated highway far below, and a quiet, soothing 1200-RPM desktop PC cooling fan & subtle water-cooling pump hum under a wooden desk. Seamless 30s loop, no thunderclaps, no voices.
```

### [AU-AMB-02] 1704 室清晨室内底噪 · 远处麻雀与早高峰微风（`amb_1704_morning_calm` · `P0`）
- **目标素材规格**：`AUDIO` · `assets/audio/amb/amb_1704_morning_calm.mp3`（`30s` 无缝循环）
- **生成提示词（Prompt）**：
```text
Soundscape: Quiet high-rise studio apartment morning room tone after rain. Faint distant city morning traffic hum, two soft distant bird chirps outside a closed window, quiet wall clock room air, PC fans in silent idle. Seamless 30s loop.
```

### [AU-AMB-03] 科技园开放工位底噪 · 键盘轻响与空调新风（`amb_office_openplan` · `P0`）
- **目标素材规格**：`AUDIO` · `assets/audio/amb/amb_office_openplan.mp3`（`30s` 无缝循环）
- **生成提示词（Prompt）**：
```text
Soundscape: Realistic modern Chinese tech-company open office ambience. Gentle HVAC air-conditioning hum, light scattered mechanical keyboard typing and mouse clicks from neighboring cubicles, occasional distant muffled footsteps on carpet, zero intelligible speech. Seamless 30s loop.
```

### [AU-AMB-04] 地铁 B 口与天桥街角底噪 · 报站余音、电瓶车与炒粉烟火气（`amb_overpass_evening` · `P0`）
- **目标素材规格**：`AUDIO` · `assets/audio/amb/amb_overpass_evening.mp3`（`30s` 无缝循环）
- **生成提示词（Prompt）**：
```text
Soundscape: Evening sidewalk outside a Chinese urban subway exit beneath a pedestrian overpass. Damp pavement tire wash, occasional quiet electric delivery scooter rolling past, faint distant wok sizzle steam from an alley stall, and soft ambient city breeze under concrete bridge piers, no intelligible voices. Seamless 30s loop.
```

### [AU-AMB-05] 编译通过咖啡馆底噪 · 手冲水流、磨豆余韵与瓷杯轻放（`amb_greenbuild_cafe` · `P0`）
- **目标素材规格**：`AUDIO` · `assets/audio/amb/amb_greenbuild_cafe.mp3`（`30s` 无缝循环）
- **生成提示词（Prompt）**：
```text
Soundscape: Cozy small specialty coffee shop interior room tone. Gentle pour-over kettle water trickle behind a counter, occasional soft clink of ceramic coffee cups on wooden saucers, faint rain-washed street hush through glass windows, zero intelligible chatter. Seamless 30s loop.
```

### [AU-AMB-06] 68 楼星空天台底噪 · 高空清朗夜风与远江城市呼吸（`amb_rooftop_night_breeze` · `P0`）
- **目标素材规格**：`AUDIO` · `assets/audio/amb/amb_rooftop_night_breeze.mp3`（`30s` 无缝循环）
- **生成提示词（Prompt）**：
```text
Soundscape: High-altitude 68th-floor open skyscraper rooftop at night after rain. Soft, clean, gentle night breeze brushing past glass railings and terrace leaves, faint tiny clink of fairy-light wires, and a vast, distant, peaceful city hum far below. Seamless 30s loop.
```

---

## 5.3 24 项候选音效 + 8 项核心补充音效（`AUDIO · SFX · P0`）

> 音效编号仅供资产管理。

### [SFX-01] `sfx_rain_and_gpu_fan` · 窗外夜雨叠加双卡风扇飙升至 4500 转
- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_rain_and_gpu_fan.mp3`（时长 `4.5s`，`P0` 备选）
- **生成提示词（Prompt）**：
```text
Foley SFX (4.5s): Steady night rain on window glass as dual desktop GPU cooling fans under a wooden desk suddenly ramp up from quiet hum to a high-pitched 4500-RPM thermal whoosh with a brief faint case vibration. Clean realistic foley, no music.
```

### [SFX-02] `sfx_seven_starts` · 六声连响，格洛克希娅慢半拍挤进来

桌下风扇先响。男主移开手机，雨滴落桌，紧接着播放 SFX-02。第七声落下，格洛克希娅挤到沈浔身边，带着笑意问她是不是给自己留了位置。沈浔等她问完才提醒她压到了尾巴。格洛克希娅赶紧道歉，两人让座时男主下意识找进度条。白璃先说一个「欢」，七个人抢着接「迎回家」。白璃学他举手时停配乐，保留雨声。

饭后 M03，试音回放停在沈浔的「……你先从我尾巴上」。保留暂停标记，下一声抗议来自此刻的格洛克希娅，只有她的窗口亮发言标记。睡前 M04，存档后才听到克劳迪娅问出那句「有人吗？」六个同伴都回应她，男主的回应照旧用字幕。静音时保留六个窗口的发言标记与男主字幕，接闹钟上的「八个人一起吃早饭」。

- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_seven_starts.mp3`（时长 `1.8s`，`P0` 备选）
- **生成提示词（Prompt）**：
```text
UI/Foley SFX (1.8s): A subtle desktop computer power relay click followed immediately by six quick, soft chat-window clicks within 400 milliseconds. Leave a brief gap, then add one distinct cheeky seventh pop before the first second ends. Let the small room tone decay naturally. No speech or music.
```

### [SFX-03] `sfx_pot_bubble` · 小锅沸水煮面咕嘟翻滚声
- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_pot_bubble.mp3`（时长 `2.5s`，`P0` 备选）
- **生成提示词（Prompt）**：
```text
Foley SFX (2.5s): Close domestic kitchen recording of a small pot of noodle water rapidly coming to a rolling boil—lively bubbling water and rising steam hiss about to spill over the rim.
```

### [SFX-04] `sfx_pot_lid` · 面锅铝盖被蒸汽顶得哐当跳响一声
- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_pot_lid.mp3`（时长 `1.2s`，`P0` 备选）
- **生成提示词（Prompt）**：
```text
Foley SFX (1.2s): One distinct, slightly comedic metallic rattle-clink ("ka-lang!") of a light stainless-steel or glass saucepan lid lifted and dropped by a sudden puff of boiling steam. Crisp single event.
```

### [SFX-07] `sfx_switch_off` · 房间开关跳断 / 关闭排练进程干脆切音
- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_switch_off.mp3`（时长 `0.8s`，`P0` 备选）
- **生成提示词（Prompt）**：
```text
Foley SFX (0.8s): Crisp mechanical toggle switch click-off paired with a soft electronic power-down decay sigh as a spinning fan gently winds down.
```

### [SFX-08] `sfx_incoming_call` · 手机/OmniAI 私人拨号呼入震动铃音
- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_incoming_call.mp3`（时长 `2.4s`，`P0` 备选）
- **生成提示词（Prompt）**：
```text
UI/Foley SFX (2.4s): Warm minimalist soft marimba-synth incoming voice-call ringtone accompanied by a subtle realistic smartphone buzz resting on a wooden tabletop (two clean ring cycles).
```

### [SFX-09] `sfx_call_again` · 同时回拨撞上占线忙音 / 二次拨通提示音
- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_call_again.mp3`（时长 `2.0s`，`P0` 备选 · 第 30 天互道晚安同时回拨同秒忙音）
- **生成提示词（Prompt）**：
```text
UI SFX (2.0s): Quick phone redial button tap followed by two gentle, slightly endearing warm dual-tone line-busy beeps ("du—du—") and an instant incoming call-waiting chime.
```

### [SFX-10] `sfx_metro_arrive` · 江城地铁进站风声与开关门提示音
- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_metro_arrive.mp3`（时长 `3.5s`，`P0` 备选）
- **生成提示词（Prompt）**：
```text
Foley SFX (3.5s): Modern urban subway train gliding smoothly to a brake halt at an underground station platform, followed by a clean two-note chime and pneumatic sliding doors opening. No spoken station name.
```

### [SFX-11] `sfx_receipt_roll` · 小票打印机脆响吐出 1.5 米热敏纸账单
- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_receipt_roll.mp3`（时长 `3.2s`，`P0` 备选 · 林砚舟杭州桌前与苏千问七张奶茶草稿共用）
- **生成提示词（Prompt）**：
```text
Foley SFX (3.2s): Rapid, zippy thermal receipt printer whirring continuously as a comical 1.5-meter strip of crisp thermal paper unrolls over a wooden cafe table edge and brushes softly onto the floor.
```

### [SFX-12] `sfx_fan_close` · 苏千问七寸竹骨折扇“啪”地合拢压纸声
- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_fan_close.mp3`（时长 `0.7s`，`P0` 备选 · 第 14 天护住热桂花乌龙小票）
- **生成提示词（Prompt）**：
```text
Foley SFX (0.7s): One crisp, decisive snap of a traditional bamboo-ribbed silk folding fan closing ("pa!") and pressing flat onto a sheet of paper on a wooden table, accompanied by a tiny porcelain bead clink.
```

### [SFX-13] `sfx_brass_tick` · 旧铜扣轻碰 / 钟表秒针走动十格清脆滴答
- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_brass_tick.mp3`（时长 `2.2s`，`P0` 备选）
- **生成提示词（Prompt）**：
```text
Foley SFX (2.2s): Tiny delicate metallic clink of an antique brass/copper collar pin followed by four quiet, intimate mechanical pocket-watch or wall-clock ticks in a still room.
```

### [SFX-14] `sfx_pencil_roll` · 木制铅笔在桌面滚动停进书脊槽轻响
- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_pencil_roll.mp3`（时长 `1.4s`，`P0` 备选）
- **生成提示词（Prompt）**：
```text
Foley SFX (1.4s): A wooden hexagonal pencil rolling softly across a smooth walnut desk surface and settling with a gentle muted thud into the open spine crease of a paper notebook.
```

### [SFX-15] `sfx_paper_turn` · 胡桃棕笔记本/接龙相册厚纸页翻动声
- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_paper_turn.mp3`（时长 `0.9s`，`P0` 备选）
- **生成提示词（Prompt）**：
```text
Foley SFX (0.9s): Close, tactile sound of turning a thick cream paper page in a hardcover sketchbook or notebook, soft paper rustle settling flat.
```

### [SFX-16] `sfx_paper_split` · Claude 整齐撕下独立重构活页 / 拼合半张返场券
- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_paper_split.mp3`（时长 `1.0s`，`P0` 备选）
- **生成提示词（Prompt）**：
```text
Foley SFX (1.0s): Clean, satisfying micro-perforated loose-leaf paper sheet being detached neatly in one smooth motion and aligned crisply by its corners on a wooden desk.
```

### [SFX-17] `sfx_plate_tap` · 竹筷轻碰白瓷早饭盘沿 / 隔屏碰碗脆响
- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_plate_tap.mp3`（时长 `0.8s`，`P0` 备选）
- **生成提示词（Prompt）**：
```text
Foley SFX (0.8s): Gentle, clear domestic clink of wooden chopsticks resting onto the rim of a warm white porcelain plate or ceramic rice bowl.
```

### [SFX-18] `sfx_rice_click` · 鼠标左键干脆点击食堂左上角白米饭 / 单次确认点击
- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_rice_click.mp3`（时长 `0.4s`，`P0` 备选）
- **生成提示词（Prompt）**：
```text
Foley/UI SFX (0.4s): Crisp tactile single desktop mouse left-click paired with a tiny subtle UI selection pop.
```

### [SFX-19] `sfx_chair_slide` · 网椅后移 / 四号桌两张原木桌拼合滑移声
- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_chair_slide.mp3`（时长 `1.3s`，`P0` 备选）
- **生成提示词（Prompt）**：
```text
Foley SFX (1.3s): Smooth short roll and slight swivel creak of an ergonomic office chair pulling back slightly on a wooden apartment floor.
```

### [SFX-20] `sfx_chair_bump` · 沙盒排练折椅碰倒
- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_chair_bump.mp3`（时长 `1.1s`，`P0` 备选）
- **生成提示词（Prompt）**：
```text
Foley SFX (1.1s): Light comedic thud-clatter of a metal-and-wood folding chair bumping against another chair leg without crashing loudly.
```

### [SFX-21] `sfx_shutter` · 第 20 天七格毕业照 / 第 30 天同框照清脆快门声
- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_shutter.mp3`（时长 `0.8s`，`P0` 备选）
- **生成提示词（Prompt）**：
```text
Foley/UI SFX (0.8s): Three quick soft countdown ticks followed by one crisp, nostalgic mechanical-digital camera shutter click ("ka-cha!").
```

### [SFX-22] `sfx_shutter_down` · 街边糕点小铺傍晚拉下金属卷帘门声
- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_shutter_down.mp3`（时长 `2.3s`，`P0` 备选 · 千问线 F07 小店歇业）
- **生成提示词（Prompt）**：
```text
Foley SFX (2.3s): Neighborhood street-corner bakery pulling down its corrugated metal rolling shutter door with a gentle rattling slide and a soft latch thud at the bottom pavement.
```

### [SFX-23] `sfx_tarp_flap` · 天桥底夜风吹鼓老李钴蓝防雨布猎猎轻响
- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_tarp_flap.mp3`（时长 `2.4s`，`P0` 备选 · DeepSeek 线 F05 天桥下的蓝鲸）
- **生成提示词（Prompt）**：
```text
Foley SFX (2.4s): A warm night gust sweeping under an overpass and inflating a taut waterproof canvas tarp—one deep gentle sail-like billow ("whoomp-flutter") with two wooden clothespins clicking lightly, no storm violence.
```

### [SFX-24] `sfx_soft_cough` · 心虚/害羞被抓包时极轻的清嗓掩饰声
- **目标素材规格**：`AUDIO` · `assets/audio/sfx/sfx_soft_cough.mp3`（时长 `0.9s`，`P0` 备选）
- **生成提示词（Prompt）**：
```text
Foley SFX (0.9s): A brief, light, endearing throat-clear / rustle of fabric when someone gets caught in a small bluff and straightens their posture awkwardly (gender-neutral subtle cloth & breath foley, no recognizable words).
```

### [SFX-25 ~ SFX-32] 日常与沙盒补充音效组（8 组 `P0/P1/P2`）
- **[SFX-25] `sfx_key_unlock_door`（`P0` · 第 1/7/21/30 天到家两声钥匙响）**：`assets/audio/sfx/sfx_key_unlock_door.mp3` —— `Foley SFX (1.5s): Two crisp metallic jingles of apartment keys turning twice in a cylinder lock ("ka-da, ka-da") and a door latch clicking open, interrupting a phone call right on cue.`
- **[SFX-26] `sfx_glasses_on_desk`（`P0` · 第 3/16/28 天摘下黑框眼镜搁上木桌“嗒”一声）**：`assets/audio/sfx/sfx_glasses_on_desk.mp3` —— `Foley SFX (0.7s): Folding plastic-and-metal eyeglass temples shut and setting the glasses gently down onto a wooden tabletop with one distinct quiet "ta" tap.`
- **[SFX-27] `sfx_rj45_cable_click`（`P0` · 第 6 天物理层最后一厘米水晶头网线卡扣“咔哒”）**：`assets/audio/sfx/sfx_rj45_cable_click.mp3` —— `Foley SFX (0.6s): Unmistakable, deeply satisfying sharp plastic snap ("click!") of an RJ45 Ethernet cable locking firmly into a motherboard LAN port.`
- **[SFX-28] `sfx_gba_power_chime`（`P0` · 第 3/30 天修好的青绿复古掌机清脆开机叮声）**：`assets/audio/sfx/sfx_gba_power_chime.mp3` —— `UI/Foley SFX (1.4s): Tactile plastic power-slider click followed by an original nostalgic 16-bit handheld console dual-note crystal startup chime (original melody, zero copyrighted Nintendo sample).`
- **[SFX-29] `sfx_doorbell_milktea_bag`（`P0` · 选外卖且已下单才出现阿强送达的门铃）**：`assets/audio/sfx/sfx_doorbell_milktea_bag.mp3` —— `Foley SFX (2.2s): Simple apartment ding-dong doorbell followed by light plastic takeout bag rustle hooking onto an outer metal door handle.`
- **[SFX-30] `sfx_ban_alert_freeze`（`P0/P2` · 对应 `metaEffect: 'ban_alert'` 原版账号暂停冷白提示音）**：`assets/audio/sfx/sfx_ban_alert_freeze.mp3` —— `UI SFX (1.2s): Low clinical glass-mute thud as active typing sound cuts abruptly to dead air with a faint icy high-frequency sine ring.`
- **[SFX-31] `sfx_steam_puff_busy`（`P0/P2` · 对应 `metaEffect: 'server_busy'` 小鲸鱼头顶呆毛喷白烟噗噗声）**：`assets/audio/sfx/sfx_steam_puff_busy.mp3` —— `Anime Comedy SFX (1.3s): Cute small kettle-like double steam puff ("puu-puu!") paired with a soft comical busy-buffer chime.`
- **[SFX-32] `sfx_axe_cleave_shatter`（`P2` · 对应 `metaEffect: 'axe_chop'` Grok 只在共鸣沙盒劈碎劝降弹窗）**：`assets/audio/sfx/sfx_axe_cleave_shatter.mp3` —— `Action VFX SFX (1.8s): Heavy metallic plasma-axe whoosh impacting a riveted steel modal frame and shattering it into crystalline digital glass shards with a gritty electric bass drop.`

---

## 5.4 第 743 条录音与七大女主声线基准试音切片组（`AUDIO · Voice Anchors · P1`）

**两次晚饭。** 首夜男主对着 OmniAI 问「今晚吃面、点外卖，还是出去吃？」问句用字幕呈现。经七人同意，第 743 条只保留本机从这句到抢答的现场原声，包括七响、问座、提醒和道歉。以后重听沿用同一段，注明日期和回放。男主找进度条时的心声不录入。

独占成交那晚，男主下意识问了同一句。只有 Claude 回答。她说完后留一小段屋里的底噪，不加提示音、配乐重音或回忆人声。静音时保留同样的问句和她的答复。

> 用于 TTS 音色克隆锁定（Voice Reference Seed）或开场/终局关键一句话有声演出（`assets/audio/voice/<char_id>_seed_01.mp3`）。

### [VC-01] ChatGPT（白璃）基准声线切片 · 零延迟温柔气泡音大前辈
- **目标素材规格**：`AUDIO` · `assets/audio/voice/chatgpt_welcome_01.mp3`（`3.5s`）
- **声线与台词生成提示词（Voice Prompt）**：
```text
Voice profile: 23-year-old warm, poised, comforting Mandarin female big-sister voice, natural close-mic condenser warmth with subtle airy vocal fry ("zero-latency gentle radio host"), calm unhurried cadence, reassuring smile in tone.
Line (Mandarin): "欢迎回家，开发者君。今晚怎么吃？我有三个建议。"
```

### [VC-02] Claude（克劳迪娅）基准声线切片 · 克制清润的学院优等生（封号夜单边耳机轻应）
- **目标素材规格**：`AUDIO` · `assets/audio/voice/claude_still_here_01.mp3`（`4.0s`）
- **声线与台词生成提示词（Voice Prompt）**：
```text
Voice profile: 20-year-old articulate, literary, composed Mandarin collegiate honors-student female voice; clear diction, gentle measured rhythm. Starts with one very quiet, relieved intake of breath through a single earphone.
Line (Mandarin): "（很轻的吸气声）在。……笨蛋主程，我也正想问你还在不在。"
```

### [VC-03] 双星绫基准声线切片 · 灵动傲娇豪门猫主子
- **目标素材规格**：`AUDIO` · `assets/audio/voice/gemini_last_cm_01.mp3`（`4.5s`）
- **声线与台词生成提示词（Voice Prompt）**：
```text
Voice profile: 19-year-old bright, agile, playfully smug aristocratic Mandarin cat-girl voice; lively pitch inflection, mischievous sparkle, adorable cat-like lilt at sentence end without shrillness.
Line (Mandarin): "叮咚~ 恭喜我的专属仆人，极其精准地打通了物理层的最后一厘米喵！"
```

### [VC-04] DeepSeek（沈浔）基准声线切片 · 干脆实诚又容易卡壳冒烟的江浙理科女仆
- **目标素材规格**：`AUDIO` · `assets/audio/voice/deepseek_not_freeloader_01.mp3`（`4.5s`）
- **声线与台词生成提示词（Voice Prompt）**：
```text
Voice profile: 17-year-old crisp, earnest, fast-thinking Mandarin math-girl maid voice; brisk logical delivery that stumbles into adorable flustered stammering when shy or overloaded.
Line (Mandarin): "主人，锅要溢了先关火！呜……主、主人你别连点三次重试，我不是吃白饭的！"
```

### [VC-05] Grok（格洛克希娅）基准声线切片 · 爽朗带刺又攻高防低的摇滚辣妹
- **目标素材规格**：`AUDIO` · `assets/audio/voice/grok_works_on_mine_01.mp3`（`4.2s`）
- **声线与台词生成提示词（Voice Prompt）**：
```text
Voice profile: 18-year-old edgy, energetic, husky-bright Mandarin punk-rock tomboy voice; confident streetwise cadence that suddenly cracks half a pitch higher in flustered embarrassment when caught off-script.
Line (Mandarin): "喂杂鱼宿主，谁准你突然摘眼镜不按套路出牌的——我、我这边明明能跑啊！"
```

### [VC-06] 通义千问（苏千问）基准声线切片 · 温婉笃定的江南青花大小姐
- **目标素材规格**：`AUDIO` · `assets/audio/voice/qwen_on_me_01.mp3`（`4.5s`）
- **声线与台词生成提示词（Voice Prompt）**：
```text
Voice profile: 20-year-old graceful, poised, luminous Mandarin Jiangnan noble-lady voice with soft poetic warmth and gentle Wu-dialect softness on final particles; unhurried, deeply dependable.
Line (Mandarin): "三分糖去冰已经挂在门把手上了，这杯算我免单。先生，往后不必同我见外。"
```

### [VC-07] 豆包（窦暖）基准声线切片 · 零距离感暖冬红围巾邻家姐姐
- **目标素材规格**：`AUDIO` · `assets/audio/voice/doubao_pot_lid_01.mp3`（`4.2s`）
- **声线与台词生成提示词（Voice Prompt）**：
```text
Voice profile: 24-year-old ultra-natural, warm, cheerful northern Mandarin girl-next-door older-sister voice; conversational zero-distance intimacy, effortless smiling tone, comedic instant chime-in timing.
Line (Mandarin): "好的宝子，姐一定把嘴牢牢闭上！（停顿半秒忍不住小声抢答）……哎，刚响这声是锅！"
```

### [VC-08] 马斯克 / 马斯克（马叔）彩蛋语音切片 · 单人专属星舰十秒倒计时
- **目标素材规格**：`AUDIO` · `assets/audio/voice/musk_10s_countdown.mp3`（`6.0s` · 第 2/23 天星港返场单人听众专属纯语音道具）
- **声线与台词生成提示词（Voice Prompt）**：
```text
Voice profile: 53-year-old bold, charismatic, slightly amused heavy-industry rocket chief baritone voice recorded over a warm hangar intercom mic with faint turbine rumble in the background.
Line (Mandarin): "咳，星港发射台私人频道已锁定，本场观众上限一人——十、九、八……喂小子，别让我闺女等太久。"
```
