# -*- coding: utf-8 -*-
import io

SEC = u"""
---

## v0.14：m10955 三条 + 名额兜底 + 派生口径（已全部落地）

### ① 重开按钮无效（必须刷新才算重开）

- 现象：点「重开」后仍是上一局的职级/事件，只有刷新页面才会换世界。
- 根因：`L4-view/app.js` 的重开处理器调 `engine.newRun(0)`，而 `L3-runtime/engine.js` 里
  `if (!seed && seed !== 0) seed = Date.now() ...` —— 传 `0` 会被当成「调用方指定了种子 0」而**保留**。
- 改法：重开改调无参 `newRun()`；顺手清 `.cfg-panel`、toast，`scrollTo(0,0)` 后重走 `openStart()`。
- 验收：连调两次 `E.newRun()` → seed `383275906` / `383275911`，`sameWorld=false`。

### ② 开局部门事务不匹配（县市场监管局财务股出预算/审判的事）

- 排除了映射问题：`DP.byDept('县市场监督管理局财务股')` 五个写法全返回 `samr`，`lineKeyOfDept` 同理。
- 真因：`E.newRun` 末尾已经按 `EN.roll` **第一次**摇到的部门把本月 6 件事投好了；
  `EN.reroll` / `EN.accept` 换岗只改 `s.post`，既不 purge 池也不重建 `monthEvents`。
- 改法（`L2-services/entry.js`）：
  - `EN.roll` 记 `entry.line`；
  - 新增 `resyncLine(s)`：`gen.purge(s)` → `s.pool=[]` → `s.monthEvents=null` → `E.refreshEvents(s)`；
  - `EN.reroll` 检测条线变化即调；`EN.accept` 用 `I.lineOf(s)` **现算**兜底
    （调试钩子直接改 `post` 时 `s.post.line` 可能为空，只读它会漏触发）。
- 验收：`_dev/repro_open.js`（种子 2026、县市场监管局·财务股、lv0、每月办 3 件）12 个月串味 **0**。
  「串味命中 14」是**探针误报**：旧判据 `KW = /预算|审判|检察|法院|判决|立案|财政/` 里的「立案」本来就是
  市场监管执法本行用语，现在改按条线判据（`line !== I.lineOf(s) && line !== 'dept' && line !== 'gov' && line !== 'derive'`）。

### ③ 模板 / 语料 / 实例：重复感与缺件

- **(A) 库存不足**：`_dev/_linecount.js` 实测 654 张里，16 条条线的 lv0 可推模板（`phase ∈ {1,4,5,7}` 且 `roles` 含 `'C'`）
  只有 5 张，`P.COOL=2` 下同一批每两个月整批轮转一遍。
  → 新增 `L5-content/lines/thin-more2~5.js`（每文件 8 条线 ×4 张，共 **128 张**），
  16 条主薄线 lv0 由 10 → **14 张**，全库 **830 张 / 36 条线**。
- **(B) 补库文件其实一张都没进库**：`L5-content/lines/index.js` 的 `C.addTemplates(list, lineKey)` 在
  `list[0]` 没有 `line` 字段时直接 `throw new Error('addTemplates 无法确定所属条线')`，
  早先的 `thin-more.js` 整文件加载即抛错；而探针的 `try{ ... }catch(e){}` 把异常吞了，表面看是「新模板不生效」。
  → 改局部数组 `var MORE = [...]` + `MORE.forEach` 按 id 前缀补 `t.line`，再 `ST.content.addTemplates(MORE)`。
  **教训：`try{load}catch(e){}` 这种加载器会吞掉注册错误，凡新增内容文件必须另跑 `_dev/_linecount.js` 核对张数。**
- **(C) 语料槽与句式错配**：`L0-config/slot.js` 的 12 个领域簇词表是抽象领域词
  （`supply` 有「社有资产保值增值」，`statistics` 有「普查专项经费」），被塞进「N 件 / 举报 XX 小作坊」这类计数句，
  渲染出「立案普查专项经费件」「举报社有资产保值增值小作坊」。
  → `_dev/_fixslots.py` + `_fixslots2.py`（按「旧子串必须命中且仅命中 1 次」断言替换）改写 **21 处**：
  数字一律写死中文数词（三件/十七家/七个街道/四十三个图斑/一百三十七件/两百多个零售户/四十六条线索/十四人），
  「本县报表」语境的 `{place}` 改 `{kind:'place'}` 或写死；`{money}元` → `{money}`（`I.fmtWan` 自带单位，
  原来渲染成「12.4万元元」）；`{days} 天内` → `{days}内`（`case 'days'` 返回值已带「个工作日」）。
  新增静态体检 `_dev/_slotaudit.py`（扫 `{slot}` 紧跟计数词、且该槽声明为 `kind:'word'/'words'`），现只剩 1 处误报。
- **(D) 通用事务封顶**：`generate.js` 加 `genCap(n)=max(1,min(2,floor(n*0.4)))`，
  `G.refill` 按 `ownWant=min(need,max(1,ceil(need*0.7)))` 先抽本线，`pickFromPool` 把超配额的通用卡换成本线候补。

### 名额兜底（差 1~2 件时不再空着）

`G.monthly` 的补位段各步都可能凑不满 6 件，而最后一道「零件事保险」只在**一件都没有**时触发。
→ 末尾加兜底：`filled = items.filter(x => x && !x.incident).length`，不足 `G.SLOTS` 时从 `s.pool` 里按
`P_lastOf` 升序挑「未露面、不违反连月硬禁、可推」的旧事补进去（突发 `incident` 不占名额）。
repro 的 m15 / m19 两个 5 件月份因此消失，m13–m24 每月 ≥6 件（m24 为 7 件，含不占名额的突发）。

### 派生事件口径修正（14 个月 0 条 → 16 条）

- 旧口径：恶化值只在「上月露过面又被放下」时 +1，内容库扩到 830 张后池子周转太快，`decay` 到不了 `G.DERIVE_AT=4`。
  → 改成「上过台面之后，留在池里每过一个月都计一格搁置」（`else if (it.seen) { it.decay+1; ... }`，
  并在 `items` 里 `it.seen++`）。依据 3.5.12：「久拖未办」是**挂账时长**，不是露面次数。
- `G.pickDerive` 加 `P.wasLast` 硬判：上月刚露面的派生模板一律排除，**排不到本月就不派生**（返回 null）。
- 派生段：`if (!dtpl) { it.decay = G.DERIVE_AT; return; }`、`tplId: dtpl.id` ——
  **绝不把原模板再端一遍冒充「后续」**，那正是「同一模板连出两个月」的来源。
- 验收：`_dev/_probe_fix.js` 全绿 —— 14 个月 84 件、派生 16 条全部 `drv.*`、连出两个月 **0**、隔一月再出 **0**。

### 回归（v0.14）

`check`（17/17）、`lint`（0 问题）、`smoke`、`reqtest`（必办 3 / 剩余名额 0）、`duprate`（同月重复 0/13680，3 月窗口最大 2）、
`inctest`（每年 ≤3、不占名额）、`linetest`（8 个月 42 件 `{"edu":24,"dept":18}`）、`moneytest`、`offertest`、`appointtest`、
`paneltest`、`entrytest`、`chaincheck`、`pooltest`（存档 8.7 KB）、`perftest`、`_linecheck`、`_crossline`（549 事件异常 0）、
`projlink`（19 项）、`paneldelta`（内务比值 0.15）、`famcourt`（28 项）、`assettest`（59 项）、`exectest`（46 项）
—— **22 个脚本全部 exit 0**。

回归时踩到的三处「只有新代码才会炸」的地方，一并记下：

1. `L2-services/entry.js` 的 `resyncLine` 写 `var E = ST.rt.engine;`，而 `entrytest` 只加载到 `entry`、没有 `ST.rt`
   → 改成 `ST.rt && ST.rt.engine`（**测试脚本里的可选依赖一律写成 `ST.xxx && ST.xxx.yyy`**）。
2. `_dev/reqtest.js` 的条线清单没有 `derive`，`G.pickDerive` 拿不到模板返回 null，派生段「本月不派生」之后
   必办事件一件都产不出来 → 清单补 `'derive'`。
3. `_dev/_crossline.js` 的合法例外写的是 `line === 'drv'`，而 derive 线模板的 `line` 值是 `'derive'` → 判为串味 3 处。

DOM 实测（headless `--dump-dom`）：开局页 15,100 字节，23 个 `name-chip`、6 个 `evc-title`、6 个 `evc-sum`（本月 6 件已渲染）。
"""

p = 'OPEN-ITEMS.md'
s = io.open(p, encoding='utf-8').read()
if 'v0.14：m10955 三条' in s:
    raise SystemExit('already appended')
io.open(p, 'w', encoding='utf-8', newline='\n').write(s.rstrip('\n') + '\n' + SEC)
print('ok lines=', len(io.open(p, encoding='utf-8').read().splitlines()))
