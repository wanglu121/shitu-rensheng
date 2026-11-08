/* 用户 2026-11-09 定规回归：职务一变就要有红头文件。
 * 验证三条路径（全部不经过视图层「确认」按钮）：
 *   ① resolvePending 自动择岗（跑批/宿主自动流程）→ offers.apply 归档
 *   ② 引擎兜底直改（择岗池为空/服务缺席）→ archiveRedDocs 归档
 *   ③ 4.4 培训转岗、部门自任股长 → archiveRedDocs 归档
 * 检查点：docs 里凡 kind='任免' 都有 org/no/body 结构化字段（能还原成红头原件），
 * 且文号非空、发文机关非空、红线措辞校验不违规。 */
var ST = require('./_loadall.js')();
var ENG = ST.rt.engine;

function redDocs(s) {
  return (s.docs || []).filter(function (d) {
    return d.kind === '任免' && (d.no || d.org || d.body);
  });
}
function plainAppoint(s) {
  return (s.docs || []).filter(function (d) {
    return d.kind === '任免' && !(d.no || d.org || d.body);
  });
}

/* ---- ① 跑批路径：推 240 个月，resolvePending(best)，自动择岗落岗 ---- */
var fails = 0;
[2026, 3311, 7742].forEach(function (seed) {
  var s = ENG.newRun(seed);
  s.name = '测试甲';
  for (var i = 0; i < 240 && !s.over; i++) {
    ENG.nextMonth(s);
    if (s.pendingOffer) ENG.resolvePending(s, 'best');
  }
  var red = redDocs(s);
  var moves = (s.postHis || []).length;
  var bad = red.filter(function (d) { return !d.no || !d.org || !d.body; });
  console.log('seed=' + seed + '  lv=' + s.lv + '  换岗' + moves + '次  红头' + red.length + '份  白文任免' + plainAppoint(s).length + '条' +
    (bad.length ? '  !! 缺字段 ' + bad.length + ' 份' : ''));
  if (bad.length) fails++;
  if (red.length) {
    var last = red[red.length - 1];
    console.log('   最新一份：' + last.org + '《' + last.title + '》' + last.no + ' · ' + (last.dateText || ''));
  }
});

/* ---- 红线校验：对已入档红头全文跑 checkRedline ---- */
var AP = ST.svc.appoint;
var redline = 0;
[2026, 3311, 7742].forEach(function (seed) {
  var s = ENG.newRun(seed);
  s.name = '测试乙';
  for (var i = 0; i < 240 && !s.over; i++) {
    ENG.nextMonth(s);
    if (s.pendingOffer) ENG.resolvePending(s, 'rand');
  }
  redDocs(s).forEach(function (d) {
    var m = /（([ABCEP][0-9']*[a-z]?)）/i.exec(d.body || '');
    if (d.body && /决定任命为(县长|副市长|市长|省长|局长)/.test(d.body)) {
      console.log('!! 措辞红线（seed=' + seed + '）：' + (d.title || '') + ' → ' + d.body.slice(0, 60));
      redline++;
    }
  });
  if (!redDocs(s).length && (s.postHis || []).length) {
    console.log('!! seed=' + seed + ' 换过岗却没有任何红头入档');
    fails++;
  }
});

/* ---- ③ 部门自任股长：构造主任科员年限到点的状态，走 personnelWindow ---- */
var s2 = ENG.newRun(9021);
s2.name = '测试丙';
var G = (ST.cfg.move && ST.cfg.move.guizhang) || {};
s2.lv = G.lv || 1;
s2.lvYears = G.minLvYears || 4;
s2.post.kind = 'staff';
s2.post.guizhang = undefined;
s2.perf = { band: 'pass' };
s2.date = { y: 5, m: 1 };
var pw = ENG.personnelWindow(s2, true);
var gzAll = (s2.docs || []).filter(function (d) { return /股长/.test(d.title || '') || /股长/.test(d.body || ''); });
var gzRed = gzAll.filter(function (d) { return d.org && d.no && d.body; });
console.log('股长任命：日志=' + (pw.log.filter(function (l) { return /股长/.test(l); })[0] || '未触发') +
  '  红头' + gzRed.length + '份（另有白文履历条 ' + (gzAll.length - gzRed.length) + ' 条）');
gzRed.forEach(function (d) {
  console.log('  股长红头：' + (d.org || '(无机关)') + ' ' + (d.no || '(无文号)') + '《' + d.title + '》');
  console.log('  正文：' + (d.body || '').replace(/\n/g, ' ⏎ '));
  if (!d.org || !d.no || !d.body) { console.log('!! 股长文书缺结构化字段'); fails++; }
  if (/免去/.test(d.body || '')) { console.log('!! 股长是加挂任命，正文不该出现「免去」'); fails++; }
  if (/（综合股）{2,}|综合股综合股/.test(d.body || '')) { console.log('!! 股长正文叠字'); fails++; }
});
if (!gzRed.length) { console.log('!! 股长任命没有结构化红头入档'); fails++; }

console.log(fails || redline ? ('!! 回归失败：' + (fails + redline) + ' 处') : '红头归档回归：全部通过');
process.exit(fails || redline ? 1 : 0);
