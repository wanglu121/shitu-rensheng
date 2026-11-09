/* 批量补漏声明的 slots（more5 批） */
const fs = require('fs');
const FIX = [
  ['transport-more5.js', 'transport.C4.d', 'days'],
  ['transport-more5.js', 'transport.C7.b', 'place'],
  ['transport-more5.js', 'transport.D6.a', 'place'],
  ['united-more5.js', 'united.M3.b', 'place'],
  ['culture-more5.js', 'culture.D1.a', 'days'],
  ['culture-more5.js', 'culture.D6.a', 'place'],
  ['culture-more5.js', 'culture.M3.b', 'place'],
  ['culture-more5.js', 'culture.E2.a', 'place'],
  ['npc-more5.js', 'npc.D4.a', 'place'],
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
    if (txt.slice(sp, sp + 40).includes(slot + ':')) continue;
    txt = txt.slice(0, sp + 8) + ' ' + slot + ": { kind: '" + slot + "' }," + txt.slice(sp + 8);
  }
  fs.writeFileSync(p, txt);
  console.log('fixed', f);
}
