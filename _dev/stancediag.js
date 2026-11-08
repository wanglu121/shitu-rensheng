/* 统计选项文本的取向词命中率，判断能否自动标注 stance */
var path = require('path');
var fs = require('fs');
['L0-config/index', 'L0-config/ranks', 'L0-config/panel', 'L0-config/settle', 'L0-config/score',
  'L0-config/scale', 'L0-config/slot', 'L0-config/matrix', 'L0-config/chain', 'L0-config/move',
  'L0-config/powers', 'L0-config/perf', 'L0-config/salary', 'L0-config/doc', 'L0-config/econ',
  'L0-config/ending', 'L1-model/state', 'L2-services/rng', 'L5-content/names', 'L2-services/template',
  'L2-services/instantiate', 'L2-services/pool', 'L2-services/generate', 'L2-services/project',
  'L2-services/apply', 'L2-services/panel', 'L2-services/perf', 'L2-services/promote',
  'L2-services/punish', 'L2-services/salary', 'L5-content/matters', 'L5-content/orgs',
  'L5-content/lines/index', 'L3-runtime/engine'].forEach(function (f) {
    require(path.join(__dirname, '..', f + '.js'));
  });
fs.readdirSync(path.join(__dirname, '..', 'L5-content', 'lines')).forEach(function (f) {
  if (/\.js$/.test(f) && f !== 'index.js') {
    try { require(path.join('..', 'L5-content', 'lines', f)); } catch (e) { }
  }
});

var ST = global.ST;
var all = ST.content.templates || [];

var STRICT = ['如实', '逐项', '当场', '不合格', '退回', '顶', '核', '查清', '摊开', '公开', '拒绝', '按规矩', '照章', '一分不让', '不签字', '报上去'];
var SMOOTH = ['按惯例', '按往年', '补一句', '先挂', '看着办', '协调', '商量', '打个招呼', '和', '圆', '缓', '放一放', '等一等'];
var DEFER = ['推给', '让他们自己', '先应下来', '以后再', '拖', '搁', '转给', '压一压'];
var GRAFT = ['熟人', '签个字', '通融', '照顾', '意思', '顺水', '人情', '打个招呼', '方便', '关照'];

function hit(txt, arr) {
  for (var i = 0; i < arr.length; i++) if (txt.indexOf(arr[i]) >= 0) return arr[i];
  return null;
}

var stat = { strict: 0, smooth: 0, defer: 0, graft: 0, none: 0 };
var samples = { none: [], strict: [], smooth: [] };
var byTier = {};

all.forEach(function (t) {
  (t.opts || []).forEach(function (o) {
    var txt = o.text || '';
    var s = hit(txt, STRICT), m = hit(txt, SMOOTH), d = hit(txt, DEFER), g = hit(txt, GRAFT);
    var tag = g ? 'graft' : d ? 'defer' : s ? 'strict' : m ? 'smooth' : null;
    if (!tag) { stat.none++; if (samples.none.length < 15) samples.none.push(o.tier + '｜' + txt); }
    else { stat[tag]++; if (tag === 'strict' && samples.strict.length < 8) samples.strict.push(o.tier + '｜' + txt); if (tag === 'smooth' && samples.smooth.length < 8) samples.smooth.push(o.tier + '｜' + txt); }
    byTier[o.tier] = byTier[o.tier] || { strict: 0, smooth: 0, defer: 0, graft: 0, none: 0 };
    byTier[o.tier][tag || 'none']++;
  });
});
var tot = Object.keys(stat).reduce(function (a, k) { return a + stat[k]; }, 0);
console.log('选项总数', tot);
console.log('自动分类命中：', JSON.stringify(stat, null, 0));
console.log('未命中率：', (stat.none / tot * 100).toFixed(1) + '%');
console.log('\n按档位分布：');
['great', 'good', 'pass', 'poor'].forEach(function (k) { console.log('  ', k, JSON.stringify(byTier[k])); });
console.log('\n未命中样例：'); samples.none.forEach(function (x) { console.log('  ', x); });
console.log('\n判为「严格」的样例：'); samples.strict.forEach(function (x) { console.log('  ', x); });
console.log('\n判为「圆融」的样例：'); samples.smooth.forEach(function (x) { console.log('  ', x); });
