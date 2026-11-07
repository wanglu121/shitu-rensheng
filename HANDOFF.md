# 仕途人生 · 交接文档（v0.28 已发布）

项目根：`C:\Users\31999\Documents\deepseek-harness\default-workspace\仕途人生\`
原始规格：`..\仕途人生游戏_dump.txt`（1009 行，从 `D:\Downloads\仕途人生游戏.docx` 解析）
最后更新：2026-11-04

---

## 一、这是什么

一款**纯前端的单机文字模拟游戏**：扮演一名基层公务员，从科员做起，靠处理事务、处理关系、扛住围猎，一级一级往上走，直到退休或落马。

- 无构建、无框架、无后端、无网络请求。
- 双击 `index.html` 即玩（`file://` 直接打开），存档在 `localStorage`。
- 手机优先布局（`max-width: 560`），Windows 浏览器与 Android 手机浏览器表现一致。
- 一局 20~40 年、每月 3 件事，完整一局约 3~5 小时。

---

## 二、怎么跑

| 场景 | 做法 |
|---|---|
| 正常玩 | 双击 `仕途人生/index.html` |
| 调试开局 | URL 加 `?debug=1`（开局页出现职级跳转入口） |
| 指定种子 | `?seed=2026`（**必须同时带 `?new=1`**，否则 `localStorage` 旧档会覆盖种子） |
| 关闭立名面板 | `&noname=1`（截图用） |
| 跳过入职弹窗 | `&entryok=1` |
| 直接看资产面板 | `&open=assets` |
| 直接按揭一件 | `&loan=house:flat_old:10` |
| 给启动资金 | `&cash=30&illegal=5`（单位：万元） |
| 强制本月突发 | `&inc=1` |
| 展开第 N 张待办卡 | `&open=N` |

---

## 三、代码结构（六层，共 254 个文件 / 40,576 行）

| 层 | 目录 | 文件 | 行数 | 职责 |
|---|---|---|---|---|
| L0 | `L0-config/` | 20 | 4,440 | **纯数据与规则表**：职级、面板九格、结算档位、绩效算分、量级、槽位矩阵、项目链、岗位、调动、权力、绩效、工资、文书、经济、结局、资产、支出 |
| L1 | `L1-model/` | 1 | 132 | 角色状态结构 `ST.model`（属性、夹取范围、序列化） |
| L2 | `L2-services/` | 21 | 5,614 | **业务逻辑**：随机数、模板校验、实例化、事件池、事件生成、项目、结算、面板、绩效、晋升、处分、工资、休整、家属、资产、支出、岗位路径、入职、调动机会、任免文书 |
| L3 | `L3-runtime/` | 2 | 516 | 引擎（年/月推进、事件刷新、结局）与存档 |
| L4 | `L4-view/` | 2 | 2,460 | 界面：`app.js`（各面板/浮层/卡片）+ `view-events.js`（待办列表与办理流程） |
| L5 | `L5-content/` | 57 | 16,393 | **内容**：人名地名、机构、事务、39 条线共 946 张事件模板 |
| — | `_dev/` | 142 | 9,345 | 测试、探针、修复脚本、截图页面（不参与游戏运行） |

加载顺序写在 `index.html`（L0 → L1 → L5 词表 → L5 条线 → L2 → L3 → L4 → `boot.js`），**改文件后必须保持该顺序，尤其 `L0-config/index.js` 必须在最前**（否则 `ST.cfg` 未建，后续配置全挂）。

另有文档：

| 文件 | 行数 | 内容 |
|---|---|---|
| `README.md` | 557 | 面向玩家的版本说明 + 每个版本的用户口径与验收 |
| `OPEN-ITEMS.md` | 1,454 | 面向开发的逐条留档（现象→根因→改法→验收→留给下一轮） |
| `SPEC-INDEX.md` | 1,433 | 规格书索引（章节 → 落地位置） |
| `DEV-PLAN.md` | 873 | 早期开发计划（历史，仅供参考） |
| `DESIGN-EVENTS.md` | 154 | 事件系统设计笔记 |
| `NEXT.md` | — | **下一轮待办**（明天从这里开始） |
| `HANDOFF.md` | — | 本文 |

