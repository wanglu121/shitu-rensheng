# 事件系统重构方案：模板调度 × 语料渲染

> 2026-12-11 与用户确认的三步重构方案。目标：重复感改调度策略、不真实感改语料填充，互不牵连。

## 一、拆线：选题与状态 vs 渲染与措辞

不是「模板 vs 文字」，而是：

- **模板调度系统（拥有）**：每月选哪些模板、名额与来源配额、冷却与去重、兜底供给；
  以及**条件状态**——每件事的核查条件（evidence/scope/resource/method/defect 五轴）。
  条件看着像语料，实际是玩法状态：决定待核事项（pending）、结算（factResult）、
  去重指纹（F.key）和存档校验（save.js facts()）。改文案不能动它。
- **语料渲染系统（只读）**：给定（岗位、层级、地方、模板、条件、设定档），
  产出正文与选项文本。只消费条件，不产生、不修改条件。

两系统合同：调度交出 `(tplId, uid, caseFacts, follow 链接)`；
语料保证 ①同一 uid 稳定重建（现测「同uid稳定重建」）②不推进存档随机流（现测「不推进存档随机流」）
③旧档兼容（followQueue/followBacklog 里持久化的 scene.body 原样保留，仅新月份走新渲染）。

## 二、现状盘点（渲染职责的触点）

| 触点 | 位置 | 现状 |
| --- | --- | --- |
| 条件→题面组装 | `L5-content/scenario-fill.js` F.fill（195 行） | 按 band 场景 + 事实句变体 + 四轴句式拼正文，含依据/边界/职责行 |
| 职责包装行 | `L5-content/foundation-events.js` job 表 + choice() | D.head/E.head 职责行、协调岗选项加「请负责部门：」前缀 |
| 槽位渲染 | `L2-services/instantiate.js`（约 763 行 renderSlots 一带） | {place}/{refplace} 等槽位渲染成玩家辖区地名 |
| 结算文案 | `scenario-fill.js` F.outcome / F.pendingText | 待核项的日常说法 |
| 开场句 | `foundation-events.js` starts 表 | 按来源（own/people/bureau/cross/key）选开场 |

这些已经是语料层的雏形，只是散落在模板注册和生成器里。**第一步是收拢，不是重写。**

## 三、三步计划

### 第一步：收拢语料层（行为完全不变）
新建语料模块（暂名 `L5-content/corpus.js`），把上表触点迁入并统一为一个渲染入口：
`corpus.render(seat, tpl, caseFacts, canon?) → {body, opts, outcome}`。
迁移顺序：先 scenario-fill 的组装与结算文案（最自成一体），再 foundation-events 的
职责行与选项包装，最后 instantiate 的槽位渲染入口对接。每迁一块跑全量回归。
验收：回归 50/50 + `_probe_eventsupply`（<8 件月 0/480）+ `_probe_famdups`（同族并排 ≤3.1%）不变。

### 第二步：抽取调度策略
把 generate.js（2356 行）中的供给策略抽成独立模块：
SLOTS=8 硬目标、来源配额 4:1:1:2、wasLast 隔月硬底线、fp 冷却 3 个月、
sceneInCool 2 个月、同族月内去重、最后防线（池内同族三档递降→现生成同族两档）。
策略模块只做「选谁」，不碰文本；配独立探针（种子公式 sd*7919+13）。
验收：同族并排率、同模板并排率、开局首月满 8 件等指标不劣化。

### 第三步：设定档（canon）
存档内新增实体登记：稳定的项目名、单位名、人名池（按条线与层级组织）。
语料渲染从设定档取名，跨月引用同一实体。存档结构变更做旧档兼容
（缺省字段回落现编逻辑，参照 defect 轴缺省放行的先例）。

## 四、硬约束（全程有效）

1. 条件状态与指纹归调度系统；语料系统禁止写 caseFacts、caseFactShown、rng。
2. 语料按**条线**组织档案（profile + 槽位），禁止退化成每模板自由文本。
3. 旧档兼容：持久化过的 scene.body 不重渲染；新字段缺省合法。
4. 测试口径：不能只跑仓库自带脚本，须自写独立探针从玩家视角验证并查历史修复复发。
5. 每步交付可玩版本：gradle clean assembleRelease（先复制签名密钥），百度网盘交付。

## 五、维护路径（重构后的日常）

- 重复感 → 改调度策略（配额/冷却/去重参数与算法）。
- 不真实感 → 改语料填充（条线档案、句式、设定档）。
- 两者都有的问题 → 先判归属：动条件的是调度，动说法的是语料。

## 六、进度（2026-12-12 按 HEAD `2b8afcb` 核实）

| 步骤 | 状态 | 落点 |
|---|---|---|
| 第一步 收拢语料层 | 基本完成 | `L5-content/corpus.js` 统一入口 `corpus.render(tpl, s, facts, canon, result)` → `{body, opts, actions, head}`（传入 `result` 时附 `outcome`）；`L2-services/instantiate.js` 仍保留槽位渲染（`corpus.renderSlots`）与 `slotVals`（指纹查重用） |
| 第二步 抽取调度策略 | 已完成 | `L2-services/supply.js`（文件头："事件供给策略（第二步：自 generate.js 抽出）"），只做"选谁"：`S.refill`、`S.pickFromPool`、`S.fillShortfall`、`S.eligible` / `S.eligibleWhy`；`generate.js` 保留编排（`G.monthly`、`G.ensureYear`、`G.settleSkips`、`G.instances`、派生/必办、链节点、突发队列），加载时校验 `ST.svc.supply` 存在 |
| 第三步 设定档 canon | 部分完成 | `L5-content/canon.js` 以 `ensure(s)` 运行时补齐 `s.canon = { v: 1, lines: {} }`（每局登记 6 家下属单位、6 家企业）；`L1-model/state.js` 的 `create()` 未内置 `canon` 字段，旧档靠运行时回落 |

现行供给常量（以代码为准）：`S.SLOTS = 8`、`S.MAX_PER_TPL = 2`、`S.FP_COOL = 3`、`S.THETA = 12`、`S.TARGET = 96`；`P.COOL = 2`、`P.SCENE_COOL = 2`、`P.SRC_QUOTA = { own: 4, cross: 1, bureau: 1, people: 2 }`、`P.FF_FAMILY_COOL = 2`（本线可推 factFill 族数 < `P.FF_FAMILY_COOL_MIN = 16` 时退化为 1）；`G.DERIVE_AT = 10`、`G.DERIVE_PER_MONTH = 1`、`G.DERIVE_ODDS` 12 档 0.06→0.24、`G.PRUNE_AFTER = 24`、`G.ESC_SUPPRESS = 2`、`G.INCIDENT_MAX = 3`、`G.INCIDENT_GAP = 2`。

资格管道 `S.eligible` 的规则只在 `RULES` 声明一次（`inMonth` / `cooling` / `shownCase` / `esc` / `pushable` / `projState` / `wasLast` / `tplCool` / `sceneCool` / `fpCool`），档位 0 严格 / 1 放宽 / 2 兜底；`S.eligibleWhy` 返回拦下该卡的规则 id。代码注释把这套管道称为"第三步重构"，与本文三步的编号不是同一套编号。

语料包已骨架化：`L5-content/harvest/`（18 个文件）不再保存整段正文，改为 `facts` 骨架（`issue` / `basis` / `rule` / `origin` / `stake`）+ `slots`，正文由语料层按文种与档位渲染；`L5-content/corpus-style.js` 文件头自述由 `_dev/_style_migrate.cjs`、`_dev/_style_wire.cjs` 生成，这两个脚本当前不在仓库中。
