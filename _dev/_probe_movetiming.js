/* ============================================================================
 * _dev/_probe_movetiming.js —— #297 调动时机逐月随机化 + 职位含量确定性（2026-11-25）
 * 用户口径：
 *   ① 「调动时机这个感觉还是有点固定，不够随机，只要满足在岗时间要求
 *      （晋升要同时满足层级年限）任何时间都可能发起调动」
 *      → 旧「年初预抽两个固定窗口月」应改为逐月掷骰；
 *   ② 「职位含量错配，调动引擎算的结果也有问题」
 *      → 现任岗位 core 不得随机抽档，须与部门四档（deptCore）一致。
 *
 * 本探针验证：
 *   A. PP.deptCore 按部门条线取档正确（组织部=1.00、政策研究室=0.25 等）；
 *   B. 开局岗位 core === deptCore(部门名, band)（engine.newRun 不再随机抽）；
 *   C. 多局 × 60 月统计「上级发起考核」触发的月份分布——不再固定两个月，
 *      1 月必现（计数窗），其余月份按 monthlyChance 散布，年均约 2 次；
 *   D. 首年在岗不满 1 年：不得出现任何实际岗位变动（晋升/重用/轮岗）。
 *
 * 跑：node _dev/_probe_movetiming.js
 * ========================================================================== */
'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(r) { require(path.join(ROOT, r)); }
['index', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain',
  'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending', 'deptprofiles',
  'asset', 'calendar', 'expense', 'fitness']
  .forEach(function (n) { load('L0-config/' + n + '.js'); });
['L1-model/state.js', 'L2-services/rng.js', 'L2-services/entry.js', 'L2-services/postpath.js',
  'L2-services/appoint.js', 'L2-services/offers.js', 'L2-services/promote.js', 'L2-services/punish.js',
  'L2-services/perf.js', 'L2-services/salary.js', 'L2-services/people.js', 'L2-services/project.js',
  'L2-services/template.js', 'L2-services/instantiate.js', 'L2-services/pool.js', 'L2-services/generate.js',
  'L2-services/apply.js', 'L2-services/panel.js', 'L2-services/asset.js', 'L2-services/expense.js',
  'L2-services/family.js', 'L2-services/worldaxis.js',
  'L5-content/names.js', 'L5-content/orgs.js', 'L5-content/lines/index.js', 'L5-content/lines/gov.js',
  'L5-content/lines/gov-inner.js', 'L3-runtime/engine.js'].forEach(load);

var ST = global.ST, E = ST.rt.engine, PP = ST.svc.postpath, DP = ST.cfg.deptprofiles;
var fails = 0;
function ok(m) { console.log('  ✓ ' + m); }
function bad(m) { fails++; console.log('  ✗ ' + m); }
function close(a, b, eps) { return Math.abs(a - b) <= (eps || 1e-9); }

/* ---- A. deptCore 按条线 tier 取档 ---- */
console.log('== A. 部门核心度确定性（deptCore 查表） ==');
(function () {
  function lineDept(id) {
    var L = DP.LINES.filter(function (x) { return x.id === id; })[0];
    return L ? L.depts[0] : '';
  }
  var cases = [
    { id: 'org', want: 1.00 },    /* 组织部：核心 */
    { id: 'polaff', want: 1.00 }, /* 政法委员会：核心 */
    { id: 'office', want: 1.00 }, /* 办公厅：核心 */
    { id: 'policy', want: 0.25 }  /* 政策研究室：二线 */
  ];
  cases.forEach(function (cs) {
    var d = lineDept(cs.id);
    var got = PP.deptCore(d, 'city');
    var tier = DP.TIER_NAME ? DP.TIER_NAME[DP.tierOf(cs.id)] : DP.tierOf(cs.id);
    if (close(got, cs.want)) ok(d + ' → ' + got + '（' + tier + '）');
    else bad(d + ' → ' + got + '，应为 ' + cs.want + '（' + cs.id + '）');
  });
  /* 委员会本级（县委/市委）：deptCore 特判 1.00 */
  var cmt = PP.deptCore('临江市委员会', 'city');
  if (cmt === 1.00) ok('临江市委员会（党委本级）→ 1.00');
  else bad('临江市委员会（党委本级）→ ' + cmt + '，应为 1.00');
})();

