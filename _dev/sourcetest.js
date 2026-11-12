'use strict';
/* 事件来源配平抽样（用户 2026-11-10：「上级下发的会不会太多了」）
 * 用 _loadbrowser.js 按 index.html 的真实 <script> 顺序加载 —— 那是玩家看到的
 * 内容库顺序，_loadall.js 的分层顺序会让 RNG 流不同、结果不可比。
 * 断言：①「上级下发」占比 < 68%；②「六月同源」月份 < 5%。
 */
var path = require('path');
var ST = require('./_loadbrowser.js')().ST;

var pass = 0, fail = 0;
function ok(cond, name, extra) {
  if (cond) { pass++; console.log('  PASS ' + name); }
  else { fail++; console.log('  FAIL ' + name + (extra ? ' —— ' + extra : '')); }
}

var tpls = ST.content.templates;
function tplOf(id) {
  for (var i = 0; i < tpls.length; i++) if (tpls[i].id === id) return tpls[i];
  return null;
}

var cnt = {}, allSame = 0, months = 0, byLine = {};
for (var seed = 1; seed <= 12; seed++) {
  var s = ST.rt.engine.newRun(seed, {});
  if (s.entry) ST.svc.entry.accept(s);
  for (var m = 0; m < 24; m++) {
    ST.rt.engine.nextMonth(s);
    if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best');
    var items = (s.monthEvents && s.monthEvents.items) || [];
    var seen = {};
    items.forEach(function (it) {
      if (it.incident) return;
      var t = tplOf(it.tplId);
      var src = (t && t.source) || 'bureau';
      cnt[src] = (cnt[src] || 0) + 1;
      seen[src] = 1;
    });
    var n = items.filter(function (x) { return !x.incident; }).length;
    var N = (ST.svc.gen && ST.svc.gen.SLOTS) || 8;
    if (n === N && Object.keys(seen).length === 1) {
      allSame++;
      var ln = ST.svc.inst.lineOf(s);
      byLine[ln] = (byLine[ln] || 0) + 1;
    }
    months++;
  }
}

var tot = 0; Object.keys(cnt).forEach(function (k) { tot += cnt[k]; });
var bureauPct = (cnt.bureau || 0) / tot * 100;
console.log('  分布: ' + JSON.stringify(cnt) +
  ' 六月同源=' + allSame + '/' + months + ' ' + JSON.stringify(byLine));

ok(bureauPct < 68, '「上级下发」占比不再压倒性（<68%）', bureauPct.toFixed(1) + '%');
ok(allSame / months < 0.05, '六月同源月份极少（<5%）',
  (allSame / months * 100).toFixed(1) + '% (' + allSame + '/' + months + ')');

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
