# 交接单 · 下次开盖即用

> 最后更新：2026-12-26（M0–M3 全部完成；挂账 B 结局叙述已落地；**M4 口径定稿 + A① 样板 + B/C 第一批落地**，见第八节）
> 分支：`refactor/m0`，与 `origin/refactor/m0` 同步（末提交见 `git log -1`）。
> **跨分支纪律（2026-12-26 用户重申）**：只看 `refactor/m0`，其他分支（含 `android-only-core` / `feat/dual-platform-installer`）改了什么一概不参照、不合并。
> **不开打包**：用户 2026-12-26 明确「不打包」。
> **开盖第一步**：`git branch --show-current` 确认是 `refactor/m0`，然后读本文件 + `MEMORY-refactor.md`。

---

## 一、到哪一步了

**M0 三批、M1 内核替换六项主体+体感验证、M2 五页签工作台（桌面整局玩通+回退开关）、挂账 B 结局叙述、M3 移动端布局（CDP 390×844 整局验证）全部完成并推送。M1-3 建议正式撤销（见第二节），非暂停。M4 口径已定稿、未开工。**

### M0 里程碑与 tag（全部完成）

| Tag | 对应内容 | 收尾提交 |
|---|---|---|
| `m0-baseline` | 绿基线（fullregress 80 项 0 FAIL） | b6445c6 |
| `m0-batch1-complete` | 配置数据层（1a 经济 central 改名 / 1b 学历年龄+出身护栏 / 1c lv 平移） | 7f268ce |
| `m0-after-batch2` | 系统池口层（sysOf 8→5 + 五口 45/30/12/10/3 + 法检半合并） | 6803f09 |
| `m0-batch3-checkpoint` | 批次3 中段检查点 | — |
| `m0-batch3-complete` | 事项世界化（Matter 编排器 + 三源生成 + 8 链 + 架构正位） | `83c55b3` |

批次3 关键提交链：
`53b6d7e` 骨架+预算审批链 → `435e706` 投放接入 generate → `2f70893` 关注方后果进结算 → `0fa4a1d` 第2链投资立项 → `8c6fc33` 剩余6链（8链齐）+ 公平轮询 → `cdf3c0d` 机制/阈值两源生成 → `83c55b3` 架构正位（注册表移 L0、内容回 L5）。

### M1 已完成（主体六项，前四刀已推送、后两刀见下）

| 提交 | 内容 | 状态 |
|---|---|---|
| `5120beb` | M1-1 履职档案 `record.js` 落地（影子写入，`attrs` 行为零影响） | 已推送 |
| `b65f908` | M1-2 结局读档案——按用户拍板**口径 A**：`endingFor()` 第六/七档改读 `repBase + lifetime(rep)`，弃用即时 `attrs.rep`；老档无 `repBase` 回退原行为 | 已推送 |
| `1dd5049` | 中央政法委 6 局设定补入 `DESIGN-FOUNDATION.md` + 岗位池补名（`orgs.js.bureau`，影响入职投放/晋升岗位池） | 已推送 |
| `524f178` | M1-4 年度节点可感知——`record.annual` 层 + engine 两处注入 + backfill；用户口径无定时会议、不阻塞晋升 | 已推送 |

> M1-3（考核/晋升读点切档案投影）建议**正式撤销**（非暂停），理由见第二节第 3 行。
> M1-5 `59d687a`（theme-chain 三示范迁 Matter：land/meeting 新链 + budget 并入）；M1-6 `bd86e64`（节奏分层投放：L0 `rhythm.js` 四层分类 + L2 月结 `s.rhythmLog`，**描述性分类+可观测、不改抽卡权重/rng/卡数**）；M1-56 `69d2562`（真实体感探针 `_probe_feel_56.js` + 信号机制取舍留档）。三刀均已推送。

**验证状态**：双端 **245 文件**同步 identical；#5 专项 `_probe_theme_matter`、_probe_matter/multimatter/mattersettle、themetest 168 / varianttest 46 / linktest 26 全绿；#6 `_probe_rhythm` 全绿、守门 perftest/savetest 57/entrytest/lint/check 21 全绿。全量回归偶发失败已定性非回归：`redarchtest`（超时，单跑 580s EXIT=0）、`run-tests.js`（并发，单跑 48/48 EXIT=0）；`_hero112-test` 亦曾单跑假失败。

---

## 二、M1 明细与口径判断（历史留档）

> 真源：`REDESIGN.md:245`（M1 判据）、`REDESIGN.md:147-166`（5.2/5.4 节）、`refactor-config/MEMORY-refactor.md` 里程碑表。

| # | 事项 | 状态 | 判据/要点 |
|---|---|---|---|
| 1 | matter.js 编排器 + generate 挂新通道 | ✅ 批次3已完成 | 8 条链、三源生成、公平轮询已落地 |
| 2 | 结局输入切档案 | ✅ `b65f908` | 结局驱动已可验证 |
| 3 | 考核/晋升读点切档案投影 | ❌ 建议撤销（2026-12-19 判断，待用户最终确认） | 理由：① 它担心的"晋升读 attrs、考核读档案"两套真源病，在 M1-1 影子档案架构下**根本不存在**（record.js 不改 attrs，考核定级仍走 perf 系统，attrs 是唯一读点）；② 切读点实证不可行（档案投影与 attrs 量纲背离，net 40 vs 78，强切破坏晋升平衡）；③ "账本记实际生效 delta"前置工程是为切读点服务的，不切则无目标。非优先级低，是应 close as won't-do。 |
| 4 | 年度节点可感知 | ✅ 引擎+档案层 `524f178`（已推送） | record.annual 层 + engine 两处注入（年度绩效定级写 appraisal、上级实际发起考核写 personnel）+ backfill 回填。用户口径：**无定时会议**，会议只是工具、该出现才出现、不阻塞晋升；不做固定周期节点。UI 展示（考核页签）归 M2。 |
| 5 | theme-chain 三示范迁移 | ✅ `59d687a`（已推） | land/meeting 各建 Matter（slices.ref 指向 theme 模板、内容零重写、旧模板保留）；预算主题并入既有 budget-cycle 增补 8 切面，不新建第二链；两源生成挂既有信号。`_probe_theme_matter` 全绿（×5格位×全阶段） |
| 6 | 节奏分层投放 | ✅ `bd86e64`（已推） | 日常/机遇/危机/主线四层**描述性分类+可观测**（L0 rhythm.js 派生 + L2 月结 `s.rhythmLog`）；不改抽卡权重/rng/卡数。实测分布 日常80%/机遇13%/主线6%/危机~1%，危机月5.7%（蛰伏为常态），呼吸感是系统自然长出的非配额强拉 |
| 7 | M1 真实体感验证 | ✅ `69d2562`（已推） | `_probe_feel_56.js`：真实跑批（按 index.html 全序 + balance 本体 + resolvePending）验证新链可撞见、7 种切面文案、四层呼吸感、great 打法 12 年 lv2 不冲顶。三坑留档：抄 balance 旧 play 漏 resolvePending → lv0 假失败；跑批极重需压规模；危机低频需多 seed。信号机制取舍留档（按 kind 先到先得更优，勿改按规则记账）。 |

