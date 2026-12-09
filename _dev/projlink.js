/* projlink.js —— ⑩ 重点项目：进度爬升 + 财政联动（建设期出钱、建成后才有收入）
 * 断言：
 *   A. 同一阶段内，每过一个月 progText/pct 都要变（不能每月同一个进度）；
 *   B. makeInstance 暴露 stageNo/stageTotal/stagePct/projPct/progText；
 *   C. 立项待核不投入；批准后建设期 budget 减、debt 加，gdp 不动；
 *   D. 投产期 monthFinance：budget 加、gdp 加，debt 不动；
 *   E. 没有在建项目时 monthFinance 为空且面板不变；
 *   F. 项目走完后 pct=100、label=已建成。
 */
var path = require('path');
var FILES = ['L0-config/index','L0-config/ranks','L0-config/panel','L0-config/settle','L0-config/score','L0-config/scale','L0-config/slot','L0-config/matrix','L0-config/chain','L0-config/move','L0-config/powers','L0-config/perf','L0-config/salary','L0-config/doc','L0-config/econ','L0-config/ending','L2-services/rng','L2-services/template','L2-services/instantiate','L2-services/pool','L2-services/generate','L2-services/project','L2-services/apply','L2-services/panel','L1-model/state','L5-content/names','L5-content/lines/index','L5-content/lines/gov','L2-services/perf','L2-services/promote','L2-services/punish','L2-services/salary','L3-runtime/engine'];
FILES.forEach(function (f) { require(path.join(__dirname, '..', f + '.js')); });

var ST = global.ST;
var PJ = ST.svc.project;
var fails = 0, checks = 0;
function ok(cond, msg, extra) {
  checks++;
  if (!cond) { fails++; console.log('  ✗ ' + msg + (extra === undefined ? '' : '  → ' + extra)); }
  else console.log('  ✓ ' + msg + (extra === undefined ? '' : '  (' + extra + ')'));
}

var s = ST.rt.engine.newRun(20261101);
s.lv = 5;
s.panels.gdp = 320; s.panels.budget = 26; s.panels.debt = 18;
ST.svc.panel.snapshot(s);

/* ---- A/B：起一条大项目，逐月看进度 ---- */
var p = PJ.start(s, { name: '临水大道改造', size: 1.5, line: 'dev', cluster: 'projects', place: '临水' });
console.log('\n[项目]', p.name, '规模', p.size, '阶段数', p.n, '每阶段月数', p.monthsPerStage);

var seen = [];
for (var m = 0; m < 5; m++) {
  var pr = PJ.progress(s, p);
  seen.push(pr.label + '|pct=' + pr.pct);
  console.log('  第' + (m + 1) + '次观察  ' + pr.label);
  s.date.m++; if (s.date.m > 12) { s.date.m = 1; s.date.y++; }
}
var uniq = seen.filter(function (x, i) { return i === 0 || x !== seen[i - 1]; });
ok(seen[0] !== seen[1] && seen[1] !== seen[2] && seen[2] !== seen[3] && seen[3] !== seen[4],
   'A 阶段内逐月进度不同', seen.length + ' 次观察，' + uniq.length + ' 种');

var ins = PJ.makeInstance(s, p);
ok(typeof ins.stageNo === 'number' && typeof ins.stageTotal === 'number',
   'B1 实例带 stageNo/stageTotal', ins.stageNo + '/' + ins.stageTotal);
ok(typeof ins.projPct === 'number' && ins.projPct > 0 && ins.projPct < 100,
   'B2 实例带 projPct 全程百分比', ins.projPct + '%');
ok(typeof ins.stagePct === 'number', 'B3 实例带本阶段百分比', ins.stagePct + '%');
ok(typeof ins.progText === 'string' && ins.progText.indexOf('阶段') >= 0,
   'B4 实例带 progText 文案', ins.progText);

/* ---- C：建设期财政 ---- */
var planning = JSON.stringify(s.panels);
ok(PJ.monthFinance(s).length === 0 && JSON.stringify(s.panels) === planning,
   'C0 立项待核没有建设投入或投产收益');
