/* 批量补漏声明的 slots */
const fs = require('fs');
const FIX = [
  ['natres-more4.js', 'natres.C5.e', 'dept'],
  ['natres-more4.js', 'natres.D1.b', 'dept'],
  ['housing-more4.js', 'housing.C5.e', 'dept'],
  ['housing-more4.js', 'housing.D6.b', 'place'],
  ['housing-more4.js', 'housing.M3.b', 'place'],
  ['housing-more4.js', 'housing.P3.a', 'place'],
  ['housing-more4.js', 'housing.E2.a', 'dept'],
  ['mee-more4.js', 'mee.C1.e', 'dept'],
  ['mee-more4.js', 'mee.M3.b', 'dept'],
  ['power-more4.js', 'power.C1.e', 'dept'],
];
const byFile = {};
for (const [f, id, slot] of FIX) {
  byFile[f] = byFile[f] || [];
  byFile[f].push([id, slot]);
}
for (const f of Object.keys(byFile)) {
  const p = 'L5-content/lines/' + f;
  let txt = fs.readFileSync(p, 'utf8');
  for (const [id, slot] of byFile[f]) {
    const at = txt.indexOf("id: '" + id + "'");
    if (at < 0) { console.log('MISS', id); continue; }
    const sp = txt.indexOf('slots: {', at);
    if (sp < 0) { console.log('NO-SLOTS', id); continue; }
    if (txt.slice(sp, sp + 30).includes(slot + ':')) continue;   // 已有
    txt = txt.slice(0, sp + 8) + ' ' + slot + ": { kind: '" + slot + "' }," + txt.slice(sp + 8);
  }
  fs.writeFileSync(p, txt);
  console.log('fixed', f);
}
