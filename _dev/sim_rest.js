/* 验证「主动休整 → 健康可恢复 → idle 可脱困」整局链路。
 * 加载完整运行时，模拟一个会管理健康的玩家：每月办事件，血<70 且存款够就修养(+8)。 */
global.window = global;
var ST = require('./_loadall.js')();
var E = ST.rt.engine, G = ST.svc.gen, AP = ST.svc.apply, R = ST.svc.rest;
var TIER = { poor: 0, pass: 1, good: 2, great: 3 };

function autoPlay(s) {
  var items = (s.monthEvents && s.monthEvents.items) || [];
  var slots = (G.slotsLeft ? G.slotsLeft(s) : 3);
  var n = 0, done = 0;
  items.forEach(function (ev) {
    if (ev.incident || ev.done || n >= slots) return;
    var ins = G.byUid(s, ev.uid); if (!ins || !ins.opts || !ins.opts.length) return;
    var opts = ins.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; });
    var pick = opts[0], idx = ins.opts.indexOf(pick);
    var rec = G.markDone(s, ev.uid, idx);
    if (rec) { AP.delta(s, rec.d, null, rec.tier); if (ST.svc.perf && ST.svc.perf.addTier) ST.svc.perf.addTier(s, rec.tier); n++; done++; }
  });
  items.forEach(function (ev) {
    if (!ev.incident || ev.done) return;
    var ins = G.byUid(s, ev.uid); if (!ins || !ins.opts || !ins.opts.length) return;
    var opts = ins.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; });
    var pick = opts[0], idx = ins.opts.indexOf(pick);
    var rec = G.markDone(s, ev.uid, idx);
    if (rec) { AP.delta(s, rec.d, null, rec.tier); if (ST.svc.perf && ST.svc.perf.addTier) ST.svc.perf.addTier(s, rec.tier); }
  });
}

function restIfLow(s) {
  // 血<70 且存款够，优先疗养(+20, 15000)快速拉回履职线；否则修养(+8, 3000)；否则免费运动(+3)
  if ((s.attrs.health || 0) < 70) {
    if ((s.money || 0) >= 15000) { var t = R.apply(s, 'sanatorium'); if (t.ok) return 'sanatorium +' + t.gained; }
    if ((s.money || 0) >= 3000) { var r = R.apply(s, 'rest'); if (r.ok) return 'rest +' + r.gained; }
  }
  var f = R.apply(s, 'sportFree'); if (f.ok) return 'sportFree +' + f.gained;
  return null;
}

var seed = parseInt(process.argv[2] || '20261111', 10);
var s = E.newRun(seed, {});
var g = 0, minHp = 100, maxLv = 0, everIdle = false, recoveredFromIdle = false, wasIdle = false;
var restMonths = 0;
while (!s.over && g++ < 600) {
  E.nextMonth(s);
  autoPlay(s);
  var rs = restIfLow(s);
  if (rs) restMonths++;
  /* 完成「待择岗」：晋升/降级/调动生成候选池后，玩家须选岗才真正落定（offers.apply 内 s.lv=c.lv）。
   * 仿真自动选第一个候选，验证整条晋升链路闭环。 */
  if (s.pendingOffer && ST.svc.offers && ST.svc.offers.apply) {
    var pa = ST.svc.offers.apply(s, 0);
    if (pa) restMonths++; // 占位，避免 lint 未用
  }
  if (s.attrs.health < minHp) minHp = s.attrs.health;
  if (s.lv > maxLv) maxLv = s.lv;
  var idleNow = !!(s.post && s.post.idle);
  if (idleNow) everIdle = true;
  if (wasIdle && !idleNow) recoveredFromIdle = true;
  wasIdle = idleNow;
  if (g % 12 === 0 || s.over) {
    var pr = ST.svc.promote.tryPromote(s, { org: true, diag: true });
    console.log('月' + g + ' lv=' + s.lv + ' age=' + s.age + ' hp=' + s.attrs.health +
      ' money=' + Math.round(s.money || 0) + ' idle=' + idleNow + ' post=' + (s.post && s.post.title) +
      ' | tryPromote called=' + pr.called + ' ok=' + pr.ok + ' reason=' + (pr.reason || '-') +
      ' S=' + (pr.S != null ? pr.S.toFixed(3) : '-') + ' p=' + (pr.p != null ? pr.p.toFixed(1) + '%' : '-'));
  }
}
console.log('--- 终局 ---');
console.log('seed=' + seed + ' 终止=' + (s.over || 'alive') + ' age=' + s.age + ' lv=' + s.lv +
  ' 峰值lv=' + maxLv + ' 最低hp=' + minHp.toFixed(1) + ' 休整月次=' + restMonths +
  ' 曾落闲职=' + everIdle + ' 脱困=' + recoveredFromIdle);
