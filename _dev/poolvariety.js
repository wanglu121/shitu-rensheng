'use strict';
/* 事件池「三原则」量测（用户 m18422）
 * ① 每月 6 件必须保障：非突发清单 < 6 的月份数（目标 0）
 * ② 模板 ≠ 具体事件：同一模板在滚动 3 月窗口内出现次数（关联/衍生/突发除外）
 * ③ 具体事件不重复：同一实例指纹 fp 在滚动 3 月窗口内出现次数（目标 ≤1）
 * 用法: node _dev/poolvariety.js [局数] [TARGET]
 */
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
['L0-config/index','L0-config/ranks','L0-config/panel','L0-config/settle','L0-config/score',
 'L0-config/scale','L0-config/slot','L0-config/matrix','L0-config/chain','L0-config/posts',
 'L0-config/move','L0-config/powers','L0-config/perf','L0-config/salary','L0-config/doc',
 'L0-config/econ','L0-config/ending','L2-services/rng','L5-content/names','L5-content/orgs',
 'L5-content/matters','L2-services/template','L5-content/lines/index','L5-content/lines/gov',
 'L5-content/lines/gov-inner','L5-content/lines/dev','L5-content/lines/fin','L5-content/lines/pub',
 'L5-content/lines/gov-more','L5-content/lines/dev-more','L5-content/lines/fin-more','L5-content/lines/pub-more',
 'L1-model/state','L2-services/worldtree','L2-services/postpath','L2-services/entry',
 'L2-services/apply','L2-services/instantiate','L2-services/pool','L2-services/generate',
 'L2-services/project','L2-services/perf','L2-services/promote','L2-services/punish',
 'L2-services/salary','L2-services/offers','L2-services/family','L3-runtime/engine'
].forEach(function (f) { require(path.join(ROOT, f + '.js')); });
var ST = global.ST, G = ST.svc.gen, E = ST.rt.engine;
var TIER = { poor: 0, pass: 1, good: 2, great: 3 };

/* 与 refill 完全一致的指纹口径：模板 id + 六个区分性槽位值（人名不计入） */
function fpOf(tpl, s, uid) {
  var vals = ST.svc.inst.slotVals(tpl, s, uid);
  return [tpl.id, vals.place || '', vals.external || '', vals.subject || '',
          vals.money || '', vals.deadline || '', vals.days || ''].join('|');
}
function tplById(id) { var all = (ST.content && ST.content.templates) || []; for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i]; return null; }

function playBest(s) {
  var ins = G.instances(s);
  ins.forEach(function (ev) {
    if (ev.done) return;
    if (G.slotsLeft(s) <= 0 && !ev.required) return;
    var o = ev.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; })[0];
    var rec = G.markDone(s, ev.uid, ev.opts.indexOf(o));
    if (rec && rec.d) ST.svc.apply.delta(s, rec.d, { tier: rec.tier });
  });
}

