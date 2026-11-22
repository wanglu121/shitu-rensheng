/* ============================================================================
 * _dev/_probe_evfit_all.js —— 事件内容忠于设定·全面自检（2026-11-22）
 * ----------------------------------------------------------------------------
 * 【为什么新建】用户质疑「事件相关的内容生成忠于设定」是否真的成立。
 *   此前只对政法口做了局部探针，且跑的测试套件是全量事件系统——两者都不等于
 *   「逐条线核查事件内容忠于设定」。本探针对**每条具名条线**逐一核查。
 *
 * 【覆盖范围】deptprofiles 38 条线中的 34 条具名条线（ref>0）+ 3 条归并验证
 *   （office→gov / policy→gov / disc→superv，验证归并映射正确）。
 *
 * 【每条线核查四项】
 *   ① 条线映射：岗位 deptName → byDept 返回正确的条线 key
 *   ② 事件条线归属：该岗位生成的事件，具名条线事件只落本线
 *      （xsys/crisis/trap 是设计内跨系统，不计跨线）
 *   ③ 取材非空：本线事件确实出现（非空池）
 *   ④ 称谓忠于本系统：本线事件模板文案不出现其他系统的建制称谓
 *      （聚焦政法口+法检监+党委部门的跨系统错配）
 *
 * 【做法】参照 _probe_evfit6.js：设岗后不调 PP.refresh（避免重抽部门），
 *   直接 refreshEvents，逐条比对事件条线与岗位真实条线。
 * 跑：node _dev/_probe_evfit_all.js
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

/* 34 条具名条线 + 3 条归并验证
 * 每条：name / expectLine / post / lv / badWords（其他系统建制称谓，可选） */
