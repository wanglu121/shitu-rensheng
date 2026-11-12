'use strict';
var ST = require('./_loadbrowser.js')().ST;
var A = ST.svc.apply, R = ST.svc.rest, E = ST.rt.engine, G = ST.svc.gen, PUN = ST.svc.punish;
var P = ST.svc.pool;
function tplOf(id) { return (ST.content.templates || []).filter(function (t) { return t.id === id; })[0]; }

function start(seed) {
  var s = E.newRun(seed, {});
  if (s.entry) ST.svc.entry.accept(s);
  return s;
}
function autoBest(s) {
  var insts = G.instances(s);
  var done = 0;
  for (var i = 0; i < insts.length && done < 4; i++) {
    var ev = insts[i];
    if (ev.incident || ev.done) continue;
    var oi = 0, best = -1e9;
    (ev.opts || []).forEach(function (o, k) { if ((o.d && (o.d.pol || 0)) > best) { best = o.d.pol || 0; oi = k; } });
    var rec = G.markDone(s, ev.uid, oi);
    if (rec) { A.delta(s, rec.d, { tier: rec.tier }); done++; }
  }
  return done;
}

// 1) 月度卡数 / 来源分布 / 名额 / 配额遵守
var cnt = {}, months = 0, badLen = 0, slotsOk = 0, slotsN = 0;
var srcByKind = { daily: {}, derived: {}, other: {} };
var quotaViolMonths = 0;
for (var seed = 1; seed <= 12; seed++) {
  var s = start(seed);
  for (var m = 0; m < 36; m++) {
    E.nextMonth(s);
    var items = (s.monthEvents && s.monthEvents.items) || [];
    var nonInc = items.filter(function (x) { return !x.incident; });
    if (nonInc.length !== 8) badLen++;
    months++;
    // 配额检查：单月各来源数（daily 路径应守 cap）
    var monthSrc = {};
    nonInc.forEach(function (it) {
      var t = tplOf(it.tplId);
      var src = (t && t.source) || 'bureau';
      cnt[src] = (cnt[src] || 0) + 1;
      monthSrc[src] = (monthSrc[src] || 0) + 1;
      var kind = it.derived ? 'derived' : 'daily';
      srcByKind[kind][src] = (srcByKind[kind][src] || 0) + 1;
    });
    // 校验 daily 路径配额（仅看非 derived 部分是否超 cap）
    var n = 8;
    var dailyItems = nonInc.filter(function (it) { return !it.derived; });
    var dailySrc = {};
    dailyItems.forEach(function (it) { var t = tplOf(it.tplId); var src = (t && t.source) || 'bureau'; dailySrc[src] = (dailySrc[src] || 0) + 1; });
    var viol = false;
    Object.keys(dailySrc).forEach(function (k) {
      var cap = P.srcCap(k, n);
      if ((dailySrc[k] || 0) > cap) viol = true;
    });
    if (viol) quotaViolMonths++;
    var sl = G.slotsLeft(s);
    slotsN++;
    if (sl === 4) slotsOk++;
    autoBest(s);
    if (s.pendingReview) PUN.resolveReview(s, 'partial');
  }
}
console.log('月度非突发卡数 != 8 的月数:', badLen, '/', months);
console.log('slotsLeft 恒为 4 的月数:', slotsOk, '/', slotsN);
console.log('daily 路径违反源配额(cap)的月数:', quotaViolMonths, '/', months);
console.log('来源分布(全部, 12局×36月合计):', JSON.stringify(cnt));
console.log('来源分布·仅 daily 路径:', JSON.stringify(srcByKind.daily));
console.log('来源分布·derived 路径:', JSON.stringify(srcByKind.derived));

// 2) 恢复途径限量
var s2 = start(7);
var c1 = R.can(s2, 'sportFree');
var a1 = R.apply(s2, 'sportFree');
var c2 = R.can(s2, 'rest');
var a2 = R.apply(s2, 'rest');
var c3 = R.can(s2, 'sanatorium');
console.log('恢复: 运动can=', c1.ok, ' 修养can=', c2.ok, ' 疗养can(应false)=', c3.ok, ' reason=', c3.reason);

// 3) 突发事件回血（crisis.health.low 选项0 heal +18）
var s3 = start(3);
var tpl = tplOf('crisis.health.low');
console.log('crisis.health.low 存在:', !!tpl, ' opts=', tpl && tpl.opts.length);
if (tpl) {
  var h0 = s3.attrs.health;
  var ins = ST.svc.inst.build(tpl, s3, 'x1');
  var d0 = ins.opts[0].d;
  console.log('选项0 d.heal(应18)=', d0 && d0.heal, ' 选项1 d.heal(应-6)=', ins.opts[1].d && ins.opts[1].d.heal);
  A.delta(s3, d0, { tier: 'pass' });
  console.log('健康 before=', h0, ' after heal+18=', s3.attrs.health);
}

// 4) 审查频率：低风险 vs 高风险（正确路径：resolveReview）
function reviewCount(seed, forceRisk) {
  var s = start(seed);
  var n = 0;
  for (var m = 0; m < 120; m++) {
    if (typeof forceRisk === 'number') s.attrs.risk = forceRisk;
    E.nextMonth(s);
    if (s.pendingReview) { n++; PUN.resolveReview(s, 'partial'); }
  }
  return n;
}
console.log('审查次数(120月) risk=5:', reviewCount(1, 5), ' risk=20:', reviewCount(1, 20), ' risk=70:', reviewCount(1, 70));
