# M2-6 模板变体补厚 —— 协作契约（4 位写手共用）

## 任务
给四条线的事件模板「补变体」，目标是降低重复感。实测：每局玩家只碰到约 18 种模板（因为一个职级一个角色位能推的格子很少）。要把它拉到 35+，唯一办法是**每个格子多几个变体**。

## 你的写域（4 人各认领一行，互不重叠）
- gov   → `仕途人生/L5-content/lines/gov.js` + `gov-inner.js`
- fin   → `仕途人生/L5-content/lines/fin.js`
- dev   → `仕途人生/L5-content/lines/dev.js`
- pub   → `仕途人生/L5-content/lines/pub.js`

只改你认领的文件，**不要动其它任何文件**。

## 合法格子（19 格，角色位 × 阶段）
- C（经办）：C1、C4、C5、C7
- D（分管副职）：D1、D2、D4、D5、D6
- E（常务副职）：E2、E3、E5、E7
- M（政府/行政正职）：M3、M5、M6
- P（委员会主席）：P2、P3、P6

## 目标数量（每格 = 该行内该格子的模板数，含已存在的）
- C1/C4/C5/C7 每格 ≥ 4
- D1/D2/D4/D5/D6 每格 ≥ 4
- E2/E3/E5/E7 每格 ≥ 3
- M3/M5/M6 每格 ≥ 3
- P2/P3/P6 每格 ≥ 3

先看现有每格数量（`node _dev/lint.js` 会打印），只补不足的格子。

## 模板 schema（严格照抄，不要发明新字段）
```js
{
  id: 'fin.C4.b',        // 行前缀.角色位.阶段.变体字母（a 已被占用则用 b/c/d…，绝不重复）
  phase: 4, roles: ['C'], size: 0.5, cluster: 'urban',
  source: 'bureau',      // 五选一：bureau 上级下发 / people 民生诉求 / cross 跨部门转交 / incident 突发事件 / key 重点事项
  decay: false,          // 会恶化的才 true（如超期、缺口、舆情）
  flags: { overreach: false, corrupt: false, frontline: false },
  title: '……',           // 一句能看懂是什么事
  body: '……',            // 两三句，写清「谁、要什么、卡在哪」
  slots: { x: { kind: '…' } },   // 占位符必须先在此声明
  opts: [ /* 3~4 个选项，必须同时含好档(great/good)与差档(poor/pass) */
    { tier: 'great', mods: {}, text: '……' },
    { tier: 'good',  mods: {}, text: '……' },
    { tier: 'pass',  mods: {}, text: '……' },
    { tier: 'poor',  mods: {}, text: '……' }
  ]
}
```
- 合法槽 kind：`word / dept / external / org / person / cadre / place / money / days / project`
- `external` = 外部协作部门（真实名字），`dept` = 协作方（也走真实部门），`place` = 地点，`money` = 金额，`days` = 期限
- 标题/正文/选项里的每个 `{xx}` 都必须在 `slots` 里声明，否则 lint 报错
- 12 个合法 cluster key：`agri_water / transport / commerce_soe / tech / livelihood / justice / culture / urban / supply / archive / office_affairs / statistics`
- 内务事件：`scope:'internal'`、size 一律 0.5、cluster 用 `office_affairs`
- `size>=1.5` 不得只挂 C（科员权限不够）；涉腐不得只挂 C；带 `overreach/corrupt` 的 mods 必须同时把 `flags` 置 true

## 每行的味道（写的时候要像这一行的人）
- gov 政府综合：材料、会务、督办、信访、协调、应急值守
- fin 财政：钱怎么出、出在哪个科目、谁先谁后、债务、采购、绩效
- dev 发改：项目、规划、概算、招标、价格、信用、储备粮
- pub 公安：案件、案卷、治安、交通、网安、督察、监所、警务保障

## 写完后必做
1. 追加到你的文件里（在现有 `addTemplates([...])` 数组里加对象，别新建 defineLine）
2. `node _dev/lint.js` —— 必须「全绿（0 问题）」，且你的行每格达标
3. 回报：新增了几张、现在每格数量、lint 是否全绿

## 硬规矩
- 模板里**不写任何结算数值**（不写 +5 政绩之类），只写语义
- 不要改 `L0-config`、`L2-services`、`L4-view` 任何文件
- 不要删改已有模板，只追加
- id 必须唯一，重复会被 lint 判错