**动手前必守**：12 锚点 + 四句准则 + 10 反模式（见 `MEMORY-refactor.md`）；开局字段验收必须走真实入口 `E.newRun`（§3.1.1）；先拍板口径再动手，不擅自定比例。

---

## 三、遗留挂账与口径提醒

| # | 事项 | 归属 | 要点 |
|---|---|---|---|
| 1 | 机关名统一「国家监察院」 | **建制梳理层**（用户口径 M3） | `posts.js:794`/`appoint.js:251` 仍「最高监察院」，FOUNDATION F4 已定「国家监察院」；`FOUNDATION.md:1123`「国家监委」现实词要改 |
| 2 | sysPosts 补 party exec 岗 | **建制梳理层**（用户口径 M3） | `posts.js:826-844` 党委部门只生成 chief+deputy 漏 exec；四级实测 exec 岗仅法检监 3 个，组织/宣传/统战/办公厅常务岗 0 个。补岗属玩法层 |
| 3 | 结局盖棺定论走 AI 运行层（B·小说性质叙述） | ✅ **已落地（2026-12-19，见第七节）** | 口径 A（`repBase + lifetime`）解决量纲坑；挂账 B 按「读档案→三段叙述→只进 UI、判档仍走引擎、AI 润色失败静默回落模板版」落地，两版 UI 都接上。守补丁 C：不把失败包装成安慰 |
| 4 | M3 安卓真机整局玩通 | **挂账** | 与「不打包」冲突，用户拍板以 CDP 390×844 仿真 + 整局探针替代，真机项挂账 |

**口径冲突提醒**：用户对话中的「M3」= 建制梳理层；`MEMORY-refactor.md` 里程碑表的 M3 = 移动端。用户后续说「M3」时先确认指哪个。

---

## 四、宏观路线（M1 → M4）

| 里程碑 | 内容 | 交付判据 / 状态 |
|---|---|---|
| **M1 内核替换**（完成，2026-12-19） | 六项主体 + 体感验证 + 挂账 B 全部完成并推送；M1-3 建议撤销 | 同事项×5格位×全阶段探针通过 ✅；年度节点可感知 ✅；结局由档案驱动可验证 ✅；四层节奏可观测 ✅；真实体感探针 PASS ✅；结局叙述两版 UI 接入 ✅ |
| **M2 工作台 UI（桌面）**（完成，2026-12-19） | vm 投影 + 五页签新壳（施政/同僚/事项/履历/资产）+ 归档 + 回退开关 | 桌面端整局在新 UI 玩通（`_probe_fullgame.js` 39 项）✅；回退开关四条路径（`_probe_fallback.js` 17 项）✅ |
| **M3 移动端**（完成，2026-12-26） | 断点布局 + 底部导航 + 触控规范，仅新壳、旧 UI 零改 | CDP 390×844 仿真 + 8 月整局（`_probe_mobile.js`）✅；安卓真机挂账（与「不打包」冲突，用户拍板替代） |
| **M4 内容量产**（**口径定稿，待开工**） | 存量语料按主题族迁 Matter + 语料层人财事具体化 + NPC 记忆接入文本（文本层）+ 难度曲线打磨 | 新增一个主题 ≤1 文件。**四项口径已拍板，见第八节** |

**合并前 DoD**：12 锚点逐条守住 + 四句准则裁决 + 相关 suites + 全量回归绿 + 体感探针跑过 + 双端同步 + 存档兼容不丢 + 可逐批回退。**不开打包**。

---

## 五、工程纪律（别重犯）

- **未打包**——按用户规则，回归全绿后打包等发话；推送默认只走 `refactor/m0`，原版 `feat/dual-platform-installer` 不动。
- 改 L0/L2/L5 后必跑 `node platform/scripts/sync-assets.js`。
- 探针报大 bug 先怀疑探针构造；可信做法＝复制 `_dev/balance.js` 的加载段与 play 函数本体，只改末尾输出。
- 推送前必看 `git status -sb` 的 ahead/behind，别信记忆；代理非必需、以实测为准（先 `curl --noproxy '*' https://github.com` 直连测试）。

---

## 六、开盖检查清单

```bash
cd "D:/AI/WorkSpace/WorkBuddy WorkSpace/shitu-rensheng"
git branch --show-current          # 必须 refactor/m0
git status -sb                     # 必须无 ahead/behind、无未跟踪
git log --oneline -4               # 应见 cfe7513(M3) / 94e4285(结局叙述) / a8a3743(M2收尾) / 8a4df87(回退修复)
bash _dev/fullregress.sh           # 全绿约 81/0（约 20 分钟）；redarchtest/run-tests 偶发超时/并发误报，失败项单跑复核
```

确认无误后：读 `MEMORY-refactor.md` 里程碑表 → **M0–M3 全部落地**（明细见第七节），M2 两条判据、挂账 B 结局叙述、M3 移动端仿真整局均已验收。**下一步：M4 内容量产，按第八节已定稿口径执行**（不开打包；真机验收与 M1-3 撤销仍挂账）。

---

## 七、M2 进度明细（2026-12-19 起）

**已落地（提交 52eaadc / 24d3fe6 / f9426a8 / 本轮事项页+归档待提交）**：
- `L4-view/vm/index.js`：vm 投影层，纯函数 state→JSON，读 L0-L3 真源（cfg.ranks/panel、postpath、perf、salary、polTotal），不依赖 app.js 私有函数。探针 `_probe_vm.js` 全绿。
- `L4-view/shell.js`：五页签壳 + 事件委托（`data-act="name:arg"` 按冒号前缀分发）+ 回退开关（设置菜单 / `?ui=v2`）+ 页面注册表 `ST.view.pages[key]`。探针 `_probe_shell.js` 全绿。
- `L4-view/pages/govern.js`：施政页三栏（左=身份/名额/档案速览，中=6卡办理复用 `ST.view.events.card` + 进月拦截链，右=基本面/自身状态）。`L4-view/shell.css` 复用 app.css 令牌。
- `boot.js`：`ST.view.shell.enabled()` 决定挂载新壳/旧 UI；app.js 设置菜单加「启用新工作台（实验）」切换项。
- **DOM 探针 `_probe_shell_dom.js`（CDP/Edge）**：真实浏览器验证五页签渲染、三栏、8 张事件卡、名额点、页签切换、进月按钮安全提示，全绿。