---

## 四、主文件清单（改代码时按这个找）

### L0 配置

| 文件 | 行 | 关键内容 |
|---|---|---|
| `index.js` | 120 | `ST.cfg` 容器、`MANIFEST`（配置来源追溯）、`_check` 汇总 |
| `ranks.js` | 92 | 十二级（lv0 科员 → lv11 正国级）、`minYears`、退休年龄 |
| `deptprofiles.js` | 368 | 38 条线 → 部门映射、内设科室后缀剥离（`INNER_SUFFIX`） |
| `panel.js` | 366 | 政府九格（GDP/预算/人口/环境/债务/地块/收入/地价/融资成本）、层级初始化、条线替换 3 格 |
| `settle.js` | 171 | 四档结算（poor/pass/good/great）对属性与九格的影响、封顶 |
| `score.js` | 438 | 政绩算分、`Bz` 基准、职级门槛 |
| `scale.js` | 180 | 四档规模 S（0.5/1/1.5/2）、面板与工资系数、量级基准 |
| `slot.js` | 243 | 槽位定义与语义 |
| `matrix.js` | 166 | 阶段 × 角色位合法性矩阵（T19 白名单） |
| `chain.js` | 195 | 重点项目四阶段链 |
| `posts.js` | 314 | 岗位目录、`execGate`（该机关是否设常务副职） |
| `move.js` | 233 | 调动类型与窗口 |
| `powers.js` | 232 | 权力清单（审批/签字/否决） |
| `perf.js` | 133 | 绩效四档分值 |
| `salary.js` | 162 | 月薪（层级 × 地区系数）、年终补贴、职级工资 |
| `doc.js` | 321 | 文书类型、文号规则、措辞 |
| `econ.js` | 208 | 经济基本面、受贿金额档（`corruptWan`）、地区系数 |
| `ending.js` | 207 | 结局判定 |
| `asset.js` | 152 | 房/车/股价目录、`priceCoef`（房价地区系数）、`loan`（首付三成、房 10 年 / 车 3 年、利率 4.2%/5.5%） |
| `expense.js` | 119 | 生活支出六项 + 年度一次性 + 欠账惩罚 |

### L2 业务

| 文件 | 行 | 关键内容 |
|---|---|---|
| `rng.js` | 82 | `mulberry32`，`at(seed, stream)` 纯函数取数（**不要用会写回状态的 `stream`**） |
| `template.js` | 237 | 模板校验 `T.check`、`SLOT_KINDS`、`SOURCE_META`、四档合法性 |
| `instantiate.js` | 433 | **模板 → 实例**：`fillSlot` 按 `slot.kind` 分派、`optDelta` 算四档代价（含 `corrupt`/`overreach`） |
| `pool.js` | 192 | 事件池、冷却、抽取权重 |
| `generate.js` | 887 | **事件生成核心**：`monthly`/`refill`/`pickFromPool`/`pickDerive`/`instances`/`markDone`、突发与派生口径 |
| `project.js` | 374 | 项目链推进与财政影响（建设期支出、建成后收入） |
| `apply.js` | 109 | 把结算结果落到角色身上（属性、面板、非法所得） |
| `panel.js` | 73 | 九格月度漂移与联动 |
| `perf.js` | 92 | 年度绩效结算 |
| `promote.js` | 293 | 晋升判定、四因子概率、门槛 |
| `punish.js` | 196 | 处分（谈话/警告/降级/免职） |
| `salary.js` | 149 | 发薪、年终补贴 |
| `rest.js` | 89 | 休整（运动/休息/疗养/请假，各方式每月一次） |
| `family.js` | 309 | 家属接触期 → 结婚 → 生子 → 婚后维持好感 |
| `asset.js` | 581 | 买卖房车股票、贷款试算/扣款/逾期收走、财产来源线 |
| `expense.js` | 269 | 每月刚性开支、年度一次性、省吃俭用惩罚 |
| `postpath.js` | 386 | 岗位路径、常务副职补全 |
| `entry.js` | 173 | 开局：抽起点、换线重同步 `resyncLine` |
| `offers.js` | 279 | 调动/晋升机会卡 |
| `appoint.js` | 323 | **任命文书**：按 3.6.2 决策表生成红头文件（A₀/A₁/A₁′/B₁/B₂/C/D + P₁/P₂） |
| `worldtree.js` | 67 | 世界线/可选分支 |

