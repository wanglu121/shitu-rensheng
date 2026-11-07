'use strict';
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
/* 强制开局：县市场监督管理局 · 财务股 */
s.post = { band:'county', sys:'gov', deptName:'县市场监督管理局', title:'科员', base:'科员', kind:'staff',
  org:{ top:'县市场监督管理局', mid:'财务股', band:'county' }, town:'' };
if (EN && EN.accept) EN.accept(s);
console.log('deptName=' + s.post.deptName + ' mid=' + (s.post.org&&s.post.org.mid) + ' line=' + I.lineOf(s) + ' lv=' + s.lv);
/* 串味判据按条线，不按关键词：关键词会把本行黑话当成别人的事
 * （「立案」「财政」在市场监管/财政语境都是本行用语，曾误报 14 次）。
 * 正解：这张模板属于「非本线、非通用线、非派生线」即为串味。 */
var MYLINE = I.lineOf(s);
var KW = null;
var months = 0, hits = 0;
for (var m = 0; m < 12; m++) {
  var evs = G.instances(s);
  console.log('--- m' + (s.date.y*12+s.date.m) + ' 事件 ' + evs.length + ' 件');
  evs.forEach(function (ev) {
    var tpl = ev.tpl || {};
    var line = tpl.line || (ev.line || '?');
    var txt = (ev.title||'') + ' ' + (ev.body||'') + ' ' + ((ev.opts&&ev.opts[0]&&ev.opts[0].label)||'');
    var alien = (line !== MYLINE && line !== 'dept' && line !== 'gov' && line !== 'derive' && line !== '?');
    var hit = alien ? ' ⚠HIT' : '';
    if (hit) hits++;
    console.log('   [' + line + '] ' + (ev.tplId||tpl.id||ev.uid) + ' | ' + (ev.title||'') + hit);
    if (hit) console.log('        ' + (ev.body||'').slice(0,90));
  });
  evs.slice(0,3).forEach(function (ev) { try { G.markDone(s, ev.uid, 0); } catch(e){} });
  months++;
  if (m < 11) E.nextMonth(s);
}
console.log('== 12 个月 ' + months + '，串味命中 ' + hits);
