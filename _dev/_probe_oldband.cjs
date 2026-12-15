/* 核验：旧包里带 bandScenes 的，新表是否 100% 覆盖（首句查表键一致性）。
 * 用法：node _dev/_probe_oldband.cjs */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const HARVEST = path.join(ROOT, 'L5-content', 'harvest');
const OLD = path.join(ROOT, '.tmp', 'mig');

global.ST = { content: {} };
eval(fs.readFileSync(path.join(ROOT, 'L5-content', 'corpus-style.js'), 'utf8'));
const T = ST.content.styleTables;

let oldBandPacks = 0, covered = 0, gaps = [];
const samples = [];
for (const f of fs.readdirSync(HARVEST).filter(f => f.endsWith('.js') && !f.includes('profile'))) {
  global.ST = { content: {} };
  eval(fs.readFileSync(path.join(OLD, 'old-' + f), 'utf8'));
  const h = ST.content.harvest;
  for (const k of Object.keys(h)) {
    if (!Array.isArray(h[k])) continue;
    for (const p of h[k]) {
      if (!p.bandScenes) continue;
      oldBandPacks++;
      const fs1 = String(p.body || '').split(/[。！？]/)[0];
      const bands = Object.keys(p.bandScenes);
      const miss = bands.filter(b => T.firstTable[fs1 + '|' + b] == null);
      /* 另核：各档位场景首句是否与表值一致 */
      let valMismatch = 0;
      for (const b of bands) {
        const tv = T.firstTable[fs1 + '|' + b];
        const sv = String(p.bandScenes[b].body || '').split('\n')[0].split(/[。！？]/)[0];
        if (tv != null && tv !== sv) valMismatch++;
      }
      if (miss.length || valMismatch) {
        gaps.push(p.id);
        if (samples.length < 6) samples.push({ id: p.id, miss, valMismatch, fs1: fs1.slice(0, 50) });
      } else covered++;
    }
  }
}
console.log(JSON.stringify({ oldBandPacks, covered, gapCount: gaps.length, samples }, null, 1));