### L3 / L4

| 文件 | 行 | 关键内容 |
|---|---|---|
| `engine.js` | 458 | `newRun`/`nextMonth`/`yearEnd`/`promote`/`applyPunish`/`takeLeave`，月度流水线：发薪 → 月供 → 生活支出 → 事件刷新 |
| `save.js` | 56 | 存档读写 |
| `app.js` | 2,052 | 全部界面：顶栏、待办、面板卡、资产/文书/履历/存档/休整/家属浮层、立名、结局、各种调试钩子 |
| `view-events.js` | 406 | 待办列表渲染、四档选项卡、两步/组合模式、名额门禁 |

### L5 内容

- `names.js`（96 行）：姓氏、名字、机构名、`unit`（本单位科室）、`subunit`（下属企事业单位）等词表。
- `matters.js`（212 行）：事务表、跨部门同行单位（`PEERS` 五档）、领域簇（`CLUSTER_DEPTS`）。
- `orgs.js`（57 行）：机构名称拼装。
- `lines/*.js`（55 个文件）：39 条线，**946 张事件模板**。每张模板含：id、条线、阶段、角色位、规模、四档选项（`poor/pass/good/great`）+ 选项代价 `mods`。

条线文件分三类：
1. **主文件**（`gov.js`/`dev.js`/`fin.js`/`pub.js` 等 38 个）——每条线的常规事件。
2. **补充文件**（`*-more.js`/`thin-more*.js`/`spec-gap.js`/`web-more.js`）——补规格缺口、加冷门线内容。
3. **特殊线**：`derive.js` + `derive-more.js`（久拖恶化派生，50 张）、`trap.js`（围猎/突发，32 张）。

> **铁律**：模板 id 必须全局唯一。历史上 4 处 id 撞车正是「同一件事出两次」的根源之一（去重、冷却都按 `tplId` 判等）。

---

## 五、内容规模（当前实测）

| 指标 | 数值 |
|---|---|
| 事件条线 | 39 条 |
| 事件模板 | **946 张**（`_dev/lint.js` 统计，全绿 0 问题） |
| 领域簇覆盖 | 19 格全覆盖 |
| 围猎模板 | 32 张（按职级分档 lv0–3 / 1–5 / 2–8 / 5+） |
| 派生模板 | 50 张 |
| 事务表条目 | 153 项规格事务 100% 覆盖 |

---

## 六、变更日志（按交付顺序）

