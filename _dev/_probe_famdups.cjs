/* 统计：月内同族卡（最后防线放行）的触发频率与观感。 */
'use strict';
var LOADED = require('./_loadbrowser.js')();
var ST = LOADED.ST;
var E = ST.rt.engine, G = ST.svc.gen, EN = ST.svc.entry, I = ST.svc.inst;

var NSEEDS = parseInt(process.argv[2], 10) || 60;
var NMONTHS = parseInt(process.argv[3], 10) || 24;

var ALL = (ST.content && (ST.content.all ? ST.content.all() : ST.content.templates)) || [];
var BYID = {}; ALL.forEach(function (t) { BYID[t.id] = t; });
function famOf(t) {
  if (!t) return null;
  if (t.factFill && ST.content.scenarioFill) return 'fam|' + ST.content.scenarioFill.core(t);
  return (ST.svc.pool && ST.svc.pool.sceneKey && ST.svc.pool.sceneKey(t)) || t.id;
}

var monthsTotal = 0, famDupMonths = 0, tplDupMonths = 0, samples = [];
for (var sd = 1; sd <= NSEEDS; sd++) {
  var s = E.newRun(sd * 7919 + 13);
  EN.accept(s);
  for (var mi = 0; mi < NMONTHS; mi++) {
    monthsTotal++;
    var items = ((s.monthEvents || {}).items || []).filter(function (x) { return x && !x.incident; });
    var byFam = {};
    items.forEach(function (x) {
      if (x.tplId === 'chain' || !BYID[x.tplId]) return;
      var f = famOf(BYID[x.tplId]);
      (byFam[f] = byFam[f] || []).push(x);
    });
    var dups = Object.keys(byFam).filter(function (f) { return byFam[f].length > 1; });
    var byTpl = {};
    items.forEach(function (x) { if (x.tplId !== 'chain' && BYID[x.tplId]) (byTpl[x.tplId] = byTpl[x.tplId] || []).push(x); });
    var tplDups = Object.keys(byTpl).filter(function (f) { return byTpl[f].length > 1; });
    if (tplDups.length) tplDupMonths++;
    if (dups.length) {
      famDupMonths++;
      if (samples.length < 10) {
        dups.forEach(function (f) {
          var pair = byFam[f];
          samples.push('  seed' + (sd * 7919 + 13) + ' 第' + (mi + 1) + '月 [' + I.lineOf(s) + '] ' +
            pair.map(function (x) {
              var t = BYID[x.tplId];
              var flags = [];
              if (x.link) flags.push('link');
              if (x.follow) flags.push('follow');
              if (x.derived) flags.push('derived');
              if (x.chain) flags.push('chain');
              return t.id + ' ' + t.title + (flags.length ? ' [' + flags.join(',') + ']' : '') +
                (x.caseFacts ? ' ⟨' + String(x.caseFacts.defect) + '…⟩' : '');
            }).join('\n    ↔ '));
        });
      }
    }
    (items || []).filter(function (x) { return x && !x.incident && x.tplId !== 'chain'; })
      .slice(0, 4).forEach(function (x) { try { G.markDone(s, x.uid, 0); } catch (e) {} });
    if (s.over) break;
    E.nextMonth(s);
  }
}
console.log('样本: ' + NSEEDS + ' 局 × ≤' + NMONTHS + ' 月 = ' + monthsTotal + ' 月');
console.log('月内同族并排的月份: ' + famDupMonths + ' / ' + monthsTotal + ' = ' +
  (100 * famDupMonths / monthsTotal).toFixed(1) + '%');
console.log('月内同模板并排的月份: ' + tplDupMonths + ' / ' + monthsTotal + ' = ' +
  (100 * tplDupMonths / monthsTotal).toFixed(1) + '%');
console.log('--- 观感样例（同族两卡的标题与事实句）---');
samples.forEach(function (x) { console.log(x); });
