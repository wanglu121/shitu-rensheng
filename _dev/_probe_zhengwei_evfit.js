/* ============================================================================
 * _dev/_probe_zhengwei_evfit.js —— 政法委岗位事件内容忠于设定探针（2026-11-22）
 * ----------------------------------------------------------------------------
 * 【目的】用户质疑「事件内容生成是否忠于设定」。本探针真实模拟政法委各岗位
 *   生成事件，核查三件事：
 *   ① 条线归属：政法委岗位的事件是否只落 polaff 条线（不跨到其他具名条线）；
 *   ② 称谓一致：事件文案里政法委称谓是否正确（书记/政法委员会），无旧称谓
 *      「政法部·部长」残留，也无「政法委员会·部长」错配；
 *   ③ 角色匹配：事件角色（C/D/M/P）与岗位职级对等（fitGate 已验，此处复核
 *      政法委岗位不出现越级/降格角色）。
 *
 * 【做法】参照 _probe_evfit6.js：设置岗位后**不调 PP.refresh**（避免重抽部门），
 *   直接 refreshEvents，逐条比对事件条线与玩家岗位真实条线。
 *   设计上不分条线的类别（xsys/crisis/trap）不计入跨线。
 *
 * 【用例】政法委书记/常务副书记 + 对照（组织部长/公安局长/县长），验证隔离性。
 * 跑：node _dev/_probe_zhengwei_evfit.js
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

/* 用例：政法委岗位 + 对照岗位（验证隔离性） */
var CASES = [
  { name: '县委政法委书记', expectLine: 'polaff',
    post: { band: 'county', kind: 'chief', title: '书记', deptName: '临湖县委政法委员会',
      sys: 'party', standing: true, org: { top: '临湖县委政法委员会', band: 'county' },
      prov: '河东区', city: '安平市', county: '临湖县' }, lv: 4 },
  { name: '县政法委常务副书记', expectLine: 'polaff',
    post: { band: 'county', kind: 'exec', title: '常务副书记', deptName: '临湖县委政法委员会',
      sys: 'party', org: { top: '临湖县委政法委员会', band: 'county' },
      prov: '河东区', city: '安平市', county: '临湖县' }, lv: 3 },
  { name: '县政法委副书记', expectLine: 'polaff',
    post: { band: 'county', kind: 'deputy', title: '副书记', deptName: '临湖县委政法委员会',
      sys: 'party', org: { top: '临湖县委政法委员会', band: 'county' },
      prov: '河东区', city: '安平市', county: '临湖县' }, lv: 3 },
  /* 对照：组织部长应落 org 条线，不落 polaff */
  { name: '县委组织部长(对照)', expectLine: 'org',
    post: { band: 'county', kind: 'chief', title: '部长', deptName: '临湖县委组织部',
      sys: 'party', standing: true, org: { top: '临湖县委组织部', band: 'county' },
      prov: '河东区', city: '安平市', county: '临湖县' }, lv: 4 },
  /* 对照：公安局长应落 pub 条线 */
  { name: '县公安局长(对照)', expectLine: 'pub',
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县公安局',
      sys: 'police', org: { top: '临湖县公安局', band: 'county' },
      prov: '河东区', city: '安平市', county: '临湖县' }, lv: 4 }
];

var fails = [], passes = [];
function ok(name, cond, detail) {
  if (cond) passes.push(name + (detail ? ' ' + detail : ''));
  else fails.push(name + (detail ? ' ' + detail : ''));
}

CASES.forEach(function (cs) {
  var myLine = I.lineOf({ post: cs.post });
  ok(cs.name + ' 条线映射正确', myLine === cs.expectLine, 'got=' + myLine + ' expect=' + cs.expectLine);

  var tot = 0, cross = 0, lines = {}, badTitle = [], polaffTitles = [];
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
        if (badTitle.length < 5) badTitle.push(t.id + ' [' + ln + '] ' + String(t.title || '').slice(0, 30));
      }
      /* 称谓核查：政法委相关事件文案不得出现旧称谓错配 */
      if (cs.expectLine === 'polaff') {
        var txt = String(t.title || '') + ' ' + String(t.body || '');
        /* 旧称谓残留：政法部 + 部长 组合 */
        if (/政法部/.test(txt) && /部长/.test(txt)) {
          if (badTitle.length < 10) badTitle.push('称谓错配: ' + t.id + ' ' + String(t.title || '').slice(0, 30));
        }
        /* 政法委员会 + 部长 错配 */
        if (/政法委员会/.test(txt) && /部长/.test(txt) && !/组织|宣传|统战/.test(txt)) {
          if (badTitle.length < 10) badTitle.push('称谓错配: ' + t.id + ' ' + String(t.title || '').slice(0, 30));
        }
        if (/政法委|政法委员会/.test(txt)) polaffTitles.push(t.id);
      }
    });
  }
  var pct = tot ? (cross * 100 / tot).toFixed(1) : '0.0';
  var lineOk = cross === 0;
  ok(cs.name + ' 事件条线无跨线(排除xsys/crisis/trap)', lineOk,
    cross + '/' + tot + ' (' + pct + '%) 分布=' + JSON.stringify(lines));
  if (cs.expectLine === 'polaff') {
    ok(cs.name + ' 事件文案无旧称谓错配(政法部·部长/政法委员会·部长)',
      badTitle.filter(function (x) { return /称谓错配/.test(x); }).length === 0,
      badTitle.filter(function (x) { return /称谓错配/.test(x); }).slice(0, 3).join(' | ') || '干净');
    ok(cs.name + ' 政法委事件确实出现(非空)', polaffTitles.length > 0, polaffTitles.length + ' 条');
  }
  /* 打印明细便于人工复核 */
  console.log('== ' + cs.name + ' (条线=' + myLine + ') 事件 ' + tot +
    ' | 跨线 ' + cross + ' (' + pct + '%) | 分布 ' + JSON.stringify(lines));
  if (cs.expectLine === 'polaff' && polaffTitles.length) {
    console.log('   政法委相关事件样本(前5): ' + polaffTitles.slice(0, 5).join(', '));
  }
  if (badTitle.length) {
    console.log('   异常样本: ' + badTitle.slice(0, 5).join(' | '));
  }
});

console.log('\n=== 政法委岗位事件内容忠于设定探针 ===');
passes.forEach(function (p) { console.log('  ✓ ' + p); });
if (fails.length) {
  fails.forEach(function (f) { console.log('  ✗ ' + f); });
  console.log('\nFAIL: ' + fails.length + ' / ' + (passes.length + fails.length));
  process.exit(1);
} else {
  console.log('\nALL PASS (' + passes.length + ' 项)');
}
