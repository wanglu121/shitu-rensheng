/* 效应层机制断言：廉洁 / 搁置代价 / 人脉概率 / 面板→政绩 / 条线区分
 * 用法：node _dev/effecttest.js
 * 只测「机制是否存在且方向正确」，不做平衡评价（平衡见 _dev/effectdiag.js）。 */
global.window = global;
var ST = require('./_loadall.js')();
var pass = 0, fail = 0;
function ok(cond, name, extra) {
  if (cond) { pass++; console.log('  PASS ' + name); }
  else { fail++; console.log('  FAIL ' + name + (extra ? ' —— ' + extra : '')); }
}
function near(a, b, tol) { return Math.abs(a - b) <= (tol == null ? 0.01 : tol); }

/* ---------- 1. 廉洁属性存在且初始合理 ---------- */
console.log('\n[1] 廉洁属性');
var s0 = ST.rt.engine.newRun(1, {});
ok(typeof s0.attrs.clean === 'number', '新开局有 clean 属性', 'clean=' + s0.attrs.clean);
ok(s0.attrs.clean === ST.cfg.effect.clean.init, '初值取自 effect.clean.init', s0.attrs.clean);
ok(ST.model.ATTRS.some(function (a) { return a.key === 'clean' && a.max === 100; }), 'ATTRS 里 clean 上限 100');

/* ---------- 2. 四档：越糊弄越伤廉洁 ---------- */
console.log('\n[2] 四档对廉洁的方向');
var S = ST.cfg.settle.attrDelta;
ok(S.poor.clean < S.pass.clean && S.pass.clean < S.good.clean && S.good.clean < S.great.clean,
  'clean 按 差<合格<良好<优秀 递增',
  [S.poor.clean, S.pass.clean, S.good.clean, S.great.clean].join(','));
ok(S.poor.clean < 0, '糊弄档为负');
ok(S.great.clean > 0, '较真档为正');

/* ---------- 3. 人脉 → 廉洁基线 → 审查风险 ---------- */
console.log('\n[3] 人脉侵蚀廉洁、廉洁抬升审查风险');
var CK = ST.cfg.effect.clean;
function cleanAfter(net, months) {
  var s = ST.rt.engine.newRun(7, {});
  s.attrs.net = net; s.attrs.clean = CK.init;
  for (var i = 0; i < months; i++) {
    s.monthEvents = null;                 /* 不投放事件，只看回归与风险基线 */
    ST.rt.engine.nextMonth(s);
    if (s.over) break;
  }
  return { clean: s.attrs.clean, risk: s.reviewRisk || 0 };
}
var lo = cleanAfter(20, 60), hi = cleanAfter(95, 60);
ok(hi.clean < lo.clean - 8, '长期高人气脉把廉洁拉到更低（' + hi.clean.toFixed(1) + ' vs ' + lo.clean.toFixed(1) + '）');
ok(hi.risk > lo.risk, '廉洁更低 → 审查风险更高（' + hi.risk.toFixed(1) + ' vs ' + lo.risk.toFixed(1) + '）');

/* ---------- 4. 涉腐选项直接侵蚀廉洁 ---------- */
console.log('\n[4] 涉腐选项');
var s4 = ST.rt.engine.newRun(3, {});
var tpl = (ST.content.templates || []).filter(function (t) { return t.source !== 'incident'; })[0];
var dHonest = ST.svc.inst.optDelta(s4, 'great', 1, {}, tpl);
var dCorrupt = ST.svc.inst.optDelta(s4, 'great', 1, { corrupt: true }, tpl);
ok(dCorrupt.clean < dHonest.clean - 5, '涉腐档的 clean 增量显著为负',
  dCorrupt.clean + ' vs ' + dHonest.clean);
ok(dCorrupt.risk > dHonest.risk, '涉腐档审查风险更高');

/* ---------- 5. 搁置代价 ---------- */
console.log('\n[5] 搁置代价（久拖某来源 → 对应属性下滑）');
function skipRun(src, months) {
  var s = ST.rt.engine.newRun(11, {});
  var pool = (ST.content.templates || []).filter(function (t) { return t.source === src; });
  var t = pool[0];
  var before = { sub: s.attrs.sub, net: s.attrs.net, rep: s.attrs.rep, risk: s.reviewRisk || 0 };
  for (var i = 0; i < months; i++) {
    s.monthEvents = {
      items: [{ uid: 'x1', tplId: t.id }, { uid: 'x2', tplId: t.id }],
      done: []
    };
    ST.svc.gen.settleSkips(s);
  }
  return {
    sub: s.attrs.sub - before.sub, net: s.attrs.net - before.net,
    rep: s.attrs.rep - before.rep, risk: (s.reviewRisk || 0) - before.risk,
    log: (s._lastSkipLog || [])
  };
}
var skB = skipRun('bureau', 8);
ok(skB.sub < -0.4, '久拖本线的事：僚属下降', 'sub ' + skB.sub.toFixed(2));
var skK = skipRun('key', 8);
ok(skK.net < -0.4, '久拖上级的事：人脉下降', 'net ' + skK.net.toFixed(2));
ok(skK.risk > 0, '久拖上级的事：审查风险上升', 'risk ' + skK.risk.toFixed(2));
var skP = skipRun('people', 8);
ok(skP.rep < -0.4, '久拖民生：口碑下降', 'rep ' + skP.rep.toFixed(2));
ok(skK.log.length > 0, '搁置代价有月报文案', JSON.stringify(skK.log.slice(0, 1)));

