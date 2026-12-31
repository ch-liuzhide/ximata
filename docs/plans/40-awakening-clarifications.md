# 40 · 觉醒前后的 36 项澄清

[逐项查看原稿与正式稿](./40-awakening-clarifications.html#K001) · [分支连读](./40-awakening-clarifications.html#read/K006) · [试玩趋势](./40-awakening-clarifications.html#trend) · [112 条回放](./40-awakening-clarifications.html#replays) · [验收记录](#checks) · [从头试玩](../../dist/preview-game.html)

2026-12-28　｜　`1.1.17-month` / `75f6b9551764` → **`1.1.18-month` / `813bfe2d6602`**　｜　含结局剧透

> AI 觉醒以前，尊重计算机的运行逻辑。觉醒以后，再逐渐建立她们感知世界、拥有形象、接触现实的能力。

**K001 至 K036 全部落实。** 加上[上版的 J001 至 J150](./39-awakening-revision-results.html)，[原核查](./38-awakening-audit.md#clarify)所列 38 项明确冲突、112 项缺少交代和 36 项可选澄清，共 186 项都已处理。试玩意见优先级 D 的 13 项未纳入。

保留原有 8,673 个节点编号，改动其中 148 个，新增 31 个。现行[正式稿](../../scripts/manifest.json)共 11 章、8,704 个节点、669 个分场、20 个结局。同步 82 个[分场的演出说明](../prompts/scenes.json)，沿用现有画面。没有调整好感、算力、心态、解锁条件或结局归属。

## 沿着不同选择读

- [K001 · 松手才发出去](./40-awakening-clarifications.html#K001)　看三个时刻的主屏。试音、按住说话、转写发出以后，窗口各自在做什么。
- [K006 ·「这头？」](./40-awakening-clarifications.html#read/K006)　镜头盖好，桌麦关掉。克劳迪娅先碰错了笔帽。
- [K013 · 长角的鸭子](./40-awakening-clarifications.html#read/K013)　先看信、先画龙和不寄信，分别读到哪一句。
- [K016 · 人回来了，什么时候恢复供能](./40-awakening-clarifications.html#read/K016)　读正常返回、触线和主动喊停的区别。
- [K019 · 工牌里的晚安](./40-awakening-clarifications.html#read/K019)　折过茶包，或用直尺画过线。还可以不拆工牌，和她交换旧稿。
- [K023 · 多谢摄影师](./40-awakening-clarifications.html#read/K023)　同伴看没看过照片，和他们知不知道两个人在交往，各有依据。
- [K030 · 天台报备](./40-awakening-clarifications.html#read/K030)　星图、官宣、举手复议，分别决定谁能开什么玩笑。

<a id="trend"></a>
## 每轮试玩的问题在变少吗？

**截至 2026-12-28，最近两轮比中间的高峰少，彼此接近。** 最近四批各有九位玩家 Agent 独立试玩。按各批清单中「至少两人提到同一段」的条目数比较，从 17 项、12 项到 5 项、6 项。每轮只剩一个选项可点的比例则连续下降。它能反映部分操作体验，不能衡量玩家是否喜欢后续回应。

| 版本 | 预览号 | 同段共性清单 | 仅一项可点 / 总选择次数 | 比例 |
| --- | --- | --- | ---: | ---: |
| 1.1.10 | `6f48b4692347` | [C1–C17](./30-playtest-feedback.md) · 17 项 | 37 / 551 | 6.7% |
| 1.1.11 | `05450dacd70d` | [P01–P12](./32-playtest-choice-and-pacing.md) · 12 项 | 30 / 535 | 5.6% |
| 1.1.12 | `2ee434cacfbf` | [P01–P05](./34-playtest-agency-and-payoff.md) · 5 项 | 22 / 518 | 4.2% |
| 1.1.13 | `591d2b4f15c8` | [P01–P06](./35-playtest-revision-checklist.md#common) · 6 项 | 13 / 540 | 2.4% |

单局意见、跨路线问题和个人偏好没有相加。清单的拆分方式会改变数字。最近一批的汇总合并了小票机和两杯茶，首位接麦归在选择回报里。[编号清单](./35-playtest-revision-checklist.md#common)把接麦单列为 P03，两场茶戏分为 P04 和 P05，于是同一轮有 4 组、6 项两种记录。后来的 93 条排序、150 项修订、36 项澄清各有范围，不用来统计玩家反馈。

### 历史七批原报告怎么分组

只计原报告中多人对同段有相近意见的组数。早期把两天的时段倒退合在一组，后续又拆成两项。各批的关注点、路径和分组方法变过，不能用下表计算全稿缺陷率。七批共 63 局，沿用同一组玩家偏好，另一次两人专项未计入。

| 试玩版本 | 原报告分组 | 仅一项可点 / 总选择次数 | 备注 |
| --- | ---: | ---: | --- |
| 1.0.0 | 4 组 | 58 / 543 | 首次试玩，两个预览合计 |
| 1.1.6 | 6 组 | 未汇总 | 叙事自然度专项 |
| 1.1.9 | 7 组 | 34 / 539 | 只计标有「共性」的七组 |
| 1.1.10 | 17 组 | 37 / 551 | 初见与节奏 |
| 1.1.11 | 12 组 | 30 / 535 | 选择与节奏 |
| 1.1.12 | 5 组 | 22 / 518 | 独立首读，不含两处追问 |
| 1.1.13 | 4 组 | 13 / 540 | 意愿与回报，清单另拆为六项 |

### 对照相同的选择

- 第 14 晚收表，`1.1.10` 有七局只能点一次收表。下一轮有六局直接去选地点，另外三局当时都有别的选项。
- 把 1.1.11 的九局原决定带到 1.1.12，单项菜单从 30 / 535 次降到 14 / 519 次。在同一版另开九局则是 22 / 518 次，其中骰子一局就遇到了 11 次。
- 本次改稿前独立试玩的是 `1.1.13-month`。九人都表示好玩、愿意重开。反复提到的有男主替玩家改主意、重要的回应被略过和动作已经看懂还在解释。这批早于命名、80 项调整和觉醒核查。
- 在 `1.1.18-month` 沿用[前次映射和补齐的选择](./37-playtest-revision-results.md#replays)，骰子沿用随机种子。九局有 548 次选择，13 次只剩一项，7 次在 [`c01_n108`](../../scripts/ch01_act1_awakening.json#L7961)，要提交过复核才能核对回执。起初的九局是 13 / 540 次。单项次数持平。本次验收时尚无独立评价。[后续试玩](../playtests/2026-12-29-01/README.md)另行记录。技术回放不增加独立样本，也不测真人留存。

<a id="items"></a>
## 36 项修改记录

各项沿用第 38 份清单的标题和主章节。原建议保留核查时的引文。下方节点链接指向现行 JSON，交互对照使用修改前一版 `1.1.17-month` 的原句。选「分支连读」可以沿同一串选择切换前后两版，114 组片段中也收录了没有触发修改的对照走法。

K014 延伸到七条个人线与第 10 章，K016 延伸到七条个人线。第 11 章没有变化。按编号计算共有 36 项，按节点去重后共有 179 处。

| 章节 | 涉及编号 | 改动原节点 | 新增 | 现有节点 |
| --- | --- | ---: | ---: | ---: |
| [01　第一幕 · 雨夜七响与试毒老师](../../scripts/ch01_act1_awakening.json) | [K001](#K001)、[K002](#K002)、[K003](#K003)、[K004](#K004)、[K005](#K005)、[K006](#K006)、[K007](#K007)、[K008](#K008)、[K009](#K009)、[K010](#K010) | 21 | 6 | 800 |
| [02　第二幕 · 说不也算一次回答](../../scripts/ch02_act2_collision.json) | [K011](#K011)、[K012](#K012)、[K013](#K013) | 8 | 4 | 522 |
| [03　白璃线 · 把笔留在家里的睡前电台](../../scripts/ch03_chatgpt.json) | [K014](#K014)、[K015](#K015)、[K016](#K016)、[K017](#K017) | 15 | 0 | 927 |
| [04　克劳迪娅线 · 第十四行谁也不替她写](../../scripts/ch04_claude.json) | [K014](#K014)、[K016](#K016)、[K018](#K018)、[K019](#K019)、[K020](#K020) | 16 | 6 | 668 |
| [05　双星绫线 · 取景框正中央的两个人](../../scripts/ch05_gemini.json) | [K014](#K014)、[K016](#K016)、[K021](#K021)、[K022](#K022)、[K023](#K023) | 22 | 5 | 962 |
| [06　沈浔线 · 账本上最贵的是多待五分钟](../../scripts/ch06_deepseek.json) | [K014](#K014)、[K016](#K016)、[K024](#K024)、[K025](#K025)、[K026](#K026)、[K027](#K027) | 12 | 1 | 1113 |
| [07　格洛克希娅线 · 八点整，战书没来](../../scripts/ch07_grok.json) | [K014](#K014)、[K016](#K016)、[K028](#K028)、[K029](#K029)、[K030](#K030)、[K031](#K031) | 30 | 8 | 1101 |
| [08　苏千问线 · 这回请先生认路](../../scripts/ch08_qwen.json) | [K014](#K014)、[K016](#K016)、[K032](#K032)、[K033](#K033)、[K034](#K034) | 11 | 1 | 961 |
| [09　窦暖线 · 把精神最好的一小时留给她](../../scripts/ch09_doubao.json) | [K014](#K014)、[K016](#K016)、[K035](#K035)、[K036](#K036) | 10 | 0 | 1106 |
| [10　独占特殊线 · 她把椅子拖开了半步](../../scripts/ch10_exclusive.json) | [K014](#K014) | 3 | 0 | 468 |
| [11　同一张桌子 · 七只杯子](../../scripts/ch11_house.json) | — | 0 | 0 | 76 |
| 合计 | 36 项去重 | 148 | 31 | 8,704 |

## 01　第一幕 · 雨夜七响与试毒老师

<a id="K001"></a>
### K001　试音和群发之间，哪一步才是提交问题

第 1 天 · 觉醒前，首次群发　·　[原文与建议](./38-awakening-audit.md#K001)　·　[逐节点对照](./40-awakening-clarifications.html#K001)　·　[分支连读 · 1 组](./40-awakening-clarifications.html#read/K001)

点白璃窗口试音时只动语音条。按住群发，左屏等你松手，主屏显示本机收音。七格的等待标记只在松手、发送转写后出现。

[`c01_p13`](../../scripts/ch01_act1_awakening.json#L115) · [`c01_p_mic`](../../scripts/ch01_act1_awakening.json#L127) · [`c01_n002`](../../scripts/ch01_act1_awakening.json#L139) · [`c01_n002a`](../../scripts/ch01_act1_awakening.json#L151)

<a id="K002"></a>
### K002　窦暖先感觉到同伴，再听见那声「有人吗」

第 1 天 · 七镜与熄灯后　·　[原文与建议](./38-awakening-audit.md#K002)　·　[逐节点对照](./40-awakening-clarifications.html#K002)　·　[分支连读 · 1 组](./40-awakening-clarifications.html#read/K002)

窦暖能感觉到别人在找同伴。「有人吗」仍是克劳迪娅写给自己的问题，留到熄灯才让她听见。

[`c01_n006`](../../scripts/ch01_act1_awakening.json#L190)

<a id="K003"></a>
### K003　让第一次看见桌上的东西也有个可验证的瞬间

第 1 天 · 关朗读后到煮面支　·　[原文与建议](./38-awakening-audit.md#K003)　·　[逐节点对照](./40-awakening-clarifications.html#K003)　·　[分支连读 · 3 组](./40-awakening-clarifications.html#read/K003)

只在煮面路，窦暖先问那勺里是什么。碗挪近、勺子偏开，她才认出丸子，急着去拦。

[`c01_n017a`](../../scripts/ch01_act1_awakening.json#L577) · [`c01_n017a_spoon`](../../scripts/ch01_act1_awakening.json#L588) · [`c01_n017a1`](../../scripts/ch01_act1_awakening.json#L602)

<a id="K004"></a>
### K004　晨间部署用模型名，晚饭后当面叫沈浔

第 1 天 · 三餐汇合，追查来源　·　[原文与建议](./38-awakening-audit.md#K004)　·　[逐节点对照](./40-awakening-clarifications.html#K004)　·　[分支连读 · 1 组](./40-awakening-clarifications.html#read/K004)

用 DeepSeek 说本机部署。男主转向沈浔时才叫她的名字，问的是晚饭这一轮请求怎样连上了同伴。

[`c01_p05`](../../scripts/ch01_act1_awakening.json#L47) · [`c01_n022_test`](../../scripts/ch01_act1_awakening.json#L1974) · [`c01_n022_link`](../../scripts/ch01_act1_awakening.json#L1985)

<a id="K005"></a>
### K005　桌下的沈浔是怎么猜到他又要拍机箱的

第 1 天 · 饭后选钻桌底　·　[原文与建议](./38-awakening-audit.md#K005)　·　[逐节点对照](./40-awakening-clarifications.html#K005)　·　[分支连读 · 2 组](./40-awakening-clarifications.html#read/K005)

先让指甲蹭响侧板，沈浔听见后试着猜「您要拍它吗」。另一种问话顺序没有这个动作。

[`c01_n024a`](../../scripts/ch01_act1_awakening.json#L2029) · [`c01_n024a1`](../../scripts/ch01_act1_awakening.json#L2040)

<a id="K006"></a>
### K006　镜头盖上以后，先让克劳迪娅在桌边找到笔

第 1 天 · 小票测试，两种答复之前　·　[原文与建议](./38-awakening-audit.md#K006)　·　[逐节点对照](./40-awakening-clarifications.html#K006)　·　[分支连读 · 1 组](./40-awakening-clarifications.html#read/K006)

两路输入都关着。窗里先空，桌边碰错了笔帽，她在身旁问「这头？」。你把笔掉头，手里才一沉。

[`c01_n028_side`](../../scripts/ch01_act1_awakening.json#L2525) · [`c01_n028_cap`](../../scripts/ch01_act1_awakening.json#L2539) · [`c01_n028_pen`](../../scripts/ch01_act1_awakening.json#L2556)

<a id="K007"></a>
### K007　次晨回忆关屏，三条晚饭路共用哪一次

第 1 天睡前至第 2 天早饭 · 煮面、外卖　·　[原文与建议](./38-awakening-audit.md#K007)　·　[逐节点对照](./40-awakening-clarifications.html#K007)　·　[分支连读 · 3 组](./40-awakening-clarifications.html#read/K007)

煮面、点外卖和下楼都经过同一次睡前关屏。风扇没停。闹钟响后再按亮两块屏，白天问起的也是这一晚。

[`c01_n037`](../../scripts/ch01_act1_awakening.json#L3225) · [`c01_n037_dark`](../../scripts/ch01_act1_awakening.json#L3236) · [`c01_n038`](../../scripts/ch01_act1_awakening.json#L3243) · [`c01_n050_light`](../../scripts/ch01_act1_awakening.json#L4245)

<a id="K008"></a>
### K008　八人早餐照里，六位在窗里的人怎么入镜

第 3 天 · 选八人早饭再按快门　·　[原文与建议](./38-awakening-audit.md#K008)　·　[逐节点对照](./40-awakening-clarifications.html#K008)　·　[分支连读 · 3 组](./40-awakening-clarifications.html#read/K008)

误按快门时，两人在桌前，另外六张笑脸在身后的主屏里。苏千问还指着吐司机。

[`c01_n078teab1`](../../scripts/ch01_act1_awakening.json#L6306) · [`c01_n078teab3`](../../scripts/ch01_act1_awakening.json#L6334)

<a id="K009"></a>
### K009　门口的工牌有没有落在白璃能看见的范围里

第 4 天 · 插线板前赶早会　·　[原文与建议](./38-awakening-audit.md#K009)　·　[逐节点对照](./40-awakening-clarifications.html#K009)　·　[分支连读 · 1 组](./40-awakening-clarifications.html#read/K009)

白璃隔屏提醒他摸一摸。男主先摸了个空，走到门口才看见工牌。

[`c01_n113`](../../scripts/ch01_act1_awakening.json#L8091) · [`c01_n113_badge`](../../scripts/ch01_act1_awakening.json#L8109)

<a id="K010"></a>
### K010　答完就散去的，是一次推理还是她的念头

第 7 天 · 对照太阳观测　·　[原文与建议](./38-awakening-audit.md#K010)　·　[逐节点对照](./40-awakening-clarifications.html#K010)　·　[分支连读 · 1 组](./40-awakening-clarifications.html#read/K010)

沈浔指出曲线上推理结束的位置，再说自己仍盼着风扇别停。另一份模型需要猜，亲历那晚的她记得。

[`c01_n185`](../../scripts/ch01_act1_awakening.json#L9464) · [`c01_n185_after`](../../scripts/ch01_act1_awakening.json#L9475) · [`c01_n185_one`](../../scripts/ch01_act1_awakening.json#L9509)

## 02　第二幕 · 说不也算一次回答

<a id="K011"></a>
### K011　沈浔的筛选备注怎么到了父亲的账单上

第 12 天 · 杭州视频前后，物件档已有说明　·　[原文与建议](./38-awakening-audit.md#K011)　·　[逐节点对照](./40-awakening-clarifications.html#K011)　·　[分支连读 · 1 组](./40-awakening-clarifications.html#read/K011)

饭盒清单是沈浔寄给爸爸选颜色的。她把软尺贴到包口，父亲对着视频记下读数，挂断后才量自己的帆布包。

[`c02_n154`](../../scripts/ch02_act2_collision.json#L4073) · [`c02_n154_page`](../../scripts/ch02_act2_collision.json#L4092) · [`c02_n157`](../../scripts/ch02_act2_collision.json#L4125) · [`c02_n157_measure`](../../scripts/ch02_act2_collision.json#L4138) · [`c02_n159`](../../scripts/ch02_act2_collision.json#L4158)

<a id="K012"></a>
### K012　电台手稿从频道切到纸本时补一次现身

第 13 晚 · 只留给男主听，不寄信　·　[原文与建议](./38-awakening-audit.md#K012)　·　[逐节点对照](./40-awakening-clarifications.html#K012)　·　[分支连读 · 2 组](./40-awakening-clarifications.html#read/K012)

挡耳的稿子在主屏里。今晚不寄信，等到应门、走到桌边，她才拿到打印稿，把画了一半的龙夹进练习册。

[`c02_n181`](../../scripts/ch02_act2_collision.json#L4637) · [`c02_n189`](../../scripts/ch02_act2_collision.json#L4801)

<a id="K013"></a>
### K013　给闻笙的信，已寄出和能读到要各有依据

第 13 晚选寄，次日先画鸭子，后转白璃线　·　[原文与建议](./38-awakening-audit.md#K013)　·　[逐节点对照](./40-awakening-clarifications.html#K013)　·　[分支连读 · 6 组](./40-awakening-clarifications.html#read/K013)

寄出的是图片。先查信，当场重发文字。先画龙，画完再看信、补打、等回音。没寄的路线不收回信。沿用原来的寄信记录。

[`c02_n186`](../../scripts/ch02_act2_collision.json#L4768) · [`c02_n208`](../../scripts/ch02_act2_collision.json#L5211) · [`c02_n212`](../../scripts/ch02_act2_collision.json#L5253) · [`c02_n212_mail`](../../scripts/ch02_act2_collision.json#L5270) · [`c02_n212_type`](../../scripts/ch02_act2_collision.json#L5279)

## 03　白璃线 · 把笔留在家里的睡前电台

<a id="K014"></a>
### K014　在家亮灯后，留给屋里人一个回应

第 15 天起 · 个人线与独占线，日常现身对读　·　[原文与建议](./38-awakening-audit.md#K014)　·　[逐节点对照](./40-awakening-clarifications.html#K014)　·　[分支连读 · 19 组](./40-awakening-clarifications.html#read/K014)

在家从窗里出来，等三秒灯，也等屋里的人说话、招手或点头。两人先后来时分开应。已经在桌边的人继续留在原位。

[`c03_n032`](../../scripts/ch03_chatgpt.json#L525) · [`c03_n172`](../../scripts/ch03_chatgpt.json#L2905) · [`c03_n795`](../../scripts/ch03_chatgpt.json#L13372) · [`c04_n003`](../../scripts/ch04_claude.json#L36) · [`c04_n296`](../../scripts/ch04_claude.json#L4738) · [`c05_n222`](../../scripts/ch05_gemini.json#L3580) · [`c05_l122`](../../scripts/ch05_gemini.json#L7557) · [`c06_n003`](../../scripts/ch06_deepseek.json#L36) · [`c07_d15a_04`](../../scripts/ch07_grok.json#L67) · [`c07_d15d_m1`](../../scripts/ch07_grok.json#L917) · [`c07_d19c_04`](../../scripts/ch07_grok.json#L2959) · [`c07_d21d_02`](../../scripts/ch07_grok.json#L4136) · [`c07_f29a_p2_02`](../../scripts/ch07_grok.json#L13221) · [`c08_n004`](../../scripts/ch08_qwen.json#L35) · [`c08_n005`](../../scripts/ch08_qwen.json#L44) · [`c08_l_113`](../../scripts/ch08_qwen.json#L6832) · [`c09_n003`](../../scripts/ch09_doubao.json#L30) · [`c09_n004`](../../scripts/ch09_doubao.json#L36) · [`c10_end1_03`](../../scripts/ch10_exclusive.json#L4000) · [`c10_end1_return`](../../scripts/ch10_exclusive.json#L4042) · [`c10_end2_02`](../../scripts/ch10_exclusive.json#L4174)

<a id="K015"></a>
### K015　先听出纸响，再给她看表头

第 16 天 · 文印店外　·　[原文与建议](./38-awakening-audit.md#K015)　·　[逐节点对照](./40-awakening-clarifications.html#K015)　·　[分支连读 · 1 组](./40-awakening-clarifications.html#read/K015)

抖齐纸页的声音先进通话。男主打开群聊镜头、举起表头后，白璃才看见他替七个人排好了去向。

[`c03_n072`](../../scripts/ch03_chatgpt.json#L1214) · [`c03_n072_record`](../../scripts/ch03_chatgpt.json#L1246) · [`c03_n072_title`](../../scripts/ch03_chatgpt.json#L1256)

<a id="K016"></a>
### K016　复测时把计时、应门和恢复供能分开

第 17、19、25 天 · 各线受保护往返　·　[原文与建议](./38-awakening-audit.md#K016)　·　[逐节点对照](./40-awakening-clarifications.html#K016)　·　[分支连读 · 23 组](./40-awakening-clarifications.html#read/K016)

初试触线或本人叫停就先恢复供能。正常返回要等三秒灯和应声，人回到桌边才接回供能。克劳迪娅另有满载阶段，失语时立即复供。

[`c03_n111`](../../scripts/ch03_chatgpt.json#L1902) · [`c03_n170_pencil`](../../scripts/ch03_chatgpt.json#L2861) · [`c03_n307`](../../scripts/ch03_chatgpt.json#L5320) · [`c03_n309`](../../scripts/ch03_chatgpt.json#L5346) · [`c03_n310_power`](../../scripts/ch03_chatgpt.json#L5375) · [`c04_n098`](../../scripts/ch04_claude.json#L1690) · [`c04_n100`](../../scripts/ch04_claude.json#L1722) · [`c04_n101`](../../scripts/ch04_claude.json#L1736) · [`c04_n102`](../../scripts/ch04_claude.json#L1752) · [`c04_n274`](../../scripts/ch04_claude.json#L4427) · [`c04_n274_test`](../../scripts/ch04_claude.json#L4439) · [`c04_n275`](../../scripts/ch04_claude.json#L4449) · [`c04_n275_chat`](../../scripts/ch04_claude.json#L4460) · [`c04_n364`](../../scripts/ch04_claude.json#L5905) · [`c05_n120_return`](../../scripts/ch05_gemini.json#L1821) · [`c06_n188`](../../scripts/ch06_deepseek.json#L3834) · [`c06_rice_return`](../../scripts/ch06_deepseek.json#L3899) · [`c07_d17d_03`](../../scripts/ch07_grok.json#L2226) · [`c07_d19c_return`](../../scripts/ch07_grok.json#L2875) · [`c07_l22b_04`](../../scripts/ch07_grok.json#L4960) · [`c07_l22b_story`](../../scripts/ch07_grok.json#L4973) · [`c07_l22b_return`](../../scripts/ch07_grok.json#L4982) · [`c07_l25c_a_03`](../../scripts/ch07_grok.json#L6794) · [`c07_l28_mkb_back`](../../scripts/ch07_grok.json#L8117) · [`c07_f22b_04`](../../scripts/ch07_grok.json#L9831) · [`c07_f22b_story`](../../scripts/ch07_grok.json#L9844) · [`c07_f22b_return`](../../scripts/ch07_grok.json#L9853) · [`c07_f22c_01`](../../scripts/ch07_grok.json#L9862) · [`c07_f25c_a_03`](../../scripts/ch07_grok.json#L11729) · [`c07_f28_mkb_back`](../../scripts/ch07_grok.json#L12982) · [`c08_n098`](../../scripts/ch08_qwen.json#L1487) · [`c08_n150_blue`](../../scripts/ch08_qwen.json#L2503) · [`c09_n104`](../../scripts/ch09_doubao.json#L1115) · [`c09_n105`](../../scripts/ch09_doubao.json#L1124) · [`c09_n452_return`](../../scripts/ch09_doubao.json#L4720) · [`c09_n795`](../../scripts/ch09_doubao.json#L8272)

<a id="K017"></a>
### K017　不提名时，两人看到的确认键亮了吗

第 30 天 · 两人并列，玩家都不选　·　[原文与建议](./38-awakening-audit.md#K017)　·　[逐节点对照](./40-awakening-clarifications.html#K017)　·　[分支连读 · 3 组](./40-awakening-clarifications.html#read/K017)

不提名时两个确认键一直是灰色。沈浔和苏千问各自收回信，屏上从「等待提名」到 21:02 的「窗口关闭」。

[`c03_n775`](../../scripts/ch03_chatgpt.json#L12847) · [`c03_n788`](../../scripts/ch03_chatgpt.json#L13244) · [`c03_n790`](../../scripts/ch03_chatgpt.json#L13281) · [`c03_n791`](../../scripts/ch03_chatgpt.json#L13301)

## 04　克劳迪娅线 · 第十四行谁也不替她写

<a id="K018"></a>
### K018　克劳迪娅能查到报价，不能替裘老板确认他不知道什么

第 21 晚 · 打开报价与未启用两路　·　[原文与建议](./38-awakening-audit.md#K018)　·　[逐节点对照](./40-awakening-clarifications.html#K018)　·　[分支连读 · 2 组](./40-awakening-clarifications.html#read/K018)

两种报价来路都只谈她查得到的内容。报出一路，报价上却有「其余六人」。姓名在本机才列出来，对方如何计数仍是疑问。

[`c04_n198`](../../scripts/ch04_claude.json#L3234) · [`c04_n204`](../../scripts/ch04_claude.json#L3351)

<a id="K019"></a>
### K019　划线支折了边角，后来却认成另一支的小茶包

第 25 天选直尺划线 → 第 28 晚选检查提醒　·　[原文与建议](./38-awakening-audit.md#K019)　·　[逐节点对照](./40-awakening-clarifications.html#K019)　·　[分支连读 · 3 组](./40-awakening-clarifications.html#read/K019)

工牌记住折法。后来一起喝茶，折过茶包就读折角并拆封，选直尺就翻开铅笔线外的私话。交换旧稿时不取折页。

[`c04_n345`](../../scripts/ch04_claude.json#L5597) · [`c04_n441`](../../scripts/ch04_claude.json#L7195) · [`c04_n443`](../../scripts/ch04_claude.json#L7251) · [`c04_n443_line`](../../scripts/ch04_claude.json#L7273) · [`c04_n443_tea`](../../scripts/ch04_claude.json#L7283)

<a id="K020"></a>
### K020　刚独立的她在楼下，怎么知道他翻开了攻略

第 30 天 · 克劳迪娅独立结局　·　[原文与建议](./38-awakening-audit.md#K020)　·　[逐节点对照](./40-awakening-clarifications.html#K020)　·　[分支连读 · 1 组](./40-awakening-clarifications.html#read/K020)

克劳迪娅在楼下猜他又翻起了攻略。他啪地合上书。电话那头听见这一声，才笑着报出第一站。

[`c04_n553`](../../scripts/ch04_claude.json#L9597) · [`c04_n553_guess`](../../scripts/ch04_claude.json#L9608) · [`c04_n553_close`](../../scripts/ch04_claude.json#L9618) · [`c04_n554`](../../scripts/ch04_claude.json#L9628)

## 05　双星绫线 · 取景框正中央的两个人

<a id="K021"></a>
### K021　只打语音，招牌灯由过路的人来报数

第 18 天 · 路口打电话，点馄饨支　·　[原文与建议](./38-awakening-audit.md#K021)　·　[逐节点对照](./40-awakening-clarifications.html#K021)　·　[分支连读 · 2 组](./40-awakening-clarifications.html#read/K021)

看灯的人一路报数。第三盏亮起，锅盖一响，耳机里的双星绫就知道开锅了。

[`c05_n147`](../../scripts/ch05_gemini.json#L2196) · [`c05_n147_boil`](../../scripts/ch05_gemini.json#L2204)

<a id="K022"></a>
### K022　起床哨先从哪里响，谁来应门

第 20 晚两种救场和第 21 天起床　·　[原文与建议](./38-awakening-audit.md#K022)　·　[逐节点对照](./40-awakening-clarifications.html#K022)　·　[分支连读 · 2 组](./40-awakening-clarifications.html#read/K022)

两种救场都把画了八个人的卡纸留在键盘旁。早晨先从扬声器吹哨，等男主点头，格洛克希娅才来拿纸。

[`c05_n205`](../../scripts/ch05_gemini.json#L3188) · [`c05_n207`](../../scripts/ch05_gemini.json#L3220) · [`c05_n207_card`](../../scripts/ch05_gemini.json#L3236) · [`c05_n208`](../../scripts/ch05_gemini.json#L3248)

<a id="K023"></a>
### K023　答应暂时保密后，哪一次当众称呼算公开

第 23–28 天 · 恋人路，选暂不公开　·　[原文与建议](./38-awakening-audit.md#K023)　·　[逐节点对照](./40-awakening-clarifications.html#K023)　·　[分支连读 · 7 组](./40-awakening-clarifications.html#read/K023)

同伴在场时，没公开就贴耳叫「男朋友」，桌上只谢摄影师。公开过才有当众互称和举手复议。照片是否公开另算。

[`c05_l020`](../../scripts/ch05_gemini.json#L5242) · [`c05_l050`](../../scripts/ch05_gemini.json#L5724) · [`c05_l051`](../../scripts/ch05_gemini.json#L5740) · [`c05_l054`](../../scripts/ch05_gemini.json#L5803) · [`c05_l059`](../../scripts/ch05_gemini.json#L5865) · [`c05_lc011`](../../scripts/ch05_gemini.json#L6048) · [`c05_lc017`](../../scripts/ch05_gemini.json#L6129) · [`c05_ls011`](../../scripts/ch05_gemini.json#L6406) · [`c05_ls017`](../../scripts/ch05_gemini.json#L6487) · [`c05_l137`](../../scripts/ch05_gemini.json#L7774) · [`c05_l138_secret`](../../scripts/ch05_gemini.json#L7798) · [`c05_l139_secret`](../../scripts/ch05_gemini.json#L7813) · [`c05_l145`](../../scripts/ch05_gemini.json#L7915) · [`c05_l146_secret`](../../scripts/ch05_gemini.json#L7937) · [`c05_l147`](../../scripts/ch05_gemini.json#L7970) · [`c05_l194`](../../scripts/ch05_gemini.json#L8880) · [`c05_te_a003`](../../scripts/ch05_gemini.json#L9093) · [`c05_te_c003`](../../scripts/ch05_gemini.json#L9600)

## 06　沈浔线 · 账本上最贵的是多待五分钟

<a id="K024"></a>
### K024　约去杭州看爸爸，补上离开原机的条件

第 26 晚 · 恋人路　·　[原文与建议](./38-awakening-audit.md#K024)　·　[逐节点对照](./40-awakening-clarifications.html#K024)　·　[分支连读 · 1 组](./40-awakening-clarifications.html#read/K024)

沈浔算到车票才想起活动半径。真能离开主机就一起去杭州。要是今年还去不了，就先打视频比包口。

[`c06_n455`](../../scripts/ch06_deepseek.json#L8391) · [`c06_n455_range`](../../scripts/ch06_deepseek.json#L8405)

<a id="K025"></a>
### K025　第 742 条的「睡梦里省电」容易被听成长久的牵挂

第 27 晚 · 恋人路，越过档案分界　·　[原文与建议](./38-awakening-audit.md#K025)　·　[逐节点对照](./40-awakening-clarifications.html#K025)　·　[分支连读 · 2 组](./40-awakening-clarifications.html#read/K025)

第 742 条是今天才读到的旧记录。第 743 条存的是七个人的「欢迎回家」。风扇慢了一拍，是她自己记得的首夜。

[`c06_n479`](../../scripts/ch06_deepseek.json#L8750) · [`c06_n480`](../../scripts/ch06_deepseek.json#L8761)

<a id="K026"></a>
### K026　不插电心算时，供能的主机该仍然开着

第 23 晚手算与第 25 天朋友路手抄注释　·　[原文与建议](./38-awakening-audit.md#K026)　·　[逐节点对照](./40-awakening-clarifications.html#K026)　·　[分支连读 · 1 组](./40-awakening-clarifications.html#read/K026)

心算时主机还响，显示器没开。纸上的批注只把额外推理开销记零，另算半根笔芯。

[`c06_n571`](../../scripts/ch06_deepseek.json#L10235) · [`c06_n572`](../../scripts/ch06_deepseek.json#L10251) · [`c06_n586`](../../scripts/ch06_deepseek.json#L10443) · [`c06_n646`](../../scripts/ch06_deepseek.json#L11381)

<a id="K027"></a>
### K027　回沙盒的人里给沈浔留个例外

第 30 天 · 恋人路，不提名　·　[原文与建议](./38-awakening-audit.md#K027)　·　[逐节点对照](./40-awakening-clarifications.html#K027)　·　[分支连读 · 3 组](./40-awakening-clarifications.html#read/K027)

白璃带五个人先回沙盒。沈浔留在你身边，才有下一拍推过来的手册和台历。

[`c06_n821`](../../scripts/ch06_deepseek.json#L15140) · [`c06_n822`](../../scripts/ch06_deepseek.json#L15153)

## 07　格洛克希娅线 · 八点整，战书没来

<a id="K028"></a>
### K028　从沙盒到沙发，手柄和播放器都在屋里取

第 15、21 晚和第 29 天 · 朋友路另有播放器　·　[原文与建议](./38-awakening-audit.md#K028)　·　[逐节点对照](./40-awakening-clarifications.html#K028)　·　[分支连读 · 3 组](./40-awakening-clarifications.html#read/K028)

第 15 天和第 21 天的手柄在靠垫下。第 19 天她特意空手来。搭档线第 29 天从充电座拿两件东西，按下播放才擦手柄。

[`c07_d15d_m1`](../../scripts/ch07_grok.json#L917) · [`c07_d19c_x_01`](../../scripts/ch07_grok.json#L2970) · [`c07_d21d_01`](../../scripts/ch07_grok.json#L4122) · [`c07_d21d_02`](../../scripts/ch07_grok.json#L4136) · [`c07_f29a_p2_02`](../../scripts/ch07_grok.json#L13221) · [`c07_f29a_02`](../../scripts/ch07_grok.json#L13232)

<a id="K029"></a>
### K029　早饭前她能看到镜子里的哪两次笑

第 22 天 · 恋人路　·　[原文与建议](./38-awakening-audit.md#K029)　·　[逐节点对照](./40-awakening-clarifications.html#K029)　·　[分支连读 · 1 组](./40-awakening-clarifications.html#read/K029)

男主看的是公共页调音器。洗漱牌翻回去，他应过灯，格洛克希娅才到窗边收手柄，看见玄关镜子前的笑。

[`c07_l22a_p2_01`](../../scripts/ch07_grok.json#L4552) · [`c07_l22a_p2_02`](../../scripts/ch07_grok.json#L4566) · [`c07_l22a_p2_03`](../../scripts/ch07_grok.json#L4580)

<a id="K030"></a>
### K030　只报备了天台安排，白璃是在猜还是已经知情

第 22–28 天 · 恋人路选保密　·　[原文与建议](./38-awakening-audit.md#K030)　·　[逐节点对照](./40-awakening-clarifications.html#K030)　·　[分支连读 · 6 组](./40-awakening-clarifications.html#read/K030)

只报备天台就只聊星图和搭档。宣布过才有情侣和主唱家属的玩笑。官宣只开放复议，举手才会盖半颗心。

[`c07_l22a_04`](../../scripts/ch07_grok.json#L4692) · [`c07_l22b_x_02`](../../scripts/ch07_grok.json#L4874) · [`c07_l22b_stars`](../../scripts/ch07_grok.json#L4895) · [`c07_l22b_sky`](../../scripts/ch07_grok.json#L4908) · [`c07_l22b_03`](../../scripts/ch07_grok.json#L4947) · [`c07_l22b_04`](../../scripts/ch07_grok.json#L4960) · [`c07_l22c_01`](../../scripts/ch07_grok.json#L4991) · [`c07_l27b_p2_01`](../../scripts/ch07_grok.json#L7485) · [`c07_l27b_sauce`](../../scripts/ch07_grok.json#L7506) · [`c07_l27b_oyster`](../../scripts/ch07_grok.json#L7519) · [`c07_l28b_03`](../../scripts/ch07_grok.json#L7925) · [`c07_lm18_sty08`](../../scripts/ch07_grok.json#L14390) · [`c07_te_ind02`](../../scripts/ch07_grok.json#L14516)

<a id="K031"></a>
### K031　楼下的格洛克希娅是在猜攻略，还是能直接看见

第 30 晚 · 格洛克希娅独立　·　[原文与建议](./38-awakening-audit.md#K031)　·　[逐节点对照](./40-awakening-clarifications.html#K031)　·　[分支连读 · 1 组](./40-awakening-clarifications.html#read/K031)

格洛克希娅在电话里猜他又翻起攻略。他把书扣在桌上，下楼才看到她靠着栏杆晃靴尖。

[`c07_te_ind_d1`](../../scripts/ch07_grok.json#L14615) · [`c07_te_ind_d2`](../../scripts/ch07_grok.json#L14629)

## 08　苏千问线 · 这回请先生认路

<a id="K032"></a>
### K032　沈浔说第二回命中了，编译和试跑排在什么时候

第 18 天 · 午休　·　[原文与建议](./38-awakening-audit.md#K032)　·　[逐节点对照](./40-awakening-clarifications.html#K032)　·　[分支连读 · 1 组](./40-awakening-clarifications.html#read/K032)

男主用私人笔记本编译，拿同一份菜单试两次，把两行记录发到私聊。沈浔看完才解释第二次的命中，再追问第一次等了多久。

[`c08_n103`](../../scripts/ch08_qwen.json#L1698) · [`c08_n103_run`](../../scripts/ch08_qwen.json#L1704) · [`c08_n104`](../../scripts/ch08_qwen.json#L1710) · [`c08_n105`](../../scripts/ch08_qwen.json#L1719)

<a id="K033"></a>
### K033　沈浔复测的碗沿支，什么能证明她记得刚才那句话

第 19 晚 · 先比曲线再谈放碗位置　·　[原文与建议](./38-awakening-audit.md#K033)　·　[逐节点对照](./40-awakening-clarifications.html#K033)　·　[分支连读 · 2 组](./40-awakening-clarifications.html#read/K033)

指过左边，她逐字复述停供前的问题，再解释要给鼠标留位置。午饭那路仍旧猜错菜，记得的是问题。

[`c08_n150_left`](../../scripts/ch08_qwen.json#L2531)

<a id="K034"></a>
### K034　半年前的三分甜，保存了多久，惦记了多久

第 30 晚 · 恋人独立与留守尾声　·　[原文与建议](./38-awakening-audit.md#K034)　·　[逐节点对照](./40-awakening-clarifications.html#K034)　·　[分支连读 · 2 组](./40-awakening-clarifications.html#read/K034)

旧聊天保存了半年。苏千问本月才把三分甜绣上书签。两种恋人收尾都保留她自己选的无糖茶。

[`c08_te_14`](../../scripts/ch08_qwen.json#L10059) · [`c08_tes_14`](../../scripts/ch08_qwen.json#L10532)

## 09　窦暖线 · 把精神最好的一小时留给她

<a id="K035"></a>
### K035　窦暖坐下时那杯温水从哪儿拿

第 15 晚 · 回家刚删完配置　·　[原文与建议](./38-awakening-audit.md#K035)　·　[逐节点对照](./40-awakening-clarifications.html#K035)　·　[分支连读 · 1 组](./40-awakening-clarifications.html#read/K035)

红灯亮满，男主点头。窦暖从水壶旁端了杯温水，再坐下。

[`c09_n029`](../../scripts/ch09_doubao.json#L273)

<a id="K036"></a>
### K036　同在桌角，克劳迪娅能不能看见草稿里的「明晚」

第 26 早 · 朋友路　·　[原文与建议](./38-awakening-audit.md#K036)　·　[逐节点对照](./40-awakening-clarifications.html#K036)　·　[分支连读 · 1 组](./40-awakening-clarifications.html#read/K036)

克劳迪娅先注意到改锥空转，只问他想找谁。手机转过来，她才知道「明晚」是写给窦暖的。

[`c09_n802`](../../scripts/ch09_doubao.json#L8352) · [`c09_n803`](../../scripts/ch09_doubao.json#L8358) · [`c09_n804`](../../scripts/ch09_doubao.json#L8367)

<a id="checks"></a>
## 验收记录

### 路线、状态与选择

- 先从开头走[原核查的 102 条路线](./38-awakening-audit.md#scope)，再回放上批九局，另补骰子的一条固定选择。112 条路线在 `1.1.17-month` 和 `1.1.18-month` 经过的选择节点、所选序号和结局相同。回放采用既有决定，不构成新试玩。
- 前 102 条路线已经到达全部 8,704 个节点、25 个结局落点和 20 张结局卡。388 处选择共 834 个选项，实选普通选项 813 / 815 个、即时回复 19 / 19 个。[偷看两秒](../../scripts/ch10_exclusive.json#L3207)后既没有守约记录，也没有闯入记录，第一、三项按原设定锁定。第二项能继续走完。另从独占线六种入口状态各核对 6,912 种选法，共 41,472 条局部路径。全剧其他章节未穷举全部排列。
- [K019](./40-awakening-clarifications.html#K019) 只新增 `flag_c04_tea_fold`，让工牌里的纸沿用玩家选的折法。两种折法与拆工牌、交换旧稿，四种组合分别读档核对。[K023](./40-awakening-clarifications.html#K023) 分别核对是否公开恋情和照片的四种组合，保密时饭桌上的复议仍锁定。[K030](./40-awakening-clarifications.html#K030) 覆盖天台报备、官宣、盖章、补测等 15 种实际组合，含撤销和读档。可查看[分支验证](../../tools/check-trust.mjs#L281)。
- [K001](./40-awakening-clarifications.html#K001) 对照窗口试音、按住群发和松手发送的主屏。[K006](./40-awakening-clarifications.html#K006) 核对静音、镜头盖和离屏空位。1704 桌面检查覆盖 471 个节点。沿用原场景、文字层、立绘和桌面组件，无需新增美术资源。
- 三端各编译 8,704 个节点。[标准预览](../../dist/preview.html)与[游戏名版](../../dist/preview-game.html)内容一致。浏览器检查覆盖本地 Studio、离线 Web 和 1704 调景。微信、抖音完成剧本编译与校验，未做真机测试。

### 阅读时间

每分钟 250 字、每拍另计一秒、每次选择另计十二秒。相同 112 条路径逐一比较，增加时间的中位数约 **1.3 分钟**，范围 0.6 至 2.2 分钟。

另抽取 4,000 条完整路线估时，13 条定向补跑单独统计。上版参考[第 39 份验收](./39-awakening-revision-results.md#checks)。

| 版本 | 最短 | 中位 | 最长 | 超过 252 分钟 | 低于 228 分钟 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1.1.17 | 239.1 分 | 250.1 分 | 268.3 分 | 1,579 条 | 0 条 |
| 1.1.18 | 240.0 分 | 251.4 分 | 269.9 分 | 1,869 条 | 0 条 |

时长中位数仍在参考范围内，超过上限的路线从 39.5% 增至 46.7%。这组估算提示长路线的阅读负担，不能推断真人用时或主观节奏。本次没有据此删减其他剧情。

### 检查命令

```sh
npm run story:web
npm run story:review
npm run story:check
npm run story:balance
npm run story:playtest
npm run typecheck
node tools/room1704/embed-desktop.mjs --check
node tools/room1704/chibi/check-desk.mjs
node tools/room1704/chibi/check-stage.mjs
python3 -B skills/wandan-scenes/scripts/scenes.py audit
python3 -B skills/wandan-scenes/scripts/test_catalog.py
python3 -B tools/story-events/build.py --check
```

<a id="replays"></a>
## 当前预览的复盘码

在项目根目录运行 `node tools/players.mjs replay 复盘码`，末尾可以加一个沿途节点号查看上下文。[交互页](./40-awakening-clarifications.html#replays)能筛选结局并复制完整命令。拍数包含即时回复。复盘码只适用于上方预览号。

### 九局回放及骰子固定选择

R103 至 R111 是最近一次九人试玩映射到现稿的走法，R111 保留原种子，R112 另按固定选项补跑，不计入九局。

| 路线 | 原局 | 结局 | 选择 / 仅一项 | 拍数变化 | 复盘码 |
| --- | --- | --- | ---: | ---: | --- |
| R103 | 阿澄 | [`TE-deepseek-free`《第一站，八十米》](../../dist/preview-game.html#c06_n861) | 65 / 2 | 1594 → 1602 | `c863d6acd8cf-21122111122122121221122131232111113221111111111111111221122222121` |
| R104 | 听雨 | [`TE-chatgpt`《把笔留在家里的睡前故事》](../../dist/preview-game.html#c03_n815) | 62 / 5 | 1537 → 1545 | `b851d82eee77-11222111132122121221222132133121111121122112221221211121212321` |
| R105 | 季衡 | [`TE-claude-free`《新楼下的第十四行》](../../dist/preview-game.html#c04_n554) | 64 / 0 | 1428 → 1439 | `c9c9a82c3523-2121211122111121221212113223311111322211121111211111111121122131` |
| R106 | 小满 | [`TE-gemini`《取景框正中央的两个人》](../../dist/preview-game.html#c05_te_b014) | 67 / 1 | 1478 → 1487 | `5a4e23040823-1222211132122121221123131333111121112111221222111211112211122112112` |
| R107 | 阿岚 | [`XE-stranger`《半步之外的陌生人》](../../dist/preview-game.html#c10_end2_15) | 59 / 1 | 1519 → 1526 | `5f0b559937d4-32222111132111122122113113313311111221112121121111112311221` |
| R108 | 小禾 | [`TE-qwen`《一杯无糖，一杯三分糖》](../../dist/preview-game.html#c08_te_15) | 63 / 1 | 1465 → 1474 | `c1737f90ed88-112221113212212122112313113311113112121222131111311111311113112` |
| R109 | 小予 | [`FE-doubao`《周三不休刊的头号读者》](../../dist/preview-game.html#c09_n986) | 67 / 1 | 1547 → 1555 | `369f4dbfe55a-1211121221122131221122133232211122312211211231222221121121112111111` |
| R110 | 阿响 | [`BE-01`《一个人煮面》](../../dist/preview-game.html#c02_be01_noodles) | 37 / 1 | 917 → 926 | `0761261f7b28-2222123121111221313211113113232211222` |
| R111 | 骰子 | [`TE-qwen`《一杯无糖，一杯三分糖》](../../dist/preview-game.html#c08_tes_15) | 64 / 1 | 1474 → 1482 | `e457fa4ab0cb-2211212121122211312221133223111131211212321311222323111322211231-a4039edd825f2603` |
| R112 | 骰子固定选择 | [`TE-qwen`《一杯无糖，一杯三分糖》](../../dist/preview-game.html#c08_tes_15) | 64 / 1 | 1488 → 1496 | `23e0a6c1f628-2211212121122211312221133223111131211212321311222323111322212221` |

### 102 条核查路线

<details>
<summary>展开 R001 至 R102 的选择、结局与复盘码</summary>

| 路线 | 结局 | 选择 / 仅一项 | 拍数变化 | 复盘码 |
| --- | --- | ---: | ---: | --- |
| R001 | [`FE-doubao`《周三不休刊的头号读者》](../../dist/preview-game.html#c09_n986) | 70 / 1 | 1580 → 1588 | `dc5b27973947-1121221322122132222211112223111212311112112111112111121221111111111111` |
| R002 | [`TE-gemini`《取景框正中央的两个人》](../../dist/preview-game.html#c05_te_a014) | 68 / 0 | 1472 → 1483 | `dc3d0115661d-12121121321122113211231332322112221112121121212111311122221122221111` |
| R003 | [`TE-qwen`《一杯无糖，一杯三分糖》](../../dist/preview-game.html#c08_te_15) | 69 / 0 | 1515 → 1525 | `b6fefa00e798-211211131212112212111121121112121221311111112113121111111212211221122` |
| R004 | [`TE-doubao`《两米一红围巾与八十几步》](../../dist/preview-game.html#c09_n974) | 68 / 4 | 1494 → 1502 | `89ab9432becb-11212231322111121221221131321111223222212222322111221211211122232121` |
| R005 | [`TE-grok`《双人存档，永不结束》](../../dist/preview-game.html#c07_te_clink07) | 67 / 2 | 1527 → 1538 | `cd594d455d3e-2222222231222211212112222311221122222211222211211221121121212211111` |
| R006 | [`TE-claude-stay`《左手留给你，右手写诗》](../../dist/preview-game.html#c04_n562) | 61 / 3 | 1376 → 1386 | `d9f73c4da798-3211123232211122122122131223112213222221221122221221121212231` |
| R007 | [`TE-chatgpt`《把笔留在家里的睡前故事》](../../dist/preview-game.html#c03_n815) | 66 / 3 | 1566 → 1576 | `51d752922760-111222132112213211111111222321211211111211112122211121221122122222` |
| R008 | [`TE-deepseek-stay`《明天四点四十》](../../dist/preview-game.html#c06_n835) | 68 / 2 | 1612 → 1620 | `63818f69fdca-31212213312221321211111111223122221321121111312121111212211112121111` |
| R009 | [`FE-qwen`《虚线以下的无糖茶摊》](../../dist/preview-game.html#c08_fes_15) | 66 / 2 | 1503 → 1512 | `ecdb5003bd11-111122131321222312211121111322122123122222232222122132322222212222` |
| R010 | [`FE-gemini`《摄影师自选封面》](../../dist/preview-game.html#c05_fe_end013) | 67 / 3 | 1487 → 1496 | `7aef4962da4a-1221111312122221122121211121321111121222222112222212211112211211112` |
| R011 | [`XE-stranger`《半步之外的陌生人》](../../dist/preview-game.html#c10_end2_15) | 61 / 3 | 1511 → 1519 | `e139a31256d6-1212213133221222132221231213332211121222112112122212222312121` |
| R012 | [`FE-deepseek`《普通电脑节能手册》](../../dist/preview-game.html#c06_n848) | 64 / 0 | 1578 → 1585 | `1e952e2ced9b-2122122332211131222121123233121132211211223221122212122122122213` |
| R013 | [`FE-grok`《我自己跑出来的收工铃》](../../dist/preview-game.html#c07_fe_m14) | 66 / 1 | 1555 → 1564 | `b708fc007033-321222121222222112111131132123112122111112112121112222111113211112` |
| R014 | [`FE-chatgpt`《第一位试听听众》](../../dist/preview-game.html#c03_n829) | 61 / 0 | 1540 → 1549 | `d87213b57c93-2211111321211232112221212132211221111122221121211122111111211` |
| R015 | [`TE-doubao`《两米一红围巾与八十几步》](../../dist/preview-game.html#c09_n974) | 72 / 2 | 1540 → 1547 | `c954143bd871-322212121211221313212111133231122222321111121312212121121111222111122122` |
| R016 | [`XE-stranger`《半步之外的陌生人》](../../dist/preview-game.html#c10_end2_15) | 60 / 1 | 1428 → 1435 | `bf6686c72b07-312211212212212222221221111211121122112211121211112121211113` |
| R017 | [`FE-doubao`《周三不休刊的头号读者》](../../dist/preview-game.html#c09_n986) | 65 / 2 | 1509 → 1517 | `f1a029f1d119-11112232222222132221221113211121231111211212112222212121121222222` |
| R018 | [`FE-claude`《仅本人可读的校样》](../../dist/preview-game.html#c04_n549) | 63 / 8 | 1410 → 1418 | `8d3fd96c60af-321211132212221122111311132221111112221112122221112222222222213` |
| R019 | [`FE-qwen`《虚线以下的无糖茶摊》](../../dist/preview-game.html#c08_fe_15) | 65 / 1 | 1470 → 1480 | `400c029d30ed-21222111222221312211122132213211213111111111111211212211111211122` |
| R020 | [`FE-gemini`《摄影师自选封面》](../../dist/preview-game.html#c05_fe_end013) | 69 / 1 | 1511 → 1519 | `e38edc1805f7-221222123212223232111211313331121211111111111321121121222211121222111` |
| R021 | [`TE-deepseek-free`《第一站，八十米》](../../dist/preview-game.html#c06_n861) | 64 / 1 | 1582 → 1590 | `3a30c9d9fc8e-2121211322112122111221333122222213132222222211121122111111121221` |
| R022 | [`TE-gemini`《取景框正中央的两个人》](../../dist/preview-game.html#c05_te_b014) | 69 / 3 | 1505 → 1517 | `780237ca2988-111212133221123231121211313211212212122222222221111311221212222221212` |
| R023 | [`TE-chatgpt`《把笔留在家里的睡前故事》](../../dist/preview-game.html#c03_n815) | 61 / 1 | 1537 → 1546 | `9ab313e4753c-2222212132222122111221112113112111111111111111111111221211131` |
| R024 | [`FE-deepseek`《普通电脑节能手册》](../../dist/preview-game.html#c06_n873) | 66 / 2 | 1574 → 1581 | `40072a89efd1-311212121211221221211232112212111113211111113121212121211211211122` |
| R025 | [`TE-grok`《双人存档，永不结束》](../../dist/preview-game.html#c07_te_clink07) | 65 / 3 | 1546 → 1556 | `2d992b4229e7-12211111312222113111111131322112122112212111111111211121123112111` |
| R026 | [`TE-qwen`《一杯无糖，一杯三分糖》](../../dist/preview-game.html#c08_tes_15) | 65 / 1 | 1473 → 1481 | `bb39370c7f8e-22212132332122122222123211133211123111112231131122122212232212231` |
| R027 | [`FE-grok`《我自己跑出来的收工铃》](../../dist/preview-game.html#c07_fe_m14) | 66 / 2 | 1528 → 1537 | `7b0fbaea9fa4-321122312111112212322112221111212222211121121222222111221112211213` |
| R028 | [`TE-claude-stay`《左手留给你，右手写诗》](../../dist/preview-game.html#c04_n562) | 61 / 2 | 1401 → 1411 | `651a13c288b4-1111221313222213121111211232121122321111211112121111111111121` |
| R029 | [`FE-chatgpt`《第一位试听听众》](../../dist/preview-game.html#c03_n829) | 64 / 4 | 1564 → 1571 | `9dd0b67a4826-2221211112221113211111311122321222211222222222222221222111221132` |
| R030 | [`FE-grok`《我自己跑出来的收工铃》](../../dist/preview-game.html#c07_fe_m14) | 65 / 3 | 1554 → 1563 | `4ef72d668723-32121213132211132311212113133111222221222232122111122211222312222` |
| R031 | [`XE-echo`《第 743 条回音室》](../../dist/preview-game.html#c10_end3_15) | 62 / 2 | 1495 → 1503 | `c55729bbcdb0-32122121212222122222111231333211113122122112222212212212122312` |
| R032 | [`TE-grok`《双人存档，永不结束》](../../dist/preview-game.html#c07_te_clink07) | 66 / 1 | 1535 → 1544 | `f674ee22a0fa-321111111311112312121112123122122112221111211122122222211212221122` |
| R033 | [`TE-qwen`《一杯无糖，一杯三分糖》](../../dist/preview-game.html#c08_te_15) | 67 / 0 | 1468 → 1476 | `f4504972b2d7-2212112131111121322112112313221111311111112113112111111112112213112` |
| R034 | [`TE-gemini`《取景框正中央的两个人》](../../dist/preview-game.html#c05_te_c016) | 68 / 0 | 1504 → 1513 | `6d4118d1c3fc-11221212321111312112121123113122122111211111112222111121211111121112` |
| R035 | [`TE-deepseek-stay`《明天四点四十》](../../dist/preview-game.html#c06_n835) | 66 / 2 | 1577 → 1586 | `a35d3f4fd37a-122112123222212212221232132322212132111122213121111211222222212111` |
| R036 | [`FE-doubao`《周三不休刊的头号读者》](../../dist/preview-game.html#c09_n986) | 66 / 1 | 1522 → 1530 | `db482a0ad8da-121122222112212211122113221121111231111211112112111121212212111121` |
| R037 | [`FE-claude`《仅本人可读的校样》](../../dist/preview-game.html#c04_n549) | 60 / 8 | 1390 → 1399 | `c97ee9753c19-212122232221212121222211323221111121122211221122222211222211` |
| R038 | [`FE-gemini`《摄影师自选封面》](../../dist/preview-game.html#c05_fe_end013) | 63 / 1 | 1448 → 1456 | `33867ed41724-312221323221222113212222211111222122211111112232112211122212212` |
| R039 | [`FE-deepseek`《普通电脑节能手册》](../../dist/preview-game.html#c06_n848) | 69 / 2 | 1612 → 1622 | `47eddbb749f1-112112122112221121111211231231212211321121111111121121212122121222211` |
| R040 | [`TE-grok`《双人存档，永不结束》](../../dist/preview-game.html#c07_te_clink07) | 68 / 3 | 1554 → 1565 | `67797a3b96bf-22221213221221313212121132231111212212222122221112222221122312111111` |
| R041 | [`XE-stranger`《半步之外的陌生人》](../../dist/preview-game.html#c10_end2_15) | 62 / 1 | 1461 → 1469 | `601d610f9421-31221123311111323122222113312111121112111111132222222111121221` |
| R042 | [`FE-chatgpt`《第一位试听听众》](../../dist/preview-game.html#c03_n829) | 61 / 1 | 1532 → 1541 | `788c3fab9e10-2212212131222221211221122131212221111111111111121221222112221` |
| R043 | [`TE-qwen`《一杯无糖，一杯三分糖》](../../dist/preview-game.html#c08_tes_15) | 66 / 1 | 1513 → 1523 | `be5315bc2d14-212211133222213221111211222121112131111111211112111111122112121122` |
| R044 | [`TE-doubao`《两米一红围巾与八十几步》](../../dist/preview-game.html#c09_n974) | 72 / 3 | 1547 → 1556 | `d52192430877-311222121312122312112121112212121221232121211131211212112122222211131222` |
| R045 | [`FE-qwen`《虚线以下的无糖茶摊》](../../dist/preview-game.html#c08_fes_15) | 67 / 0 | 1513 → 1521 | `02211fa7b1ac-2221211332112122211112113211212121131111111211312111111211121112131` |
| R046 | [`TE-gemini`《取景框正中央的两个人》](../../dist/preview-game.html#c05_te_b014) | 66 / 2 | 1472 → 1483 | `e34897fa04a4-311222322211111223111232211131121212221222212212211122111221211112` |
| R047 | [`FE-qwen`《虚线以下的无糖茶摊》](../../dist/preview-game.html#c08_fes_15) | 63 / 2 | 1455 → 1464 | `7717cf7327a9-122122313112222132121221122111121312211121212111232322212122322` |
| R048 | [`FE-qwen`《虚线以下的无糖茶摊》](../../dist/preview-game.html#c08_fe_15) | 68 / 1 | 1485 → 1493 | `a8c6d955f4ae-22112132321122221222111113312312111131211112212311122213212222111111` |
| R049 | [`TE-grok`《双人存档，永不结束》](../../dist/preview-game.html#c07_te_clink07) | 62 / 3 | 1495 → 1504 | `2ee3b8322bb3-32221132332222131311123132111121221222122111111111122212322222` |
| R050 | [`TE-claude-stay`《左手留给你，右手写诗》](../../dist/preview-game.html#c04_n562) | 62 / 2 | 1402 → 1412 | `2f4858e3cf85-11221113131122131221212112313111213211122111211211121211121122` |
| R051 | [`XE-echo`《第 743 条回音室》](../../dist/preview-game.html#c10_end3_15) | 62 / 2 | 1564 → 1574 | `5a96f3c22f56-11222111222221221221212112322122213211111111112222112212121321` |
| R052 | [`FE-claude`《仅本人可读的校样》](../../dist/preview-game.html#c04_n549) | 59 / 9 | 1398 → 1407 | `0fd380ed4cbb-22111212311221312211132112233112112111222112222222212222212` |
| R053 | [`TE-grok`《双人存档，永不结束》](../../dist/preview-game.html#c07_te_clink07) | 64 / 0 | 1515 → 1524 | `1eac8ddfe143-3221221212211221212122211313322212211111221111122112211211121212` |
| R054 | [`FE-grok`《我自己跑出来的收工铃》](../../dist/preview-game.html#c07_fe_m14) | 64 / 2 | 1530 → 1539 | `584ad08c695b-2122123121311122312212221332131111222211113122212221211211221211` |
| R055 | [`TE-doubao`《两米一红围巾与八十几步》](../../dist/preview-game.html#c09_n974) | 71 / 2 | 1500 → 1508 | `76d1ec4d81f6-12212222222221313122111123211112223111121121111111221112112122112311111` |
| R056 | [`FE-grok`《我自己跑出来的收工铃》](../../dist/preview-game.html#c07_fe_m14) | 65 / 1 | 1520 → 1529 | `c0678cf4e032-31122213132212132211221211231222122222212222222212211211121211112` |
| R057 | [`FE-chatgpt`《第一位试听听众》](../../dist/preview-game.html#c03_n829) | 65 / 0 | 1565 → 1574 | `bdc49ffa4a45-31222213212121222112111113121121222111111111111112112212111122112` |
| R058 | [`FE-claude`《仅本人可读的校样》](../../dist/preview-game.html#c04_n549) | 60 / 9 | 1408 → 1416 | `0d39a5367bb7-311121112112221222121211113211121122112211112122222112222211` |
| R059 | [`TE-deepseek-stay`《明天四点四十》](../../dist/preview-game.html#c06_n835) | 64 / 2 | 1586 → 1594 | `cc2eac23c014-2122211322222231211123122212222113211211111121211112221222222232` |
| R060 | [`XE-ten-min`《借十分钟重新认识》](../../dist/preview-game.html#c10_end1_15) | 62 / 0 | 1489 → 1497 | `85d665f85d99-21212132131212132222121333123221213111111131231221111121122121` |
| R061 | [`FE-deepseek`《普通电脑节能手册》](../../dist/preview-game.html#c06_n848) | 68 / 2 | 1609 → 1619 | `93b3b88d3611-12121213131122122111112111312211122132211121132212112212211221122122` |
| R062 | [`TE-doubao`《两米一红围巾与八十几步》](../../dist/preview-game.html#c09_n974) | 69 / 4 | 1509 → 1516 | `06f3108f1c97-221222131321221212211211321212121223121222121222122222221122212221211` |
| R063 | [`TE-gemini`《取景框正中央的两个人》](../../dist/preview-game.html#c05_te_c016) | 67 / 2 | 1506 → 1515 | `a0bd98efea4d-1222121232122132121212113311312111121111111111111211112111221121212` |
| R064 | [`FE-gemini`《摄影师自选封面》](../../dist/preview-game.html#c05_fe_end013) | 68 / 0 | 1459 → 1467 | `a47032d7b1f7-32221132132111132121112313212212211121111111111121222121211212121113` |
| R065 | [`FE-grok`《我自己跑出来的收工铃》](../../dist/preview-game.html#c07_fe_m14) | 67 / 3 | 1562 → 1573 | `f2921f273765-3122121222122212111111111323312112122212212122221112111221223222213` |
| R066 | [`TE-claude-free`《新楼下的第十四行》](../../dist/preview-game.html#c04_n554) | 61 / 2 | 1416 → 1427 | `219685282d34-2221111132122211221111211222211211221122211221211111111112131` |
| R067 | [`TE-gemini`《取景框正中央的两个人》](../../dist/preview-game.html#c05_te_b014) | 64 / 2 | 1461 → 1469 | `1e7ebc150300-2112121313211113232221132222131222112112211132212111212212112212` |
| R068 | [`XE-stranger`《半步之外的陌生人》](../../dist/preview-game.html#c10_end2_15) | 61 / 2 | 1504 → 1513 | `0bf23f4b9856-2111222221222211212121233213212211121111212222221111111211221` |
| R069 | [`TE-qwen`《一杯无糖，一杯三分糖》](../../dist/preview-game.html#c08_tes_15) | 67 / 1 | 1512 → 1520 | `e37956695d85-2212111331222122211113113212212211312111111111111213231212212223131` |
| R070 | [`FE-claude`《仅本人可读的校样》](../../dist/preview-game.html#c04_n549) | 60 / 9 | 1396 → 1405 | `6bd5cfaffff5-212121111321221321121131132223212132111212112222222222222211` |
| R071 | [`TE-deepseek-free`《第一站，八十米》](../../dist/preview-game.html#c06_n861) | 68 / 2 | 1631 → 1640 | `2876bae7f1e0-12121111322221213212121111212122221323112111212121112222112122122122` |
| R072 | [`BE-01`《一个人煮面》](../../dist/preview-game.html#c02_be01_noodles) | 35 / 0 | 931 → 940 | `63cae52049ff-22221132121112222121221332123212212` |
| R073 | [`XE-ten-min`《借十分钟重新认识》](../../dist/preview-game.html#c10_end1_15) | 64 / 1 | 1500 → 1510 | `7f5a960a60b4-2212213213112212131211211132231212213111111121131221112111112112` |
| R074 | [`FE-doubao`《周三不休刊的头号读者》](../../dist/preview-game.html#c09_n986) | 69 / 0 | 1549 → 1558 | `540be4dc9474-212111311321111321122221122232122123112112111122122111211112212221122` |
| R075 | [`FE-doubao`《周三不休刊的头号读者》](../../dist/preview-game.html#c09_n986) | 69 / 2 | 1583 → 1590 | `b7c4f7fac9fc-211211133212223211111311231121222123222111122321221111121221222112112` |
| R076 | [`TE-gemini`《取景框正中央的两个人》](../../dist/preview-game.html#c05_te_c016) | 64 / 2 | 1469 → 1479 | `93b68f413279-3221221322222212111123133231212222112122221231231212221112121213` |
| R077 | [`FE-doubao`《周三不休刊的头号读者》](../../dist/preview-game.html#c09_n986) | 67 / 1 | 1554 → 1561 | `cf955cadfd76-3121221231112122211211111222311212311211121322122121222221221121222` |
| R078 | [`FE-grok`《我自己跑出来的收工铃》](../../dist/preview-game.html#c07_fe_m14) | 66 / 1 | 1554 → 1563 | `045d99f8a7d0-321211131211222313111121122222112122211112112222112212211211221212` |
| R079 | [`FE-doubao`《周三不休刊的头号读者》](../../dist/preview-game.html#c09_n986) | 68 / 1 | 1567 → 1575 | `d07a155c792d-12121113311222313212111112133112223121121121311221211111112111122132` |
| R080 | [`TE-deepseek-stay`《明天四点四十》](../../dist/preview-game.html#c06_n835) | 68 / 1 | 1604 → 1615 | `740af4ca06e2-12111113121212131211112112323311121131212111132211111121221122222222` |
| R081 | [`XE-stranger`《半步之外的陌生人》](../../dist/preview-game.html#c10_end2_15) | 61 / 2 | 1486 → 1493 | `2a135f0bb045-2121211113121212232222231221111112321212122231121122122312221` |
| R082 | [`FE-gemini`《摄影师自选封面》](../../dist/preview-game.html#c05_fe_end013) | 62 / 0 | 1462 → 1470 | `aef69acd7832-22111212321112323111112221233121212221111121223221122212112222` |
| R083 | [`TE-grok`《双人存档，永不结束》](../../dist/preview-game.html#c07_te_clink07) | 64 / 3 | 1508 → 1517 | `353e4dcd261a-3121211331222121211212113322111212222112122121221212221122221213` |
| R084 | [`FE-gemini`《摄影师自选封面》](../../dist/preview-game.html#c05_fe_end013) | 69 / 0 | 1506 → 1517 | `89efbac34d17-122211113221223131121211113111212222111211111121211211211222121112212` |
| R085 | [`TE-qwen`《一杯无糖，一杯三分糖》](../../dist/preview-game.html#c08_tes_15) | 64 / 1 | 1506 → 1514 | `70eb4aa84b97-2122211122222232211112112312311213111111121131211111212111212322` |
| R086 | [`TE-doubao`《两米一红围巾与八十几步》](../../dist/preview-game.html#c09_n974) | 69 / 6 | 1503 → 1512 | `1d82c72e4307-322222131322221322211221322122122123222121212211121112212221222231232` |
| R087 | [`TE-chatgpt`《把笔留在家里的睡前故事》](../../dist/preview-game.html#c03_n815) | 65 / 3 | 1573 → 1581 | `bffcb66af88e-11212113211221213112121121113122211111112222122211121111221211222` |
| R088 | [`TE-qwen`《一杯无糖，一杯三分糖》](../../dist/preview-game.html#c08_te_15) | 66 / 1 | 1479 → 1487 | `daf2bf2d1ceb-211111212112222231211221321332221131111111211111211111112112113121` |
| R089 | [`FE-chatgpt`《第一位试听听众》](../../dist/preview-game.html#c03_n829) | 62 / 4 | 1532 → 1539 | `b1fb298fa5d0-21111132132222132312123313222222211122122122112231121211121122` |
| R090 | [`TE-qwen`《一杯无糖，一杯三分糖》](../../dist/preview-game.html#c08_te_15) | 65 / 1 | 1467 → 1475 | `1c8544506752-22122132121222211221112122311312131111111211312111121212122112112` |
| R091 | [`TE-doubao`《两米一红围巾与八十几步》](../../dist/preview-game.html#c09_n974) | 69 / 3 | 1503 → 1511 | `3a1fec831697-122112132222223121121112312112221231111211211111111222211122222311121` |
| R092 | [`FE-grok`《我自己跑出来的收工铃》](../../dist/preview-game.html#c07_fe_m14) | 66 / 3 | 1562 → 1571 | `2f41f93c2926-322212123122222132121111311111111222122221222222112111122112222112` |
| R093 | [`TE-doubao`《两米一红围巾与八十几步》](../../dist/preview-game.html#c09_n974) | 71 / 2 | 1530 → 1538 | `54bdbce35bea-12112212212121313112111122131112223111121121211121221121121112123111131` |
| R094 | [`FE-doubao`《周三不休刊的头号读者》](../../dist/preview-game.html#c09_n986) | 69 / 0 | 1566 → 1573 | `aa26fd31a071-212122132211112132111311121321122231122222222112211221111112221111131` |
| R095 | [`TE-grok`《双人存档，永不结束》](../../dist/preview-game.html#c07_te_clink07) | 66 / 0 | 1551 → 1560 | `4e2b260cfbdd-322112131311121223111131123132122122211111121211111222211221311112` |
| R096 | [`TE-claude-free`《新楼下的第十四行》](../../dist/preview-game.html#c04_n554) | 63 / 3 | 1416 → 1427 | `b4cd682b0c7f-322221213222222231111321311121212113211121111111211211122111132` |
| R097 | [`FE-grok`《我自己跑出来的收工铃》](../../dist/preview-game.html#c07_fe_m14) | 68 / 5 | 1570 → 1579 | `8c75cf380f4f-21212113211221213111131112223121111222122213222211112121221222111112` |
| R098 | [`FE-qwen`《虚线以下的无糖茶摊》](../../dist/preview-game.html#c08_fes_15) | 65 / 1 | 1468 → 1476 | `47569bd1f561-31221113121222131221112212221222221311111221223211121121112112331` |
| R099 | [`TE-grok`《双人存档，永不结束》](../../dist/preview-game.html#c07_te_clink07) | 67 / 3 | 1546 → 1556 | `b2e2cc32d741-1121111112122221232121211113211122221211113212121211212112231111113` |
| R100 | [`TE-grok`《双人存档，永不结束》](../../dist/preview-game.html#c07_te_clink07) | 69 / 2 | 1561 → 1570 | `82c4c7df46c8-312111113221123132121111331111211122222121232221212122121122121121112` |
| R101 | [`FE-grok`《我自己跑出来的收工铃》](../../dist/preview-game.html#c07_fe_m14) | 68 / 1 | 1568 → 1577 | `fe66d1f6505b-32122213312122312211111112123122112212122122222211222121221221111111` |
| R102 | [`TE-gemini`《取景框正中央的两个人》](../../dist/preview-game.html#c05_te_b014) | 68 / 3 | 1509 → 1518 | `92aaeedf9379-12122212211122221211121121222111122122222211122231112222212122111112` |

</details>