**关键口径/教训**：
- 名额显示用 EV.SLOTS=4（八选四办理名额），不是 gen.SLOTS=8（本月八张卡）——两处显示须一致，否则玩家困惑。
- EV.card 自带结算/择岗/突发/审查入口，新壳直接复用不重写玩法；`ST.view.openOffer` 仍是旧 UI 弹窗——择岗后新壳不立即自动刷新，玩家点页签/进月会 re-render 读到新 state（已知限制，后续做新壳原生择岗弹窗时解决）。
- DOM 探针必须每次点击前重新查询节点（render 重建整棵 DOM，旧引用失效）；CDP 端口用随机值避免残留进程占用。
- 新壳默认关闭（旧 UI 安全），`?ui=v2` 开发者入口优先于 localStorage。

### 第二页「同僚」（本轮完成，待提交）
- `L4-view/vm/index.js` 加 `VM.vm.people(S)` 投影：僚属/人脉数值（attrs）+ 关系网（PE.describe）+ 僚属派生（PE.peers 去重）+ 家庭（F.summary）+ 落马/被牵连状态。探针 `_probe_vm.js` 的 [D2] 段全绿（实测 9 人关系网）。
- `L4-view/pages/people.js`：同僚页三栏（左=僚属/人脉数值+家庭，中=关系网列表按类型分组、落马/被牵连置灰，右=关系网速览计数+说明）。DOM 探针扩展验证：三栏、8 行关系、家庭/人脉区块可见、无渲染错误，全绿。
- **口径判断（重要，留档）**：真源 6.2 同僚页写"态度与记忆"，但① 项目现行口径明确"不做好感度、不引入第二套关系数值"（people.js 头注 m16562⑥），② REDESIGN 5.3 的"记忆条目/持久实体"层在 M1 未落地（无记忆数组）。按四句准则"游戏连续、不另起炉灶"，同僚页**不虚构态度条与记忆条目**，只展示现有真源数据；关系亲疏由事件/文书体现，待人物生态层落地后再补。

### 第三页「事项」+ 事项归档（本轮完成，待提交）
- `L4-view/vm/index.js` 加 `VM.vm.matters(S)`：活跃事项投影（标题/当前阶段/阶段红绿灯 done-now-todo/进度/关注方强度含 hot/来路/责任/退居背景/起于年月与历时）+ 历史归档投影（读 s.matterLog，倒序）。探针 `_probe_vm_matters.js` 全绿。
- `L4-view/pages/matters.js` 三栏：左=事项总览+来路分布；中=进行中事项看板（阶段灯条+条线标签+关注方强度条）+ 历史归档区；右=条线分布+口径说明。`shell.css` 加 `.sh-mt*` / `.sh-ar*` 样式，复用既有令牌无新增色彩变量。
- **归档补齐（内核最小改动）**：新增 `M.archive()` + `M.LOG_MAX=40`，在 `M.advance` 唯一收束点、**删除实例之前**写一条轻量摘要到 `s.matterLog`。**不改"收束即删"语义**——活跃判定/取片/结算仍只读 matterState，归档纯旁挂；`_probe_mattersettle`「advance 已收束删除事项」断言仍绿。探针 `_probe_matterlog.js` 21 项全绿（收束即归档+实例仍删/内容如实/容量封顶/旁挂性/老档惰性补建/非收束不写档）。实测归档净增 14.4KB（单条约 368 字节，封顶 40 条）。
- **口径判断（留档）**：真源 6.2 要"历史事项归档"但内核原为收束即删、state 不留档。本次按最小侵入补了旁挂归档，而非改内核生命周期——归档丢失只影响历史展示，不影响任何玩法判定。

### 第四页「履历」（本轮完成，待提交）
- `L4-view/vm/index.js` 加 `VM.vm.career(S)`：任职区间（R.career，postHis+现职合并的连续区间，含现职标记与年数）+ 考核评级史（R.annualOf 的 appraisal 节点，band 走 `PERF.bandName` 中文名）+ 人事节点（personnel 节点，含 called/ok）+ 任职文书流（s.docs 任免类）+ 奖惩记录（s.punish 结构化：档位/处分期/降级/审查引发/已解除）。探针 `_probe_vm_career.js` 全绿。
- `L4-view/pages/career.js` 三栏：左=任职区间（现职段朱红边标"现职"）+ 考核评级史（年度+档位徽记）；中=任职文书流+奖惩记录（处分期内朱红标记）；右=人事节点+说明（处分期内警示）。`shell.css` 加 `.sh-cv*` 样式，复用既有令牌。
- **分区口径（重要，防重复）**：处分会同时落 `s.punish` 与 `s.docs`（punish.js 落档时一并 push kind='处分' 的文书）。故**文书流只取任免/免职类**，处分一律走奖惩记录区，同一件事不在两区出现两次；审查类文书不混入任免流。
- **口径判断（留档）**：年度考核只显示 `record.annual` 实际写入的节点——真源明确"不设固定周期、实际发生才记"，故可能隔年才有一档，页面如实说明，不虚构年度记录。
- 修正：文书与处分按**年月排序**而非依赖 push 顺序（与旧 UI 档案浮层同口径）。

### 第五页「资产」（本轮完成，待提交）
- `L4-view/vm/index.js` 加 `VM.vm.assets(S)`：资产净值构成（A.detail：现金/房产/车辆/股票/违规估值/负债/来源线）+ 持仓（A.market，只列 qty>0）+ 贷款结构化 + 月度收支台账（X.summary：收入/月供/支出/分项/一次性）+ 资产往来流水（s.assetLog，倒序 + 中文标签）。探针 `_probe_vm_assets.js` 36 项全绿。
- `L4-view/pages/assets.js` 三栏：左=资产净值总览 + 房产车辆与贷款；中=收支台账（常规分项 + 一次性支出另列）+ 月度结余；右=股票持仓（涨红跌绿）+ 资产往来流水 + 说明。`shell.css` 加 `.sh-as*` 样式。
- **金额口径**：投影层统一输出**元**（引擎原生单位），格式化在页面层做（≥1万显示"X 万"），与旧 UI `fmtMoney` 完全一致——两处显示同口径，玩家不会看到两个版本的数字。
- **口径判断（留档）**：① 月度结余取 `X.summary.net`（**常规月**结余，一次性支出另列），不用 `netThisMonth`——后者把年货/住院/升学算进去，会让结余忽正忽负；两个口径页面都显示并说明差别。② 违法所得与违规实物资产**如实呈现不隐藏**——资产页的作用是让玩家看清身家构成与来路风险（年终财产来源说明要核这笔账），不是替玩家遮掩。

**M2 五页签进度**：施政 ✅ / 同僚 ✅ / 事项 ✅（含归档内核补）/ 履历 ✅ / 资产 ✅ —— **五页全部落地**。

