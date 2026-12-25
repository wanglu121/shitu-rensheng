#!/usr/bin/env node
'use strict';
/* ============================================================================
 * _dev/panel-link-test.js —— 财政透明与面板联动账回归（2026-12-25）
 * 设计稿《事务简化与面板联动》第八节 + 第三四节，L2-services/panel.js：
 *   fiscalView 财政盘子派生/持久化、applyFiscal 决策入账与月封顶、
 *   endowmentTags 禀赋标签、tickMonth 财政月结与自然/决策分账、
 *   statBand 年主显+月副显与完成预算%。
 * 用法：node _dev/panel-link-test.js
 * ========================================================================== */
var assert = require('node:assert/strict');
var ST = require('./_loadall')();
var PN = ST.svc.panel;
var checks = 0;
function ok(v, msg) { assert.ok(v, msg); checks++; }
function eq(a, b, msg) { assert.strictEqual(a, b, msg); checks++; }
function near(a, b, eps, msg) {
  assert.ok(Math.abs(a - b) <= (eps || 1e-6),
    msg + '（实际 ' + a + '，期望 ' + b + '）');
  checks++;
}
function has(tags, t, msg) {
  ok(tags.indexOf(t) >= 0, (msg || '应含标签') + ' ' + t + '，实际 ' + tags);
}
function hasnt(tags, t, msg) {
  ok(tags.indexOf(t) < 0, (msg || '不应含标签') + ' ' + t + '，实际 ' + tags);
}

/* 县级盘子：年收入 120 亿、债务 81.6 亿（债务率 68%，设计稿例量级） */
function mkState(over) {
  var s = {
    seed: 42,
    date: { y: 1, m: 6 },
    stats: { months: 5 },
    post: { band: 'county', county: '临湖县', deptName: '临湖县人民政府',
      title: '县长', kind: 'chief' },
    panels: { gdp: 1500, budget: 120, pop: 55, env: 70, debt: 81.6,
      land: 30000, income: 3.2, landPrice: 18, finCost: 4.2 },
    core2: { projects: [], org: { pending: null, agendaQueue: null } }
  };
  Object.assign(s, over || {});
  return s;
}

/* ---- 1. fiscalView 初始化派生 ---- */
{
  var s = mkState();
  var f = PN.fiscalView(s);
  eq(f, s.fiscal, 'fiscalView 返回并持久化 s.fiscal');
  near(f.monthlyIncome, 10, 1e-9, '月收入=年收入/12');
  ok(f.monthlyExpense >= 8.8 && f.monthlyExpense <= 9.8,
    '月支出在月收入 88%-98%，实际 ' + f.monthlyExpense);
  near(f.monthlySurplus, f.monthlyIncome - f.monthlyExpense, 1e-9,
    '月结余=月收入-月支出');
  var months = f.balance / f.monthlySurplus;
  ok(months >= 6 && months <= 18,
    '余额=月结余*6~18 个月，实际 ' + months.toFixed(2) + ' 个月');
  near(f.debt, 81.6, 1e-9, '债务余额与 panels.debt 同步');
  near(f.debtRatio, 68, 1e-6, '债务率=债务/年收入%');
  near(f.yearIncome, 60, 1e-9, '6 月当年累计=6 个月收入（月初入库口径）');
  near(f.budgetTarget, 120, 1e-9, '年初预算=panels.budget');
  near(f.budgetPct, 50, 1e-9, '完成预算%=累计/年初预算');
  near(f.schedulePct, 50, 1e-9, '时序进度=6/12');
  near(f.budgetGapPct, 0, 1e-9, '完成-时序差');
  eq(f.deficit, false, '初始无赤字');
  /* 确定性：同种子同属地重派生一致，不随调用漂移 */
  var s2 = mkState();
  eq(PN.fiscalView(s2).balance, f.balance, '余额派生确定性（无 Math.random）');
  eq(PN.fiscalView(s), f, '已有 s.fiscal 读真值不重派生');
  /* panels.debt 被外部改动后同步 */
  s.panels.debt = 96;
  near(PN.fiscalView(s).debt, 96, 1e-9, '已有盘子债务随 panels.debt 同步');
  near(PN.fiscalView(s).debtRatio, 80, 1e-6, '债务率随之重算');
  eq(PN.fiscalView({}), null, '无 panels 返回 null');
  eq(PN.fiscalView(null), null, '空状态返回 null');
}