/* ---------- 6. 人脉 → 过会概率 ---------- */
console.log('\n[6] 人脉 → 晋升过会概率');
function probWith(net) {
  var s = ST.rt.engine.newRun(5, {});
  s.attrs.net = net;
  var r = ST.svc.promote.prob(s);
  return r ? r : null;
}
var pLo = probWith(10), pHi = probWith(95);
ok(pLo && pHi, 'prob 可计算');
ok(pHi.netBoost > 1 && pLo.netBoost < 1, 'netBoost 随人脉上下浮动',
  pLo.netBoost + ' / ' + pHi.netBoost);
ok(pHi.netBoost <= ST.cfg.effect.netProb.cap[1] + 1e-9, 'netBoost 封顶生效');
ok(pHi.p >= pLo.p, '人脉高者总概率不低于人脉低者', pLo.p + ' vs ' + pHi.p);

/* ---------- 7. 面板 → 政绩 ---------- */
console.log('\n[7] 年度治理成效 → 政绩');
var s7 = ST.rt.engine.newRun(9, {});
s7.panelY0 = { gdp: s7.panels.gdp, budget: s7.panels.budget, env: s7.panels.env, debt: s7.panels.debt };
s7.panels.gdp = s7.panelY0.gdp * 1.05;
s7.panels.budget = s7.panelY0.budget * 1.05;
s7.panels.env = s7.panelY0.env + 1;
s7.panels.debt = s7.panelY0.debt * 1.00;
var pol0 = ST.model.polTotal(s7);
var r7 = ST.rt.engine.panelYear(s7, []);
ok(r7 && r7.pol > 0, '实实在在的发展 → 政绩为正', r7 && r7.pol);
ok(ST.model.polTotal(s7) > pol0, '政绩已入账');
var s7b = ST.rt.engine.newRun(9, {});
s7b.panelY0 = { gdp: s7b.panels.gdp, budget: s7b.panels.budget, env: s7b.panels.env, debt: s7b.panels.debt };
s7b.panels.gdp = s7b.panelY0.gdp * 0.90;
s7b.panels.budget = s7b.panelY0.budget * 0.90;
s7b.panels.env = s7b.panelY0.env - 2;
s7b.panels.debt = s7b.panelY0.debt * 1.20;
var r7b = ST.rt.engine.panelYear(s7b, []);
ok(r7b && r7b.pol < 0, '经济下滑、债务攀升 → 政绩为负', r7b && r7b.pol);
ok(s7.panelY0 && near(s7.panelY0.gdp, s7.panels.gdp), '年度基线已刷新到下一年');

/* ---------- 8. 条线面板区分 ---------- */
console.log('\n[8] 条线区分度');
var s8 = ST.rt.engine.newRun(2, {});
function panOf(t, tier) {
  var go = null;
  (t.opts || []).forEach(function (o) { if (o.tier === tier) go = o; });
  var d = ST.svc.inst.optDelta(s8, tier, t.size || 1, (go && go.mods) || {}, t);
  var out = { gdp: 0, fin: 0, env: 0, debt: 0 };
  ['gdp', 'fin', 'env', 'debt'].forEach(function (f) {
    out[f] = ((d.panW && typeof d.panW[f] === 'number') ? d.panW[f] : 1) *
      (ST.cfg.settle.panelDelta[tier][f] || 0) * (t.size || 1);
  });
  return out;
}
function avgPan(cluster) {
  var list = (ST.content.templates || []).filter(function (t) { return t.source !== 'incident' && t.cluster === cluster; });
  var acc = { gdp: 0, fin: 0, env: 0, debt: 0, n: list.length };
  list.forEach(function (t) { var p = panOf(t, 'great'); ['gdp', 'fin', 'env', 'debt'].forEach(function (f) { acc[f] += p[f]; }); });
  if (acc.n) ['gdp', 'fin', 'env', 'debt'].forEach(function (f) { acc[f] /= acc.n; });
  return acc;
}
var cc = avgPan('commerce_soe'), ag = avgPan('agri_water'), ju = avgPan('justice');
ok(cc.gdp > ju.gdp * 3, '招商对 GDP 的推动远强于法检',
  cc.gdp.toFixed(2) + ' vs ' + ju.gdp.toFixed(2));
ok(ag.env > cc.env * 3, '农水对环境的改善远强于招商',
  ag.env.toFixed(3) + ' vs ' + cc.env.toFixed(3));
ok(cc.env < 0, '招商档会压环境（发展与环境的取舍）', cc.env.toFixed(4));
ok(cc.fin > ju.fin * 2, '招商对财政的贡献强于法检');

/* ---------- 9. 围猎压力 ---------- */
console.log('\n[9] 围猎压力随人脉/廉洁变化');
function expo(net, clean) {
  var s = ST.rt.engine.newRun(4, {});
  s.attrs.net = net; s.attrs.clean = clean;
  return ST.svc.gen.trapExposure(s);
}
ok(expo(90, 40) > expo(50, 78), '人脉广 + 廉洁低 → 围猎压力更高',
  expo(90, 40).toFixed(2) + ' vs ' + expo(50, 78).toFixed(2));
ok(expo(0, 100) === 0, '无人脉、极清廉 → 围猎压力为 0');
ok(expo(100, 0) <= 1, '围猎压力上限为 1');

/* ---------- 10. 配置自检 ---------- */
console.log('\n[10] 配置自检');
var errs = ST.cfg.check().filter(function (x) { return !x.ok; });
ok(errs.length === 0, '全部配置自检通过', errs.map(function (x) { return x.key + ':' + x.msg; }).join('; '));

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
