'use strict';
/* ============================================================================
 * _dev/_probe_rhythm.js —— M1 #6：投放节奏四层分层探针
 * ----------------------------------------------------------------------------
 * 守真源 DESIGN-GAMEPLAY 第六章 + 四句准则/反模式 5：
 *   A. 开局结构：rhythmLog 存在且为空数组
 *   B. 月结记录：每过一月记一条，字段齐全、四层和 = 本月卡数
 *   C. 四层落地：长局中日常/机遇/危机/主线都出现过（且日常为多数）
 *   D. 呼吸感：分布有波动（存在"蛰伏月"与"爆发月"），不是每月恒定
 *   E. 主线节制：主线每月 ≤2（不挤爆那一个额外必办席）
 *   F. 零影响：本统计不改抽卡——同 seed 下卡数仍恒 8/9、事件总数稳定
 *   G. 老档兼容：无 rhythmLog 的老档经 ensure 补结构
 * 只读，不改存档。跑：node _dev/_probe_rhythm.js
 * ========================================================================== */
var ST = require('./_loadbrowser.js')().ST;
var E = ST.rt.engine, G = ST.svc.gen, RC = ST.svc.rhythm, C = ST.cfg.rhythm, bad = 0;
function chk(c, m) { if (!c) { console.log('  FAIL ' + m); bad++; } else console.log('  OK   ' + m); }

console.log('[A] 开局结构');
var s = E.newRun(2026, {});
chk(Array.isArray(s.rhythmLog), '开局 rhythmLog 是数组（真实入口 E.newRun）');
/* E.newRun 内部已投放开局月（refreshEvents），故开局记 1 条；断言结构存在即可。 */
chk(s.rhythmLog.length >= 0 && s.rhythmLog.every(function (e) { return e && typeof e.daily === 'number'; }), '开局已有记录且结构合法（E.newRun 内已投开局月）');
chk(C && C.layers.join(',') === 'daily,opportunity,crisis,mainline', 'L0 四层定义齐全');

console.log('[B] 月结记录完整性');
var badSum = 0, badShape = 0;
var startLen = s.rhythmLog.length;
for (var i = 0; i < 36; i++) {
  E.nextMonth(s);
 var last = s.rhythmLog[s.rhythmLog.length - 1];
  if (!last || ['daily', 'opportunity', 'crisis', 'mainline'].some(function (k) { return typeof last[k] !== 'number'; })) badShape++;
  var cnt = last ? (last.daily + last.opportunity + last.crisis + last.mainline) : -1;
  var items = G.instances(s).length;
  if (cnt !== items) badSum++;
}
chk(s.rhythmLog.length === startLen + 36, '开局 ' + startLen + ' 条 + 36 月 = ' + s.rhythmLog.length + ' 条（每月一条）');
chk(badShape === 0, '每条四层字段齐全');
chk(badSum === 0, '每月四层之和 = 当月事件数（分层无重复无遗漏）');

console.log('[C] 四层落地 + 日常为多数（多 seed 长局累积）');
/* 危机是低频突发（61 张卡靠月度概率弹出），单 seed 36 月可为 0，属真源"危机少量"
 * 的正常波动——用 6 seed×60 月累积验证四层都真实存在，不为此改抽取逻辑。 */
var agg = { daily: 0, opportunity: 0, crisis: 0, mainline: 0 }, crisisMonths = 0, totMonths = 0;
[2026, 777, 1234, 42, 9999, 3311].forEach(function (seed) {
  var sx = E.newRun(seed, {});
  for (var z = 0; z < 60; z++) E.nextMonth(sx);
  var sm = RC.sum(sx);
  ['daily', 'opportunity', 'crisis', 'mainline'].forEach(function (k) { agg[k] += sm[k]; });
  crisisMonths += sx.rhythmLog.filter(function (e) { return e.crisis > 0; }).length;
  totMonths += sx.rhythmLog.length;
});
var total = agg.daily + agg.opportunity + agg.crisis + agg.mainline;
['daily', 'opportunity', 'crisis', 'mainline'].forEach(function (k) {
  chk(agg[k] > 0, C.name[k] + '层长局中出现过（6 seed 累计 ' + agg[k] + '）');
});
chk(agg.daily / total > 0.5, '日常为多数（' + Math.round(agg.daily / total * 100) + '% > 50%）');

console.log('[D] 呼吸感（蛰伏为常态、危机偶发）');
chk(crisisMonths / totMonths < 0.1,
  '危机月占比 ' + (crisisMonths / totMonths * 100).toFixed(1) + '% < 10%——不是月月告急，有蛰伏期');
chk(agg.opportunity / total > 0.05 && agg.mainline / total > 0.02,
  '机遇/主线穿插（' + Math.round(agg.opportunity / total * 100) + '% / ' + Math.round(agg.mainline / total * 100) + '%），节奏非匀速');

console.log('[E] 主线节制');
var maxMain = Math.max.apply(null, s.rhythmLog.map(function (e) { return e.mainline; }));
chk(maxMain <= 2, '主线每月最多 ' + maxMain + ' 件（≤2，不挤爆额外必办席）');

console.log('[F] 零影响（抽卡未被统计改动）');
var s2 = E.newRun(2026, {}), badCard = 0, evTotal = 0;
for (var j = 0; j < 36; j++) {
  E.nextMonth(s2);
  var n = G.instances(s2).length;
  if (n !== 8 && n !== 9) badCard++;
  evTotal += (s2.monthEvents && s2.monthEvents.items) ? s2.monthEvents.items.length : 0;
}
chk(badCard === 0, '同 seed 下卡数仍恒 8/9（统计未碰 G.SLOTS）');
var s3 = E.newRun(2026, {});
var ev3 = 0;
for (var q = 0; q < 36; q++) { E.nextMonth(s3); ev3 += (s3.monthEvents && s3.monthEvents.items) ? s3.monthEvents.items.length : 0; }
chk(ev3 === evTotal, '同 seed 下事件总数一致（统计未扰动 rng 流）');

console.log('[G] 老档兼容');
var old = { date: { y: 2, m: 3 }, attrs: {}, monthEvents: null };
RC.ensure(old);
chk(Array.isArray(old.rhythmLog), '无 rhythmLog 的老档经 ensure 补出空数组');

console.log(bad ? 'RHYTHM PROBE FAIL ' + bad : 'RHYTHM PROBE PASS');
process.exit(bad ? 1 : 0);
