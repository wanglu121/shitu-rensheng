/* 语料维度审计：每个层级（镇/县/市/省）可触达的模板里，出现高于本级维度词的有多少 */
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

/* 每级的「上级层级词」：出现在本级事件里即为越级语料 */
var OVER = {
  town: ['市里', '市级', '全市', '各县', '省政府', '省政府办公厅', '国家', '部委', '省级', '省里', '省督查', '省要', '报省'],
  county: ['省里', '省级', '全省', '各省', '国家', '部委', '市里', '全市'],
  city: ['国家', '部委', '全国', '国家局', '省里', '全省', '省政府'],
  province: ['国家', '部委', '全国', '国家局'],
  national: []
};
var lines = { town: 'gov', county: 'gov', city: 'gov', province: 'dev', national: 'dev' };
var lvByBand = { town: 0, county: 1, city: 2, province: 3, national: 4 };
var postName = { town: '镇', county: '县', city: '市', province: '省', national: '部' };

var seeds = [4242, 7, 99, 2026, 31337, 555, 8080];
Object.keys(OVER).forEach(function (band) {
  var words = OVER[band]; if (!words.length) return;
  var hits = {}, total = 0;
  seeds.forEach(function (seed) {
    var s = E.newRun(seed);
    if (s && s.entry && s.entry.pending) { try { EN.accept(s, 0); } catch (e) {} }
    s.post.deptName = postName[band] + '人民政府';
    s.post.band = band;
    if (s.post.org) { s.post.org.band = band; s.post.org.deptName = postName[band] + '人民政府'; }
    s.name = '员';
    if (G.purge) G.purge(s);
    G.monthly(s);
    G.instances(s).forEach(function (ev) {
      if (ev.incident) return;
      var txt = (ev.title || '') + ' ' + (ev.body || '');
      total++;
      words.forEach(function (w) {
        if (txt.indexOf(w) >= 0) hits[ev.tplId] = hits[ev.tplId] || { w: w, t: ev.title };
      });
    });
  });
  console.log('=== ' + band + '（样本 ' + total + ' 件）越级命中 ' + Object.keys(hits).length + ' 张模板 ===');
  Object.keys(hits).sort().forEach(function (id) { console.log('  ' + id + ' [' + hits[id].w + '] ' + hits[id].t); });
  console.log('');
});
