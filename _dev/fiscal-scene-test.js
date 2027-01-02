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
  '全年收入预算{财政:年收入}。{人名}在{地名}镇等回复，还有{数字}件待办。',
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
  /* {财政:年收入} 全年预算口径：真值=年初预算 budgetTarget
   * （非当年累计 yearIncome，6月累计只有一半），兜底=中位
   * 全年财力。文本73处全年预算/总盘/占比分母口径。 */
  var ctx3 = mkState(20);
  var fv3 = PN.fiscalView(ctx3.s);
  ok(fv3.yearIncome < fv3.budgetTarget,
    '夹具当年累计<全年预算（' + fv3.yearIncome + '<' +
    fv3.budgetTarget + '）');
  var fy = MC.fillScene(ctx3.core, ctx3.profile, null, SCENE,
    'fiscal-test-year-income', ctx3.s);
  eq(fy.fiscalAbs.slots['财政:年收入'], fv3.budgetTarget,
    '年收入填充=全年预算 budgetTarget');
  ok(fy.body.indexOf('全年收入预算20.0亿元') >= 0,
    '年收入上屏全年口径：' + fy.body.slice(0, 120));
  eq(fb.fiscalAbs.slots['财政:年收入'], 20,
    '兜底年收入=中位全年财力20亿（非半年累计）');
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
  /* 合成原型不带 v2 标记：县级标注上线后 v2 线标注键为
   * county-fin-chief，合成件会被真实标注整件覆盖，测不到
   * 合成 effect 的扣盘解析。 */
  var proto = { key: 'county-chief', name: '县财政局长', band: 'county',
    role: 'chief', line: 'fin', scenes: scenes };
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

/* ---- 7. 上屏百分比取整（2026-12-29 数字硬伤/假精度）----
 * 转换残留「约占年收入6.99936%」等假精度在填充层收口：
 * >2 位小数按量级取整、约占/约数取整到一位、极小记不足
 * 0.01%；真值一位小数（完成率78.4%）与整数率不动。
 * 全库上屏文本（标题/正文/选项/回执）格式化后不得再有
 * >2 位小数百分比；三处截图硬伤字符串不得复现。 */
(function () {
  var f = MC.fmtPercentText;
  eq(f('约占年收入6.99936%'), '约占年收入7%', '约占假精度取整');
  eq(f('约占年收入9.49992%'), '约占年收入9.5%', '约占一位小数');
  eq(f('约占年收入69.9989%的大盘数额'), '约占年收入70%的大盘数额',
    '大盘数额取整');
  eq(f('债务约占年收入111.994%'), '债务约占年收入112%', '超100取整');
  eq(f('4200元占县支出28.6亿元约0.00015%'),
    '4200元占县支出28.6亿元不足0.01%', '极小占比记不足0.01%');
  eq(f('占县支出约0.007%'), '占县支出约0.01%', '小占比两位小数');
  eq(f('约占1.43%'), '约占1.4%', '约占两位小数取整到一位');
  eq(f('约占全县支出28.6亿元的0.19%'), '约占全县支出28.6亿元的0.19%',
    '<1%约数保留两位有效精度');
  eq(f('完成率78.4%'), '完成率78.4%', '真值一位小数不动');
  eq(f('执行率42%'), '执行率42%', '整数率不动');
  /* fillScene 集成：假精度字面量经填充后上屏已取整 */
  var ctx = mkState(20);
  var filled = MC.fillScene(ctx.core, ctx.profile, null,
    ['债务到期', '一笔约占年收入6.99936%债务下月到期，占余额53.8%。',
     [['续贷约占年收入6.99936%', '续贷完成'], ['缓', '缓办'],
      ['报', '上报'], ['停', '停办']]],
    'pct-fmt-test', ctx.s);
  ok(filled.body.indexOf('约占年收入7%') >= 0 &&
    filled.body.indexOf('6.99936') < 0,
    'fillScene 上屏取整：' + filled.body);
  ok(filled.options[0].label.indexOf('约占年收入7%') >= 0,
    '选项上屏取整：' + filled.options[0].label);
  /* 全库扫描：格式化后 >2 位小数百分比清零 */
  var scenes = [];
  (function walk(o) {
    if (Array.isArray(o)) {
      if (typeof o[0] === 'string' && typeof o[1] === 'string' &&
          Array.isArray(o[2]) && o[2].length &&
          Array.isArray(o[2][0])) { scenes.push(o); return; }
      o.forEach(walk); return;
    }
    if (o && typeof o === 'object')
      Object.keys(o).forEach(function (k) { walk(o[k]); });
  })(ST.content);
  var rawHits = 0, badAfter = 0, hardBad = 0;
  scenes.forEach(function (s) {
    var disp = [s[0], s[1]].concat(s[2].flat())
      .filter(function (x) { return typeof x === 'string'; })
      .join(' ');
    if (/执行率升到45\.75%|62乘3000等于\{|260名工人共\{[^}]*\}万元，人均1\.8万元/
      .test(disp)) hardBad++;
    var stripped = disp.replace(/\{[^}]*\}/g, 'PH');
    if (/\d+\.\d{3,}%/.test(stripped)) {
      rawHits++;
      if (/\d+\.\d{3,}%/.test(f(stripped))) badAfter++;
    }
  });
  ok(scenes.length > 40000, '全库场景扫描覆盖 ' + scenes.length + ' 件');
  ok(rawHits > 0, '源稿假精度样本在场（机制收口对象）' + rawHits + ' 件');
  eq(badAfter, 0, '格式化后 >2 位小数百分比清零');
  eq(hardBad, 0, '三处截图硬伤字符串不复现');
  console.log('百分比取整全库扫描：' + scenes.length + ' 件，源稿含假精度 ' +
    rawHits + ' 件，格式化后残留 ' + badAfter + ' 件');
})();

