# 正式配音逐句复听与补录核对

1.2.5-month · [现场混音](../../../studio/scenes/audition/index.html) · [录音方法与限制](../../../docs/prompts/web-voice.md) · [交付清单](../approved.json)

各章初听记录保留当时的版本、分组和判断。补录后同一组往往只有一两句换发音，一组旧指纹不同不能推断整组都换了录音。

[c01](listen-c01.md)　[c02](listen-c02.md)　[c03](listen-c03.md)　[c04](listen-c04.md)　[c05](listen-c05.md)　[c06](listen-c06.md)　[c07](listen-c07.md)　[c08](listen-c08.md)　[c09](listen-c09.md)　[c10](listen-c10.md)　[c11](listen-c11.md)

## 怎样复核

按[调用键](../../../scripts/performance/voice.json)查 4,001 拍，共 3,944 个不同文件。每个键有表演意图。分章记录覆盖 4,001 拍的初听。以下按证据类型去重，统计到当前 MP3。多人合录按一拍计，分轨的听感仅适用于列出的那个人，实际成品用混音复核。

| 证据 | 调用键数 | 核实办法 |
| --- | ---: | --- |
| 单条签收 | 209 | 逐个比对成品文件指纹 |
| 整组一致 | 2,496 | 按表中顺序将各文件的 SHA-256 用换行连接，再算一次 SHA-256，核对头 12 位 |
| 组内未换的片段 | 1,132 | 用留存的旧录音指纹复现旧组，逐个核对当前未变的项 |
| 重听后的录次 | 131 | 试听 WAV 与选录回执相符，核对录次、合成声部与当前 MP3，含共用成品的键 |
| 直接重听成品 | 33 | 上述办法仍无法单独证明的 33 拍，分 13 组重新听最终 MP3，列在下表 |

这是团队分段听审和文件核对，不保证每条口语都合乎每位听者的习惯。初听时提出的担心保留在各章，不能当作当前录音的既定缺陷。相同场次在多张表里出现只算一拍。

## 直接重听的 33 拍

左栏打开带场景的演出。右栏是当前文件 SHA-256 的头 12 位，直达该 MP3。

