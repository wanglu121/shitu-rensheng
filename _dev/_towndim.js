/* 镇政府科员的语料维度体检（用户 m07406②）：
 * 断言镇级事件的标题/正文/槽位里不出现市、省、部、厅、国家、全市、全省、全国 等
 * 高于乡镇的维度词。 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..'); global.window = global;
function load(r) { require(path.join(ROOT, r)); }
['index', 'calendar', 'ranks', 'deptprofiles', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending']
  .forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'perf', 'punish', 'salary', 'promote'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js'); load('L5-content/orgs.js');
['template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'panel'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/lines/index.js');
['gov', 'gov-inner', 'dev', 'fin', 'pub', 'edu', 'dept', 'gov-more', 'dev-more', 'fin-more', 'pub-more', 'mca', 'hrss', 'medins', 'health', 'natres', 'housing', 'mee', 'mem', 'samr', 'tax', 'tobacco', 'fsr', 'power', 'transport', 'commerce', 'agri', 'miit', 'org', 'prop', 'polaff', 'united', 'cyber', 'office', 'policy', 'justice', 'culture', 'audit', 'npc', 'court', 'proc', 'superv']
  .forEach(function (n) { load('L5-content/lines/' + n + '.js'); });
['postpath', 'worldtree', 'entry'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L3-runtime/engine.js');
var ST = global.ST, E = ST.rt.engine, G = ST.svc.gen, I = ST.svc.inst, EN = ST.svc.entry;

/* 高于乡镇的维度词（出现在镇政府科员事件里即为语料超标） */
var HIGH = ['全省', '全国', '全市', '部委', '国家', '省级', '市级', '省里', '市里', '部里', '厅里', '州里'];

var seeds = [4242, 7, 99, 2026, 31337];
var bad = 0, seen = {};
seeds.forEach(function (seed) {
  var s = E.newRun(seed);
  if (s && s.entry && s.entry.pending) { try { EN.accept(s, 0); } catch (e) {} }
  s.post.deptName = '澄江镇人民政府';
  s.post.band = 'town';
  if (s.post.org) { s.post.org.band = 'town'; s.post.org.deptName = '澄江镇人民政府'; }
  s.name = '镇员';
  if (G.purge) G.purge(s);
  G.monthly(s);
  G.instances(s).forEach(function (ev) {
    if (ev.incident) return;
    var txt = (ev.title || '') + ' ' + (ev.body || '') + ' ' + (ev.detail || '');
    seen[ev.tplId] = txt;
    HIGH.forEach(function (w) {
      if (txt.indexOf(w) >= 0) { bad++; console.log('  ✗ seed' + seed + ' ' + ev.tplId + ' 含「' + w + '」: ' + ev.title); }
    });
    if (/\{\w+\}/.test(ev.body || '')) { console.log('  ✗ seed' + seed + ' ' + ev.tplId + ' 槽位未替换: ' + ev.body); }
  });
});
console.log('镇级可触达模板 ' + Object.keys(seen).length + ' 张；超维度命中 ' + bad + ' 次');
console.log('');
console.log('--- 镇级模板清单（标题 + 正文） ---');
Object.keys(seen).sort().forEach(function (id) {
  console.log('  ' + id + ': ' + seen[id].replace(/\s+/g, ' '));
});
process.exit(bad ? 1 : 0);
