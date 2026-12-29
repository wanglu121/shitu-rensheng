# 测试问题清单（2026-12-29 晚，c89d952）

测试侧（灵光）对 93e7ccc..c89d952 共 8 提交跑完全量回归：50/56 套件、330/356 检查。
6 个未过项逐一定性如下，按「断言过期 / 真问题 / 待确认」分档。

## 一、断言过期（代码按 wang 裁定改的，测试没跟上，测试侧可自行更新）

### 1. event-adaptation-test：县长/镇长场景件座位池（3 项断言）
- 断言（2026-12-25 写入）：县长=teams-county，镇长=shared,township。
- 本批 matter-scene.js 改动注释明写「座位池 shared 扩围（2026-12-29 wang 分层降重复）：乡镇/街道并县级同角色 shared」。
- 定性：设计变更后旧断言未更新。测试侧将按新口径改断言；如扩围范围与 wang 意图有出入请指出。

### 2. foundation-system-test：county 正职席头衔
- 断言期望 chief 席为 ['局长/chief','负责人/chief']，实际 ['局长/chief','总经理/chief']。
- 「总经理」头衔出自 951edee（人事逐级频次+电力烟草挂载，wang批准）。
- 定性：倾向有意改动、测试未跟上；但与 12-23 wang 裁定的头衔口径（供电副职称副总经理、正职为负责人）存在出入，**请 muse 确认一句**：正职「负责人」改「总经理」是否本意。确认后测试侧改断言。

## 二、真问题（需要 muse 修）

### 3. residue-cleanup-validation：premier 会议选项最高频 183
- 校验要求会议选项最高频降下来；chairman 此前 51，本轮 premier 实测 183，比之前更高。
- 定性：内容重复度真实超标，非断言问题。

### 4. content-scan：15 处「政协」机械命中
- 位置：L5-content/scene-fin / scene-health / scene-hrss / scene-justice / scene-mca / scene-tech / scene-transport 七个语料文件（12-27 起原样保留）。
- 定性：现实机构名入源，需改架空表述。

## 三、待确认（倾向真问题，请 muse 定性）

### 5. post-value-validation：同含金量跨线差 3.93（阈值 2.1）
- 36 线同档位（level）成就账本 spread=3.93：min gov 38，max superv 149.2，median 66。
- 疑似近期机制批（人事逐级频次 / 电力烟草挂载 / 企业烟草分盘）把线间平衡打歪。**请确认**：监督线是否故意重调过权重；若非本意需回平衡。

### 6. org-play-test：主官人事议题未挂进会议事项
- 断言出自 c0b3689（纵向组织玩法改走会议议题）：county-party-secretary 议程中应存在 isMeetingMatter 的 org 议题、attachedTo='existing-meeting'。
- 挂在 951edee/951edee 所在「链条会议」机制批之后。**请确认**：是链条会议改了挂法（设计如此）还是改挂了（回归）。测试侧未验到实锤，不下结论。

---
测试工作树保留在 wt-aoc（c89d952），复测随时可跑。按「打包前须修完已知问题」约定，v0.89 打包继续暂停。
