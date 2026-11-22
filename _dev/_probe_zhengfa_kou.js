/* ============================================================================
 * _dev/_probe_zhengfa_kou.js —— 政法口事件内容忠于设定自检（2026-11-22）
 * ----------------------------------------------------------------------------
 * 【范围】只针对政法口六个系统，不做整个事件系统的全量自检。
 *   政法口 = 公安(pub) / 检察院(proc) / 法院(court) / 纪委监委(disc+superv合署)
 *            / 政法委(polaff) / 司法局(justice)
 *
 * 【核查三项】
 *   ① 条线映射：六个系统的部门名 → 正确条线 key（byDept 最长别名匹配）
 *   ② 事件条线归属：每个系统正职岗位生成的事件，具名条线事件只落本线，
 *      不跨到其他具名条线（xsys/crisis/trap 是设计内跨系统，不计跨线）
 *   ③ 称谓一致：事件文案里的称谓忠于本系统建制，不串系统——
 *      政法委事件不出现「部长」（组织/宣传/统战称谓）；
 *      法院事件不出现「检察长」；检察院事件不出现「院长」；
 *      公安/司法局事件不出现「院长/检察长」。
 *
 * 【做法】参照 _probe_evfit6.js：设岗后不调 PP.refresh（避免重抽部门），
 *   直接 refreshEvents，逐条比对事件条线与岗位真实条线。
 * 跑：node _dev/_probe_zhengfa_kou.js
 * ========================================================================== */
'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
/* 配置加载必须与 index.html 一致（缺 fitness.js→fitGate 失效，缺 deptprofiles→lineOf 回落） */
['index', 'calendar', 'ranks', 'deptprofiles', 'panel', 'settle', 'effect', 'score', 'scale',
  'slot', 'matrix', 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ',
  'ending', 'asset', 'expense', 'fitness']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L2-services/template.js', 'L2-services/instantiate.js',
  'L2-services/pool.js', 'L2-services/worldaxis.js', 'L2-services/generate.js', 'L2-services/project.js',
  'L2-services/apply.js', 'L2-services/panel.js', 'L2-services/perf.js', 'L2-services/punish.js',
  'L2-services/worldtree.js', 'L2-services/postpath.js', 'L2-services/people.js', 'L2-services/entry.js',
  'L2-services/offers.js', 'L2-services/appoint.js', 'L2-services/family.js', 'L2-services/expense.js',
  'L3-runtime/engine.js'].forEach(function (f) { require(path.join(ROOT, f)); });
require(path.join(ROOT, 'L5-content/names.js'));
require(path.join(ROOT, 'L5-content/orgs.js'));
var fs = require('fs');
String(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'))
  .replace(/\r/g, '').split('\n').forEach(function (l) {
    var m = l.match(/src="(L5-content\/lines\/[^"]+\.js)"/);
    if (m) require(path.join(ROOT, m[1]));
  });

var ST = global.ST, I = ST.svc.inst, EN = ST.rt.engine;
var byId = {};
(ST.content.templates || []).forEach(function (t) { byId[t.id] = t; });

/* 设计上不分条线的类别：xsys 综合、crisis 突发、trap 陷阱 */
var ALLOW_SYS = { xsys: 1, crisis: 1, trap: 1 };

/* 政法口六系统正职岗位（county 层级）
 * 每个用例：name / expectLine / 岗位构造 / 称谓错配规则（出现这些词算错配） */
var CASES = [
  { name: '县公安局长', expectLine: 'pub',
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县公安局',
      sys: 'police', org: { top: '临湖县公安局', band: 'county' },
      prov: '河东区', city: '安平市', county: '临湖县' }, lv: 4,
    badWords: ['院长', '检察长', '部长'] },
  { name: '县人民检察院检察长', expectLine: 'proc',
    post: { band: 'county', kind: 'chief', title: '检察长', deptName: '临湖县人民检察院',
      sys: 'procuratorate', org: { top: '临湖县人民检察院', band: 'county' },
      prov: '河东区', city: '安平市', county: '临湖县' }, lv: 4,
    badWords: ['院长', '部长'] },
  { name: '县人民法院院长', expectLine: 'court',
    post: { band: 'county', kind: 'chief', title: '院长', deptName: '临湖县人民法院',
      sys: 'court', org: { top: '临湖县人民法院', band: 'county' },
      prov: '河东区', city: '安平市', county: '临湖县' }, lv: 4,
    badWords: ['检察长', '部长'] },
  { name: '县纪委书记', expectLine: 'disc',
    post: { band: 'county', kind: 'chief', title: '书记', deptName: '临湖县纪律检查委员会',
      sys: 'disc', standing: true, org: { top: '临湖县纪律检查委员会', band: 'county' },
      prov: '河东区', city: '安平市', county: '临湖县' }, lv: 4,
    badWords: ['院长', '检察长', '部长'] },
  { name: '县委政法委书记', expectLine: 'polaff',
    post: { band: 'county', kind: 'chief', title: '书记', deptName: '临湖县委政法委员会',
      sys: 'party', standing: true, org: { top: '临湖县委政法委员会', band: 'county' },
      prov: '河东区', city: '安平市', county: '临湖县' }, lv: 4,
    badWords: ['部长', '局长', '院长', '检察长'] },
  { name: '县司法局长', expectLine: 'justice',
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县司法局',
      sys: 'gov', org: { top: '临湖县司法局', band: 'county' },
      prov: '河东区', city: '安平市', county: '临湖县' }, lv: 3,
    badWords: ['院长', '检察长', '部长'] }
];

