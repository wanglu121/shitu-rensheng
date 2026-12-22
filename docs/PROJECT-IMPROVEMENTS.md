# 项目改造记录 · 2026-12-09

> ⚠️ **历史记录（2026-12-22 标注）**：本文只记录到 2026-12-12。下文「feat/dual-platform-installer 分支 / 八选四 / 双端资源 / Windows 宿主与安装器 / 三端存档」均已被取代——现行是 `android-only-core`、Android 单端、每月几选几（科员 5选3、内设/副职 6选3、主官 6选4、班子正职 8选4）。现行入口：[新引擎 API 速查](NEW-CORE-API.md)、[设计合同](DESIGN-CONTRACT.md)、[../platform/README.md](../platform/README.md)。下文涉及 `platform/windows/` 的路径均已不存在，仅作当时记录保留。

当前 `feat/dual-platform-installer` 的新职位、职级与部门条线见 [新建制迁移复核](FOUNDATION-MIGRATION.md)。

2026-12-10 起，现行发布回归用 `bash _dev/fullregress.sh`。它按浏览器的真实顺序加载现行模板，覆盖职级、任免、项目、事件接续、历史存档及双端资源。**2026-12-12 起分两档**：日常改动后跑 `bash _dev/fullregress.sh --fast`（跳过 15 个长周期生涯模拟套件，CPU 309s、墙钟约 90s，比全档快 8 倍），发布前再跑全档；单套件超时上限从 360s 放宽到 600s（慢套件 monththeme 实测 298s，旧上限只剩 62s 余量，一有并发就假失败）。分档与实测耗时见 [回归分档与耗时实测](REGRESSION.md)。测五年内容容量可另运行 `node _dev/event-capacity-test.js`，跑真实生涯可另运行 `node _dev/career-lifecycle-test.js`。`_dev/legacyregress.sh` 仍可运行历史探针；其中依赖退役模板、原 22 格配额和旧任用规则的用例不适用现行目录。

本文件记录先合入远端 `feat/dual-platform-installer` 后的第一批项目改造。用户随后已批准“只在明确立项或获批实施时启动新项目”，并授权继续优化跨系统因果关系。最新实现与验证见 [跨系统改造记录](SYSTEM-CAUSALITY.md)。

后续已按全局要求优化岗位、事件权限、任职候选、责任及成果归属，并实测 375px 手机与 1280px 桌面；最新结果见 [全局系统优化](GLOBAL-SYSTEM-DESIGN.md)。下文验证数字属于第一批改造。

## 当前代码与规则

- 工作分支：`feat/decision-options`。
- 合入远端最新 `f76f33f`（v0.71/versionCode 13），合并提交 `35e2c68`。
- 本轮修复提交：运行时 `8547551`、事件 `0514352`、平台 `36ff7ed`。
- 保留全条线选项改写（`83feb23`）和决定关联后续（`c8c9269`）。
- 月度事务采用八选四；突发按既有规则不占日常名额。
- 人事考察采用远端 2026-12-09 最新规则：1 月计年和清年度计数，2～12 月逐月以 0.09 掷骰，实际考察每年最多两次。没有预先固定的两个窗口月份。
- 两条调动通道仍要求岗位满 1 年；晋升还要求层级年限、政绩等达标。重用继续按综合分与概率判定。退休年龄、政绩永久有效和竞争系数沿用远端决策。

README 的下方版本记录、NEXT 和设计文档中的旧六选三、预抽考察窗或旧机器环境是历史内容，本记录是本轮现行入口。

## 已实施的改造