/* ---- 8. 中央席全国锚（2026-12-29 模拟发现）----
 * 中央件金额是全国宏观框架数（研发3.6万亿/基础研究占6.5%
 * =2340亿），百分比按作者锚205000亿/统筹1%/分管4920亿
 * 写死；按面板缩放（本地盘子7961万、全国面板占比哈希
 * 1.076%偏7.6%）打碎算式。中央席占位基数切全国锚固定值，
 * 面板盘子同锚；≥1亿金额记亿元、字面≥7位万元同口径。 */
(function () {
  eq(MC.fmtWanAmount(23400000, true), '2340亿元', '2340亿记亿元');
  eq(MC.fmtWanAmount(600000, true), '60亿元', '60亿记亿元');
  eq(MC.fmtWanAmount(14400, true), '1.44亿元', '1.44亿两位小数');
  eq(MC.fmtWanAmount(4800, true), '4800万元', '<1亿仍记万元');
  eq(MC.fmtWanAmount(421260000, true), '4.21万亿元', '4.21万亿记万亿元');

  function mkCentral(budgetYi) {
    var core = MC.init({}); core.seed = 42; core.month = 3;
    core.playerName = '测试玩家';
    var profile = MC.seatProfileFor({ line: 'dev', band: 'central',
      kind: 'deputy', scope: 'government', sys: 'gov', title: '副总理',
      lv: 11, deptName: '政务院', seatNo: 1,
      portfolioLines: ['dev', 'fin', 'tech'] });
    core.seatProfile = profile; core.seatProfileId = profile.id;
    var s = { seed: 42, name: '测试玩家', date: { y: 2, m: 6 }, lv: 11,
      post: { band: 'central', place: '中央', deptName: '政务院',
        title: '副总理', kind: 'deputy', seatNo: 1 },
      core2: core,
      panels: { gdp: 800, budget: budgetYi, pop: 400, env: 65,
        debt: 60, land: 100000, income: 4, landPrice: 30,
        finCost: 4.5 },
      attrs: {} };
    return { s: s, core: core, profile: profile };
  }
  var SCENE = ['基础研究投入配比',
    '全社会研发投入约3.6万亿元，基础研究约{分管盘子:47.5621%}万元、占6.5%。' +
    '财政投入基础研究约{分管盘子:18.2893%}万元，' +
    '占比每提高一个百分点约需新增{分管盘子:7.31408%}万元。' +
    '框架总额23999965万元另册登记。',
    [['占比三年提到8%，增量约{分管盘子:10.9752%}万元', '批则增量投向自由探索'],
     ['维持6.5%', '照旧'], ['缓', '缓办'], ['停', '停办']]];
  /* 本地/省/全国三种面板下填充恒定锚下金额，算式闭合 */
  [70, 6000, 205000, 170000].forEach(function (b) {
    var ctx = mkCentral(b);
    var proto = MC.scenePrototypeFor(ctx.profile);
    var filled = MC.fillScene(ctx.core, ctx.profile, proto, SCENE,
      'central-anchor-test', ctx.s);
    ok(filled.body.indexOf('基础研究约2340亿元、占6.5%') >= 0,
      '面板budget=' + b + '亿基础研究2340亿闭合：' + filled.body);
    ok(filled.body.indexOf('财政投入基础研究约900亿元') >= 0,
      '财政投入900亿：' + filled.body);
    ok(filled.body.indexOf('新增360亿元') >= 0,
      '每百分点360亿=3.6万亿×1%：' + filled.body);
    ok(filled.body.indexOf('框架总额2400亿元') >= 0,
      '字面23999965万元改记2400亿元：' + filled.body);
    ok(filled.options[0].label.indexOf('增量约540亿元') >= 0,
      '增量540亿=(8-6.5)%×3.6万亿：' + filled.options[0].label);
    eq(filled.fiscalAbs.poolWan, 20500000, '中央统筹盘子2050亿');
    eq(filled.fiscalAbs.portfolioWan, 49200000, '中央分管盘子4920亿');
    eq(filled.fiscalAbs.sharePct, 1, '中央占比固定1%不哈希');
    eq(filled.fiscalAbs.centralAnchor, true, 'centralAnchor标记');
    eq(filled.fiscalAbs.fallback, false, '中央锚非兜底');
    var pool = PN.deptPoolView(ctx.s, ctx.profile);
    eq(pool.budgetYi, 205000, '面板盘子同锚budgetYi');
    eq(pool.poolWan, 20500000, '面板统筹盘子与文本同数');
    eq(pool.centralAnchor, true, 'deptPoolView centralAnchor');
  });
  /* 中央部委/企业中央锚：电力经营盘380亿、烟草监管2050亿/经营170亿 */
  [['power', '总经理', '国家电网有限公司', 3800000, 3800000],
   ['tobacco', '局长', '国家烟草专卖局', 20500000, 1700000],
   ['fin', '部长', '财政部', 20500000, null]].forEach(function (row) {
    var core = MC.init({}); core.seed = 7; core.month = 3;
    var profile = MC.seatProfileFor({ line: row[0], band: 'central',
      kind: 'chief', scope: 'department', sys: 'gov', title: row[1],
      deptName: row[2] });
    core.seatProfile = profile;
    var s = { seed: 7, name: '测试', date: { y: 2, m: 6 }, lv: 10,
      post: { band: 'central', place: '中央', deptName: row[2],
        title: row[1], kind: 'chief', line: row[0] },
      core2: core,
      panels: { gdp: 800, budget: 70, pop: 400, env: 65, debt: 60,
        land: 100000, income: 4, landPrice: 30, finCost: 4.5 },
      attrs: {} };
    var pool = PN.deptPoolView(s, profile);
    eq(Math.round(pool.poolWan), row[3], row[0] + '中央统筹盘子锚');
    eq(pool.enterprisePoolWan == null ? null
      : Math.round(pool.enterprisePoolWan), row[4],
      row[0] + '中央企业盘锚');
    var filled = MC.fillScene(core, profile, null,
      ['盘子', '统筹{盘子}万元，分管{分管盘子}万元，年收入{财政:年收入}。',
       [['办', '办结'], ['缓', '缓办'], ['报', '上报'], ['停', '停办']]],
      'central-pool-' + row[0], s);
    ok(!/\d{6,}万元/.test(filled.body),
      row[0] + '中央填充无六位万元：' + filled.body);
    ok(filled.body.indexOf('年收入205000.0亿元') >= 0,
      row[0] + '中央{财政:年收入}走锚：' + filled.body);
  });
  /* 非中央席不受影响：县盘子仍随面板缩放 */
  var county = mkState(30);
  eq(PN.deptPoolView(county.s, county.profile).budgetYi, 30,
    '县席面板盘子仍读面板真值');
  console.log('中央锚：四种面板下2340/900/360/540亿闭合，部委/企业锚一致');
})();


