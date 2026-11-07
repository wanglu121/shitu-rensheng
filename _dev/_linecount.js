'use strict';
/* 每条线在 lv0（科员，角色位 C，gate [1,4,5,7]）下可推的模板数 —— 找「重复感」的库存来源。
 * 跑法：node _dev/_linecount.js */
var path = require('path'), ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(r) { require(path.join(ROOT, r)); }
['index','ranks','deptprofiles','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset'].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng','perf','punish','salary','promote','asset','template','instantiate','pool','generate','project','apply','panel','rest','family','offers','entry','postpath'].forEach(function (n) { try { load('L2-services/' + n + '.js'); } catch (e) { } });
load('L5-content/lines/index.js');
var fs = require('fs'), dir = path.join(ROOT, 'L5-content/lines');
fs.readdirSync(dir).forEach(function (f) { if (/\.js$/.test(f) && f !== 'index.js') try { load('L5-content/lines/' + f); } catch (e) { } });

var ST = global.ST, all = ST.content.all(), gate = { C: [1, 4, 5, 7] };
var byLine = {};
all.forEach(function (t) { var k = t.line || 'gov'; (byLine[k] = byLine[k] || []).push(t); });
var rows = Object.keys(byLine).map(function (k) {
  var arr = byLine[k];
  var lv0 = arr.filter(function (t) { return gate.C.indexOf(t.phase) >= 0 && (t.roles || []).indexOf('C') >= 0; });
  return { line: k, total: arr.length, lv0: lv0.length };
}).sort(function (a, b) { return a.lv0 - b.lv0; });
function pad(s, n) { s = '' + s; while (s.length < n) s += ' '; return s; }
rows.forEach(function (r) { console.log(pad(r.line, 12) + ' 总 ' + pad(r.total, 4) + ' lv0 ' + pad(r.lv0, 3) + (r.lv0 < 16 ? '  <-- 不足 16' : '')); });
console.log('--- 总计 ' + all.length + ' 张，线 ' + rows.length + ' 条');
