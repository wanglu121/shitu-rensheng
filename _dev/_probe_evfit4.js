'use strict';
/* 探针 v4（auto-play）：真实入职 + 每月办结全部事件（选 great 档），
 * 触发衍生(derive)/后续(follow)通道，扫镇长/局长全部事件文本的身份违禁词 */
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

/* 镇机关不存在科级中层：科长/处长/司长/局长（除本机关主官）/部委等；
 * 部门局长不处理纪检监察主责（纪委/监察院对他应是「被监督」而非「牵头处置」） */
var TOWN_RE = /科长|处长|司长|局长|厅长|部长|县政府|市政府|省政府|部委|区委|市委|省委/;
var JW_RE = /纪委|纪检|纪律检查|监察委|监察院|廉政/;
var CASES = [
  { name: '镇长', dept: '临湖县东岭镇人民政府', band: 'town', lv: 3, title: '镇长', town: '东岭镇', RE: TOWN_RE },
  { name: '县住建局长', dept: '临湖县住房和城乡建设局', band: 'county', lv: 3, title: '局长', RE: JW_RE },
  { name: '县公安局局长', dept: '临湖县公安局', band: 'county', lv: 4, title: '局长', RE: JW_RE }
];

function handleAll(s) {
  var me = s.monthEvents; if (!me) return;
  (me.items || []).slice().forEach(function (it) {
    if (!it || it.done) return;
    var t = byId[it.tplId]; if (!t) return;
    var inst = null;
    try { inst = ST.svc.inst.build(t, s, it.uid || 'x'); } catch (e) { return; }
    if (!inst || !inst.opts || !inst.opts.length) return;
    var bi = 0;
    for (var i = 0; i < inst.opts.length; i++) { if (inst.opts[i].tier === 'great') { bi = i; break; } }
    try { G.markDone(s, it.uid, bi); } catch (e) { }
  });
}

CASES.forEach(function (cs) {
  var tot = 0, hits = 0, samples = [], kinds = {};
  for (var seed = 1; seed <= 24; seed++) {
    var s = mkPlayer(seed, cs.dept, cs.band, cs.lv, cs.title, cs.town);
    for (var m = 0; m < 12; m++) {
      try { EN.refreshEvents(s); } catch (e) { break; }
      var me = s.monthEvents; if (!me) break;
      (me.items || []).forEach(function (it) {
        if (!it || !it.tplId) return;
        var t = byId[it.tplId]; if (!t) return;
        tot++;
        kinds[it.derived ? 'derive' : (it.chain ? 'chain' : (t.line === 'follow' ? 'follow' : 'norm'))] =
          (kinds[it.derived ? 'derive' : (it.chain ? 'chain' : (t.line === 'follow' ? 'follow' : 'norm'))] || 0) + 1;
        var inst = null;
        try { inst = ST.svc.inst.build(t, s, it.uid || 'x'); } catch (e) { }
        if (!inst) return;
        var parts = [String(inst.title || ''), String(inst.body || '')];
        (inst.opts || []).forEach(function (o) { parts.push(String(o && o.text || '')); });
        var txt = parts.join('§').replace(/\n/g, ' ');
        if (cs.RE.test(txt)) {
          hits++;
          if (samples.length < 12) samples.push('[' + (t.line || 'gov') + '/' + (it.derived ? 'DER' : 'norm') + '] ' + t.id + ' ' + txt.slice(0, 150));
        }
      });
      handleAll(s);                    /* 办结本月全部事件，触发衍生/后续 */
      try { ST.rt.engine.nextMonth(s); } catch (e) { break; }
    }
  }
  console.log('== ' + cs.name + ' == 事件 ' + tot + ' 通道 ' + JSON.stringify(kinds) + ' 命中 ' + hits);
  samples.forEach(function (x) { console.log('   ' + x); });
});
process.exit(0);