| 版本 | 用户口径（原话） | 做了什么 |
|---|---|---|
| v0.6 | 「晋升部分仪式感也没有，我写了很大篇幅的任命文件你都忽略了」 | 任命文书系统：按 3.6.2 决策表拼红头文件（文件一/文件二/印章/文号/归档），`_dev/appointtest.js` 12 例 |
| v0.7 | 九条反馈（教育线事件、四档绩效、金额量级、内设科室识别等） | 建 `lines/edu.js`、统一四档、按线分金额、`deptAlias` 识别内设科室 |
| v0.8 | 「事件要和部门关联，教育局不该出工程/审计」 | 必办占名额、部门三层（`deptprofiles.js`）、事务按条线过滤 |
| v0.9 | 3.5.7 三十八条线要落地 | 38 条线 612 张模板，19 格全覆盖 |
| v0.10 | 「突发事件是弹窗性质的…不占用当月名额」 | 审计单列、突发事件独立通道、事件三层口径（模板 × 槽位 = 无穷实例） |
| v0.11 | m08530 十二条 | 地名一致、同月不重复、突发不占名额、跨部门合理、科员无面板、健康各方式一次、同部门晋升、晋升两通道、恶化降频、项目长期化、家属接触期、资产窗口 |
| v0.12 | ⑩⑫⑬ | 项目链四阶段长期化、资产买卖窗口、常务副职设定 |
| v0.13 | 三处补正 | 民大常委会不设常务副主任、委员会工作部门设常务副职、设置管理五条 |
| v0.14 | m10955 三条 | 重开无效（`newRun()` 无参）、开局串味（`resyncLine`）、`addTemplates` 静默失败修复 |
| v0.15 | — | 补正 + 设置管理 |
| v0.16/0.17 | m11677 | 153 项事务 153/153 全覆盖，模板 883 张 / 36 条线 |
| v0.18 | 「邻县的作用是警示自己自查自纠的，不是用来给邻县办事的」 | `place` 恒回本辖区，新增 `refplace`（邻县/邻市/邻省）只作警示 |
| v0.19 | 「资源管理跟司法所有什么关系啊，选项和事件也要能对应啊」 | 根因是 `pickExternal` 无条件回退全池；补 `PEERS` 五档、放宽 `CLUSTER_DEPTS`、新增 `unit` 槽；串味 1595→0 |
| v0.20 | 「数值栏截断很明显」 | `.card.fold` 抹掉内边距导致数值贴边 1px → 15px；摘要按 `· ` 切段防行首孤「·」 |
| v0.21 | 「必做的事件出现频率很高，而且还都是同样的事情在重复」 | 四处叠加病因：必办每月 ≤1、同一件事只演化一次、原事件让位、派生改挂「久拖恶化」；派生模板 19→50；必办月占比 76%→20% |
| v0.22 | 「买房买车也不是非得全款啊，贷款也可以啊，不过贷款年限别做太久」 | 首付三成、房 10 年 / 车 3 年、等额本息、月供自动扣、逾期 3 次收走、负债进身家；`_dev/loantest.js` 57 项 |
| v0.23 | 「突发事件更多是对玩家的围猎，让其违纪甚至违法的。你这全是正常公务」 | 新建 `trap.js` 32 张围猎（收/退回/推两下/收下四档，涉腐入非法所得、审查风险 +12）；旧 68 张「突发」改回日常池；按职级与用量抽取；顺手修掉 lint 暴露的 50 处老账（id 撞车 4、非法阶段 19、非法 id 15、未知簇 2），模板 616→946 |
| v0.24a | 「收入不能纯累加，也要有支出啊，日常生活，养孩子哪个不是成本」 | 生活支出六项（吃用/住房/养车/养孩子按龄/赡养/人情）+ 年度一次性（年货、开学、老人住院）+ 省吃俭用惩罚；资产面板「每月收支」卡；`_dev/expensetest.js` 40 项 |
| v0.24b | （性能，无用户口径） | 事件池无节制增长：`E.nextMonth` 从 3ms 涨到 1.5s。新增 `G.PRUNE_AFTER=24` 剪枝 → smoke 单局 14.1s→3.3s，池峰值 475→35，最慢单月 1522ms→123ms |

### v0.25（✅ 已完成并发版，2026-11-03）

| 项 | 状态 |
|---|---|
| 支出调低 + 按层级/地区浮动（m15090） | ✅ 已完成，40 项测试绿。县直 T2 未婚月支出 2350→1700 |
| 房价按所在地浮动（m15064） | ✅ 已完成，59+57 项测试绿。乡镇 T3 26/65/162 万 → 部委 T2 442/1092/2730 万 |
| `subunit` 槽（m15062） | ✅ 完成：`T.SLOT_KINDS` 加 'subunit'，gov-inner 两张模板换 `{subunit}`，`_slotspec` 失败 0 |
| 人事双窗口与股长（m15059） | ✅ 完成：1/7 两窗（`move.js windows`）+ `PR.flatRules` + 股长安置（`guizhang`）；`_dev/windowtest.js` 入回归列 |
| 任命发文机关体系重写（m15061） | ✅ 完成：`AP.sequence/orgName/bodyOf` 按用户分层重写，新增 E1 部门文书；m15060 层级错乱已修（appointtest 17 例） |
| 五种起点档位含街道办（m15063） | ✅ 完成：STREET_UNITS 22% + NAT_ALIAS 部委名表 + scale national 档 |
| 围猎多形态（m15065） | ✅ 完成：6 张新卡（32→38）+ `mods.ledger` 挂账 + `E.trapScan` 逐年翻旧账（traptest 31 项） |