| 问题 | 结果 | 主要代码 |
|---|---|---|
| 宿主 `setItem/removeItem` 返回 false，却被存档层当作成功 | 错误从宿主传递到存档接口，手动操作显示真实失败 | `L3-runtime/save.js`、`platform/shared/storage-bridge.js` |
| 默认导入及无效槽位能写到 undefined 键，各入口取模规则不同 | 槽位统一为 0～8 或 auto；拒绝负数、越界、小数及无效参数；默认导入 auto，UI 显式导入第一格 | `L3-runtime/save.js` |
| 缺少游戏字段的存档码只凭版本号即可导入，读档可能白屏 | 校验必要状态、日期与数值，拒绝无效导入；准备损坏档失败时返回 null，自动档可回退第一格手动档 | `L3-runtime/save.js` |
| 读档清空搁置权重，空事件月会被重新投放 | 保留 evSkip 与有效空月清单，缺字段的老档才补齐 | `L3-runtime/save.js` |
| 导入先覆盖、再询问确认；取消无法保住原档 | 确认后才写入，导入成功刷新列表，用户自行选“继续” | `L4-view/app.js` |
| 标称 9 格手动档没有手动保存入口 | 新增“保存当前进度”，可选任意一格，覆盖已有档需确认 | `L4-view/app.js` |
| 删除失败仍移除界面卡片，自动档显示无效删除按钮，复制异步失败也显示成功 | 失败保留卡片，自动档不显示删除，复制失败展示可手动复制的文本域 | `L4-view/app.js` |
| 晋升评估通过就涨薪，尚未选岗；自主申请丢失破格结果 | 评估只产生结果；自主申请与组织考察共用 beginPromotion，统一破格、健康安置和空池兜底 | `L2-services/promote.js`、`L3-runtime/engine.js`、`L4-view/app.js` |
| 轮岗被当作重用加薪，明升闲职被当作普通重用 | 实际升职级记录晋升加成，只有重用记录重用加成，轮岗不误发加成 | `L2-services/offers.js` |
| 旧版待择岗存档已经提前涨过薪，新版可能再涨一次 | 新候选记录 payOnAppointment；旧候选缺标记时保留已有工资基数，避免重复涨幅 | `L2-services/offers.js` |
| 直改晋升兜底未同步岗位对应的工资、面板、项目移交、人物与事务 | 兜底落岗同步这些状态，保留本月已办凭据，并限制最高职级 | `L3-runtime/engine.js` |
| 查询一张事件重建整月所有卡片 | 在构建前按 uid 过滤；保留普通、项目链、后续、派生、突发及联动分支，无持久缓存 | `L2-services/generate.js` |
| 资源验收只比较两份清单，实际副本损坏也可被重同步掩盖 | 新增只读 verify/--check，直接核对源文件、两端实际副本及清单；缺引用在复制前失败 | `platform/scripts/sync-assets.js` |
| 正式存档损坏后再次保存，会用坏文件覆盖有效备份；写入先删除正式文件 | 三端只备份有效正式档，临时文件刷新到磁盘后替换正式档；Node/Android 不再先 unlink/delete 正式档 | Node、Java、C# 存储实现 |
| Android 删除失败仍返回 true | 检查每个文件的删除结果，向上返回失败 | `StorageBridge.java` |
| Node 参考测试自称验证原生算法完全一致，实际 Windows 格式不同 | 明确测试边界；Windows 保留既有大写文件名和 PascalCase 信封，Android/Node 保留小写格式 | `platform/shared/file-storage-backend.js`、测试及平台说明 |
| 程序性报审或暂缓也能自动生成新项目 | 这类决定只记审批/办理后续，不启动新项目 | `L2-services/generate.js` |
| 启动没有可复用配置 | 增加网页启动动作，以 Python 静态服务打开试玩页 | `.trae/environments/run.json` |

现有晋升基数涨幅 15% 保留，本轮调整的是生效时点，不重调数值。

## 验证与证据

