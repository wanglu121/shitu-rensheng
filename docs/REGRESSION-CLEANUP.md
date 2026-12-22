# 僵尸回归测试清理（android-only-core）

> 2026-12-23 · 分支 `android-only-core` · 起点 `5c74c13`

## 为什么有 22 个套件全红

`android-only-core` 是一次**彻底引擎重写**（相对基线 505 文件、+4.5 万 / −73 万行）：

- 旧供给引擎整族删除：`supply / pool / instantiate / template / generate / project /
  leader / mattertype / meeting / decision / apply / linkage / business-flow`
- 新增 `L2-services/matter-core.js`：事项状态机 + 五本账（trust/team/rep/risk/achievement）
  + 绩效与政绩分离 + 长期项目状态机 + schema 3（不兼容旧存档）
- `L5-content` 从 24 文件 19k 行砍到 7 文件 2.9k 行；模板目录清零
  （`ST.content.templates.length === 0`）

回归清单里仍有 22 个套件在测**已不存在的机制**，全部因调用已删 API / 已删文件而失败。
逐条核对后确认：**没有一条是真实行为回归**（唯一例外见下方「顺手修掉的真回归」）。

## 处置原则

| 处置 | 判据 |
|---|---|
| **删** | 测的机制在新架构彻底不存在、且新架构没有等价物可测 |
| **重写** | 断言的概念在新架构里仍然存在，改用新 API 重新表达 |
| **修** | 只是 require 列表过时 / API 改名 / 断言口径与新措辞不符 |

**不许靠删断言蒙混过关**：新测试必须断言新架构里真实存在、且可证伪的机制。
**禁止手造玩家**：岗位与开局一律由引擎生成（`E.newRun` + `entry.accept` / `postpath.candidate`）。

## 处置明细（22 个失败套件）

| 套件 | 处置 | 现在测什么 | 检查数 |
|---|---|---|---|
| `_dev/check.js` | 修 | L0 配置自检：现存配置必须全部加载（摘掉 8 个已删配置） | 14 |
| `_dev/systemtest.js` | 修 | 任命文书按条线/职级全覆盖（38 条线、1417 份文件、0 问题） | — |
| `_dev/reusetest.js` | 修 | 九类同级重用/轮岗的任命文书；例9 正则对齐新措辞「任…常委，兼任…」 | — |
| `_dev/perftest.js` | 重写 | 年度绩效结算：算例/极值/回退/规模权重/分档边界/处分封顶（原文件只打印、从不判定成败） | 30 |
| `_dev/lifecycle-boundaries-test.js` | 重写 | 平级调动新规、跨年绩效封顶、培训择岗、闲职建制、旧档修复（旧搁置机制整段删） | 425 |
| `_dev/skiptest.js` | **删** | 测的是旧引擎的搁置权重（`settleSkips`/`evSkip`），新架构无对应物 → 由 `matter-core-test` 顶替 | — |
| `_dev/matter-core-test.js` | **新增** | 新事务核心契约：账本/绩效政绩分离/事项状态机/项目字段/必办堵门/schema3 往返/旧档迁移/长跑 | 88 |
| `_dev/eventsupplytest.js` | 重写 | 月度件数＝座位画像议程容量+1（容量三口径一致、突发不计入、uid 唯一、无空白月） | 6049 |
| `_dev/reqtest.js` | 重写 | 必办必须亲办定案（不能交办暂缓、未定案卡月）＋亲办名额逐件扣减＋slotsLeft＝未办实例数 | 161 |
| `_dev/career-iteration-test.js` | 重写 | 诊断只读＋年度述职冻结与年结幂等＋存档往返不丢年度事实/诊断账/随机流/当月清单、坏档抛错不覆盖 | 111 |
| `_dev/promotion-metrics-test.js` | 重写 | 晋升指标单调性、健康只管去向、廉洁项、处分冻结、晋升随机流 | 283 |
| `_dev/senior-vacancy-test.js` | 重写 | 高层候选名单、年度实缺池、补缺核验与录取任命 | 1705 |
| `_dev/foundation-alignment-test.js` | 重写 | 学历定级、出身隔离、晋升门槛随职级、退休分档、降级与平级落地 | 184 |
| `_dev/global-system-test.js` | 重写 | 重用/轮岗候选供给、准入、层级条线匹配与实职身份 | 1978 |
| `_dev/event-adaptation-test.js` | 重写 | 5 局 × 6 个引擎生成座位画像的月清单按条线/来源/分类分化，同一画像跨 4 个月稳定 | 810 |
| `_dev/eventlookup-test.js` | 重写 | 单项查询与当月清单一致、查询不动随机流与清单、未知 uid 返 null、已办与退役模板均可查 | 138 |
| `_dev/eventyeartest.js` | 重写 | 3 局各推进 36 个月无空白月、同月 uid 唯一、供给冷却期内不复演、落岗后清单随画像刷新、monthly 幂等 | 483 |
| `_dev/inctest.js` | 重写 | 突发独立成立、不进普通议程、办完不占亲办名额、顺延后下月重新入选、非突发 incident 全 false | 132 |
| `_dev/resume-test.js` | 重写 | 履历的教育条、任职区间与真实晋升落地后的交接边界、纯读不写状态 | 445 |
| `_dev/save-validation-test.js` | 重写 | schema 3 合法往返、坏档拒绝不覆盖旧档、`core2Problem` 定位问题 | 171 |
| `_dev/player-sim-test.js` | 重写 | 玩家行为链：择岗/审查/突发不占名额/attention 名额制办件/必办堵门/自主晋升/进月/存档往返 | 8671 |
| `_dev/player-sim-project-test.js` | 重写 | 项目事项状态机：月清单项目事项、办理后状态与进度推进、未办理不变、36 月窗口内可观测推进 | 2329 |

