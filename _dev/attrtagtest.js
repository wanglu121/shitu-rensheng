/* 属性标签机制断言（用户 2026-11-11「扩容属性标签」配套测试）
 * 用法：node _dev/attrtagtest.js
 * 只测「机制是否存在且方向正确」，不做平衡评价。
 *   urgency  → 搁置累计加权（拖紧急的事更贵）
 *   priority → 办理加成分侧乘 + 拖了挂账（net/审查风险）+ 放一放更难放掉
 *   decay    → 恶化阈值分层（越易恶化爆得越早）
 */
global.window = global;
var ST = require('./_loadall.js')();
var pass = 0, fail = 0;
function ok(cond, name, extra) {
  if (cond) { pass++; console.log('  PASS ' + name); }
  else { fail++; console.log('  FAIL ' + name + (extra ? ' —— ' + extra : '')); }
}
function near(a, b, tol) { return Math.abs(a - b) <= (tol == null ? 0.01 : tol); }
var G = ST.svc.gen, TG = ST.cfg.effect.tag;

/* ---------- 1. 配置与标签覆盖 ---------- */
console.log('\n[1] 配置与全库覆盖');
ok(TG && TG.urgencyW && TG.urgencyW.join(',') === '1,1.5,2', 'tag.urgencyW = [1,1.5,2]');
ok(TG.deriveAt && TG.deriveAt.join(',') === '14,10,6', 'tag.deriveAt = [14,10,6]');
ok(TG.byPriority && TG.byPriority[2].net < TG.byPriority[1].net, 'byPriority[2] 比 [1] 更重');
var ts = ST.content.templates || [];
ok(ts.length > 900, '模板库已载入', ts.length + ' 条');
var miss = ts.filter(function (t) {
  return !(t.urgency >= 0 && t.urgency <= 2) || !(t.priority >= 0 && t.priority <= 2) ||
         !(t.decay >= 0 && t.decay <= 2);
});
ok(!miss.length, '全部模板带三标签且在 0..2', miss.slice(0, 5).map(function (t) { return t.id; }).join(','));
var viol = ts.filter(function (t) {
  return (t.source === 'incident' && t.line !== 'trap' && t.urgency !== 2) ||
         (t.source === 'key' && t.priority !== 2);
});
ok(!viol.length, 'incident 必紧急（trap 围猎线豁免）/ key 必重要',
  viol.slice(0, 5).map(function (t) { return t.id; }).join(','));
var trapU = ts.filter(function (t) { return t.line === 'trap' && t.urgency > 0; });
ok(trapU.length === 2 && trapU.every(function (t) { return /S[23]\./.test(t.id); }),
  'trap 围猎线默认不急（只有两条真突发提档）', trapU.map(function (t) { return t.id; }).join(','));
var errs = ST.cfg._check.effect().filter(function (e) { return /tag\./.test(e); });
ok(!errs.length, 'effect._check 的 tag 断言通过', errs.join('; '));

/* ---------- 2. 实例带出三标签 ---------- */
console.log('\n[2] 实例带出');
var s2 = ST.rt.engine.newRun(1, {});
var tpl2 = ts.filter(function (t) { return t.urgency === 1 && t.priority === 2 && t.decay === 2; })[0];
if (!tpl2) tpl2 = ts[0];
var ins2 = ST.svc.inst.build(tpl2, s2, 'tagtest1');
ok(ins2.urgency === tpl2.urgency && ins2.priority === tpl2.priority && ins2.decayLvl === tpl2.decay,
  'build 实例带出 urgency/priority/decayLvl',
  [ins2.urgency, ins2.priority, ins2.decayLvl].join(',') + ' vs ' + [tpl2.urgency, tpl2.priority, tpl2.decay].join(','));
ok(ins2.decay === (tpl2.decay >= 1), 'decay 布尔兼容（= decayLvl≥1）');

