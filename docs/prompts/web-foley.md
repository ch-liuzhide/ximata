# 从动作到声音

[逐场试听](../../studio/scenes/audition/index.html) · [正式演出表](../../scripts/performance/sound.json) · [镜头与字幕](../../scripts/performance/shots.json) · [对白记录](web-voice.md) · [素材制作](../../tools/web/sound.mjs)

《完蛋！我被AI包围了！》网页 1.2.5-month，用 18 首配乐、13 条环境声、137 个叙事音效、5 个界面音效。下表列这次按动作细调的 87 拍，涉及 46 种音效。18 拍叠第二个动作，31 拍有台词或现场引声，30 拍按台词进度控制停顿。其余声音参看演出表。

## 听哪里

- **椅子。** [白璃第一次坐下](../../studio/scenes/audition/index.html#c01_n045_weight)，读者先听到从身后来的椅簧声。人离开再推椅子，这次擦地。格洛克希娅直接往椅垫上一坐，第二下比第一下轻，等她弹完才说「这才对嘛」。扇子则是一下很轻的叩击。
- **相机。** 两人互相逗笑的方向不同。她先被问「为什么想来当我女朋友」，笑出小虎牙，5.47 秒才按快门。调过来拍他，问话留在录音里，4.12 秒连拍两次。自拍机前三声是倒数的末段，之后的三下才是连拍。自拍不跟着第一声提示闪屏。其他有曝光变化的镜头只提亮一次，关动效、瞬显或隐藏界面时取消。
- **听清一口脆响。** 东湾的「笃」来自瓜皮。糖醋小排、玉米片和掰开的点心各自有一声短脆响。剪开捆绳、剪下小蓝心改用剪刀。第 29 天先征得同意，再录碰杯和混在末尾的声音，等后文揭晓谁在吃。
- **节拍。** [路口](../../studio/scenes/audition/index.html#c07_d19b_cal_01)从七到二每秒轻敲，停过一拍再敲。配乐让开，车流降到原先的 51%，前后用同一段环境声。第 28 天两条支路的补测分别用手掌止振的闷音和带金属起音的拍弦。录下、复供数四拍、接回，一路只听到自己刚刚那种弹法。
- **区别现在和讲述。** 手指比画一下拉链的 `c09_d19_bye` 不响。真正合上在 `c09_n705`。窦暖喊完「轻点」，裂壳的主响落在约 0.93 至 1.23 秒，之后才说「完了」。`c09_n310` 提及之前录下的栗子声，不让现场再响。
- **说完才动手。** 苏千问说完「现在，回你刚才那句」，只听到笔和茶杯，「我也是」让玩家读。另一条线里，克劳迪娅说完[「我想去」](../../studio/scenes/audition/index.html#c10_end1_06)才按回车，说完[车票的事](../../studio/scenes/audition/index.html#c10_end1_15)才合上门。

## 素材和调度

这次用 Sound 新制 13 份独立声音。栗壳两种、衣物拉链、戒指轻击、两段铅笔、椅簧、椅垫、椅脚、剪刀、酥脆的一口、木棒碰瓜和贝斯拍弦。母带与对应的配套文件留在制作目录，导出时保留自然衰减。另从现有素材截出单次肩键、轻关门、快拉链和按秒重复的轻击。配乐按乐句选循环点，参看[第一批原声的独立听检](web-listening.md)。成品只载入用得到的 MP3。

同一拍按背景、分场、剧本的动作提示、逐拍选音顺序取值。逐拍指定的录次也用于历史重听。即时回复单独取声，不重复触发问题页的动作。环境与音乐保留循环，人物开口时自动压低。声音总关、单轨关闭和跳过都可独立操作。默读时段依照字速，点击可直接看完全句。声音由游戏本地播放，不打开麦克风。

效果栏第一项链接到独立录音，随后依次列播放延时（秒）和相对系数。人声栏只列录音起点，含录音开头有意保留的气口。播放器调度、录音文件起音和字幕的锚点是三个时刻。按节点可试听组合，直接打开文件只能听到单轨。

| 节点 | 动作 | 主效果 | 第二轨 | 人声 |
| --- | --- | --- | --- | --- |
| [`c01_n045_fourth`](../../studio/scenes/audition/index.html#c01_n045_fourth) | 椅背上新增便笺 | [notebook_rustle](../../assets/audio/sfx/sfx_notebook_rustle.mp3) 0.53 × 0.36 | — | — |
| [`c01_n045_room`](../../studio/scenes/audition/index.html#c01_n045_room) | 推回椅子，椅脚拖地 | [chair_squeal](../../assets/audio/sfx/sfx_chair_squeal.mp3) 0.99 × 0.49 | — | — |
| [`c01_n045_stool`](../../studio/scenes/audition/index.html#c01_n045_stool) | 坐下，两下轻弹后开口 | [cushion_bob](../../assets/audio/sfx/sfx_cushion_bob.mp3) 0.18 × 0.77 | — | [0.96](../../assets/audio/voice/vo_c01_n045_stool.mp3) |
| [`c01_n045_tap`](../../studio/scenes/audition/index.html#c01_n045_tap) | 扇尖叩椅背 | [fan_close](../../assets/audio/sfx/sfx_fan_close.mp3) 0.26 × 0.57 | — | [0.68](../../assets/audio/voice/vo_c01_n045_tap.mp3) |
| [`c01_n045_turn`](../../studio/scenes/audition/index.html#c01_n045_turn) | 回到窗口，毛线仍在滚 | [chime](../../assets/audio/sfx/sfx_chime.mp3) 0.40 × 0.32 | [wool](../../assets/audio/sfx/sfx_wool.mp3) 0.65 × 0.40 | — |
| [`c01_n045_weight`](../../studio/scenes/audition/index.html#c01_n045_weight) | 人还没说话，椅簧先受力 | [chair_spring](../../assets/audio/sfx/sfx_chair_spring.mp3) 0.91 × 0.65 | — | — |
| [`c01_n045_wrap`](../../studio/scenes/audition/index.html#c01_n045_wrap) | 毛线滚到椅边 | [wool](../../assets/audio/sfx/sfx_wool.mp3) 0.51 × 0.31 | — | [0.38](../../assets/audio/voice/vo_quote_c01_n045_wrap.mp3) |
| [`c01_n064_soup`](../../studio/scenes/audition/index.html#c01_n064_soup) | 舀汤递出碗 | [plate_tap](../../assets/audio/sfx/sfx_plate_tap.mp3) 0.10 × 0.43 | — | [0.52](../../assets/audio/voice/vo_c01_n064_soup.mp3) |
| [`c01_n094_2`](../../studio/scenes/audition/index.html#c01_n094_2) | 猛转身蹭到地板 | [chair_squeal](../../assets/audio/sfx/sfx_chair_squeal.mp3) 0.60 × 0.43 | — | — |
| [`c01_n173`](../../studio/scenes/audition/index.html#c01_n173) | 一斧劈碎声明 | [axe_chain](../../assets/audio/sfx/sfx_axe_chain.mp3) 0.03 × 0.74 | — | [0.41](../../assets/audio/voice/vo_c01_n173.mp3) |
| [`c01_n177b`](../../studio/scenes/audition/index.html#c01_n177b) | 写完再念给他听 | [ink](../../assets/audio/sfx/sfx_ink.mp3) 0.05 × 0.43 | — | [0.48](../../assets/audio/voice/vo_c01_n177b.mp3) |
| [`c01_n177c`](../../studio/scenes/audition/index.html#c01_n177c) | 印有字的一面扣过去 | [paper_turn](../../assets/audio/sfx/sfx_paper_turn.mp3) 0.05 × 0.48 | — | [0.44](../../assets/audio/voice/vo_c01_n177c.mp3) |
| [`c01_n178a`](../../studio/scenes/audition/index.html#c01_n178a) | 纸底下添字 | [ink](../../assets/audio/sfx/sfx_ink.mp3) 0.06 × 0.47 | — | [0.74](../../assets/audio/voice/vo_c01_n178a.mp3) |
| [`c01_n211a`](../../studio/scenes/audition/index.html#c01_n211a) | 先按永久拒绝，再沿字撕开 | [paper_tear](../../assets/audio/sfx/sfx_paper_tear.mp3) 1.23 × 0.57 | [key_click](../../assets/audio/sfx/sfx_key_click.mp3) 0.03 × 0.42 | — |
| [`c02_bay_gold6`](../../studio/scenes/audition/index.html#c02_bay_gold6) | 说完慢慢拍就被拍了 | [shutter_click](../../assets/audio/sfx/sfx_shutter_click.mp3) 0.92 × 0.64 | — | — |
| [`c02_bay_hush5`](../../studio/scenes/audition/index.html#c02_bay_hush5) | 脚踩松沙，话音停了，棒尖才碰瓜 | [sand](../../assets/audio/sfx/sfx_sand.mp3) 0.05 × 0.63 | [melon_tap](../../assets/audio/sfx/sfx_melon_tap.mp3) 2.83 × 0.54 | [0.00](../../assets/audio/voice/vo_quote_c02_bay_hush5.mp3) |
| [`c02_bay_view6`](../../studio/scenes/audition/index.html#c02_bay_view6) | 等人笑了才拍 | [shutter_click](../../assets/audio/sfx/sfx_shutter_click.mp3) 0.55 × 0.52 | — | — |
| [`c02_n066`](../../studio/scenes/audition/index.html#c02_n066) | 从茶盘后面拿出杯子 | [teacup](../../assets/audio/sfx/sfx_teacup.mp3) 0.10 × 0.49 | — | [0.54](../../assets/audio/voice/vo_c02_n066.mp3) |
| [`c02_n151_bowl`](../../studio/scenes/audition/index.html#c02_n151_bowl) | 在两碗馄饨上画圈 | [pencil_eye](../../assets/audio/sfx/sfx_pencil_eye.mp3) 0.05 × 0.37 | — | — |
| [`c02_n151_miss`](../../studio/scenes/audition/index.html#c02_n151_miss) | 笔尖点字 | [pen](../../assets/audio/sfx/sfx_pen.mp3) 0.13 × 0.40 | — | [0.45](../../assets/audio/voice/vo_c02_n151_miss.mp3) |
| [`c02_n180`](../../studio/scenes/audition/index.html#c02_n180) | 等三秒蓝光，开小格，咬下去 | [crisp_bite](../../assets/audio/sfx/sfx_crisp_bite.mp3) 4.47 × 0.76 | — | — |
| [`c02_n180_ledger`](../../studio/scenes/audition/index.html#c02_n180_ledger) | 又咬了一口，翻小账本 | [paper_turn](../../assets/audio/sfx/sfx_paper_turn.mp3) 1.20 × 0.50 | [crisp_bite](../../assets/audio/sfx/sfx_crisp_bite.mp3) 0.27 × 0.63 | — |
| [`c03_d19_return2`](../../studio/scenes/audition/index.html#c03_d19_return2) | 耳机里的两下回应 | [knock_light](../../assets/audio/sfx/sfx_knock_light.mp3) 0.06 × 0.50 | — | [0.86](../../assets/audio/voice/vo_c03_d19_return2.mp3) |
| [`c03_n072`](../../studio/scenes/audition/index.html#c03_n072) | 纸往夹子里塞 | [paper_turn](../../assets/audio/sfx/sfx_paper_turn.mp3) 4.13 × 0.53 | — | [0.00](../../assets/audio/voice/vo_c03_n072.mp3) |
| [`c03_n080`](../../studio/scenes/audition/index.html#c03_n080) | 读到回星港，先听纸裂开 | [paper_tear](../../assets/audio/sfx/sfx_paper_tear.mp3) 0.63 × 0.62 | — | — |
| [`c03_n307`](../../studio/scenes/audition/index.html#c03_n307) | 落座后立刻推回开关 | [chair_spring](../../assets/audio/sfx/sfx_chair_spring.mp3) 2.62 × 0.60 | [switch_off](../../assets/audio/sfx/sfx_switch_off.mp3) 3.22 × 0.41 | — |
| [`c03_n646`](../../studio/scenes/audition/index.html#c03_n646) | 举着筷子等拍完才动 | [shutter_click](../../assets/audio/sfx/sfx_shutter_click.mp3) 1.06 × 0.51 | — | — |
| [`c04_n016`](../../studio/scenes/audition/index.html#c04_n016) | 重拍，推门时又响铜铃 | [chapel_bell](../../assets/audio/sfx/sfx_chapel_bell.mp3) 2.04 × 0.46 | [shutter_click](../../assets/audio/sfx/sfx_shutter_click.mp3) 0.12 × 0.38 | — |
| [`c04_n079`](../../studio/scenes/audition/index.html#c04_n079) | 索回那张纸，撕下半页 | [paper_split](../../assets/audio/sfx/sfx_paper_split.mp3) 2.67 × 0.63 | — | [0.00](../../assets/audio/voice/vo_c04_n079.mp3) |
| [`c04_n081`](../../studio/scenes/audition/index.html#c04_n081) | 半句话被撕纸声截断 | [paper_tear](../../assets/audio/sfx/sfx_paper_tear.mp3) 1.07 × 0.68 | — | — |
| [`c04_n201`](../../studio/scenes/audition/index.html#c04_n201) | 按键之后撕授权单 | [paper_tear](../../assets/audio/sfx/sfx_paper_tear.mp3) 1.35 × 0.61 | [key_click](../../assets/audio/sfx/sfx_key_click.mp3) 0.55 × 0.37 | — |
| [`c04_n207`](../../studio/scenes/audition/index.html#c04_n207) | 笔尖在暂时不买处放慢 | [ink](../../assets/audio/sfx/sfx_ink.mp3) 1.10 × 0.37 | — | — |
| [`c05_f021`](../../studio/scenes/audition/index.html#c05_f021) | 发完两张试片，演算纸裂开 | [paper_split](../../assets/audio/sfx/sfx_paper_split.mp3) 0.81 × 0.69 | — | — |
| [`c05_f165`](../../studio/scenes/audition/index.html#c05_f165) | 画完歪凳子再撕小票 | [paper_split](../../assets/audio/sfx/sfx_paper_split.mp3) 0.88 × 0.38 | [pencil_eye](../../assets/audio/sfx/sfx_pencil_eye.mp3) 0.00 × 0.23 | — |
| [`c05_fe_end001`](../../studio/scenes/audition/index.html#c05_fe_end001) | 剪开捆书的绳 | [scissors](../../assets/audio/sfx/sfx_scissors.mp3) 1.85 × 0.70 | — | — |
| [`c05_l021`](../../studio/scenes/audition/index.html#c05_l021) | 身后纸裂开，回头看两人 | [paper_split](../../assets/audio/sfx/sfx_paper_split.mp3) 1.02 × 0.69 | — | — |
| [`c05_l157`](../../studio/scenes/audition/index.html#c05_l157) | 问完男朋友的事连拍两次 | [shutter_two](../../assets/audio/sfx/sfx_shutter_two.mp3) 4.12 × 0.63 | — | [1.26](../../assets/audio/voice/vo_quote_c05_l157.mp3) |
| [`c05_lc001`](../../studio/scenes/audition/index.html#c05_lc001) | 肩膀相撞后的三连拍 | [shutter_burst](../../assets/audio/sfx/sfx_shutter_burst.mp3) 1.17 × 0.67 | — | — |
| [`c05_ls001`](../../studio/scenes/audition/index.html#c05_ls001) | 笑出小虎牙，按一次快门 | [shutter_click](../../assets/audio/sfx/sfx_shutter_click.mp3) 5.47 × 0.63 | — | [0.81](../../assets/audio/voice/vo_quote_c05_ls001.mp3) |
| [`c05_n059`](../../studio/scenes/audition/index.html#c05_n059) | 开左灯，开完玩笑才拍 | [shutter_click](../../assets/audio/sfx/sfx_shutter_click.mp3) 2.66 × 0.58 | [switch_off](../../assets/audio/sfx/sfx_switch_off.mp3) 0.33 × 0.27 | — |
| [`c05_n201`](../../studio/scenes/audition/index.html#c05_n201) | 露出小虎牙，一连五张 | [shutter_five](../../assets/audio/sfx/sfx_shutter_five.mp3) 1.23 × 0.57 | — | — |
| [`c06_friend_ticket`](../../studio/scenes/audition/index.html#c06_friend_ticket) | 翻到末页，撕下预约单 | [paper_split](../../assets/audio/sfx/sfx_paper_split.mp3) 0.86 × 0.48 | [paper_turn](../../assets/audio/sfx/sfx_paper_turn.mp3) 0.00 × 0.45 | — |
| [`c06_n014`](../../studio/scenes/audition/index.html#c06_n014) | 镜头盖没摘，照样有快门 | [shutter_click](../../assets/audio/sfx/sfx_shutter_click.mp3) 1.45 × 0.54 | — | — |
| [`c06_n500_heart`](../../studio/scenes/audition/index.html#c06_n500_heart) | 剪下截图里的小蓝心 | [scissors](../../assets/audio/sfx/sfx_scissors.mp3) 0.46 × 0.62 | — | — |
| [`c06_n599`](../../studio/scenes/audition/index.html#c06_n599) | 先喊住人，再把锅提远 | [pot_steady](../../assets/audio/sfx/sfx_pot_steady.mp3) 1.24 × 0.55 | — | [0.00](../../assets/audio/voice/vo_c06_n599.mp3) |
| [`c07_d15c_01`](../../studio/scenes/audition/index.html#c07_d15c_01) | 进门后拍完封面 | [chapel_bell](../../assets/audio/sfx/sfx_chapel_bell.mp3) 0.04 × 0.38 | [shutter_click](../../assets/audio/sfx/sfx_shutter_click.mp3) 1.10 × 0.55 | — |
| [`c07_d15c_a2`](../../studio/scenes/audition/index.html#c07_d15c_a2) | 滑弦先到，随后夸人 | [bass_sweep](../../assets/audio/sfx/sfx_bass_sweep.mp3) 0.01 × 0.72 | — | [0.83](../../assets/audio/voice/vo_c07_d15c_a2.mp3) |
| [`c07_d19b_02`](../../studio/scenes/audition/index.html#c07_d19b_02) | 站定，戒指碰拉链 | [ring_tap](../../assets/audio/sfx/sfx_ring_tap.mp3) 1.52 × 0.93 | — | — |
| [`c07_d19b_cal_01`](../../studio/scenes/audition/index.html#c07_d19b_cal_01) | 敲到二为止，灯一绿才重起 | [ring_count](../../assets/audio/sfx/sfx_ring_count.mp3) 0.65 × 0.93 | — | — |
| [`c07_f28_mk_01`](../../studio/scenes/audition/index.html#c07_f28_mk_01) | 从琴背撕下补测纸条 | [paper_tear](../../assets/audio/sfx/sfx_paper_tear.mp3) 3.34 × 0.51 | — | [0.66](../../assets/audio/voice/vo_quote_c07_f28_mk_01.mp3) |
| [`c07_f28_mkb1`](../../studio/scenes/audition/index.html#c07_f28_mkb1) | 闷音，立即止振 | [bass_slap](../../assets/audio/sfx/sfx_bass_slap.mp3) 4.24 × 0.78 | — | [0.00](../../assets/audio/voice/vo_quote_c07_f28_mkb1.mp3) |
| [`c07_f28_mkb_back`](../../studio/scenes/audition/index.html#c07_f28_mkb_back) | 四拍之后找回同一声闷音 | [bass_slap](../../assets/audio/sfx/sfx_bass_slap.mp3) 5.70 × 0.76 | [count_in](../../assets/audio/sfx/sfx_count_in.mp3) 3.70 × 0.21 | — |
| [`c07_f29b_p2_05`](../../studio/scenes/audition/index.html#c07_f29b_p2_05) | 先碰杯，尾巴里藏着一口脆响 | [cup_pair](../../assets/audio/sfx/sfx_cup_pair.mp3) 1.04 × 0.56 | [crisp_bite](../../assets/audio/sfx/sfx_crisp_bite.mp3) 1.79 × 0.64 | — |
| [`c07_fe_m03`](../../studio/scenes/audition/index.html#c07_fe_m03) | 袋子里两罐汽水相碰 | [can_clink](../../assets/audio/sfx/sfx_can_clink.mp3) 1.48 × 0.52 | — | — |
| [`c07_l22a_p2_03`](../../studio/scenes/audition/index.html#c07_l22a_p2_03) | 插回手柄后小声说话 | [plug](../../assets/audio/sfx/sfx_plug.mp3) 0.16 × 0.46 | — | [0.56](../../assets/audio/voice/vo_c07_l22a_p2_03.mp3) |
| [`c07_l28_mkb1`](../../studio/scenes/audition/index.html#c07_l28_mkb1) | 拍弦，有触弦声和低音余韵 | [bass_open](../../assets/audio/sfx/sfx_bass_open.mp3) 3.92 × 0.76 | — | [0.00](../../assets/audio/voice/vo_quote_c07_l28_mkb1.mp3) |
| [`c07_l28_mkb_back`](../../studio/scenes/audition/index.html#c07_l28_mkb_back) | 四拍之后接回同一声拍弦 | [bass_open](../../assets/audio/sfx/sfx_bass_open.mp3) 5.70 × 0.73 | [count_in](../../assets/audio/sfx/sfx_count_in.mp3) 3.70 × 0.21 | — |
| [`c08_d19_menu`](../../studio/scenes/audition/index.html#c08_d19_menu) | 写周六，墨在纸上洇开 | [ink](../../assets/audio/sfx/sfx_ink.mp3) 0.30 × 0.40 | — | — |
| [`c08_f_018`](../../studio/scenes/audition/index.html#c08_f_018) | 掰断半块点心 | [crisp_bite](../../assets/audio/sfx/sfx_crisp_bite.mp3) 0.47 × 0.67 | — | — |
| [`c08_l_064`](../../studio/scenes/audition/index.html#c08_l_064) | 老周撕纸 | [paper_split](../../assets/audio/sfx/sfx_paper_split.mp3) 0.70 × 0.45 | — | [1.93](../../assets/audio/voice/vo_quote_c08_l_064.mp3) |
| [`c08_n076`](../../studio/scenes/audition/index.html#c08_n076) | 回星港的字样被撕开 | [paper_tear](../../assets/audio/sfx/sfx_paper_tear.mp3) 0.40 × 0.61 | — | — |
| [`c08_n146`](../../studio/scenes/audition/index.html#c08_n146) | 半张表收进纸袋 | [paper_tear](../../assets/audio/sfx/sfx_paper_tear.mp3) 0.05 × 0.42 | — | — |
| [`c08_n170`](../../studio/scenes/audition/index.html#c08_n170) | 说完后动笔，随杯一同推过去 | [teacup](../../assets/audio/sfx/sfx_teacup.mp3) 5.65 × 0.40 | [ink](../../assets/audio/sfx/sfx_ink.mp3) 4.35 × 0.36 | [0.00](../../assets/audio/voice/vo_quote_c08_n170.mp3) |
| [`c08_n254`](../../studio/scenes/audition/index.html#c08_n254) | 铅笔绕个圈，盖住纸 | [pencil_eye](../../assets/audio/sfx/sfx_pencil_eye.mp3) 0.93 × 0.45 | [paper_turn](../../assets/audio/sfx/sfx_paper_turn.mp3) 2.74 × 0.40 | — |
| [`c09_d19_pair1`](../../studio/scenes/audition/index.html#c09_d19_pair1) | 滑了一笔，顺手画成眼睛 | [pencil_eye](../../assets/audio/sfx/sfx_pencil_eye.mp3) 0.02 × 0.57 | — | — |
| [`c09_d19_pair2`](../../studio/scenes/audition/index.html#c09_d19_pair2) | 同一支笔，换另一份邀请 | [pencil_eye](../../assets/audio/sfx/sfx_pencil_eye.mp3) 0.02 × 0.57 | — | — |
| [`c09_d19_pair3`](../../studio/scenes/audition/index.html#c09_d19_pair3) | 同一支笔，第三种来路 | [pencil_eye](../../assets/audio/sfx/sfx_pencil_eye.mp3) 0.02 × 0.57 | — | — |
| [`c09_n089`](../../studio/scenes/audition/index.html#c09_n089) | 撕掉上半截才解释 | [paper_tear](../../assets/audio/sfx/sfx_paper_tear.mp3) 0.04 × 0.65 | — | [0.68](../../assets/audio/voice/vo_c09_n089.mp3) |
| [`c09_n142`](../../studio/scenes/audition/index.html#c09_n142) | 撕下空白格，画热饮 | [paper_split](../../assets/audio/sfx/sfx_paper_split.mp3) 0.05 × 0.43 | [pencil_eye](../../assets/audio/sfx/sfx_pencil_eye.mp3) 0.49 × 0.55 | — |
| [`c09_n334`](../../studio/scenes/audition/index.html#c09_n334) | 赶紧拉好拉链，下一句才出声 | [zip_quick](../../assets/audio/sfx/sfx_zip_quick.mp3) 1.68 × 0.64 | — | [0.00](../../assets/audio/voice/vo_c09_n334.mp3) |
| [`c09_n439_two`](../../studio/scenes/audition/index.html#c09_n439_two) | 递回笔，笔帽扣好 | [cap_open](../../assets/audio/sfx/sfx_cap_open.mp3) 1.07 × 0.51 | — | — |
| [`c09_n490`](../../studio/scenes/audition/index.html#c09_n490) | 沿虚线撕回执 | [paper_split](../../assets/audio/sfx/sfx_paper_split.mp3) 2.07 × 0.44 | — | — |
| [`c09_n514`](../../studio/scenes/audition/index.html#c09_n514) | 截下时间 | [shutter_click](../../assets/audio/sfx/sfx_shutter_click.mp3) 0.03 × 0.40 | — | — |
| [`c09_n556`](../../studio/scenes/audition/index.html#c09_n556) | 拆线时把线头递到眼前 | [wool](../../assets/audio/sfx/sfx_wool.mp3) 3.02 × 0.40 | — | [0.00](../../assets/audio/voice/vo_c09_n556.mp3) |
| [`c09_n688_crack`](../../studio/scenes/audition/index.html#c09_n688_crack) | 手里一捏就开 | [nut_pop](../../assets/audio/sfx/sfx_nut_pop.mp3) 0.06 × 0.34 | — | [0.52](../../assets/audio/voice/vo_c09_n688_crack.mp3) |
| [`c09_n688_nuts`](../../studio/scenes/audition/index.html#c09_n688_nuts) | 在身后听见开口 | [nut_split](../../assets/audio/sfx/sfx_nut_split.mp3) 0.85 × 0.38 | — | — |
| [`c09_n705`](../../studio/scenes/audition/index.html#c09_n705) | 一口气拉上拉链 | [zip_close](../../assets/audio/sfx/sfx_zip_close.mp3) 0.03 × 0.61 | — | — |
| [`c09_n706`](../../studio/scenes/audition/index.html#c09_n706) | 轻点和完了之间碎开 | [nut_split](../../assets/audio/sfx/sfx_nut_split.mp3) 0.59 × 0.77 | — | [0.00](../../assets/audio/voice/vo_c09_n706.mp3) |
| [`c09_n807`](../../studio/scenes/audition/index.html#c09_n807) | 装回肩键，一下回弹 | [pad_spring](../../assets/audio/sfx/sfx_pad_spring.mp3) 0.89 × 0.63 | — | — |
| [`c09_n813`](../../studio/scenes/audition/index.html#c09_n813) | 把收据背面分成两半 | [paper_tear](../../assets/audio/sfx/sfx_paper_tear.mp3) 0.97 × 0.34 | — | — |
| [`c09_n824`](../../studio/scenes/audition/index.html#c09_n824) | 隔着电话还在画 | [pencil_draw](../../assets/audio/sfx/sfx_pencil_draw.mp3) 0.85 × 0.48 | — | — |
| [`c09_n864`](../../studio/scenes/audition/index.html#c09_n864) | 章干了才往衣服里揣 | [zip_close](../../assets/audio/sfx/sfx_zip_close.mp3) 1.42 × 0.59 | — | — |
| [`c10_end1_06`](../../studio/scenes/audition/index.html#c10_end1_06) | 说完想去，自己按回车 | [key_click](../../assets/audio/sfx/sfx_key_click.mp3) 1.98 × 0.52 | — | [1.18](../../assets/audio/voice/vo_quote_c10_end1_06.mp3) |
| [`c10_end1_15`](../../studio/scenes/audition/index.html#c10_end1_15) | 书收好，临走一句，门合上 | [zip_close](../../assets/audio/sfx/sfx_zip_close.mp3) 0.10 × 0.54 | [door_soft](../../assets/audio/sfx/sfx_door_soft.mp3) 2.76 × 0.23 | [0.82](../../assets/audio/voice/vo_quote_c10_end1_15.mp3) |
| [`c10_s09a_03`](../../studio/scenes/audition/index.html#c10_s09a_03) | 撕块纸包装揣进兜里 | [paper_split](../../assets/audio/sfx/sfx_paper_split.mp3) 0.83 × 0.38 | — | — |
| [`c10_s10_04`](../../studio/scenes/audition/index.html#c10_s10_04) | 长凳上撕便笺 | [paper_split](../../assets/audio/sfx/sfx_paper_split.mp3) 0.85 × 0.38 | — | — |
| [`c10_s15y_03`](../../studio/scenes/audition/index.html#c10_s15y_03) | 见到绿灯后复供 | [switch_off](../../assets/audio/sfx/sfx_switch_off.mp3) 0.37 × 0.54 | — | — |

## 复核

`node tools/web/paths.mjs` 对照演出表、背景、原剧本提示、复供前后两条支路。用代表性的默认混音听了坐椅、拍照、栗子、试茶、路口、海边、碰杯、手柄、贝斯、端茶及临行。另以 `node tools/web-staging/check-timing.mjs` 运行 Chrome 的 Web Audio 与本地媒体，检查整份有语音停顿的 385 拍的音轨起点、句末、跳过和重听。布擦镜头一段按真实播放进度查暂停与恢复，路口还检查七、六两处停字、瞬显、关效果、车声渐变及前后是否同一播放器。测试未穷举所有音量、所有循环相位或所有播放设备。
