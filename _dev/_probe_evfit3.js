'use strict';
/* 探针 v3：用真实入职流程（EN.roll→改部门→resyncLine）复现用户实测错配
 * ① 住建局长收到纪委/他条线事件（含 xsys 无 sysGate 的纪检协作、变体 subject 跨线）
 * ② 镇长事件出现「科长」等镇机关不存在的称谓（含 opts/衍生通道）
 * 每岗位连跑 8 个月 × 12 seeds，扫 title+body+opts 全文本 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index','calendar','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset','fitness'].forEach(function(n){require(path.join(ROOT,'L0-config',n+'.js'));});
['L1-model/state.js','L2-services/rng.js','L2-services/template.js','L2-services/instantiate.js','L2-services/pool.js','L2-services/worldaxis.js','L2-services/generate.js','L2-services/project.js','L2-services/apply.js','L2-services/panel.js','L2-services/perf.js','L2-services/punish.js','L2-services/worldtree.js','L2-services/postpath.js','L2-services/people.js','L2-services/entry.js','L2-services/offers.js','L2-services/appoint.js','L2-services/family.js','L2-services/expense.js','L3-runtime/engine.js'].forEach(function(f){require(path.join(ROOT,f));});
require(path.join(ROOT,'L5-content/names.js'));require(path.join(ROOT,'L5-content/orgs.js'));
var fs = require('fs');
String(fs.readFileSync(path.join(ROOT,'index.html'),'utf8'))
  .replace(/\r/g,'').split('\n').forEach(function(l){
    var m = l.match(/src="(L5-content\/lines\/[^"]+\.js)"/);
    if (m) require(path.join(ROOT, m[1]));
  });
var ST = global.ST, EN = ST.rt.engine, G = ST.svc.gen, ENR = ST.svc.entry;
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
  /* 重建事件池（同 resyncLine 口径） */
  if (G && G.ensureYear) { try { G.ensureYear(s, true); } catch (e) { s.pool = []; } } else s.pool = [];
  s.monthEvents = null;
  return s;
}

var TOWN_RE = /科长|处长|司长|局长|厅长|部长|县政府|市政府|省政府|部委/;
var JW_RE2 = /纪委|纪检|纪律检查|监察委|监察院|监察|廉政|巡视|巡察/;
var CASES = [
  { name: '镇长', dept: '临湖县东岭镇人民政府', band: 'town', lv: 3, title: '镇长', town: '东岭镇', RE: TOWN_RE, tag: 'T' },
  { name: '县住建局长', dept: '临湖县住房和城乡建设局', band: 'county', lv: 3, title: '局长', RE: JW_RE2, tag: 'J' },
  { name: '县公安局局长', dept: '临湖县公安局', band: 'county', lv: 4, title: '局长', RE: JW_RE2, tag: 'J' }
];

CASES.forEach(function (cs) {
  var tot = 0, lines = {}, hits = 0, samples = [], kinds = {};
  var tplSeen = {}, poolLines = {}, poolN = 0;
  for (var seed = 1; seed <= 24; seed++) {
    var s = mkPlayer(seed, cs.dept, cs.band, cs.lv, cs.title, cs.town);
    poolN += (s.pool || []).length;
    (s.pool || []).forEach(function (t) { var l = t.line || 'gov'; poolLines[l] = (poolLines[l] || 0) + 1; });
    for (var m = 0; m < 10; m++) {
      try { EN.refreshEvents(s); } catch (e) { break; }
      var me = s.monthEvents; if (!me) break;
      (me.items || []).forEach(function (it) {
        if (!it || !it.tplId) return;
        var t = byId[it.tplId]; if (!t) return;
        tot++;
        var ln = t.line || 'gov';
        lines[ln] = (lines[ln] || 0) + 1;
        tplSeen[t.id + ' ' + ln] = (tplSeen[t.id + ' ' + ln] || 0) + 1;
        kinds[it.derived ? 'derive' : (it.chain ? 'chain' : 'norm')] = (kinds[it.derived ? 'derive' : (it.chain ? 'chain' : 'norm')] || 0) + 1;
        var inst = null;
        try { inst = ST.svc.inst.build(t, s, it.uid || 'x'); } catch (e) { }
        if (!inst) return;
        var parts = [String(inst.title || ''), String(inst.body || '')];
        (inst.opts || []).forEach(function (o) { parts.push(String(o && o.text || '')); });
        var txt = parts.join('§').replace(/\n/g, ' ');
        if (cs.RE.test(txt)) {
          hits++;
          if (samples.length < 14) samples.push('[' + ln + '/' + (it.derived ? 'DER' : 'norm') + '] ' + t.id + ' ' + txt.slice(0, 130));
        }
      });
      /* 推进月份 */
      try { ST.rt.engine.nextMonth(s); } catch (e) { break; }
    }
  }
  console.log('== ' + cs.name + ' == 事件 ' + tot + ' 通道分布 ' + JSON.stringify(kinds));
  console.log('   条线分布: ' + JSON.stringify(lines));
  console.log('   平均池深 ' + (poolN / 24).toFixed(1) + ' 池条线: ' + JSON.stringify(poolLines));
  console.log('   违禁词命中 ' + hits);
  samples.forEach(function (x) { console.log('     ' + x); });
  var ids = Object.keys(tplSeen).sort(function (a, b) { return tplSeen[b] - tplSeen[a]; });
  console.log('   模板明细(' + ids.length + '): ' + ids.slice(0, 40).map(function (k) { return k.split(' ')[0] + '(' + tplSeen[k] + ')'; }).join(' '));
  ids.slice(0, 40).forEach(function (k) {
    var t = byId[k.split(' ')[0]];
    if (t) console.log('     - ' + t.id + ' [' + (t.line || 'gov') + '/roles=' + (t.roles || []).join('|') + '/gate=' + JSON.stringify(t.sysGate || null) + '] ' + String(t.title || '').slice(0, 46));
  });
});
process.exit(0);
