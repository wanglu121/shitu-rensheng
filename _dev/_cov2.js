'use strict';
/* 条线覆盖对照：文档 3.5.7 每条线列出的「典型事件」数 vs 代码里模板数 / lv0 可推数
 * 用法：node _dev/_cov2.js
 */
var path = require('path'), ROOT = path.resolve(__dirname, '..'); global.window = global;
function load(r) { require(path.join(ROOT, r)); }
['index', 'calendar', 'ranks', 'deptprofiles', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain',
 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending', 'asset'].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'perf', 'punish', 'salary', 'promote', 'asset', 'template', 'instantiate', 'pool', 'generate',
 'project', 'apply', 'panel', 'rest', 'family', 'offers', 'entry', 'postpath'].forEach(function (n) { try { load('L2-services/' + n + '.js'); } catch (e) { } });
load('L5-content/lines/index.js');
var fs = require('fs'), dir = path.join(ROOT, 'L5-content/lines');
fs.readdirSync(dir).forEach(function (f) { if (/\.js$/.test(f) && f !== 'index.js') try { load('L5-content/lines/' + f); } catch (e) { } });

var ST = global.ST, all = ST.content.all();

/* 文档 3.5.7 第 1~34 条的典型事件条数（仕途人生游戏_dump.txt:387-420） */
var DOC = {
  1: { name: '政府综合', n: 3, line: ['gov', 'gov-inner', 'gov-more'] },
  2: { name: '发展改革', n: 3, line: ['dev', 'dev-more'] },
  3: { name: '财政', n: 4, line: ['fin', 'fin-more'] },
  4: { name: '公安', n: 5, line: ['pub', 'pub-more'] },
  5: { name: '民政', n: 6, line: ['mca'] },
  6: { name: '工业信息化', n: 4, line: ['miit'] },
  7: { name: '税务', n: 3, line: ['tax'] },
  8: { name: '烟草', n: 3, line: ['tobacco'] },
  9: { name: '生态环境', n: 4, line: ['mee'] },
  10: { name: '自然资源', n: 6, line: ['natres'] },
  11: { name: '住建', n: 5, line: ['housing'] },
  12: { name: '教育', n: 5, line: ['edu'] },
  13: { name: '卫健', n: 4, line: ['health'] },
  14: { name: '应急', n: 4, line: ['mem'] },
  15: { name: '市场监管', n: 5, line: ['samr'] },
  16: { name: '人社', n: 5, line: ['hrss'] },
  17: { name: '审计', n: 4, line: ['audit'] },
  18: { name: '交通', n: 5, line: ['transport'] },
  19: { name: '商务', n: 5, line: ['commerce'] },
  20: { name: '农业农村', n: 5, line: ['agri'] },
  21: { name: '金融监管', n: 5, line: ['fsr'] },
  22: { name: '医保', n: 5, line: ['medins'] },
  23: { name: '司法', n: 5, line: ['justice'] },
  24: { name: '文旅', n: 5, line: ['culture'] },
  25: { name: '组织部', n: 5, line: ['org'] },
  26: { name: '宣传部', n: 4, line: ['prop'] },
  27: { name: '政法部', n: 4, line: ['polaff'] },
  /* 办公厅/政研室属综合口，deptprofiles.js:328 把 office/policy 一律归到 gov 线，
     模板注册在 'gov' 才抽得到，故这里按 gov 统计（与条1 共用 114 张）。 */
  28: { name: '办公厅政研室', n: 4, line: ['gov'] },
  29: { name: '统战部', n: 5, line: ['united'] },
  30: { name: '电网', n: 5, line: ['power'] },
  31: { name: '网信', n: 5, line: ['cyber'] },
  33: { name: '人代会', n: 4, line: ['npc'] },
  34: { name: '法院', n: 4, line: ['court'] },
  35: { name: '检察院', n: 6, line: ['proc'] },
  36: { name: '监察院', n: 3, line: ['superv'] }
};

var gateC = [1, 4, 5, 7];
var byLine = {};
all.forEach(function (t) { (byLine[t.line || 'gov'] = byLine[t.line || 'gov'] || []).push(t); });

function stat(lines) {
  var total = 0, lv0 = 0, phases = {};
  lines.forEach(function (k) {
    (byLine[k] || []).forEach(function (t) {
      total++;
      if (gateC.indexOf(t.phase) >= 0) lv0++;
      phases[t.phase] = (phases[t.phase] || 0) + 1;
    });
  });
  return { total: total, lv0: lv0, phases: phases };
}
function pad(s, n) { s = '' + s; while (s.length < n) s += ' '; return s; }
function padl(s, n) { s = '' + s; while (s.length < n) s = ' ' + s; return s; }

var rows = [], used = {};
Object.keys(DOC).forEach(function (no) {
  var d = DOC[no], st = stat(d.line);
  d.line.forEach(function (k) { used[k] = 1; });
  rows.push({ no: no, name: d.name, doc: d.n, keys: d.line.join('+'), total: st.total, lv0: st.lv0, phases: st.phases, gap: d.n - st.lv0 });
});
rows.sort(function (a, b) { return b.gap - a.gap; });

console.log('条目  条线          code line(s)                       文档事务  模板总数  lv0可推  缺口');
rows.forEach(function (r) {
  console.log(padl(r.no, 4), pad(r.name, 12), pad(r.keys, 34), padl(r.doc, 6), padl(r.total, 8), padl(r.lv0, 8), padl(r.gap, 6));
});

console.log('\n--- 未在 DOC 表中的 line key（自查用） ---');
Object.keys(byLine).forEach(function (k) {
  if (!used[k]) console.log(pad(k, 12), 'total', padl(byLine[k].length, 5), 'lv0', byLine[k].filter(function (t) { return gateC.indexOf(t.phase) >= 0; }).length);
});

var shortRows = rows.filter(function (r) { return r.gap > 0; });
console.log('\n--- 缺口合计：' + shortRows.length + ' 条线需补，lv0 缺口 ' + shortRows.reduce(function (a, b) { return a + b.gap; }, 0) + ' 张 ---');
console.log('模板总计 ' + all.length + ' 张，条线 ' + Object.keys(byLine).length + ' 个');