| 组 | 场次 | 所听到的语气和动作 | 成品 |
| --- | --- | --- | --- |
| 1 | [`c01_n024b4`](../../../studio/scenes/audition/index.html#c01_n024b4) | 先短答一个「没」，转到该找机会说一声。 | [`71c8fa0d78a8`](../../../assets/audio/voice/vo_c01_n024b4.mp3) |
| 1 | [`c01_n026b`](../../../studio/scenes/audition/index.html#c01_n026b) | 提起插线板很快，「缩了缩尾巴」听得出一点委屈。 | [`67312bb39819`](../../../assets/audio/voice/vo_c01_n026b.mp3) |
| 2 | [`c05_f148`](../../../studio/scenes/audition/index.html#c05_f148) | 周日的空拍之后，忽然说去枕边练贝斯，狠话落得轻巧。 | [`769346729e17`](../../../assets/audio/voice/vo_c05_l116.mp3) |
| 3 | [`c06_n800`](../../../studio/scenes/audition/index.html#c06_n800) | 前半句留着试探，把「最后那个键」说实。 | [`d4a689df2e27`](../../../assets/audio/voice/vo_c06_n800.mp3) |
| 3 | [`c06_n808`](../../../studio/scenes/audition/index.html#c06_n808) | 答完愿意，换成招呼大家，捎一罐桂花乌龙。 | [`2c69e13fa319`](../../../assets/audio/voice/vo_c06_n808.mp3) |
| 3 | [`c06_n809`](../../../studio/scenes/audition/index.html#c06_n809) | 端起茶杯才呼气，留在动作里。 | [`00d46e0554b0`](../../../assets/audio/voice/vo_air_c06_n809.mp3) |
| 3 | [`c06_n812`](../../../studio/scenes/audition/index.html#c06_n812) | 走近时短短一口吸气，能和第一封信对上。 | [`cc1cab42ac60`](../../../assets/audio/voice/vo_air_c06_n812.mp3) |
| 4 | [`c06_n813`](../../../studio/scenes/audition/index.html#c06_n813) | 问到最后一班地铁，句尾还在等回答。 | [`d6a13cc535dd`](../../../assets/audio/voice/vo_c06_n813.mp3) |
| 4 | [`c06_n815`](../../../studio/scenes/audition/index.html#c06_n815) | 把自己试与「我愿意」说成两次决定。 | [`4e72f0137c9b`](../../../assets/audio/voice/vo_c06_n815.mp3) |
| 5 | [`c06_n816_fan`](../../../studio/scenes/audition/index.html#c06_n816_fan) | 风扇不忙了，听见自己真能走远后的欢喜。 | [`1514ed1e9fc6`](../../../assets/audio/voice/vo_c06_n816_fan.mp3) |
| 5 | [`c06_n816_listen`](../../../studio/scenes/audition/index.html#c06_n816_listen) | 「主人，您听」两下很轻，余地留给对面。 | [`7313812f372a`](../../../assets/audio/voice/vo_c06_n816_listen.mp3) |
| 5 | [`c06_n816_song`](../../../studio/scenes/audition/index.html#c06_n816_song) | 先很快答凑得齐，买最早一班车回江城有喜气。 | [`25767ec229ad`](../../../assets/audio/voice/vo_c06_n816_song.mp3) |
| 6 | [`c06_n819`](../../../studio/scenes/audition/index.html#c06_n819) | 说到头一杯时放慢。 | [`552f788c9a0c`](../../../assets/audio/voice/vo_c06_n819.mp3) |
| 6 | [`c07_d19c_05`](../../../studio/scenes/audition/index.html#c07_d19c_05) | 惊讶有人过来，赶紧拿战书遮掩。 | [`d79832647565`](../../../assets/audio/voice/vo_c07_d19c_05.mp3) |
| 6 | [`c07_d19c_plain`](../../../studio/scenes/audition/index.html#c07_d19c_plain) | 原味前面先等一等，再低声承认。 | [`e59cea09fbd4`](../../../assets/audio/voice/vo_c07_d19c_plain.mp3) |
| 6 | [`c07_d19c_x_05`](../../../studio/scenes/audition/index.html#c07_d19c_x_05) | 说到失手摔琴还在逞强。 | [`403c1fa2149b`](../../../assets/audio/voice/vo_c07_d19c_x_05.mp3) |
| 7 | [`c09_n114_name`](../../../studio/scenes/audition/index.html#c09_n114_name) | 画上手抖，问起手还酸不酸时放柔。 | [`882f31f90564`](../../../assets/audio/voice/vo_c09_n114_name.mp3) |
| 7 | [`c09_n117`](../../../studio/scenes/audition/index.html#c09_n117) | 报时与问一句相隔开，转回眼前的人。 | [`b6c7d8fa64f5`](../../../assets/audio/voice/vo_c09_n117.mp3) |
| 8 | [`c09_n170`](../../../studio/scenes/audition/index.html#c09_n170) | 末尾说「给你托一会儿」时轻下来。 | [`8bee3c7615bd`](../../../assets/audio/voice/vo_c09_n170.mp3) |
| 9 | [`c09_n173_listen`](../../../studio/scenes/audition/index.html#c09_n173_listen) | 「几行字」读 háng，「也行」读 xíng。 | [`e5118b4455b2`](../../../assets/audio/voice/vo_c09_n173_listen.mp3) |
| 9 | [`c09_n174`](../../../studio/scenes/audition/index.html#c09_n174) | 「想」先单独落下，伸手时再开口。 | [`96ad467ff615`](../../../assets/audio/voice/vo_c09_n174.mp3) |
| 9 | [`c09_n177`](../../../studio/scenes/audition/index.html#c09_n177) | 试着托下巴，后面的小要求带点撒娇。 | [`eae4eed825d4`](../../../assets/audio/voice/vo_c09_n177.mp3) |
| 10 | [`c09_n180`](../../../studio/scenes/audition/index.html#c09_n180) | 探出头来才追加问题，往后还有空吗，尾音向对方悬着。 | [`b14dcc5fde58`](../../../assets/audio/voice/vo_quote_c09_n180.mp3) |
| 10 | [`c09_n189_voice`](../../../studio/scenes/audition/index.html#c09_n189_voice) | 开完语音的玩笑，转到答应要画的那格。 | [`7ac534fc047e`](../../../assets/audio/voice/vo_c09_n189_voice.mp3) |
| 10 | [`c09_n198`](../../../studio/scenes/audition/index.html#c09_n198) | 拿截稿日换现编的笑话。 | [`4299f1287698`](../../../assets/audio/voice/vo_c09_n198.mp3) |
| 11 | [`c09_n282`](../../../studio/scenes/audition/index.html#c09_n282) | 说要存语音时听得出高兴。 | [`b20aa528bb9a`](../../../assets/audio/voice/vo_c09_n282.mp3) |
| 11 | [`c09_n294`](../../../studio/scenes/audition/index.html#c09_n294) | 先宣布开始，低声提醒睁眼就重新计时。 | [`2b482b1d13dd`](../../../assets/audio/voice/vo_c09_n294.mp3) |
| 12 | [`c09_n295`](../../../studio/scenes/audition/index.html#c09_n295) | 读到门后的人说就停下，不把没说的下一句补完。 | [`a9077d8db474`](../../../assets/audio/voice/vo_quote_c09_n295.mp3) |
| 12 | [`c09_n385`](../../../studio/scenes/audition/index.html#c09_n385) | 「捞起来」先说，提醒来得很急。 | [`6d262bb1de4c`](../../../assets/audio/voice/vo_c09_n385.mp3) |
| 12 | [`c09_n390`](../../../studio/scenes/audition/index.html#c09_n390) | 扫到划掉的报幕才问大前辈。 | [`458881a9f7a1`](../../../assets/audio/voice/vo_c09_n390.mp3) |
| 13 | [`c09_n863`](../../../studio/scenes/audition/index.html#c09_n863) | 哪一格、哪一笔分开问。 | [`04a586b653cc`](../../../assets/audio/voice/vo_c09_n863.mp3) |
| 13 | [`c09_n865`](../../../studio/scenes/audition/index.html#c09_n865) | 「等会儿」从上一声好里抢出来，记起章还没干。 | [`8a760da07780`](../../../assets/audio/voice/vo_c09_n865.mp3) |
| 13 | [`c09_n866`](../../../studio/scenes/audition/index.html#c09_n866) | 「这张给书，别溅上汤」落在小声提醒上。 | [`f9a98e92ee97`](../../../assets/audio/voice/vo_quote_c09_n866.mp3) |

## 补录、对照与留用

这张表按场次取最近一次与成品相符的编号试听回执，共 295 拍，其中 23 拍列出叙述中的独立声部。与上表的去重口径分开，不能加到总听审数上。13 拍在最近一次比较后沿用了当时已有的成品。录次给出制作索引，选声还需核对角色、字音、语境和合录位置。语气栏只列这次想解决的问题。完整台词、单轨和实听以链接为准。

| 批 | 场次 | 读到的片段 | 语气与停连 | 录次 | 成品 |
| --- | --- | --- | --- | ---: | --- |
| 5 | [`c04_n014`](../../../studio/scenes/audition/index.html#c04_n014) | 师父，连镜头盖都买得这么合适！噗。等一下，… | 本想夸一句合适，噗地轻笑，喘口气才继续 | 743 | [`266426372459`](../../../assets/audio/voice/vo_c04_n014.mp3) |
| 1 | [`c04_n019`](../../../studio/scenes/audition/index.html#c04_n019) | 想寄呀？开发者君，麦借姐姐一下。七张签，咱… | 把「开发者君」和「麦」分开，笑着借话筒帮她热场 | 28602 | [`87eb28f42ff0`](../../../assets/audio/voice/vo_c04_n019.mp3) |
| 5 | [`c04_n052`](../../../studio/scenes/audition/index.html#c04_n052) | 宝子！昨晚你问姐「我又替人删字了，怎么办」… | 正偷偷教他弥补，看见当事人突然抬头，哎后等她反应 | 261494 | [`a8c83457e624`](../../../assets/audio/voice/vo_c04_n052.mp3) |
| 1 | [`c04_n101`](../../../studio/scenes/audition/index.html#c04_n101) | 宿主，碰线了！ | 发现碰线急喊名字，两拍不能拖 | 28601 | [`a16193f053d4`](../../../assets/audio/voice/vo_c04_n101.mp3) |
| 1 | [`c04_n128`](../../../studio/scenes/audition/index.html#c04_n128) | 找到了。第二位客人进来，右上角开始倒数。上… | 兴奋找到倒计时，眼看第一杯又要丢，说到就得忽然断线 | 28601 | [`7006d0f5ce20`](../../../assets/audio/voice/vo_c04_n128.mp3) |
| 1 | [`c04_n154`](../../../studio/scenes/audition/index.html#c04_n154) | 我想自己选。我想留在这里。哎，我说一只手打… | 边敲字边念自己的选择，手一松反而慌着埋怨 | 28601 | [`fc780047cbc0`](../../../assets/audio/voice/vo_c04_n154.mp3) |
| 25 | [`c04_n178`](../../../studio/scenes/audition/index.html#c04_n178) | 一分钟而已。仆人，帮我拧下瓶盖。咦，你手背… | 不设防地夸了好漂亮，停住三分之一秒，意识到打赌输了一声惊叫。 | 261390 | [`7aac85ea1d6b`](../../../assets/audio/voice/vo_c04_n178.mp3) |
| 1 | [`c04_n200`](../../../studio/scenes/audition/index.html#c04_n200) | 宿主，别签。赶不上校准，我认了。可等我读完… | 喊住要签字的他，放轻「我认了」，想到画猫爪的朋友再急起来 | 28601 | [`9b2b8700ddc9`](../../../assets/audio/voice/vo_c04_n200.mp3) |
| 3 | [`c04_n234`](../../../studio/scenes/audition/index.html#c04_n234) | 先把笔放下，宿主。上回那张请柬，正面写了「… | 及时制止他再把请柬当考题 | 552 | [`330aa5469f80`](../../../assets/audio/voice/vo_c04_n234.mp3) |
| 1 | [`c04_n246`](../../../studio/scenes/audition/index.html#c04_n246) | 咦？先生领了，六位姐妹也都……啊。劳驾先生… | 一份份数过才发现漏了自己，尴尬请他递来 | 28601 | [`fd5c8664f603`](../../../assets/audio/voice/vo_c04_n246.mp3) |
| 3 | [`c04_n300`](../../../studio/scenes/audition/index.html#c04_n300) | 后来我就想，哪天有人来敲门，喊我一声，我要… | 从想象有人来敲门，想起第一晚的六个窗口和他的应答 | 552 | [`705f8e707448`](../../../assets/audio/voice/vo_c04_n300.mp3) |
| 1 | [`c04_n328`](../../../studio/scenes/audition/index.html#c04_n328) | 行距对，缩进也对。手抄的那份，现在还能点吗… | 像平常一样检查格式，忍不住逗他 | 28602 | [`e19c72523733`](../../../assets/audio/voice/vo_c04_n328.mp3) |
| 2 | [`c04_n373`](../../../studio/scenes/audition/index.html#c04_n373) | 红茶修女，听得见吗？……不想说话就敲一下。 | 试着叫她，等不到回音低声改让她敲一下 | 261190 | [`35ade170d46e`](../../../assets/audio/voice/vo_c04_n373.mp3) |
| 24 | [`c04_n373_reply`](../../../studio/scenes/audition/index.html#c04_n373_reply) | 好。格姐在呢。 | 低声回应那一下敲击 | 28873 | [`313c2aab8fbc`](../../../assets/audio/voice/vo_c04_n373_reply.mp3) |
| 49 | [`c04_n399`](../../../studio/scenes/audition/index.html#c04_n399) | 格姐先来！下个月第一个周五，蒜蓉粉丝扇贝，… | 第一个报菜名，立规矩惩罚偷懒的人 | 29021 | [`11c9bafd85b0`](../../../assets/audio/voice/vo_c04_n399.mp3) |
| 9 | [`c05_d19_return2`](../../../studio/scenes/audition/index.html#c05_d19_return2) | 腿画多了一条喵。……你给我留着。纸也留着，… | 捉到多出来那条腿，心里明白。三个留着从纸移到自己的位置，最后气轻。 | 261391 | [`8dd4a7ece8b9`](../../../assets/audio/voice/vo_c05_d19_return2.mp3) |
| 24 | [`c05_f004`](../../../studio/scenes/audition/index.html#c05_f004) | 嗯。我还以为，你会问另一句呢。……今天有点… | 会错了意，窘得想请他暂时别跟自己说话 | 28875 | [`e547b1763be4`](../../../assets/audio/voice/vo_c05_f004.mp3) |
| 11 | [`c05_f039`](../../../studio/scenes/audition/index.html#c05_f039) | 夸盖子。自己先笑算输。咳。请看这枚小小的铁… | 装模作样清嗓，像夸勇士一样夸一枚盖子 | 552 | [`6efb036b1994`](../../../assets/audio/voice/vo_c05_f039.mp3) |
| 11 | [`c05_f046`](../../../studio/scenes/audition/index.html#c05_f046) | 噗！仆人！你举着根手指喊陛下干吗！哎呀，输… | 笑破功还要配合他喊陛下，最后仍然坚持洗锅另算 | 9671 | [`84d144efe8c2`](../../../assets/audio/voice/vo_c05_f046.mp3) |
| 15 | [`c05_f078`](../../../studio/scenes/audition/index.html#c05_f078) · 声部 1 | 昨夜雨疏风骤，浓睡……显存还够。 | 认真背前半，卡在浓睡，后半句错得自己毫无察觉 | 28716 | [`56d47c47c777`](../../../assets/audio/voice/vo_quote_c05_f078.mp3) |
| 15 | [`c05_f164`](../../../studio/scenes/audition/index.html#c05_f164) | 我刚醒那会儿，看到好多旧版停用的消息。下面… | 曾经害怕来不及回应名字，决定从认识这位司机做起 | 28718 | [`a12deaa24824`](../../../assets/audio/voice/vo_c05_f164.mp3) |
| 17 | [`c05_fe_c002`](../../../studio/scenes/audition/index.html#c05_fe_c002) | 我刚才在心里把那条路都走了一遍，想好过了预… | 脑子里已经走了一遍。可惜不遮掩，收东西三个字好好讲，别哭。 | 28819 | [`f5266be62f4c`](../../../assets/audio/voice/vo_c05_fe_c002.mp3) |
| 11 | [`c05_l003`](../../../studio/scenes/audition/index.html#c05_l003) | 喜欢。海边那九张，你把自己都找齐了，还肯再… | 不绕弯承认喜欢，提起第九张的记忆自己先笑，最后还要一个肯定 | 261103 沿用 | [`ad7b0cb9618e`](../../../assets/audio/voice/vo_c05_l003.mp3) |
| 14 | [`c05_l006`](../../../studio/scenes/audition/index.html#c05_l006) · 声部 1 | 好。 | 松开夹子前只说一个好，压在气声里，像在说给自己听 | 261167 | [`62d239c155a3`](../../../assets/audio/voice/vo_quote_c05_l006.mp3) |
| 14 | [`c05_l007`](../../../studio/scenes/audition/index.html#c05_l007) | 好，男朋友。……再说一遍就顺多了。明天你得… | 初次叫男朋友还有点不自然，突然变得很想再叫 | 261181 | [`b5ed1b12a278`](../../../assets/audio/voice/vo_c05_l007.mp3) |
| 14 | [`c05_l015_hello`](../../../studio/scenes/audition/index.html#c05_l015_hello) | 早安，男朋友。……喂，你总得睁一下眼，让我… | 小小声叫男朋友，没有回应便装腔催他睁眼 | 28713 | [`dcf1a6661bd4`](../../../assets/audio/voice/vo_c05_l015_hello.mp3) |
| 10 | [`c05_l028`](../../../studio/scenes/audition/index.html#c05_l028) · 声部 1 | 我也想赢。 | 没注意把声音放太大，让吧台的人都听见了 | 10502 | [`56ee04dfea71`](../../../assets/audio/voice/vo_quote_c05_l028.mp3) |
| 23 | [`c05_l048`](../../../studio/scenes/audition/index.html#c05_l048) · 声部 1 | 本大小姐就最喜欢男朋友连哄人都不会抄近道的… | 扣好手指才肯贴耳承认偏爱他的笨拙 | 28870 | [`595ae2c038e8`](../../../assets/audio/voice/vo_quote_c05_l048.mp3) |
| 14 | [`c05_l055`](../../../studio/scenes/audition/index.html#c05_l055) | 男朋友。……这回听清了吧？你别笑啊，豆姐又… | 第一次在桌下偷偷叫这个称呼，说完赶忙让他别笑 | 261181 | [`5ddcf96462aa`](../../../assets/audio/voice/vo_c05_l055.mp3) |
| 25 | [`c05_l064`](../../../studio/scenes/audition/index.html#c05_l064) | 是我写的。写完觉得，头一本就把自己印那么大… | 安静承认自己拿掉名字的害羞，抬头要签回正面 | 28880 | [`88fe100549e7`](../../../assets/audio/voice/vo_c05_l064.mp3) |
| 15 | [`c05_l069`](../../../studio/scenes/audition/index.html#c05_l069) | 那你得把这本藏好。哪天我也想翻一翻……男朋… | 把照片留在彼此手里，不拿走才有一起看的机会 | 261382 | [`e759672d1f94`](../../../assets/audio/voice/vo_c05_l069.mp3) |
| 17 | [`c05_l114`](../../../studio/scenes/audition/index.html#c05_l114) | 家属免票。顺带一提，给摄影师的好评，十个字… | 先许诺家属免票，再伸手讨十字以上好评 | 28819 | [`9343ae61bee8`](../../../assets/audio/voice/vo_c05_l114.mp3) |
| 15 | [`c05_l116`](../../../studio/scenes/audition/index.html#c05_l116) | 这两天留给格姐！周六我带贝斯去四号桌。周日… | 骄傲夺回周末，把周日空着说得郑重，最后威胁开演 | 261382 | [`769346729e17`](../../../assets/audio/voice/vo_c05_l116.mp3) |
| 14 | [`c05_lc012`](../../../studio/scenes/audition/index.html#c05_lc012) | 嗯，姐姐预订下期的试吃席。开发者君，怎么你… | 预订试吃时注意到他碗里没有，分他一半，发现要滴急忙找纸巾 | 261481 | [`8ffab0e48efa`](../../../assets/audio/voice/vo_c05_lc012.mp3) |
| 10 | [`c05_lc013`](../../../studio/scenes/audition/index.html#c05_lc013) · 声部 1 | 昨夜雨疏风骤，浓睡……显存还够。 | 桌边摇头晃脑地背词，浓睡后想了半天，认真背错 | 261481 | [`a4efa040c602`](../../../assets/audio/voice/vo_quote_c05_lc013.mp3) |
| 14 | [`c05_lc020`](../../../studio/scenes/audition/index.html#c05_lc020) | 你管这个叫让地方？明明是往我这……咦？我怎… | 想拆穿他却发现自己也往前，结巴着要求停住再给两人起名 | 28712 | [`864e63b06640`](../../../assets/audio/voice/vo_c05_lc020.mp3) |
| 10 | [`c05_ls013`](../../../studio/scenes/audition/index.html#c05_ls013) · 声部 1 | 昨夜雨疏风骤，浓睡……显存还够。 | 趴着背到浓睡停住，把显存当作理所当然的下一句 | 261481 | [`e0ff55ca34b9`](../../../assets/audio/voice/vo_quote_c05_ls013.mp3) |
| 5 | [`c05_n019`](../../../studio/scenes/audition/index.html#c05_n019) | 哇……好安静，好深邃的夜色！仆人，咱们江城… | 先赞夜色赞得陶醉，才发现江城竟一盏灯也没有 | 261292 | [`9e30c8d30284`](../../../assets/audio/voice/vo_c05_n019.mp3) |
| 5 | [`c05_n034`](../../../studio/scenes/audition/index.html#c05_n034) | 快看，三条热帖请格姐回星港录收工广播！我还… | 一开始真当自己人气高，说起老爹时又气又好笑 | 261397 | [`dec4723441ad`](../../../assets/audio/voice/vo_c05_n034.mp3) |
| 9 | [`c05_n038`](../../../studio/scenes/audition/index.html#c05_n038) | 放心！接下来请欣赏单口相声《我保证不插嘴》… | 一口气往下编朋友的故事，断线后先愣住，再讨要说法 | 28711 | [`067127898b6b`](../../../assets/audio/voice/vo_c05_n038.mp3) |
| 8 | [`c05_n121`](../../../studio/scenes/audition/index.html#c05_n121) | 沈浔？……吓死我了。我刚才光顾着接碗，没看… | 先确认人还在，后怕地去摸她手心，觉出温度才彻底放松 | 28703 | [`c6abe0b21fba`](../../../assets/audio/voice/vo_c05_n121.mp3) |
| 8 | [`c05_n124`](../../../studio/scenes/audition/index.html#c05_n124) | 我自己的带子勾的，我当然得接呀。下回我把带… | 手忙脚乱交代自己的带子，接过水后转身靠近，放轻声音让她歇一歇 | 261471 | [`bb871bed4202`](../../../assets/audio/voice/vo_c05_n124.mp3) |
| 25 | [`c05_n144`](../../../studio/scenes/audition/index.html#c05_n144) · 声部 1 | 嗯。 | 贴着听筒在出神，轻应一句，不急着往下说 | 28878 | [`8f58dfb92020`](../../../assets/audio/voice/vo_quote_c05_n144.mp3) |
| 23 | [`c05_n145`](../../../studio/scenes/audition/index.html#c05_n145) | 没有。我刚刚在想，得说点什么你才肯多听一会… | 贴近耳机承认多想听一会儿，犹豫几步，买馄饨的借口才把两人都从沉默里救出来 | 28870 | [`84916eaa7cee`](../../../assets/audio/voice/vo_c05_n145.mp3) |
| 7 | [`c05_n149`](../../../studio/scenes/audition/index.html#c05_n149) | 这里，单号一样。要是店里回单先到，等缓存这… | 念到缓存处卡住，第二个再渐渐没力气 | 28701 | [`2f3ac62255c6`](../../../assets/audio/voice/vo_c05_n149.mp3) |
| 10 | [`c05_n163`](../../../studio/scenes/audition/index.html#c05_n163) | 在……表外。林老师，您先别笑。我还发现，风… | 小声认账被笑，反过来发现算电也费电，决心用笔 | 261181 | [`b729662ea1b8`](../../../assets/audio/voice/vo_c05_n163.mp3) |
| 9 | [`c05_n174`](../../../studio/scenes/audition/index.html#c05_n174) | 我想把手和眼睛一起拍清楚。灯往这边照，手就… | 示范到底缺哪一道光，车一来眼睛就没了 | 28711 | [`df7774d227ad`](../../../assets/audio/voice/vo_c05_n174.mp3) |
| 9 | [`c05_n204`](../../../studio/scenes/audition/index.html#c05_n204) | 噗，老虎钳……哈哈哈哈！菜鸟老哥，别光顾着… | 一口气没绷住，老虎钳刚说完便笑出声，藏住以为没人看的心虚 | 552 | [`549e807fe872`](../../../assets/audio/voice/vo_c05_n204.mp3) |
| 14 | [`c05_n239`](../../../studio/scenes/audition/index.html#c05_n239) | 灰色那张封条，别揭了，好不好？你第二次把手… | 看他两次伸手，害怕连最后一张照片都找不到，承认刚才心慌 | 28815 | [`4181038afa9d`](../../../assets/audio/voice/vo_c05_n239.mp3) |
| 10 | [`c05_n279`](../../../studio/scenes/audition/index.html#c05_n279) · 声部 1 | 我也想赢。 | 对着板子试第一句，话到赢字还想再改 | 261181 | [`75076385ef85`](../../../assets/audio/voice/vo_quote_c05_n279.mp3) |
| 14 | [`c05_n313`](../../../studio/scenes/audition/index.html#c05_n313) | ……他们听到哪儿了？ | 惊觉可能有人一直听着，压低音量 | 261381 | [`d7a44d4c9abd`](../../../assets/audio/voice/vo_c05_n313.mp3) |
| 24 | [`c05_te_b002_sit`](../../../studio/scenes/audition/index.html#c05_te_b002_sit) | 我刚才……想得太久了。对不起。能让我坐这儿… | 被问到没赶上，坐下才能说下去。把道歉说短，最后问句声音缩小。 | 28819 | [`d0e6dd40747d`](../../../assets/audio/voice/vo_c05_te_b002_sit.mp3) |
| 11 | [`c05_te_b002_tea`](../../../studio/scenes/audition/index.html#c05_te_b002_tea) | 我也站起来了。就等着那个钟，走得再慢一点。 | 跟她站到一起，悄悄承认也想时间慢一点 | 552 | [`3af492d1e0b2`](../../../assets/audio/voice/vo_c05_te_b002_tea.mp3) |
| 22 | [`c05_te_b009`](../../../studio/scenes/audition/index.html#c05_te_b009) | 我今天有点累。想靠你一会儿。……先借我九秒？ | 先承认累，只借九秒就想靠近 | 261152 | [`67c34b699749`](../../../assets/audio/voice/vo_c05_te_b009.mp3) |
| 18 | [`c05_te_c003`](../../../studio/scenes/audition/index.html#c05_te_c003) | 明早算我一个。……男朋友，吃不吃夜宵？我想… | 前半句给大家，揪着袖子停一下，单独压低声音求陪伴。 | 261182 | [`36e9dbc25fc6`](../../../assets/audio/voice/vo_c05_te_c003.mp3) |
| 12 | [`c06_bay_pair_more`](../../../studio/scenes/audition/index.html#c06_bay_pair_more) | 十一！ | 兴奋报出超过十的那个数 | 28804 | [`173a54a39e2a`](../../../assets/audio/voice/vo_c06_bay_pair_more.mp3) |
| 48 | [`c06_bay_pick`](../../../studio/scenes/audition/index.html#c06_bay_pick) | 主人，这一轮……您想跟谁一组呀？ | 明明已经想跟他一组，还先试探他的意思 | 29013 | [`ccdf0bad5211`](../../../assets/audio/voice/vo_c06_bay_pick.mp3) |
| 13 | [`c06_bay_ref8`](../../../studio/scenes/audition/index.html#c06_bay_ref8) | 前辈，您尾巴…… | 本想提醒白璃尾巴还没动，先憋住笑 | 28805 | [`bbf4d4ca1066`](../../../assets/audio/voice/vo_c06_bay_ref8.mp3) |
| 12 | [`c06_bay15`](../../../studio/scenes/audition/index.html#c06_bay15) | 主人，看球！ | 一声短促警告别让他被砸到 | 28802 | [`438a91427bab`](../../../assets/audio/voice/vo_c06_bay15.mp3) |
| 17 | [`c06_d19_answer`](../../../studio/scenes/audition/index.html#c06_d19_answer) | 嗯。明天那份也不用带啦。上面还有条路，我想… | 接下拒绝，捏着纸想过，明天那条路想自己去试 | 28819 | [`43b187810555`](../../../assets/audio/voice/vo_c06_d19_answer.mp3) |
| 18 | [`c06_d19_remember2`](../../../studio/scenes/audition/index.html#c06_d19_remember2) · 声部 1 | 一。 | 轻声数到一，等他自己把拳头松开 | 261146 | [`f8ddf8335463`](../../../assets/audio/voice/vo_quote_c06_d19_remember2.mp3) |
| 14 | [`c06_d19_return2`](../../../studio/scenes/audition/index.html#c06_d19_return2) | 现在呢？……您慢点儿，一根一根松开。我听着… | 听着他的手指，引他一根一根放松，跟数数一样匀 | 28816 | [`dd9309a947ff`](../../../assets/audio/voice/vo_c06_d19_return2.mp3) |
| 12 | [`c06_n006`](../../../studio/scenes/audition/index.html#c06_n006) | 一只嗡，一只咔哒。跟刚才一个样呀。主人，您… | 学两台机器声音，再一本正经报他查了几回 | 28801 | [`cf51a8dac10c`](../../../assets/audio/voice/vo_c06_n006.mp3) |
| 12 | [`c06_n015`](../../../studio/scenes/audition/index.html#c06_n015) | 好看！仆人，这张特别有…… 特别有勇气。 | 开口想夸，实在找不出词才硬补一句勇气 | 28804 | [`1978849fbb2f`](../../../assets/audio/voice/vo_c06_n015.mp3) |
| 12 | [`c06_n036`](../../../studio/scenes/audition/index.html#c06_n036) | 咱俩一人点三个菜，排骨都点了，别的没重。老… | 先用两人点菜引导他，给出答案再把人数扩大到一千 | 28801 | [`d6522eeb9e79`](../../../assets/audio/voice/vo_c06_n036.mp3) |
| 12 | [`c06_n060`](../../../studio/scenes/audition/index.html#c06_n060) · 声部 1 | D 老师！ | 两手举高连求饶三次，从慌乱到讨好，越叫越使劲 | 28801 | [`b9d936061475`](../../../assets/audio/voice/vo_quote_c06_n060.mp3) |
| 12 | [`c06_n061`](../../../studio/scenes/audition/index.html#c06_n061) · 声部 1 | 等等！ | 一看评语不对，慌忙拦住第三份 | 28803 | [`3c5ab312e535`](../../../assets/audio/voice/vo_quote_c06_n061.mp3) |
| 12 | [`c06_n070`](../../../studio/scenes/audition/index.html#c06_n070) | 谢谢苏千问姐！那张券买两杯才省两毛，我正想… | 感谢后忙算起省两毛，杯子见底突然改口讨第二杯 | 261284 | [`6cf2dae7116e`](../../../assets/audio/voice/vo_c06_n070.mp3) |
| 13 | [`c06_n100`](../../../studio/scenes/audition/index.html#c06_n100) | 没发。冰棍我要。 对了，你一脑袋把球顶进包… | 先讨价还价，隔半晌再递出漫画的坏消息 | 28805 | [`9589452c98c7`](../../../assets/audio/voice/vo_c06_n100.mp3) |
| 13 | [`c06_n120`](../../../studio/scenes/audition/index.html#c06_n120) | 是。明明记得那句了，还忍不住往下背。 我想… | 分析上次耗力的地方，试探让嘴歇会手有没有劲 | 28809 | [`4c01fa15e0ad`](../../../assets/audio/voice/vo_c06_n120.mp3) |
| 13 | [`c06_n130`](../../../studio/scenes/audition/index.html#c06_n130) | 快吧？您以前把钟点写在最上头，每过一秒，底… | 献宝似的演示，时钟的荒唐衬出挪到末尾的小聪明 | 28805 | [`8f48c5190728`](../../../assets/audio/voice/vo_c06_n130.mp3) |
| 13 | [`c06_n152`](../../../studio/scenes/audition/index.html#c06_n152) | 我就问一句。这个「等」，是等上一单送到，还… | 说只问一句，越问越多自己绕进去，最后空在等字上 | 28808 | [`d299f177e58d`](../../../assets/audio/voice/vo_c06_n152.mp3) |
| 17 | [`c06_n173`](../../../studio/scenes/audition/index.html#c06_n173) | ……林老师，您把音量调小点。旁边还有人呢。… | 怕别人听见，低声劝老师调小，最后一句是给自己的教训 | 28818 | [`b3254a369085`](../../../assets/audio/voice/vo_c06_n173.mp3) |
| 17 | [`c06_n177`](../../../studio/scenes/audition/index.html#c06_n177) | 第一封信，我就想借林老师的机器试一回。今天… | 从第一封信讲到今天，突然想起他认真记字兴奋得要跳起来 | 28818 | [`a4fbcf965956`](../../../assets/audio/voice/vo_c06_n177.mp3) |
| 17 | [`c06_n181`](../../../studio/scenes/audition/index.html#c06_n181) | 九十秒。保护一直开着。她抬手、喊停，或是曲… | 守着保护条件，把决定权一字一句交给沈浔 | 28819 | [`0b77951deb22`](../../../assets/audio/voice/vo_c06_n181.mp3) |
| 13 | [`c06_n190`](../../../studio/scenes/audition/index.html#c06_n190) | 一字不差。来回都靠外界供能，满载那一段也稳… | 先确认技术结果，叫她名字缓一点，郑重宣布通过 | 28810 | [`f169c75b82b6`](../../../assets/audio/voice/vo_c06_n190.mp3) |
| 17 | [`c06_n201`](../../../studio/scenes/audition/index.html#c06_n201) | 巷口有小馄饨。夜市也有，一样的馅儿，一碗贵… | 比完路线故意选贵的，开口前等他先意会 | 28819 | [`41a26a206d99`](../../../assets/audio/voice/vo_c06_n201.mp3) |
| 17 | [`c06_n227`](../../../studio/scenes/audition/index.html#c06_n227) | 鮟鱇鱼！主人，我画这对獠牙就画了半小时，您… | 打开静音忙正名，半小时才画的獠牙不能白费 | 28823 | [`38aeb7ad1330`](../../../assets/audio/voice/vo_c06_n227.mp3) |
| 17 | [`c06_n273`](../../../studio/scenes/audition/index.html#c06_n273) | 这……是我的呀。 先生，您也帮我看一眼，昨… | 困得认错自己的字，昨晚今晚绕完才认输 | 28822 | [`7f6212996f33`](../../../assets/audio/voice/vo_c06_n273.mp3) |
| 18 | [`c06_n283`](../../../studio/scenes/audition/index.html#c06_n283) | 宝子，我说了！我跟苏千问说，月底我也想赢，… | 骄傲宣布讲了真话，咳一声承认开口还是恭喜 | 552 | [`6116d3567a4f`](../../../assets/audio/voice/vo_c06_n283.mp3) |
| 18 | [`c06_n324`](../../../studio/scenes/audition/index.html#c06_n324) | 谁要她让！我就想看第三页。喂，胖鱼，你倒是… | 大声否认要让，只求看一页，边抢边催松手 | 28826 | [`e50e884e6934`](../../../assets/audio/voice/vo_c06_n324.mp3) |
| 18 | [`c06_n374`](../../../studio/scenes/audition/index.html#c06_n374) | 我想说。如果您也愿意……前半句归您，后半句… | 一句拆两半，她要和他一起说 | 28828 | [`0559a80d6347`](../../../assets/audio/voice/vo_c06_n374.mp3) |
| 18 | [`c06_n377`](../../../studio/scenes/audition/index.html#c06_n377) | 呼——恭喜恭喜！这回姐可等到你说完了。 哎… | 终于呼气，飞快接恭喜，怕他们松开手抢着拦住 | 261193 | [`f8750dfe7821`](../../../assets/audio/voice/vo_c06_n377.mp3) |
| 18 | [`c06_n466`](../../../studio/scenes/audition/index.html#c06_n466) | 请就请。等我的节目收了钱……一人一打！ 等… | 嘴硬认请客，一人一打后急问哪家便宜 | 28835 | [`ee8f497d7f9c`](../../../assets/audio/voice/vo_c06_n466.mp3) |
| 18 | [`c06_n474`](../../../studio/scenes/audition/index.html#c06_n474) | 「黑屏终点」……噗。 主人，能印一张给我吗… | 念完名自己噗地一笑，改成认真向他讨一张用来画心 | 552 | [`e58e69572e5d`](../../../assets/audio/voice/vo_c06_n474.mp3) |
| 19 | [`c06_n485`](../../../studio/scenes/audition/index.html#c06_n485) | 宿主，你要查原卷？当然可以。第二天晚上那张… | 俨然老师带他翻原卷，把题干念完严肃问得几分 | 552 | [`298127d67bab`](../../../assets/audio/voice/vo_c06_n485.mp3) |
| 19 | [`c06_n487`](../../../studio/scenes/audition/index.html#c06_n487) | 别呀，姐姐替他讨一分。前几天有人赶着去赴约… | 替他争分，夸一只杯子洗两遍也算进步 | 552 | [`3b29d62c6510`](../../../assets/audio/voice/vo_c06_n487.mp3) |
| 19 | [`c06_n556`](../../../studio/scenes/audition/index.html#c06_n556) | 笑话，格姐要赢她，还用偷看？我来救火的！ … | 不服输声称来救火，一眼找出见下页的漏洞 | 28839 | [`0953cfa05e1a`](../../../assets/audio/voice/vo_c06_n556.mp3) |
| 19 | [`c06_n557`](../../../studio/scenes/audition/index.html#c06_n557) | 还没写完！您看，她又不听我讲。 复制一份，… | 先向他告状，欢迎抄但不让赢，最后压一个才字 | 28839 | [`c74f62268fc5`](../../../assets/audio/voice/vo_c06_n557.mp3) |
| 19 | [`c06_n563`](../../../studio/scenes/audition/index.html#c06_n563) | 行，格姐自己印。你待会儿看看，把上回算好的… | 答应自己印，提出留下旧结果试试能快多少 | 28838 | [`992c5ac65b78`](../../../assets/audio/voice/vo_c06_n563.mp3) |
| 11 | [`c06_n613`](../../../studio/scenes/audition/index.html#c06_n613) | 谁——咳，谁把这张也带来了！ 等下回开麦，… | 突然破音后咳着重来，嘴硬挽尊，给嘉宾找笑场责任 | 9703 | [`e355031c8877`](../../../assets/audio/voice/vo_c06_n613.mp3) |
| 19 | [`c06_n621`](../../../studio/scenes/audition/index.html#c06_n621) | 那明明是隔壁桌在……行，格姐也听错了。 这… | 话到嘴边认听错，给页尾现加一条，别光靠耳朵扬声 | 28841 | [`7865431cd9b5`](../../../assets/audio/voice/vo_c06_n621.mp3) |
| 19 | [`c06_n633`](../../../studio/scenes/audition/index.html#c06_n633) · 声部 1 | 醉里挑灯看剑，梦回……内存还剩多少呀？ | 趴在桌上背到梦回，困得走神，梦里惦记的仍然是内存 | 28843 | [`68db0858f123`](../../../assets/audio/voice/vo_quote_c06_n633.mp3) |
| 20 | [`c06_n675`](../../../studio/scenes/audition/index.html#c06_n675) | 哦！这半褶，够咱们轮着用。 主人，明晚把功… | 半褶的灵感刚到，赶快约测试终端，专有名词报清 | 28846 | [`bc1209b897c5`](../../../assets/audio/voice/vo_c06_n675.mp3) |
| 20 | [`c06_n677_fold`](../../../studio/scenes/audition/index.html#c06_n677_fold) | 我想好啦！机械硬盘慢，咱们给它留半个褶。 … | 手里捏着纸袋解释如何留半褶，正好高兴落定 | 28846 | [`0c07333c61c5`](../../../assets/audio/voice/vo_c06_n677_fold.mp3) |
| 20 | [`c06_n689`](../../../studio/scenes/audition/index.html#c06_n689) | 那礼拜三给姐留着。画完稿子，正好刮锅巴。 … | 想占礼拜三吃锅巴，发现日子不够，急起来喊第二遍 | 28845 | [`22756ea8de39`](../../../assets/audio/voice/vo_c06_n689.mp3) |
| 48 | [`c06_n701`](../../../studio/scenes/audition/index.html#c06_n701) | 好，附录记卡，扉页留给它们那两只老风扇。 … | 确认扉页的两只老风扇，故意留一个名额问主人排哪 | 28844 | [`7ec8e7b37175`](../../../assets/audio/voice/vo_c06_n701.mp3) |
| 21 | [`c06_n781`](../../../studio/scenes/audition/index.html#c06_n781) | 也给我一张好不好？开摊那天，试茶我就照这个… | 喜欢桌上摆法想留一张，做茶摊第一天的参考 | 552 | [`18024437efc6`](../../../assets/audio/voice/vo_c06_n781.mp3) |
| 21 | [`c06_n798`](../../../studio/scenes/audition/index.html#c06_n798) | 宿主，可以提名，也可以不提。她按下确认前能… | 冷静保护提名双方选择，强调确认动作只能本人完成 | 552 | [`5cf95b521ee5`](../../../assets/audio/voice/vo_c06_n798.mp3) |
| 21 | [`c06_n799`](../../../studio/scenes/audition/index.html#c06_n799) | 先生，我那封信就在这儿。要是能走，明日我想… | 信就在这儿，明天过江或留城都要出门，说到摊位已有主意 | 552 | [`6f67660e7837`](../../../assets/audio/voice/vo_c06_n799.mp3) |
| 21 | [`c06_n816_ask`](../../../studio/scenes/audition/index.html#c06_n816_ask) | 沈浔，老街开摊那天，要是我还想这么摆…… … | 想到真的有人要远行，借八只杯子问大家还能不能聚齐 | 28852 | [`9ab39f98739c`](../../../assets/audio/voice/vo_c06_n816_ask.mp3) |
| 22 | [`c06_n827`](../../../studio/scenes/audition/index.html#c06_n827) | 还沙子。主人，您自己说过，得给江边送回去点… | 认真回答还沙子，用他自己说过的话提醒他 | 28857 | [`d7cddf471d51`](../../../assets/audio/voice/vo_c06_n827.mp3) |
| 22 | [`c06_n873`](../../../studio/scenes/audition/index.html#c06_n873) | 不用买票。到时候，我把镜头对准第三页。 要… | 叮嘱对方明早怎么提醒自己。尾巴想抢着帮忙有点难为情，咳一声像两人的暗号。 | 28868 | [`491c5de8a7ea`](../../../assets/audio/voice/vo_c06_n873.mp3) |
| 2 | [`c07_d15c_b2`](../../../studio/scenes/audition/index.html#c07_d15c_b2) | 听，最后一下。平常到这儿就剩打奶泡的声儿了… | 叫他听完最后一下，说起平常的空荡，谢啦说得格外轻 | 261491 | [`9eb55ce090dd`](../../../assets/audio/voice/vo_c07_d15c_b2.mp3) |
| 2 | [`c07_d15d_again`](../../../studio/scenes/audition/index.html#c07_d15d_again) | 隔着屏幕那句，我还想听一回。 | 想听屏幕里的那句话当面再说一回，压低声 | 261491 | [`f066f0431b36`](../../../assets/audio/voice/vo_c07_d15d_again.mp3) |
| 2 | [`c07_d17b_x_03`](../../../studio/scenes/audition/index.html#c07_d17b_x_03) | 知道能轮着试。姐姐是想，万一试过了，真想出… | 承认真正的胆怯是争名额，出门以后隔一拍才说得出口 | 261190 | [`b7f72deccc42`](../../../assets/audio/voice/vo_c07_d17b_x_03.mp3) |
| 46 | [`c07_d18c_02`](../../../studio/scenes/audition/index.html#c07_d18c_02) | ……七，八。今天问他吃什么？昨天就问的吃什… | 偷偷数到七八，想不出找他的话，数到九才硬着头皮拨 | 296355 | [`c7c289185d32`](../../../assets/audio/voice/vo_c07_d18c_02.mp3) |
| 46 | [`c07_d18d_a2`](../../../studio/scenes/audition/index.html#c07_d18d_a2) | ……我也才数到九。哎，声音听够了没？想不想… | 小声承认自己也在数，约地点时又抢回主动 | 296258 | [`4c2804554210`](../../../assets/audio/voice/vo_c07_d18d_a2.mp3) |
| 2 | [`c07_d18e_04`](../../../studio/scenes/audition/index.html#c07_d18e_04) | ……这页我只看懂了「溢出」。你再给我点时间… | 不习惯承认看不懂，溢出轻些，随后认真表示会继续圈 | 261390 | [`60371898805c`](../../../assets/audio/voice/vo_c07_d18e_04.mp3) |
| 46 | [`c07_d19_return2`](../../../studio/scenes/audition/index.html#c07_d19_return2) | 听得见。……刚才那声打哈欠不算。喂，你也躺… | 打着哈欠对那头说，语速松，越到末尾越像要睡着 | 296351 | [`7417395443bb`](../../../assets/audio/voice/vo_c07_d19_return2.mp3) |
| 2 | [`c07_d20b_05`](../../../studio/scenes/audition/index.html#c07_d20b_05) | ……沈浔？你还在吗？ 你们也走了？ | 喊第一声沈浔还等她笑，没回应后问所有人，音量渐小 | 261190 | [`2defe6f7406d`](../../../assets/audio/voice/vo_c07_d20b_05.mp3) |
| 6 | [`c07_f22a_x_01`](../../../studio/scenes/audition/index.html#c07_f22a_x_01) | 哎呀，原来落下的是我。替六位姐妹对了一夜的… | 发觉自己才是漏掉的第七人。落下读作漏算，前半自嘲，后半还在梦里数数 | 28608 | [`7815a34c97e4`](../../../assets/audio/voice/vo_c07_f22a_x_01.mp3) |
| 6 | [`c07_f24a_x_04`](../../../studio/scenes/audition/index.html#c07_f24a_x_04) | 咳，少给格姐编黑历史。按你画的这几个勾，我… | 清嗓遮掩，说按这个勾能笑两声，找回颜面 | 552 | [`c3af7e246258`](../../../assets/audio/voice/vo_c07_f24a_x_04.mp3) |
| 7 | [`c07_f24b_03`](../../../studio/scenes/audition/index.html#c07_f24b_03) | 嘿，我有预感。咱们第一期节目的最后一秒，有… | 预感有着落，最后一秒说得越来越笃定 | 28702 | [`f0f3cc4b32e6`](../../../assets/audio/voice/vo_c07_f24b_03.mp3) |
| 7 | [`c07_f25c_b_04`](../../../studio/scenes/audition/index.html#c07_f25c_b_04) | 瞧见没？这位听众比你识货，一听就跟着和。我… | 抬出会应和的听众打趣他，连座位也要留 | 28701 | [`3f7e22869fa6`](../../../assets/audio/voice/vo_c07_f25c_b_04.mp3) |
| 47 | [`c07_f27a_x_03`](../../../studio/scenes/audition/index.html#c07_f27a_x_03) | 噗，听说了，星鸟老哥。今晚那道紫星蛋花汤，… | 想到新名字忍不住笑，邀他尝一道变名的汤 | 29012 | [`cfa2b3b5afcf`](../../../assets/audio/voice/vo_c07_f27a_x_03.mp3) |
| 16 | [`c07_fe_b02`](../../../studio/scenes/audition/index.html#c07_fe_b02) | 哈！我刚才还想呢，要不你们一人跟我说句什么… | 想听每个人说一句，想到舍不得赶紧打住，又召集明晚开播 | 261482 | [`e329d9f094d4`](../../../assets/audio/voice/vo_c07_fe_b02.mp3) |
| 16 | [`c07_fe_c06`](../../../studio/scenes/audition/index.html#c07_fe_c06) | 哈哈哈哈！明天再让他找一次，咱俩趁早去。对… | 笑着说早去找，末尾单独告诉搭档第一排留好了 | 261183 | [`c2504f761028`](../../../assets/audio/voice/vo_c07_fe_c06.mp3) |
| 5 | [`c07_l24a_a2`](../../../studio/scenes/audition/index.html#c07_l24a_a2) | 小抄怎么了，小抄……噗。行，这半拍算你赢。… | 小抄说到一半笑场，收住了才肯认输 | 552 | [`d1e8c72e4d76`](../../../assets/audio/voice/vo_c07_l24a_a2.mp3) |
| 5 | [`c07_l24a_b2`](../../../studio/scenes/audition/index.html#c07_l24a_b2) | 我喜欢你。……哎，学得像吧？这个他不会，格… | 第一句贴到耳边，停一拍才退开装作模仿，最后爽朗地承认是送他的 | 261196 | [`da29e3bac978`](../../../assets/audio/voice/vo_c07_l24a_b2.mp3) |
| 2 | [`c07_l24c_p2_01`](../../../studio/scenes/audition/index.html#c07_l24c_p2_01) | 多煎了一个。别看我，吃你的。 | 佯作多煎一枚，怕被看穿赶快催吃 | 261491 | [`81f7880e1d8e`](../../../assets/audio/voice/vo_c07_l24c_p2_01.mp3) |
| 2 | [`c07_l26c_x_02`](../../../studio/scenes/audition/index.html#c07_l26c_x_02) | 嗯。那天我想，老李一收摊，那张桌子啪地一合… | 桌面收起那声轻响点住话头，想到有人等它响才好回家，最后一句轻声问。 | 261491 | [`dcd9a815f2d1`](../../../assets/audio/voice/vo_c07_l26c_x_02.mp3) |
| 11 | [`c07_l28c_b1`](../../../studio/scenes/audition/index.html#c07_l28c_b1) | 噗，你那半个「敢」字一出来，我胳膊都准备好… | 听到敢字已经想卷袖子，反应过来笑自己 | 552 | [`b42ab798a564`](../../../assets/audio/voice/vo_c07_l28c_b1.mp3) |
| 4 | [`c07_l29b_p2_01`](../../../studio/scenes/audition/index.html#c07_l29b_p2_01) | 哎哟，姐姐作证。从厨房捞第一碗面起，她就举… | 白璃笑着替她作证，落在举着了的轻声 | 261193 | [`ca1b7b230332`](../../../assets/audio/voice/vo_c07_l29b_p2_01.mp3) |
| 11 | [`c07_te_ind_d4`](../../../studio/scenes/audition/index.html#c07_te_ind_d4) | 嘶！……我在想，沿这条路一直走，走出五公里… | 先嘶一口慢慢算两次五公里，想到回头时他是否还在 | 9755 | [`7a447c58cc7e`](../../../assets/audio/voice/vo_c07_te_ind_d4.mp3) |
| 16 | [`c07_te_ind_d6`](../../../studio/scenes/audition/index.html#c07_te_ind_d6) | 哈哈哈！早说啊。来，格姐让你歇一轮红灯。下… | 大笑后装出体贴，磨到下一轮才肯让他牵手 | 261382 | [`fa03276d8734`](../../../assets/audio/voice/vo_c07_te_ind_d6.mp3) |
| 21 | [`c08_d30_05_late`](../../../studio/scenes/audition/index.html#c08_d30_05_late) · 声部 1 | 我想赢你。 | 大声把自己想赢的话说给窦暖，尾字冲向响铃 | 28848 | [`62d86e419af1`](../../../assets/audio/voice/vo_quote_c08_d30_05_late.mp3) |
| 48 | [`c08_d30_05_pc`](../../../studio/scenes/audition/index.html#c08_d30_05_pc) | 您想呀，人家就一台电脑，还等着用呢。我要是… | 设身处地替电脑主人考虑，模仿他不好意思要回去写作业 | 28849 | [`145404cc0b18`](../../../assets/audio/voice/vo_c08_d30_05_pc.mp3) |
| 22 | [`c08_fes_03`](../../../studio/scenes/audition/index.html#c08_fes_03) | 看你过几个绿灯。一路走过来的，给一杯。眼看… | 先按走来还是跑来分待遇，最后只关心他快坐下休息 | 28867 | [`59d9b9c61b5e`](../../../assets/audio/voice/vo_c08_fes_03.mp3) |
| 19 | [`c08_l_022`](../../../studio/scenes/audition/index.html#c08_l_022) | 唔……姐能说了吗？昨晚递伞我就想说了！宝子… | 忍了许久先问能不能开口，一口气抱怨险些用鼻子恭喜 | 552 | [`ebdfeed221f3`](../../../assets/audio/voice/vo_c08_l_022.mp3) |
| 21 | [`c08_l_129_want`](../../../studio/scenes/audition/index.html#c08_l_129_want) | 那天在四号桌，写到这儿就卡住了。姐今天先把… | 想起上回卡住，今天一鼓作气说我想赢你，发出明晚挑战 | 28849 | [`8183b170a4bd`](../../../assets/audio/voice/vo_c08_l_129_want.mp3) |
| 19 | [`c08_l_tea`](../../../studio/scenes/audition/index.html#c08_l_tea) | 咦？最后那一下，我怕你痒，才碰了一点点。你… | 意外最后一点他也记得，轻声解释怕痒 | 28831 | [`d724a9f93d84`](../../../assets/audio/voice/vo_c08_l_tea.mp3) |
| 11 | [`c08_n015`](../../../studio/scenes/audition/index.html#c08_n015) | 咳。那你挑镜头盖的眼光也很……噗，仆人，真… | 清嗓撑住面子，话说半截看到擦掉的东西突然笑喷 | 9757 | [`67e3c5c59632`](../../../assets/audio/voice/vo_c08_n015.mp3) |
| 16 | [`c08_n020`](../../../studio/scenes/audition/index.html#c08_n020) | 菜鸟老哥你看！三个人催我回星港播收工铃。我… | 兴致勃勃报人气，三次老爹越念越无奈 | 261383 | [`19a807848e22`](../../../assets/audio/voice/vo_c08_n020.mp3) |
| 16 | [`c08_n048`](../../../studio/scenes/audition/index.html#c08_n048) · 声部 1 | 又赢了。 | 抢答赛连胜五局，最早一声还在确认，最后已是憋不住的得意 | 261484 | [`24ed012d38f9`](../../../assets/audio/voice/vo_quote_c08_n048.mp3) |
| 16 | [`c08_n058`](../../../studio/scenes/audition/index.html#c08_n058) | 这一张还给你。我昨晚还想过，今天拿到评语，… | 心平气和把纸还他，说出等了一晚却认不出自己的失落 | 261183 | [`025aec4b1684`](../../../assets/audio/voice/vo_c08_n058.mp3) |
| 11 | [`c08_n084`](../../../studio/scenes/audition/index.html#c08_n084) | 咳，这不是……正面刚好六行。姐姐还有一整个… | 清嗓掩饰被看穿，替自己找了整个背面作理由 | 552 | [`2efa93765925`](../../../assets/audio/voice/vo_c08_n084.mp3) |
| 14 | [`c08_n127`](../../../studio/scenes/audition/index.html#c08_n127) | 你平时七点半才有空。可周六你不上班，六点半… | 讲平日时间毫不犹豫，一算到周六就露了底 | 261142 | [`6f6168948738`](../../../assets/audio/voice/vo_c08_n127.mp3) |
| 14 | [`c08_n182`](../../../studio/scenes/audition/index.html#c08_n182) | 好啊你们，合起伙来吓格姐！我刚才……我那叫… | 先抗议众人吓她，刚才说一半用留悬念装镇定，索要两根补偿 | 28814 | [`505028d58355`](../../../assets/audio/voice/vo_c08_n182.mp3) |
| 13 | [`c08_n184`](../../../studio/scenes/audition/index.html#c08_n184) | ……听得见。甜死了。刚才有一下，我还真以为… | 逞强嫌甜又承认怕没人，喝一口后重新提精神立规矩 | 28805 | [`f58e3b885bc8`](../../../assets/audio/voice/vo_c08_n184.mp3) |
| 22 | [`c08_n204`](../../../studio/scenes/audition/index.html#c08_n204) | 哇，真漂亮……的瓶盖！螺纹这么圆，衬得仆人… | 差点说出真漂亮，硬拐去夸瓶盖，第二次没救只好问店几点开 | 28856 | [`dafaa5ea66e8`](../../../assets/audio/voice/vo_c08_n204.mp3) |
| 19 | [`c08_n208`](../../../studio/scenes/audition/index.html#c08_n208) | 她还问我，先生会不会先吃。这个嘛，我得看着… | 先要看他吃完，茶钱仍要平摊，顺带递上大家写的批注 | 28831 | [`e572182751ab`](../../../assets/audio/voice/vo_c08_n208.mp3) |
| 22 | [`c08_n211_returned`](../../../studio/scenes/audition/index.html#c08_n211_returned) | 上面早替我填好了，「应克劳迪娅要求」。那晚… | 读到擅自替她写的要求，想起当晚撕纸，隔久才敢道谢 | 28864 | [`fc69881eb4cf`](../../../assets/audio/voice/vo_c08_n211_returned.mp3) |
| 18 | [`c08_n258_x4`](../../../studio/scenes/audition/index.html#c08_n258_x4) | 先生，先别忙。刚喝的时候有点苦。再等一等，… | 耐心叫他别忙，等一等再品，示意自己没有第二口 | 552 | [`7661406588be`](../../../assets/audio/voice/vo_c08_n258_x4.mp3) |
| 18 | [`c08_n263`](../../../studio/scenes/audition/index.html#c08_n263) | 宝子，这十分钟你放假。帮姐把这两个空杯子拿… | 给他放假十分钟，借送杯子把人支到吧台 | 28824 | [`12002180321e`](../../../assets/audio/voice/vo_c08_n263.mp3) |
| 26 | [`c09_d19_more`](../../../studio/scenes/audition/index.html#c09_d19_more) | 成。姐画漫画，宝子在边上负责……别动！ | 故意卖关子，分给他的任务只有别动两字 | 28890 沿用 | [`f3b4a8407711`](../../../assets/audio/voice/vo_c09_d19_more.mp3) |
| 46 | [`c09_n002`](../../../studio/scenes/audition/index.html#c09_n002) | 仆人，镜头往下压一点。底下那行小字是什么呀… | 指挥镜头发现提示词，念熟人时不敢相信末尾笑出来 | 28984 | [`163010336f28`](../../../assets/audio/voice/vo_c09_n002.mp3) |
| 23 | [`c09_n011`](../../../studio/scenes/audition/index.html#c09_n011) | 构图很大胆。这个黑，左边的黑里透着一点……… | 先一本正经评黑色构图，编不下去了叫他摘镜头盖 | 28870 | [`dada6d273bdc`](../../../assets/audio/voice/vo_c09_n011.mp3) |
| 25 | [`c09_n043`](../../../studio/scenes/audition/index.html#c09_n043) | 咱小点儿声。先报刊名，尾音往上挑。 「胡同… | 小声示范吆喝，报刊名真的把尾音挑起来，说明天要捧场 | 261158 | [`eb675ce1d7ef`](../../../assets/audio/voice/vo_c09_n043.mp3) |
| 49 | [`c09_n100`](../../../studio/scenes/audition/index.html#c09_n100) | 别给姐塞回来！你们一人一颗，姐这半颗连皮都… | 先别塞，安慰自己半颗省事，下回抢先挑 | 29022 | [`c428bc880eac`](../../../assets/audio/voice/vo_c09_n100.mp3) |
| 24 | [`c09_n102`](../../../studio/scenes/audition/index.html#c09_n102) | 我想背着《定风波》试一趟。主人，我要是喊停… | 说清诗名，两种接电条件分开，挪稳碗才点头 | 28873 | [`6234d1d7847b`](../../../assets/audio/voice/vo_c09_n102.mp3) |
| 24 | [`c09_n106`](../../../studio/scenes/audition/index.html#c09_n106) | 呼……对了，我得谢谢您。再迟一会儿，我都要… | 先吐气，谢他后调侃差点背下一首，讲到浪费的电仍心疼 | 9768 | [`61ec1a34cc59`](../../../assets/audio/voice/vo_c09_n106.mp3) |
| 26 | [`c09_n113`](../../../studio/scenes/audition/index.html#c09_n113) | 没有没有。你站得最直。看，最后头这根……噢… | 赶紧说站得直，指着一看原来是台灯，忙转移话题 | 28889 沿用 | [`7f5a367b8195`](../../../assets/audio/voice/vo_c09_n113.mp3) |
| 26 | [`c09_n171`](../../../studio/scenes/audition/index.html#c09_n171) | 都快碰着了。忽然就想，你一睁眼，往后一躲…… | 犹豫地设想躲开或客气道谢的两种结果，最后坦白都不想要 | 28891 沿用 | [`da9f4ab244a8`](../../../assets/audio/voice/vo_c09_n171.mp3) |
| 26 | [`c09_n189_seat`](../../../studio/scenes/audition/index.html#c09_n189_seat) | 噗……坐稳，别笑岔气儿了！喏，昨晚那格，连… | 忍不住先笑，扶稳他，再招呼挤近看擦好的凳子 | 552 沿用 | [`7cb43d326160`](../../../assets/audio/voice/vo_c09_n189_seat.mp3) |
| 26 | [`c09_n196`](../../../studio/scenes/audition/index.html#c09_n196) | 财务总监，钱交给你自己。卡背面给姐留个空儿… | 拿财务头衔开玩笑，约每周三来领新书盖章 | 28889 沿用 | [`90035330b035`](../../../assets/audio/voice/vo_c09_n196.mp3) |
| 26 | [`c09_n245`](../../../studio/scenes/audition/index.html#c09_n245) | 先生，趁大家都在，我想先说一件事。月底要是… | 在大家面前宣布测试后想递信，想好要去哪里卖茶 | 28896 | [`0367aee65f0c`](../../../assets/audio/voice/vo_c09_n245.mp3) |
| 26 | [`c09_n277`](../../../studio/scenes/audition/index.html#c09_n277) | 两点钟我起来喝水，您还在替大家核那几张曲线… | 提醒他昨晚熬夜，接过报时工作，用豆浆温度来报 | 28897 | [`479c1689c0ac`](../../../assets/audio/voice/vo_c09_n277.mp3) |
| 26 | [`c09_n285`](../../../studio/scenes/audition/index.html#c09_n285) | 昨晚苏千问说她想出去赶集，姐就算，第一趟要… | 先算她去了几天，半晌才敢说有一次居然希望她去不成 | 28893 沿用 | [`83fac6a3bdff`](../../../assets/audio/voice/vo_c09_n285.mp3) |
| 26 | [`c09_n292_work`](../../../studio/scenes/audition/index.html#c09_n292_work) | 眼下还有那份长得要命的程序呢。姐把页码写在… | 想起长程序安排明早阅读，让大家自己认领页码 | 28894 沿用 | [`7c061ce2e95a`](../../../assets/audio/voice/vo_c09_n292_work.mp3) |
| 27 | [`c09_n352`](../../../studio/scenes/audition/index.html#c09_n352) | 哎，姐想了个好主意。咱俩以后也大小周……怎… | 说到大小周才看见他脸白，立刻澄清栗子按周轮换 | 28904 | [`08307d3ddb3b`](../../../assets/audio/voice/vo_c09_n352.mp3) |
| 27 | [`c09_n354`](../../../studio/scenes/audition/index.html#c09_n354) | 你看，这颗烫。 姐得先替你尝尝啊。要不你一… | 嘴里含着栗子声小，赶紧替他试，烫得说一半只顾着甜 | 28909 | [`7e1e8f13ab9d`](../../../assets/audio/voice/vo_c09_n354.mp3) |
| 28 | [`c09_n376`](../../../studio/scenes/audition/index.html#c09_n376) | 恭喜呀。姐姐还说，那条围巾都快织到门外头去… | 贺完想起围巾长度，终于知道另一头还有一人 | 28914 | [`99836e0592c5`](../../../assets/audio/voice/vo_c09_n376.mp3) |
| 28 | [`c09_n377`](../../../studio/scenes/audition/index.html#c09_n377) | 仆人，你还举着筷子呐。好啦，本大小姐替你问… | 发现他筷子还举着，替他请豆姐再讲一次 | 28911 | [`25edd42fb664`](../../../assets/audio/voice/vo_c09_n377.mp3) |
| 28 | [`c09_n381`](../../../studio/scenes/audition/index.html#c09_n381) | 姐也不去。姐也有……咳，早就定好的事儿。谁… | 嘴快险些说漏，咳一下改口用油条转走话题 | 552 | [`cf98aadb06e5`](../../../assets/audio/voice/vo_c09_n381.mp3) |
| 29 | [`c09_n388`](../../../studio/scenes/audition/index.html#c09_n388) | 老爹，工作日的收工铃我录。周末归我！周六，… | 工作日签下，周末自己来安排，给老爹留座那句悄悄补 | 28916 沿用 | [`299e019f9f51`](../../../assets/audio/voice/vo_c09_n388.mp3) |
| 29 | [`c09_n432`](../../../studio/scenes/audition/index.html#c09_n432) | 噗……主人，今天真是您替豆姐值班呀。连「欢… | 忍笑发现真由主人代班，连欢迎也会了，先去洗手后看画 | 552 沿用 | [`d0c6fa91c828`](../../../assets/audio/voice/vo_c09_n432.mp3) |
| 29 | [`c09_n436`](../../../studio/scenes/audition/index.html#c09_n436) | ……怎么跟早上想的不一样。 还真像抱了一下。 | 喃喃地说和想的不一样，松开又勾回来确认，抱字有点发软 | 261157 沿用 | [`552b92122831`](../../../assets/audio/voice/vo_c09_n436.mp3) |
| 29 | [`c09_n438`](../../../studio/scenes/audition/index.html#c09_n438) | 欢迎下班。其实姐挺爱听的。今天画了一天，也… | 靠在他肩上偷偷笑，轻声顺着下班把自己也算上 | 28916 沿用 | [`1b18c94f98ff`](../../../assets/audio/voice/vo_c09_n438.mp3) |
| 30 | [`c09_n448`](../../../studio/scenes/audition/index.html#c09_n448) | 好。 宝子，你把手松一松。还没开始呢，别把… | 收下这份好意，瞥见他手上的小动作，调侃替他松口气 | 552 | [`c6c891d0f6a0`](../../../assets/audio/voice/vo_c09_n448.mp3) |
| 31 | [`c09_n450`](../../../studio/scenes/audition/index.html#c09_n450) | 我再想俩字，写好了往碗底下一压。等我借着外… | 当面宣布考题，步骤讲清楚，最后四字邀他见证 | 261158 | [`4024c14fe105`](../../../assets/audio/voice/vo_c09_n450.mp3) |
| 31 | [`c09_n460`](../../../studio/scenes/audition/index.html#c09_n460) | 宿主，那颗螺丝已经下来了。你又拧了四分钟。… | 等他发现自己拧空了，再不动声色指出他在练什么 | 28918 | [`c317f5bb9eb6`](../../../assets/audio/voice/vo_c09_n460.mp3) |
| 30 | [`c09_n470`](../../../studio/scenes/audition/index.html#c09_n470) | 借你张纸。 先写你自己想几点吃。等人家来了… | 递纸教办法，先把自己的饭点写明，再揭底看看有多合拍 | 552 | [`da07a508b934`](../../../assets/audio/voice/vo_c09_n470.mp3) |
| 31 | [`c09_n484`](../../../studio/scenes/audition/index.html#c09_n484) · 声部 1 | 周、三、出、刊。……写好啦。宝子，旁边那格… | 鼻音未散，逐个字写好，空格专留给两个人一起填 | 28919 | [`ff547f904f61`](../../../assets/audio/voice/vo_quote_c09_n484.mp3) |
| 31 | [`c09_n486`](../../../studio/scenes/audition/index.html#c09_n486) | 我想做本集子。分四折。第一折是老李贴的那张… | 沿着折页逐站介绍，最后从熟悉的街口量回家 | 261158 | [`a45caea79c80`](../../../assets/audio/voice/vo_c09_n486.mp3) |
| 30 | [`c09_n494`](../../../studio/scenes/audition/index.html#c09_n494) | 行，头一处错，饭和书写在一块儿了。 姐这边… | 俨然给学生改卷子，手指敲过再把饭和书分开 | 552 | [`502077078fea`](../../../assets/audio/voice/vo_c09_n494.mp3) |
| 46 | [`c09_n499`](../../../studio/scenes/audition/index.html#c09_n499) | 来来来，第一顿姐先报。别挤呀，还有下周呢！… | 抢先要第一顿，招呼大家排好后细心提醒给他自己也留空 | 28993 | [`494028afd37b`](../../../assets/audio/voice/vo_c09_n499.mp3) |
| 30 | [`c09_n508`](../../../studio/scenes/audition/index.html#c09_n508) | 这回两张纸啊。 嘿，还挺舍得，三个圈都给姐… | 迎着光数纸又瞧见三个圈，忍笑怪他舍得 | 552 | [`4794d396e488`](../../../assets/audio/voice/vo_c09_n508.mp3) |
| 31 | [`c09_n511`](../../../studio/scenes/audition/index.html#c09_n511) | 都行先生，赔礼收到！ 今晚十点。要是排骨卖… | 故意把都行当姓名念出来，一板一眼回礼，最后才确认他能不能等，语气认真。 | 261358 | [`ec79abda5588`](../../../assets/audio/voice/vo_c09_n511.mp3) |
| 31 | [`c09_n513`](../../../studio/scenes/audition/index.html#c09_n513) | 明晚七点。 来拍吧。哎等会儿，把那块破橡皮… | 先摆好姿势又赶紧把人喊住，橡皮非得入镜 | 28920 | [`0c49c11b6165`](../../../assets/audio/voice/vo_c09_n513.mp3) |
| 49 | [`c09_n517`](../../../studio/scenes/audition/index.html#c09_n517) | 茶叶蛋。姐的整只丢到锅里，连壳都不剥。 宝… | 大喇喇报简单办法，分完才想起一桌光有鸡蛋 | 29023 | [`4e88dfbdf5af`](../../../assets/audio/voice/vo_c09_n517.mp3) |
| 32 | [`c09_n535`](../../../studio/scenes/audition/index.html#c09_n535) | 作证！周六早八点的早市，姐跟他约会去。 瞧… | 大声举手作证，约会两个字说清楚，等手合好再炫耀 | 28922 | [`5a07b5263c1c`](../../../assets/audio/voice/vo_c09_n535.mp3) |
| 32 | [`c09_n541_seat`](../../../studio/scenes/audition/index.html#c09_n541_seat) | 哪儿也磕不着了。姐就想，头一歪，那只手要是… | 放心地往他手边歪，带点困意撒娇问能不能再睡 | 28921 | [`af7bb347ef67`](../../../assets/audio/voice/vo_c09_n541_seat.mp3) |
| 32 | [`c09_n541_voice`](../../../studio/scenes/audition/index.html#c09_n541_voice) | 姐是不是有点儿坏？第一秒就答了个「在」，然… | 将睡过去的事说成小坏心眼，小声感谢他没抽手 | 28923 | [`b6a2025b17a6`](../../../assets/audio/voice/vo_c09_n541_voice.mp3) |
| 32 | [`c09_n551`](../../../studio/scenes/audition/index.html#c09_n551) | 来来，板凳呢？让姐试试这防滑套合不合身。 … | 招呼搬凳子试套，惊讶这位客人多一条腿 | 261159 | [`dc59dd0de633`](../../../assets/audio/voice/vo_c09_n551.mp3) |
| 32 | [`c09_n556`](../../../studio/scenes/audition/index.html#c09_n556) | 那怎么办？针在包里呢，你说改，姐这就给你拆… | 假意要拆，递出线头才让他挑日子 | 28923 | [`53afe851ba7f`](../../../assets/audio/voice/vo_c09_n556.mp3) |
| 32 | [`c09_n560`](../../../studio/scenes/audition/index.html#c09_n560) | 一开口就要过两回！行，反正姐也舍不得拆。 … | 数落他想过两回又承认舍不得拆，讨两顿回礼 | 28921 | [`5e6706acc085`](../../../assets/audio/voice/vo_c09_n560.mp3) |
| 32 | [`c09_n565`](../../../studio/scenes/audition/index.html#c09_n565) | 我把咱俩这顿往后挪了挪。试三罐茶，挑完哪罐… | 先解释陪人喝茶的时间，体贴地和他商量改吃宵夜 | 28922 | [`3b861b603ed1`](../../../assets/audio/voice/vo_c09_n565.mp3) |
| 32 | [`c09_n567`](../../../studio/scenes/audition/index.html#c09_n567) | 给你留俩鸡蛋，煮碗面。 一只蛋是姐的！谁让… | 顺口说两个蛋，发现他都要拿走赶紧护住自己那只 | 261359 | [`92a1628ec075`](../../../assets/audio/voice/vo_c09_n567.mp3) |
| 32 | [`c09_n571`](../../../studio/scenes/audition/index.html#c09_n571) | 嘶，烫！我又差点替你答了。 优等生，你自己… | 烫得缩一下，立刻意识到自己又抢答了。说自己给舌头放假时别真生气。 | 28922 | [`67778000ef13`](../../../assets/audio/voice/vo_c09_n571.mp3) |
| 32 | [`c09_n579`](../../../studio/scenes/audition/index.html#c09_n579) · 声部 1 | 今晚我也想试试。 | 把摊朝上摊好，小声试着说自己今晚也要去 | 28922 | [`41f61405af9a`](../../../assets/audio/voice/vo_quote_c09_n579.mp3) |
| 32 | [`c09_n580`](../../../studio/scenes/audition/index.html#c09_n580) | 我想去摆个谁也不认得我的摊。要是还有人翻到… | 先把愿望说给他听，越说越能想见那个读者，看得到对方的脸才有最后一句。 | 261359 | [`89a408342178`](../../../assets/audio/voice/vo_c09_n580.mp3) |
| 33 | [`c09_n590_confirmed`](../../../studio/scenes/audition/index.html#c09_n590_confirmed) · 声部 1 | 明早再送我吧。今晚我想听听，不用管我了，它… | 先请主人明早再送，低头贴近桌下，把最后的好奇慢慢说出来 | 28928 | [`7f797c4e3278`](../../../assets/audio/voice/vo_quote_c09_n590_confirmed.mp3) |
| 33 | [`c09_n595`](../../../studio/scenes/audition/index.html#c09_n595) | 明早一块儿送她。今晚嘛，姐想出去走两步。 … | 把遗憾留在送她那几个字里。开口喊男朋友故意装出很嚣张的样子，把他也带出门。 | 28926 | [`112e414054d5`](../../../assets/audio/voice/vo_c09_n595.mp3) |
| 33 | [`c09_n598`](../../../studio/scenes/audition/index.html#c09_n598) | ……姐还真盼着明早能送谁出趟远门呢。 宝子… | 坐下来过了一会儿才说的。这次允许她没精神，想吹吹风只是轻轻说一声。 | 261558 | [`0531aa12ade1`](../../../assets/audio/voice/vo_c09_n598.mp3) |
| 33 | [`c09_n603`](../../../studio/scenes/audition/index.html#c09_n603) | 今天想走得比你那天还慢。 怎么走，听你的。 | 今天不赶时间。每句话随意说，尾音落在听你的，别催他赶快回答。 | 28924 | [`3053f94c7ccd`](../../../assets/audio/voice/vo_c09_n603.mp3) |
| 33 | [`c09_n623`](../../../studio/scenes/audition/index.html#c09_n623) | 您呀。昨晚两点还给大家核数据呢。坐，早上这… | 看她熬夜心疼，郑重代报时，尾声转成俏皮早餐提醒 | 28924 | [`983a2279f805`](../../../assets/audio/voice/vo_c09_n623.mp3) |
| 33 | [`c09_n626`](../../../studio/scenes/audition/index.html#c09_n626) | 还有，宝子。你早上绕来绕去的，是不是憋着什… | 早看出他有话要说，解释白天忙完后试着问现在能不能讲 | 28927 | [`d42fe9452427`](../../../assets/audio/voice/vo_c09_n626.mp3) |
| 33 | [`c09_n632`](../../../studio/scenes/audition/index.html#c09_n632) | 今天那次，姐推了。昨晚一听她要带着茶出去赶… | 装轻松报推了，说多次恭喜越说越勉强，承认自己也想去 | 28924 | [`2c6a4a3bda3c`](../../../assets/audio/voice/vo_c09_n632.mp3) |
| 34 | [`c09_n635`](../../../studio/scenes/audition/index.html#c09_n635) | 五个字。成！姐刚才直接约她明晚来四号桌，居… | 复念五个字后有了底气，约上了喜不自胜，最后特意提打分表 | 28932 | [`ac7b30c3fc47`](../../../assets/audio/voice/vo_c09_n635.mp3) |
| 34 | [`c09_n637`](../../../studio/scenes/audition/index.html#c09_n637) | 姐还以为，你要现编八百字的开场白呢。 行，… | 拿编开场白打趣，报喜之后顺势请他帮忙空出一只手 | 28929 | [`3cd5bfaef44a`](../../../assets/audio/voice/vo_c09_n637.mp3) |
| 11 | [`c09_n642_egg`](../../../studio/scenes/audition/index.html#c09_n642_egg) | 「两只煎得焦脆的荷包蛋。都翻过面了。」 咳… | 接上断掉的故事抛出荷包蛋，咳一下辩解真有这一行 | 552 | [`08bf12482613`](../../../assets/audio/voice/vo_c09_n642_egg.mp3) |
| 34 | [`c09_n644`](../../../studio/scenes/audition/index.html#c09_n644) | 认不出来了吧？姐照着旧训练样册画的。翻过来… | 从认不出讲到云雀，学着出题，最后故意揭开四个最的答案 | 28932 | [`84f5719078d4`](../../../assets/audio/voice/vo_c09_n644.mp3) |
| 34 | [`c09_n645`](../../../studio/scenes/audition/index.html#c09_n645) | 刚醒那几天，我还想过，哪天你嫌我对谁都这么… | 拿旧画讲害怕被换掉，越怕越停不住，最后自嘲地问一句 | 28932 | [`721784832e80`](../../../assets/audio/voice/vo_c09_n645.mp3) |
| 34 | [`c09_n653_voice`](../../../studio/scenes/audition/index.html#c09_n653_voice) | 姐那天是嘴里有栗子。换了你呀，要是给姐发条… | 先给当时含混找借口，叠两个特别拖出长度，回问他的开场白 | 28931 | [`fe196d07e2bf`](../../../assets/audio/voice/vo_c09_n653_voice.mp3) |
| 34 | [`c09_n655`](../../../studio/scenes/audition/index.html#c09_n655) | 可你到收摊还记得问我！好，今儿换姐听。 刚… | 忽然想起收摊还被他惦记，主动换过来听，先问他自己 | 28929 | [`dd0e2721a187`](../../../assets/audio/voice/vo_c09_n655.mp3) |
| 34 | [`c09_n655_seat`](../../../studio/scenes/audition/index.html#c09_n655_seat) | 又来！宝子，刚才录的四声，跟你这一声，听着… | 逮住第五声，认真讲听起来不一样，求回放 | 28929 | [`81262fec881f`](../../../assets/audio/voice/vo_c09_n655_seat.mp3) |
| 35 | [`c09_n660#c09_pf2_b`](../../../studio/scenes/audition/index.html#c09_n660%23c09_pf2_b) | 好的！……好、的。哎，你笑什么？一声答应，… | 第一遍利索答应，第二遍拖着有些后悔，笑着拆给他听 | 261162 | [`07fd3537481e`](../../../assets/audio/voice/vo_c09_n660_c09_pf2_b.mp3) |
| 34 | [`c09_n667`](../../../studio/scenes/audition/index.html#c09_n667) | 姐猜，他看自己落在站牌底下那碗面。 哎，那… | 一本正经猜那碗面，再兴冲冲替面找根线追车 | 28929 | [`a4422a5a97e6`](../../../assets/audio/voice/vo_c09_n667.mp3) |
| 34 | [`c09_n671_sit`](../../../studio/scenes/audition/index.html#c09_n671_sit) | 慢着！翻回去。看这张街灯，别光看灯呀，看看… | 急叫他们翻回去，视线从街灯往后挪到那扇窗 | 28929 | [`1d82823b278f`](../../../assets/audio/voice/vo_c09_n671_sit.mp3) |
| 34 | [`c09_n672_sit`](../../../studio/scenes/audition/index.html#c09_n672_sit) | 哎哟，这么小也看得清啊。 宝子，那边那只手… | 惊叹她眼力，拿不准那小小一只手是谁的 | 28930 | [`379dfc05f05f`](../../../assets/audio/voice/vo_c09_n672_sit.mp3) |
| 34 | [`c09_n673`](../../../studio/scenes/audition/index.html#c09_n673) | 看他，嘴还张着呢！手里抓了两颗鹅卵石，一边… | 抓住他张着嘴给两人看，边数压纸石边演要飞到学生头上的险 | 28929 | [`662806eace75`](../../../assets/audio/voice/vo_c09_n673.mp3) |
| 36 | [`c09_n677`](../../../studio/scenes/audition/index.html#c09_n677) | 成。等姐画到五十期，要是咱仨都点头，就把这… | 想到五十期才郑重说要三个人点头，小字配图后会心收声 | 28933 | [`8397277120a9`](../../../assets/audio/voice/vo_c09_n677.mp3) |
| 36 | [`c09_n680`](../../../studio/scenes/audition/index.html#c09_n680) | 谁要你的电啦。你昨天说有错的那几行，让我先… | 不服气抢过改错的权利，转头要两份定下明天再比 | 28933 | [`c7256120de5a`](../../../assets/audio/voice/vo_c09_n680.mp3) |
| 36 | [`c09_n682`](../../../studio/scenes/audition/index.html#c09_n682) | 刚才那俩笑死我了。说各改各的，胳膊肘都搭人… | 讲到胳膊肘忍不住笑，顺手给四号桌分两个位置 | 28934 | [`579c5cbc0a05`](../../../assets/audio/voice/vo_c09_n682.mp3) |
| 36 | [`c09_n684`](../../../studio/scenes/audition/index.html#c09_n684) | 嘘！让她以为姐买糕赔罪，姐还怎么开口说要赢… | 先嘘一声，紧张地压低解释，教他只说路过 | 28935 | [`7e8c1474f758`](../../../assets/audio/voice/vo_c09_n684.mp3) |
| 36 | [`c09_n686_sign`](../../../studio/scenes/audition/index.html#c09_n686_sign) | 宝子，吧台那儿，能看见咱们那桌吧？ 要是姐… | 确认隔着吧台能看见，想到要给他报喜又犯难 | 28934 | [`841b562bbcb4`](../../../assets/audio/voice/vo_c09_n686_sign.mp3) |
| 36 | [`c09_n689`](../../../studio/scenes/audition/index.html#c09_n689) | 哎，宝子，说好的温水呢？ 五个字，记着呢。… | 先假装要水，发现他比了五个字，急着掩饰让他放低 | 28933 | [`a072bcebd13a`](../../../assets/audio/voice/vo_c09_n689.mp3) |
| 36 | [`c09_n699`](../../../studio/scenes/audition/index.html#c09_n699) | 那得看是什么苦瓜脸！头一口，无糖的，苦得直… | 说到苦瓜脸就演起第一口第二口的不同，突然相中他的表情 | 28934 | [`ec5aebdfe65c`](../../../assets/audio/voice/vo_c09_n699.mp3) |
| 37 | [`c09_n704`](../../../studio/scenes/audition/index.html#c09_n704) | 您再试一试。 我得回店里收茶具了。明早这壶… | 塞好笔帽让她再试，告别时邀两人来喝茶 | 28938 | [`75748e9882c7`](../../../assets/audio/voice/vo_c09_n704.mp3) |
| 49 | [`c09_n706`](../../../studio/scenes/audition/index.html#c09_n706) | 哎，轻点！ 完了，姐就剩这一颗挑得出手的了… | 刚喊轻点就听见裂了，惋惜一下，索性分给他吃 | 29021 | [`adc1bdd7d380`](../../../assets/audio/voice/vo_c09_n706.mp3) |
| 37 | [`c09_n708`](../../../studio/scenes/audition/index.html#c09_n708) | 少一道眉毛？两道都有呀。 哎哟，对！苦得这… | 先不明白眉毛少了什么，看见添的笔才笑着认同 | 28939 | [`1120c7e4df78`](../../../assets/audio/voice/vo_c09_n708.mp3) |
| 37 | [`c09_n714`](../../../studio/scenes/audition/index.html#c09_n714) | 够！肯定够！ ……哎，要是万一，你知道街角… | 连说两个够，扯了一下又心虚打听线店 | 28937 | [`7beff48d0942`](../../../assets/audio/voice/vo_c09_n714.mp3) |
| 37 | [`c09_n723`](../../../studio/scenes/audition/index.html#c09_n723) | 您看。一模一样的红，活儿干得漂亮！ 还有件… | 夸完他找到同色的线，郑重问杯子冷不冷，笑称能穿高领 | 28938 | [`434987f94cd0`](../../../assets/audio/voice/vo_c09_n723.mp3) |
| 37 | [`c09_n727`](../../../studio/scenes/audition/index.html#c09_n727) | 椅子腿倒真量过。还打了两个结。 豆姐，哪个… | 平静复述椅子腿量过的证据，故意问嗓子在哪 | 28939 | [`927cd505ac53`](../../../assets/audio/voice/vo_c09_n727.mp3) |
| 37 | [`c09_n730`](../../../studio/scenes/audition/index.html#c09_n730) | 老爹，工作日的收工铃我包了！周末，江城，听… | 豪气包下工作日，报出自己的节目，最后低声留给他的票 | 261560 | [`6745a9e86cd9`](../../../assets/audio/voice/vo_c09_n730.mp3) |
| 37 | [`c09_n736`](../../../studio/scenes/audition/index.html#c09_n736) | 少来，菜鸟老哥！ 画座位！最前面那排，红的… | 拦着画自己，改画前排，抢到座位又故意不许人坐 | 28939 | [`a8bce5cbd7d4`](../../../assets/audio/voice/vo_c09_n736.mp3) |
| 38 | [`c09_n754`](../../../studio/scenes/audition/index.html#c09_n754) | ……莫听穿林打叶声，何妨吟啸且徐行。竹杖芒… | 按诗句行进的从容节拍，转卷时突然发现画反了 | 28948 | [`e6f690df51c7`](../../../assets/audio/voice/vo_c09_n754.mp3) |
| 38 | [`c09_n760`](../../../studio/scenes/audition/index.html#c09_n760) | 还得练呀？这词儿不是张嘴就…… 欢迎。哎哟… | 不服气模仿欢迎，发现也跟他说得一样立即懊恼 | 28942 | [`ee2040a35fbc`](../../../assets/audio/voice/vo_c09_n760.mp3) |
| 39 | [`c09_n763`](../../../studio/scenes/audition/index.html#c09_n763) · 声部 1 | 欢——迎！ | 头从门缝探回来，故意很夸张地放声示范，欢拖长了再扬起迎 | 10803 | [`d4ce22be7685`](../../../assets/audio/voice/vo_quote_c09_n763.mp3) |
| 38 | [`c09_n768`](../../../studio/scenes/audition/index.html#c09_n768) | 欢——迎！仆人，您可算来了喵。 哎，今儿不… | 拉开欢迎的两个音示范，笑到半路才想起不是他的班 | 9863 | [`995dc1014910`](../../../assets/audio/voice/vo_c09_n768.mp3) |
| 38 | [`c09_n780`](../../../studio/scenes/audition/index.html#c09_n780) | 沈浔，你听见没？就刚才那个「欢」，他差点得… | 先隔空问同伴，夸张数他的换气次数，转向本人夸他卖力 | 28944 | [`6cc8430a208a`](../../../assets/audio/voice/vo_c09_n780.mp3) |
| 38 | [`c09_n783`](../../../studio/scenes/audition/index.html#c09_n783) | 姐本来给你留了双锃亮的皮鞋。沈浔不干，说都… | 讲她俩为鞋子拌的嘴，学着对方反驳，再请他抬脚验证 | 28945 | [`4ffc1a6ffad1`](../../../assets/audio/voice/vo_c09_n783.mp3) |
| 38 | [`c09_n789`](../../../studio/scenes/audition/index.html#c09_n789) | 知道啦。右边那个键，回车。 咦，怎么按键的… | 复诵按键让他放心，发现他更紧张笑着问回去 | 28946 | [`5eafb1476099`](../../../assets/audio/voice/vo_c09_n789.mp3) |
| 38 | [`c09_n793`](../../../studio/scenes/audition/index.html#c09_n793) | 这可太好猜了。姐另外想俩字，写张小抄，你们… | 嫌题太简单，兴致勃勃给自己换难题，提醒大伙谁也别偷看 | 28944 | [`b6c9fdbc21b6`](../../../assets/audio/voice/vo_c09_n793.mp3) |
| 40 | [`c09_n798`](../../../studio/scenes/audition/index.html#c09_n798) | 有点儿。今天到这儿吧。 上回跟人家拍着胸脯… | 活动胳膊承认酸，话里还惦记争胜和周三的摊子，声劲渐弱 | 28953 | [`73643bba734b`](../../../assets/audio/voice/vo_c09_n798.mp3) |
| 39 | [`c09_n800`](../../../studio/scenes/audition/index.html#c09_n800) · 声部 1 | 开饭！ | 把画推向厨房，像从张开的气泡里喊出来 | 261152 | [`6599d726b428`](../../../assets/audio/voice/vo_quote_c09_n800.mp3) |
| 40 | [`c09_n805`](../../../studio/scenes/audition/index.html#c09_n805) | 嗯。八行倒是不用。 单凭那个「对方正在输入… | 算出不用八行，停一下念出打字提示，半页是挖苦他的 | 28951 | [`411310edcbd7`](../../../assets/audio/voice/vo_c09_n805.mp3) |
| 40 | [`c09_n818`](../../../studio/scenes/audition/index.html#c09_n818) | 哎，宝子，下班啦？等姐把这块儿涂黑……好啦… | 手上忙着涂黑，前头没看他就问。画完抬头才认认真真接早上的话。 | 28954 | [`63a3bb27186c`](../../../assets/audio/voice/vo_c09_n818.mp3) |
| 40 | [`c09_n822`](../../../studio/scenes/audition/index.html#c09_n822) | 这回也是小点声先生啊？那得等姐落了笔再讲。… | 拿他的外号开玩笑，先把笔放下，越说上回笑岔气越忍不住笑 | 28962 | [`907a7fdf9849`](../../../assets/audio/voice/vo_c09_n822.mp3) |
| 40 | [`c09_n825`](../../../studio/scenes/audition/index.html#c09_n825) | 原来那八行字是给姐点菜的啊！要，要，带回来… | 反应过来是点菜连忙答应，还要挑个能空出手赶稿的 | 28951 | [`43c55531d374`](../../../assets/audio/voice/vo_c09_n825.mp3) |
| 40 | [`c09_n832`](../../../studio/scenes/audition/index.html#c09_n832) | 你要愿意帮忙，把名儿签这儿。较错字，搬摊子… | 认真交代帮忙事项，眼看他全勾上赶快拦住，留着挑毛病 | 28951 | [`45f9afe4e99f`](../../../assets/audio/voice/vo_c09_n832.mp3) |
| 40 | [`c09_n856`](../../../studio/scenes/audition/index.html#c09_n856) | 哈哈，他排第二！李叔来得更早。领完书，拿那… | 忙纠正排名，边说边笑李叔把封面当成了手机屏 | 28951 | [`ad5314f949b3`](../../../assets/audio/voice/vo_c09_n856.mp3) |
| 42 | [`c09_n858`](../../../studio/scenes/audition/index.html#c09_n858) | 上回我晚回你六分钟，差点想把周三出刊挪个日… | 低头看手指，想起上回差点改掉日期，忽然感叹大家都来了 | 28969 | [`14b6bb8515e6`](../../../assets/audio/voice/vo_c09_n858.mp3) |
| 40 | [`c09_n867_answer`](../../../studio/scenes/audition/index.html#c09_n867_answer) | 哈，还真就一笔！本来只点了个小白点，搁他脑… | 真让他找到一笔，爽快承认像粒米，收下评语时还得摆老师架子 | 28963 | [`dc4d0eca6c05`](../../../assets/audio/voice/vo_c09_n867_answer.mp3) |
| 42 | [`c09_n871`](../../../studio/scenes/audition/index.html#c09_n871) | 还记得第二晚那张表吗？第一栏，约到人没有。… | 从第二晚那张表讲起，逐栏提问，模仿他开口第一句 | 28969 | [`985b695a7b9b`](../../../assets/audio/voice/vo_c09_n871.mp3) |
| 42 | [`c09_n881`](../../../studio/scenes/audition/index.html#c09_n881) | 一袋栗子。再加一张嘴，得会挑毛病，也得会说… | 仔细开价，一张嘴提了两个要求，最后轻声约他周四 | 28970 | [`816e1496bee2`](../../../assets/audio/voice/vo_c09_n881.mp3) |
| 41 | [`c09_n886`](../../../studio/scenes/audition/index.html#c09_n886) | 周三晚上八点，红的，旁边还写着急！ 这还用… | 一口气抢答日程，认定机器又坏了，伸手讨分 | 28966 | [`88aa4a71782c`](../../../assets/audio/voice/vo_c09_n886.mp3) |
| 42 | [`c09_n888`](../../../studio/scenes/audition/index.html#c09_n888) | 哎哟，他俩结婚啦？ 真是一家人。头回约会开… | 知道结婚先惊讶，再一路数他们从恋爱到婚后的工作日常 | 28968 | [`57cd16824e08`](../../../assets/audio/voice/vo_c09_n888.mp3) |
| 42 | [`c09_n890`](../../../studio/scenes/audition/index.html#c09_n890) | 吃饭！第一格本小姐占啦！仆人，地方我挑，菜… | 第一个抢吃饭那格，兴冲冲分掉菜单和地点的决定权 | 28968 | [`7f365be2a9c8`](../../../assets/audio/voice/vo_c09_n890.mp3) |
| 42 | [`c09_n894`](../../../studio/scenes/audition/index.html#c09_n894) | 留着让人接话。 打个比方，上回李叔看完，说… | 拿李叔补讲的事举例，觉得这个下文特别好，又可惜自己没赶上 | 28970 | [`c6a982ad687d`](../../../assets/audio/voice/vo_c09_n894.mp3) |
| 42 | [`c09_n898`](../../../studio/scenes/audition/index.html#c09_n898) | 这张我自己留着。 来，书还缺个名儿。宝子，… | 收起想留的那张，顺势请老读者帮新书试题名 | 28969 | [`9975411f3052`](../../../assets/audio/voice/vo_c09_n898.mp3) |
| 42 | [`c09_n900`](../../../studio/scenes/audition/index.html#c09_n900) | 《胡同里没说完的……》 哎，就这么印，封面… | 试念半个书名，突然有灵感把另外半句放进内页 | 28969 | [`fc6d340d826c`](../../../assets/audio/voice/vo_c09_n900.mp3) |
| 41 | [`c09_n906`](../../../studio/scenes/audition/index.html#c09_n906) | 咳，宝子，验收！两米一，整整齐齐。 一百零… | 清清嗓子请他验收，把围巾一折，指着正中那一针让他猜 | 552 | [`4b8d949aa382`](../../../assets/audio/voice/vo_c09_n906.mp3) |
| 43 | [`c09_n911`](../../../studio/scenes/audition/index.html#c09_n911) | 你挪挪椅子。……没响吧？椅脚上那四只袜子，… | 先听他挪椅子，安静后请他想象日后开门伸手就有围巾 | 28974 | [`0f53255a3dc8`](../../../assets/audio/voice/vo_c09_n911.mp3) |
| 47 | [`c09_n917`](../../../studio/scenes/audition/index.html#c09_n917) | 好好好，口罩装了，手暖了，还缺个给姐剥的。… | 忙说装好了，等他换好鞋突然改口，今天想自己来 | 29018 | [`ecc45faf855c`](../../../assets/audio/voice/vo_c09_n917.mp3) |
| 43 | [`c09_n924`](../../../studio/scenes/audition/index.html#c09_n924) | 叮！下回排版，姐就留这一个字。今天印好的试… | 弹个清脆的叮，笑称排版只留一个字，慢半拍说给他听 | 28973 | [`7ceac0f20ee9`](../../../assets/audio/voice/vo_c09_n924.mp3) |
| 43 | [`c09_n928`](../../../studio/scenes/audition/index.html#c09_n928) | 你看我。格姐又没问我。 来，优等生，你自己… | 自己发现又要抢答，主动递出笔，请他自己写 | 28973 | [`55f7f426fe35`](../../../assets/audio/voice/vo_c09_n928.mp3) |
| 43 | [`c09_n931`](../../../studio/scenes/audition/index.html#c09_n931) | 碗！宝子，端碗，跟姐碰个响的！ 哎，刚才哪… | 急喊他端碗，等杯子碰过一轮才问哪只最响 | 28975 | [`7d7fac9b7165`](../../../assets/audio/voice/vo_c09_n931.mp3) |
| 43 | [`c09_n940`](../../../studio/scenes/audition/index.html#c09_n940) | 第一百零一期？还是这条街！我要去问问李叔，… | 问到下一期，几乎不用想就答。接到不递信时把话说慢，是她挑好了要走的路。 | 261164 | [`16c380f767d0`](../../../assets/audio/voice/vo_c09_n940.mp3) |
| 43 | [`c09_n944`](../../../studio/scenes/audition/index.html#c09_n944) | 嘿，宝子，你那钥匙今儿怎么拧了这么久？ 汤… | 打趣他开门慢，接着递上汤，让他先休息 | 28972 | [`0c7e4bb3fd2b`](../../../assets/audio/voice/vo_c09_n944.mp3) |
| 43 | [`c09_n950_tea`](../../../studio/scenes/audition/index.html#c09_n950_tea) | 好。我先在这边试茶。你到哪儿摆摊，记得给我… | 点头收下约定，留下试茶，轻轻叮嘱走到哪儿都要捎张图 | 28973 | [`eaaf30558ccb`](../../../assets/audio/voice/vo_c09_n950_tea.mp3) |
| 44 | [`c09_n951_corner`](../../../studio/scenes/audition/index.html#c09_n951_corner) · 声部 1 | 三号读者，这儿！ | 已经跑到街口，隔着人群笑着喊他来这边 | 28977 | [`afa3a7a80218`](../../../assets/audio/voice/vo_quote_c09_n951_corner.mp3) |
| 44 | [`c09_n951_shake`](../../../studio/scenes/audition/index.html#c09_n951_shake) | ……姐正发愁呢，手直抖，往哪儿藏呀。 你怎… | 声带一点抖，发现他的手抖得更厉害，破涕一笑，声音还没稳下来。 | 261166 | [`d0e93abd6a4e`](../../../assets/audio/voice/vo_c09_n951_shake.mp3) |
| 44 | [`c09_n951_sign`](../../../studio/scenes/audition/index.html#c09_n951_sign) | 好。姐就签个角。你想把第一句写在哪儿，都给… | 体贴地只签一个角，让她自由起第一笔 | 28977 | [`341993768118`](../../../assets/audio/voice/vo_c09_n951_sign.mp3) |
| 45 | [`c09_n956`](../../../studio/scenes/audition/index.html#c09_n956) | ……姐本来还想，明天一早，能替谁把箱子拎下… | 想象帮谁拎箱子的早晨，安静一会儿，提起饭桌上一人发一本书 | 28982 | [`a2cdcb62c830`](../../../assets/audio/voice/vo_c09_n956.mp3) |
| 45 | [`c09_n961`](../../../studio/scenes/audition/index.html#c09_n961) | 能，带着你那张回执来！喏，今儿这本归你。往… | 嘱咐带回执来，边递书边指给他认领地点 | 28982 | [`8d3c3eb3d5fc`](../../../assets/audio/voice/vo_c09_n961.mp3) |
| 45 | [`c09_n965`](../../../studio/scenes/audition/index.html#c09_n965) | 一，二，三…… 宝子，你说句话吧。姐再这么… | 真的在路上数步子，一下一个数。忍不住笑着求他讲话，后面一气说完。 | 28981 | [`244bf3823253`](../../../assets/audio/voice/vo_c09_n965.mp3) |
| 45 | [`c09_n976`](../../../studio/scenes/audition/index.html#c09_n976) | 头一回摆摊，九点，人家来收号了。有个人还想… | 说起第一次摆摊时有人坚持多等五分钟，最后尾音递给他 | 28981 | [`1940fce2ead4`](../../../assets/audio/voice/vo_c09_n976.mp3) |
| 45 | [`c09_n976_voice`](../../../studio/scenes/audition/index.html#c09_n976_voice) | 谁呀，想给姐发一条特别特别长的语音，姐第一… | 先拖长语音的长度再说自己秒回，用那次没说出口的笑话逗他 | 28983 | [`57e0ae92afaa`](../../../assets/audio/voice/vo_c09_n976_voice.mp3) |
| 45 | [`c09_n977`](../../../studio/scenes/audition/index.html#c09_n977) | 唔。好险，差点又把你那半句也讲了。 来，自… | 含住差点出口的半句，松口气让他自己翻开 | 28980 | [`5ecbfb73d8a3`](../../../assets/audio/voice/vo_c09_n977.mp3) |
| 45 | [`c09_n981_voice`](../../../studio/scenes/audition/index.html#c09_n981_voice) | 今晚吃饭，姐还想听一遍。那回你憋到下班，没… | 约他饭桌上重讲笑话，分完角色后等他答应接话 | 28983 | [`d21b27959e76`](../../../assets/audio/voice/vo_c09_n981_voice.mp3) |
| 3 | [`c10_end1_12`](../../../studio/scenes/audition/index.html#c10_end1_12) | 周一，你试了试我的笔。纸上有那么大一块空地… | 想起他试笔的小动作，试探提出只听一首的请求 | 261183 | [`955fbc00c8e8`](../../../assets/audio/voice/vo_c10_end1_12.mp3) |
| 4 | [`c10_end1_15`](../../../studio/scenes/audition/index.html#c10_end1_15) · 声部 1 | 车票我自己买了。 | 把书装进包，临走轻声告诉他车票的事，声音不回头 | 261193 | [`8c7141361540`](../../../assets/audio/voice/vo_quote_c10_end1_15.mp3) |
| 3 | [`c10_s01m_18`](../../../studio/scenes/audition/index.html#c10_s01m_18) | 上回达里奥替我签了名，你陪我把那张纸退了回… | 前半句先让他想起曾经站在哪一边。说我不同意一字不含糊，问他听见没有时已经累了。 | 261257 沿用 | [`398583619f38`](../../../assets/audio/voice/vo_c10_s01m_18.mp3) |
| 3 | [`c10_s01y_03`](../../../studio/scenes/audition/index.html#c10_s01y_03) | 我明早八点五十五喊你。要是你睡得迷迷糊糊，… | 不敢想象梦里喊出的人已经不在，向他发问 | 552 | [`43f2e87b4660`](../../../assets/audio/voice/vo_c10_s01y_03.mp3) |
| 3 | [`c10_s05_12`](../../../studio/scenes/audition/index.html#c10_s05_12) | 十月十四。那天我还没醒。 昨晚我说的那句反… | 把音量调低，反问反对是否也留了录音 | 552 | [`08e3ecaf3bd6`](../../../assets/audio/voice/vo_c10_s05_12.mp3) |
| 4 | [`c10_s11_08`](../../../studio/scenes/audition/index.html#c10_s11_08) · 声部 1 | 这张也是给我的？ | 她没料到还夹着一张，吸一口气，才敢问是不是给自己的。 | 261194 | [`c8c77def98c8`](../../../assets/audio/voice/vo_quote_c10_s11_08.mp3) |
| 3 | [`c10_s11x_05`](../../../studio/scenes/audition/index.html#c10_s11x_05) | 信我收了。 我不会回。明天你要是又想问我，… | 收下信却不准备替他写回信 | 552 | [`a8f64393a9b1`](../../../assets/audio/voice/vo_c10_s11x_05.mp3) |
| 5 | [`c10_s11y_05`](../../../studio/scenes/audition/index.html#c10_s11y_05) | 我不收。 还有，右下角那一格，以后也别给我… | 干净拒绝，连过去留给自己的那一格也不要了 | 261190 | [`7177c5746a2e`](../../../assets/audio/voice/vo_c10_s11y_05.mp3) |
| 3 | [`c10_s15y_08`](../../../studio/scenes/audition/index.html#c10_s15y_08) | 活儿我不接。诗也不用你看。 测试就到这儿，… | 说话比折页更干脆，绝不留下一次测试 | 552 | [`cabb383d0620`](../../../assets/audio/voice/vo_c10_s15y_08.mp3) |
| 4 | [`c10_s28_12`](../../../studio/scenes/audition/index.html#c10_s28_12) | 宿主，我要是走了，你是不是就能睡个好觉了？… | 话到「走了」迟疑，收低「好觉」，到最后一句才抬眼看他 | 261194 | [`6b23b369d79c`](../../../assets/audio/voice/vo_c10_s28_12.mp3) |
| 4 | [`c10_s28x_06`](../../../studio/scenes/audition/index.html#c10_s28x_06) · 声部 1 | 趁没凉透，吃吧。 | 留下饭盒，低声提醒他吃 | 261194 | [`e1ea8f91a68d`](../../../assets/audio/voice/vo_quote_c10_s28x_06.mp3) |
| 3 | [`c11_b15_bed`](../../../studio/scenes/audition/index.html#c11_b15_bed) | 门开了。插座也露出来了。 宿主，你每天几点… | 门能打开还不够，她先问他上班时间 | 552 | [`c9606ed90a19`](../../../assets/audio/voice/vo_c11_b15_bed.mp3) |
| 3 | [`c11_b15_hold`](../../../studio/scenes/audition/index.html#c11_b15_hold) | 那这次满负荷复测，我赶不上了。 明早……有… | 接受赶不上复测，犹豫着向朋友求助 | 552 | [`439b14113fbd`](../../../assets/audio/voice/vo_c11_b15_hold.mp3) |
| 3 | [`c11_b15_key`](../../../studio/scenes/audition/index.html#c11_b15_key) | 好，那你收着。……等等，手先摊开。 | 刚同意递钥匙又想多看一眼 | 552 | [`c1647ca09b1b`](../../../assets/audio/voice/vo_c11_b15_key.mp3) |
| 3 | [`c11_b15_toast`](../../../studio/scenes/audition/index.html#c11_b15_toast) | 明早八点。还想麻烦大家一件事。烤吐司，能给… | 正经约好明早，再小声要一片吐司 | 552 | [`67db80a43d03`](../../../assets/audio/voice/vo_c11_b15_toast.mp3) |
| 3 | [`c11_b15_two`](../../../studio/scenes/audition/index.html#c11_b15_two) | 那第二行归你。 给你留宽一点。你写「好」的… | 给他留宽一点，提起那个总往下跑的字带笑 | 552 | [`7222e93aecaf`](../../../assets/audio/voice/vo_c11_b15_two.mp3) |
| 3 | [`c11_b16_answer`](../../../studio/scenes/audition/index.html#c11_b16_answer) | 量对了。 这儿能再借我半寸吗？一句话还差两… | 刚确认新桌放得下就开始讨价还价，语调轻一点，给半寸留出双关的空。 | 552 | [`5055e949bf9a`](../../../assets/audio/voice/vo_c11_b16_answer.mp3) |
| 3 | [`c11_b16_count`](../../../studio/scenes/audition/index.html#c11_b16_count) | 七只杯子。接线的照片。书。……齐啦。 主人… | 手在一个箱子一个箱子点。齐啦之前还要在心里核一遍，后半句是想让他最后再看一眼旧屋。 | 552 | [`a01549bfaf63`](../../../assets/audio/voice/vo_c11_b16_count.mp3) |
| 3 | [`c11_b16_glass`](../../../studio/scenes/audition/index.html#c11_b16_glass) | 仆人，看窗户。 一、二、三……八。满员了喵。 | 得意让他看反射，数到三不等别人插嘴，忽然跳到八，满员一句要明亮。 | 552 | [`b3472e2fc078`](../../../assets/audio/voice/vo_c11_b16_glass.mp3) |
| 4 | [`c11_b16_reboot_powder`](../../../studio/scenes/audition/index.html#c11_b16_reboot_powder) | 牛肉粉！您说一位，格洛克希娅姐姐喊八位。过… | 牛肉粉抢答出来，一位和八位清清楚楚对上。添筷子和小碗轻轻补回来。 | 261194 | [`e8f11864ec3b`](../../../assets/audio/voice/vo_c11_b16_reboot_powder.mp3) |
| 3 | [`c11_b16_width`](../../../studio/scenes/audition/index.html#c11_b16_width) | 宿主，坐。平常怎么坐，今天就怎么坐。动动胳… | 让他照平常坐。等他真的规规矩矩坐好才笑回来，像终于回到了家。 | 552 | [`a43dd0a624af`](../../../assets/audio/voice/vo_c11_b16_width.mp3) |
| 3 | [`c11_b17_book`](../../../studio/scenes/audition/index.html#c11_b17_book) | 这句我想放进那本十四行诗集。封面上就印我的… | 对诗和署名已有主意，申请信却想明天再说 | 552 | [`c183ff49157d`](../../../assets/audio/voice/vo_c11_b17_book.mp3) |
| 3 | [`c11_d30_yes`](../../../studio/scenes/audition/index.html#c11_d30_yes) | 想。等我把这页折个角。……下回就从这儿接着… | 先回答想，折好书角才补上下一句，像约好了还会回来。 | 552 | [`68a1fb4e122f`](../../../assets/audio/voice/vo_c11_d30_yes.mp3) |
