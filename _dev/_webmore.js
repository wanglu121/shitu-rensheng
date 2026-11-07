'use strict';
/* 校验 web-more.js 新增的 38 张模板：归属、id 唯一、四档 opts、flags 与 mods 一致、kind 合法。
 * 跑法：node _dev/_webmore.js */
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }
['index','ranks','deptprofiles','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset'].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng','perf','punish','salary','promote','asset'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js'); load('L5-content/orgs.js');
['template','instantiate','pool','generate','project','apply','panel','rest','family','offers','entry','postpath'].forEach(function (n) { try { load('L2-services/' + n + '.js'); } catch (e) {} });
load('L5-content/lines/index.js');
['gov','dev','fin','pub','edu','dept','mca','hrss','medins','health','natres','housing','mee','mem','samr','tax','tobacco','fsr','power','transport','commerce','agri','miit','org','prop','polaff','united','cyber','office','policy','justice','culture','audit','npc','court','proc','superv','derive','dept-more','spec-gap','web-more']
  .forEach(function (n) { try { load('L5-content/lines/' + n + '.js'); } catch (e) { console.log('LOAD FAIL ' + n + ' : ' + e.message); } });

var ST = global.ST, T = ST.svc.template;
var all = ST.content.all();

var IDS = ['polaff.C1.b','polaff.C4.b','polaff.C5.a','polaff.C7.b','polaff.D2.b','polaff.D5.a',
  'polaff.D4.a','polaff.E5.a','polaff.M6.a','polaff.P3.a',
  'tax.C1.e','tax.C4.e','tax.C5.b','tax.C7.e','tax.D2.b','tax.D5.b',
  'tobacco.C1.e','tobacco.C4.e','tobacco.C5.b','tobacco.C7.e','tobacco.D2.b','tobacco.D5.b',
  'prop.C1.e','prop.C4.e','prop.C5.b','prop.C7.e',
  'dev.C1.f','dev.C4.g','dev.C7.f','dev.D1.e',
  'fin.C1.f','fin.C4.g','fin.C7.f','fin.D1.e',
  'gov.C1.h','gov.C4.j','gov.C5.j','gov.C7.i'];

function byId(id) { for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i]; return null; }

console.log('总模板：' + all.length + '  条线：' + Object.keys(ST.content.lines).length);

var bad = 0, stat = {};
IDS.forEach(function (id) {
  var t = byId(id);
  if (!t) { console.log('MISSING ' + id); bad++; return; }
  var errs = T.check(t) || [];
  if (errs.length) { console.log('BAD ' + id + '  ' + errs.join(' / ')); bad += errs.length; }
  if ((t.opts || []).length !== 4) { console.log('BAD ' + id + ' opts=' + (t.opts || []).length); bad++; }
  var want = id.split('.')[0];
  if (t.line !== want) { console.log('LINE-MISMATCH ' + id + ' line=' + t.line); bad++; }
  stat[t.line] = (stat[t.line] || 0) + 1;
});

var seen = {}, dup = 0;
all.forEach(function (t) { if (seen[t.id]) { dup++; console.log('DUP ' + t.id); } seen[t.id] = 1; });
bad += dup;

console.log('归属分布：' + JSON.stringify(stat));
console.log('===== 失败项：' + bad + ' =====');