function oneGame(seed) {
  var s = E.newRun(seed);
  var months = 0, monthsLT6 = 0, monthsLT5 = 0;
  var tplWin = {}, fpWin = {};
  var tplHistory = [], fpHistory = [];
  var tplUsed = {}, fpUsed = {};
  var fpRepeats = [];
  while (!s.over) {
    months++;
    var items = (s.monthEvents && s.monthEvents.items) || [];
    var normal = items.filter(function (it) { return it && !it.incident && !it.derived && !it.link; });
    if (normal.length < 6) monthsLT6++;
    if (normal.length < 5) monthsLT5++;
    var tpls = [], fps = [];
    normal.forEach(function (it) {
      var tpl = it.chain ? null : tplById(it.tplId);
      if (!tpl) return;
      tpls.push(it.tplId);
      fps.push(fpOf(tpl, s, it.uid));
    });
    /* 滚动 3 月窗口 */
    tplHistory.push(tpls); fpHistory.push(fps);
    if (tplHistory.length > 3) tplHistory.shift();
    if (fpHistory.length > 3) fpHistory.shift();
    if (tplHistory.length === 3) {
      var tw = {}; tplHistory.forEach(function (a) { a.forEach(function (t) { tw[t] = (tw[t] || 0) + 1; }); });
      Object.keys(tw).forEach(function (t) { tplWin[t] = Math.max(tplWin[t] || 0, tw[t]); });
    }
    if (fpHistory.length === 3) {
      var fw = {}; fpHistory.forEach(function (a) { a.forEach(function (f) { fw[f] = (fw[f] || 0) + 1; }); });
      Object.keys(fw).forEach(function (f) {
        if (fw[f] > 1) {
          fpRepeats.push({ fp: f, cnt: fw[f], month: s.date.y + '-' + s.date.m });
        }
        fpWin[f] = Math.max(fpWin[f] || 0, fw[f]);
      });
    }
    tpls.forEach(function (t) { tplUsed[t] = (tplUsed[t] || 0) + 1; });
    fps.forEach(function (f) { fpUsed[f] = (fpUsed[f] || 0) + 1; });
    playBest(s);
    E.nextMonth(s);
  }
  var maxTpl = 0, maxFp = 0;
  Object.keys(tplWin).forEach(function (k) { if (tplWin[k] > maxTpl) maxTpl = tplWin[k]; });
  Object.keys(fpWin).forEach(function (k) { if (fpWin[k] > maxFp) maxFp = fpWin[k]; });
  return { months: months, monthsLT6: monthsLT6, monthsLT5: monthsLT5,
           maxTpl3: maxTpl, maxFp3: maxFp,
           tplKinds: Object.keys(tplUsed).length, fpKinds: Object.keys(fpUsed).length,
           fpRepeats: fpRepeats };
}
function avg(a) { return a.length ? (a.reduce(function (x, y) { return x + y; }, 0) / a.length) : 0; }

var GAMES = parseInt(process.argv[2] || '30', 10);
var saved = G.TARGET;
if (process.argv[3]) G.TARGET = parseInt(process.argv[3], 10);
var r0 = [];
var allRepeats = [];
for (var seed = 1; seed <= GAMES; seed++) { var r = oneGame(seed); r0.push(r); allRepeats = allRepeats.concat(r.fpRepeats || []); }
if (allRepeats.length) {
  console.log('  fp 重复样本（前 8 条）：');
  allRepeats.slice(0, 8).forEach(function (x) { console.log('    cnt=' + x.cnt + ' @ ' + x.month + ' fp=' + x.fp.slice(0, 60)); });
}
console.log('TARGET=' + G.TARGET + ' · ' + GAMES + ' 局');
console.log('  ① 每月 <6 件的月份 ' + r0.reduce(function (a, r) { return a + r.monthsLT6; }, 0) + '/' + r0.reduce(function (a, r) { return a + r.months; }, 0)
  + '   <5 件 ' + r0.reduce(function (a, r) { return a + r.monthsLT5; }, 0));
console.log('  ② 模板 3 月窗口最大出现 ' + Math.max.apply(null, r0.map(function (r) { return r.maxTpl3; }))
  + '（中位 ' + avg(r0.map(function (r) { return r.maxTpl3; }).sort(function (a, b) { return a - b; }).slice(Math.floor(GAMES / 2), Math.floor(GAMES / 2) + 1)) + '）');
console.log('  ③ 具体事件 fp 3 月窗口最大出现 ' + Math.max.apply(null, r0.map(function (r) { return r.maxFp3; }))
  + '（中位 ' + avg(r0.map(function (r) { return r.maxFp3; }).sort(function (a, b) { return a - b; }).slice(Math.floor(GAMES / 2), Math.floor(GAMES / 2) + 1)) + '）');
console.log('  每局模板种类均值 ' + avg(r0.map(function (r) { return r.tplKinds; })).toFixed(0)
  + ' · 具体事件种类均值 ' + avg(r0.map(function (r) { return r.fpKinds; })).toFixed(0));
