/* 定位冒烟变慢：逐月池深与耗时分布（只跑一局） */
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }
['index','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset','expense','deptprofiles']
  .forEach(function (n) { load('L0-config/' + n + '.js'); });
['rng','perf','punish','salary','promote','template','instantiate','pool','generate','project','apply','panel','entry','postpath','offers','rest','family','expense','asset','appoint','save','window']
  .forEach(function (n) { try { load('L2-services/' + n + '.js'); } catch (e) {} });
load('L1-model/state.js'); load('L5-content/names.js'); load('L5-content/orgs.js'); load('L5-content/matters.js'); load('L5-content/lines/index.js');
require('fs').readdirSync(path.join(ROOT, 'L5-content/lines')).forEach(function (f) {
  if (/\.js$/.test(f) && f !== 'index.js') { try { load('L5-content/lines/' + f); } catch (e) {} }
});
load('L3-runtime/engine.js'); load('L3-runtime/save.js');
var ST = global.ST, E = ST.rt.engine;
var s = E.newRun(20261031);
var slow = [], maxPool = 0, sum = 0, months = 0;
var t0 = Date.now(), guard = 0;
while (!s.over && guard++ < 700) {
  var a = process.hrtime.bigint();
  E.nextMonth(s);
  var ms = Number(process.hrtime.bigint() - a) / 1e6;
  sum += ms; months++;
  if (s.pool && s.pool.length > maxPool) maxPool = s.pool.length;
  if (ms > 60) slow.push({ m: s.date.y + '-' + s.date.m, ms: Math.round(ms), pool: s.pool ? s.pool.length : 0, lv: s.lv });
}
slow.sort(function (x, y) { return y.ms - x.ms; });
console.log('年龄到', s.age, '月数', months, '总耗时', ((Date.now() - t0) / 1000).toFixed(1) + 's');
console.log('平均每月', (sum / months).toFixed(1) + 'ms  最大池', maxPool);
console.log('>60ms 的月份', slow.length, '个，最慢前 8：');
slow.slice(0, 8).forEach(function (x) { console.log('  ', JSON.stringify(x)); });
console.log('over?', !!s.over, s.over && s.over.ending && s.over.ending.name);
