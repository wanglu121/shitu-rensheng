'use strict';
/* 诊断：为什么某些月份只有 5 件 —— 打印池组成与每月抽取明细 */
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }
['index','ranks','deptprofiles','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset'].forEach(function(n){load('L0-config/'+n+'.js');});
load('L1-model/state.js');
['rng','perf','punish','salary','promote','asset'].forEach(function(n){load('L2-services/'+n+'.js');});
load('L5-content/names.js'); load('L5-content/orgs.js');
['template','instantiate','pool','generate','project','apply','panel','rest','family','offers','entry','postpath'].forEach(function(n){try{load('L2-services/'+n+'.js');}catch(e){console.log('skip',n,e.message);}});
load('L5-content/lines/index.js');
['gov','gov-inner','dev','fin','pub','edu','dept','mca','hrss','medins','health','natres','housing','mee','mem','samr','tax','tobacco','fsr','power','transport','commerce','agri','miit','org','prop','polaff','united','cyber','office','policy','justice','culture','audit','npc','court','proc','superv','gov-more','dev-more','fin-more','pub-more','derive','dept-more','thin-more','thin-more2','thin-more3','thin-more4','thin-more5','spec-gap','web-more'].forEach(function(n){try{load('L5-content/lines/'+n+'.js');}catch(e){}});
load('L3-runtime/engine.js');
var ST=global.ST, E=ST.rt.engine, G=ST.svc.gen, I=ST.svc.inst, EN=ST.svc.entry;
var seed = parseInt(process.env.SEED||'2026',10);
var s = E.newRun(seed);
s.post = { band:'county', sys:'gov', deptName:'县市场监督管理局', title:'科员', base:'科员', kind:'staff',
  org:{ top:'县市场监督管理局', mid:'财务股', band:'county' }, town:'' };
if (EN && EN.accept) EN.accept(s);
var LINE = I.lineOf(s);
var BY = { get: function (id) { var all = ST.content.templates || []; for (var i=0;i<all.length;i++) if (all[i].id===id) return all[i]; return null; } };
function mix() {
  var c = {}, n = 0;
  (s.pool||[]).forEach(function (it) {
    var t = BY.get(it.tplId);
    var l = (t && t.line) || '?';
    c[l] = (c[l]||0)+1; n++;
  });
  return n + ' {' + Object.keys(c).sort().map(function(k){return k+':'+c[k];}).join(',') + '}';
}
console.log('line=' + LINE + ' lv=' + s.lv + ' pool=' + mix());
for (var m = 0; m < 12; m++) {
  var evs = G.instances(s);
  var mEv = (s.monthEvents && s.monthEvents.items) || [];
  var byTpl = {};
  mEv.forEach(function (e) { var t = BY.get(e.tplId); var l = (t&&t.line)||'?'; byTpl[l]=(byTpl[l]||0)+1; });
  console.log('m' + (s.date.y*12+s.date.m) + ' ev=' + evs.length + ' month=' + mEv.length + ' ' +
    Object.keys(byTpl).sort().map(function(k){return k+':'+byTpl[k];}).join(',') +
    ' | pool=' + mix() + ' seen=' + (s.evShow?Object.keys(s.evShow).length:0));
  mEv.slice(0,3).forEach(function (ev) { try { G.markDone(s, ev.uid, 0); } catch(e){} });
  if (m < 11) E.nextMonth(s);
}