### M2 收尾验收（2026-12-19）
- **整局连续玩通（`_probe_fullgame.js`，39 项全绿）**：纯 DOM 点击驱动（点卡 → 点选项 → 点进月），**不调引擎接口作弊**。12 个月连跑（1年1月→2年1月，跨年正确、每月 4 件办结、cvLog 49 条）+ 4 种子扫描 + 存档回读一致 + 推进后五页签无占位页。M2 判据「桌面端整局在新 UI 玩通」**达成**。
- **回退开关验收（`_probe_fallback.js`，17 项全绿）**：四条路径全绿——① 默认走旧 UI；② `?ui=v2` 强制新壳；③ `?ui=v1` 强制旧 UI（且不改写 localStorage）；④ 设置菜单开关：开→新壳且持久化、关→回旧 UI。
- **修的真 bug（回退开关死锁，提交 8a4df87）**：
  ① 设置菜单用 `shell.enabled()` 判断文案与动作，而 `enabled()` 会被 `?ui=v1` 强制返回 false —— 玩家在新壳里用 `?ui=v1` 打开旧 UI 想切回去时，菜单显示"启用新工作台"并把偏好又设成 v2，**进了新壳就再也切不回来**。改用新增的 `shell.pref()`（只读 localStorage 的持久化偏好，与"本次生效"分离）。
  ② 新壳顶栏**没有设置入口**，玩家进了新壳无从切回。已加 `.sh-set` 按钮复用旧 UI 同一份 `settingsSheet`（app.js 导出 `V.app.settingsSheet`）。

### 挂账 B：结局 AI 叙述（2026-12-19 落地）
- **真源**：DESIGN-AI（核心信条「AI 只能解释，不能改命」；§1.1 可溯源；§3 三段式规格；§4 无 AI 兜底为硬要求；§4.2 AI 润色可选且失败静默回落）。
- **落地**：`L4-view/narrative.js` 新增叙事层（档案读数 → 叙述文本，纯函数、无 DOM、headless 可测）。三段式：定调（结局档位 phrase）→ 履历回响（record.career + cvLog + record.annual）→ 关系落点（record.ledger 最重一笔 + people 状态 + punish）。
- **两版 UI 都接上了**：旧 UI `endingCard()` 加 `.narrative` 三段；新壳施政页 `govern.js` 加 `.sh-narrative`（带段落标签）。原先新壳只有「本局已结束」一句、无评语——这是实际缺口。
- **硬约束落实**：① 输入只有档案投影，不读引擎内部状态（真源 §1.1：让 AI 看到全部状态它就会开始"编"）；② 纯函数不改任何数值；③ 兜底模板独立完整（无 AI 也产出三段）；④ AI 润色走可插拔接口位 `setPolisher()`，抛错/超时/未配置/输出非法**一律静默回落模板版**。项目**不内置任何 AI 服务**（无 fetch/XHR 基础、无 key 存储方案），故只留接口位不写具体实现。
- **修的三个真口径问题**：① 任职年数——`record.career` 的 `endY/endM` 语义是「本段起始月」（只有相邻同岗合并时才更新），拿它减 start 恒得 0；且 `cal.baseOf` 是**公历年基准**、与局内序号年 `s.date.y` 不可直接相减。改用局内年（与旧 UI「在职 N 年」同口径）。② 属性方向——`risk`（风险暴露）越高越坏，"代价"那笔须取**正** delta 且措辞为「多了一截」，其余属性取负 delta、措辞「少了一截」。③ 账本 note 若是内部 id 型字符串则降级为「一件事」，不把内部标记甩给玩家。
- **探针**：`_probe_narrative.js` 42 项全绿（兜底三段完整/每句带 src 出处/只读不改数值/AI 四种失败路径静默回落/边界）；`_probe_narrative_dom.js` 全绿（真实浏览器验旧 UI 与新壳**两版都有**三段叙述、段落标签正确、无 undefined/NaN）。

### M3 移动端（2026-12-26 落地）
- **用户拍板口径**：① 真源 M3 判据「安卓真机整局玩通」与「不打包」冲突 → 以 **CDP 390×844 移动视口仿真 + 整局探针**替代，真机项挂账；② 改造范围 **只改新壳**，旧 UI 已有底部 `.tabbar` 与 899px 断点，零改动。
- **落地（真源 6.4）**：
  - `shell.js`：新壳挂载时给 `body` 加 `sh-shell-on` 标记——弹窗挂在 body 下，移动端详情层样式借此严格限定到新壳、旧 UI 零影响。
  - `shell.css`：≤860px 五页签导航由顶部改**底部固定**（52px 触控高度 + 设置入口 52px）、主内容留底部安全距、触控目标 ≥44px；详情层**底部上滑全屏 + 整宽大按钮**（`body.sh-shell-on` 限定）；档案速览默认收起、点击展开。
  - `pages/govern.js`：名额指示移入中栏顶部（桌面与真源 6.3「施政·本月待办 ●●○」同栏，移动 colC 置顶后即「顶部名额指示」），一份 DOM 两版共用；档案速览改为可折叠条 `.sh-fold`。
- **探针 `_probe_mobile.js`**：CDP 390×844 全绿——底部固定导航贴底（bottom=844/vh=844）、五页签 52px、设置 52px、进月/折叠条 ≥44px、名额 4 点位于顶部、档案默认收起且可展开收起、详情层全屏 844×390、选项整宽 330×62、关闭键 48px、无横向溢出、8 个月整局连续推进（cvLog 32）、推进后五页签无占位页、存档回读一致。
- **修的真问题**：页签高度被后写的通用 44px 规则覆盖成 44px（CSS 顺序调整后回到 52px）。

**下一步**：由用户指定（打包已明确不做）。

---

## 八、M4 口径定稿（2026-12-26 用户拍板）

> 真源：`REDESIGN.md:248`（判据）、`:297-301`（AI 边界）、`:305`（门槛）；`DESIGN-MATTER.md:102-128`（四原则/全量世界化目标态）；`DESIGN-GAMEPLAY.md:65-86,113-133,145,149`；`DESIGN-PERSON.md:92-98,106-114`。
> 基线：已定义 10 条 Matter（`L5-content/matters/*.js`）；`L5-content/lines/` 170 文件、1600+ 模板 id 待迁；`L2-services/people.js` 无记忆/态度字段；M1 四层节奏为描述性分类不改权重。

### A① 人物层＝文本层记忆，零新数值
- **不新增**好感度、态度值、记忆条目数组；**不改** `s.people` 数据形状与 `attrs`，与 `people.js` 头注 m16562⑥「不做好感度、不引入第二套关系数值」及 M2 同僚页口径一致。
- 「NPC 记忆接入事项文本」的落地定义：事项切面/选项文案在生成期读取**既有事实**——`s.people` 具名人物、事项历史（`s.matterLog` / `s.matterState` / `record.career` / `record.ledger`）、`s.punish`、`s.origin` 出身画像矛盾（`DESIGN-PERSON.md:95`），把具体人名与「此前发生过的事」写进文本；态度由措辞/称呼显形，不落数值。
- 验收：`DESIGN-GAMEPLAY.md:129`「至少 1 个 NPC 的记忆在事件文本中被引用」以文本引用达成；探针断言 `s.people` 结构与 `attrs` 零变化。同僚页不虚构态度条。

