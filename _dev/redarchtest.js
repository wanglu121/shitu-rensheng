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

/* ---- 降级也要择岗（用户 2026-11-09：任何调动都玩家择岗，降级 1 选 1） ---- */
var PUN = ST.svc.punish;

/* a) 处分降级：记大过立即弹「降级 1 选 1」，落定降一级 + 红头入档 */
var s3 = ENG.newRun(5501);
s3.lv = 4; s3.post.kind = 'deputy'; s3.post.title = '副局长';
s3.lvYears = 2; s3.postYears = 1;
var rec3 = PUN.add(s3, 'major', { note: '测试' });
var pend3 = s3.pendingOffer;
console.log('处分降级：demoted=' + (rec3 && rec3.demoted) +
  '  待择岗=' + (pend3 ? pend3.type + '×' + pend3.list.length : '无') +
  '  note=' + (rec3 ? rec3.note : ''));
if (!pend3 || pend3.type !== 'demote' || pend3.list.length !== 1) {
  console.log('!! 处分降级未弹出「降级 1 选 1」'); fails++;
} else {
  var lvBefore = s3.lv;
  var r3 = ENG.resolvePending(s3, 'best');
  var red3 = (s3.docs || []).filter(function (d) { return d.kind === '任免' && d.org && d.no; });
  console.log('   落定：lv ' + lvBefore + ' → ' + s3.lv + '（' + s3.post.title + '），红头 ' + red3.length + ' 份' +
    (red3.length ? '，最新 ' + red3[red3.length - 1].org + ' ' + red3[red3.length - 1].no : ''));
  if (s3.lv !== lvBefore - 1) { console.log('!! 择岗落定后未降一级'); fails++; }
  if (!red3.length) { console.log('!! 降级择岗没有红头入档'); fails++; }
}

/* b) 占道时排队：晋升择岗未选时记大过，不许顶掉玩家选择权；下月落弹
 * 构造用 lv=2（副局长→局长）而非 lv=4（副县长→县长）：2026-11-16 用户口径
 * 「未入常不升一级政府正职」台阶闸门会拦下 lv4→lv5（县长）的晋升池，
 * 池空则 makePending(promote) 返回 null、无占道可排，测不到排队逻辑。 */
var s4 = ENG.newRun(5502);
s4.lv = 2; s4.post.kind = 'deputy';
ST.svc.offers.makePending(s4, 'promote');
PUN.add(s4, 'major', {});
console.log('占道降级：待择岗=' + s4.pendingOffer.type + '（未被顶掉）  排队=' + (s4._pendingDemote ? '"' + s4._pendingDemote.why + '"' : '无'));
if (s4.pendingOffer.type !== 'promote') { console.log('!! 处分降级顶掉了玩家的晋升择岗'); fails++; }
if (!s4._pendingDemote) { console.log('!! 占道时未排队'); fails++; }
ENG.resolvePending(s4, 'best');
var log4 = ENG.nextMonth(s4);
console.log('   下月落弹：' + (s4.pendingOffer ? s4.pendingOffer.type + '×' + s4.pendingOffer.list.length : '无') +
  '  队列=' + (s4._pendingDemote ? '未清' : '已清'));
if (s4.pendingOffer && s4.pendingOffer.type !== 'demote') { console.log('!! 排队落弹类型不对'); fails++; }
if (s4._pendingDemote) { console.log('!! 落弹后队列未清'); fails++; }

/* c) 长跑确认：降级择岗通道不破坏既有跑批（含自动解决降级 offer） */
[5501, 5502, 5503].forEach(function (seed) {
  var s5 = ENG.newRun(seed);
  var demotes = 0;
  for (var i = 0; i < 300 && !s5.over; i++) {
    ENG.nextMonth(s5);
    if (s5.pendingOffer && s5.pendingOffer.type === 'demote') demotes++;
    if (s5.pendingOffer) ENG.resolvePending(s5, 'rand');
  }
  var red5 = (s5.docs || []).filter(function (d) { return d.kind === '任免' && d.org && d.no; });
  console.log('长跑 seed=' + seed + '：lv=' + s5.lv + ' 降级择岗 ' + demotes + ' 次，红头 ' + red5.length + ' 份');
  if (demotes && !red5.length) { console.log('!! 有降级择岗却无红头'); fails++; }
});

console.log(fails ? ('!! 降级择岗回归失败：' + fails + ' 处') : '降级择岗回归：全部通过');
process.exit(fails ? 1 : 0);
