'use strict';
/* 探针：事件身份错配二轮（用户 2026-11-20）
 * ① 镇长收到「科长直接汇报给主任」类内设语料（镇不设科/处/局）
 * ② 住建局收到纪委条线事件（跨部门/跨系统错配）
 * 输出：各岗位事件条线分布 + 违禁词命中样本，供定位闸门缺口 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index','calendar','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset'].forEach(function(n){require(path.join(ROOT,'L0-config',n+'.js'));});
['L1-model/state.js','L2-services/rng.js','L2-services/template.js','L2-services/instantiate.js','L2-services/pool.js','L2-services/worldaxis.js','L2-services/generate.js','L2-services/project.js','L2-services/apply.js','L2-services/panel.js','L2-services/perf.js','L2-services/punish.js','L2-services/worldtree.js','L2-services/postpath.js','L2-services/people.js','L2-services/entry.js','L2-services/offers.js','L2-services/appoint.js','L2-services/family.js','L2-services/expense.js','L3-runtime/engine.js'].forEach(function(f){require(path.join(ROOT,f));});
require(path.join(ROOT,'L5-content/names.js'));require(path.join(ROOT,'L5-content/orgs.js'));
var fs = require('fs');
String(fs.readFileSync(path.join(ROOT,'index.html'),'utf8'))
  .replace(/\r/g,'').split('\n').forEach(function(l){
    var m = l.match(/src="(L5-content\/lines\/[^"]+\.js)"/);
    if (m) require(path.join(ROOT, m[1]));
  });
var ST = global.ST, PP = ST.svc.postpath, EN = ST.rt.engine;
var all = ST.content.templates || [];
var byId = {}; all.forEach(function (t) { byId[t.id] = t; });

function mkPost(band, lv, title, dept, town) {
  return { band: band, kind: 'chief', title: title, sys: 'gov', deptName: dept,
    org: { top: dept }, lv: lv, prov: '河东区', city: '安平市', county: '临湖县', town: town || '' };
}
/* 违禁词：镇长视角——镇机关无科/处/司/局/厅/部，也见不到上级政府机关名 */
var TOWN_RE = /科长|处长|司长|局长|厅长|部长|县政府|市政府|省政府|部委|厅党组|局党组/;
/* 纪检词：部门视角出现即记录样本（配合检查与主办要人工分） */
var JW_RE = /纪委|纪检|纪律检查|监察委|监察院|廉政|作风问题|巡察|巡视/;

var cases = [
  ['镇长(town M)', function (s) { s.lv = 3; s.post = mkPost('town', 3, '镇长', '临湖县东岭镇人民政府', '东岭镇'); }],
  ['县住建局长(county D)', function (s) { s.lv = 3; s.post = mkPost('county', 3, '局长', '临湖县住房和城乡建设局'); }],
  ['县委办主任(county M)', function (s) { s.lv = 4; s.post = mkPost('county', 4, '主任', '临湖县委办公室'); }]
];

cases.forEach(function (cs) {
  var name = cs[0], apply = cs[1];
  var probe = ST.model.create(1, {}); apply(probe);
  var myLn = ST.svc.inst.lineOf(probe);
  var tot = 0, lines = {}, hit = 0, jw = 0, samples = [], jwSamples = [], srcTpl = {};
  for (var seed = 1; seed <= 80; seed++) {
    var s = ST.model.create(seed, {}); apply(s);
    PP.init(s, ST.svc.rng.at(seed, 't')); PP.refresh(s, false);
    try { EN.refreshEvents(s); } catch (e) { continue; }
    var me = s.monthEvents; if (!me) continue;
    me.items.forEach(function (it) {
      if (!it || !it.tplId) return;
      var t = byId[it.tplId]; if (!t) return;
      tot++;
      var ln = t.line || 'gov';
      lines[ln] = (lines[ln] || 0) + 1;
      var inst;
      try { inst = ST.svc.inst.build(t, s, it.uid || 'x'); } catch (e) { inst = null; }
      var txt = inst ? (String(inst.title||'') + '｜' + String(inst.body||'')) : (String(t.title||'')+'｜'+String(t.body||''));
      if (TOWN_RE.test(txt)) {
        hit++;
        srcTpl[t.id] = (srcTpl[t.id] || 0) + 1;
        if (samples.length < 8) samples.push(t.id + ' [' + ln + '/' + (t.affair||'?') + '/roles=' + (t.roles||[]).join('+') + '] ' + txt.replace(/\n/g,' ').slice(0, 90));
      }
      if (JW_RE.test(txt)) {
        jw++;
        if (jwSamples.length < 10) jwSamples.push(t.id + ' [' + ln + '/' + (t.affair||'?') + '] ' + txt.replace(/\n/g,' ').slice(0, 90));
      }
    });
  }
  console.log('== ' + name + ' 我方条线=' + myLn + ' == 事件 ' + tot);
  console.log('   条线分布:', JSON.stringify(lines));
  console.log('   镇长违禁词命中: ' + hit + '  模板Top: ' + JSON.stringify(Object.keys(srcTpl).slice(0,8)));
  samples.forEach(function (x) { console.log('     H ' + x); });
  if (jw) {
    console.log('   纪检词出现: ' + jw);
    jwSamples.forEach(function (x) { console.log('     J ' + x); });
  }
});
process.exit(0);
