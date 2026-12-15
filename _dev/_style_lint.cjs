/* 篇幅红线 lint：全量包的正文与档位场景 ≤150 字、≤5 句。
 * 用法：node _dev/_style_lint.cjs（exit 2 = 有违规） */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
global.ST = { content: {} };
eval(fs.readFileSync(path.join(ROOT, 'L5-content', 'corpus-style.js'), 'utf8'));
const R = ST.styleRender;

function toSentences(s) {
  const out = []; let cur = '';
  for (const ch of String(s || '')) {
    cur += ch;
    if (ch === '。' || ch === '！' || ch === '？') { if (cur.trim()) out.push(cur); cur = ''; }
    else if (ch === '\n') { if (cur.trim()) out.push(cur); cur = ''; }
  }
  if (cur.trim()) out.push(cur);
  return out;
}
const est = s => String(s || '').replace(/\{person\}/g, '某人').length;

let total = 0, sceneTotal = 0, bad = [];
const lenStats = { max: 0, maxId: '', sum: 0 };
const trimStats = { originDropped: 0, stakeDropped: 0, issueCut: 0 };

for (const f of fs.readdirSync(path.join(ROOT, 'L5-content/harvest')).filter(f => f.endsWith('.js') && !f.includes('profile'))) {
  global.ST = { content: {} };
  eval(fs.readFileSync(path.join(ROOT, 'L5-content/harvest', f), 'utf8'));
  for (const k of Object.keys(ST.content.harvest)) {
    if (!Array.isArray(ST.content.harvest[k])) continue;
    for (const p of ST.content.harvest[k]) {
      total++;
      const body = R.body(p);
      const L = est(body), S = toSentences(body).length;
      lenStats.sum += L;
      if (L > lenStats.max) { lenStats.max = L; lenStats.maxId = p.id; }
      /* 裁剪统计：与未裁剪组合对比 */
      const full = R.frameOf(p) + (p.facts.issue || '').replace(/[^\n]*[？?]\s*$/, m => m) /* 占位 */;
      void full;
      if (L <= 150 && S <= 5) { /* ok */ }
      else bad.push(p.id + ' body ' + L + '字/' + S + '句');
      const scenes = R.bandScenes(p) || {};
      for (const b of Object.keys(scenes)) {
        sceneTotal++;
        const sb = scenes[b].body, SL = est(sb), SS = toSentences(sb).length;
        if (SL > 150 || SS > 5) bad.push(p.id + ' scene(' + b + ') ' + SL + '字/' + SS + '句');
        if (/\{(?!!)[a-zA-Z_]/.test(sb) && !/\{person\}/.test(sb)) { /* 槽位占位符合法，交由玩家视角探针核验 */ }
      }
    }
  }
}

console.log(JSON.stringify({
  total, sceneTotal,
  avgLen: Math.round(lenStats.sum / total),
  maxLen: lenStats.max, maxId: lenStats.maxId,
  violations: bad.length
}, null, 1));
if (bad.length) { console.log(bad.slice(0, 30).join('\n')); process.exit(2); }
