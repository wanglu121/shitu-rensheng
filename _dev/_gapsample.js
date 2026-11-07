'use strict';
/* 新补模板的渲染体检：逐张实例化，检查占位符是否填净、正文是否通顺。
 * 跑法：node _dev/_gapsample.js
 * 仅覆盖 spec-gap.js 的 15 张（13 项文档缺口 + org/cyber 各 1 张 lv0）。 */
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
  .forEach(function (n) { try { load('L5-content/lines/' + n + '.js'); } catch (e) {} });
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, I = ST.svc.inst;
var IDS = ['dev.C5.x1','pub.C1.x1','mca.C5.x1','samr.C4.x1','samr.C5.x1','hrss.C4.x1','transport.C4.x1',
  'transport.C1.x1','agri.C1.x1','fsr.D3.x1','fsr.C4.x1','justice.C1.x1','org.C3.x1','org.C5.x1','cyber.C5.x1'];

var all = ST.content.all();
function byId(id) { for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i]; return null; }

/* 第二组：web-more.js 的 38 张（联网汇总的薄条线事务）。跑法 node _dev/_gapsample.js web */
var WEB = ['polaff.C1.b','polaff.C4.b','polaff.C5.a','polaff.C7.b','polaff.D2.b','polaff.D5.a',
  'polaff.D4.a','polaff.E5.a','polaff.M6.a','polaff.P3.a',
  'tax.C1.e','tax.C4.e','tax.C5.b','tax.C7.e','tax.D2.b','tax.D5.b',
  'tobacco.C1.e','tobacco.C4.e','tobacco.C5.a','tobacco.C7.e','tobacco.D2.b','tobacco.D5.b',
  'prop.C1.e','prop.C4.e','prop.C5.b','prop.C7.e',
  'dev.C1.f','dev.C4.g','dev.C7.f','dev.D1.e',
  'fin.C1.f','fin.C4.g','fin.C7.f','fin.D1.e',
  'gov.C1.h','gov.C4.j','gov.C5.j','gov.C7.i'];
if (process.argv[2] === 'web') IDS = WEB;

var s = E.newRun(2026);
var bad = 0, n = 0;
IDS.forEach(function (id) {
  var t = byId(id);
  if (!t) { console.log('MISSING ' + id); bad++; return; }
  if (!t.line) { console.log('NO-LINE ' + id); bad++; }
  /* 两个随机种子各渲染一次，检查占位符与语料 */
  [11, 29].forEach(function (sd) {
    var inst = I.build(t, s, 'uid' + (n++));
    var txt = (inst.title || '') + ' || ' + (inst.body || '');
    var dirty = /\{[a-zA-Z_]+\}/.test(txt) || txt.indexOf('undefined') >= 0 || txt.indexOf('NaN') >= 0;
    /* spec-gap 的事务都是本辖区事项（压减名单/事故处置/舆情巡查/考察对象…），
     * place 槽一律 local:true，渲染里不该出现「邻市/邻县」。 */
    if (txt.indexOf('邻市') >= 0 || txt.indexOf('邻县') >= 0) dirty = true;
    var opts = (inst.opts || []).length;
    if (dirty || opts !== 4) bad++;
    if (sd === 11) console.log((dirty ? 'BAD  ' : 'ok   ') + id + ' [' + t.line + '/p' + t.phase + '/roles ' + (t.roles || []).join('') + ']  ' + txt.slice(0, 76) + (txt.length > 76 ? '…' : '') + '  opts=' + opts);
  });
});
console.log('===== 新模板渲染体检 ' + (IDS.length * 2) + ' 例，问题 ' + bad + ' 处 =====');
process.exit(bad ? 1 : 0);
