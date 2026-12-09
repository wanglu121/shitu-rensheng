# 交接单 · 下次开盖即用

> 最后更新：2026-12-05 04:45（跨 2026-12-04 → 12-05 通宵会话）
> 以下为 `refactor/m0` 当时的交接记录。当前分支的实现与验收见 [新建制迁移复核](../docs/FOUNDATION-MIGRATION.md)，继续在自己的当前分支工作。
>
> 记录时分支：`refactor/m0`，批次 1 末提交信息「refactor(config): 批次1c ...」（记录时 HEAD=`7f268ce`）。
> **开盖第一步**：`git branch --show-current` 确认是 `refactor/m0`，然后读本文件 + `MEMORY-refactor.md`。

---

## 一、到哪一步了

**M0 批次 1「配置数据层」全部完成并已推送**（1a → 1b → 1c 三次原子提交）。

| 提交 | 内容 | 状态 |
|---|---|---|
| `0a6f369` | 护栏重建 MEMORY-refactor.md + FOUNDATION 退役词表 | 已推送 |
| `d282956` | 1a 经济层级键 `ministry→central`（只改名） | 已推送（本夜补推） |
| `90cf98a` | 1b 学历年龄绑定 + 出身护栏 | 已推送（本夜补推） |
| `7f268ce` | 1c lv 全库平移 + band `national→central` + 高配常务专名（56 文件） | 已推送 |

**tag**：`m0-baseline`（绿基线）、`m0-start-batch1`、`m0-start-batch1c`、`m0-batch1-complete`（批次 1 完成）。

**验证状态**：`fullregress` **81 通过 0 失败**；`sync-assets` 230 文件双端 identical；无临时文件残留。

### 批次 1c 具体落地（已冻结，勿再改）
- 职级 12→13+1 级；年限链 `[2,2,1,2,3,3,5,3,5,3,5,5,null,null]`；退休正部 66。
- band token `national→central`：**只改英文技术标识**，中文机关名（民政部/最高人民法院等）不动——用户 1c-c 明确"按语境"。
- 老档兼容：`save.prepare()` 递归映射 band `national→central`，覆盖 post/pending/候选。
- 1a 遗留 bug 收口：`asset.js` 房价 central 固定 T2（实测三档地区恒 178）。
- 公安 exec 专名：`SYSTEM_OVERRIDE` 由死表变为真消费，中央取**「常务副部长(正部长级)」**（用户定稿措辞），refresh 保留专名。
- 发改错名清零：全仓「发改局长」0 命中——发改＝政府序列委员会建制，正职**主任**、副职**副主任**，禁止叫局长（用户三令五申，血泪教训）。
- score：lv2 单独标定（取相邻档中间值）；`competition.k0` 0.25→0.30 温和调平。
- 测试旧 lv 断言全量平移；peopletest/m18906test 探针加载补齐。

---

## 二、下一步（M0 批次 2「系统池口层」）

> 真源：`refactor-config/MEMORY-refactor.md` 里程碑表 + `DESIGN-FOUNDATION.md` F2.1。

批次 2 范围：
1. **sysOf 8→5 取值**：`committee/gov/court/procuratorate/npc`，退役 `police/disc/supervisory`（公安归 gov、纪委+监察院归 committee）。
2. **poolClass 五口 45/30/12/10/3**：gov45% / party30% / legal12%（法检半合并）/ disc10% / npc3%（原 8% 削弱）。**池口需额外看机关名拆 disc，不能只从 sysOf 派生**；池口只改抽样不改任免主体。
3. **E 班子称谓**：canonical 统一，政法委称谓（政法部·部长→政法委员会·书记/副书记，七处联动，注意 title 正则拦截范围）。

守门 suites：`appointtest/systemtest/offertest/fieldtest/syspooltest` + sysGate 五口探针 + 条线硬闸探针 + 全量回归。