---

## 七、核心机制速查

| 机制 | 关键数值 / 位置 |
|---|---|
| 职级 | 十二级 lv0 科员 → lv11 正国级；最低年限 `[1,2,3,4,4,6,4,3,3,3,5]`；退休 60~75 岁分档 |
| 晋升 | 四因子：0.35 层级 + 0.30 部门核心度 + 0.25 岗位类型 + 0.10 核心圈；两通道（自主申请一年一次 / 上级考核） |
| 绩效 | 四档分值均值 × 10；`polFactor [0.30,0.80,1.40,2.20,3.20,4.50]`；Bz `40/200/770/1020/1250/1500` |
| 事件生成 | `N = ceil(E × C × R)`；`G.SLOTS=6`（每月 3 件待办 + 3 件储备）；`G.MAX_PER_TPL=2`；`G.DERIVE_AT=10`（恶化阈值）；`G.DERIVE_PER_MONTH=1`；`G.ESC_SUPPRESS=2`（原事件让位月数）；`G.PRUNE_AFTER=24` |
| 派生（久拖恶化） | 月度概率闸门 `G.DERIVE_ODDS` 按职级 6%~24%；每件事全生涯只演化一次；派生模板按本局用量分档抽取 |
| 围猎（突发） | 不占月度名额、弹窗强制办；`I.incidentPool` 只收 `trap` 线；按 `lvMin/lvMax` 过滤；`s.trapUsed` 控重复 |
| 面板 | 九格按层级初始化（县 GDP 100~400 亿）；条线替换 3 格（环境→部门预算、债务→年度专项、地块→条线指标） |
| 工资 | `unitBase`（乡镇 3600 / 县直 4200 / 市直 5000 / 省直 6000 / 部委 7200）× `salaryCoef`（T1 1.5 / T2 1.0 / T3 0.7），部委不乘系数；年终补贴 `deptBase × levelCoef × regionCoef` |
| 生活支出 | 吃用 `base`（750/900/1100/1200/1500）× 地域（1.30/1.0/0.75）×（1 + 已婚 0.35 + 每孩 0.22）；房租/养车/养孩按龄/赡养/人情；1 月年货 + 12% 老人住院、9 月升学 |
| 贷款 | 首付 30%；房 5/10 年 @4.2%，车 2/3 年 @5.5%；等额本息；月供在发薪后自动扣；逾期 3 次资产被收走并扣口碑 2、审查风险 +1 |
| 房价 | `priceCoef.band`（乡镇 0.55 / 县直 1.0 / 市直 1.9 / 省直 3.4 / 部委 6.5）× `tier`（T1 1.40 / T2 1.0 / T3 0.70）；以「县直·T2」为基准 68/168/420 万 |
| 任命文书 | 按 3.6.2 决策表分 A₀/A₁/A₁′/B₁/B₂/C/D；国家级另有 P₁/P₂；四条红线（不得越级、不得错发文机关等） |

---

## 八、测试与验收

回归脚本在 `_dev/`，共 30 个必跑（无统一 runner，用 for 循环）：

```bash
cd 仕途人生
N="C:/Users/31999/.dsh/dsh-runtimes/dsh-primary-runtime/dependencies/node/bin/node.exe"
for t in check lint smoke reqtest duprate inctest traptest linetest moneytest \
         offertest appointtest paneltest entrytest chaincheck pooltest perftest \
         loantest assettest expensetest exectest famcourt _linecheck _crossline \
         projlink paneldelta _cov2 _matter _optfit _webmore _placetest _deriveaudit; do
  OUT=$($N _dev/$t.js 2>&1)
  if echo "$OUT" | grep -qE "❌|失败项：[1-9]|✗ |FAIL"; then echo "FAILED $t"; else echo "ok   $t"; fi
done
```

要求：**全部 ok，`FAILED_TOTAL=0`**。另跑 `$N _dev/_slotspec.py`，要求「失败项 0」。