### B 按主题族逐批迁移，存量适配器长期保留
- 批次粒度＝主题族（既有 10 条 Matter 所属主题族及 `lines/` 条线族），每批「一主题一文件一提交一回归」。
- 新主题 `slices.ref` 复用既有模板、不重写旧文本；旧 link 链与 `lines/` 模板**不删**，存量适配器长期保留保证可逐批回退。
- 新主题须明确三源归属（`mechanism` / `threshold` / `stage`），不留孤立常驻随机池；存量全量三源是终点，不设一次性跳跃。
- 达标线：按主题族覆盖常玩条线；每批过注册期校验闸 + 相关 suites + 体感探针 + 全量回归绿 + 双端 254 文件同步。

### C「新增一个主题 ≤1 文件」口径
- 指 `L5-content/matters/` 新增**恰好 1 个** `M.define(...)` 声明文件；**允许**在 `index.html` 脚本清单登记一行作为挂载。
- 不改内核（L0/L2）、不改注册期校验规则（`L0-config/matter-registry.js`）；新主题必须通过 `validate()`。清单自动生成属后续工程化，不作为 M4 前置。

### D 难度曲线打磨：暂不改权重
- 不改抽卡权重、rng、卡数；M1 四层节奏继续只做描述性分类 + `s.rhythmLog` 可观测。
- 打磨限定为：通过人财事具体化带来的体感差异 + 探针验收（`DESIGN-GAMEPLAY.md:113-133`：基层事多权小→中期组局扛风险→后期克制、钱成关键约束、换格位见不同切片、每月 ≤10 次点击）。
- 若后续要动投放权重，须单独拍板并重跑 `_probe_feel_56.js` 等体感探针与全量回归。

### 推进顺序与红线
1. 先以 A① 口径在一条已迁主题上做「人物+事项历史进文本」样板并探针验收；
2. 再按主题族逐批迁移（B + C），每批独立提交；
3. 最后做 D 体感收口。
- **红线**：M0–M4 不做开放式 AI 对话，只允许预置台词 + 措辞润色（挂账 B 的 `setPolisher()` 接口位与失败静默回落已落地，不内置 AI 服务）；12 锚点不丢；存档兼容；只看 `refactor/m0`；不打包；改 L0/L2/L5 后必跑 `node platform/scripts/sync-assets.js`。

### 样板落地：A① 文本层记忆（2026-12-26，主题 `land-cycle`）
- `L2-services/matter.js` 新增 `M.memoryLine(s, matterId)`（纯读，不消费 rng、不写 state）：按当前事项关注方强度挑既有具名 NPC（`s.people`，alive 且未落马），从 `s.matterLog` 倒序择关注方/领域重叠的既往事项，按归档 `tier` 如实措辞成「×领导××（职务）对「某事项」那回办得稳妥还记得，这回仍盯着一宗地的出让。」；无既往事项只写在场句、无具名人物返回空串，绝不虚构。
- `L2-services/generate.js` 在 `if (it.matter)` 处把补句追加到 `ins.body` 并重算 `bodyFull`；非 Matter 卡零注入。
- 探针 `_dev/_probe_m4_memory.js`（17 项全绿）：纯读性（people/attrs/matterState/matterLog 前后 JSON 相等）、确定性、具名人物与旧事/档位引用、无占位符、无历史/无人物/老档边界、真实 `G.monthly` 命中 Matter 卡正文且非 Matter 卡零注入。Matter 全线探针（matter / mattersettle / multimatter / theme_matter / matterlog / generation）与 lint/check/run-tests 全绿；全量回归 **81 项通过 0 失败**；双端 254 文件同步 identical。

### B+C 第一批：主题族 ④「一轮督查检查」（2026-12-26）
- **新增 1 文件** `L5-content/matters/inspect.js` + `index.html` 登记 1 行（C 口径），**零内核改动**：`M.define('inspect-cycle')` 用 L0 注册表，七阶段忠于 `theme-daily-inspect` 的 `theme.stages`，17 个切面全部 `ref: 'xsys.G1.a'` 复用既有 12 具名格位 + 5 通用兜底变体，内容零重写、旧模板保留；覆盖 C/D/E/M/P 五角色，自主推进（STAGE_GAP=2）+ 关注方后果 + 收束即删并归档旁挂。
- **生成规则挂既有信号**：在主题文件内 `ST.svc.matter.generation.rules.push({ source:'mechanism', id:'inspect-by-examine', kind:'examine', cooldown:24, minGap:3 })`，追加在末尾、先到先得，不改既有 9 条规则顺序与抽卡权重/rng/卡数。`index.html` 把该主题登记在 `L2-services/matter.js` 之后（L0 注册表与 L5 ref 模板已就位，且 `ST.svc.matter.generation` 已存在）。
- **踩坑留档**：初版用 threshold 新线（risk≥22）触发，虽自身探针绿，但 `_probe_generation.js` 在 seed 42 第 93 月出现 7 张卡（既有来源配额兜底宁缺勿滥的边界，对照移除新规则后 3 seed 全绿）——判定为真扰动，改为挂既有 `examine` 机制信号后守门恢复。以后新增主题**优先挂既有信号接力，不新增阈值触发点**。
- 探针 `_dev/_probe_m4_inspect.js`（26 项全绿）：注册校验、切片与变体对齐、规则顺序与自主生命、A① 文本记忆零新数值（含关闭记忆对照实验）、真实生成与卡数不增。Matter 全线探针与 lint/check/run-tests 全绿；全量回归 80/1，失败项 `redarchtest` 单跑 9m31s EXIT=0（并发超时误报）；双端 255 文件同步 identical。

### B+C 第二批：主题族 ⑤「一件群众投诉」（2026-12-26）
- **新增 1 文件** `L5-content/matters/complaint.js` + `index.html` 登记 1 行（C 口径），零内核改动：`M.define('complaint-cycle')`，七阶段忠于 `theme-daily-complaint`，17 切面全 `ref: 'xsys.R1.a'` 复用既有 12 具名 + 5 通用兜底变体，内容零重写、旧模板保留；`initiator: 'mass'`，关注方以 `mass` 0.5 为首、含 `disc` 线索边界；与 `pet-cycle`「重复访」分界明确（初次受理答复 vs 积案定调）。
- 生成规则按第一批教训直接挂既有 `examine` 信号、追加末尾先到先得：`complaint-by-examine`（cooldown 24 / minGap 3），不改权重/rng/卡数。
- 探针 `_dev/_probe_m4_complaint.js`（26 项全绿）：注册校验、切片与变体对齐、规则顺序与自主生命、A① 文本记忆零新数值（含关闭记忆对照实验）、真实生成与卡数不增；`_probe_generation.js` 360 月卡数守门绿。Matter 全线探针与 lint/check/run-tests 全绿；全量回归 **81 项通过 0 失败**；双端 256 文件同步 identical。
- 探针口径修正：第一批 `_probe_m4_inspect.js` 与第二批 `_probe_m4_complaint.js` 的数量断言由硬编码总数改为「既有规则前缀顺序 + 本主题相对位置」，避免后续新增主题导致旧探针假失败。

