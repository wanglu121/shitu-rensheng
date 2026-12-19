# android-only-core 分支测试报告（2026-12-19，v2 修订）

分工口径：灵光只写测试、只读代码、只报告；核心代码归 muse。本报告为测试侧交付，未改动任何核心代码。

> v2 修订（2026-12-19 晚）：应用户要求抛开此前结论、把分支代码重新通读一遍后修订。v1 中两条「给 muse 的修复建议」均系测试侧误判，已撤销并改正测试。

## 一、测试结果总览

| 套件 | 文件 | 结果 |
|---|---|---|
| 自带核心测试（muse 侧） | `platform/tests/matter-core.test.js` | 全过（exit 0；含 480 月任期模拟，单次约 5-6 分钟纯算力，属正常耗时） |
| 灵光冒烟 | `_dev/_test_ling_smoke.cjs` | 11/11 |
| 灵光账本 | `_dev/_test_ling_ledger.cjs` | 15/15 |
| 灵光晋升链路 | `_dev/_test_ling_promo.cjs` | **14/14**（v2：改用真实资格接口后风险闸三条断言实跑生效，新增 2 条） |

三份灵光测试文件均在工作树内，未提交未推送（推送需用户发话）。

## 二、v1 误判更正（重要）

1. **「晋升门槛清单无公开接口」——误判，撤销。**
   公开接口一直存在：`PR.qualification(s)`（promote.js:269），返回 `{ok, items:[{key,label,cur,need,ok,reason}], reason}`，items 含 `lvYears/postYears/punish/retire/pol/risk` 等键，风险闸项 `key:'risk'` 与配置 `riskGate` 联动。v1 只探了 `gateItems`/`requirements` 两个名字，没探中就下了「无接口」结论。测试已改为调用真实接口，风险闸 lv6/80 亮红、lv6/60 放行、lv5 不受限三条断言全部实跑通过。
2. **「12 个月来源仅两种、缺设计依据」——误判，撤销。**
   代码中来源白名单共 6 种：`legacy-seed-supply / mca-seed / justice-seed / fin-seed / curated-seed-adapter / consequence`（matter-core.js archiveCore 处）。单条线 12 个月任期只出现 mca-seed/legacy-seed-supply 是单条线供给的正常表现，不是设计缺口。justice-seed/fin-seed 属法检、金融条线，换条线即出现。

## 三、分支阅读笔记（v2 全量重读）

### 分层结构（index.html 加载顺序即真相）
- **L0-config**（27 文件，8302 行）：纯数据 + `_check` 自检函数，每个数值带 `_src` 规格锚点。score.js 含 T36 权重 12 行、T37 base 12 行、Bz 六档（2026-12-19 第8步按新核心真实生涯重标 ×3.25）、polGate 政绩门槛（lv6 起）、riskGate（fromLv 6 / max 75）、seniorVacancies 高层补缺（lv8-11 真实入职画像基准）、竞争系数 curve/k0=0.50/contrast=3。
- **L1-model**：state.js 181 行，RunState 与基础属性操作。
- **L2-services**（34 文件）：matter-core.js 9471 行新核心（账本制五本账、状态机 8 态、授权过会、项目节点、班子层名册/任期/双重身份、供给 ensure* 系列、agenda 注意力预算 3 点）；promote.js（qualification/seniorScore/seniorCandidates 竞争二选一/prob/tryPromote/moveScore）；offers.js 择岗池（晋升8/闲职2/重用6/轮岗4/降级1）；postpath.js 岗位生成；generate.js 已退役为兼容壳（运行时全部走 matter-core 的 core2 钩子，旧八选四不再被调用，非 core2 uid 直接拒绝）。
- **L3-runtime**：engine.js 1303 行时钟推进（开局/月推进/年结/考察窗/审查触发/健康归零结局）；save.js 723 行存档。
- **L4-view**：app.js 5949 行 + view-events/ui/ambient，material 图标库。
- **L5-content**：66 万行语料（harvest/ 17 个条线文件 + lines/ 36 条合并条线 + llm-bodies/llm-frags）。
- **platform/**：Android 桥 + tests（matter-core.test.js 为新核心自带；effect/source-balance 等老套件按 12-19 裁定只用于 dual 主线）。

### 引擎关键口径（v2 新确认）
- 属性月度回归中性值 60（不是 50），向中性值回归 2%/月；仅旧属性路径（`!s.core2`）生效，新核心走账本回归。
- 健康归零出局：健康只减不增，恢复全走 rest.js（运动+3/修养+8/疗养+20/请假+15 但当月名额减为 2、绩效-3）；健康≤10 触发「鞠躬尽瘁」结局，优先于退休。
- 审查节奏：保底间隔 = reviewFloorMax − risk/2 夹取 [6, reviewFloorMax]；低风险降频、有事实每月独立核查、最晚六个月；审查走弹窗单路径，yearEnd 不再静默结算（防双轨重复施加）。
- A7 绩效不合格状态机：领导职务降级（择岗通道）；非领导培训一年→转岗再培训→劝退（「黯然去职」结局）。
- 廉政风险累积型：基线只读圈子 circle（D 工程 12-15 起，不再读 net），圈子=14 起、满格 58。
- 风评清廉：risk≤20 年初掷一次，S+0.05、过会×1.12，上限 20%。
- 人事考察窗：1 月只累计年限，2-12 月按 monthlyChance 掷骰，每年最多两次。

### 设计意图与疑点（更新）
- 账本强制 source/reason、政绩核验白名单、syncAttrs 幂等回写——审计链完整，方向清晰。
- 疑点：无（v1 两条疑点均已核实为误判）。

## 四、设计如此（非缺陷，仅记录）

- 风险闸 75 硬门槛，lv6 以下不受约束——经真实接口验证通过。
- 过会校正 cap 0.8~1.2，信任 50 中性值——上浮下探均不破界；syncAttrs 后 attrs.net 与账本 trust 严格一致。
- 中央任期 60 月、轮换只留接口不做惯例轮岗；常委 lv12 恰 4 席、主席 lv13；lv11+ 无闲职命中 0。
- generate.js 退役为兼容壳是第 5 步切换的既定设计，非遗留垃圾。

## 五、给 muse 的修复建议

**无。** v1 两条均已核实为测试侧误判（见第二节），核心代码未发现缺陷。

## 六、红线扫描

按 12-19 口径（剥除 `/* */` 与 `//` 注释后扫描运行时可见内容）：新核心无「党/中共」命中。