重点脚本：

| 脚本 | 守什么 |
|---|---|
| `lint.js` | 946 张模板的结构合法性：id 唯一、四档齐全、阶段×角色位合法、槽位 kind 合法、领域簇合法 |
| `check.js` | 配置自检（`ST.cfg._check`） |
| `smoke.js` | 456 个月不崩、不卡（性能哨兵） |
| `reqtest.js` | 必办每月 ≤1、名额门禁 |
| `inctest.js` / `traptest.js` | 突发池只含 trap 线、按职级分档、不重复、涉腐落账 |
| `assettest.js` / `loantest.js` / `expensetest.js` | 资产 / 贷款 / 支出的数值恒等式 |
| `appointtest.js` / `exectest.js` | 任命文书决策表 / 常务副职设置规则 |
| `_optfit.js` | 选项与题干是否对得上（串味须为 0） |
| `_deriveaudit.js` | 派生口径（每月 ≤1、只演化一次、不同屏） |

截图（Edge headless，**必须先写 Temp 再 cp 回 `_shot/`**，否则工作区写入被拒）：

```bash
EDGE="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
"$EDGE" --headless=new --disable-gpu --force-device-scale-factor=1 \
  --window-size=780,2600 --virtual-time-budget=6000 --allow-file-access-from-files \
  --screenshot='C:\Users\31999\AppData\Local\Temp\x.png' \
  'file:///C:/Users/31999/Documents/deepseek-harness/default-workspace/仕途人生/index.html?new=1&seed=2026&noname=1&entryok=1'
cp 'C:/Users/31999/AppData/Local/Temp/x.png' _shot/
```

`_shot/` 现存 75 张历史截图（v13~v24），命名 `v<版本>-<主题>.png`。

---

## 九、当前进度与待办

- **已发布**：v0.25（`README.md` 首行标 `v0.25 试玩版`）。v0.25 批次（支出/房价地区化、subunit 槽、人事双窗口+股长、任命发文机关重写、五种起点档位、围猎挂账）全部完成，全量回归 31 脚本 + `_slotspec` 全绿。
- **下一轮**：没有排队事项，等试玩反馈；调参点见 `OPEN-ITEMS.md`「v0.25 批次留档」B10–B14。

逐条落点文件、验收命令、已知遗留，全部写在 **`NEXT.md`**，明天从这里开工。

---

## 十、环境与已知坑

### 环境

- node：`C:/Users/31999/.dsh/dsh-runtimes/dsh-primary-runtime/dependencies/node/bin/node.exe`（不在 PATH）
- python：需 `PYTHONIOENCODING=utf-8`，否则 Windows 控制台 GBK 报错
- 浏览器：Edge 可 headless 截图；量测 iframe 需 `--allow-file-access-from-files`

### 坑（都踩过）

1. **`localStorage` 会盖掉 `?seed=`** —— 调试必须带 `?new=1`。
2. **`rng.stream` 会写回状态导致漂移** —— 重绘/定时一律用 `rng.at(seed, stream)`。
3. **`C.addTemplates(list)` 不传第二参会用 `list[0].line`** —— 无 `line` 字段时抛错，且常被 `try{load}catch(e){}` 静默吞掉（症状：模板数不变）。新建线文件必须 `C.addTemplates([...], '线名')`。
4. **模板 id 撞车 = 同一件事出两次** —— 主文件保住原 id，改 `-more` 那份。
5. **探针脚本不能同时调 `G.monthly` 与 `E.nextMonth`** —— 后者内部已 `refreshEvents`，会重复生成。
6. **`_dev` 脚本用固定 `FILES` 清单加载线文件** —— 新线文件不加进清单，`lint` 会「全绿」但没校验到它（`lint.js` 已改为 readdir 全量，其他脚本仍需注意）。
7. **`edit` 前必须读过文件** —— 报 `file changed since it was read` 时先 `ops_read_files`。
8. **Windows 下 `Get-Content`/`Set-Content` 会毁中文** —— 改脚本一律用本项目工具或 Python 带 encoding。
