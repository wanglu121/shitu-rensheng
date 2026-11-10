#!/usr/bin/env node
/* _dev/probe_promo.js —— 诊断晋升为何不发生：逐人事窗口打印 tryPromote 明细 */
'use strict';
global.window = global;
var ST = require('./_loadall.js')();
var E = ST.rt.engine, G = ST.svc.gen, PUN = ST.svc.punish, OF = ST.svc.offers, AP = ST.svc.apply;
var TIER = { poor: 0, pass: 1, good: 2, great: 3 }, ATTS = ['full', 'partial', 'shift', 'refuse'];

function autoPlay(s) {
  var items = (s.monthEvents && s.monthEvents.items) || [];
  items.forEach(function (ev) {
    if (ev.done) return;
    var ins = G.byUid(s, ev.uid);
    if (!ins || !ins.opts || !ins.opts.length) return;
    var opts = ins.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; });
    var pick = opts[opts.length - 1], idx = ins.opts.indexOf(pick);
    var rec = G.markDone(s, ev.uid, idx);
    if (rec) { AP.delta(s, rec.d, null, rec.tier); if (ST.svc.perf.addTier) ST.svc.perf.addTier(s, rec.tier); }
  });
}

var sd = parseInt(process.argv[2] || '20261111', 10);
var s = E.newRun(sd, {});
var guard = 0, prevM = s.date.y * 12 + s.date.m;
var win = 0;
console.log('seed=' + sd + ' 起点 lv=' + s.lv + ' post=' + JSON.stringify(s.post));
while (!s.over && guard++ < 1300) {
  E.nextMonth(s);
  if (s.pendingReview) PUN.resolveReview(s, ATTS[guard % 4]);
  if (s.pendingOffer) E.resolvePending(s, 'best');
  if (s._pendingDemote && !s.pendingOffer && OF.makePending(s, 'demote')) E.resolvePending(s, 'best');
  autoPlay(s);
  // 每次跨年(1月)后打印晋升考察详情
  if (s.date.m === 1 && s.date.y >= 2) {
    win++;
    var pr = ST.svc.promote.tryPromote(s, { org: true });
    var info = pr.info || {};
    console.log('Y' + s.date.y + ' lv=' + s.lv + ' age=' + s.age +
      ' hp=' + (s.attrs.health).toFixed(1) + ' risk=' + (s.attrs.risk).toFixed(1) +
      ' idle=' + !!(s.post && s.post.idle) +
      ' lvYears=' + (s.lvYears || 0) + ' postYears=' + (s.postYears || 0) +
      ' perf=' + (s.perf && s.perf.band) + ' S=' + (info.S != null ? info.S.toFixed(3) : '-') +
      ' p=' + (info.p != null ? (info.p * 100).toFixed(1) + '%' : '-') +
      ' called=' + !!pr.called + ' ok=' + !!pr.ok +
      ' reason=' + (pr.reason || '') + ' polGot=' + (info.norms && info.norms.detail && info.norms.detail.polPts));
  }
}
console.log('结束原因=' + (s.over && s.over.reason) + ' 峰值lv=' + s.lv + ' 局数月=' + guard);
