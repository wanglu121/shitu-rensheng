/* 探针：查表重建是否会过度生产场景（键被同首句的其他包共享）。
 * 用法：node _dev/_probe_over.cjs */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
global.ST = { content: {} };
eval(fs.readFileSync(path.join(ROOT, 'L5-content', 'corpus-style.js'), 'utf8'));
const T = ST.content.styleTables;

let overPacks = 0, overScenes = 0, exact = 0, samples = [];
let nlInFs1 = 0;
for (const f of fs.readdirSync(path.join(ROOT, 'L5-content/harvest')).filter(f => f.endsWith('.js') && !f.includes('profile'))) {
  global.ST = { content: {} };
  eval(fs.readFileSync(path.join(ROOT, '.tmp/mig/old-' + f), 'utf8'));
  const h = ST.content.harvest;
  for (const k of Object.keys(h)) {
    if (!Array.isArray(h[k])) continue;
    for (const p of h[k]) {
      const issue = (p.facts && p.facts.issue) || String(p.body || '');
      const fs1 = String(issue).split(/[。！？]/)[0];
      if (fs1.indexOf('\n') >= 0) nlInFs1++;
      if (!p.bandScenes) continue;
      const old = Object.keys(p.bandScenes);
      const hits = (p.bandGate || []).filter(b => {
        if (T.rawTable[p.id + '|' + b] != null) return true;
        return T.firstTable[fs1 + '|' + b] != null;
      });
      const extra = hits.filter(b => old.indexOf(b) < 0);
      const missing = old.filter(b => hits.indexOf(b) < 0);
      if (extra.length || missing.length) {
        overPacks++;
        overScenes += extra.length;
        if (samples.length < 6) samples.push({ id: p.id, old, extra, missing });
      } else exact++;
    }
  }
}
console.log(JSON.stringify({ exact, overPacks, overScenes, nlInFs1, samples }, null, 1));