/* ---- 9. 硬混合齐次缩放（2026-12-29 wang 裁定跟着变）----
 * 计数×单价+总额占位：计数与单价各乘 sqrt(缩放比)、字面
 * 金额乘全比，残差单价吸收；三档财力下乘积闭合、选项复述
 * 同值。锚：县盘子2000万，62户×3000元=18.6万={盘子:0.93%}。 */
(function () {
  var HARD = ['取暖补贴',
    '全县62户每户3000元共{盘子:0.93%}万元，名单公示。' +
    '特困30户每户800元、一般50户每户400元，合计{盘子:0.22%}万元。' +
    '首投{盘子:10%}万元、月投5万元连投12个月，总投{盘子:13%}万元。',
    [['按每户3000元发放62户', '发放完成'], ['缓', '缓办'],
     ['报', '上报'], ['停', '停办']]];
  [10, 20, 30].forEach(function (b) {
    var ctx = mkState(b);
    var filled = MC.fillScene(ctx.core, ctx.profile, null, HARD,
      'hard-mixed-' + b, ctx.s);
    var m1 = filled.body.match(/全县(\d+)户每户(\d+)元共([\d.]+)万元/);
    ok(m1, '硬混合三元组上屏 budget=' + b + '：' + filled.body);
    near(Number(m1[1]) * Number(m1[2]) / 10000, Number(m1[3]), 0.06,
      '户数×单价=总额闭合 budget=' + b);
    var m2 = filled.body.match(
      /特困(\d+)户每户(\d+)元、一般(\d+)户每户(\d+)元，合计([\d.]+)万元/);
    ok(m2, '分档三元组上屏 budget=' + b);
    near((Number(m2[1]) * Number(m2[2]) +
      Number(m2[3]) * Number(m2[4])) / 10000, Number(m2[5]), 0.06,
      '分档Σ户数×单价=合计闭合 budget=' + b);
    var m3 = filled.body.match(
      /首投([\d.]+)万元、月投([\d.]+)万元连投12个月，总投([\d.]+)万元/);
    ok(m3, '投资硬混合上屏 budget=' + b);
    near(Number(m3[1]) + Number(m3[2]) * 12, Number(m3[3]), 0.6,
      '首投+月投×12=总投闭合 budget=' + b);
    ok(filled.options[0].label.indexOf('每户' + m1[2] + '元') >= 0 &&
      filled.options[0].label.indexOf(m1[1] + '户') >= 0,
      '选项复述与正文同值 budget=' + b + '：' +
      filled.options[0].label);
    ok(filled.fiscalAbs.hardMixed.clauses >= 3 &&
      filled.fiscalAbs.hardMixed.counts >= 3,
      'hardMixed账目 budget=' + b);
  });
  /* 财力越大户数单价越大（跟着变，非固定） */
  var lo = MC.fillScene(mkState(10).core, mkState(10).profile, null,
    HARD, 'hard-lo', mkState(10).s);
  var hiCtx = mkState(30);
  var hi = MC.fillScene(hiCtx.core, hiCtx.profile, null, HARD,
    'hard-hi', hiCtx.s);
  var loN = Number(lo.body.match(/全县(\d+)户/)[1]);
  var hiN = Number(hi.body.match(/全县(\d+)户/)[1]);
  ok(hiN > loN, '户数随盘子变：10亿' + loN + '户→30亿' + hiN + '户');
  console.log('硬混合：三档户数×单价/分档/首投月投闭合，户数随盘变');
})();

console.log('fiscal-scene-test PASS（' + checks + ' 项断言）');
