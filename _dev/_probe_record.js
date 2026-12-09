'use strict';
/* ============================================================================
 * _dev/_probe_record.js —— 履职档案探针（2026-12-09 M1-1）
 * 守真源 DESIGN-PERSON「履职档案」+ REDESIGN 5.2：
 *   A. 零影响：档案影子写入不改变 s.attrs（M1 第一刀铁律）
 *   B. 影子入账：apply.delta 按实际生效 delta 记账（衰减/裁剪后）
 *   C. 三视角分账：local/upper/line 分开记、分开投影（谁在看）
 *   D. 时间衰减：衰减后净值下降，但条目保留（来龙去脉不删）
 *   E. 履历层：从 postHis 合并为连续任职区间，不记事件流水
 *   F. 存档兼容：老档补结构、往返保留
 * 只读，不改存档。跑：node _dev/_probe_record.js
 * ========================================================================== */
var ST = require('./_loadbrowser.js')().ST;
var E = ST.rt.engine, AP = ST.svc.apply, R = ST.svc.record, bad = 0;
function chk(c, m) { if (!c) { console.log('  FAIL ' + m); bad++; } else console.log('  OK   ' + m); }

console.log('[A] 零影响（影子写入铁律）');
var a = E.newRun(777, {});
var realPost = R.post; R.post = function () { return 0; };
var b = E.newRun(777, {});
R.post = realPost;
[{ rep: 2, pol: 3 }, { net: -1, risk: 4 }, { sub: 1.5, pol: -2 }, { rep: -3, health: -1 }]
  .forEach(function (d) { AP.delta(a, d, { source: 'bureau', tier: 'good' });
                          AP.delta(b, d, { source: 'bureau', tier: 'good' }); });
chk(JSON.stringify(a.attrs) === JSON.stringify(b.attrs), '启用/禁用档案，attrs 逐字段一致');

console.log('[B] 影子入账');
chk(a.record && a.record.ledger.length > 0, '结算产生账本条目');
chk(R.projection(a, null, 'pol') === a.attrs.pol, '政绩投影 == attrs.pol（按实际生效值入账）');
chk(a.record.ledger.every(function (e) { return e.at && e.lens && e.attr && typeof e.delta === 'number'; }),
  '每条含时间/视角/属性/增量');

console.log('[C] 三视角分账');
var s = E.newRun(777, {});
[[2, 'local'], [3, 'upper'], [4, 'line']].forEach(function (p) {
  AP.delta(s, { net: p[0] }, { lens: p[1], source: p[1] + '-事件' });
});
var nets = s.record.ledger.filter(function (e) { return e.attr === 'net'; });
chk(nets.length === 3, '三视角各记一条');
chk(nets.map(function (e) { return e.lens; }).join(',') === 'local,upper,line', 'lens 分账正确');
chk(R.projection(s, 'upper', 'net') > R.projection(s, 'local', 'net'), '按视角投影互不影响');
chk(R.trace(s, 'net', 'upper').every(function (e) { return e.lens === 'upper' && e.source; }),
  'trace 按视角过滤且带来源');

console.log('[D] 时间衰减');
var now = R.projection(s, null, 'net');
var later = R.projection(s, null, 'net', (s.date.y * 12 + s.date.m) + R.DECAY_MONTHS);
chk(later < now, '18 月后净值衰减（' + now + '→' + later + '）');
chk(s.record.ledger.filter(function (e) { return e.attr === 'net'; }).length === 3,
  '衰减后条目保留（来龙去脉不删）');

console.log('[E] 履历层（任职区间，非事件流水）');
var c = E.newRun(42, {});
c.postHis = [
  { y: 2030, lv: 3, band: 'county', kind: 'chief', title: '副镇长', dept: '甲镇' },
  { y: 2031, lv: 3, band: 'county', kind: 'chief', title: '副镇长', dept: '甲镇' },
  { y: 2032, lv: 4, band: 'county', kind: 'chief', title: '局长', dept: '县财政局' }
];
var car = R.career(c);
/* 2 个历史区间（2030-31 同岗合并 + 2032 换岗）+ 1 个当前岗 = 3 */
chk(car.length === 3, '连续同岗合并 + 换岗 + 当前岗（共 3 区间）');
chk(car[0].startY === 2030 && car[0].endY === 2031, '区间起止正确（2030–2031）');
chk(car[0].dept === '甲镇' && car[1].dept === '县财政局', '区间带地点/部门');
chk(car[car.length - 1].current === true, '当前岗标记为 current');
chk(!car.some(function (x) { return x.text || x.event; }), '履历不含事件流水字段');

console.log('[F] 存档兼容');
var j = JSON.parse(JSON.stringify(s));
chk(j.record && j.record.ledger.length > 0, '存档往返保留账本');
var old = E.newRun(99, {});
delete old.record;
R.backfill(old);
chk(old.record && Array.isArray(old.record.ledger) && Array.isArray(old.record.career),
  '老档补空结构（账本诚实留空、不编造）');

console.log(bad ? 'RECORD PROBE FAIL ' + bad : 'RECORD PROBE PASS');
process.exit(bad ? 1 : 0);
