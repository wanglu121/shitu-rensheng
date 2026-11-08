/* 晋升阻塞归因（2026-11-09）：按「职级 × 阻塞原因」统计年度窗口的放行情况。
 * 目的：分清「上不去」到底是 政绩门槛 / 最低年限 / 退休截断 / 概率没掷中。 */
var ST = require('./_loadall.js')();

function pickTier(ev, want) {
  var o = null;
  ev.opts.forEach(function (x) { if (x.tier === want) o = x; });
  return o || ev.opts[0];
}
function recover(s) {
  if (ST.svc.rest.can(s, 'sportFree').ok) ST.svc.rest.apply(s, 'sportFree');
  if (s.attrs.health < 75 && (s.money || 0) > 8000 && ST.svc.rest.can(s, 'rest').ok) ST.svc.rest.apply(s, 'rest');
  if (s.attrs.health < 50 && (s.money || 0) > 40000 && ST.svc.rest.can(s, 'sanatorium').ok) ST.svc.rest.apply(s, 'sanatorium');
  if (s.attrs.health < 35 && ST.svc.rest.can(s, 'leaveWeek').ok) ST.svc.rest.apply(s, 'leaveWeek');
}

var agg = {};
function bump(lv, key) { agg[lv] = agg[lv] || {}; agg[lv][key] = (agg[lv][key] || 0) + 1; }

['pass', 'good', 'great'].forEach(function (mode) {
  for (var sd = 1; sd <= 50; sd++) {
    var s = ST.rt.engine.newRun(sd * 13 + 7, {});
    var orig = ST.svc.promote.tryPromote;
    ST.svc.promote.tryPromote = function (ss, opt) {
      var lv = ss.lv;
      var r = orig.call(ST.svc.promote, ss, opt);
      if (ss !== s || !(opt && opt.org)) return r;      // 只看年度组织考察
      var k = 'ok';
      if (!r.called) {
        var re = r.reason || '';
        if (/政绩不足/.test(re)) k = 'gate';
        else if (/最低任职年限/.test(re)) k = 'minYears';
        else if (/退休截断/.test(re)) k = 'retire';
        else if (/处分|绩效/.test(re)) k = 'frozen';
        else if (/闲职/.test(re)) k = 'idle';
        else k = 'other:' + re.slice(0, 12);
      } else if (!r.ok) k = 'miss';
      bump(lv, k);
      if (/政绩不足/.test(r.reason || '')) {
        var pts = r.info && r.info.norms && r.info.norms.detail ? r.info.norms.detail.polPts : 0;
        agg[lv]._pts = (agg[lv]._pts || 0) + pts;   // 被门槛拦下时的平均政绩
      }
      return r;
    };
    for (var i = 0; i < 55 * 12; i++) {
      if (s.over) break;
      ST.svc.gen.instances(s).filter(function (e) { return e.incident && !e.done; }).forEach(function (ev) {
        var o = pickTier(ev, mode);
        var r = ST.svc.gen.markDone(s, ev.uid, ev.opts.indexOf(o));
        if (r) ST.svc.apply.delta(s, r.d || {}, { tier: r.tier });
      });
      var list = ST.svc.gen.instances(s).filter(function (e) { return !e.done && !e.incident; });
      var left = ST.svc.gen.slotsLeft(s);
      for (var k2 = 0; k2 < list.length && left > 0; k2++) {
        var ev2 = list[k2];
        var o2 = pickTier(ev2, mode);
        var r2 = ST.svc.gen.markDone(s, ev2.uid, ev2.opts.indexOf(o2));
        if (!r2) continue;
        ST.svc.apply.delta(s, r2.d || {}, { tier: r2.tier });
        left--;
      }
      recover(s);
      ST.rt.engine.nextMonth(s);
      if (s.pendingOffer && ST.svc.offers) { try { ST.svc.offers.apply(s, 0); } catch (e) { } }
    }
    ST.svc.promote.tryPromote = orig;
  }
});

var NAME = [];
for (var i = 0; i <= 11; i++) NAME.push(ST.cfg.ranks.byLv(i).short);
console.log('按职级的年度考察结果（三条路线 150 局合计）');
Object.keys(agg).sort(function (a, b) { return a - b; }).forEach(function (lv) {
  var o = agg[lv], tot = 0, parts = [];
  Object.keys(o).forEach(function (k) {
    if (k === '_pts') return;
    if (k === 'gate') return;
    tot += o[k];
  });
  var gate = o.gate || 0;
  parts.push('政绩门槛拦 ' + gate);
  ['minYears', 'retire', 'idle', 'frozen', 'miss', 'ok'].forEach(function (k) {
    if (o[k]) parts.push({ minYears: '年限未到', retire: '退休截断', idle: '闲职冻结', frozen: '处分/绩效', miss: '掷骰未中', ok: '通过' }[k] + ' ' + o[k]);
  });
  var extra = '';
  if (gate && o._pts) extra = '  平均政绩 ' + (o._pts / gate).toFixed(0);
  console.log('  ' + NAME[lv] + '(lv' + lv + ')  ' + parts.join(' · ') + extra);
});
