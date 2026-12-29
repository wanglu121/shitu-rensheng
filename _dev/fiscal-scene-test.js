#!/usr/bin/env node
'use strict';
/* ============================================================================
 * _dev/fiscal-scene-test.js —— 财政动态写入机制回归（2026-12-29
 * wang 批准系数：统筹占比 0.8%–1.2%、股室×0.25、分管×2.4）
 * 1. PN.deptPoolView：占比区间/确定性/同部门同盘/三档财力等比；
 * 2. MC.fillScene 财政占位：县财力 10/20/30 亿渲染等比、比例
 *    闭合、无残留、fiscalAbs 槽位与上屏数一致；
 * 3. 格式：≥1 亿一位小数亿元、<1 亿万元整数、债务率整数%、
 *    余额 0 不崩；无 state 按县 20 亿兜底；
 * 4. 扣盘标注解析 + flushPanelQueue 真扣余额（与 investAbs 同路）；
 * 5. ensureSceneSupply 集成：state 传入、matter.fiscalAbs 挂账、
 *    选项 panelEffect.fiscalAbs 算定、定案真扣。
 * 用法：node _dev/fiscal-scene-test.js
 * ========================================================================== */
var assert = require('node:assert/strict');
var checks = 0;
function ok(v, msg) { assert.ok(v, msg); checks++; }
function eq(a, b, msg) { assert.strictEqual(a, b, msg); checks++; }
function near(a, b, eps, msg) {
  assert.ok(Math.abs(a - b) <= eps,
    msg + '（实际 ' + a + '，期望 ' + b + '±' + eps + '）');
  checks++;
}

var loaded = require('./_loadbrowser.js')({ skipBoot: true });
var ST = loaded.ST;
var MC = ST.svc.matterCore, PN = ST.svc.panel;

function mkState(budgetYi, over) {
  var core = MC.init({});
  core.seed = 42; core.playerName = '测试玩家'; core.month = 3;
  var profile = MC.seatProfileFor({ line: 'fin', band: 'county',
    kind: 'chief', scope: 'department', sys: 'gov', title: '局长',
    deptName: '青山县财政局' });
  core.seatProfile = profile; core.seatProfileId = profile.id;
  var s = { seed: 42, name: '测试玩家', date: { y: 2, m: 6 }, lv: 4,
    post: { band: 'county', place: '青山县', county: '青山县',
      deptName: '青山县财政局', title: '局长', kind: 'chief',
      line: 'fin' },
    core2: core,
    panels: { gdp: 250, budget: budgetYi, pop: 55, env: 70,
      debt: budgetYi * 0.68, land: 20000, income: 3,
      landPrice: 18, finCost: 4.5 },
    attrs: {} };
  Object.assign(s, over || {});
  return { s: s, core: core, profile: profile };
}

/* ---- 1. deptPoolView ---- */
(function () {
  var ctx = mkState(20);
  var v = PN.deptPoolView(ctx.s, ctx.profile);
  ok(v.share >= 0.008 && v.share <= 0.012,
    '统筹占比 ∈[0.8%,1.2%]，实际 ' + (v.share * 100).toFixed(3) + '%');
  near(v.poolWan, 20 * 10000 * v.share, 1e-9, '统筹盘子=预算×10000×占比');
  near(v.sectionWan, v.poolWan * 0.25, 1e-9, '股室盘子=统筹×0.25');
  near(v.portfolioWan, v.poolWan * 2.4, 1e-9, '分管盘子=统筹×2.4');
  /* 确定性：同 state 重算、同部门换座位（副职）同盘子 */
  eq(PN.deptPoolView(ctx.s, ctx.profile).poolWan, v.poolWan,
    '同县同部门盘子恒定');
  var deputy = MC.seatProfileFor({ line: 'fin', band: 'county',
    kind: 'deputy', scope: 'department', sys: 'gov', title: '副局长',
    deptName: '青山县财政局' });
  eq(PN.deptPoolView(ctx.s, deputy).poolWan, v.poolWan,
    '同部门换座位不跳数（四座位同源一盘）');
  /* 三档财力等比：同种子/属地/条线占比不变，盘子 1:2:3 */
  var pools = [10, 20, 30].map(function (b) {
    var c = mkState(b);
    return PN.deptPoolView(c.s, c.profile);
  });
  eq(pools[0].share, pools[1].share, '占比不随财力变（10=20亿）');
  eq(pools[1].share, pools[2].share, '占比不随财力变（20=30亿）');
  near(pools[1].poolWan / pools[0].poolWan, 2, 1e-9, '盘子 20亿/10亿=2');
  near(pools[2].poolWan / pools[0].poolWan, 3, 1e-9, '盘子 30亿/10亿=3');
  console.log('县20亿统筹盘子', Math.round(v.poolWan), '万元，占比',
    v.sharePct.toFixed(3) + '%，股室', Math.round(v.sectionWan),
    '万，分管', Math.round(v.portfolioWan), '万');
})();

