'use strict';
/* 探针 v5（终审）：多岗位 × 多 seed 全量渲染文本审计
 * ① town 岗残留机关层级词（科长/处长/部委…）——unitFix 人称补丁验证
 * ② 部门局长「巡察反馈<他局>」类自指错配——pub.P6.a 修复验证
 * ③ 部门局长收到的纪委/监察院事件样本——人工审「牵头 vs 被监督」 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index','calendar','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset','fitness'].forEach(function(n){require(path.join(ROOT,'L0-config',n+'.js'));});
['L1-model/state.js','L2-services/rng.js','L2-services/template.js','L2-services/instantiate.js','L2-services/pool.js','L2-services/worldaxis.js','L2-services/generate.js','L2-services/project.js','L2-services/apply.js','L2-services/panel.js','L2-services/perf.js','L2-services/punish.js','L2-services/worldtree.js','L2-services/postpath.js','L2-services/people.js','L2-services/entry.js','L2-services/offers.js','L2-services/appoint.js','L2-services/family.js','L2-services/expense.js','L3-runtime/engine.js'].forEach(function(f){require(path.join(ROOT,f));});
require(path.join(ROOT,'L5-content/names.js'));require(path.join(ROOT,'L5-content/orgs.js'));
var fs = require('fs');
/* 按 index.html 的 script 顺序完整加载 L5-content（含 matters.js 等，
 * 只挂 lines 会漏掉 pickExternal 的领域簇筛选 → 假错配） */
String(fs.readFileSync(path.join(ROOT,'index.html'),'utf8'))
  .replace(/\r/g,'').split('\n').forEach(function(l){
    var m = l.match(/src="(L5-content\/[^"]+\.js)"/);
    if (m) require(path.join(ROOT, m[1]));
  });
var ST = global.ST, EN = ST.rt.engine, ENR = ST.svc.entry, G = ST.svc.gen;
var byId = {}; ST.content.templates.forEach(function (t) { byId[t.id] = t; });

function mkPlayer(seed, dept, band, lv, title, town) {
  var s = ST.model.create(seed, {});
  s.lv = lv;
  ENR.roll(s, ST.svc.rng.at(seed, 'roll'));
  s.post.band = band; s.post.lv = lv;
  s.post.deptName = dept; s.post.org = { top: dept, mid: '', sec: '', sub: '' };
  s.post.title = title; s.post.base = title; s.post.kind = 'chief'; s.post.depth = 1;
  s.post.sys = 'gov';
  if (town) { s.post.town = town; }
  if (G && G.ensureYear) { try { G.ensureYear(s, true); } catch (e) { s.pool = []; } } else s.pool = [];
  s.monthEvents = null;
  return s;
}

var TOWN_RE = /科长|处长|司长|厅长|部长|县政府|市政府|省政府|部委|区委|市委|省委|科里|处里/;
var OTHER_DEPT = /(财政局|农业农村局|教育局|卫健局|民政局|人社局|审计局|市场监管局|自然资源局|生态环境局|交通局|文旅局|应急管理局)/;
var JIWEI = /纪委|监察院|巡察|纪检/;
var CASES = [
  { name: '镇长', dept: '临湖县东岭镇人民政府', band: 'town', lv: 3, title: '镇长', town: '东岭镇', RE: TOWN_RE, show: null },
  { name: '县住建局长', dept: '临湖县住房和城乡建设局', band: 'county', lv: 3, title: '局长', RE: OTHER_DEPT, show: JIWEI },
  { name: '县公安局长', dept: '临湖县公安局', band: 'county', lv: 4, title: '局长', RE: OTHER_DEPT, show: JIWEI },
  { name: '县财政局长', dept: '临湖县财政局', band: 'county', lv: 3, title: '局长', RE: OTHER_DEPT, show: JIWEI },
  { name: '县教育局长', dept: '临湖县教育局', band: 'county', lv: 3, title: '局长', RE: OTHER_DEPT, show: JIWEI },
  { name: '副县长', dept: '临湖县人民政府', band: 'county', lv: 4, title: '副县长', RE: TOWN_RE, show: null }
];

CASES.forEach(function (cs) {
  var tot = 0, hits = 0, samples = [], jiweiSamples = [];
  for (var seed = 1; seed <= 24; seed++) {
    var s = mkPlayer(seed, cs.dept, cs.band, cs.lv, cs.title, cs.town);
    for (var m = 0; m < 10; m++) {
      try { EN.refreshEvents(s); } catch (e) { break; }
      var me = s.monthEvents; if (!me) break;
      (me.items || []).forEach(function (it) {
        if (!it || !it.tplId) return;
        var t = byId[it.tplId]; if (!t) return;
        tot++;
        var inst = null;
        try { inst = ST.svc.inst.build(t, s, it.uid || 'x'); } catch (e) { }
        if (!inst) return;
        var parts = [String(inst.title || ''), String(inst.body || '')];
        (inst.opts || []).forEach(function (o) { parts.push(String(o && o.text || '')); });
        var txt = parts.join('§').replace(/\n/g, ' ');
        if (cs.RE.test(txt)) {
          hits++;
          if (samples.length < 8) samples.push('[' + (t.line || 'gov') + '] ' + t.id + ' ' + txt.slice(0, 120));
        }
        if (cs.show && cs.show.test(txt) && jiweiSamples.length < 8) jiweiSamples.push('[' + (t.line || 'gov') + '] ' + t.id + ' ' + txt.slice(0, 110));
      });
      try { ST.rt.engine.nextMonth(s); } catch (e) { break; }
    }
  }
  console.log('== ' + cs.name + ' == 事件 ' + tot + '  违禁命中 ' + hits);
  samples.forEach(function (x) { console.log('   [违禁] ' + x); });
  jiweiSamples.forEach(function (x) { console.log('   [纪检样本] ' + x); });
});
process.exit(0);