/* ---------- 3. 紧急度 → 搁置累计加权 ---------- */
console.log('\n[3] urgency 搁置加权');
var u0 = ts.filter(function (t) { return t.source === 'bureau' && t.size === 1; })[0];
if (!u0) u0 = ts.filter(function (t) { return t.size === 1; })[0];
function skipOnce(tpl, u) {
  var old = tpl.urgency; tpl.urgency = u;
  var s = ST.rt.engine.newRun(1, {});
  s.monthEvents = { y: 1, m: 2, items: [{ uid: 'x1', tplId: tpl.id }], done: [] };
  G.settleSkips(s);
  tpl.urgency = old;
  return { led: s.skipLedger, attrs: s.attrs };
}
var rA = skipOnce(u0, 0), rB = skipOnce(u0, 2);
var src = u0.source || 'bureau';
ok(near(rA.led[src], 1, 0.001), 'u=0 拖一件 size1 记 1 格', rA.led[src]);
ok(near(rB.led[src], 2, 0.001), 'u=2 拖同一件记 2 格（拖一次顶两次）', rB.led[src]);
/* 件数触发：acc 已提至 6（2026-11-18 搁置人头税整改）——u2 连拖三件（3×2=6 格）越过，
 * u2 连拖两件（4 格）与 u0 连拖两件都在阈值内不扣 */
function skipN(tpl, u, n) {
  var old = tpl.urgency; tpl.urgency = u;
  var s = ST.rt.engine.newRun(1, {});
  var items = []; for (var i = 0; i < n; i++) items.push({ uid: 'x' + i, tplId: tpl.id });
  s.monthEvents = { y: 1, m: 2, items: items, done: [] };
  var net0 = s.attrs.net;
  G.settleSkips(s);
  tpl.urgency = old;
  return { net: s.attrs.net - net0, trace: s._lastSkipTrace };
}
var two0 = skipN(u0, 0, 2), two2 = skipN(u0, 2, 2), three2 = skipN(u0, 2, 3);
ok(three2.net < 0 && two2.net === 0 && two0.net === 0, '紧急事连拖三件才扣人脉、两件以内不扣（acc=6）',
  'u2×3 netΔ=' + three2.net + ' u2×2 netΔ=' + two2.net + ' u0×2 netΔ=' + two0.net);

/* ---------- 4. 重要度 → 拖了挂账 ---------- */
console.log('\n[4] priority 挂账');
function skipPri(tpl, pri, n) {
  var old = tpl.priority; tpl.priority = pri;
  var s = ST.rt.engine.newRun(1, {});
  var items = []; for (var i = 0; i < n; i++) items.push({ uid: 'x' + i, tplId: tpl.id });
  s.monthEvents = { y: 1, m: 2, items: items, done: [] };
  var net0 = s.attrs.net, risk0 = s.reviewRisk || 0;
  G.settleSkips(s);
  tpl.priority = old;
  return { net: s.attrs.net - net0, risk: (s.reviewRisk || 0) - risk0 };
}
var p4 = skipPri(u0, 2, 4), p0n = skipPri(u0, 0, 4);
/* 两组都吃 bySource 基础代价（同模板同来源），p2 组应额外多一份挂账（net 更低） */
ok(p4.net < p0n.net - 0.1, '头等事拖满阈值比常规多扣人脉（挂账叠加）',
  'p2 netΔ=' + p4.net + ' p0 netΔ=' + p0n.net);
ok(p4.risk > 0 && p0n.risk === 0, '头等事拖满阈值涨审查风险',
  'p2 riskΔ=' + p4.risk);
ok(p4.net > -3.5, '挂账幅度有限（上面记一笔，不是打穿）', p4.net);

/* ---------- 5. 重要度 → 办理加成分侧乘 ---------- */
console.log('\n[5] priority 办理分侧乘');
var s5 = ST.rt.engine.newRun(1, {});
function dOf(pri, tier) {
  var t = {
    id: 't.T.a', line: 'gov', phase: 1, roles: ['C'], size: 1, cluster: 'office_affairs',
    source: 'bureau', decay: 0, urgency: 0, priority: pri, flags: {}, slots: {}, opts: []
  };
  return ST.svc.inst.optDelta(s5, tier, 1, {}, t);
}
/* 口径：d.net = 四档基线(A.great.net=-1.8)×k + 来源加成(SB.bureau.great.net=+1.2)×k×侧系数。
 * 基线本身是负的（较真得罪同僚），来源加成只缩放自己的那一份。 */