/* 支出比随债务率单调：债务率越高月支出占比越高，夹 88%-98% */
{
  function expenseRatioAt(debt) {
    var st = mkState();
    st.panels.debt = debt;
    return PN.fiscalView(st).expenseRatio;
  }
  var lo = expenseRatioAt(12);    /* 债务率 10% */
  var mid = expenseRatioAt(81.6); /* 68% */
  var hi = expenseRatioAt(240);   /* 200% */
  ok(lo >= 0.88 && hi <= 0.98, '支出比夹 88%-98%：' + lo + '/' + hi);
  ok(lo < mid && mid < hi, '支出比随债务率上升');
}

/* 跨年重置：当年累计清零、年初预算按当前 panels.budget */
{
  var s = mkState();
  PN.fiscalView(s);
  s.date = { y: 2, m: 1 };
  s.panels.budget = 132;
  var f = PN.fiscalView(s);
  eq(f.year, 2, '跨年 year 更新');
  near(f.yearIncome, 0, 1e-9, '跨年当年累计清零（等月结入库）');
  near(f.budgetTarget, 132, 1e-9, '跨年初预算重定');
}

/* 换属地不串账：旧盘子存回旧属地账，回来恢复 */
{
  var s = mkState();
  var f1 = PN.fiscalView(s);
  f1.balance = 7.77;
  s.post = { band: 'county', county: '望岳县',
    deptName: '望岳县人民政府', title: '县长', kind: 'chief' };
  s.panels.budget = 60; s.panels.debt = 30;
  var f2 = PN.fiscalView(s);
  ok(f2 !== f1 && f2.balance !== 7.77, '换属地新盘子不串旧余额');
  near(f2.monthlyIncome, 5, 1e-9, '新属地月收入按新盘子派生');
  s.post = { band: 'county', county: '临湖县',
    deptName: '临湖县人民政府', title: '县长', kind: 'chief' };
  s.panels.budget = 120; s.panels.debt = 81.6;
  near(PN.fiscalView(s).balance, 7.77, 1e-9, '回旧属地恢复旧盘子');
}

