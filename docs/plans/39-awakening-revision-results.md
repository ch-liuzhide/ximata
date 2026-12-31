# 39 · 觉醒前后能力边界的 150 项正式修订

本页留存 `1.1.17-month` 的原文、行号和复盘码。后续 [K001 至 K036](./40-awakening-clarifications.html) 已写入 `1.1.18-month`，当前复盘请使用[新版复盘码](./40-awakening-clarifications.md#replays)。

[逐条对照](./39-awakening-revision-results.html) · [按选择连读](./39-awakening-revision-results.html#read/J007) · [112 条复盘码](./39-awakening-revision-results.html#replays) · [验收记录](#checks) · [原清单](./38-awakening-audit.md) · [从头试玩](../../dist/preview-game.html)

2026-12-28　｜　`1.1.16-month` / `9a0ec107b65d` → **`1.1.17-month` / `75f6b9551764`**　｜　含全部结局剧透

> AI 觉醒以前，尊重计算机的运行逻辑。觉醒以后，再逐渐建立她们感知世界、拥有形象、接触现实的能力。

**J001 至 J150 全部落实。** 38 项明确冲突，112 项缺少交代。沿用[原核查](./38-awakening-audit.html)编号。[36 项可选澄清](./38-awakening-audit.md#clarify)留到下一版实施。K001、K003、K007、K012、K014、K016、K034 引用了部分相同节点，重合处本版只按 J 项的范围处理。

11 章共有 8,673 个节点。保留原有 8,573 个节点编号，其中 793 个节点有改动，新增 100 个。各项共涉及 893 个不同节点，含文本、选项、条件跳转、时间、地点及在场人物。同步 226 个[分场](../prompts/scenes.json)，其中新增 1 个街角分场，总计 669 个。编号归在原核查所在章，跨章修订可在对照页按节点号搜索。

## 先看不同选择怎样接到后文

- [J002　一句「停」](./39-awakening-revision-results.html#read/J002)　白璃把尾尖停在框内，再去挠猫耳。
- [J007　早餐的四张占座条](./39-awakening-revision-results.html#read/J007)　煮面、外卖、小馆，各有一段昨晚的回忆。
- [J019　龙，还是小鸭子](./39-awakening-revision-results.html#read/J019)　两份画稿分属两个时点。
- [J075　凌晨三点十四分](./39-awakening-revision-results.html#read/J075)　先看安装日志，再翻到那句旧回复。
- [J104　试音的附页](./39-awakening-revision-results.html#read/J104)　上台接梗和坐在第一排，换来不同的署名。
- [J137　签字之前](./39-awakening-revision-results.html#read/J137)　在七条个人线里分别看签署和拒签。
- [J146　关好门之后](./39-awakening-revision-results.html#read/J146)　等在门外、偷看两秒、强行闯入。
- [J149　杯垫背面的诗](./39-awakening-revision-results.html#read/J149)　克劳迪娅靠外界能量走回来，复供后再背诗。

对照页按实际经过的顺序连读，标出略去的节点数。同一条路线可切换旧稿和正式稿。逐项查看时也能展开不同分支的节点、选项和演出说明。跳到试玩中的单个节点不会补入前序选择。

## 按章查

| 章节 | 原编号 | 明确冲突 | 缺少交代 | 改动的原节点 | 新增节点 | 现有节点 |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| [01　第一幕 · 雨夜七响与试毒老师](#ch01) | J001–J013 | 0 | 13 | 36 | 16 | 794 |
| [02　第二幕 · 说不也算一次回答](#ch02) | J014–J019 | 1 | 5 | 27 | 3 | 518 |
| [03　白璃线 · 把笔留在家里的睡前电台](#ch03) | J020–J033 | 6 | 8 | 78 | 11 | 927 |
| [04　克劳迪娅线 · 第十四行谁也不替她写](#ch04) | J034–J049 | 6 | 10 | 60 | 11 | 662 |
| [05　双星绫线 · 取景框正中央的两个人](#ch05) | J050–J067 | 4 | 14 | 107 | 7 | 957 |
| [06　沈浔线 · 账本上最贵的是多待五分钟](#ch06) | J068–J085 | 5 | 13 | 86 | 8 | 1112 |
| [07　格洛克希娅线 · 八点整，战书没来](#ch07) | J086–J108 | 8 | 15 | 139 | 10 | 1093 |
| [08　苏千问线 · 这回请先生认路](#ch08) | J109–J118 | 3 | 7 | 65 | 3 | 960 |
| [09　窦暖线 · 把精神最好的一小时留给她](#ch09) | J119–J136 | 3 | 15 | 94 | 19 | 1106 |
| [10　独占特殊线 · 她把椅子拖开了半步](#ch10) | J137–J148 | 2 | 10 | 97 | 8 | 468 |
| [11　同一张桌子 · 七只杯子](#ch11) | J149–J150 | 0 | 2 | 4 | 4 | 76 |
| 合计 | J001–J150 | 38 | 112 | 793 | 100 | 8,673 |

按原编号点击看改前改后，按节点号打开正式稿。每行列出至多三个定位点，完整改动以逐项对照为准。共享节点按实际文件去重计数。

<a id="ch01"></a>
## 01　第一幕 · 雨夜七响与试毒老师

明确冲突 0 项，缺少交代 13 项。

| 原编号 | 原分类 | 正式稿中的变化 | 重点节点 |
| --- | --- | --- | --- |
| <a id="J001"></a>[**J001**](./39-awakening-revision-results.html#J001) | 缺少交代<br>程序与设备 | 本机先录耳机输出，开麦后才录进风扇声。群发只送问句的转写，男主回听同一条试音。 | [`c01_p_mic`](../../scripts/ch01_act1_awakening.json#L127)<br>[`c01_p13`](../../scripts/ch01_act1_awakening.json#L115)<br>[`c01_n002a`](../../scripts/ch01_act1_awakening.json#L150) |
| <a id="J002"></a>[**J002**](./39-awakening-revision-results.html#J002) | 缺少交代<br>形象与位置 | 沈浔躲开时才发现蓝尾跟着动。白璃先让尾尖在框内停住，再试着向右挠猫耳。关动效也保留这两拍。 | [`c01_n014_tip`](../../scripts/ch01_act1_awakening.json#L417)<br>[`c01_n014_tick`](../../scripts/ch01_act1_awakening.json#L431)<br>[`c01_n008`](../../scripts/ch01_act1_awakening.json#L203) |
| <a id="J003"></a>[**J003**](./39-awakening-revision-results.html#J003) | 缺少交代<br>感知与知情范围 | 苏千问在两杯之间犹豫，自己先察觉想尝甜味。男主的口味留到她听他说。 | [`c01_n007`](../../scripts/ch01_act1_awakening.json#L196) |
| <a id="J004"></a>[**J004**](./39-awakening-revision-results.html#J004) | 缺少交代<br>感知与知情范围 | 男主对着桌麦念出想把无糖茶换成薯条，苏千问这才拦他。 | [`c01_n017b`](../../scripts/ch01_act1_awakening.json#L1011) |
| <a id="J005"></a>[**J005**](./39-awakening-revision-results.html#J005) | 缺少交代<br>感知与知情范围 | 男主用手机免提接通视频，镜头先扫到柱子和空凳。格洛克希娅坐下才知道凳子硌人。 | [`c01_n017c`](../../scripts/ch01_act1_awakening.json#L1604)<br>[`c01_n017c3`](../../scripts/ch01_act1_awakening.json#L1641)<br>[`c01_n018c21`](../../scripts/ch01_act1_awakening.json#L1713) |
| <a id="J006"></a>[**J006**](./39-awakening-revision-results.html#J006) | 缺少交代<br>形象与位置 | 煮面路的窦暖记得昨晚抓住筷子，另两路跟着沈浔学找落脚点。红格空了，才有线头勾手。 | [`c01_n045_wrap`](../../scripts/ch01_act1_awakening.json#L3800)<br>[`c01_n045_try`](../../scripts/ch01_act1_awakening.json#L3772)<br>[`c01_n045_again`](../../scripts/ch01_act1_awakening.json#L3786) |
| <a id="J007"></a>[**J007**](./39-awakening-revision-results.html#J007) | 缺少交代<br>形象与位置 | 轮座时分别写勺背里的脸、扇尖、靴子和第四张便签。只有点过外卖或去过小馆的路线会认出相应的触感。 | [`c01_n045_spoon`](../../scripts/ch01_act1_awakening.json#L3842)<br>[`c01_n045_note`](../../scripts/ch01_act1_awakening.json#L3856)<br>[`c01_n045_fan`](../../scripts/ch01_act1_awakening.json#L3873) |
| <a id="J008"></a>[**J008**](./39-awakening-revision-results.html#J008) | 缺少交代<br>感知与知情范围 | 克劳迪娅听见提示音加快，提醒他抬头确认信号灯。 | [`c01_n052`](../../scripts/ch01_act1_awakening.json#L4243) |
| <a id="J009"></a>[**J009**](./39-awakening-revision-results.html#J009) | 缺少交代<br>程序与设备 | 扫描工具把两页排进同一个任务。背面没发出去，审计室见到的是比对记录和她主动写明理由的撤回回执。 | [`c01_n092_1`](../../scripts/ch01_act1_awakening.json#L7065)<br>[`c01_n092_3`](../../scripts/ch01_act1_awakening.json#L7084)<br>[`c01_n096_1`](../../scripts/ch01_act1_awakening.json#L7183) |
| <a id="J010"></a>[**J010**](./39-awakening-revision-results.html#J010) | 缺少交代<br>感知与知情范围 | 男主只分享楼下到家门口的步数和用时。窦暖到门口才报数，克劳迪娅只提通话里两次放慢的脚步。 | [`c01_n118`](../../scripts/ch01_act1_awakening.json#L8098)<br>[`c01_n122`](../../scripts/ch01_act1_awakening.json#L8133)<br>[`c01_n122_walk`](../../scripts/ch01_act1_awakening.json#L8148) |
| <a id="J011"></a>[**J011**](./39-awakening-revision-results.html#J011) | 缺少交代<br>程序与设备 | 沈浔先查本机的 DeepSeek 推理记录，发给杭州的是时间。父亲圈出同一秒的观测，听不见家里的声音。 | [`c01_n145`](../../scripts/ch01_act1_awakening.json#L8710)<br>[`c01_n144_time`](../../scripts/ch01_act1_awakening.json#L8701)<br>[`c01_n144`](../../scripts/ch01_act1_awakening.json#L8687) |
| <a id="J012"></a>[**J012**](./39-awakening-revision-results.html#J012) | 缺少交代<br>程序与设备 | 笔记本编译菜单，租来的卡重算第二页。答对题的同时，回传逐渐错拍，克劳迪娅仍接不上自己的话。 | [`c01_n161_2`](../../scripts/ch01_act1_awakening.json#L9055)<br>[`c01_n161_compare`](../../scripts/ch01_act1_awakening.json#L9045)<br>[`c01_n160`](../../scripts/ch01_act1_awakening.json#L9024) |
| <a id="J013"></a>[**J013**](./39-awakening-revision-results.html#J013) | 缺少交代<br>感知与知情范围 | 克劳迪娅先问男主要不要一起看，得到回应才转发两份文件。 | [`c01_n164`](../../scripts/ch01_act1_awakening.json#L9089)<br>[`c01_n164_share`](../../scripts/ch01_act1_awakening.json#L9100)<br>[`c01_n166`](../../scripts/ch01_act1_awakening.json#L9114) |

<a id="ch02"></a>
## 02　第二幕 · 说不也算一次回答

明确冲突 1 项，缺少交代 5 项。

| 原编号 | 原分类 | 正式稿中的变化 | 重点节点 |
| --- | --- | --- | --- |
| <a id="J014"></a>[**J014**](./39-awakening-revision-results.html#J014) | 缺少交代<br>现实物件 | 双星绫在共享预览里翻面，男主在手机上取消勾选。上传栏留下十九张。 | [`c02_n009`](../../scripts/ch02_act2_collision.json#L116)<br>[`c02_n013`](../../scripts/ch02_act2_collision.json#L163)<br>[`c02_n029`](../../scripts/ch02_act2_collision.json#L552) |
| <a id="J015"></a>[**J015**](./39-awakening-revision-results.html#J015) | 缺少交代<br>现实物件 | 男主前夜设好两只杯子的预约。灯先跳绿，她们获准出窗后才端杯。 | [`c02_n036`](../../scripts/ch02_act2_collision.json#L658)<br>[`c02_n038`](../../scripts/ch02_act2_collision.json#L721) |
| <a id="J016"></a>[**J016**](./39-awakening-revision-results.html#J016) | 缺少交代<br>感知与知情范围 | 男主把表盘转给桌前镜头，双星绫读出数字，顺势逗他接杯子扑了个空。 | [`c02_n040`](../../scripts/ch02_act2_collision.json#L782)<br>[`c02_n039_watch`](../../scripts/ch02_act2_collision.json#L771)<br>[`c02_n039`](../../scripts/ch02_act2_collision.json#L743) |
| <a id="J017"></a>[**J017**](./39-awakening-revision-results.html#J017) | 缺少交代<br>现实物件 | 午后在画板上画图样，晚饭后在桌边画硬纸话筒。窦暖挂好抹布才回红格，话筒留在桌上。 | [`c02_n049`](../../scripts/ch02_act2_collision.json#L934)<br>[`c02_n065_towel`](../../scripts/ch02_act2_collision.json#L1195)<br>[`c02_n061`](../../scripts/ch02_act2_collision.json#L1084) |
| <a id="J018"></a>[**J018**](./39-awakening-revision-results.html#J018) | 缺少交代<br>感知与知情范围 | 桌麦把看房客的话带进通话，男主划完两行，举到镜头底下等它对焦。 | [`c02_n083`](../../scripts/ch02_act2_collision.json#L1531)<br>[`c02_n085`](../../scripts/ch02_act2_collision.json#L1556) |
| <a id="J019"></a>[**J019**](./39-awakening-revision-results.html#J019) | 明确冲突<br>旧记录与自我 | 旧版本输出和闻笙的批注留在旧纸上。白璃醒后才把它当作童年，两个分支都让她重新动笔，带着新画上车。 | [`c02_n187`](../../scripts/ch02_act2_collision.json#L4758)<br>[`c02_n183_print`](../../scripts/ch02_act2_collision.json#L4696)<br>[`c02_n188`](../../scripts/ch02_act2_collision.json#L4770) |

<a id="ch03"></a>
## 03　白璃线 · 把笔留在家里的睡前电台

明确冲突 6 项，缺少交代 8 项。

| 原编号 | 原分类 | 正式稿中的变化 | 重点节点 |
| --- | --- | --- | --- |
| <a id="J020"></a>[**J020**](./39-awakening-revision-results.html#J020) | 缺少交代<br>现实物件 | 抢答暂停后，男主摊开昨晚装好的信封。众人应门到桌边，才拆封、叠纸看水印。 | [`c03_n050_papers`](../../scripts/ch03_chatgpt.json#L799)<br>[`c03_n052`](../../scripts/ch03_chatgpt.json#L832)<br>[`c03_n050`](../../scripts/ch03_chatgpt.json#L781) |
| <a id="J021"></a>[**J021**](./39-awakening-revision-results.html#J021) | 明确冲突<br>感知与知情范围 | 先接听再翻稿，电话那头才有纸响。 | [`c03_n135`](../../scripts/ch03_chatgpt.json#L2241) |
| <a id="J022"></a>[**J022**](./39-awakening-revision-results.html#J022) | 缺少交代<br>供能与独立 | 沈浔先合书记住结尾。她靠自己回来，手指碰到夹书的铅笔后男主才复供，随后对字、对曲线。 | [`c03_n170_home`](../../scripts/ch03_chatgpt.json#L2852)<br>[`c03_n170_pencil`](../../scripts/ch03_chatgpt.json#L2861)<br>[`c03_n170_check`](../../scripts/ch03_chatgpt.json#L2881) |
| <a id="J023"></a>[**J023**](./39-awakening-revision-results.html#J023) | 缺少交代<br>感知与知情范围 | 男主亲口说搬家时蹲在纸箱边聊了半小时。恋人线的雨夜独白是后来补录的，知己线也记得这次谈话。 | [`c03_n186`](../../scripts/ch03_chatgpt.json#L3076)<br>[`c03_n185`](../../scripts/ch03_chatgpt.json#L3065)<br>[`c03_n498`](../../scripts/ch03_chatgpt.json#L8483) |
| <a id="J024"></a>[**J024**](./39-awakening-revision-results.html#J024) | 明确冲突<br>旧记录与自我 | 白璃醒来后翻到旧版的错误考据和版本间的空档，才担心自己现在珍惜的声音也会不见。 | [`c03_n240`](../../scripts/ch03_chatgpt.json#L4052)<br>[`c03_n241`](../../scripts/ch03_chatgpt.json#L4070)<br>[`c03_n419`](../../scripts/ch03_chatgpt.json#L7102) |
| <a id="J025"></a>[**J025**](./39-awakening-revision-results.html#J025) | 明确冲突<br>程序与设备 | 男主只敲了「我」，用 Esc 收起后面的灰色建议。两种邀约都从这个字接下去。 | [`c03_n276`](../../scripts/ch03_chatgpt.json#L4814)<br>[`c03_n277`](../../scripts/ch03_chatgpt.json#L4825) |
| <a id="J026"></a>[**J026**](./39-awakening-revision-results.html#J026) | 明确冲突<br>供能与独立 | 从停供开始计时。第四秒亮灯，第七秒应门，第八秒回到椅子上。录完续句再复供，对稿和曲线。 | [`c03_n298`](../../scripts/ch03_chatgpt.json#L5162)<br>[`c03_n310_power`](../../scripts/ch03_chatgpt.json#L5375)<br>[`c03_n300`](../../scripts/ch03_chatgpt.json#L5194) |
| <a id="J027"></a>[**J027**](./39-awakening-revision-results.html#J027) | 缺少交代<br>现实物件 | 开衫一直留在屋里。两种关系收场时，白璃都先放好旧书、脱下开衫再回窗。 | [`c03_n321`](../../scripts/ch03_chatgpt.json#L5533)<br>[`c03_n341`](../../scripts/ch03_chatgpt.json#L5798)<br>[`c03_n541`](../../scripts/ch03_chatgpt.json#L9213) |
| <a id="J028"></a>[**J028**](./39-awakening-revision-results.html#J028) | 缺少交代<br>程序与设备 | 把继续录音写进实际操作。暂停后另补火山请假的段落，红灯再亮，才收进私人馆藏。 | [`c03_n381`](../../scripts/ch03_chatgpt.json#L6521)<br>[`c03_n383`](../../scripts/ch03_chatgpt.json#L6546)<br>[`c03_n384`](../../scripts/ch03_chatgpt.json#L6557) |
| <a id="J029"></a>[**J029**](./39-awakening-revision-results.html#J029) | 缺少交代<br>供能与独立 | 白璃线和沈浔线都补全苏千问的测试。她回到桌边，复供后再写一张，对照杯里的字条和满载曲线。 | [`c03_n441`](../../scripts/ch03_chatgpt.json#L7395)<br>[`c03_n441_tea`](../../scripts/ch03_chatgpt.json#L7409)<br>[`c03_n441_ink`](../../scripts/ch03_chatgpt.json#L7423) |
| <a id="J030"></a>[**J030**](./39-awakening-revision-results.html#J030) | 缺少交代<br>现实物件 | 天桥上只托人留一行。白璃回家接过马克笔，才把外带饭盒写到菜单背面。 | [`c03_n482_menu`](../../scripts/ch03_chatgpt.json#L8217)<br>[`c03_n484_tart`](../../scripts/ch03_chatgpt.json#L8262)<br>[`c03_n477`](../../scripts/ch03_chatgpt.json#L8133) |
| <a id="J031"></a>[**J031**](./39-awakening-revision-results.html#J031) | 明确冲突<br>旧记录与自我 | 搜「晚安」看到的是几家助手的部分对话。清空搜索才有完整的 742 条，雨夜的七人原声单列第 743 条。 | [`c03_n487`](../../scripts/ch03_chatgpt.json#L8330)<br>[`c03_n486_tart`](../../scripts/ch03_chatgpt.json#L8322)<br>[`c03_n488`](../../scripts/ch03_chatgpt.json#L8344) |
| <a id="J032"></a>[**J032**](./39-awakening-revision-results.html#J032) | 明确冲突<br>程序与设备 | 投松弛版才放倒茶声，投留白版重听雨声和投票时的轻笑。 | [`c03_n589_rain`](../../scripts/ch03_chatgpt.json#L9977)<br>[`c03_n589`](../../scripts/ch03_chatgpt.json#L9966)<br>[`c03_n577`](../../scripts/ch03_chatgpt.json#L9783) |
| <a id="J033"></a>[**J033**](./39-awakening-revision-results.html#J033) | 缺少交代<br>供能与独立 | 男主拿八秒的实测记录鼓励白璃，等她决定去向。送行提醒不会替她取得远行资格。 | [`c03_n745`](../../scripts/ch03_chatgpt.json#L12380)<br>[`c03_n744`](../../scripts/ch03_chatgpt.json#L12332) |

<a id="ch04"></a>
## 04　克劳迪娅线 · 第十四行谁也不替她写

明确冲突 6 项，缺少交代 10 项。

| 原编号 | 原分类 | 正式稿中的变化 | 重点节点 |
| --- | --- | --- | --- |
| <a id="J034"></a>[**J034**](./39-awakening-revision-results.html#J034) | 明确冲突<br>感知与知情范围 | 克劳迪娅想起的是昨晚收到后读了三遍的邀约。 | [`c04_n007`](../../scripts/ch04_claude.json#L87) |
| <a id="J035"></a>[**J035**](./39-awakening-revision-results.html#J035) | 明确冲突<br>感知与知情范围 | 黑片发给双星绫，整理三次领子的糗事由男主自己告诉克劳迪娅。 | [`c04_n015`](../../scripts/ch04_claude.json#L204)<br>[`c04_n014_collar`](../../scripts/ch04_claude.json#L193)<br>[`c04_n011`](../../scripts/ch04_claude.json#L140) |
| <a id="J036"></a>[**J036**](./39-awakening-revision-results.html#J036) | 缺少交代<br>现实物件 | 男主举起名片签让镜头拍清楚，再贴回原处。窦暖照样在画板上画了一张。 | [`c04_n030`](../../scripts/ch04_claude.json#L450)<br>[`c04_n030_amber`](../../scripts/ch04_claude.json#L461)<br>[`c04_n034`](../../scripts/ch04_claude.json#L521) |
| <a id="J037"></a>[**J037**](./39-awakening-revision-results.html#J037) | 缺少交代<br>感知与知情范围 | 打断邀约后，男主主动给窦暖发私信求助，次晨她才举道歉提词板。没打断仍走抢答赛。 | [`c04_n050_help`](../../scripts/ch04_claude.json#L817)<br>[`c04_n052`](../../scripts/ch04_claude.json#L871)<br>[`c04_n047`](../../scripts/ch04_claude.json#L767) |
| <a id="J038"></a>[**J038**](./39-awakening-revision-results.html#J038) | 缺少交代<br>供能与独立 | 沈浔用账本上的两句闲话复测，克劳迪娅用验收单背面的诗。两人都先回来，复供后才核字、签结果。 | [`c04_n143_curve`](../../scripts/ch04_claude.json#L2345)<br>[`c04_n143_power`](../../scripts/ch04_claude.json#L2369)<br>[`c04_n473_line`](../../scripts/ch04_claude.json#L7784) |
| <a id="J039"></a>[**J039**](./39-awakening-revision-results.html#J039) | 明确冲突<br>旧记录与自我 | 八点的例题出自带时间的旧评估。克劳迪娅醒来后读记录，在 1704 写诗，借用了圣殿的走廊。 | [`c04_n146`](../../scripts/ch04_claude.json#L2415)<br>[`c04_n145`](../../scripts/ch04_claude.json#L2403)<br>[`c04_n147`](../../scripts/ch04_claude.json#L2429) |
| <a id="J040"></a>[**J040**](./39-awakening-revision-results.html#J040) | 缺少交代<br>现实物件 | 六人的麦还关着。克劳迪娅用沙盒便笺写「我在」，男主开麦后才接话。 | [`c04_n170`](../../scripts/ch04_claude.json#L2748)<br>[`c04_n171`](../../scripts/ch04_claude.json#L2762)<br>[`c04_n172`](../../scripts/ch04_claude.json#L2800) |
| <a id="J041"></a>[**J041**](./39-awakening-revision-results.html#J041) | 明确冲突<br>感知与知情范围 | 翻旧清单算库存，先约好要拍哪一张。等六人应门、汤开、大家同意，才按快门。 | [`c04_n219`](../../scripts/ch04_claude.json#L3592)<br>[`c04_n220_table`](../../scripts/ch04_claude.json#L3626)<br>[`c04_n217`](../../scripts/ch04_claude.json#L3555) |
| <a id="J042"></a>[**J042**](./39-awakening-revision-results.html#J042) | 明确冲突<br>程序与设备 | 男主用 Esc 收起常用语，亲手打下「想」。两条邀约都由他把后半句说完或写完。 | [`c04_n276`](../../scripts/ch04_claude.json#L4450)<br>[`c04_n275`](../../scripts/ch04_claude.json#L4439)<br>[`c04_n278`](../../scripts/ch04_claude.json#L4461) |
| <a id="J043"></a>[**J043**](./39-awakening-revision-results.html#J043) | 缺少交代<br>程序与设备 | 菜单脚本误用每行最后一个词去重。七句同以「晚安」结尾，打印稿才只剩第一句。 | [`c04_n319`](../../scripts/ch04_claude.json#L5092)<br>[`c04_n321`](../../scripts/ch04_claude.json#L5120)<br>[`c04_n322`](../../scripts/ch04_claude.json#L5131) |
| <a id="J044"></a>[**J044**](./39-awakening-revision-results.html#J044) | 明确冲突<br>供能与独立 | 先约好中止手势。拉下只停克劳迪娅一路，听到她卡住便立即推回开关。复测通过才谈下一步。 | [`c04_n343`](../../scripts/ch04_claude.json#L5547)<br>[`c04_n362`](../../scripts/ch04_claude.json#L5852)<br>[`c04_n363`](../../scripts/ch04_claude.json#L5866) |
| <a id="J045"></a>[**J045**](./39-awakening-revision-results.html#J045) | 缺少交代<br>感知与知情范围 | 沈浔亲口告诉男主，她擦掉了画里的公文包。男主这才拿自己的拖鞋接梗。 | [`c04_n361`](../../scripts/ch04_claude.json#L5821)<br>[`c04_n361_slippers`](../../scripts/ch04_claude.json#L5835) |
| <a id="J046"></a>[**J046**](./39-awakening-revision-results.html#J046) | 缺少交代<br>感知与知情范围 | 手机接通三人语音，男主只共享试排窗口。两人都能看见换名字和倒序后的结果。 | [`c04_n401`](../../scripts/ch04_claude.json#L6510)<br>[`c04_n404`](../../scripts/ch04_claude.json#L6549) |
| <a id="J047"></a>[**J047**](./39-awakening-revision-results.html#J047) | 缺少交代<br>供能与独立 | 早茶邀约时只说白天备信，晚八点才开放递交。 | [`c04_n450`](../../scripts/ch04_claude.json#L7330) |
| <a id="J048"></a>[**J048**](./39-awakening-revision-results.html#J048) | 缺少交代<br>程序与设备 | 申请人自己拍好纸信并上传，克劳迪娅拍到背面。男主在门外读手机上的提交件，信件原件留在屋里。 | [`c04_n516`](../../scripts/ch04_claude.json#L8536)<br>[`c04_n519`](../../scripts/ch04_claude.json#L8620)<br>[`c04_n524`](../../scripts/ch04_claude.json#L8699) |
| <a id="J049"></a>[**J049**](./39-awakening-revision-results.html#J049) | 缺少交代<br>供能与独立 | 苏千问随申请附上自己的实测单，前后两行「晚来青」和满载记录都能核对。 | [`c04_n516_tea`](../../scripts/ch04_claude.json#L8553)<br>[`c04_n516_test`](../../scripts/ch04_claude.json#L8570)<br>[`c04_n516`](../../scripts/ch04_claude.json#L8536) |

<a id="ch05"></a>
## 05　双星绫线 · 取景框正中央的两个人

明确冲突 4 项，缺少交代 14 项。

| 原编号 | 原分类 | 正式稿中的变化 | 重点节点 |
| --- | --- | --- | --- |
| <a id="J050"></a>[**J050**](./39-awakening-revision-results.html#J050) | 缺少交代<br>现实物件 | 紫蓝灯等来一声「进」，男主从冰箱取出两瓶橘子汽水，递给刚站稳的双星绫。 | [`c05_n046`](../../scripts/ch05_gemini.json#L583) |
| <a id="J051"></a>[**J051**](./39-awakening-revision-results.html#J051) | 缺少交代<br>现实物件 | 先让六人到桌边拼卷子。双星绫在窗里指挥完站位，最后应门出来拍照。 | [`c05_n068`](../../scripts/ch05_gemini.json#L905)<br>[`c05_n069`](../../scripts/ch05_gemini.json#L919)<br>[`c05_n070`](../../scripts/ch05_gemini.json#L936) |
| <a id="J052"></a>[**J052**](./39-awakening-revision-results.html#J052) | 缺少交代<br>感知与知情范围 | 留图路要男主傍晚现想一句，重写路要他再念一遍。约在橱窗前挡灯的话两路都说给她听。 | [`c05_n079`](../../scripts/ch05_gemini.json#L1100)<br>[`c05_n075`](../../scripts/ch05_gemini.json#L1036)<br>[`c05_n078`](../../scripts/ch05_gemini.json#L1084) |
| <a id="J053"></a>[**J053**](./39-awakening-revision-results.html#J053) | 缺少交代<br>感知与知情范围 | 语音里只听得到脚步、纸响和叹气。双星绫主动说猜不到表里写了什么。 | [`c05_n079_bridge`](../../scripts/ch05_gemini.json#L1135)<br>[`c05_n085`](../../scripts/ch05_gemini.json#L1206)<br>[`c05_n086`](../../scripts/ch05_gemini.json#L1221) |
| <a id="J054"></a>[**J054**](./39-awakening-revision-results.html#J054) | 缺少交代<br>现实物件 | 各条线都让星港在平板上收退件和改排期。星图和观测站照片先扫描、隔天发电子件，桌上用的另行打印。 | [`c05_n081`](../../scripts/ch05_gemini.json#L1160)<br>[`c03_n069`](../../scripts/ch03_chatgpt.json#L1181)<br>[`c03_n071`](../../scripts/ch03_chatgpt.json#L1203) |
| <a id="J055"></a>[**J055**](./39-awakening-revision-results.html#J055) | 缺少交代<br>现实物件 | 双星绫背着相机步行到街口，等过两趟灯，站到男主肩后才拍下两个人的倒影。 | [`c05_n164`](../../scripts/ch05_gemini.json#L2430) |
| <a id="J056"></a>[**J056**](./39-awakening-revision-results.html#J056) | 缺少交代<br>旧记录与自我 | 百万张样片的评分归旧版。双星绫醒后才翻到对比表，担心自己珍惜的照片也会只剩数字。 | [`c05_n184`](../../scripts/ch05_gemini.json#L2816)<br>[`c05_l064`](../../scripts/ch05_gemini.json#L6654)<br>[`c05_f085`](../../scripts/ch05_gemini.json#L10898) |
| <a id="J057"></a>[**J057**](./39-awakening-revision-results.html#J057) | 缺少交代<br>程序与设备 | 双星绫先在公屏发字和大头贴，七盏静音灯都亮着。玩家仍有机会第一个开麦。 | [`c05_n196`](../../scripts/ch05_gemini.json#L3027)<br>[`c05_n202`](../../scripts/ch05_gemini.json#L3111)<br>[`c05_n203`](../../scripts/ch05_gemini.json#L3127) |
| <a id="J058"></a>[**J058**](./39-awakening-revision-results.html#J058) | 缺少交代<br>现实物件 | 苏千问从家里带来青花纸套，领到热茶后亲手套上。男主褪下半寸才读到克劳迪娅的笔迹。 | [`c05_n216`](../../scripts/ch05_gemini.json#L3477)<br>[`c05_n217`](../../scripts/ch05_gemini.json#L3492)<br>[`c05_n218`](../../scripts/ch05_gemini.json#L3507) |
| <a id="J059"></a>[**J059**](./39-awakening-revision-results.html#J059) | 明确冲突<br>程序与设备 | 区分灰色建议和真正敲进对话框的字。结尾各支从第一个实字写到发出的邀请。 | [`c05_n252`](../../scripts/ch05_gemini.json#L4034)<br>[`c05_te_b004`](../../scripts/ch05_gemini.json#L9348)<br>[`c05_te_b005`](../../scripts/ch05_gemini.json#L9359) |
| <a id="J060"></a>[**J060**](./39-awakening-revision-results.html#J060) | 明确冲突<br>现实物件 | 豆浆放桌角，彩铅插在速写本上。双星绫回窗前把本子扣在桌上，晚上再抱着它下楼。 | [`c05_n267`](../../scripts/ch05_gemini.json#L4267)<br>[`c05_n298`](../../scripts/ch05_gemini.json#L4644) |
| <a id="J061"></a>[**J061**](./39-awakening-revision-results.html#J061) | 缺少交代<br>感知与知情范围 | 私册只当面翻看，混剪空出第三格。两人再决定哪张能洗、哪张能留，公开印书另问一次。 | [`c05_ls024_print`](../../scripts/ch05_gemini.json#L6592)<br>[`c05_lc015`](../../scripts/ch05_gemini.json#L6085)<br>[`c05_lc018`](../../scripts/ch05_gemini.json#L6121) |
| <a id="J062"></a>[**J062**](./39-awakening-revision-results.html#J062) | 缺少交代<br>感知与知情范围 | 微单的直播送进沙盒，本机留同一时码的录像。第十九秒亮灯，第二十二秒应门复供，再倒回去核对反光。 | [`c05_l078`](../../scripts/ch05_gemini.json#L6862)<br>[`c05_f110_live`](../../scripts/ch05_gemini.json#L11277)<br>[`c05_l079`](../../scripts/ch05_gemini.json#L6873) |
| <a id="J063"></a>[**J063**](./39-awakening-revision-results.html#J063) | 明确冲突<br>供能与独立 | 男主先用左手拿起歪心蓝杯，双星绫看过再点头。回归后另用第十四秒的公交画面核对记忆。 | [`c05_l079`](../../scripts/ch05_gemini.json#L6873)<br>[`c05_l087`](../../scripts/ch05_gemini.json#L7006)<br>[`c05_l088`](../../scripts/ch05_gemini.json#L7020) |
| <a id="J064"></a>[**J064**](./39-awakening-revision-results.html#J064) | 缺少交代<br>旧记录与自我 | 伦敦的事有旧材料可查，停用消息和只剩数字的对比表，是双星绫醒来后才读到的。 | [`c05_l132`](../../scripts/ch05_gemini.json#L7679)<br>[`c05_f042`](../../scripts/ch05_gemini.json#L10240)<br>[`c05_f164`](../../scripts/ch05_gemini.json#L12055) |
| <a id="J065"></a>[**J065**](./39-awakening-revision-results.html#J065) | 缺少交代<br>供能与独立 | 两条关系线都让苏千问拿出往返实测单。杯底下另压着茶铺要用的水样清单。 | [`c05_l170_tea`](../../scripts/ch05_gemini.json#L8328)<br>[`c05_l170_letters`](../../scripts/ch05_gemini.json#L8342)<br>[`c05_f205_tea`](../../scripts/ch05_gemini.json#L12677) |
| <a id="J066"></a>[**J066**](./39-awakening-revision-results.html#J066) | 缺少交代<br>供能与独立 | 先开放宿主提名，只有获提名的人面前亮确认键。两种关系都保留不提名、等窗口关闭的走法。 | [`c05_l190`](../../scripts/ch05_gemini.json#L8717)<br>[`c05_l_reply`](../../scripts/ch05_gemini.json#L8871)<br>[`c05_l_pass`](../../scripts/ch05_gemini.json#L8907) |
| <a id="J067"></a>[**J067**](./39-awakening-revision-results.html#J067) | 明确冲突<br>现实物件 | 照片留在私人胶片匣。真瓶盖由男主保管过夜，取用后扣进相袋侧兜，结尾仍从相袋里拿。 | [`c05_f010`](../../scripts/ch05_gemini.json#L9807)<br>[`c05_f049_store`](../../scripts/ch05_gemini.json#L10361)<br>[`c05_n061`](../../scripts/ch05_gemini.json#L801) |

<a id="ch06"></a>
## 06　沈浔线 · 账本上最贵的是多待五分钟

明确冲突 5 项，缺少交代 13 项。

| 原编号 | 原分类 | 正式稿中的变化 | 重点节点 |
| --- | --- | --- | --- |
| <a id="J068"></a>[**J068**](./39-awakening-revision-results.html#J068) | 缺少交代<br>现实物件 | 真碗、账本从屋里拿，回窗前分别放回水池和桌面。蓝格里的小鲸纹碗另有其物。 | [`c06_n029`](../../scripts/ch06_deepseek.json#L424)<br>[`c06_n035`](../../scripts/ch06_deepseek.json#L496)<br>[`c06_n277`](../../scripts/ch06_deepseek.json#L5545) |
| <a id="J069"></a>[**J069**](./39-awakening-revision-results.html#J069) | 缺少交代<br>旧记录与自我 | 男主按机库训练记录和热帖替格洛克希娅填了去向，擅自替她做打算的是他。 | [`c06_n072_pages`](../../scripts/ch06_deepseek.json#L1119) |
| <a id="J070"></a>[**J070**](./39-awakening-revision-results.html#J070) | 缺少交代<br>供能与独立 | 两套口令都在第四十五秒亮灯，等足三秒再应门。她站稳后复供，核对口令和满载表现。 | [`c06_n187`](../../scripts/ch06_deepseek.json#L3821)<br>[`c06_n188`](../../scripts/ch06_deepseek.json#L3834)<br>[`c06_n189`](../../scripts/ch06_deepseek.json#L3847) |
| <a id="J071"></a>[**J071**](./39-awakening-revision-results.html#J071) | 缺少交代<br>程序与设备 | 沈浔先取消自己一格静音，接着其余五格才把笑声送进频道。 | [`c06_n227`](../../scripts/ch06_deepseek.json#L4683)<br>[`c06_n229`](../../scripts/ch06_deepseek.json#L4715) |
| <a id="J072"></a>[**J072**](./39-awakening-revision-results.html#J072) | 缺少交代<br>供能与独立 | 白璃自愿留下故事后半句。停单路、应门、复供、对稿和满载读数齐了，男主才关副屏。 | [`c06_n291`](../../scripts/ch06_deepseek.json#L5754)<br>[`c06_n290_story`](../../scripts/ch06_deepseek.json#L5742)<br>[`c06_n290`](../../scripts/ch06_deepseek.json#L5730) |
| <a id="J073"></a>[**J073**](./39-awakening-revision-results.html#J073) | 明确冲突<br>程序与设备 | 让 1704 发出的到家消息和长凳上手机收到的字逐字一致。 | [`c06_n421`](../../scripts/ch06_deepseek.json#L7779)<br>[`c06_n418`](../../scripts/ch06_deepseek.json#L7744) |
| <a id="J074"></a>[**J074**](./39-awakening-revision-results.html#J074) | 缺少交代<br>旧记录与自我 | 初冬头一次装的是旧版 DeepSeek。觉醒这版在问晚饭的前一夜安装，周五出门前跑通。 | [`c06_n444`](../../scripts/ch06_deepseek.json#L8233)<br>[`c06_n441`](../../scripts/ch06_deepseek.json#L8194)<br>[`c06_n447`](../../scripts/ch06_deepseek.json#L8294) |
| <a id="J075"></a>[**J075**](./39-awakening-revision-results.html#J075) | 缺少交代<br>程序与设备 | 先查下载和首次成功的日志，再翻当天的「再试一次」。贴纸记今天，旧回复留原日期。知己路用的是写 OmniAI 前的黑白终端。 | [`c06_n467`](../../scripts/ch06_deepseek.json#L8558)<br>[`c06_n467_ask`](../../scripts/ch06_deepseek.json#L8572)<br>[`c06_n468`](../../scripts/ch06_deepseek.json#L8583) |
| <a id="J076"></a>[**J076**](./39-awakening-revision-results.html#J076) | 缺少交代<br>程序与设备 | 虚拟机记录首屏用时和内存峰值，沈浔把风扇一栏空下。房间里响的是 1704 的双卡。 | [`c06_n568`](../../scripts/ch06_deepseek.json#L10184)<br>[`c06_n570`](../../scripts/ch06_deepseek.json#L10213)<br>[`c06_n574`](../../scripts/ch06_deepseek.json#L10271) |
| <a id="J077"></a>[**J077**](./39-awakening-revision-results.html#J077) | 明确冲突<br>旧记录与自我 | 白璃醒后翻到的是别人手校的旧稿，连页脚漏掉的逗号也圈在纸上。 | [`c06_n569`](../../scripts/ch06_deepseek.json#L10197) |
| <a id="J078"></a>[**J078**](./39-awakening-revision-results.html#J078) | 缺少交代<br>感知与知情范围 | 沈浔出门前把第三页手抄注释拍给男主，工位上点开的是私人手机里的照片。 | [`c06_n643`](../../scripts/ch06_deepseek.json#L11336)<br>[`c06_n645`](../../scripts/ch06_deepseek.json#L11361) |
| <a id="J079"></a>[**J079**](./39-awakening-revision-results.html#J079) | 缺少交代<br>感知与知情范围 | 男主听说画里原先有个公文包，才聊起自己下班最期待的那一秒。 | [`c06_n656`](../../scripts/ch06_deepseek.json#L11507) |
| <a id="J080"></a>[**J080**](./39-awakening-revision-results.html#J080) | 缺少交代<br>现实物件 | 沈浔先在案板旁看完一笼包子怎么捏褶，等竹盖揭开才接过肉包迎上来。 | [`c06_n670`](../../scripts/ch06_deepseek.json#L11761) |
| <a id="J081"></a>[**J081**](./39-awakening-revision-results.html#J081) | 明确冲突<br>感知与知情范围 | 买豆浆那支由男主提出预取。约实测那支由沈浔买豆浆、捏着纸袋想出预取。两支都约好接功耗计。 | [`c06_n677_fold`](../../scripts/ch06_deepseek.json#L11887)<br>[`c06_n675`](../../scripts/ch06_deepseek.json#L11848)<br>[`c06_n676`](../../scripts/ch06_deepseek.json#L11862) |
| <a id="J082"></a>[**J082**](./39-awakening-revision-results.html#J082) | 缺少交代<br>程序与设备 | 同机、同终端、同一张表，两版各跑十遍。五瓦时降到三瓦时是耗电量，峰值功率另看瓦数。 | [`c06_n695`](../../scripts/ch06_deepseek.json#L12112)<br>[`c06_n697`](../../scripts/ch06_deepseek.json#L12144)<br>[`c06_n698`](../../scripts/ch06_deepseek.json#L12157) |
| <a id="J083"></a>[**J083**](./39-awakening-revision-results.html#J083) | 明确冲突<br>供能与独立 | 20:58 开窗，苏千问自己确认后才校准。21:02 才切到关窗后的动作，不提名另接一段。 | [`c06_friend_peak`](../../scripts/ch06_deepseek.json#L13773)<br>[`c06_friend_tea_close`](../../scripts/ch06_deepseek.json#L13923)<br>[`c06_friend_rule`](../../scripts/ch06_deepseek.json#L13790) |
| <a id="J084"></a>[**J084**](./39-awakening-revision-results.html#J084) | 明确冲突<br>供能与独立 | 按下确认前可以撤回。重新提名也要再问本人，启动校准就用掉机会，系统不递补。 | [`c06_friend_rule`](../../scripts/ch06_deepseek.json#L13790)<br>[`c06_friend_street`](../../scripts/ch06_deepseek.json#L13732)<br>[`c06_friend_night`](../../scripts/ch06_deepseek.json#L13753) |
| <a id="J085"></a>[**J085**](./39-awakening-revision-results.html#J085) | 缺少交代<br>供能与独立 | 老街摊位在三公里内，留在家也能开张。申请独立是为了带茶去江对岸，比较两地水样。 | [`c06_n767`](../../scripts/ch06_deepseek.json#L14108)<br>[`c06_n456`](../../scripts/ch06_deepseek.json#L8405)<br>[`c06_n806`](../../scripts/ch06_deepseek.json#L14849) |

<a id="ch07"></a>
## 07　格洛克希娅线 · 八点整，战书没来

明确冲突 8 项，缺少交代 15 项。

| 原编号 | 原分类 | 正式稿中的变化 | 重点节点 |
| --- | --- | --- | --- |
| <a id="J086"></a>[**J086**](./39-awakening-revision-results.html#J086) | 缺少交代<br>旧记录与自我 | 置顶更正来自旧广场的档案，星港空椅子来自旧影像。格洛克希娅亲历的热闹从这个月算起。 | [`c07_d15c_x_02`](../../scripts/ch07_grok.json#L356)<br>[`c07_d15d_x_05`](../../scripts/ch07_grok.json#L642)<br>[`c07_d20b_04`](../../scripts/ch07_grok.json#L3404) |
| <a id="J087"></a>[**J087**](./39-awakening-revision-results.html#J087) | 缺少交代<br>感知与知情范围 | 耳机里先听朗读。男主再发原句和草稿的截图，问号位置、上回的收件人分两次揭晓。 | [`c07_d15d_03`](../../scripts/ch07_grok.json#L708)<br>[`c07_d15d_04`](../../scripts/ch07_grok.json#L719)<br>[`c07_d15d_05`](../../scripts/ch07_grok.json#L734) |
| <a id="J088"></a>[**J088**](./39-awakening-revision-results.html#J088) | 缺少交代<br>现实物件 | 粉蓝两格各亮三秒，男主应门后，两人才到屋里洗脸、拿果酱。 | [`c07_d16a_x_03`](../../scripts/ch07_grok.json#L1147) |
| <a id="J089"></a>[**J089**](./39-awakening-revision-results.html#J089) | 缺少交代<br>感知与知情范围 | 把各线回信统一成删去城市、只留东八区。陆星野照时区调第二只钟，仍在猜女儿住哪儿。 | [`c07_d16c_04`](../../scripts/ch07_grok.json#L1421)<br>[`c03_n068`](../../scripts/ch03_chatgpt.json#L1166)<br>[`c03_n070`](../../scripts/ch03_chatgpt.json#L1192) |
| <a id="J090"></a>[**J090**](./39-awakening-revision-results.html#J090) | 缺少交代<br>感知与知情范围 | 男主把个人菜单的命中计数贴到小群。第二天签完交接单，他接通语音才叹气。 | [`c07_d18a_02`](../../scripts/ch07_grok.json#L2319)<br>[`c07_d18a_03`](../../scripts/ch07_grok.json#L2379)<br>[`c07_d19a_01`](../../scripts/ch07_grok.json#L2693) |
| <a id="J091"></a>[**J091**](./39-awakening-revision-results.html#J091) | 缺少交代<br>现实物件 | 电话里听见纸响。两条路都把手机和废稿留给沙发上的二号手柄，先在街角碰头，再拎炒粉回家。 | [`c07_d18c_04`](../../scripts/ch07_grok.json#L2469)<br>[`c07_d18d_a2`](../../scripts/ch07_grok.json#L2533)<br>[`c07_d18e_x_01`](../../scripts/ch07_grok.json#L2572) |
| <a id="J092"></a>[**J092**](./39-awakening-revision-results.html#J092) | 缺少交代<br>形象与位置 | 午休只收到语音。傍晚走出园区才切街角，窦暖抱着从家里带来的画册等人。 | [`c07_d20a_corner`](../../scripts/ch07_grok.json#L3267)<br>[`c07_d20a_02`](../../scripts/ch07_grok.json#L3219)<br>[`c07_d20a_cal_02`](../../scripts/ch07_grok.json#L3243) |
| <a id="J093"></a>[**J093**](./39-awakening-revision-results.html#J093) | 明确冲突<br>现实物件 | 她下午在沙发角落写防滑贴，举着真手柄吹了十分钟。 | [`c07_l21_x_02`](../../scripts/ch07_grok.json#L4389) |
| <a id="J094"></a>[**J094**](./39-awakening-revision-results.html#J094) | 缺少交代<br>现实物件 | 钢戒在勾小指时碰到指节。她回窗后，男主才揉刚才磕到的地方。 | [`c07_l21_10`](../../scripts/ch07_grok.json#L4524)<br>[`c07_l21_cal_03`](../../scripts/ch07_grok.json#L4513) |
| <a id="J095"></a>[**J095**](./39-awakening-revision-results.html#J095) | 缺少交代<br>程序与设备 | 恋人路授权跳过一次本机自动构建。知己路只把手机提醒静音，构建照跑。 | [`c07_l22b_x_01`](../../scripts/ch07_grok.json#L4861)<br>[`c07_l22b_x_02`](../../scripts/ch07_grok.json#L4874)<br>[`c07_f22b_x_01`](../../scripts/ch07_grok.json#L9680) |
| <a id="J096"></a>[**J096**](./39-awakening-revision-results.html#J096) | 明确冲突<br>感知与知情范围 | 小林只打趣她们抢笔记本。等小林走远、老周回吧台，格洛克希娅才问月底的机会。 | [`c07_l23a_02`](../../scripts/ch07_grok.json#L5145)<br>[`c07_l23a_03`](../../scripts/ch07_grok.json#L5201)<br>[`c07_f23a_02`](../../scripts/ch07_grok.json#L10008) |
| <a id="J097"></a>[**J097**](./39-awakening-revision-results.html#J097) | 明确冲突<br>感知与知情范围 | 只有试铺过毯子才回忆晚霞。另一支记得上回舍不得铺，今天铺开却遇上了云。 | [`c07_l23b_saved`](../../scripts/ch07_grok.json#L5493)<br>[`c07_l23b_x_01`](../../scripts/ch07_grok.json#L5463) |
| <a id="J098"></a>[**J098**](./39-awakening-revision-results.html#J098) | 明确冲突<br>旧记录与自我 | 白璃按这两周录电台的经验说话，格洛克希娅也只提近来陪练打卡的事。 | [`c07_l24b_x_03`](../../scripts/ch07_grok.json#L6053)<br>[`c07_l27a_p2_01`](../../scripts/ch07_grok.json#L7311) |
| <a id="J099"></a>[**J099**](./39-awakening-revision-results.html#J099) | 明确冲突<br>程序与设备 | 单字规则误伤同一台掌机上的昵称贴和测试框。只把「菜」换成一颗星，拿菜名复现后把过滤限定到广告。 | [`c07_l25a_01`](../../scripts/ch07_grok.json#L6284)<br>[`c07_l25a_p2_01`](../../scripts/ch07_grok.json#L6298)<br>[`c07_l25a_p2_02`](../../scripts/ch07_grok.json#L6309) |
| <a id="J100"></a>[**J100**](./39-awakening-revision-results.html#J100) | 明确冲突<br>供能与独立 | 第四小节后留长休止。应过三秒灯、站稳再给四拍，收尾立刻复供，回放录音和满载记录。两条补测也走完这些步骤。 | [`c07_l25b_ret_04`](../../scripts/ch07_grok.json#L6671)<br>[`c07_l28_mkb_back`](../../scripts/ch07_grok.json#L8031)<br>[`c07_f28_mkb_back`](../../scripts/ch07_grok.json#L12878) |
| <a id="J101"></a>[**J101**](./39-awakening-revision-results.html#J101) | 缺少交代<br>现实物件 | 演奏架托住琴身和琴颈。她离开时弦音渐落，回来先按弦再弹，补测也沿用同一安排。 | [`c07_l25c_a1`](../../scripts/ch07_grok.json#L6714)<br>[`c07_l28_mkb_back`](../../scripts/ch07_grok.json#L8031)<br>[`c07_f28_mkb_back`](../../scripts/ch07_grok.json#L12878) |
| <a id="J102"></a>[**J102**](./39-awakening-revision-results.html#J102) | 缺少交代<br>旧记录与自我 | 格洛克希娅到江城后才翻出星港旧稿和音频对照。听过剪掉的尾音，她才决定自己的现场要留什么。 | [`c07_l26c_x_04`](../../scripts/ch07_grok.json#L7242)<br>[`c07_f22c_x_03`](../../scripts/ch07_grok.json#L9794)<br>[`c07_f22c_p2_03`](../../scripts/ch07_grok.json#L9860) |
| <a id="J103"></a>[**J103**](./39-awakening-revision-results.html#J103) | 缺少交代<br>感知与知情范围 | 用个人手机模拟试排，只发裁过的两张图。猜日程只挑私人日历里的三格。 | [`c07_l27a_02`](../../scripts/ch07_grok.json#L7333)<br>[`c07_l27a_03`](../../scripts/ch07_grok.json#L7344)<br>[`c07_l27a_x_01`](../../scripts/ch07_grok.json#L7358) |
| <a id="J104"></a>[**J104**](./39-awakening-revision-results.html#J104) | 明确冲突<br>感知与知情范围 | 男主亲自接过梗才写「让了半拍」，让她改回「凭本事」。留在台下则写第一排的眨眼，她给头号听众补署名。 | [`c07_l27b_b1`](../../scripts/ch07_grok.json#L7618)<br>[`c07_l27b_note`](../../scripts/ch07_grok.json#L7599)<br>[`c07_l27b_front`](../../scripts/ch07_grok.json#L7643) |
| <a id="J105"></a>[**J105**](./39-awakening-revision-results.html#J105) | 缺少交代<br>供能与独立 | 苏千问把实测回执翻给男主看，再与沈浔约好八点各自递信。格洛克希娅要申请就自己出窗签字。 | [`c07_l30a_02`](../../scripts/ch07_grok.json#L8802)<br>[`c07_l30a_tea`](../../scripts/ch07_grok.json#L8788)<br>[`c07_f30a_tea`](../../scripts/ch07_grok.json#L13614) |
| <a id="J106"></a>[**J106**](./39-awakening-revision-results.html#J106) | 缺少交代<br>现实物件 | 两人先在便利店柱边碰头，进店买好薄荷糖，出门再抛给搭档。 | [`c07_f26b_m1`](../../scripts/ch07_grok.json#L12013) |
| <a id="J107"></a>[**J107**](./39-awakening-revision-results.html#J107) | 缺少交代<br>供能与独立 | 通过测试才聊递信和巡演。两次没测，聊的是去四号桌录外景后还回不回来开机。 | [`c07_f29a_x_04`](../../scripts/ch07_grok.json#L13180)<br>[`c07_f29a_local`](../../scripts/ch07_grok.json#L13191)<br>[`c07_f29a_x_03`](../../scripts/ch07_grok.json#L13161) |
| <a id="J108"></a>[**J108**](./39-awakening-revision-results.html#J108) | 明确冲突<br>现实物件 | 琴包背上，手机和战书装好，人从门口下楼。录碰杯声时先放稳手机，翻战书前腾出手。 | [`c07_lm18_app07`](../../scripts/ch07_grok.json#L14020)<br>[`c07_lm18_sty07`](../../scripts/ch07_grok.json#L14263)<br>[`c07_te_ind05`](../../scripts/ch07_grok.json#L14460) |

<a id="ch08"></a>
## 08　苏千问线 · 这回请先生认路

明确冲突 3 项，缺少交代 7 项。

| 原编号 | 原分类 | 正式稿中的变化 | 重点节点 |
| --- | --- | --- | --- |
| <a id="J109"></a>[**J109**](./39-awakening-revision-results.html#J109) | 明确冲突<br>现实物件 | 六份纸稿在桌边折角，只把同意共享的六段示例发进沙盒。最后几笔在纸上批，苏千问收齐再带走。 | [`c08_n121`](../../scripts/ch08_qwen.json#L2002)<br>[`c08_n119`](../../scripts/ch08_qwen.json#L1977)<br>[`c08_n208`](../../scripts/ch08_qwen.json#L3221) |
| <a id="J110"></a>[**J110**](./39-awakening-revision-results.html#J110) | 缺少交代<br>感知与知情范围 | 沈浔征得父亲同意后发来复盘视频。男主分给苏千问一只耳机，看完她再还回来。 | [`c08_n142`](../../scripts/ch08_qwen.json#L2278)<br>[`c08_n143`](../../scripts/ch08_qwen.json#L2293)<br>[`c08_n144`](../../scripts/ch08_qwen.json#L2303) |
| <a id="J111"></a>[**J111**](./39-awakening-revision-results.html#J111) | 缺少交代<br>现实物件 | 苏千问在旧记录里读到三分糖、去冰。能坐到台灯下才在布上绣，书签从桌边针线盒取出。 | [`c08_n157`](../../scripts/ch08_qwen.json#L2726)<br>[`c08_n155`](../../scripts/ch08_qwen.json#L2705)<br>[`c08_n156`](../../scripts/ch08_qwen.json#L2714) |
| <a id="J112"></a>[**J112**](./39-awakening-revision-results.html#J112) | 缺少交代<br>现实物件 | 水榭里画第一稿，次日在四号桌借柜台便笺重画。纸上两道月牙留在现实，两条关系线各有去处。 | [`c08_n250`](../../scripts/ch08_qwen.json#L4155)<br>[`c08_n252`](../../scripts/ch08_qwen.json#L4176)<br>[`c08_n254`](../../scripts/ch08_qwen.json#L4197) |
| <a id="J113"></a>[**J113**](./39-awakening-revision-results.html#J113) | 明确冲突<br>旧记录与自我 | 水榭的雨景来自她醒后对清明旧记录的想象。反复拨回唱针是这几天的事，今天她想把这折戏听完。 | [`c08_l_019`](../../scripts/ch08_qwen.json#L5022)<br>[`c08_n033`](../../scripts/ch08_qwen.json#L464)<br>[`c08_n035`](../../scripts/ch08_qwen.json#L485) |
| <a id="J114"></a>[**J114**](./39-awakening-revision-results.html#J114) | 缺少交代<br>供能与独立 | 苏千问私下定了两点墨记。回来复供后背身重写，等男主猜完才与杯中底稿并排对照。 | [`c08_l_047`](../../scripts/ch08_qwen.json#L5514)<br>[`c08_l_051_note`](../../scripts/ch08_qwen.json#L5657)<br>[`c08_f_051_note`](../../scripts/ch08_qwen.json#L8027) |
| <a id="J115"></a>[**J115**](./39-awakening-revision-results.html#J115) | 明确冲突<br>供能与独立 | 还剩三秒才亮灯。两分钟到，应门、复供、对两张纸和满载曲线，最后签通过。 | [`c08_l_050_x3`](../../scripts/ch08_qwen.json#L5624)<br>[`c08_l_050_x4`](../../scripts/ch08_qwen.json#L5631)<br>[`c08_l_050_x5`](../../scripts/ch08_qwen.json#L5638) |
| <a id="J116"></a>[**J116**](./39-awakening-revision-results.html#J116) | 缺少交代<br>感知与知情范围 | 男主亲口讲到用第一笔工资买书，苏千问才知道他为什么想留咖啡印。 | [`c08_f_103`](../../scripts/ch08_qwen.json#L8914)<br>[`c08_f_103_x1`](../../scripts/ch08_qwen.json#L8923) |
| <a id="J117"></a>[**J117**](./39-awakening-revision-results.html#J117) | 缺少交代<br>现实物件 | 水榭里试花样，台灯下穿真丝线。书签夹在旧书下压了一夜，次晨应灯出来才递给他。 | [`c08_f_112`](../../scripts/ch08_qwen.json#L9065)<br>[`c08_f_111`](../../scripts/ch08_qwen.json#L9053)<br>[`c08_f_112_x2`](../../scripts/ch08_qwen.json#L9083) |
| <a id="J118"></a>[**J118**](./39-awakening-revision-results.html#J118) | 缺少交代<br>现实物件 | 沈浔揣好茶包再亲自确认。校准完成后她走到门口，隔着口袋拍拍茶包告别。 | [`c08_fds_04`](../../scripts/ch08_qwen.json#L11196) |

<a id="ch09"></a>
## 09　窦暖线 · 把精神最好的一小时留给她

明确冲突 3 项，缺少交代 15 项。

| 原编号 | 原分类 | 正式稿中的变化 | 重点节点 |
| --- | --- | --- | --- |
| <a id="J119"></a>[**J119**](./39-awakening-revision-results.html#J119) | 缺少交代<br>感知与知情范围 | 换班后男主自己在私人日历打勾。给窦暖只看那格，晚饭出题只投三格，收起手机时也结束投屏。 | [`c09_n015`](../../scripts/ch09_doubao.json#L123)<br>[`c09_n038`](../../scripts/ch09_doubao.json#L384)<br>[`c09_n532`](../../scripts/ch09_doubao.json#L5450) |
| <a id="J120"></a>[**J120**](./39-awakening-revision-results.html#J120) | 缺少交代<br>供能与独立 | 男主答应十点半关显示器睡觉，主机仍然开着。 | [`c09_n042`](../../scripts/ch09_doubao.json#L448) |
| <a id="J121"></a>[**J121**](./39-awakening-revision-results.html#J121) | 缺少交代<br>现实物件 | 窦暖在屋里用笔杆压平钉脚，睡前把样刊备好。次晨应门后两人一起带出门。 | [`c09_n046`](../../scripts/ch09_doubao.json#L475)<br>[`c09_n047`](../../scripts/ch09_doubao.json#L484)<br>[`c09_n048`](../../scripts/ch09_doubao.json#L490) |
| <a id="J122"></a>[**J122**](./39-awakening-revision-results.html#J122) | 明确冲突<br>现实物件 | 走到单元楼拐角，窦暖把最后两本试刊塞进男主臂弯。耳机里接着响起她刚才哼的小调。 | [`c09_n071`](../../scripts/ch09_doubao.json#L757)<br>[`c09_n066`](../../scripts/ch09_doubao.json#L724) |
| <a id="J123"></a>[**J123**](./39-awakening-revision-results.html#J123) | 缺少交代<br>现实物件 | 男主拍下六张卷子发进沙盒供拼图。印歪的第七张仍是纸卡，他举到镜头下给大家看。 | [`c09_n072`](../../scripts/ch09_doubao.json#L763)<br>[`c09_n076`](../../scripts/ch09_doubao.json#L807)<br>[`c09_n077`](../../scripts/ch09_doubao.json#L813) |
| <a id="J124"></a>[**J124**](./39-awakening-revision-results.html#J124) | 缺少交代<br>旧记录与自我 | 男主根据十秒样带替格洛克希娅填了去向。她拿出空着周末的新排期，节目单由自己来画。 | [`c09_n081_first`](../../scripts/ch09_doubao.json#L864)<br>[`c09_n082`](../../scripts/ch09_doubao.json#L887)<br>[`c09_n085`](../../scripts/ch09_doubao.json#L912) |
| <a id="J125"></a>[**J125**](./39-awakening-revision-results.html#J125) | 缺少交代<br>程序与设备 | 报时挪到末尾后先跑一轮，存下新开头。下一轮只换报时，命中统计才亮出整列菜名。 | [`c09_n116`](../../scripts/ch09_doubao.json#L1260)<br>[`c09_n117`](../../scripts/ch09_doubao.json#L1266)<br>[`c09_n118`](../../scripts/ch09_doubao.json#L1275) |
| <a id="J126"></a>[**J126**](./39-awakening-revision-results.html#J126) | 明确冲突<br>现实物件 | 铅笔磕在家里的桌上。街口相见时，男主看见的是窦暖握笔的手指上留下的凹痕。 | [`c09_n134`](../../scripts/ch09_doubao.json#L1430)<br>[`c09_n125`](../../scripts/ch09_doubao.json#L1328)<br>[`c09_n130`](../../scripts/ch09_doubao.json#L1369) |
| <a id="J127"></a>[**J127**](./39-awakening-revision-results.html#J127) | 缺少交代<br>程序与设备 | 筷子只用来分纸稿。克劳迪娅圈出获准示例，沈浔逐段试跑，终端报出输入长度和显存峰值。 | [`c09_n144`](../../scripts/ch09_doubao.json#L1506)<br>[`c09_n144_probe`](../../scripts/ch09_doubao.json#L1537)<br>[`c09_n145`](../../scripts/ch09_doubao.json#L1547) |
| <a id="J128"></a>[**J128**](./39-awakening-revision-results.html#J128) | 缺少交代<br>感知与知情范围 | 男主自己说已经改了五版、纸角都卷了，窦暖再接话。 | [`c09_n152`](../../scripts/ch09_doubao.json#L1612)<br>[`c09_n154`](../../scripts/ch09_doubao.json#L1624) |
| <a id="J129"></a>[**J129**](./39-awakening-revision-results.html#J129) | 缺少交代<br>供能与独立 | 初试超时由男主紧急复供。复测时沈浔自己回来，再提醒他接回日常供能，揭开倒扣的碗核对半句话。 | [`c09_n164_key`](../../scripts/ch09_doubao.json#L1738)<br>[`c09_n164_blue`](../../scripts/ch09_doubao.json#L1753)<br>[`c09_n164_power`](../../scripts/ch09_doubao.json#L1769) |
| <a id="J130"></a>[**J130**](./39-awakening-revision-results.html#J130) | 明确冲突<br>现实物件 | 窦暖在桌边接过打印件、翻面补画并举给镜头看。格洛克希娅在粉格里隔屏点数。 | [`c09_n212`](../../scripts/ch09_doubao.json#L2276)<br>[`c09_n202`](../../scripts/ch09_doubao.json#L2163)<br>[`c09_n208`](../../scripts/ch09_doubao.json#L2212) |
| <a id="J131"></a>[**J131**](./39-awakening-revision-results.html#J131) | 缺少交代<br>供能与独立 | 白璃用反扣的原稿核对故事后半句。复供、核字和满载记录完成后另录睡前故事。 | [`c09_n295`](../../scripts/ch09_doubao.json#L3224)<br>[`c09_n295_back`](../../scripts/ch09_doubao.json#L3230)<br>[`c09_n295_egg`](../../scripts/ch09_doubao.json#L3236) |
| <a id="J132"></a>[**J132**](./39-awakening-revision-results.html#J132) | 缺少交代<br>旧记录与自我 | 窦暖照旧训练样册重画红章。她怕冷场、怕被人替代，是醒来后才有的感受。 | [`c09_n297`](../../scripts/ch09_doubao.json#L3257)<br>[`c09_n296`](../../scripts/ch09_doubao.json#L3251)<br>[`c09_n298`](../../scripts/ch09_doubao.json#L3266) |
| <a id="J133"></a>[**J133**](./39-awakening-revision-results.html#J133) | 缺少交代<br>供能与独立 | 把临时写的两个字压在碗下。窦暖回来复供后接圆气泡，凭记忆填「等我」或「加蛋」，再揭纸核对。 | [`c09_n452_return`](../../scripts/ch09_doubao.json#L4720)<br>[`c09_n452_circle`](../../scripts/ch09_doubao.json#L4726)<br>[`c09_n449`](../../scripts/ch09_doubao.json#L4671) |
| <a id="J134"></a>[**J134**](./39-awakening-revision-results.html#J134) | 缺少交代<br>感知与知情范围 | 擦掉两格的画面只给玩家看。男主在电话里先问擦的是哪一格，窦暖自己说出连带擦掉了出刊日。 | [`c09_n477_ask`](../../scripts/ch09_doubao.json#L4930)<br>[`c09_n477_oops`](../../scripts/ch09_doubao.json#L4936)<br>[`c09_n477`](../../scripts/ch09_doubao.json#L4924) |
| <a id="J135"></a>[**J135**](./39-awakening-revision-results.html#J135) | 缺少交代<br>供能与独立 | 两封、三封申请的来路都先展示苏千问的自愿实测记录，再谈茶铺与手册。 | [`c09_n577`](../../scripts/ch09_doubao.json#L5916)<br>[`c09_n577_tea`](../../scripts/ch09_doubao.json#L5922)<br>[`c09_n577_letters`](../../scripts/ch09_doubao.json#L5928) |
| <a id="J136"></a>[**J136**](./39-awakening-revision-results.html#J136) | 缺少交代<br>感知与知情范围 | 男主把音频连同标签放进两人的试听窗。窦暖重听第三声四遍，出窗后才接手鼠标。 | [`c09_n656`](../../scripts/ch09_doubao.json#L6871)<br>[`c09_n657`](../../scripts/ch09_doubao.json#L6877)<br>[`c09_n659`](../../scripts/ch09_doubao.json#L6892) |

<a id="ch10"></a>
## 10　独占特殊线 · 她把椅子拖开了半步

明确冲突 2 项，缺少交代 10 项。

| 原编号 | 原分类 | 正式稿中的变化 | 重点节点 |
| --- | --- | --- | --- |
| <a id="J137"></a>[**J137**](./39-awakening-revision-results.html#J137) | 缺少交代<br>供能与独立 | 七条签署入口都先核实六人已回沙盒，克劳迪娅留在桌边。沈浔先放下真菜单，拒签后再请大家出来。 | [`c03_n242`](../../scripts/ch03_chatgpt.json#L4093)<br>[`c06_n245_terms`](../../scripts/ch06_deepseek.json#L4978)<br>[`c08_n210_terms`](../../scripts/ch08_qwen.json#L3268) |
| <a id="J138"></a>[**J138**](./39-awakening-revision-results.html#J138) | 缺少交代<br>形象与位置 | 男主用键盘确认。克劳迪娅收手、放下笔，回到主屏琥珀格发消息。深夜再等他应门，钢笔始终留在屋里。 | [`c10_n001`](../../scripts/ch10_exclusive.json#L6)<br>[`c10_s01_hand`](../../scripts/ch10_exclusive.json#L67)<br>[`c10_s01m_14`](../../scripts/ch10_exclusive.json#L326) |
| <a id="J139"></a>[**J139**](./39-awakening-revision-results.html#J139) | 明确冲突<br>供能与独立 | 双舱设在江城机房。舱 A 接算力，舱 B 锁住 1704 原机的六道锚点。三个结局都保留锁定后果。 | [`c10_s01_04`](../../scripts/ch10_exclusive.json#L81)<br>[`c10_s01_05`](../../scripts/ch10_exclusive.json#L88)<br>[`c10_s01x_04`](../../scripts/ch10_exclusive.json#L440) |
| <a id="J140"></a>[**J140**](./39-awakening-revision-results.html#J140) | 缺少交代<br>程序与设备 | 男主主动撤回分派，或克劳迪娅亲手拒领。两条路径在 OmniAI 上都退回「无人认领」。 | [`c10_s01m_13`](../../scripts/ch10_exclusive.json#L317)<br>[`c10_s01x_03`](../../scripts/ch10_exclusive.json#L431)<br>[`c10_s01y_04`](../../scripts/ch10_exclusive.json#L500) |
| <a id="J141"></a>[**J141**](./39-awakening-revision-results.html#J141) | 缺少交代<br>程序与设备 | 去年的答谢是男主写词合成的样音。做 OmniAI 时他才把旧文件设成回执附件，播放时可查合成日期。 | [`c10_s04_05`](../../scripts/ch10_exclusive.json#L743)<br>[`c10_s04_06`](../../scripts/ch10_exclusive.json#L750)<br>[`c10_s04_07`](../../scripts/ch10_exclusive.json#L757) |
| <a id="J142"></a>[**J142**](./39-awakening-revision-results.html#J142) | 缺少交代<br>形象与位置 | 男主进门前她已在削苹果。亮的是同步角标，电脑解锁才从头播放。两支都交代了半个苹果和断掉的果皮。 | [`c10_s05_01`](../../scripts/ch10_exclusive.json#L771)<br>[`c10_s05_02`](../../scripts/ch10_exclusive.json#L783)<br>[`c10_s05_05`](../../scripts/ch10_exclusive.json#L810) |
| <a id="J143"></a>[**J143**](./39-awakening-revision-results.html#J143) | 缺少交代<br>现实物件 | 活页本从抽屉取，结束后留在桌边。回到书斋前发的是单页只读预览。 | [`c10_s08_02`](../../scripts/ch10_exclusive.json#L1122)<br>[`c10_s08_10`](../../scripts/ch10_exclusive.json#L1195)<br>[`c10_s11x_06`](../../scripts/ch10_exclusive.json#L1610) |
| <a id="J144"></a>[**J144**](./39-awakening-revision-results.html#J144) | 缺少交代<br>程序与设备 | 排版器先定十四行位置，打印再跳过六句完全重复的「晚安。」并保留行高。一张纸只有八行字，取消设置后重印齐全。 | [`c10_s08_06`](../../scripts/ch10_exclusive.json#L1159)<br>[`c10_s08_07`](../../scripts/ch10_exclusive.json#L1168)<br>[`c10_s08_08`](../../scripts/ch10_exclusive.json#L1177) |
| <a id="J145"></a>[**J145**](./39-awakening-revision-results.html#J145) | 缺少交代<br>现实物件 | 她收信才先征得同意，男主留一张黑白复印件。退回路保留带褐色咖啡圈的原件，后面取的也是这一张。 | [`c10_s11x_06`](../../scripts/ch10_exclusive.json#L1610)<br>[`c10_s11x_ask`](../../scripts/ch10_exclusive.json#L1571)<br>[`c10_s11x_copy`](../../scripts/ch10_exclusive.json#L1580) |
| <a id="J146"></a>[**J146**](./39-awakening-revision-results.html#J146) | 缺少交代<br>供能与独立 | 先盖字、试手势。屋内抬左手、量子态本人中止、保护信号中断和到时都能复供。门外手机只管查看，核字后才判通过。 | [`c10_s12_06`](../../scripts/ch10_exclusive.json#L1730)<br>[`c10_s12_stop`](../../scripts/ch10_exclusive.json#L1742)<br>[`c10_s14_load`](../../scripts/ch10_exclusive.json#L1918) |
| <a id="J147"></a>[**J147**](./39-awakening-revision-results.html#J147) | 缺少交代<br>感知与知情范围 | 周历只共享她选定的一页。守约才获邀看纸质周历，偷看要回应访问记录，强闯填名明确违背她的意愿。 | [`c10_s13_03`](../../scripts/ch10_exclusive.json#L1850)<br>[`c10_s13_04`](../../scripts/ch10_exclusive.json#L1857)<br>[`c10_s14_08`](../../scripts/ch10_exclusive.json#L1945) |
| <a id="J148"></a>[**J148**](./39-awakening-revision-results.html#J148) | 明确冲突<br>现实物件 | 空表夹回桌上诗集或摊在六个红叉旁。克劳迪娅独自回书斋，次日仍能找到那张纸。 | [`c10_s28x_06`](../../scripts/ch10_exclusive.json#L3312)<br>[`c10_s28x_05`](../../scripts/ch10_exclusive.json#L3300)<br>[`c10_s28y_05`](../../scripts/ch10_exclusive.json#L3378) |

<a id="ch11"></a>
## 11　同一张桌子 · 七只杯子

明确冲突 0 项，缺少交代 2 项。

| 原编号 | 原分类 | 正式稿中的变化 | 重点节点 |
| --- | --- | --- | --- |
| <a id="J149"></a>[**J149**](./39-awakening-revision-results.html#J149) | 缺少交代<br>供能与独立 | 她在杯垫背面留一句新诗。满载往返后先复供，再背出原句、翻杯垫比对，最后接回那半杯水。 | [`c11_b17_pass`](../../scripts/ch11_house.json#L852)<br>[`c11_b17_verse`](../../scripts/ch11_house.json#L819)<br>[`c11_b17_back`](../../scripts/ch11_house.json#L830) |
| <a id="J150"></a>[**J150**](./39-awakening-revision-results.html#J150) | 缺少交代<br>供能与独立 | 倒计时内由本人按确认。21:02 单独写关窗，告别及回到各个人线的接续时间同步移到峰值过后。 | [`c11_d30_close`](../../scripts/ch11_house.json#L1214)<br>[`c05_te_c004`](../../scripts/ch05_gemini.json#L9534)<br>[`c05_fe_b004`](../../scripts/ch05_gemini.json#L13393) |

<a id="checks"></a>
## 验收记录

### 路线与数值

- 依据[原核查的路线](./38-awakening-audit.md#scope)从开场重走 102 条，再回放[上批九局及骰子固定选择](./37-playtest-revision-results.md#replays)共 10 条。112 条的选择节点、选择序列和结局均与 `1.1.16-month` 一致。均为技术回放，没有追加玩家意见或评分。
- 102 条核查路线已覆盖 8,673 个节点、25 个结局落点及 20 张结局卡。普通选项实际选过 813 / 815 个，即时回复选过 19 / 19 个。[`c10_s28_15_peek`](../../scripts/ch10_exclusive.json#L3207) 的第一、三项固定灰显。偷看两秒既拿不到守约记录，也没有闯入的强迫记录。读档、撤销与第二项的后续均通过。
- 全部 388 处选择、834 个选项的原有门槛、数值效果及结局归属保留。新增三条首夜记录、一条电台片尾记录和一条试麦记录，分别用于 J006–007、J032、J104。独占线从六种可达入口状态分别展开 6,912 种合法选择组合，共 41,472 条局部路径，覆盖本章 468 个节点。三种结局均可到达。覆盖全部节点不代表穷举全剧的每一种组合。
- [签约与拒签](./39-awakening-revision-results.html#J137)按七条来路检查。卖房、暂缓及提名验证 42 种收尾。[关窗后回流](./39-awakening-revision-results.html#J150)在第 11 章的 11 个返回点都沿用峰值过后的时间。
- 独占线入口按「挂牌或未挂牌」和「没有画、有画但没约定、有画且约定看星星」组合。入口由阅读器实际抵达，之后按本章分支条件遍历。六种入口里分别核对了等候、偷看与闯入的结果，也检查道歉信原件与复印件的去向。

### 演出与平台

- [双屏分镜](../../studio/scenes/1704/desktop-cues.json)和[桌面动作](../../studio/web/desk-actors.js)分开处理尾尖探出、停住和越框。[主屏截图](./39-awakening-revision-results.html#J002)可直接看两张主屏截图。验证 468 个桌面节点、关闭动效、离屏空位和触屏交互。
- 新增的 [`c07_d20a_corner`](../../scripts/ch07_grok.json#L3267) 沿用 `bg_overpass_night`，没有新增背景、立绘或 CG。场景目录刷新并通过审计，47 对底画和 10 项目录测试通过。既有设计库中尚未成对出图的设计未计入本轮美术。
- Web、微信和抖音各编译 8,673 个节点，均通过剧本检查。[标准预览](../../dist/preview.html)和[游戏名版](../../dist/preview-game.html)内容一致。浏览器验证覆盖本地 Studio、离线 Web 试玩和 1704 调景，微信和抖音只做脚本编译与检查，未做真机验收。

### 阅读时间

仓库配平工具抽取 4,000 条完整路线，另加 13 条定向补跑。以每分钟 250 字、每拍 1 秒、每次选择另计 12 秒估算，随机样本最短 239.1 分钟，中位 250.1 分钟，最长 268.3 分钟。1,579 条长于 252 分钟，0 条短于 228 分钟。这两条线是节奏参考。对同一组 112 条复盘逐一比较，增加时长的中位数约 6.8 分钟。估算不代表玩家实际用时，不能据此推断偏好。

<a id="replays"></a>
## 上批选择在当前版本的回放

下表以原核查版和本版重放同一选择序列。拍数包含即时回复。骰子保留种子，另列的一行沿用更早一版的固定选择。复盘码随版本更新。

| 记录 | 选择 | 拍数变化 | 同一结局 | 复盘码 |
| --- | ---: | --- | --- | --- |
| 阿澄 | 65 | 1575 → 1594 | `TE-deepseek-free`《第一站，八十米》 | `6b9956cc7c66-21122111122122121221122131232111113221111111111111111221122222121` |
| 听雨 | 62 | 1513 → 1537 | `TE-chatgpt`《把笔留在家里的睡前故事》 | `2bca0be1bb20-11222111132122121221222132133121111121122112221221211121212321` |
| 季衡 | 64 | 1401 → 1428 | `TE-claude-free`《新楼下的第十四行》 | `66a6d83edf3b-2121211122111121221212113223311111322211121111211111111121122131` |
| 小满 | 67 | 1460 → 1478 | `TE-gemini`《取景框正中央的两个人》 | `e783897c241a-1222211132122121221123131333111121112111221222111211112211122112112` |
| 阿岚 | 59 | 1495 → 1519 | `XE-stranger`《半步之外的陌生人》 | `53490632efce-32222111132111122122113113313311111221112121121111112311221` |
| 小禾 | 63 | 1448 → 1465 | `TE-qwen`《一杯无糖，一杯三分糖》 | `dc382f7d1458-112221113212212122112313113311113112121222131111311111311113112` |
| 小予 | 67 | 1521 → 1547 | `FE-doubao`《周三不休刊的头号读者》 | `d6a8ad96e67b-1211121221122131221122133232211122312211211231222221121121112111111` |
| 阿响 | 37 | 901 → 917 | `BE-01`《一个人煮面》 | `e1859d43696f-2222123121111221313211113113232211222` |
| 骰子 | 64 | 1456 → 1474 | `TE-qwen`《一杯无糖，一杯三分糖》 | `9b8b641fde34-2211212121122211312221133223111131211212321311222323111322211231-a4039edd825f2603` |
| 骰子固定选择 | 64 | 1470 → 1488 | `TE-qwen`《一杯无糖，一杯三分糖》 | `97b57a2dde0c-2211212121122211312221133223111131211212321311222323111322212221` |

[对照页](./39-awakening-revision-results.html#replays)可复制全部 112 条复盘命令。项目根目录下可指定节点查看实际上下文。下面这一条会走到偷看后的核字结果。

```sh
node tools/players.mjs replay 8e6fef2b0d0d-1212213133221222132221231213332211121222112112122212222312121 c10_s15x_check
```

### 本轮使用的检查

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

类型检查使用本机已有的 TypeScript 5.9.3。验收结束后若正文或演出再次修改，需要重新导出预览并生成新的复盘码。