/* ---- 2. fillScene 三档渲染 ---- */
var SCENE = ['统筹盘子分配',
  '本局全年可统筹盘子{盘子}万元，6个股室需求加总{盘子:120%}万元，' +
  '超盘子{盘子:20%}万元。培训原额{盘子:6.7%}万元压到{盘子:3.3%}万元。' +
  '股室盘子{股室盘子}万元，分管盘子{分管盘子}万元。' +
  '县财政余额{财政:余额}，月收{财政:月收}，月支{财政:月支}，' +
  '月结余{财政:月结余}，债务{财政:债务}，债务率{财政:债务率}，' +
  '年收入已完成{财政:年收入}。{人名}在{地名}镇等回复，还有{数字}件待办。',
  [['按{盘子:20%}万元缺口压减各股室', '压减到位，省{盘子:20%}万元'],
   ['动用余额补{盘子:20%}万元', '补齐了'],
   ['协调分管口调剂{分管盘子:10%}万元', '调剂到位'],
   ['暂缓培训压到{盘子:3.3%}万元', '缓了']],
  '常规件', 'A扣盘子20%、C扣分管盘子10%'];
(function () {
  var rendered = [10, 20, 30].map(function (b) {
    var ctx = mkState(b);
    var filled = MC.fillScene(ctx.core, ctx.profile, null, SCENE,
      'fiscal-test-' + b, ctx.s);
    var all = filled.title + filled.body +
      filled.options.map(function (o) {
        return o.label + o.receipt; }).join('');
    ok(!/\{[^}]*\}/.test(all), b + '亿渲染无占位残留：' + filled.body);
    ok(filled.fiscalAbs && filled.fiscalAbs.used, b + '亿 fiscalAbs 已挂');
    eq(filled.fiscalAbs.fallback, false, b + '亿读真值非兜底');
    /* 槽位与上屏数一致 */
    eq(filled.fiscalAbs.slots['盘子'],
      Number(filled.body.match(/可统筹盘子(\d+)万元/)[1]),
      b + '亿 slots[盘子]=上屏数');
    /* 比例闭合：120% = 100% + 20%（取整差 ≤1 万） */
    var s = filled.fiscalAbs.slots;
    ok(Math.abs(s['盘子:120%'] - s['盘子'] - s['盘子:20%']) <= 1,
      b + '亿 120%=100%+20% 闭合 ' + s['盘子:120%'] + '/' +
      s['盘子'] + '/' + s['盘子:20%']);
    near(s['股室盘子'] / s['盘子'], 0.25, 0.01, b + '亿股室=盘子×0.25');
    near(s['分管盘子'] / s['盘子'], 2.4, 0.01, b + '亿分管=盘子×2.4');
    return filled;
  });
  /* 三档等比（取整误差内） */
  var p = rendered.map(function (f) { return f.fiscalAbs.slots['盘子']; });
  near(p[1] / p[0], 2, 0.01, '渲染盘子 20亿/10亿≈2：' + p.join('/'));
  near(p[2] / p[0], 3, 0.01, '渲染盘子 30亿/10亿≈3：' + p.join('/'));
  console.log('三档渲染盘子（万元）', p.join(' / '));
  console.log('20亿正文样例：', rendered[1].body);
})();