/* ---- 2. applyFiscal 决策入账 ---- */
{
  var s = mkState();
  var f = PN.fiscalView(s);
  var bal0 = f.balance;
  /* 立项示例：地块 -320 亩、债务 +1.2 亿、收入 -0.8%、首投扣余额 */
  var r = PN.applyFiscal(s, { deltaBalance: -3, deltaDebt: 1.2,
    deltaLand: -320, deltaBudgetPct: -0.8, source: '电子产业园立项' });
  near(f.balance, bal0 - 3, 1e-9, '余额按实际金额扣减');
  near(s.panels.debt, 82.8, 1e-9, '债务写回 panels.debt');
  near(f.debt, 82.8, 1e-9, 'fiscal.debt 同步');
  eq(s.panels.land, 29680, '地块按实际亩数扣减');
  near(s.panels.budget, 120 - 0.96, 1e-9, '收入效应写 panels.budget');
  near(f.yearIncome, 60 - 0.96, 1e-9, '收入效应写当年累计');
  near(f.budgetPct, (60 - 0.96) / 120 * 100, 1e-9, '完成预算% 随之下降');
  eq(r.capped, false, '未触封顶');
  near(r.budgetPct, -0.8, 1e-9, '返回实际入账百分点');
  /* 月变化账：自然/决策分开、带来源 */
  var led = s.panelMonthLedger;
  eq(led.length, 4, '四项效应各记一笔');
  led.forEach(function (e) {
    eq(e.month, '1-6', '账记当月');
    eq(e.natural, 0, '决策账 natural=0');
    eq(e.source, '电子产业园立项', '账带来源');
  });
  var sum = PN.monthLedgerSummary(s).byKey;
  near(sum.land.decision, -320, 1e-9, '汇总地块决策');
  near(sum.budget.decision, -0.96, 1e-9, '汇总收入决策（亿元）');
  near(sum.balance.decision, -3, 1e-9, '汇总余额决策');

  /* 单月收入效应累计封顶 ±1.5 个百分点 */
  var r2 = PN.applyFiscal(s, { deltaBudgetPct: -1.2, source: '追加减免' });
  eq(r2.capped, true, '累计超 -1.5 触封顶');
  near(r2.budgetPct, -0.7, 1e-9, '只入账到封顶线');
  var r3 = PN.applyFiscal(s, { deltaBudgetPct: -0.5, source: '再减' });
  near(r3.budgetPct, 0, 1e-9, '已到封顶线不再入账');
  eq(r3.capped, true, '封顶标记');
  /* 反向可回补到 +1.5 */
  var r4 = PN.applyFiscal(s, { deltaBudgetPct: 4, source: '增收' });
  near(r4.budgetPct, 3, 1e-9, '反向累计封顶 +1.5（-1.5→+1.5 共 3）');

  /* 债务/地块不得为负，按实际可扣量入账 */
  var r5 = PN.applyFiscal(s, { deltaLand: -999999, deltaDebt: -9999,
    source: '清仓' });
  eq(s.panels.land, 0, '地块夹到 0');
  eq(s.panels.debt, 0, '债务夹到 0');
  eq(r5.land, -29680, '返回实际地块变化');
  near(r5.debt, -82.8, 1e-9, '返回实际债务变化');

  /* 余额可为负并标赤字（月结时转债务） */
  PN.applyFiscal(s, { deltaBalance: -100, source: '大额首投' });
  ok(f.balance < 0, '余额允许为负待月结');
  eq(f.deficit, true, '余额为负标 deficit');
  eq(PN.applyFiscal({}, { deltaBalance: 1 }), null, '无 panels 返回 null');
}

/* 进月清旧月：新月 applyFiscal 清掉旧月账 */
{
  var s = mkState();
  PN.applyFiscal(s, { deltaLand: -100, source: '六月批地' });
  eq(s.panelMonthLedger.length, 1, '六月账一笔');
  s.date = { y: 1, m: 7 };
  PN.applyFiscal(s, { deltaLand: -50, source: '七月批地' });
  eq(s.panelMonthLedger.length, 1, '进月清旧月');
  eq(s.panelMonthLedger[0].month, '1-7', '只剩新月账');
  /* month 参数显式指定（数字月） */
  PN.applyFiscal(s, { deltaDebt: 1, month: 7, source: '显式月' });
  eq(s.panelMonthLedger[1].month, '1-7', 'month 数字按当年拼');
}

/* ---- 3. tickMonth 财政月结 + 自然漂移分账 ---- */
{
  var s = mkState();
  var f = PN.fiscalView(s); /* 6 月初始化，当月已计入累计 */
  var bal0 = f.balance, year0 = f.yearIncome;
  PN.applyFiscal(s, { deltaLand: -320, source: '六月立项' });
  s.date = { y: 1, m: 7 }; s.stats.months = 6;
  PN.tickMonth(s);
  ok(f.balance > bal0, '月结余入库余额增加');
  near(f.balance - bal0, f.monthlySurplus, 1e-9, '余额增量=月结余');
  near(f.yearIncome - year0, f.monthlyIncome, 1e-9, '当年累计加一个月收入');
  near(f.monthlyIncome, s.panels.budget / 12, 1e-9,
    '月收入按漂移后 panels.budget/12 更新');
  /* 账：旧月决策清掉，自然漂移记新月 */
  var sum = PN.monthLedgerSummary(s).byKey;
  ok(!sum.land, '旧月地块决策账已清');
  ok(sum.gdp && sum.gdp.natural !== 0, 'GDP 自然漂移入账');
  eq(sum.gdp.decision, 0, '自然账 decision=0');
  near(sum.balance.natural, f.monthlySurplus, 1e-9, '余额月结记自然账');
  ok(s.panelMonthLedger.every(function (e) { return e.month === '1-7'; }),
    '账只剩当月');
  /* 同月重复 tick 不重复结算（既有 lastTick 守卫） */
  var bal1 = f.balance;
  PN.tickMonth(s);
  eq(f.balance, bal1, '同月重复 tick 不重复月结');
  /* monthlyTick 别名同函数 */
  eq(PN.monthlyTick, PN.tickMonth, 'monthlyTick 为 tickMonth 别名');
}