/* 通过真实阶段结算批准立项，进入建设阶段。 */
PJ.settle(s, PJ.uidOf(p), 'great', { stageAdvance: true, next: 'solid' });
var b0 = s.panels.budget, d0 = s.panels.debt, g0 = s.panels.gdp;
var flow = PJ.monthFinance(s);
console.log('\n[建设期] 现金流', JSON.stringify(flow));
ok(Math.abs(s.panels.budget - b0) > 0 && s.panels.budget < b0, 'C1 建设期财政支出（budget 减）',
   b0.toFixed(2) + ' → ' + s.panels.budget.toFixed(2));
ok(s.panels.debt > d0, 'C2 建设期债务抬升（debt 加）', d0.toFixed(2) + ' → ' + s.panels.debt.toFixed(2));
ok(s.panels.gdp === g0, 'C3 建设期不动 GDP', s.panels.gdp.toFixed(2));
ok(flow.some(function (x) { return x.phase === 'build'; }), 'C4 现金流相位标为 build');

/* ---- D：建设完成仍须验收，验收通过之后才投产 ---- */
PJ.settle(s, PJ.uidOf(p), 'great', { stageAdvance: true, next: 'solid' });
ok(PJ.finOf(p).phase === 'build', 'D0 到达验收阶段不等于已经投产');
PJ.settle(s, PJ.uidOf(p), 'pass', { stageAdvance: true, next: 'solid' });
var b1 = s.panels.budget, d1 = s.panels.debt, g1 = s.panels.gdp;
var flow2 = PJ.monthFinance(s);
console.log('\n[投产期] 现金流', JSON.stringify(flow2));
ok(s.panels.budget > b1, 'D1 投产期财政回流（budget 加）', b1.toFixed(2) + ' → ' + s.panels.budget.toFixed(2));
ok(s.panels.gdp > g1, 'D2 投产期 GDP 受益', g1.toFixed(2) + ' → ' + s.panels.gdp.toFixed(2));
ok(s.panels.debt === d1, 'D3 投产期不再抬债务', s.panels.debt.toFixed(2));
ok(flow2.some(function (x) { return x.phase === 'earn'; }), 'D4 现金流相位标为 earn');
var fin = PJ.finOf(p);
ok(fin.phase === 'earn' && fin.gdp > 0, 'D5 finOf 认出投产期', fin.label);

/* ---- E：没有在建项目 ---- */
var s2 = ST.rt.engine.newRun(20261102);
s2.lv = 5;
var snap = JSON.stringify(s2.panels);
var flow3 = PJ.monthFinance(s2);
ok(flow3.length === 0, 'E1 无项目时无现金流', '0 条');
ok(JSON.stringify(s2.panels) === snap, 'E2 无项目时面板不动');

/* ---- F：走完 ---- */
p.stageIdx = p.n; p.done = true; p.k = p.n;
var prF = PJ.progress(s, p);
ok(prF.pct === 100 && prF.label === '已建成', 'F1 建成后全程 100%', prF.label);
/* 建成不等于财政影响归零（2026-11-2x 口径）：旧过滤 !p.done 会让投产期回流断档，
 * 现按阶段走 earn 表——建成后继续每月回流、GDP 受益，且不再抬债务。 */
var dB = s.panels.debt;
var flowF = PJ.monthFinance(s);
ok(flowF.length > 0 && flowF.every(function (x) { return x.phase === 'earn'; }),
   'F2 建成后仍按投产期回流（earn）', JSON.stringify(flowF));
ok(!flowF.some(function (x) { return x.phase === 'build'; }) && s.panels.debt === dB,
   'F2b 建成后不再有建设期支出/抬债务', 'debt ' + dB.toFixed(2));
ok(PJ.stats(s).done === 1, 'F3 stats 认出已建成', JSON.stringify(PJ.stats(s)));

console.log('\n' + (fails ? ('❌ ' + fails + ' / ' + checks + ' 项失败') : ('✅ 全部通过（' + checks + ' 项）')));
process.exit(fails ? 1 : 0);