var k5 = 1 * ST.svc.inst.coreCoef(s5);
var A5 = ST.cfg.settle.attrDelta, SB5 = ST.cfg.effect.srcAttr.bureau;
var g0 = dOf(0, 'great'), g2 = dOf(2, 'great');
var gExp0 = (A5.great.net + SB5.great.net) * k5;
var gExp2 = A5.great.net * k5 + SB5.great.net * k5 * TG.priGain[2];
ok(near(g0.net, gExp0, 0.11), 'pri=0 时 srcAttr 原样叠加',
  g0.net + ' vs ' + gExp0.toFixed(2));
ok(near(g2.net, gExp2, 0.11), '头等事办漂亮：正向加成 ×1.3、基线不动',
  g2.net + ' vs ' + gExp2.toFixed(2));
var b0 = dOf(0, 'poor'), b2 = dOf(2, 'poor');
var bExp2 = A5.poor.net * k5 + SB5.poor.net * k5 * TG.priLoss[2];
ok(near(b2.net, bExp2, 0.11), '头等事办砸：负向加成 ×1.3',
  b2.net + ' vs ' + bExp2.toFixed(2));
ok(near(g2.risk, g0.risk, 0.001), 'risk 不随重要度缩放（底线账）',
  g0.risk + ' vs ' + g2.risk);

/* ---------- 6. 重要度 → 放一放更难放掉 ---------- */
console.log('\n[6] priority 放一放折减');
var dr0 = ST.svc.pool.dropRate({ source: 'people', priority: 0 }, 1);
var dr2 = ST.svc.pool.dropRate({ source: 'people', priority: 2 }, 1);
ok(near(dr0, 0.25, 0.001) && near(dr2, 0.25 * TG.priDrop[2], 0.001),
  '头等事放一放出池率 ×0.6', dr0 + ' vs ' + dr2);

/* ---------- 7. 易恶化 → 阈值分层 ---------- */
console.log('\n[7] decay 恶化分层');
ok(G.deriveAtOf({ decay: 0 }) === 14 && G.deriveAtOf({ decay: 1 }) === 10 &&
   G.deriveAtOf({ decay: 2 }) === 6, 'deriveAtOf 按 decay 档取 14/10/6');
var t7 = ST.svc.inst.build(ts[0], s2, 'tagtest7');
ok(typeof t7.decayLvl === 'number', '实例 decayLvl 是数值档', t7.decayLvl);

/* ---------- 8. 标注合理性抽查（措辞 vs 标签）---------- */
console.log('\n[8] 标注抽查');
function byId(id) { return ts.filter(function (t) { return t.id === id; })[0]; }
var inc = ts.filter(function (t) { return t.source === 'incident'; })[0];
ok(inc && inc.urgency === 2, '突发模板全部紧急', inc && inc.id);
var u2s = ts.filter(function (t) { return t.urgency === 2 && t.source !== 'incident'; });
ok(u2s.length > 40, '文本规则的紧急事有量（超期/汛情/舆情类）', u2s.length + ' 条');
var d2s = ts.filter(function (t) { return t.decay === 2; });
ok(d2s.length > 40, '易恶化事有量（隐患/事故/信访类）', d2s.length + ' 条');
/* 只查会进日常池的模板：derive 线是「恶化后的第二段」，不进池、
 * instances 里也强制 decay=false，其 decay 标注没有机制消费者
 * （如 drv2.E8.a 防汛挂牌督办＝已进入程序处置，标 0 与同线督查类一致）。 */
var d0Old = ts.filter(function (t) {
  return (t.line || 'gov') !== 'derive' &&
         t.decay === 0 && /隐患|事故|信访|舆情/.test(t.title + t.body);
});
ok(!d0Old.length, '隐患类不该标成不易恶化', d0Old.slice(0, 5).map(function (t) { return t.id; }).join(','));

console.log('\n==== ' + pass + ' PASS / ' + fail + ' FAIL ====');
process.exit(fail ? 1 : 0);
