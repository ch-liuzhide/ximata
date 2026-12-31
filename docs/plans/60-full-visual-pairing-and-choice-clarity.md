# 60 · 全剧分支画面补齐、音画媒介配对与玩家选项清晰化方案

## 1. 全量审计结论摘要

对全 11 章（`9,491` 拍、`684` 场、`471` 处 `choices` + `9` 处 `promptChallenge`）与 `staging.json`、`shots.json`、`assets/backgrounds/` 的逐拍交叉核查共定位出四类系统性问题：

1. **分支场景背景回退占位图或跨空间冻结**：
   - `ch07`（`c07_l29a_02:l29a_b2`、`c07_f29a_p2_01:f29a_b1` 共 28 拍）与 `ch08`（`c08_l_005_spoon:l_005`、`c08_f_004_first:f_006` 共 7 拍）在 `build.py` 中漏绑实景，直接回退到虚化占位图 `bg_private_moment_day / rain`；
   - 各章分支存在「台词已进咖啡馆/上地铁/到食堂取餐架/走到玄关门口/坐上沙发/站到窗边，画面仍冻在书桌或工位」的穿帮（如 `c01_n114:n117`、`c02_n091`、`c02_n121`、`c04_n550:n556_door`、`c05_n215`、`c05_te_a005:te_a008`、`c09_n716:n737`、`c10_b30_01:02` 等），以及 `c02_n175` 未约便当分支漏配现成特写 `cg_deepseek_rib`。
2. **在场角色悬空闪断与幽灵角色穿帮**：
   - 幽灵角色：`c01_n190` 四号桌误入从未到场的苏千问、`c02_n008` 未亮三秒灯闪现克劳迪娅、`c04_n414:n420` 两人独处争执误留窦暖与格洛克希娅在场；
   - 在场消失：`c01_n185_anchor..n190_cup` 四号桌对表 5 拍空场、`c04_n333_name` 与 `c05_l034_step:miss` 牵手途中女主消失、`c07_fe_manual` 当面提名沈浔时沈浔不在场、`c11_d30_vote` 投票拍克劳迪娅与屏幕同时闪空等。
3. **台词描述屏幕/手机/平板/单据却只给空背景（全剧 870 处裸空帧）**：
   - 第 3～11 章 `shots.json` 中手机 `device` 叠层为 **0**，第 10 章自 `c10_s01_12` 后连续 400 余拍无任何屏幕/手机叠层（含 `s31` 终章校准高潮 15 拍）；
   - 第 1 章开篇白米饭群聊（`c01_p06:p09`）、三张重单小票（`c01_n114:n117_own`）、四号桌 21 拍世界观平板演示（`c01_n184:n190_date`）、`c01_n208` 放大页脚报价对比、`c04_n193`「往下读一栏」合同、`c04_n148` 画叉声明、各线第 30 天楼道读信断档与 `20:58` 峰值提名终端均缺对应画面。
4. **玩家选项文字含糊、代词串位或隐藏不可逆分流**：
   - 第 14 晚进线总入口 `c02_n227` 三组并列动词像「三合一套餐」且无返回键；
   - 第 19 晚各线换线菜单 `*_d19_menu / *_d19_think / *_d19_pair1..3` 隐藏其余 6 位女主姓名并用第二人称对不在场角色说话；
   - 多人同场或通话中途选项使用悬空「她 / 那句 / 第二页 / 那两张旧卡 / 你的手」，或隐藏永久锁死独立申请的后果（如 `c09_n451/n794`「先热热身」、`c10_s12_07`、`c10_s28_15`、`c05_l_reply`、`c07_fm18_ask`）。

---

## 2. 实施内容

1. **扩展通用媒介叠层渲染器（`src/ui/screens.ts`、`src/ui/props.ts`、`src/core/content.ts`）**：
   - `props.ts`：`phone()` 在右侧存在选项面板（`v.story.options.length > 0`）时自动左移避让，支持在任意章节安全复用 `device`（`group` / `menu` / `rider` / `local` / `attachment`）；
   - `screens.ts`：新增 `kind: "tablet"`（四号桌世界观 4 阶段平板演示：锚点波动曲线、1704 三至五公里折返半径地图、单人红线 vs 双人共振耗能、30 天双波峰预报，及第 3/6/7/8 章断供实测实时外界供能曲线 `stage: 5`）与 `kind: "card"`（小票/纸条/清单/双屏败露截图前景卡），并让前景卡在有选项时自动左置避让。
2. **修补全 11 章分镜背景与角色排位（`tools/web-staging/build.py` -> `scripts/performance/staging.json`、`tools/web-staging/check-frames.mjs`）**：
   - 消灭全部 35 拍 `bg_private_moment_*` 占位图回退，补齐 `ch01`–`ch10` 分支空间切换背景与 `c02_n175` 的 `cg_deepseek_rib`；
   - 清除 3 处幽灵角色穿帮，补齐各分支同场角色闪断拍。
3. **批量配对 `scripts/performance/shots.json` 视觉叠层**：
   - 为开篇白米饭群聊、三张小票、四号桌 21 拍平板演示、B200 买断合同（`c01/c03/c04/c05`）、圣殿画叉声明（`c04_n148`）、`BE-01` 三屏群发败露、断供实测供能曲线、楼道读信断档、第 30 晚全路线 `20:58` 校准终端、第 10 章长空镜序列及第 3～9 章核心手机互动补齐 `screen` / `device` / `cards` 叠层。
4. **重写全 11 章 160+ 处含糊选项文案（`scripts/ch01..ch11.json` -> `npm run story:web`）**：
   - 明确说话/动作对象、消除未交代道具与代词歧义、亮明第 14 晚进线分组与第 19 晚换线人名、点明第 30 晚不可逆提名与结局走向，所有选项渲染长度严格控制在 `<= 24` 字且标题页「开始故事」更新为「新的故事」。

---

## 3. 验收标准
- `python3 -B tools/web-staging/build.py`、`npm run story:web`、`npm run story:check`、`npm run typecheck`、`node --experimental-strip-types tools/web-staging/check-frames.mjs`、`node tools/web/paths.mjs`、`node tools/web/parity.mjs`、`node tools/web/layout.mjs`、`node tools/check-play.mjs`、`node tools/check-players.mjs`、`npm run build:web` 全部零错误通过；
- Headless Chrome `1920 × 1080` 实机截图抽检新标题页「新的故事」、开篇白米饭群聊、四号桌平板地图/供能图、B200 合同叠层、第 10 章校准终端及优化后的清晰选项面板，推送 GitHub Pages 部署上线。