var CASES = [
  /* ---- 政府综合口 ---- */
  { name: '县政府办', expectLine: 'gov', lv: 3,
    post: { band: 'county', kind: 'chief', title: '主任', deptName: '临湖县人民政府办公室', sys: 'gov', org: { top: '临湖县人民政府办公室', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县发改局', expectLine: 'dev', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县发展和改革局', sys: 'gov', org: { top: '临湖县发展和改革局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县财政局', expectLine: 'fin', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县财政局', sys: 'gov', org: { top: '临湖县财政局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县民政局', expectLine: 'mca', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县民政局', sys: 'gov', org: { top: '临湖县民政局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县工信局', expectLine: 'miit', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县工业和信息化局', sys: 'gov', org: { top: '临湖县工业和信息化局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县税务局', expectLine: 'tax', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县税务局', sys: 'gov', org: { top: '临湖县税务局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县烟草局', expectLine: 'tobacco', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县烟草专卖局', sys: 'gov', org: { top: '临湖县烟草专卖局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县生态环境局', expectLine: 'mee', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县生态环境局', sys: 'gov', org: { top: '临湖县生态环境局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县自然资源局', expectLine: 'natres', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县自然资源局', sys: 'gov', org: { top: '临湖县自然资源局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县住建局', expectLine: 'housing', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县住房和城乡建设局', sys: 'gov', org: { top: '临湖县住房和城乡建设局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县教育局', expectLine: 'edu', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县教育局', sys: 'gov', org: { top: '临湖县教育局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县卫健局', expectLine: 'health', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县卫生健康局', sys: 'gov', org: { top: '临湖县卫生健康局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县应急局', expectLine: 'mem', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县应急管理局', sys: 'gov', org: { top: '临湖县应急管理局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县市场监管局', expectLine: 'samr', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县市场监督管理局', sys: 'gov', org: { top: '临湖县市场监督管理局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县人社局', expectLine: 'hrss', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县人力资源和社会保障局', sys: 'gov', org: { top: '临湖县人力资源和社会保障局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县审计局', expectLine: 'audit', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县审计局', sys: 'gov', org: { top: '临湖县审计局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县交通局', expectLine: 'transport', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县交通运输局', sys: 'gov', org: { top: '临湖县交通运输局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县商务局', expectLine: 'commerce', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县商务局', sys: 'gov', org: { top: '临湖县商务局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县农业农村局', expectLine: 'agri', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县农业农村局', sys: 'gov', org: { top: '临湖县农业农村局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县金融监管局', expectLine: 'fsr', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县金融监督管理局', sys: 'gov', org: { top: '临湖县金融监督管理局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县医保局', expectLine: 'medins', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县医疗保障局', sys: 'gov', org: { top: '临湖县医疗保障局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县司法局', expectLine: 'justice', lv: 3,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县司法局', sys: 'gov', org: { top: '临湖县司法局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县文旅局', expectLine: 'culture', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县文化和旅游局', sys: 'gov', org: { top: '临湖县文化和旅游局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县供电公司', expectLine: 'power', lv: 4,
    post: { band: 'county', kind: 'chief', title: '经理', deptName: '临湖县供电公司', sys: 'gov', org: { top: '临湖县供电公司', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },

  /* ---- 政法口 ---- */
  { name: '县公安局', expectLine: 'pub', lv: 4,
    post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县公安局', sys: 'police', org: { top: '临湖县公安局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县委政法委', expectLine: 'polaff', lv: 4,
    post: { band: 'county', kind: 'chief', title: '书记', deptName: '临湖县委政法委员会', sys: 'party', standing: true, org: { top: '临湖县委政法委员会', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['部长', '局长', '院长', '检察长', '监察长'] },

  /* ---- 党委口 ---- */
  { name: '县委组织部', expectLine: 'org', lv: 4,
    post: { band: 'county', kind: 'chief', title: '部长', deptName: '临湖县委组织部', sys: 'party', standing: true, org: { top: '临湖县委组织部', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['院长', '检察长', '监察长'] },
  { name: '县委宣传部', expectLine: 'prop', lv: 4,
    post: { band: 'county', kind: 'chief', title: '部长', deptName: '临湖县委宣传部', sys: 'party', standing: true, org: { top: '临湖县委宣传部', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['院长', '检察长', '监察长'] },
  { name: '县委统战部', expectLine: 'united', lv: 4,
    post: { band: 'county', kind: 'chief', title: '部长', deptName: '临湖县委统一战线工作部', sys: 'party', standing: true, org: { top: '临湖县委统一战线工作部', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['院长', '检察长', '监察长'] },
  { name: '县网信办', expectLine: 'cyber', lv: 4,
    post: { band: 'county', kind: 'chief', title: '主任', deptName: '临湖县网络安全和信息化委员会办公室', sys: 'party', org: { top: '临湖县网络安全和信息化委员会办公室', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },

  /* ---- 法检监 ---- */
  { name: '县法院', expectLine: 'court', lv: 4,
    post: { band: 'county', kind: 'chief', title: '院长', deptName: '临湖县人民法院', sys: 'court', org: { top: '临湖县人民法院', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长', '部长'] },
  { name: '县检察院', expectLine: 'proc', lv: 4,
    post: { band: 'county', kind: 'chief', title: '检察长', deptName: '临湖县人民检察院', sys: 'procuratorate', org: { top: '临湖县人民检察院', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['院长', '监察长', '部长'] },
  { name: '县监察院', expectLine: 'superv', lv: 4,
    post: { band: 'county', kind: 'chief', title: '监察长', deptName: '临湖县监察院', sys: 'supervisory', org: { top: '临湖县监察院', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['院长', '检察长', '部长'] },

  /* ---- 人大 ---- */
  { name: '县人大', expectLine: 'npc', lv: 5,
    post: { band: 'county', kind: 'chief', title: '主任', deptName: '临湖县民众代表大会常务委员会', sys: 'peoplecongress', org: { top: '临湖县民众代表大会常务委员会', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },

  /* ---- 归并验证（byDept 归并到其他线，事件应落归并目标线）---- */
  { name: '县委办(归gov)', expectLine: 'gov', lv: 3, merged: true,
    post: { band: 'county', kind: 'chief', title: '主任', deptName: '临湖县委员会办公厅', sys: 'party', org: { top: '临湖县委员会办公厅', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县政研室(归gov)', expectLine: 'gov', lv: 3, merged: true,
    post: { band: 'county', kind: 'chief', title: '主任', deptName: '临湖县政策研究室', sys: 'party', org: { top: '临湖县政策研究室', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['检察长', '监察长'] },
  { name: '县纪委(归superv)', expectLine: 'superv', lv: 4, merged: true,
    post: { band: 'county', kind: 'chief', title: '书记', deptName: '临湖县纪律检查委员会', sys: 'disc', standing: true, org: { top: '临湖县纪律检查委员会', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' },
    badWords: ['院长', '检察长', '部长'] },
];

var fails = [], passes = [];
function ok(name, cond, detail) {
  if (cond) passes.push(name + (detail ? ' ' + detail : ''));
  else fails.push(name + (detail ? ' ' + detail : ''));
}

var SEEDS = 30;
CASES.forEach(function (cs) {
  /* ① 条线映射 */
  var myLine = I.lineOf({ post: cs.post });
  ok(cs.name + ' 条线映射正确', myLine === cs.expectLine, 'got=' + myLine + ' expect=' + cs.expectLine);

  /* ②③④ 事件条线归属 + 取材非空 + 称谓一致 */
  var tot = 0, cross = 0, lines = {}, badTitle = [], selfTitles = [];
  for (var seed = 1; seed <= SEEDS; seed++) {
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
        (cs.badWords || []).forEach(function (w) {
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

console.log('\n=== 事件内容忠于设定·全面自检（' + CASES.length + ' 条线 × 4 项）===');
passes.forEach(function (p) { console.log('  ✓ ' + p); });
if (fails.length) {
  fails.forEach(function (f) { console.log('  ✗ ' + f); });
  console.log('\nFAIL: ' + fails.length + ' / ' + (passes.length + fails.length));
  process.exit(1);
} else {
  console.log('\nALL PASS (' + passes.length + ' 项)');
}
