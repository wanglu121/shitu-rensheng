/* 接线前探针：firstTable 覆盖率、骨架字段口径、占位符一致性。
 * 用法：node _dev/_probe_wire.cjs */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const HARVEST = path.join(ROOT, 'L5-content', 'harvest');

global.ST = { content: {} };
eval(fs.readFileSync(path.join(ROOT, 'L5-content', 'corpus-style.js'), 'utf8'));
const T = ST.content.styleTables;

function firstSent(s) {
  const m = String(s || '').split(/[。！？]/)[0];
  return m;
}

const stats = {
  total: 0, oldBand: 0, hitPacks: 0, missPacks: 0,
  special: 0, specialMiss: 0,
  qinIssue: 0, phInBasisRule: 0, overLen: 0,
  bands: {}, missSamples: [], specialMissSamples: []
};

for (const f of fs.readdirSync(HARVEST).filter(f => f.endsWith('.js') && !f.includes('profile'))) {
  global.ST = { content: {} };
  eval(fs.readFileSync(path.join(HARVEST, f), 'utf8'));
  const h = ST.content.harvest;
  for (const k of Object.keys(h)) {
    if (!Array.isArray(h[k])) continue;
    for (const p of h[k]) {
      stats.total++;
      const issue = p.facts.issue || '';
      if (/[？?]/.test(issue)) stats.qinIssue++;
      if (p.facts.basis && /\{[a-zA-Z]+\}/.test(p.facts.basis) ||
          p.facts.rule && /\{[a-zA-Z]+\}/.test(p.facts.rule)) stats.phInBasisRule++;
      const est = issue.length + (p.facts.origin || '').length + (p.facts.stake || '').length;
      if (est > 150) stats.overLen++;
      const fs1 = firstSent(issue);
      const bands = p.bandGate || [];
      let hit = false, any = false;
      for (const b of bands) {
        const key = fs1 + '|' + b;
        if (T.firstTable[key] != null) { hit = true; any = true; stats.bands[b] = (stats.bands[b] || 0) + 1; }
      }
      if (p.vbuild === 'special') {
        stats.special++;
        if (!any) { stats.specialMiss++; if (stats.specialMissSamples.length < 8) stats.specialMissSamples.push(p.id); }
      }
      if (bands.length && any) stats.hitPacks++;
      else if (bands.length) { stats.missPacks++; if (stats.missSamples.length < 8) stats.missSamples.push(p.id + ' fs1=' + fs1.slice(0, 40)); }
    }
  }
}

console.log(JSON.stringify(stats, null, 1));
