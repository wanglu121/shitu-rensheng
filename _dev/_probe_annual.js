'use strict';
/* ============================================================================
 * _dev/_probe_annual.js —— M1-4 年度节点可感知探针（2026-12-12）
 * 真源 REDESIGN 5.4：年度考核定级 / 上级考核在档案可感知；无定期会议。
 * 验证：
 *   A. 开局 record.annual 空结构
 *   B. 年度结算写 appraisal 节点（与 perfLog 同源同值）
 *   C. 上级实际发起考核写 personnel 节点；未列入范围不写
 *   D. 年度节点结构化可查（annualOf）
 *   E. 老档 backfill 从 perfLog 回填历史考核，不编造 personnel
 * 纯只读，不改存档。跑：node _dev/_probe_annual.js
 * ========================================================================== */
var ST = require('./_loadbrowser.js')().ST;
var E = ST.rt.engine, R = ST.svc.record, G = ST.svc.gen, AP = ST.svc.apply;
var bad = 0;
function chk(c, m) { if (!c) { console.log('  FAIL ' + m); bad++; } else console.log('  OK   ' + m); }

console.log('[A] 开局结构');
var s = E.newRun(2026, {});
chk(Array.isArray(s.record.annual) && s.record.annual.length === 0, '开局 annual 为空数组');

console.log('\n[B/C] 年度节点写入（真实办理 30 月）');
for (var i = 1; i <= 30; i++) {
  var list = G.instances(s).filter(function (e) { return !e.done && !e.incident; });
  list.sort(function (a, b) { return (b.size || 1) - (a.size || 1); });
  var left = G.slotsLeft(s);
  for (var j = 0; j < list.length && left > 0; j++) {
    var ev = list[j], pick = ev.opts.filter(function (o) { return o.tier === 'good'; })[0] || ev.opts[0];
    var rec = G.markDone(s, ev.uid, ev.opts.indexOf(pick));
    if (rec) AP.delta(s, rec.d || {}, { tier: rec.tier, source: rec.source, style: rec.style });
    left--;
  }
  E.nextMonth(s);
}
var ap = R.annualOf(s).filter(function (n) { return n.kind === 'appraisal'; });
var pe = R.annualOf(s).filter(function (n) { return n.kind === 'personnel'; });
chk(ap.length >= 2, '年度考核节点已写入 ' + ap.length + ' 条（perfLog=' + (s.perfLog || []).length + '）');
chk(ap.length === (s.perfLog || []).length, 'appraisal 节点数与 perfLog 一致');
var same = ap.every(function (n) {
  var p = (s.perfLog || []).filter(function (x) { return x.year === n.year; })[0];
  return p && p.score === n.score && p.band === n.tier;
});
chk(same, 'appraisal 节点与 perfLog 同源同值（分数/等次）');
chk(ap.every(function (n) { return typeof n.year === 'number' && typeof n.score === 'number' && !!n.tier; }),
  'appraisal 节点结构完整（year/score/tier）');
chk(pe.every(function (n) { return n.kind === 'personnel' && typeof n.called === 'boolean'; }),
  'personnel 节点结构完整（called/ok）');
console.log('  样本 appraisal:', JSON.stringify(ap.slice(0, 2)));
console.log('  样本 personnel:', JSON.stringify(pe.slice(0, 2)));

console.log('\n[D] annualOf 查询');
var y = ap.length ? ap[ap.length - 1].year : null;
if (y != null) {
  var of = R.annualOf(s, y);
  chk(of.length > 0 && of.every(function (n) { return n.year === y; }), '按年查询只返回该年节点（' + y + '）');
} else chk(false, '无年度节点可查');

console.log('\n[E] 老档回填');
var old = E.newRun(99, {});
old.perfLog = [{ year: 1, score: 72, band: 'good' }, { year: 2, score: 55, band: 'pass' }];
delete old.record.annual;   /* 模拟无 annual 层的老档 */
R.backfill(old);
chk(Array.isArray(old.record.annual), 'backfill 补 annual 结构');
chk(old.record.annual.length === 2, '从 perfLog 回填 2 条历史考核');
chk(old.record.annual.every(function (n) { return n.kind === 'appraisal' && /回填/.test(n.note || ''); }),
  '回填节点标注来源，未编造 personnel 节点');
chk(old.record.annual.filter(function (n) { return n.kind === 'personnel'; }).length === 0,
  '老档不编造上级考核节点');

console.log(bad ? '\nFAIL ' + bad : '\nALL PASS');
