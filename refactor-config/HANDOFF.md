# 交接单 · 下次开盖即用

> 最后更新：2026-12-12（M1 #5 提交 59d687a + #6 代码完成）
> 分支：`refactor/m0`；#5 提交 `59d687a` 本地 ahead 1（推送待用户发话，与打包一起），#6 代码+探针+守门绿待提交。
> **开盖第一步**：`git branch --show-current` 确认是 `refactor/m0`，然后读本文件 + `MEMORY-refactor.md`。

---

## 一、到哪一步了

**M0 三批全部完成并推送；M1 内核替换的六项主体已全部落地（档案影子层 / 结局读档案 / 年度节点 / theme-chain 三示范迁移 / 节奏分层投放 + 中央政法委设定），M1-3 实证暂停。**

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

> M1-3（考核/晋升读点切档案投影）已实证暂停，详见第二节表格第 3 行。
> M1-5 `59d687a`（theme-chain 三示范迁 Matter：land/meeting 新链 + budget 并入，本地 ahead 1 未推）；M1-6（节奏分层投放，代码完成待提交）：L0 `rhythm.js` 四层分类 + L2 `rhythm.js` 月结统计 `s.rhythmLog`，**描述性分类+可观测、不改抽卡权重/rng/卡数**（守反模式5）。探针 `_probe_theme_matter` / `_probe_rhythm` 全绿。

**验证状态**：双端 **245 文件**同步 identical；#5 专项 `_probe_theme_matter`、_probe_matter/multimatter/mattersettle、themetest 168 / varianttest 46 / linktest 26 全绿；#6 `_probe_rhythm` 全绿、守门 perftest/savetest 57/entrytest/lint/check 21 全绿。全量回归偶发失败已定性非回归：`redarchtest`（超时，单跑 580s EXIT=0）、`run-tests.js`（并发，单跑 48/48 EXIT=0）；`_hero112-test` 亦曾单跑假失败。

---

## 二、下一步（M1 主体已完成 · 收尾 + M1-3 挂账）

> 真源：`REDESIGN.md:245`（M1 判据）、`REDESIGN.md:147-166`（5.2/5.4 节）、`refactor-config/MEMORY-refactor.md` 里程碑表。

| # | 事项 | 状态 | 判据/要点 |
|---|---|---|---|
| 1 | matter.js 编排器 + generate 挂新通道 | ✅ 批次3已完成 | 8 条链、三源生成、公平轮询已落地 |
| 2 | 结局输入切档案 | ✅ `b65f908` | 结局驱动已可验证 |
| 3 | 考核/晋升读点切档案投影 | ⏸ 暂停（实证不可行） | 量化探针 `_probe_record_promo.js`：档案读数(base+proj18)与 attrs 严重背离（net 40 vs 78），根因=账本记原始 delta、attrs 是边际递减裁剪后生效值，projection 无法复现 attrs。强行切会破坏晋升平衡。除非改账本记"实际生效 delta"（独立工程），否则不切。 |
| 4 | 年度节点可感知 | ✅ 引擎+档案层 `524f178`（已推送） | record.annual 层 + engine 两处注入（年度绩效定级写 appraisal、上级实际发起考核写 personnel）+ backfill 回填。用户口径：**无定时会议**，会议只是工具、该出现才出现、不阻塞晋升；不做固定周期节点。UI 展示（考核页签）归 M2。 |
| 5 | theme-chain 三示范迁移 | ✅ `59d687a`（本地未推） | land/meeting 各建 Matter（slices.ref 指向 theme 模板、内容零重写、旧模板保留）；预算主题并入既有 budget-cycle 增补 8 切面，不新建第二链；两源生成挂既有信号。`_probe_theme_matter` 全绿（×5格位×全阶段） |
| 6 | 节奏分层投放 | ✅ 代码+探针+守门绿（待提交） | 日常/机遇/危机/主线四层**描述性分类+可观测**（L0 rhythm.js 派生 + L2 月结 `s.rhythmLog`）；不改抽卡权重/rng/卡数。实测分布 日常80%/机遇13%/主线6%/危机~1%，危机月5.7%（蛰伏为常态），呼吸感是系统自然长出的非配额强拉 |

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
| **M1 内核替换**（主体完成，当前收尾） | #5/#6 已落地 + M1-3 挂账 + AI 叙述（挂账 B）待确认 | 同事项×5格位×全阶段探针通过 ✅；年度节点可感知 ✅；结局由档案驱动可验证 ✅；四层节奏可观测 ✅ |
| **M2** 工作台 UI（桌面） | vm 投影 + 组件层 + 五页签新壳；旧 UI 保留回退开关 | 桌面端整局在新 UI 玩通 |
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
git log --oneline -4               # 应见 59d687a(#5) / 524f178 / 1dd5049 / b65f908；#6 待提交
bash _dev/fullregress.sh           # 全绿约 80/0（约 20 分钟）；redarchtest/run-tests 偶发超时/并发误报，失败项单跑复核
```

确认无误后：读 `MEMORY-refactor.md` 里程碑表 → M1 主体已完成，下一步可选：① #5/#6 提交并推送（待用户发话，与打包一起）；② 挂账 B「结局 AI 叙述」确认是否做；③ M1-3 重启需先完成「账本记实际生效 delta」独立工程；④ 评估进入 M2 工作台 UI（桌面）。按「先拍板口径再动手」推进。
