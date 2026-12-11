/* 主题分布统计：60 局 × 24 月，验证主题化配额真实生效 */
'use strict';
const LOADED = require('./_loadbrowser.js')();
const ST = LOADED.ST;
const E = ST.rt.engine, G = ST.svc.gen, EN = ST.svc.entry, P = ST.svc.pool, SUP = ST.svc.supply;

const NSEEDS = 60, NMONTHS = 24;
const themeCount = {}, srcByTheme = {}, monthSrc = {};
let months = 0;
for (let sd = 1; sd <= NSEEDS; sd++) {
  const s = E.newRun(sd * 7919 + 13);
  EN.accept(s);
  for (let mi = 0; mi < NMONTHS; mi++) {
    months++;
    const th = s.monthEvents && s.monthEvents.themeId ? s.monthEvents.themeId : 'normal?';
    themeCount[th] = (themeCount[th] || 0) + 1;
    const items = ((s.monthEvents || {}).items || []).filter(x => x && !x.incident);
    const bySrc = {};
    items.forEach(x => {
      const t = (ST.content.templates || []).find(t => t.id === x.tplId);
      if (!t) return;
      const k = P.sourceOf(s, t);
      bySrc[k] = (bySrc[k] || 0) + 1;
    });
    for (const k of Object.keys(bySrc)) {
      const key = th + '/' + k;
      monthSrc[key] = (monthSrc[key] || 0) + bySrc[k];
      srcByTheme[th] = (srcByTheme[th] || 0) + bySrc[k];
    }
    if (mi < NMONTHS - 1) E.nextMonth(s);
  }
}
console.log('总月数:', months);
console.log('主题分布:', JSON.stringify(themeCount));
for (const th of Object.keys(srcByTheme).sort()) {
  const parts = ['own', 'cross', 'bureau', 'people'].map(k =>
    k + '=' + ((monthSrc[th + '/' + k] || 0) / (srcByTheme[th] / 8)).toFixed(2));
  console.log(th.padEnd(12), parts.join(' '), ' 月均卡数样本=' + (srcByTheme[th] / 8).toFixed(0));
}
