/* ============================================================================
 * _dev/_probe_evfit6.js —— 事件-角色条线匹配（2026-11-22 修正版）
 * ----------------------------------------------------------------------------
 * 【为什么新建】旧 _probe_evfit.js 在设置岗位后调用 PP.refresh(s,false)，
 * 该函数会按种子**重抽部门**（实测：市住建局 → 自然资源局/民政局/财政局），
 * 于是统计出的「64% 跨条线」其实是「岗位被换掉后的正确匹配」——探针构造失真，
 * 非代码缺陷（同类坑：_probe_deptpath 曾因副县长仍挂财政局而误报）。
 *
 * 【本探针做法】设置岗位后**不再调用 PP.refresh**（避免重抽部门），直接
 * refreshEvents，逐条比对事件条线与玩家当前岗位的真实条线。
 * 期望：具名条线（非 xsys/crisis/trap）里，本线占比应接近 100%；
 *       xsys 是设计上的跨系统综合事件，允许出现，占比应可控（<50%）。
 * 只读。跑：node _dev/_probe_evfit6.js
 * ========================================================================== */
'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
/* 配置加载必须与 index.html 一致：缺 fitness.js 会让 fitGate 直接 return true
 * （seatGate/bandGate/affair 矩阵全部失效），探针会误报「巨大跨线率」。
 * 同理缺 deptprofiles.js 会让 lineOf 回落默认值。以下按 index.html 第 27~49 行顺序。 */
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

var CASES = [
  { name: '县住建局长', lv: 4, post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县住房和城乡建设局', sys: 'gov', org: { top: '临湖县住房和城乡建设局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' } },
  { name: '县财政局长', lv: 4, post: { band: 'county', kind: 'chief', title: '局长', deptName: '临湖县财政局', sys: 'gov', org: { top: '临湖县财政局', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' } },
  { name: '县长', lv: 5, post: { band: 'county', kind: 'chief', title: '县长', deptName: '临湖县人民政府', sys: 'gov', org: { top: '临湖县人民政府', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' } },
  { name: '市住建局长', lv: 4, post: { band: 'city', kind: 'chief', title: '局长', deptName: '安平市住房和城乡建设局', sys: 'gov', org: { top: '安平市住房和城乡建设局', band: 'city' }, prov: '河东区', city: '安平市', county: '' } },
  { name: '县委组织部长', lv: 4, post: { band: 'county', kind: 'chief', title: '部长', deptName: '临湖县委组织部', sys: 'party', org: { top: '临湖县委组织部', band: 'county' }, prov: '河东区', city: '安平市', county: '临湖县' } }
];

/* 设计上不分条线的类别：xsys 综合、crisis 突发、trap 陷阱 */
var ALLOW_SYS = { xsys: 1, crisis: 1, trap: 1 };

CASES.forEach(function (cs) {
  var myLine = I.lineOf({ post: cs.post });
  var tot = 0, cross = 0, lines = {}, samples = [];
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
      if (ln !== myLine && !ALLOW_SYS[ln]) {
        cross++;
        if (samples.length < 4) samples.push(t.id + ' [' + ln + '] ' + String(t.title || '').slice(0, 30));
      }
    });
  }
  var pct = tot ? (cross * 100 / tot).toFixed(1) : '0.0';
  console.log('== ' + cs.name + ' (我方条线=' + myLine + ') 事件 ' + tot +
    ' | 跨条线(排除xsys/crisis/trap) ' + cross + ' (' + pct + '%)');
  console.log('   条线分布: ' + JSON.stringify(lines));
  samples.forEach(function (x) { console.log('     X ' + x); });
});
