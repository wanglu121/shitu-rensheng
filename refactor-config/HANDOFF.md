# 交接单 · 下次开盖即用

> 最后更新：2026-12-19（M1 主体+体感验证全部完成并推送；下一步 M2）
> 分支：`refactor/m0`，与 `origin/refactor/m0` 无 ahead/behind，工作区干净，全部已推送（末提交 `69d2562`）。
> 注意：原版 `feat/dual-platform-installer` 已于 12-15 独立推进到 v0.80，与重构分支互不同步。
> **开盖第一步**：`git branch --show-current` 确认是 `refactor/m0`，然后读本文件 + `MEMORY-refactor.md`。

---

## 一、到哪一步了

**M0 三批全部完成并推送；M1 内核替换六项主体 + 真实体感验证全部完成并推送（档案影子层 / 结局读档案 / 年度节点 / theme-chain 三示范迁移 / 节奏分层投放 + 中央政法委设定）。M1-3 建议正式撤销（见第二节），非暂停。**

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

## 二、下一步（M1 完成 · 待进入 M2）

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
| 3 | 结局盖棺定论走 AI 运行层（B·小说性质叙述） | **M1，待确认** | 口径 A（`repBase + lifetime`）已落地解决量纲坑；但挂账 B「读档案→AI叙述→只进 UI、判档仍走引擎、降级回 ending.js」**是否仍要做需用户确认**。守补丁 C：不把失败包装成安慰 |

**口径冲突提醒**：用户对话中的「M3」= 建制梳理层；`MEMORY-refactor.md` 里程碑表的 M3 = 移动端。用户后续说「M3」时先确认指哪个。

---

## 四、宏观路线（M1 → M4）

| 里程碑 | 内容 | 交付判据 |
|---|---|---|
| **M1 内核替换**（完成，2026-12-19） | 六项主体 + 体感验证全部完成并推送；M1-3 建议撤销；AI 叙述（挂账 B）待确认 | 同事项×5格位×全阶段探针通过 ✅；年度节点可感知 ✅；结局由档案驱动可验证 ✅；四层节奏可观测 ✅；真实体感探针 PASS ✅ |
| **M2** 工作台 UI（桌面）**← 进行中（第一页施政完成）** | vm 投影 + 组件层 + 五页签新壳；旧 UI 保留回退开关 | 桌面端整局在新 UI 玩通。已拍板口径：① 只基于重构分支自己的旧 UI，不管原版 v0.80；② 五页签按真源顺序逐页做（施政→同僚→事项→履历→资产），一页一提交一回归；③ 回退开关=设置菜单「启用新工作台（实验）」+ `?ui=v2` 开发者入口，默认旧 UI；④ 施政页判据=投影+渲染+完整交互 |
| **M3** 移动端 | 断点布局 + 底部导航 + 触控规范 | 安卓真机整局玩通 |
| **M4** 内容量产 | 存量语料分批迁 Matter + 语料层人财事具体化 + NPC 记忆接入文本 | 新增一个主题 ≤1 文件 |

**合并前 DoD**：12 锚点逐条守住 + 四句准则裁决 + 相关 suites + 全量回归绿 + 体感探针跑过 + 双端同步 + 存档兼容不丢 + 可逐批回退。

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
git log --oneline -4               # 应见 69d2562(体感) / bd86e64(#6) / 59d687a(#5) / 524f178
bash _dev/fullregress.sh           # 全绿约 80/0（约 20 分钟）；redarchtest/run-tests 偶发超时/并发误报，失败项单跑复核
```

确认无误后：读 `MEMORY-refactor.md` 里程碑表 → **M2 进行中**：已完成前四页「施政」「同僚」「事项」（含归档内核补）「履历」，见下节；下一屏第五页「资产」。另：挂账 B「结局 AI 叙述」待确认（建议排在 M2 之后）；M1-3 建议正式撤销（见第二节第 3 行）。按「先拍板口径再动手」推进。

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

**下一步**：第五页「资产」（房产/车辆 · 收支台账 · 月度结余），按真源 6.2 顺序，一页一提交一回归。