**动手前必须**：先跑绿基线对照、确认口径、逐项提交（参照批次 1 的三步拆法）。用户红线"先拍板口径再动手，不擅自定比例"。

---

## 三、遗留挂账（用户已拍板归属，别混进批次 2）

全部登记在 `MEMORY-refactor.md` 里程碑表下方「挂账」区，带文件行号与真源出处：

| # | 事项 | 归属 | 要点 |
|---|---|---|---|
| 1 | 机关名统一「国家监察院」 | **M3 建制梳理** | `posts.js:794`/`appoint.js:251` 仍「最高监察院」，FOUNDATION F4 已定「国家监察院」；`FOUNDATION.md:1123`「国家监委」现实词要改 |
| 2 | sysPosts 补 party exec 岗 | **M3 建制梳理** | `posts.js:826-844` 党委部门只生成 chief+deputy 漏 exec；四级实测 exec 岗仅法检监 3 个，组织/宣传/统战/办公厅常务岗 0 个。补岗属玩法层，与 1c 无关 |
| 3 | 结局盖棺定论走 AI 运行层 | **M1** | 用户要"小说性质、结合一生、每人不一样"的结局评价。DESIGN-AI.md:65 已定架构：读档案→AI 叙述→只进 UI，判档仍走引擎、降级回 ending.js 文本；:131 M0 不实现。档案字段已齐，不为 AI 造数据；守补丁 C 不把失败包装成安慰 |
| 4 | A 高层可达概率 | **已完成（1c）** | k0 0.25→0.30 |

**注意口径冲突**：挂账里的"M3"是用户对话中指的**建制层梳理**，但 `MEMORY-refactor.md` 里程碑表里的 M3 是"移动端"。已在该文件注明。若用户后续说"M3"，先确认指哪个。

---

## 四、本夜关键决策与教训（避免重犯）

1. **发改主任**：政府序列委员会（发改/卫健/市场监管等）正职主任、副职副主任，绝不写"发改局长"。已在测试构造/注释/日志全仓清零。
2. **band 改名按语境**：只改英文 token，中文机关名不动（"民政部"不可能叫"中央民政部"）。
3. **SYSTEM_OVERRIDE 是死表**：本夜才发现全仓只定义未消费——"真源定义了却落不到岗位"是隐蔽缺口。遇到"设定有、游戏里没有"的岗位，先查真源表是否被消费。
4. **晋升概率真瓶颈是 competition，不是 base/cap**：实测各档 p 最高 0.16，远未撞 0.85 封顶；curve 从基层 0.27 跌到副厅→正厅 0.066。设计者明确"调平只动 k0 不动 curve"。
5. **30 年模拟 ≠ 整局**：30 年（52 岁）够不到国家级（副国 56 岁、正国 61 岁），必须用整局玩到退休验证可达性。
6. **探针三坑（本夜全踩一遍）**：①`play()` 漏传 mode 参数→全 lv=0；②`_loadall.js` 缺模块→CFG undefined；③Python 的 `/tmp` 与 Git Bash 不一致。**探针报大 bug 先怀疑探针构造**；可信做法＝复制 `_dev/balance.js` 的加载段与 play 函数本体，只改末尾输出。
7. **推送状态记忆有误**：本夜前记忆称 1a/1b 已推送，实际 `[ahead 2]`——1a/1b 只在本地。教训：推送前必看 `git status -sb` 的 ahead/behind，别信记忆。

---

## 五、开盖检查清单

```bash
cd "D:/AI/WorkSpace/WorkBuddy WorkSpace/shitu-rensheng"
git branch --show-current          # 必须 refactor/m0
git status -sb                     # 必须无 ahead/behind、无未跟踪
git log --oneline -4               # 应见 批次1c 提交 + HANDOFF 提交
bash _dev/fullregress.sh           # 应 81/0（约 7 分钟）
```

确认无误后：读 `MEMORY-refactor.md` 里程碑表 → 认领批次 2，按"先拍板口径再动手"推进。