var fails = [], passes = [];
function ok(name, cond, detail) {
  if (cond) passes.push(name + (detail ? ' ' + detail : ''));
  else fails.push(name + (detail ? ' ' + detail : ''));
}

CASES.forEach(function (cs) {
  /* ① 条线映射 */
  var myLine = I.lineOf({ post: cs.post });
  ok(cs.name + ' 条线映射正确', myLine === cs.expectLine, 'got=' + myLine + ' expect=' + cs.expectLine);

  /* ②③ 事件条线归属 + 称谓一致 */
  var tot = 0, cross = 0, lines = {}, badTitle = [], selfTitles = [];
  for (var seed = 1; seed <= 60; seed++) {
    var s = ST.model.create(seed, {});
    s.lv = cs.lv;
    s.post = JSON.parse(JSON.stringify(cs.post));
    try { EN.refreshEvents(s); } catch (e) { continue; }
    var me = s.monthEvents; if (!me || !me.items) continue;
    me.items.forEach(function (it) {
      if (!it || !it.tplId) return;
      var t = byId[it.tplId]; if (!t) return;
      var ln = t.line || 'gov';
      tot++;
      lines[ln] = (lines[ln] || 0) + 1;
      /* 条线归属：具名条线事件必须与本岗位条线一致 */
      if (ln !== myLine && !ALLOW_SYS[ln]) {
        cross++;
        if (badTitle.length < 8) badTitle.push('跨线: ' + t.id + ' [' + ln + '] ' + String(t.title || '').slice(0, 30));
      }
      /* 称谓一致：本线事件文案不得出现其他系统的建制称谓 */
      if (ln === myLine) {
        var txt = String(t.title || '') + ' ' + String(t.body || '');
        cs.badWords.forEach(function (w) {
          if (txt.indexOf(w) >= 0) {
            if (badTitle.length < 8) badTitle.push('称谓错配: ' + t.id + ' 含「' + w + '」 ' + String(t.title || '').slice(0, 30));
          }
        });
        selfTitles.push(t.id);
      }
    });
  }
  var pct = tot ? (cross * 100 / tot).toFixed(1) : '0.0';
  var crossOk = cross === 0;
  var titleOk = badTitle.filter(function (x) { return /称谓错配/.test(x); }).length === 0;
  ok(cs.name + ' 事件条线无跨线(排除xsys/crisis/trap)', crossOk,
    cross + '/' + tot + ' (' + pct + '%) 分布=' + JSON.stringify(lines));
  ok(cs.name + ' 事件文案称谓忠于本系统(无串系统称谓)', titleOk,
    badTitle.filter(function (x) { return /称谓错配/.test(x); }).slice(0, 3).join(' | ') || '干净');
  ok(cs.name + ' 本线事件确实出现(非空)', selfTitles.length > 0, selfTitles.length + ' 条');

  /* 打印明细便于人工复核 */
  console.log('== ' + cs.name + ' (条线=' + myLine + ') 事件 ' + tot +
    ' | 跨线 ' + cross + ' (' + pct + '%) | 分布 ' + JSON.stringify(lines));
  console.log('   本线事件样本(前5): ' + selfTitles.slice(0, 5).join(', '));
  if (badTitle.length) console.log('   异常: ' + badTitle.slice(0, 5).join(' | '));
});

console.log('\n=== 政法口事件内容忠于设定自检 ===');
passes.forEach(function (p) { console.log('  ✓ ' + p); });
if (fails.length) {
  fails.forEach(function (f) { console.log('  ✗ ' + f); });
  console.log('\nFAIL: ' + fails.length + ' / ' + (passes.length + fails.length));
  process.exit(1);
} else {
  console.log('\nALL PASS (' + passes.length + ' 项)');
}