套件总数不变（`skiptest` → `matter-core-test`），覆盖面比删光强得多。

## 顺手修掉的真回归

1. **中央层闲职两席退化成同一岗位**（`L2-services/postpath.js`）
   - 重写把「专门委员会 / 工作委员会」纳入民大候选后，中央层只剩一席
     （全国民众代表大会专门委员会主任委员）。中央岗位不显示辖区，
     「异地同职」不成立 —— 两席变成同一个岗位，闲职等于空转。
   - 旧分支（`805369a`）的过滤条件不含专门委员会，不存在这个问题；属重写引入的回归。
   - 修法：唯一一席且是中央层时，该席改走通用落点，保证两席是不同岗位。

2. **`check.js` 自检清单与实际配置不符**（不是回归，是清单老化）
   - 8 个已删配置（settle/scale/slot/matrix/chain/perf/doc/fitness）仍被要求存在，
     自检 13/13 全绿却退出 1。改为「现存即应加载」，少一个就红。

## 产物

- 新增 `_dev/matter-core-test.js`（88 项）：新事务核心的契约测试 ——
  账本契约、绩效/政绩分离、事项状态机、项目字段边界、必办堵门可解、
  schema 3 往返、旧档 schema 2 迁移、长跑不崩。
  顶替被删的 `_dev/skiptest.js`（它测的是旧引擎的搁置权重机制，已无对应物），
  回归套件数不减少。


## 附带清理：_dev 下的失效脚本（2026-12-23 第二轮）

回归清单外的散落脚本也一并体检过：**逐个实跑 326 个只读脚本**（会写文件的那批单独隔离，
不实跑，避免旧语料改写工具污染代码），结果：

| 结果 | 数量 | 说明 |
|---|---|---|
| FAIL | 218 | 其中 161 个直接「缺已删模块/文件」（L0-config/settle.js 等）、20 个调用已删 API、5 个读已删字段、5 个断言失败、25 个其他 |
| PASS | 102 | 其中 44 个带真断言、58 个只打印不判定 |
| TIMEOUT | 6 | 单文件跑满 25s 仍未结束 |

处置：

- **进回归清单（6 个）**——确实还在测活机制、断言可证伪、连跑三次输出完全一致、耗时 < 7s：
  `post-value-validation`（项目价值口径 + 框架词为 0）、`residue-cleanup-validation`
  （新核心生成文本无占位框架词）、`offertest`（晋升推荐池与建制准入）、
  `_saveSmoke`（存档读写与读档不丢状态）、`ui-presentation-validation`（呈现结构）、
  `promotion-pace-validation`（晋升节奏标定常量）。
- **删除（447 个）**——崩溃的、超时的、只打印不判定的探针，以及旧语料的一次性改写工具
  （`fix-*.js` / `gen-frames-*.js` / `lines-batch-*` / `order-lock.js` 等）。
  `_dev/` 从 508 个文件降到 **69 个**：49 个回归套件 + 5 个 helper/被引用的测量脚本
  + 2 个运行器 + 7 份工作记录文档 + 6 个被游戏代码注释引用的证据脚本。
- **保留但不进清单**：
  - `effecttest.js` / `sourcetest.js` —— 平台验收 `platform/tests/` 以子进程调用它们；
  - `_loadall.js` / `_loadbrowser.js` / `_office-fixture.js` / `_event-exposure.js` —— 公共 helper；
  - `build-institutions.js` / `career-balance.js` / `career-promotion-calibration.js` /
    `fitnesstest.js` / `queue-tier-validation.js` / `system-adaptation-ending-ui-validation.js`
    —— 被 **游戏代码注释** 当作「证据出处」引用（`L0-config/score.js`、`L0-config/ending.js`、
    `L2-services/promote.js`、`L0-config/institution-data.js`），删掉会留下悬空指针，故保留。

删除的文件全部保留在 git 历史里，需要时可按名字取回。

## 活代码里的悬空指针（已修）

重写时删掉了若干测量探针，却没同步更新**游戏代码注释**里对它们的引用，读者照着跑会找不到文件。
本轮一并修掉（改的是注释，不改行为）：

| 位置 | 原来指向 | 改成 |
|---|---|---|
| `L0-config/effect.js` | `_dev/effectdiag.js`（已退役） | `_dev/effecttest.js`（效应机制方向）+ `_dev/player-sim-test.js`（画像分离度与长期分布） |
| `L3-runtime/engine.js` | `_dev/effectdiag.js`（已退役） | 保留实测数字，只去掉失效文件名 |
| `_dev/effecttest.js` | `_dev/effectdiag.js`（已退役） | `_dev/player-sim-test.js` |
| `L5-content/lines/index.js` | `_dev/lint.js`（已退役） | 注明模板注册器已退役、当前无调用方，条线注册表仍在用 |

改完重新同步了 Android 资源（`node platform/scripts/sync-assets.js`，77 文件哈希一致）。

## 尚未处理

- 本轮已把 `_dev/` 下 447 个失效脚本清掉（详见上一节）。
- `_dev/` 现有 69 个文件：49 个回归套件 + 5 个 helper/被引用的测量脚本 + 2 个运行器
  + 7 份工作记录文档 + 6 个被游戏代码注释引用的证据脚本。
- `platform/windows/assets/`（135 文件）是 Windows 平台删除后遗留的**整份应用副本**，
  以及 `platform/windows/tests/StorageBridgeContract/` 里只剩的 `bin/`、`obj/` 编译产物。
  两者都不被任何构建脚本引用，但里面仍是旧代码（含旧红线词），所以红线扫描要专门排除它。
  是否一并删除待定。
