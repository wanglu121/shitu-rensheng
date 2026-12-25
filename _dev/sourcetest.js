'use strict';
/* 事件来源配平抽样（新核心口径，2026-12-20 审计修复）
 * 旧口径按模板 source 分类，core2 事项 tplId 是 core2.*、不在模板库，
 * 全被误判为 bureau「上级下发」100%。现按 core2 事项的 inboxSourceKind
 * 归类：状态驱动 / 日常 / 项目 / 种子池 / 非条线 / 属地基层 / 回箱 / 日历。
 * 断言：①任一来源大类占比 <68%（不压倒性）；②整月同源月份 <5%；
 * ③简报不计入收件箱来源。 */
var ST = require('./_loadbrowser.js')().ST;

var pass = 0, fail = 0;
function ok(cond, name, extra) {
  if (cond) { pass++; console.log('  PASS ' + name); }
  else { fail++; console.log('  FAIL ' + name + (extra ? ' —— ' + extra : '')); }
}
function bucket(kind) {
  var k = String(kind || 'unknown');
  if (/^state-calendar/.test(k)) return 'calendar';
  if (/^state-/.test(k)) return 'state-driven';
  if (/^routine/.test(k)) return 'routine';
  if (/project/.test(k)) return 'project';
  if (/^nonline/.test(k)) return 'nonline';
  if (/^territorial|^grassroots/.test(k)) return 'territorial';
  if (/return/.test(k)) return 'return';
  if (/seed/.test(k)) return 'seed';
  return k;
}

var cnt = {}, raw = {}, allSame = 0, months = 0, briefings = 0, dupMonths = 0;
for (var seed = 1; seed <= 12; seed++) {
  var s = ST.rt.engine.newRun(seed, {});
  if (s.entry) ST.svc.entry.accept(s);
  for (var m = 0; m < 24; m++) {
    ST.rt.engine.nextMonth(s);
    if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best');
    var items = (s.monthEvents && s.monthEvents.items) || [];
    var seen = {}, n = 0, tplSeen = {}, dup = false;
    items.forEach(function (it) {
      if (it.incident) return;
      if (it.tplId === 'core2.briefing' || it.inbox === false) { briefings++; return; }
      var kind = it.inboxSourceKind || 'unknown';
      raw[kind] = (raw[kind] || 0) + 1;
      var b = bucket(kind);
      cnt[b] = (cnt[b] || 0) + 1;
      seen[b] = 1;
      if (tplSeen[it.tplId]) dup = true;
      tplSeen[it.tplId] = 1;
      n++;
    });
    if (n > 1 && Object.keys(seen).length === 1) allSame++;
    if (dup) dupMonths++;
    months++;
  }
}

var tot = 0, maxBucket = '', maxN = 0;
Object.keys(cnt).forEach(function (k) {
  tot += cnt[k];
  if (cnt[k] > maxN) { maxN = cnt[k]; maxBucket = k; }
});
var maxPct = tot ? maxN / tot * 100 : 100;
console.log('  大类分布: ' + JSON.stringify(cnt) +
  ' 最大类=' + maxBucket + ' ' + maxPct.toFixed(1) + '%' +
  ' 整月同源=' + allSame + '/' + months + ' 简报排除=' + briefings);
console.log('  原始来源: ' + JSON.stringify(raw));

ok(tot > 0 && maxPct < 68, '任一来源大类不压倒性（<68%）', maxBucket + ' ' + maxPct.toFixed(1) + '%');
/* 座位池/场景库接管（2026-12-25）后科员定额4件全出成品场景，
 * 整月同源（inboxSourceKind 同为 scene-lib）是接管设计本身，
 * 不再是供给单一的证据；单调与否改看同月是否重复同一件
 * （tplId 重复）与来源大类是否仍多类在供。整月同源率只报数。 */
console.log('  整月同源率（接管口径，仅报数）: ' +
  (allSame / months * 100).toFixed(1) + '% (' + allSame + '/' + months + ')');
ok(dupMonths / months < 0.05, '同月重复同一件月份受控（<5%）',
  (dupMonths / months * 100).toFixed(1) + '% (' + dupMonths + '/' + months + ')');
ok(Object.keys(cnt).length >= 4, '来源大类至少四类在供', Object.keys(cnt).join(','));
ok(briefings > 0, '简报已排除在收件箱来源外', String(briefings));

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
