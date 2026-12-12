# 交接单 · 下次开盖即用

> 最后更新：2026-12-12（M1-4 收尾 + 524f178 补推）
> 分支：`refactor/m0`，与 `origin/refactor/m0` 无 ahead/behind，全部已推送。
> **开盖第一步**：`git branch --show-current` 确认是 `refactor/m0`，然后读本文件 + `MEMORY-refactor.md`。

---

## 一、到哪一步了

**M0 三批全部完成并推送；M1 已完成三刀（档案影子层 + 结局读档案 + 年度节点），M1-3 实证暂停。**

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

### M1 已完成（三刀，均已推送）

| 提交 | 内容 | 状态 |
|---|---|---|
| `5120beb` | M1-1 履职档案 `record.js` 落地（影子写入，`attrs` 行为零影响） | 已推送 |
| `b65f908` | M1-2 结局读档案——按用户拍板**口径 A**：`endingFor()` 第六/七档改读 `repBase + lifetime(rep)`，弃用即时 `attrs.rep`；老档无 `repBase` 回退原行为 | 已推送 |
| `1dd5049` | 中央政法委 6 局设定补入 `DESIGN-FOUNDATION.md` + 岗位池补名（`orgs.js.bureau`，影响入职投放/晋升岗位池） | 已推送 |
| `524f178` | M1-4 年度节点可感知——`record.annual` 层 + engine 两处注入 + backfill；用户口径无定时会议、不阻塞晋升 | 已推送 |

> M1-3（考核/晋升读点切档案投影）已实证暂停，详见第二节表格第 3 行。

**验证状态**：`fullregress` **81 通过 0 失败**；双端 **241 文件**同步；无临时文件残留。全量偶发失败已定性非回归（`_hero112-test` 单跑假失败，复跑 48/48；`redarchtest` 基线 worktree 同样超时）。

---

## 二、下一步（M1 内核替换 · 剩余 2 项 + M1-3 挂账）

> 真源：`REDESIGN.md:245`（M1 判据）、`REDESIGN.md:147-166`（5.2/5.4 节）、`refactor-config/MEMORY-refactor.md` 里程碑表。

| # | 事项 | 状态 | 判据/要点 |
|---|---|---|---|
| 1 | matter.js 编排器 + generate 挂新通道 | ✅ 批次3已完成 | 8 条链、三源生成、公平轮询已落地 |
| 2 | 结局输入切档案 | ✅ `b65f908` | 结局驱动已可验证 |
| 3 | 考核/晋升读点切档案投影 | ⏸ 暂停（实证不可行） | 量化探针 `_probe_record_promo.js`：档案读数(base+proj18)与 attrs 严重背离（net 40 vs 78），根因=账本记原始 delta、attrs 是边际递减裁剪后生效值，projection 无法复现 attrs。强行切会破坏晋升平衡。除非改账本记"实际生效 delta"（独立工程），否则不切。 |
| 4 | 年度节点可感知 | ✅ 引擎+档案层 `524f178`（已推送） | record.annual 层 + engine 两处注入（年度绩效定级写 appraisal、上级实际发起考核写 personnel）+ backfill 回填。用户口径：**无定时会议**，会议只是工具、该出现才出现、不阻塞晋升；不做固定周期节点。UI 展示（考核页签）归 M2。 |
| 5 | **theme-chain 三示范迁移** | ❌ 未做 | 存量 `theme-chain-*` 迁 Matter，同一事项×5格位×全阶段探针通过；开工前对照存量确认三示范的具体对象 |
| 6 | **节奏分层投放** | ❌ 未做 | 日常 / 机遇 / 危机 / 主线四层投放开关 |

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
| **M1 内核替换**（当前） | 剩余 #5/#6 两项 + M1-3 挂账 + AI 叙述待确认 | 同事项×5格位×全阶段探针通过；年度节点可感知；结局由档案驱动可验证 |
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
git log --oneline -4               # 应见 524f178 / 1dd5049 / b65f908 / 5120beb
bash _dev/fullregress.sh           # 应 81/0（约 7 分钟）
```

确认无误后：读 `MEMORY-refactor.md` 里程碑表 → 认领 M1 剩余项（#5 theme-chain 三示范迁移 / #6 节奏分层投放；M1-3 已挂账暂停），按「先拍板口径再动手」推进。