| 验证 | 结果 |
|---|---|
| L0 配置检查 | 21/21 |
| 内容结构 lint | 43 条线、2759 张模板，无结构问题 |
| 存档槽位与恢复 | 57 项通过 |
| 真实 storage-bridge + save.js | 12/12，含显式 false、异常、非法键、迁移失败、无效导入与损坏恢复 |
| Node 文件存储 | 校验和、备份回退、坏正式档后再保存、替换失败保留正式文件、重启与删除闭环通过 |
| 决定关联后续 | 906/906，新增报审不启动项目、实际推进保留入口的验证 |
| 单事件读取 | 42/42，各事件分支与整月重建等价，不推进持久 RNG |
| 晋升通道与实际任命 | 32/32，覆盖两级候选、一级回退、空池、任命前工资、旧候选兼容、轮岗与明升闲职 |
| Android 存储真实源码 | JDK 25 以 --release 17 编译，使用真实 org.json 库；12/12 JVM 检查通过 |
| 双端资源 | 实际副本 SHA-256 与源文件和清单一致；5 项故意破坏资源的测试通过（条目数随内容布局变化，以 `node platform/scripts/sync-assets.js --check` 输出为准） |
| 平台验收 | 61/61 |
| 搁置长局测试 | 83/83，36 个月均为 8 件日常事务，uid 唯一，未办项增加真实搁置权重 |
| 全量回归 | 79/79 通过，0 项失败 |

原全量回归发现旧 `skiptest.js` 的测试夹具问题：只挂政府单线却允许调动，且仍统计废弃的 sampleEvents、将事件对象作为字符串键。已改用真实浏览器加载顺序和完整内容库，断言实际 uid、模板与搁置计数；断言失败会返回非零退出码。

单事件查询的可重复计数结果：8 件月卡、同一 uid 查询 200 次，改造前构建 1600 张卡，改造后构建 200 张卡。未把时间耗时作为脆弱的测试断言。

### 浏览器 QA

环境：已连接浏览器，`http://localhost:5173/`，1280×633。未采用 Playwright 替代，未运行移动视口或原生 WebView。

| 检查 | 证据 |
|---|---|
| 页面身份、非空页面、无错误覆盖层 | 标题为“仕途人生”，事务、人物、资产和主操作正常显示 |
| 手动保存 | 可见 9 格选择；保存后列表出现人物与日期；覆盖既有格需确认 |
| 导入确认与取消 | 确认前原格未改变，取消后仍为原档 |
| 无效导入 | 缺字段输入显示“导入失败”，第一格仍保留正常的副科级进度 |
| 实际晋升 | seed 501，真实自动办理 58 个月后点击“申请晋升” → 转任闲职候选 → 确认就任 |
| 薪酬边界 | 申请前与待择岗均为 lv1/base10945/pendingPost0；任命后 lv2/base12587/pendingPost0.30 |
| 事务与读档 | 任命后当月 8 件；手动档继续恢复相同职级、工资和 8 件事务 |
| 控制台与布局 | 最终控制台无 error/warn；页面 scrollWidth=1280，与视口同宽 |
| 截图 | 晋升条件、任命后主界面、无效导入提示均已截图并查看 |

本机 QA 截图保存在 `/data/tool/browser_snapshots/shitu-promo-qa.jpg`、`shitu-appointment-qa.jpg`、`shitu-invalid-import-qa.jpg`，不纳入源码提交。

### 复验命令

```bash
node _dev/check.js
node _dev/lint.js
node _dev/saveTest.js
node _dev/promotionflow-test.js
node _dev/eventlookup-test.js
node _dev/decisionfollowtest.js
node _dev/skiptest.js
node platform/scripts/run-tests.js
node platform/scripts/sync-assets.js --check
bash _dev/fullregress.sh
```

可选 Android JVM 验证：

```bash
JSON_JAR=/path/to/org-json.jar node platform/scripts/test-android-storage.js
```

## 实际限制

- 本开发环境未安装 .NET SDK，C# 存储修复尚未在 Windows 编译和运行；需在有 .NET 8 SDK 的机器上做编译验证，人工装包的行为验证待补。
- Android 验证是实际存储类的 JVM 文件行为验证；Context 和 JavascriptInterface 用测试桩，JSON 用真实库。不代表 Android SDK 构建、APK 安装或设备 WebView 已验收。
- **真机安装与存档读写已由用户于 2026-12-11 在实际设备上验证通过**，这一条不再列为限制。
- 资源校验覆盖生成的静态资源目录，不声称已验收未生成的最终安装包。
- 原生存档文件格式沿用各端旧格式，不强制迁移玩家既有文件。Windows 与 Android 的**文件格式差异**（大写文件名/PascalCase 信封 vs 小写）已显式记录在 [端侧存档契约](STORAGE-CONTRACT.md)；**行为契约**三端一致。