/* ---- 3. 格式与兜底 ---- */
(function () {
  eq(MC.fmtFiscalYi(2.34), '2.3亿元', '≥1亿一位小数亿元');
  eq(MC.fmtFiscalYi(1), '1.0亿元', '恰1亿记亿元');
  eq(MC.fmtFiscalYi(0.1234), '1234万元', '<1亿万元整数');
  eq(MC.fmtFiscalYi(0), '0万元', '余额0记0万元');
  eq(MC.fmtFiscalYi(-0.5), '-5000万元', '负余额带符号不崩');
  /* 余额 0 / 结余小：真值路径不崩、无残留 */
  var ctx = mkState(20);
  var fv = PN.fiscalView(ctx.s);
  fv.balance = 0; fv.monthlyIncome = 0.01; fv.monthlyExpense = 0.0099;
  var filled = MC.fillScene(ctx.core, ctx.profile, null, SCENE,
    'fiscal-test-zero', ctx.s);
  ok(filled.body.indexOf('余额0万元') >= 0,
    '余额0上屏0万元：' + filled.body.slice(0, 80));
  ok(!/\{[^}]*\}/.test(filled.body), '余额0渲染无残留');
  ok(/债务率68%/.test(filled.body), '债务率整数%：' + filled.body);
  /* 无 state 兜底：县中位 20 亿、占比 1% → 盘子 2000 万 */
  var ctx2 = mkState(20);
  var fb = MC.fillScene(ctx2.core, ctx2.profile, null, SCENE,
    'fiscal-test-fallback');
  eq(fb.fiscalAbs.fallback, true, '无 state 走兜底');
  eq(fb.fiscalAbs.budgetYi, 20, '县兜底财力20亿');
  eq(fb.fiscalAbs.slots['盘子'], 2000, '兜底盘子2000万元');
  eq(fb.fiscalAbs.slots['股室盘子'], 500, '兜底股室500万元');
  eq(fb.fiscalAbs.slots['分管盘子'], 4800, '兜底分管4800万元');
  ok(!/\{[^}]*\}/.test(fb.body), '兜底渲染无残留');
})();

/* ---- 4. 扣盘标注与真扣 ---- */
(function () {
  var fa = { poolWan: 2000, sectionWan: 500, portfolioWan: 4800 };
  var d = MC.fiscalDeductionFor('A扣盘子20%、C扣分管盘子10%', 0, fa);
  eq(d.amountWan, 400, 'A扣盘子20%=400万');
  eq(MC.fiscalDeductionFor('A扣盘子20%、C扣分管盘子10%', 2, fa)
    .amountWan, 480, 'C扣分管盘子10%=480万');
  eq(MC.fiscalDeductionFor('B扣股室盘子50%', 1, fa).amountWan, 250,
    'B扣股室盘子50%=250万');
  eq(MC.fiscalDeductionFor('A扣盘子20%', 1, fa), null,
    '未标注选项不扣');
  eq(MC.fiscalDeductionFor('扣盘子20%', 0, fa), null,
    '无字母标注不扣（防误扣）');
  eq(MC.fiscalDeductionFor('A扣盘子301%', 0, fa), null,
    '比例>300%不扣');
  /* 同选项双标注（财政扩批11）：对冲入扣各一净额0、毛额双留；
   * 双扣两笔全记；任一笔越界整组不认。 */
  var hedge = MC.fiscalDeductionFor(
    'D入盘子2.11%、D扣盘子2.11%', 3, fa);
  eq(hedge.amountWan, 0, '对冲双标注净额0');
  eq(hedge.entries.length, 2, '对冲双标注明细2笔');
  eq(hedge.grossInWan, 42, '对冲入毛额42万');
  eq(hedge.grossOutWan, 42, '对冲扣毛额42万');
  var dbl = MC.fiscalDeductionFor(
    'B扣盘子20.18%、B扣盘子5.26%', 1, fa);
  eq(dbl.amountWan, 404 + 105, '双扣两笔全记509万');
  eq(dbl.grossOutWan, 509, '双扣毛额509万');
  eq(MC.fiscalDeductionFor('B扣盘子20%、B扣盘子301%', 1, fa),
    null, '双标注一笔越界整组不认');
  /* flush 真扣：余额按 amountWan/10000 亿元减少 */
  var ctx = mkState(20);
  var bal0 = PN.fiscalView(ctx.s).balance;
  MC.queuePanelEffect(ctx.core, { id: 'm1', title: '统筹盘子分配' },
    { label: '压减', panelEffect: { fiscalAbs: d } });
  eq(MC.flushPanelQueue(ctx.s), 1, 'flush 处理1件');
  near(PN.fiscalView(ctx.s).balance, bal0 - 0.04, 1e-9,
    '真扣400万=0.04亿，余额 ' + bal0 + '->' +
    PN.fiscalView(ctx.s).balance);
})();

