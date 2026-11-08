/* 晋升阻塞原因统计：把 tryPromote 的每次返回按 reason 归因，
 * 判断某条路线到底是被「政绩门槛 / 年限 / 绩效不合格 / 概率太低」卡住的。 */
var path = require('path');
global.window = global;
var ST = require('./_loadall.js')();

function pickTier(ev, want) {
  var o = null;
  ev.opts.forEach(function (x) { if (x.tier === want) o = x; });
  return o || ev.opts[0];
}
function recover(s) {
  if (ST.svc.rest.can(s, 'sportFree').ok) ST.svc.rest.apply(s, 'sportFree');
  if (s.attrs.health < 70 && ST.svc.rest.can(s, 'rest').ok) ST.svc.rest.apply(s, 'rest');
  if (s.attrs.health < 45 && ST.svc.rest.can(s, 'leaveWeek').ok) ST.svc.rest.apply(s, 'leaveWeek');
  if (s.attrs.health < 30 && (s.money || 0) > 20000 && ST.svc.rest.can(s, 'sanatorium').ok) ST.svc.rest.apply(s, 'sanatorium');
}
function play(mode, years, seed) {
  var s = ST.rt.engine.newRun(seed, {});
  var seen = {}, byLv = {};
  var orig = ST.svc.promote.tryPromote;
  ST.svc.promote.tryPromote = function (st, opt) {
    var r = orig.apply(this, arguments);
    if (st === s) {
      var key = r.called ? ('roll:' + (r.ok ? '升' : '未中 p=' + (r.info ? (r.info.p * 100).toFixed(0) : '?'))) : (r.reason || '?');
      key = key.replace(/[\d.]+/g, '#');
      seen[key] = (seen[key] || 0) + 1;
      var lb = byLv[st.lv] || (byLv[st.lv] = { n: 0, ok: 0, p: 0, pol: 0, need: 0 });
      lb.n++;
      if (r.called && r.ok) lb.ok++;
      if (r.info) { lb.p += r.info.p; lb.pol += r.info.norms.detail.polPts; lb.need += (r.info.norms.detail.need || 0); lb.S = (lb.S||0) + r.info.S; lb.comp = (lb.comp||0) + r.info.comp; }
    }
    return r;
  };
  for (var i = 0; i < years * 12; i++) {
    if (s.over) break;
    ST.svc.gen.instances(s).filter(function (e) { return e.incident && !e.done; }).forEach(function (ev) {
      var o = pickTier(ev, mode);
      var rec = ST.svc.gen.markDone(s, ev.uid, ev.opts.indexOf(o));
      if (rec) ST.svc.apply.delta(s, rec.d || {}, { tier: rec.tier });
    });
    var list = ST.svc.gen.instances(s).filter(function (e) { return !e.done && !e.incident; });
    var left = ST.svc.gen.slotsLeft(s);
    for (var k = 0; k < list.length && left > 0; k++) {
      var o2 = pickTier(list[k], mode);
      var rec2 = ST.svc.gen.markDone(s, list[k].uid, list[k].opts.indexOf(o2));
      if (!rec2) continue;
      ST.svc.apply.delta(s, rec2.d || {}, { tier: rec2.tier });
      left--;
    }
    recover(s);
    ST.rt.engine.nextMonth(s);
    if (s.pendingOffer && ST.svc.offers) { try { ST.svc.offers.apply(s, 0); } catch (e) { } }
  }
  ST.svc.promote.tryPromote = orig;
  return { seen: seen, byLv: byLv, s: s };
}

[['pass', '圆融'], ['good', '务实'], ['great', '较真']].forEach(function (m) {
  var agg = {}, lvAgg = {};
  for (var i = 0; i < 6; i++) {
    var r = play(m[0], 35, 1000 + i * 37);
    Object.keys(r.seen).forEach(function (k) { agg[k] = (agg[k] || 0) + r.seen[k]; });
    Object.keys(r.byLv).forEach(function (k) {
      var t = lvAgg[k] || (lvAgg[k] = { n: 0, ok: 0, p: 0, pol: 0 });
      t.n += r.byLv[k].n; t.ok += r.byLv[k].ok; t.p += r.byLv[k].p; t.pol += r.byLv[k].pol;
      t.S = (t.S||0) + (r.byLv[k].S||0); t.comp = (t.comp||0) + (r.byLv[k].comp||0);
    });
  }
  console.log('\n===== ' + m[1] + ' =====');
  Object.keys(agg).sort(function (a, b) { return agg[b] - agg[a]; }).forEach(function (k) {
    console.log('  ' + agg[k] + ' 次  ' + k);
  });
  console.log('  按等级的尝试/成功/平均p/平均S/平均comp/平均政绩：');
  Object.keys(lvAgg).sort(function (a, b) { return a - b; }).forEach(function (k) {
    var t = lvAgg[k];
    if (!t.n) return;
    console.log('    lv' + k + '  ' + t.n + ' 次  成功 ' + t.ok +
      '  p ' + (t.p / t.n * 100).toFixed(0) + '%' +
      '  S ' + ((t.S||0) / t.n).toFixed(2) +
      '  comp ' + ((t.comp||0) / t.n).toFixed(2) +
      '  政绩 ' + (t.pol / t.n).toFixed(0));
  });
});