/* ---- B. 开局岗位 core 不再随机 ---- */
console.log('== B. 开局岗位 core 与 deptCore 一致 ==');
(function () {
  var mismatch = 0, n = 30;
  for (var i = 0; i < n; i++) {
    var s = E.newRun(61000 + i * 977, {});
    var want = PP.deptCore(s.post.deptName, s.post.band);
    if (!close(s.post.core, want)) { mismatch++; if (mismatch <= 3) bad('seed ' + (61000 + i * 977) + '：开局 ' + s.post.deptName + ' core=' + s.post.core + '，deptCore=' + want); }
  }
  if (!mismatch) ok(n + ' 局开局岗位 core 全部等于 deptCore(部门名)');
  else bad(mismatch + '/' + n + ' 局开局 core 与 deptCore 不符');
})();

/* ---- C. 触发月份分布与频率 ---- */
console.log('== C. 调动考察触发月份分布（20 局 × 60 月） ==');
(function () {
  var monthHit = {}, monthsSeen = {}, totalWin = 0, years = 0;
  var perYear = {};
  for (var i = 0; i < 20; i++) {
    var s = E.newRun(92000 + i * 733, {});
    var mcount = 0;
    while (!s.over && mcount < 60) {
      mcount++;
      var yIdx = Math.floor((mcount - 1) / 12);
      var r = E.nextMonth(s);
      (r.log || []).forEach(function (line) {
        if (/上级发起考核/.test(String(line))) {
          totalWin++;
          monthHit[s.date.m] = (monthHit[s.date.m] || 0) + 1;
          perYear[yIdx] = (perYear[yIdx] || 0) + 1;
        }
      });
      if (s.pendingOffer && E.resolvePending) E.resolvePending(s, 'best');
    }
    years++;
  }
  var monthsWithHit = Object.keys(monthHit).map(Number).sort(function (a, b) { return a - b; });
  console.log('      触发月份覆盖：' + monthsWithHit.join('、') + ' 月');
  console.log('      各月触发次数：' + monthsWithHit.map(function (m) { return m + '月×' + monthHit[m]; }).join('  '));
  var avg = totalWin / (years * 5);
  console.log('      年均考察次数：' + avg.toFixed(2) + '（期望 ≈1 + 11×0.09 ≈ 1.99）');
  if (monthsWithHit.length >= 5) ok('触发月份不再固定：覆盖 ' + monthsWithHit.length + ' 个不同月份');
  else bad('触发月份仅覆盖 ' + monthsWithHit.length + ' 个月：' + monthsWithHit.join(','));
  if (avg >= 1.2 && avg <= 3.2) ok('年均考察频率正常（' + avg.toFixed(2) + ' 次/年）');
  else bad('年均考察频率异常：' + avg.toFixed(2) + ' 次/年');
  if (monthHit[1] >= years * 5 * 0.9) ok('1 月计数窗稳定触发（' + monthHit[1] + '/' + (years * 5) + ' 年）');
  else bad('1 月计数窗触发不足：' + (monthHit[1] || 0) + '/' + (years * 5));
})();

/* ---- D. 实际调动发起时在岗必须已满 1 年 ----
 * 口径（2026-11-17 用户订正）：岗位满 1 年是所有调动的硬闸。探针扫描全部
 * 「待择岗」日志（晋升/重用/轮岗/边缘化的实际发起标志），逐次断言发起时
 * getTenure(s,'post') >= 1。健康安置等日志不含「待择岗」字样，不误伤。 */
console.log('== D. 实际调动（待择岗）发起时在岗年限均满 1 年 ==');
(function () {
  var violate = 0, n = 20, checked = 0, example = '';
  for (var i = 0; i < n; i++) {
    var s = E.newRun(76000 + i * 617, {});
    var m2 = 0;
    while (!s.over && m2 < 60) {
      m2++;
      var r = E.nextMonth(s);
      (r.log || []).forEach(function (line) {
        if (/待择岗/.test(String(line))) {
          checked++;
          var pt = E.getTenure ? E.getTenure(s, 'post') : (s.postYears || 0);
          if (!(pt >= 1)) {
            violate++;
            if (!example) example = 'seed ' + (76000 + i * 617) + '：在岗 ' + pt + ' 年即发起「' + String(line).slice(0, 30) + '」';
          }
        }
      });
      if (s.pendingOffer && E.resolvePending) E.resolvePending(s, 'best');
    }
  }
  if (!violate) ok('共 ' + checked + ' 次实际调动发起，全部满足在岗满 1 年');
  else bad(violate + '/' + checked + ' 次调动发起时在岗不满 1 年——' + example);
})();

console.log(fails ? '\n结果：' + fails + ' 项未过' : '\n结果：全部通过');
process.exit(fails ? 1 : 0);