/* 初始化当月 tick 不重复入库 */
{
  var s = mkState();
  s.date = { y: 1, m: 7 }; s.stats.months = 6;
  PN.tickMonth(s); /* fiscal 在 tick 内初始化，7 月已计入累计 */
  near(s.fiscal.yearIncome, s.fiscal.monthlyIncome * 7, 1e-6,
    'tick 内初始化不重复结算当月');
  s.date = { y: 1, m: 8 }; s.stats.months = 7;
  var y0 = s.fiscal.yearIncome;
  PN.tickMonth(s);
  near(s.fiscal.yearIncome - y0, s.fiscal.monthlyIncome, 1e-9,
    '次月正常入库一个月');
}

/* 赤字转债务：余额为负月结转 panels.debt 并标红 */
{
  var s = mkState();
  var f = PN.fiscalView(s);
  PN.applyFiscal(s, { deltaBalance: -(f.balance + 5), source: '超支首投' });
  ok(f.balance < 0 && f.deficit, '月结前余额为负标红');
  var debt0 = s.panels.debt;
  s.date = { y: 1, m: 7 }; s.stats.months = 6;
  PN.tickMonth(s);
  eq(f.balance, 0, '赤字转债务后余额归零');
  eq(f.deficit, true, 'deficit 标红保留');
  ok(f.deficitAmount > 0, 'deficitAmount 记转债务额');
  ok(s.panels.debt > debt0, '债务余额增加');
  var sum = PN.monthLedgerSummary(s).byKey;
  ok(sum.debt && sum.debt.natural > 0, '赤字转债务记自然账');
  ok(s.panelMonthLedger.some(function (e) {
    return e.source === '赤字转债务';
  }), '账带赤字转债务来源');
  /* 次月结余为正，赤字标记清除 */
  s.date = { y: 1, m: 8 }; s.stats.months = 7;
  PN.tickMonth(s);
  eq(f.deficit, false, '余额回正后 deficit 清除');
  ok(f.balance > 0, '余额恢复为正');
}

/* ---- 4. statBand 年主显 + 月副显 ---- */
{
  var s = mkState();
  PN.fiscalView(s);
  s.date = { y: 1, m: 7 }; s.stats.months = 6;
  PN.tickMonth(s);
  PN.applyFiscal(s, { deltaBudgetPct: -0.8, deltaDebt: 1.2,
    source: '立项' });
  var band = PN.statBand(s);
  eq(band.length, 4, 'statBand 仍四格');
  var byKey = {};
  band.forEach(function (c) { byKey[c.key] = c; });
  /* 旧字段兼容 */
  ['gdp', 'budget', 'pop', 'debtRatio'].forEach(function (k) {
    ok(byKey[k] && typeof byKey[k].value === 'number' && byKey[k].unit &&
      'delta' in byKey[k] && 'goodWhenUp' in byKey[k],
      '旧字段保留 ' + k);
  });
  /* 月副显拆分 */
  ok(byKey.gdp.naturalDelta !== 0, 'GDP 月副显自然部分');
  eq(byKey.gdp.decisionDelta, 0, 'GDP 无决策部分');
  near(byKey.gdp.monthDelta,
    byKey.gdp.naturalDelta + byKey.gdp.decisionDelta, 1e-9,
    'monthDelta=自然+决策');
  near(byKey.budget.decisionDelta, -s.fiscal.budgetTarget * 0.008, 1e-9,
    '财政收入决策部分（亿元）');
  ok(byKey.budget.decisionDeltaPct < 0, '决策部分百分比为负');
  near(byKey.debtRatio.decisionDelta,
    1.2 / s.panels.budget * 100, 1e-9, '债务率决策部分换算个百分点');
  /* 财政收入带完成预算% */
  near(byKey.budget.budgetPct, s.fiscal.budgetPct, 1e-9,
    '财政格带完成预算%');
  ok(typeof byKey.budget.yearIncome === 'number' &&
    typeof byKey.budget.budgetTarget === 'number' &&
    typeof byKey.budget.schedulePct === 'number',
    '财政格带累计/预算/时序');
  ok(byKey.budget.budgetGapPct < 0, '立项减收后完成进度落后时序');
}

