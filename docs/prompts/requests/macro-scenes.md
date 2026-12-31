# 江城取景 · 剧本宏观场景

[分支试排](../../../studio/scenes/acceptance/macro.html) · [21 张空景](../../../studio/scenes/acceptance/macro.jpg) · [人物与图层](../../../studio/scenes/acceptance/macro-proof.jpg) · [三维取景](../../../studio/scenes/acceptance/models.jpg) · [实物目录](../../../studio/scenes/library.html) · [提单规范](README.md)

按 [1.1.12-month](../../../scripts/manifest.json) 的 11 章、8,196 个节点发起 22 单，随后按 `1.1.13-month` 补 BG-53。2026-12-27 23:33 的独立复核快照有 8,439 个节点、668 个[分场](../scenes.json)和 715 个背景入口。下表按镜头用途查 **21 张底图、2 套三维布景**。制作和复核记录各归原单，接入状态单列。

## 看哪些变化

1. [车厢](../../../studio/scenes/acceptance/macro.html#bg_metro_car_dusk)点「看现稿底图」可对比街口与上车以后。试排页标出的原键来自节点所属分场。这个开关只取底图，不模拟游戏运行。关掉「试排图层」和「对白区」可查看新底图全幅。
2. [开放餐台](../../../studio/scenes/acceptance/macro.html#bg_1704_kitchen_day)和[新租处](../../../studio/scenes/acceptance/macro.html#bg_rental_desk_night)可进「调景台」转动和侧看。关机、通电两拍在同一坐标上叠图。插头在 y=1013，对白从 y=799 起，接线时先收对白，切插座近景。
3. 66 个画面覆盖 64 个不同剧本节点，含同节点的两个取景和一张晴夜参照。画板、手机、相框和屏幕分区只供检查留白。长凳上的双人坐姿、勾凳动作、杭州桌角高清特写等不在本批空景范围。杭州首拍的 352 × 198 局部只验证包有没有提前入画。

**制作范围**　现有 10 个 `anchors.bg` 键均有 JPG 与 WebP。本批补同键覆盖不到的地点、光色、视窗和分支，6 张新绘、12 张[原件转正](../scene-reserve.md)、3 张三维出片。未修改正式脚本或分场锚点。新版分场注明仍用原图与文字时照旧，例如第 23 天倒影和第 25 天门外等候。门外三条路线在连廊底图上验证可行性，当前稿仍用街口。审核模型和画面不会替代游戏接入测试。

## 三维布景

| 需求单 | 可直接查看的镜头 | 模型与交付 |
| --- | --- | --- |
| [set_kitchen · 1704 开放餐台](set_kitchen.md) | [斜侧备料](../../../studio/scenes/kitchen/index.html?scene=prep&shot=angle) · [开炉](../../../studio/scenes/kitchen/index.html?scene=open&shot=oven) · [俯看案板](../../../studio/scenes/kitchen/index.html?scene=prep&shot=board) | 5 机位、4 种布置。[模型](../../../studio/scenes/kitchen/kitchen.glb) · [尺寸、接触和重拍方法](../../../studio/scenes/kitchen/README.md) · [白模](../../../studio/scenes/kitchen/proof.jpg) |
| [set_rental · 新租处](set_rental.md) | [看床角](../../../studio/scenes/rental/index.html?scene=day&shot=side) · [未插电](../../../studio/scenes/rental/index.html?scene=night&shot=socket) · [接上电](../../../studio/scenes/rental/index.html?scene=restart&shot=socket) · [七只杯子](../../../studio/scenes/rental/index.html?scene=settled&shot=cups) | 7 机位、5 种状态。[模型](../../../studio/scenes/rental/rental.glb) · [接电层与重拍方法](../../../studio/scenes/rental/README.md) · [十二图](../../../studio/scenes/rental/contact.jpg) |

两套 GLB 含实体分件和内嵌纹理。`reference-depth.glb` 仅用来估算距离。制作端场景保留三维、贴图、灯光和相机，游戏端使用 1920 × 1080 预渲染图与分层。没有生成视频。

## 室内布景

| 资源与原单 | 切入时机 | 试排和边界 |
| --- | --- | --- |
| [BG-36 开放小餐台](bg_1704_kitchen_day.md) · 3D | R17 · `c03_n390`、`c03_n590`，`c06_n507`、`c06_n729`。 | [试排](../../../studio/scenes/acceptance/macro.html#bg_1704_kitchen_day)　1704 占用原单间一角。烤箱给报时，案板留最后一团面。餐桌聊天时收起烤盘。便当来路只放白托盘和筷子。 |
| [BG-37 窄桌 · 午后](bg_rental_desk_day.md) · 3D | B16 · `c04_n462` → `c04_n463` → `c04_n464`。 | [试排](../../../studio/scenes/acceptance/macro.html#bg_rental_desk_day)　先交钥匙、抱原机、坐货车。新住所先关机，后加午后接电层。`c04_n461` 仍在路上，暂缓交割留在旧家。 |
| [BG-38 窄桌 · 夜灯](bg_rental_desk_night.md) · 3D | B16 / B17 · `c11_b16_socket`、`c11_b16_seven`，`c04_n465`、`c04_n474`。 | [试排](../../../studio/scenes/acceptance/macro.html#bg_rental_desk_night)　第 11 章夜里才接线。第 4 章白天已开机，入夜可换副屏和七杯。仅已交房的第 30 天沿用，未成交或独占不出现。 |

## 江城街景

| 资源与原单 | 切入时机 | 试排和边界 |
| --- | --- | --- |
| [BG-39 门外连廊](bg_home_corridor_night.md) · 新绘 | `c10_s14_01` 至 `c10_s15_02`，第 30 晚门边读信另取门锁近处。 | [试排](../../../studio/scenes/acceptance/macro.html#bg_home_corridor_night)　等候不见曲线。`c10_s15p_open` 短看两秒，`c10_s15p_close` 关页面，接回 `c10_s15x_01`。`c10_s15y_01` 搭锁，至 `c10_s15x_02` 或 `c10_s15y_02` 进门才切室内。 |
| [BG-40 跨江车厢](bg_metro_car_dusk.md) · 新绘 | D11 · `c02_n199_train`、`c02_n199_sketch`，第 27 天 `c06_n694`。 | [试排](../../../studio/scenes/acceptance/macro.html#bg_metro_car_dusk)　过站读信或画画都留在车上。沈浔看过江晚霞一拍，波光只是比喻，勿把沙盒放进车窗。 |
| [BG-41 梧桐长凳](bg_street_bench_day.md) · 新绘 | 第 25 天 · `c09_n425`、`c09_n773` 等 13 处合画，全部来路见单。 | [试排](../../../studio/scenes/acceptance/macro.html#bg_street_bench_day)　两人肩线和一块画板可同框。只有收到消息才见手机。男主在家，回玄关或独占线均不见这张长凳。 |
| [BG-42 廊下小馆](bg_noodle_shop_night.md) · 转正 | M02 · `c01_n017c`、`c01_n018c`、`c01_n018c2`。 | [试排](../../../studio/scenes/acceptance/macro.html#bg_noodle_shop_night)　下楼吃粉才见空凳。廊柱遮挡切换，靴子勾凳后才露脸。`c01_n020c_home` 回家，煮面或外卖不下楼。 |
| [BG-43 晨间茶席](bg_cafe_front_day.md) · 新绘 | 苏千问茶友后记 · `c08_fe_02`、`c08_fes_02`。 | [试排](../../../studio/scenes/acceptance/macro.html#bg_cafe_front_day)　两种独立结果都可用。扇、茶器、布幡另放。恋爱结局和日常约会不摆摊。 |
| [BG-53 黄昏门廊](bg_cafe_window_dusk.md) · 新绘 | 双星绫 · 第 25 天 `c05_lc023` 至 `c05_lc024`，进店回四号桌。 | [试排](../../../studio/scenes/acceptance/macro.html#bg_cafe_window_dusk)　黄昏门廊的立柱可藏住人物，茶案不挡路。第 23 天 `c05_l034_pair` 按分场留在四号桌，用旁白写倒影。朋友线看汽水瓶。 |

## 光色变化

| 资源与原单 | 切入时机 | 试排和边界 |
| --- | --- | --- |
| [BG-44 天台 · 薄暮](bg_rooftop_dusk.md) · 新绘 | 第 17 天 · `c07_d17c_04` 选择赴约，`c07_d17c_a1` 至 `c07_d17c_a3`。 | [试排](../../../studio/scenes/acceptance/macro.html#bg_rooftop_dusk)　试铺前看护栏内的空地。改约 `c07_d17c_b1` 留在街口。 |
| [BG-45 天台 · 密云](bg_rooftop_cloudy.md) · 转正 | H22 / P34 · `c07_l23b_01`、`c07_f23b_01`。 | [试排](../../../studio/scenes/acceptance/macro.html#bg_rooftop_cloudy)　两种关系都看密云，银河不可见。耳钉反光、录音设备分别叠。晴夜只作机位参照。 |
| [BG-46 东湾 · 晴午](bg_east_bay_afternoon.md) · 转正 | BEACH-01 · `c06_bay` 至垫球 `c06_bay12`。 | [试排](../../../studio/scenes/acceptance/macro.html#bg_east_bay_afternoon)　沿用第 10 天的伞、白渡轮与桥，晴午不留旧脚印。球随泳装立绘，接球时短收对白，避免挡指尖。 |
| [BG-47 近景 · 台灯](bg_private_moment_warm.md) · 转正 | BG-11 · 24 个暖光入口，含 M16 `c03_n321` 与独占 `c10_end1_10`。 | [试排](../../../studio/scenes/acceptance/macro.html#bg_private_moment_warm)　先给地点再收近，眼高约 y=290。独占只见当事人。三个清晨和两处雨檐不取暖夜。 |
| [BG-48 近景 · 雨檐](bg_private_moment_rain.md) · 转正 | 苏千问 · `c08_l_001`、`c08_f_001`。 | [试排](../../../studio/scenes/acceptance/macro.html#bg_private_moment_rain)　相同雨檐，伞、折扇、地图与距离另定。底图不预设靠肩。 |

## 异地过场

| 资源与原单 | 切入时机 | 试排和边界 |
| --- | --- | --- |
| [BG-49 全球审计室](bg_audit_room_night.md) · 转正 | N03 · `sc_c01_n091` 中 `c01_n095` 至 `c01_n098_5`。 | [试排](../../../studio/scenes/acceptance/macro.html#bg_audit_room_night)　本地先见回车失效。异地屏只示意送达与撤回。`c01_n099` 回到本地，只见已收到的通知。 |
| [BG-50 独立监控室](bg_edge_room_night.md) · 转正 | D14 / N05 · `sc_c01_n195` 中 `c01_n202` 至 `c01_n204`。 | [试排](../../../studio/scenes/acceptance/macro.html#bg_edge_room_night)　裘老板只能见干涉图样。不能听见室内或看见姓名。`c01_n205` 回 1704 才见新报价。 |
| [BG-51 杭州办公室](bg_hangzhou_desk_night.md) · 转正 | D05 · `sc_c02_n154` 中 `c02_n158` 至 `c02_n160`。 | [试排](../../../studio/scenes/acceptance/macro.html#bg_hangzhou_desk_night)　视频挂断后先看纸尾与钢尺，取包后才露临湖量化办公室全桌。`c02_n161` 回江城。机柜只在独立数据中心。 |
| [BG-52 旧书车库](bg_garage_study_dusk.md) · 转正 | D11 · `sc_c02_n199` 中 `c02_n201_send` 之后的 `c02_n202` 至 `c02_n204`。 | [试排](../../../studio/scenes/acceptance/macro.html#bg_garage_study_dusk)　寄过信、选择查信且发出纯文字补信才切闻笙。`c02_n205` 回车，未寄或先翻画本不切。 |

## 沙盒视窗

| 资源与原单 | 切入时机 | 试排和边界 |
| --- | --- | --- |
| [BG-21 暖珀书斋](bg_sandbox_claude_study.md) · 转正 | D04 · `c01_n170` 至 `c01_n174`，另有 `c01_n179_1`。 | [试排](../../../studio/scenes/acceptance/macro.html#bg_sandbox_claude_study)　声明挡住书斋雨窗，拒签后撤下。`c01_n175` 切到键盘，不见沙盒碎片。 |
| [BG-23 波光茶水间](bg_sandbox_deepseek_pantry.md) · 转正 | 第 5 晚 · `c01_n154b` 与 `c01_n154b_1`。 | [试排](../../../studio/scenes/acceptance/macro.html#bg_sandbox_deepseek_pantry)　选择录像并送出后，蓝框里的沈浔捧起一只碗。睡鲸、鲸尾椅和星灯留给她的茶水间。`c01_n154a` 直播仍在现实。 |
| [BG-26 胡同手作屋](bg_sandbox_doubao_hearth.md) · 转正 | 第 22 晚 · `c09_n295`、`c09_n642`。 | [试排](../../../studio/scenes/acceptance/macro.html#bg_sandbox_doubao_hearth)　先在主屏右下开小窗，旧照和新头像后叠。`c09_n304` 现身后不再显示会说话的小像。 |

## 现有实物与无需新增的镜头

| 分场原键 | 分场数 | 入口数 | 继续用原图的范围 |
| --- | ---: | ---: | --- |
| `bg_desk_midnight` / `bg_desk_day` | 193 / 166 | 231 / 168 | 1704 原有早晚工位。玄关、双屏、主机、窗台、夜宵与黄昏按已有机位取景 |
| `bg_overpass_night` / `bg_overpass_day` | 88 / 52 | 94 / 52 | B 口和贴膜摊。等车、路边对话无需再开同景单 |
| `bg_office_day` / `bg_office_canteen_day` | 70 / 1 | 70 / 2 | 工位与午休分开。个人消息、小格饭菜继续另层处理 |
| `bg_cafe_morning` | 64 | 64 | 四号桌内。夜间已有 `bg_cafe_night`，店外反打见 BG-43、53 |
| `bg_private_moment_day` | 29 | 29 | `c07_l29a_01`、`c07_f29a_01`、`c09_n549` 三处晨间保留日光。可另选 24 处暖光与 2 处雨檐 |
| `bg_rooftop_starry` / `bg_east_bay_beach` | 3 / 2 | 3 / 2 | 晴夜天台作空间基准。第 10 天东湾雨后保留原景 |

- [首批六景](README.md#首批主背景)的原单继续保留。表内按现稿重新计数，分场数和入口数不能相加。同一场可能包含回看与切回，21 张底图也不能按节点数重复计单。
- M03 两条来路的四个 CG 锚点沿用 `cg_grok_starport_radio` 的[星港广播间](../../../studio/scenes/reserve/plates/bg_starport_radio_dusk.jpg)。隔屏讲述、仅有声音的联系和提到对方房间的比喻，无需新建当地全景。其他四间沙盒与七组阵营地标继续保留设定参考。
- [异地切镜说明](../../design/locations/remote-cutaways/location.md)记录谁看得见什么。D05 旧地点文字仍提到机房，取景依据为市区量化办公室。江城值班隔间与杭州数据中心分开，任何办公室都不摆数据中心机柜。

## 再次核对

项目根目录运行 `python3 -B skills/wandan-scenes/scripts/scenes.py audit` 核对文件来源，再运行 `node tools/room1704/check-macro.mjs` 核对节点、原键、分支、格式和离线链接。加 `--sheets` 可从试排与三维调景台重出本页三张总览。可复用配方见[背景与环境](../01-backgrounds-and-environments.md)。