### B+C 条线族第一批：「财政」+「财」具体化（2026-12-26）
- **新增 1 文件** `L5-content/matters/fin.js` + `index.html` 登记 1 行（C 口径），零内核改动：`fin-cycle`「一笔财政资金的编报、评审、拨付与决算」，七阶段（编报需求→对账评审→定盘子→拨付执行→追加调度→决算报告→绩效问效），18 切面覆盖 C/D/E/M/P 五角色，旧模板全保留。
- **「财」具体化落地（DESIGN-GAMEPLAY 4.2 / 第八节）**：fin 条线 168 张模板中 47 张带 `{amount}`（`kind:'money'`）槽，本声明 18 个切面 `ref` **全部指向这些既有含金额模板**，由 `I.money` 按职级/经济档/辖区财力现算具体金额进正文——钱成为每个切面的硬约束（经费报高、配套谁出、债务率压线、化债分配、贴息围猎、截留问责、决算差），零新增金额逻辑、零数值影响。A① 文本记忆自动生效。
- **生成接入**：按「优先挂既有信号接力」直接挂 `examine`（`fin-by-examine`，cooldown 36 / minGap 4，追加末尾），不改权重/rng/卡数。**踩坑**：初版挂 `project` 信号（24/3 与 36/4 两档）均令 `_probe_generation.js` 在 seed 42 第 80 月掉到 7 张卡（既有来源配额兜底边界，对照移除后 3 seed 全绿），改挂 `examine` 守门恢复——后续条线族优先挂 `examine`，避开 `project`。
- 探针 `_dev/_probe_m4_fin.js`（26 项全绿）：含「所有切面 ref 模板含 `{amount}`(kind:money) 槽」与「真实月度切面正文含具体金额数字」两条硬判据，以及零新数值对照实验、卡数不增。Matter 全线探针与 lint/check/run-tests 全绿；全量回归 **81 项通过 0 失败**；双端 257 文件同步 identical。

### B+C 条线族第二批~第五批：住建 / 国土（自然资源）/ 交通 / 农业农村（2027-01-02）
- 四个主题各 1 文件 + `index.html` 各登记 1 行、各 1 独立提交、**零 L0–L4 内核改动**：
  - `29427de` `housing-cycle`（住建，`L5-content/matters/housing.js`）：18 切面全 ref `housing` 具名模板，覆盖 C/D/E/M/P；与 `land-cycle`（xsys 出让）/`fin-cycle` 错位，走摸底→定盘→开工→监管资金→交付→物业维保→问责。
  - `b710f47` `natres-cycle`（国土/自然资源，`natres.js`）：20 切面全 ref `natres` 具名模板，覆盖 C/D/E/M/P；走占补图斑→调规→征地→供地→出让金履约→卫片执法→登记确权，与 `land-cycle` 明确分界。
  - `166160c` `transport-cycle`（交通，`transport.js`）：20 切面全 ref `transport` 具名模板，覆盖 C/D/E/M/P；配套资金/危桥/里程补贴/票价听证多个 money 槽。
  - `d771fc7` `agri-cycle`（农业农村，`agri.js`）：19 切面全 ref `agri` 具名模板；**P 角色只声明 C/D/E/M 四格位**（agri 具名无 P 模板、P3.a 为 `{subject}` 泛化且无 variants，不拿科员视角硬塞主官；P 岗 sliceFor 为 null 不投片，事项由 tick 自主推进）。
- **条线硬闸在 Matter 通道的纯声明落地（本批关键机制发现）**：`M.nextFor` 取片不经 `t.line===lineOf(s)`，且 `GEN.generate` 的 mechanism 分支不读规则 `when`。为守 12 锚点条线硬闸且不违反 C「不改内核」，采用组合纯声明方案：
  1. 切面键只写 `阶段|角色@gov`、**不写裸 `阶段|角色` 兜底键** → `disc/party/legal/npc` 非政府池口经 `sliceFor` 全部返回 null、零出片；
  2. 起项规则借 `threshold` 通道（只有 threshold 分支调用 `r.when(s)`），`when` 内纯读判定 `sysClsOf(s)==='gov' && lineOf(s)===本条线` 且既有信号 `examine>=4 或 project>=3`（不清零信号、不新增信号、不改权重/rng/卡数），`cooldown:36` 与活跃不重起由 `canStart` 执行。规则 id：`<line>-by-line` 依次追加在规则表末尾。
- **跨部门调动线守卫（2027-01-02 用户授权动 L2，已彻底根治）**：
  - `L2-services/matter.js` 新增内部纯读 `lineKeep(s, def)`：`!def.line` 直接返回 `true`（未声明 `line` 的既有 Matter 保持旧 `onTransfer`/`nextFor` 行为 100% 不变）；声明了 `def.line` 的事项要求 `lineOf(s)===def.line`，且若声明 `def.sysCls` 则 `sysClsOf(s)` 也须相等。
  - 双保险落点：① `M.onTransfer` 中 `keep = domain.length && lineKeep(s, def)`——调离本条线（含调到非 gov 池口）置 `background=true` 退居背景，**仍由月度 tick 自主推进、已办 tier/watchers 事实不改写**，调回本条线 `onTransfer` 自动恢复 `background=false`；② `M.nextFor` 在 `inst.background` 判断后再加 `lineKeep` 检查，兜住「直改 post / 读档未触发 `onTransfer`」路径。
  - 4 个声明文件补 `line: '<line>', sysCls: 'gov'` 绑定字段；新增专项探针 `_dev/_probe_m4_line_guard.js`（55 项全绿：本线出片→绕过 onTransfer 直改 post 也 0 泄露→onTransfer 置背景且事实保留→调回恢复出片→纪委 0 出片→旧 Matter 零回归→真实 G.monthly 跨 12 月零旧线卡）。
  - 存量探针 `_dev/_probe_multimatter.js` C 段口径对齐：「单链可体验」对声明了 `def.line` 的主题改到其归属条线政府岗位测（附 `lineOf`/`sysClsOf` 自检防空转），未声明 `line` 的旧主题仍用原默认开局岗位；非本条线不出片由上述守卫探针专门断言。
  - 验证：18 项守门（Matter 全线、4 新主题探针、line 守卫探针、generation、lint/check/run-tests）全 PASS；双端 261 文件同步 identical；全量回归 80/1，失败项 `redarchtest.js` 为脚本内建 `TIMEOUT > 420s` 并发超时，单跑 7m26s **EXIT=0 全部通过**（与既有并发误报一致）。未打包。