/* ---- 5. endowmentTags 禀赋标签 ---- */
{
  /* 基线县：债务率 68%、环境 70、地块中位附近 → 无紧缺标签误报 */
  var s = mkState();
  var tags = PN.endowmentTags(s);
  hasnt(tags, '财政紧', '债务率 68% 不判财政紧');
  hasnt(tags, '环境承压');
  hasnt(tags, '项目在建', '无项目不误报');
  hasnt(tags, '空缺待补', '无空缺不误报');
  hasnt(tags, '人口外流', '无同比账不误报外流');
  ok(tags.length <= 10, '标签封顶 10');

  /* 财政紧：债务率 >80% */
  s = mkState(); s.panels.debt = 120;
  has(PN.endowmentTags(s), '财政紧', '债务率 100%');
  /* 财政紧：收入同比为负（年度账） */
  s = mkState();
  PN.placeLedger(s).annual.push({ y: 0, gdp: 1400, budget: 130,
    pop: 56, debt: 80, debtRatio: 61.5 });
  has(PN.endowmentTags(s), '财政紧', '收入同比为负');
  has(PN.endowmentTags(s), '人口外流', '人口同比为负');
  /* 地块紧：低于同层级中位 40%（县中位 34000，阈值 20400） */
  s = mkState(); s.panels.land = 15000;
  has(PN.endowmentTags(s), '地块紧');
  s.panels.land = 60000;
  has(PN.endowmentTags(s), '地块充裕');
  hasnt(PN.endowmentTags(s), '地块紧');
  /* 环境承压 / 优良 */
  s = mkState(); s.panels.env = 50;
  has(PN.endowmentTags(s), '环境承压');
  s.panels.env = 85;
  has(PN.endowmentTags(s), '环境优良');
  /* 项目在建：core2.projects active；operating 不算在建 */
  s = mkState();
  s.core2.projects = [{ id: 'p1', status: 'operating' }];
  hasnt(PN.endowmentTags(s), '项目在建', '运营期不算在建');
  s.core2.projects = [{ id: 'p1', status: 'active' }];
  has(PN.endowmentTags(s), '项目在建');
  /* s.projects 形状兼容 */
  s = mkState(); delete s.core2;
  s.projects = [{ id: 'p2', status: 'active' }];
  has(PN.endowmentTags(s), '项目在建', 's.projects 兼容');
  /* 空缺待补：org.pending / agendaQueue */
  s = mkState();
  s.core2.org.pending = { post: '财政局局长' };
  has(PN.endowmentTags(s), '空缺待补');
  s = mkState();
  s.core2.org.agendaQueue = { seq: 1 };
  has(PN.endowmentTags(s), '空缺待补', 'agendaQueue 兼容');
  /* 财政宽裕：债务率低 + 收入同比非负 */
  s = mkState(); s.panels.debt = 30;
  PN.placeLedger(s).annual.push({ y: 0, gdp: 1400, budget: 115,
    pop: 54, debt: 28, debtRatio: 24.3 });
  tags = PN.endowmentTags(s);
  has(tags, '财政宽裕');
  has(tags, '人口流入', '人口同比 >1%');
  hasnt(tags, '财政紧');
  /* 缺数据不误报 */
  eq(PN.endowmentTags({}).length, 0, '无 panels 返回空数组');
  eq(PN.endowmentTags(null).length, 0, '空状态返回空数组');
}

console.log('panel-link-test: ' + checks + ' checks passed');