/* ---- 5. ensureSceneSupply 集成 ---- */
(function () {
  var ctx = mkState(20);
  var scenes = [];
  for (var i = 0; i < 6; i++) {
    var sc = JSON.parse(JSON.stringify(SCENE));
    sc[0] = '统筹盘子分配' + (i + 1);
    scenes.push(sc);
  }
  var proto = { key: 'county-chief', name: '县财政局长', band: 'county',
    role: 'chief', line: 'fin', v2: true, scenes: scenes };
  var bal0 = PN.fiscalView(ctx.s).balance;
  var created = MC.ensureSceneSupply(ctx.core, ctx.profile, proto, ctx.s);
  ok(created.length >= 1, '供给出件 ' + created.length);
  var m = created[0];
  ok(m.fiscalAbs && m.fiscalAbs.used, 'matter.fiscalAbs 挂账');
  eq(m.fiscalAbs.fallback, false, '集成读真值非兜底');
  ok(!/\{[^}]*\}/.test(m.title + m.body +
    m.options.map(function (o) { return o.label; }).join('')),
    '集成渲染无残留');
  var peA = m.options[0].panelEffect;
  ok(peA && peA.fiscalAbs, 'A选项扣盘账已算定');
  eq(peA.fiscalAbs.amountWan,
    Math.round(m.fiscalAbs.poolWan * 0.2), 'A扣盘金额=盘子20%');
  MC.transition(ctx.core, m, 'active', '测试激活');
  var r = MC.resolveMatter(ctx.core, m, m.options[0]);
  ok(r && r.ok, '定案成功');
  MC.flushPanelQueue(ctx.s);
  near(PN.fiscalView(ctx.s).balance,
    bal0 - peA.fiscalAbs.amountWan / 10000, 1e-9,
    '定案真扣余额 ' + peA.fiscalAbs.amountWan + '万元');
})();

/* ---- 6. 企业盘/烟草按事分盘（2026-12-29 wang 裁定）----
 * 电力单独企业盘；烟草专卖监管走财政盘、经营走企业盘，
 * 双盘真值/双账/标注分账；非企业座位 enterprise=null。 */