- **味道选型纪律**：具名模板优先，不用 `{subject}` 泛化标题；实测剔除 `housing.E5.a`（`{amount}` 渲染出「6万元的深基坑」量级失真）与 `agri.E2.b`（渲染「播种面积5亩」尺度偏小）；切面探针统一断言无 `{...}` 残留、无「元亩/元户」金额串单位事故、正文含真实金额数字、非 gov 池口零泄露、真实 `G.monthly` 命中且非突发卡数恒为 `G.SLOTS=8`。
- 验证：4 个新探针（`_dev/_probe_m4_housing.js` / `_natres.js` / `_transport.js` / `_agri.js`）全绿，Matter 全线探针与 lint/check/run-tests 共 17 项守门全 PASS，`_probe_generation.js` 360 月卡数 8/9 守门 PASS；整批一次全量回归 **81 项通过 0 失败**（14m51s）；双端 261 文件同步 identical。**未打包**。


### B+C 条线族第七批~第十一批：民政 / 人社 / 教育 / 卫健 / 医保（民生线五主题，2027-01-02）
- 五个主题各 1 文件 + `index.html` 各登记 1 行、各 1 独立提交；复用上一批已落地的 L2 `line` 守卫（声明 `line`/`sysCls` 即自动获得调离退背景、调回恢复与 `nextFor` 双保险），本批 **零 L2 改动**：
  - `a49fbb2` `mca-cycle`（民政，`mca.js`）：21 切面全 ref `mca` 具名，C/D/E/M 四角色（具名无 P）；低保/救助/养老机构/款物捐赠/婚登殡葬/社会组织全链，6 个 money 槽。同 commit 把 `_probe_multimatter.js` 的条线部门映射升级为通用 `deptForLine`（查 LINE_DEPT + `DP._byId[line].depts` 并用 `DP.byDept` 核验）。
  - `c559994` `hrss-cycle`（人社，`hrss.js`）：17 切面，C/D/E/M 四角色；扩面/就业培训/欠薪清欠/工伤仲裁/基金对账/稽核查处/问效，欠薪与社保基金 money 槽。
  - `80d1400` `edu-cycle`（教育，`edu.js`）：20 切面，C/D/E/M/P 五角色全覆盖（学位/经费/师资/招生/均衡/安全/督导）；避开无顶层 `title` 的母模板（`edu.C4.a/C5.a/C5.c` 等）；3 个经费 money 槽。
  - `e68b9d6` `health-cycle`（卫健，`health.js`）：19 切面，五角色全覆盖；基层医疗/公卫服务/医政药械/机构监管/纠纷行风/体系问效，与医保线分界清晰。
  - `c006d3e` `medins-cycle`（医保，`medins.js`）：21 切面，五角色全覆盖；基金准入/预算集采/结算拨付/待遇报销/稽核/骗保查处/问效，6 处 money 槽硬约束。
- 探针升级与踩坑：本批 5 个新探针 E 段升级为**全部切面逐一 `I.build` 实例化检查**（title/body 非空、零 `{...}` 残留、零「元亩/元户」单位串味、金额命中计数），全部一次通过（各线 moneyHit 3~6）。两处测试口径踩坑已修正：① 对照外部门不能写死「教育局」（教育主题自身即教育局），新探针统一用财政局/自然资源局；② `_probe_m4_line_guard.js` 的通用调离目标也统一改为 `财政局`（line=fin，对所有已迁条线都是外线），并把 9 条已迁 `line` 主题全部纳入守卫闭环回归（测试提交 `38cc52b`）。
- 验证：23 项守门（Matter 全线 + 9 条带 line 主题探针 + 九线守卫探针 + generation + lint/check/run-tests）全部 PASS；双端 266 文件同步 identical；全量回归 **81 项通过 0 失败**（EXIT=0）。未打包。

### B+C 条线族第十二批~第二十批：剩余政府序列九线（2027-01-02）
- 用户指令「继续，把剩下 8 个政府序列条线也迁完」；经 `I.lineOf`/`I.sysClsOf` 实测，清单候选的 9 个部门（生态环境局/应急管理局/工信局/商务局/市场监管局/文旅局/税务局/审计局/司法局）`sysCls` 全部为 `gov` 池口，故一次 9 条全迁、各 1 独立提交（若需单独撤某条 revert 对应 commit 即可）。全部零 L2 改动，复用通用 `line` 守卫：
  - `642fa37` `mee-cycle`（生态环境，22 切面，C/D/E/M/P；许可/监测/污染/赔偿/督察/减排/销号）
  - `e43c20a` `mem-cycle`（应急，19 切面，C/D/E/M/P；隐患/物资/会商橙色预警停课停运拍板/抢险/安置/救助/问责）
  - `6ac9579` `miit-cycle`（工信，17 切面，五角色；技改奖补/专精特新/工业趴账资金/无线电航线审批/军地民航频段/清欠/纸面技改骗补）
  - `5e77944` `commerce-cycle`（商务，19 切面，五角色；促消费/外资用地承诺/消费券核销/流通储备肉/预付卡跑路，8 处含金额）
  - `a20792f` `samr-cycle`（市监，19 切面，C/D/E/M 无具名 P；食品/电梯特种/涉企收费与首违不罚裁量/信用修复/预付卡维权）
  - `a63b1e6` `culture-cycle`（文旅，21 切面，五角色；非遗/古镇民宿文保红线/文保修缮/传承人补助死人代签/网吧黄牛/索道）
  - `e028478` `tax-cycle`（税务，19 切面，C/D/E/M 无具名 P；税源/减税降费/欠税查封/发票风险/留抵退税/虚开移送）
  - `6c71d8b` `audit-cycle`（审计，20 切面，五角色；计划进点/资金沉淀/一词改一生定性/打招呼改数/移送退回/人大报告写不写）
  - `324eaa1` `justice-cycle`（司法行政，19 切面，C/D/E/M 无具名 P；行政复议/矫正交付与脱管/法援补贴/公证收费/调解/罚款冲收入监督）
