/* 探针：占位符分布、问句分布、句数与字数预估。
 * 用法：node _dev/_probe_ph.cjs */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const HARVEST = path.join(ROOT, 'L5-content', 'harvest');
const OLD = path.join(ROOT, '.tmp', 'mig');
const PH = /\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g;

let noPhOld = 0, noPhSamples = [];
let qTail = 0, qMid = 0;
let sentDist = {}, lenDist = { le150: 0, over150: 0 };
let maxLen = 0, maxSample = '';
let total = 0;

for (const f of fs.readdirSync(HARVEST).filter(f => f.endsWith('.js') && !f.includes('profile'))) {
  global.ST = { content: {} };
  eval(fs.readFileSync(path.join(OLD, 'old-' + f), 'utf8'));
  const h = ST.content.harvest;
  global.ST = { content: {} };
  eval(fs.readFileSync(path.join(HARVEST, f), 'utf8'));
  const h2 = ST.content.harvest;
  for (const k of Object.keys(h)) {
    if (!Array.isArray(h[k])) continue;
    h[k].forEach((p, i) => {
      total++;
      const oldTxt = String(p.title || '') + String(p.body || '') + JSON.stringify(p.opts || '') +
        JSON.stringify(p.bandScenes || '');
      if (!PH.test(oldTxt)) { PH.lastIndex = 0; noPhOld++; if (noPhSamples.length < 10) noPhSamples.push(p.id); }
      PH.lastIndex = 0;
      const issue = h2[k][i].facts.issue || '';
      const sents = issue.split(/[。！？]/).filter(s => s.trim());
      const qIdx = sents.map((s, j) => /[？?]/.test(s) ? j : -1).filter(j => j >= 0);
      if (qIdx.length) {
        if (qIdx.every(j => j === sents.length - 1)) qTail++; else qMid++;
      }
      /* 渲染预估：框句(约12字) + issue去尾问 + origin + stake */
      const kept = qIdx.length && qIdx.every(j => j === sents.length - 1) ? sents.slice(0, -1) : sents;
      const issue2 = kept.join('。') + (kept.length ? '。' : '');
      const est = 12 + issue2.length + (h2[k][i].facts.origin || '').length + (h2[k][i].facts.stake || '').length;
      const sc = 1 + kept.length + 2;
      sentDist[sc] = (sentDist[sc] || 0) + 1;
      if (est <= 150) lenDist.le150++; else lenDist.over150++;
      if (est > maxLen) { maxLen = est; maxSample = h2[k][i].id; }
    });
  }
}
console.log(JSON.stringify({ total, noPhOld, noPhSamples, qTail, qMid, sentDist, lenDist, maxLen, maxSample }, null, 1));