## 已确认并实施：新项目启动语义

用户已批准：只有明确批准立项或获批后启动实施的选择才创建新项目。原先按外务规模、模板 `chainStarter` 和概率启动的条件已经退出正常办理入口。

`gov.E5.b` 的要素准备、`gov.E5.a` 的续建资金、`gov.M3.a` 的招商框架等保留原事项及后续，不再另起首次立项工程。新增八个前置条件齐备的建设场景，以选项上的 `startProject.approved` 声明启动语义。

批准完整工程和批准首期工程产生不同规模的项目；已批准工程从建设安排接续，不再重新首次立项。同时实施上限保留两条，超过容量的已批准项目进入待建设排期，不会静默消失。

跨辖区移交、待核阶段、验收、财政联动、档案与年度结算已一并贯通，细节见最新记录。

## 2026-12-11 平台与工程化补正

针对 2026-12-09 审视里列出的工程化缺口，本轮补正如下（均已落到代码并有自动化覆盖）：

| 缺口 | 处理 | 位置 |
|---|---|---|
| Android `listKeys` 缺文件名↔键一致性校验（Node/Windows 有，Android 漏） | 补齐校验；JVM 测试新增 4 项覆盖；Node 侧补一条同名不匹配用例 | `platform/android/.../StorageBridge.java`、`platform/tests/native/StorageBridgeTest.java`、`platform/tests/file-storage-backend.test.js` |
| 验收流程散在多处、每次手敲几条命令 | 新增 `platform/scripts/ci.js`：一条命令跑平台验收 + 49 套件全量回归（可选加 Android Java 编译校验），统一汇总与退出码，不依赖 bash | `platform/scripts/ci.js` |
| 版本号漂移（build.gradle 0.75 / README 首行 v0.71） | 建立唯一真源 `version.json`；build.gradle 与 README 头部由自动化测试强制一致 | `version.json`、`platform/tests/version-consistency.test.js` |
| 三端存档格式差异没写清 | 单独成文：行为契约六条 + 格式差异与不迁移的理由 | `docs/STORAGE-CONTRACT.md` |
| memory 兜底静默丢档 | 垫片暴露 `persistent` 标志；页面启动时给出不落盘告警 | `platform/shared/storage-bridge.js`、`boot.js` |
| Android 未设 WebViewClient，外链会把玩家困在应用内 | 外链交给系统浏览器；返回键优先退历史 | `platform/android/.../MainActivity.java` |
| 构建脚本绑死单机目录 | 按 环境变量 → PATH → 常见位置 自动定位 SDK/JDK/Gradle/dotnet/InnoSetup | `platform/scripts/build-{android,windows,installer}.ps1` |
| 没有正式安装器与发布签名 | 新增 Inno Setup 安装器脚本；Android release 支持专用 keystore（缺失时显式回退 debug 并告警） | `platform/windows/installer/`、`platform/android/app/build.gradle` |
| README 版本记录与当前口径混在一起 | README 顶部加「先读这一段」，并标注 v0.69 节的考察窗口口径已被取代；补 v0.70–v0.75 指引 | `README.md` |
| 语料统一入口 `corpus.render` 对没有 `factFill` 的 973 张普通模板会抛异常 | `profileOf` 加空值防护；`corpus.render` 增普通模板分支（正文直出）；`corpus.body/actions` 与 band 场景取用一并加固。现存唯一调用点本就有防护、不影响游戏，但统一入口不该对四成模板炸 | `L5-content/scenario-fill.js`、`L5-content/corpus.js` |
| 验收与被测代码共享加载器与夹具，假设错了会一起错 | 新增独立探针 `platform/tests/independent-probe.js`：自己解析 index.html、自己加载全部脚本、自己写断言，纳入平台验收 | `platform/tests/independent-probe.js` |
| 事件目录 order（随机流依赖）无人看守，内容增删会静默错位存量存档的抽样 | 建立顺序锁 `_dev/event-order-lock.json`：收割器拿已提交产物的 order 与锁比，动过就拒绝落盘，改顺序须显式 --lock；配套校验纳入平台验收 | `_dev/order-lock.js`、`platform/tests/event-order-lock.test.js` |
| Windows 端存档实现没有自动化测试，是三端契约里唯一没覆盖的一端 | 新增零依赖契约测试工程（编译真实 StorageBridge.cs，24 项断言）；**并借此发现 C# 删档在路径被目录占住时错报成功**（Java/Node 都报失败），已修正 | `platform/windows/tests/StorageBridgeContract/`、`platform/windows/StorageBridge.cs` |
| 收割器最后一步因 .tmp 目录不存在而崩（产物已写但退出码非 0） | 写前建目录；.tmp/ 加入 gitignore | `_dev/harvest-events.js` |
| 界面改动无法在命令行复现验证 | 新增浏览器视口探针（Playwright + 真实 index.html，375/1280 双视口，18 项断言 + 截图） | `_dev/ui-viewport-probe.js` |
| 全量回归 13 分钟且慢套件余量太小，一有并发就假失败 | 单套件超时 360s → 600s（monththeme 实测 298s，只剩 62s 余量）；回归自报每套件耗时；新增快档（跳过 15 个长周期生涯模拟套件 + 平台验收的 effect/source-balance），CPU 309s、墙钟约 90s，快 8 倍；worker 数按核数自适应 | `_dev/regression.js`、`docs/REGRESSION.md` |
| 已提交的语料包与当前源码重新收割结果不一致（393 行差异，几张模板归类包漂移） | 重收割并提交产物，order 未变（顺序锁校验通过）——随机流不受影响 | `L5-content/harvest/`、`L5-content/event-type-map.js` |