- 新增切面纯度硬判据：除「零 `{subject}`、零跨线、全 ref 存在」外，探针统一加**跨线通用骨架黑名单**（标题不得含报销单/会签单/配合函/三个单位都伸手/上会材料/系统瘫了/联名信/投诉超期），杜绝 gen-* 通用件换皮充当业务主题；全切面逐一 `I.build` 检查全部通过。
- 测试同步：`_probe_m4_line_guard.js` 扩至全部 **18 条带 `line` 主题**闭环；`_probe_multimatter.js` `LINE_DEPT` 补全政府序列九线。
- 测试提交 `d79af49`（line 守卫探针扩至 18 线 + LINE_DEPT 补全）。验证：32 项守门全部 PASS；双端 275 文件同步 identical；全量回归 **81 项通过 0 失败**（EXIT=0）。未打包。至此 Matter 共 31 个主题，其中 18 个带 `line` 守卫的政府业务条线已覆盖主要政府序列条线。

### B+C 序列条线：党委（组织）/ 法检（法院）/ 纪委（合署监督）/ 人大（民大）四线（2027-01-02）
- 用户要求「先迁党委/法检/纪委/人大这 4 条线」，按 4 个 `sysCls` 序列各迁 1 条代表业务线（4 个独立提交、各 1 声明文件 + `index.html` 1 行，**零 L2 改动**，复用 `line` + `sysCls` 守卫）：
  - `f508a37` `org-cycle`（党委序列代表·组织干部：`line:'org'`、`sysCls:'party'`，20 切面五角色，切面后缀 `@party`）：动议酝酿→推荐考察→档案审查→职数人才→部务讨论→公示任命→监督倒查。同党委池口的宣传部（line=prop）起项被拦（兄弟部门对照断言）。
  - `b1b3bf2` `court-cycle`（法检序列代表·法院审判执行：`line:'court'`、`sysCls:'legal'`，18 切面五角色，`@legal`）：立案→送达→庭审→合议→执行查控→案款发放（暂存款/挪用 money 槽）→评查信访；与 `criminal-cycle`（刑案侦查批捕公诉链）错位；同池口兄弟部门检察院（line=proc）不起项。检察 `proc` 如需单开可后续补。
  - `8c5fd3f` `superv-cycle`（纪委序列代表·纪检合署监督：`line:'superv'`、`sysCls:'disc'`，21 切面五角色，`@disc`）：线索受理（小官巨贪上会 money）→初核→谈话→审查调查（留置安全经费 money）→审理定性→处分执行→促改评查。**关键取证**：本作纪委与监察院合署，模板不在 `disc` 线下（`t.line==='disc'` 为 0 张），真源在 `superv` 线；「纪律检查委员会」的 `lineOf` 返回 `superv`、`sysClsOf` 返回 `disc`（`byDept` 简称「纪委」落 `dept` 失真，须用全称）。
  - `1800283` `npc-cycle`（人大序列代表·民大议案监督：`line:'npc'`、`sysCls:'npc'`，19 切面五角色，`@npc`）：建议征集→分类交办→视察调研→预算审查→审议询问→督办答复→评议问效。**世界观设定名**：本作人大真名为**民众代表大会（民大）**（`DP._byId['npc']`），「人大常委会」的 `lineOf` 落 `dept`；「民众代表大会/民大」的 `lineOf='npc'`、`sysCls='npc'`。
- 其他映射真源留档：党委各工作部门 `sysCls` 真源：`组织部`(org/party)、`宣传部`(prop/party)、`统战部`(united/party)、`网信办`(cyber/party)、`政法委员会`全称(polaff/party，简称「政法委」落 dept/gov)；`人民检察院/检察院` line=proc、sysCls=legal；法院法院 line=court、sysCls=legal。
- 探针升级支持非 gov 池口：`sysCls` 参数化切面后缀与 actor，异池口泄露检查扩至其余全部 4 个池口（gov/party/legal/disc/npc 中除自身外全测 null）；D 段加「同池口外条线兄弟部门不起项 + 自检不空转」断言。守卫探针 `_probe_m4_line_guard.js` 扩至全部 **22 条守卫主题**（异池口对照按主题自适应选财政局或纪委）。
- 测试提交 `cca181a`（守卫与 multimatter 探针支持非 gov 池口）。验证：36 项守门全部 PASS；双端 279 文件同步 identical；全量回归 **81 项通过 0 失败**（EXIT=0）。未打包。至此 Matter 共 **35 个主题**，其中 **22 个**带 `line`+`sysCls` 守卫（18 个 gov 业务条线 + 4 个非 gov 池口代表线）。

### B+C 序列条线补充：检察院 proc / 宣传 prop / 政法委 polaff（2027-01-02）
- 用户点名补开三条线，各 1 声明文件 + `index.html` 1 行 + 1 独立提交，零 L2 改动，均五角色 C/D/E/M/P、`line`+`sysCls` 双守卫：
  - `e9b2129` `proc-cycle`（检察审查监督，`proc.js`）：`line:'proc'`、`sysCls:'legal'`（后缀 `@legal`），17 切面；受案审查→侦查监督（讯问录像缺失/涉案财物清点 money/两法衔接空转）→羁押审查→认罪具结（辩护人不在场/家属不认）→审查裁量（拟不起诉说情）→出庭监督（量刑建议分歧）→评查申诉（无罪倒查 P 视角）；与 `criminal-cycle` 刑案流程链错位，突出监督与说理。兄弟部门对照法院（同 legal 异 line）不起项。
  - `8bdf1e4` `prop-cycle`（宣传思想与舆情，`prop.js`）：`line:'prop'`、`sysCls:'party'`（后缀 `@party`），19 切面；舆情监测→口径会商→新闻发布→主题宣传（融媒体升级 money）→阵地检查（设备更新 money/讲座场地审批）→文明创建→考核整改。兄弟部门对照组织部不起项。
  - `0734c82` `polaff-cycle`（政法统筹与监督，`polaff.js`）：`line:'polaff'`、`sysCls:'party'`（后缀 `@party`），21 切面；风险研判→矛盾纠纷（欠薪群体清场与接访之争）→案件协调（顶包案三单位扯皮）→执法监督（案卷抽样护短/干预司法记而不报）→涉诉信访（司法救助资金 money/老人每月来）→队伍建设（违纪酒驾内部消化/人事议题突击上会）→平安考核（反诈经费争主抓 money）。部门名用全称「政法委员会」（`line=polaff`、`sysCls=party`）。
- 测试同步：line 守卫探针扩至全部 **25 条带 `line` 守卫主题**（含 18 gov 线 + 组织/法院/纪委合署/民大/检察/宣传/政法委共 7 条非 gov 线）。
- 测试提交 `2642357`。验证：39 项守门全部 PASS；双端 282 文件同步 identical；全量回归 80/1，失败项 `redarchtest.js` 为脚本内建 `TIMEOUT > 420s` 并发超时，单跑 **2m02s EXIT=0 全部通过**（并发误报，非代码回归）。未打包。至此 Matter 共 **38 个主题**，其中 **25 个**带 `line`+`sysCls` 守卫（18 个 gov 业务条线 + 7 个非 gov 池口条线：组织、宣传、政法委、法院、检察、纪委合署、民大）。