(function () {
  var ctx = mkState(20);
  var prof = MC.seatProfileFor({ line: 'power', band: 'county',
    kind: 'chief', scope: 'department', sys: 'gov', title: '总经理',
    deptName: '青山县供电公司' });
  var v = PN.deptPoolView(ctx.s, prof);
  ok(v.enterprise && v.enterprise.line === 'power', '电力企业盘标记');
  near(v.enterprise.revenueYi, 12, 1e-9, '县电力营收锚12亿（财力中位）');
  near(v.poolWan, 12 * 10000 * v.share, 1e-9, '企业盘子=营收×占比');
  ok(v.enterprise.profitYi > 0 &&
    v.enterprise.marginPct >= 2 && v.enterprise.marginPct <= 5,
    '电力利润率2%–5%');
  var profT = MC.seatProfileFor({ line: 'tobacco', band: 'province',
    kind: 'chief', scope: 'department', sys: 'gov', title: '局长',
    deptName: '临江省烟草专卖局' });
  ctx.s.post.band = 'province'; ctx.s.panels.budget = 6000;
  var vt = PN.deptPoolView(ctx.s, profT);
  near(vt.enterprise.revenueYi, 450, 1e-9, '省烟草营收锚450亿');
  ok(vt.enterprise.marginPct >= 20 && vt.enterprise.marginPct <= 32,
    '烟草利润率20%–32%');
  eq(PN.deptPoolView(ctx.s, ctx.profile).enterprise, null,
    '财政座位非企业盘');
  /* 烟草双盘：poolWan 缺省=监管财政盘（省预算6000亿×占比），
   * dual.enterprise=经营企业盘（营收450亿×占比），两账分开 */
  near(vt.poolWan, 6000 * 10000 * vt.share, 1e-6,
    '烟草缺省盘=监管财政盘');
  ok(vt.dual && vt.dual.fiscal && vt.dual.enterprise,
    '烟草双盘视图在场');
  near(vt.dual.enterprise.poolWan, 450 * 10000 * vt.share, 1e-6,
    '经营盘子=营收×占比');
  near(vt.dual.fiscal.poolWan, vt.poolWan, 1e-9, '监管盘=缺省盘');
  /* 标注分账：监管扣财政、经营扣企业，同选项双标分开记 */
  var fa = { poolWan: 600000, sectionWan: 150000,
    portfolioWan: 1440000, defaultKind: 'fiscal',
    basesWan: { '盘子': 600000, '监管盘子': 600000,
      '监管分管盘子': 1440000, '经营盘子': 45000,
      '经营分管盘子': 108000 } };
  var dReg = MC.fiscalDeductionFor('A扣监管盘子10%', 0, fa);
  eq(dReg.fiscalAmountWan, 60000, '监管标注记财政账');
  eq(dReg.enterpriseAmountWan, 0, '监管标注不记企业账');
  var dEnt = MC.fiscalDeductionFor('B扣经营分管盘子10%', 1, fa);
  eq(dEnt.enterpriseAmountWan, 10800, '经营标注记企业账');
  eq(dEnt.fiscalAmountWan, 0, '经营标注不记财政账');
  ok(dEnt.enterprise, '纯经营标注 enterprise 标记');
  var dBoth = MC.fiscalDeductionFor(
    'C扣监管盘子10%、C扣经营盘子10%', 2, fa);
  eq(dBoth.fiscalAmountWan, 60000, '双标监管部分分账');
  eq(dBoth.enterpriseAmountWan, 4500, '双标经营部分分账');
  /* flush 分账：监管扣余额、经营不扣，两本存量账各记各的 */
  var ctx3 = mkState(6000);
  ctx3.s.post = { band: 'province', place: '临江省',
    province: '临江省', deptName: '临江省烟草专卖局',
    title: '局长', kind: 'chief', line: 'tobacco' };
  var bal3 = PN.fiscalView(ctx3.s).balance;
  ctx3.core.panelQueue = [{ title: '烟草分盘测试',
    seatLine: 'tobacco',
    effect: { fiscalAbs: { amountWan: 64500,
      fiscalAmountWan: 60000, enterpriseAmountWan: 4500 } } }];
  MC.flushPanelQueue(ctx3.s);
  near(PN.fiscalView(ctx3.s).balance, bal3 - 6, 1e-9,
    '监管部分真扣财政余额6亿、经营部分不扣');
  var vt3 = PN.deptPoolView(ctx3.s, profT);
  eq(vt3.dual.fiscal.spentWan, 60000, '监管账已用60000万');
  eq(vt3.dual.enterprise.spentWan, 4500, '经营账已用4500万');
  /* 占位填充：监管/经营占位各取各盘，零残留 */
  var filled = MC.fillScene(ctx3.core, profT, { line: 'tobacco' },
    ['分盘测试', '监管投入{监管盘子:10%}万元，经营投入' +
     '{经营盘子:10%}万元，分管{经营分管盘子:10%}万元。',
     [['办', '办完'], ['缓', '缓办'], ['报', '上报'],
      ['停', '停办']]],
    'tobacco-split-test', ctx3.s, null);
  ok(filled.body.indexOf('{') < 0, '分盘占位零残留：' + filled.body);
  eq(filled.fiscalAbs.slots['监管盘子:10%'],
    Math.round(vt3.dual.fiscal.poolWan * 0.1), '监管占位取财政盘');
  eq(filled.fiscalAbs.slots['经营盘子:10%'],
    Math.round(vt3.dual.enterprise.poolWan * 0.1),
    '经营占位取企业盘');
  /* 扣盘隔离：企业标注 flush 后财政余额不动、企业账已用增加 */
  var ctx2 = mkState(20);
  var bal0 = PN.fiscalView(ctx2.s).balance;
  ctx2.core.panelQueue = [{ title: '企业扣盘测试', seatLine: 'power',
    effect: { fiscalAbs: { amountWan: 500, enterprise: true } } }];
  MC.flushPanelQueue(ctx2.s);
  near(PN.fiscalView(ctx2.s).balance, bal0, 1e-9,
    '企业扣盘不扣财政余额');
  eq(PN.deptPoolView(ctx2.s, prof).spentWan, 500,
    '企业盘存量账已用500万');
})();

console.log('fiscal-scene-test PASS（' + checks + ' 项断言）');