## 2026-12-12 现状订正（按 HEAD `2b8afcb` 核实）

本节只记录"现行代码与现行数字"，用于订正上文各轮留档与设计文档里的过期口径。核实方式：`bash _dev/fullregress.sh --fast`、`node platform/scripts/run-tests.js`、`node platform/scripts/sync-assets.js --check`。本节不改动任何代码。

### 现行数字（2026-12-12 实测）

| 项 | 现行值 | 来源 |
|---|---|---|
| 快档回归 | 38/38 通过（2 worker，超时 600s，套件 CPU 合计 497s） | `bash _dev/fullregress.sh --fast` |
| 全档回归 | 53 套件（52 个 `_dev` + 平台验收）；快档跳过 15 个长周期模拟 + 平台的 `effect` / `source-balance` | `_dev/regression.js` |
| 平台验收 | 88/88 | `node platform/scripts/run-tests.js` |
| 配置自检 | 21/21（独立探针自报 22/22，统计口径不同） | `_dev/check.js`、`platform/tests/independent-probe.js` |
| 内容结构 | 4633 张模板、4633 个唯一 ID、120901 个分层视图、0 个结构问题 | `_dev/lint.js` |
| 语料模板 | 3660 张 factFill 模板全部可渲染；973 张普通模板经 `corpus.render` 不抛异常 | `independent-probe` |
| 目录审计 | 4165 条 | `independent-probe` |
| 两端资源 | 同步 138 个，实际副本 SHA-256 与源文件、清单一致 | `sync-assets` |
| 红线扫描 | 扫描 132 个文件，机械红线 0 命中；语义类输出 44 个人工复核文件 | `content-scan` |
| 版本 | 0.75 / versionCode 17 | `version.json` |

### 口径订正

