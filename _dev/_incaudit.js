/* 突发事件池审计：把所有 source==='incident' 的模板按线列出来，看有多少是「围猎」、多少是正常公务 */
global.window = global;
var fs = require('fs'), path = require('path');
function L(p) { try { require(path.join(__dirname, '..', p)); } catch (e) { console.log('LOAD FAIL ' + p + ' :: ' + e.message); } }
L('L0-config/index.js');
['ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending'].forEach(function (f) { L('L0-config/' + f + '.js'); });
L('L1-model/state.js');
['rng','perf','punish','salary','promote'].forEach(function (f) { L('L2-services/' + f + '.js'); });
L('L5-content/names.js');
['template','instantiate','pool','generate','project','apply','panel'].forEach(function (f) { L('L2-services/' + f + '.js'); });
L('L5-content/lines/index.js');
fs.readdirSync(path.join(__dirname, '..', 'L5-content/lines')).filter(function (f) { return /\.js$/.test(f) && f !== 'index.js'; }).forEach(function (f) { L('L5-content/lines/' + f); });
var C = global.C, ST = global.ST;
var all = ST.content.all();
var inc = all.filter(function (t) { return t.source === 'incident'; });
console.log('模板总数 ' + all.length + '，其中 source=incident 的 ' + inc.length + ' 张');
var byLine = {};
inc.forEach(function (t) { var k = t.line || '?'; byLine[k] = (byLine[k] || 0) + 1; });
console.log('按线：' + JSON.stringify(byLine));
var byPhase = {};
inc.forEach(function (t) { var k = t.phase || '?'; byPhase[k] = (byPhase[k] || 0) + 1; });
console.log('按阶段：' + JSON.stringify(byPhase));
console.log('\n=== 全部 incident 模板标题 ===');
inc.forEach(function (t) {
  console.log('[' + (t.line || '?') + '] ' + t.id + ' | ' + (t.title || '') );
});
