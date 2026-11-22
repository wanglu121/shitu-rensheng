'use strict';
/* 探针：事件语料层级错配——县长/厅长事件里出现「科里/处里」等内设层级词
 * A. 静态：全库扫描含「科里|处里|股里」的模板，按 line/roles/affair 分布
 * B. 动态：县长/省厅长/市局长 各 60 seeds 月度事件，统计错配出现率与来源
 *
 * ⚠ 2026-11-22 修正：本探针有两个构造失真，结论不可直接采信。
 *   ① 配置数组漏了 fitness.js / deptprofiles.js / effect.js —— 缺 fitness 会让
 *      fitGate 直接 return true（seatGate/bandGate/affair 矩阵全失效），跨线率虚高；
 *   ② B 段设置岗位后调 PP.refresh(s,false)，该函数按种子**重抽部门**
 *      （实测：市住建局 → 自然资源局/民政局/财政局），统计对象已经不是原岗位。
 *   正确结论见 _probe_evfit6.js（补齐配置 + 不重抽部门）：具名条线跨线率 0%，
 *   xsys 占 17~23%（设计内）。本文件仅保留 A 段静态扫描用途。 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index','calendar','ranks','deptprofiles','panel','settle','effect','score','scale','slot',
 'matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset',
 'expense','fitness'].forEach(function(n){require(path.join(ROOT,'L0-config',n+'.js'));});
['L1-model/state.js','L2-services/rng.js','L2-services/template.js','L2-services/instantiate.js','L2-services/pool.js','L2-services/worldaxis.js','L2-services/generate.js','L2-services/project.js','L2-services/apply.js','L2-services/panel.js','L2-services/perf.js','L2-services/punish.js','L2-services/worldtree.js','L2-services/postpath.js','L2-services/people.js','L2-services/entry.js','L2-services/offers.js','L2-services/appoint.js','L2-services/family.js','L2-services/expense.js','L3-runtime/engine.js'].forEach(function(f){require(path.join(ROOT,f));});
require(path.join(ROOT,'L5-content/names.js'));require(path.join(ROOT,'L5-content/orgs.js'));
/* 按 index.html 的 <script> 顺序加载全部条线（与游戏一致） */
var fs = require('fs');
String(fs.readFileSync(path.join(ROOT,'index.html'),'utf8'))
  .replace(/\r/g,'').split('\n').forEach(function(l){
    var m = l.match(/src="(L5-content\/lines\/[^"]+\.js)"/);
    if (m) require(path.join(ROOT, m[1]));
  });
var ST = global.ST, PP = ST.svc.postpath, EN = ST.rt.engine;
var RE = /科里|处里|股里/;

/* ---------- A. 静态全库 ---------- */
var C = ST.content;
var all = C.templates || [];
var byLine = {}, byAffair = {}, total = 0;
all.forEach(function (t) {
  var txt = String(t.title || '') + ' ' + String(t.body || '');
  if (!RE.test(txt)) return;
  total++;
  var ln = t.line || '?';
  byLine[ln] = (byLine[ln] || 0) + 1;
  var af = t.affair || '?';
  byAffair[af] = (byAffair[af] || 0) + 1;
});
console.log('A. 全库 ' + all.length + ' 模板，含科里/处里/股里：' + total);
console.log('   按条线:', JSON.stringify(byLine));
console.log('   按事务:', JSON.stringify(byAffair));

/* ---------- B. 动态实测 ---------- */
function mkPost(band, lv, title, dept) {
  return { band: band, kind: 'chief', title: title, sys: 'gov', deptName: dept,
    org: { top: dept }, lv: lv, prov: '河东区', city: '安平市', county: '临湖县', town: '' };
}
var cases = [
  ['县长', function (s) { s.lv = 5; s.post = mkPost('county', 5, '县长', '临湖县人民政府'); }, function(){return {deptName:'临湖县人民政府',band:'county'};}],
  ['省厅厅长', function (s) { s.lv = 6; s.post = mkPost('province', 6, '厅长', '河东区财政厅'); }, function(){return {deptName:'河东区财政厅',band:'province'};}],
  ['市局长', function (s) { s.lv = 4; s.post = mkPost('city', 4, '局长', '安平市住房和城乡建设局'); }, function(){return {deptName:'安平市住房和城乡建设局',band:'city'};}]
];
var byId = {};
all.forEach(function (t) { byId[t.id] = t; });
var LINE_NAME = { gov: '政府综合', dev: '发改', fin: '财政', pub: '公安', edu: '教育', dept: '部门通用', xsys: '跨系统' };
cases.forEach(function (cs) {
  var name = cs[0], apply = cs[1], myLine = ST.svc.inst.lineOf({ post: (cs[2] ? cs[2]() : null) });
  var hit = 0, tot = 0, srcs = {}, lines = {}, crossLine = 0, samples = [];
  for (var seed = 1; seed <= 60; seed++) {
    var s = ST.model.create(seed, {});
    apply(s);
    var myLn = ST.svc.inst.lineOf(s);
    PP.init(s, ST.svc.rng.at(seed, 't')); PP.refresh(s, false);
    try { EN.refreshEvents(s); } catch (e) { continue; }
    var me = s.monthEvents; if (!me) continue;
    me.items.forEach(function (it) {
      if (!it || !it.tplId) return;
      var t = byId[it.tplId]; if (!t) return;
      tot++;
      var ln = t.line || '?';
      lines[ln] = (lines[ln] || 0) + 1;
      if (ln !== myLn && ln !== 'xsys') crossLine++;
      var inst;
      try { inst = ST.svc.inst.build(t, s, it.uid || 'x'); } catch (e) { inst = null; }
      var txt = inst ? (inst.title + '｜' + inst.body) : (String(t.title||'')+'｜'+String(t.body||''));
      if (RE.test(txt)) {
        hit++;
        if (samples.length < 6) samples.push(t.id + ' [' + ln + '/' + t.affair + '] ' + txt.slice(0, 60));
      }
    });
  }
  console.log('B.' + name + ' [我方条线=' + (LINE_NAME[myLn] || myLn) + ']: 事件 ' + tot + '，渲染后含层级词 ' + hit + '（' + (tot ? Math.round(hit * 100 / tot) : 0) + '%），跨条线(非xsys) ' + crossLine + '（' + (tot ? Math.round(crossLine * 100 / tot) : 0) + '%）');
  console.log('   事件条线分布:', JSON.stringify(lines));
  samples.forEach(function (x) { console.log('     ' + x); });
});
process.exit(0);