- **职级**：现行是 **13+1 级**（`L0-config/ranks.js`：`lv0` 科员 … `lv12` 正国家级、`lv13` 正国家级·主席；`lv12` 与 `lv13` 同为正国级、无晋升关系，主席不进晋升链；`minYearsChain = [2,2,1,2,3,3,5,3,5,3,5,5,null,null]`）。上文与 `docs/SYSTEM-AUDIT.md`、`docs/GLOBAL-SYSTEM-DESIGN.md` 里的"十二级"是 2026-12-09 之前的口径；`L3-runtime/save.js` 仍保留旧十二级存档的迁移路径。
- **月度名额**：现行是**八选四**（供给 `L2-services/supply.js` 的 `S.SLOTS = 8`，办理 `L4-view/view-events.js` 的 `EV.SLOTS = 4`；必办占名额，突发 `noSlot` 不占）。设计文档里的"6 选 3 / 六选三"是设计期口径。
- **引擎月推进顺序**（`L3-runtime/engine.js` 的 `E.nextMonth`）：`career.observe` → 日期推进与跨年 → `family.monthEnd` → 退休判定与 `yearEnd` → `decision.tick` → 排队降级择岗 → 审查触发 → `project.monthFinance` → `panel.derive` → 属性月度回归（`rep` / `sub` / `net` 每月向 `E.NEUTRAL_ATTR = 60` 回归 2%）→ `leader.tick` → 廉政风险漂移 → `salary.payMonth` → `asset.payMonth` → `expense.payMonth` → 人事窗口（1 月只计年限并清零年度计数，2~12 月按 `monthlyChance = 0.09` 掷骰）→ `refreshEvents`。
- **事件系统重构进度**（对照 `docs/event-system-refactor.md`）：第一步**基本完成**（`L5-content/corpus.js` 统一入口；`L2-services/instantiate.js` 仍保留槽位渲染与 `slotVals`）；第二步**已完成**（`L2-services/supply.js` 自 `generate.js` 抽出，只做"选谁"）；第三步**部分完成**（`L5-content/canon.js` 运行时 `ensure(s)` 补齐 `s.canon`，`L1-model/state.js` 的 `create()` 未内置该字段）。详见该文档「六、进度」一节。
- **任免文书**：`L2-services/appoint.js` 现为兼容外壳，真身在 `L5-content/appoint-docs.js`。
- **红线词表**：`platform/scripts/content-redlines.json` 默认只预置用户点名架空的两处，其余现实专名按裁定不入表；语义类只出人工复核清单。空词表视为配置失效。
- **随机数**：`L2-services/rng.js` 导出 `RNG` / `hash` / `derive` / `at` / `stream`；`stream(state, name)` 会把子流状态写回存档，玩法推进用它，展示类随机用 `at(seed, stream)`。

### 各文档中的过期数字

| 旧数 | 出现位置 | 现行 |
|---|---|---|
| 平台验收 61/61 | 本文、`docs/SYSTEM-CAUSALITY.md`、`docs/DECISION-PLAY.md`、`docs/UI-REDESIGN.md`、`docs/SYSTEM-AUDIT.md` | 88/88 |
| 全量回归 79/79、85 组 | 本文、`docs/SYSTEM-AUDIT.md` | 全档 53 套件；快档 38/38 |
| 模板 4695 / 4,607 | `docs/GLOBAL-SYSTEM-DESIGN.md`、`docs/UI-REDESIGN.md`、`DESIGN-UI.md`、`docs/FOUNDATION-MIGRATION.md` | 4633 |
| 两端资源 231 / 235 / 241 | `docs/SYSTEM-CAUSALITY.md`、`docs/GLOBAL-SYSTEM-DESIGN.md`、`DESIGN-UI.md` | 138 |

这些旧数是各自日期的留档记录，不改写；引用时以本节为准。

### 视图层职级门槛平移（2026-12-12 已修）

`L4-view/app.js` 原按旧十二级写 `(S.lv || 0) < 2` 作"副科级解锁"门槛；13+1 新建制里副科级是 `lv3`、`lv2` 是二级主任科员，导致部门面板、地方基本面、地方看板与治理页"项目·部门·地方"提前一级解锁（博士开局即 `lv2`）。已按"副科级解锁"的原意把七处门槛平移为 `lv < 3` / `lv >= 3`（部门面板、地方基本面、看板摘要行与入口、治理页头部提示、`unlocked` 判定、履职统计行），界面文案保持"副科级解锁"，注释同步注明平移原因。纯展示层门槛，不涉及结算与存档；`_dev/` 与 `platform/tests/` 无断言依赖该门槛。
