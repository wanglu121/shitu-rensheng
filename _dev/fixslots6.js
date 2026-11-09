/* more6/more2 批次修复：slots 补声明 + 角色位修正 */
const fs = require('fs');
const SLOT_FIX = [
  ['court-more6.js', 'court.D6.a', 'days'],
  ['proc-more6.js', 'proc.P3.a', 'days'],
  ['proc-more6.js', 'proc.M5.a', 'dept'],
  ['superv-more6.js', 'superv.D6.a', 'days'],
  ['superv-more6.js', 'superv.D5.b', 'place'],
  ['superv-more6.js', 'superv.M3.b', 'days'],
  ['crisis-more2.js', 'crisis.C5.a', 'days'],
  ['crisis-more2.js', 'crisis.D4.b', 'days'],
  ['crisis-more2.js', 'crisis.D5.b', 'days'],
];
const byFile = {};
for (const [f, id, slot] of SLOT_FIX) (byFile[f] = byFile[f] || []).push([id, slot]);
for (const f of Object.keys(byFile)) {
  const p = 'L5-content/lines/' + f;
  let txt = fs.readFileSync(p, 'utf8');
  for (const [id, slot] of byFile[f]) {
    const at = txt.indexOf("id: '" + id + "'");
    const sp = txt.indexOf('slots: {', at);
    if (sp < 0) { console.log('NO-SLOTS', id); continue; }
    if (txt.slice(sp, sp + 40).includes(slot + ':')) continue;
    txt = txt.slice(0, sp + 8) + ' ' + slot + ": { kind: '" + slot + "' }," + txt.slice(sp + 8);
  }
  fs.writeFileSync(p, txt);
}
/* 角色位修正 */
let x = fs.readFileSync('L5-content/lines/xsys-more2.js', 'utf8');
x = x.replace("id: 'xsys.D2.a', phase: 2, roles: ['C', 'D']", "id: 'xsys.D2.a', phase: 2, roles: ['D']");
fs.writeFileSync('L5-content/lines/xsys-more2.js', x);
let c = fs.readFileSync('L5-content/lines/crisis-more2.js', 'utf8');
for (const id of ['crisis.C1.b', 'crisis.C5.a', 'crisis.C7.a']) {
  const at = c.indexOf("id: '" + id + "'");
  const rp = c.indexOf("roles: ['C']", at);
  c = c.slice(0, rp) + "roles: ['C', 'D']" + c.slice(rp + "roles: ['C']".length);
}
fs.writeFileSync('L5-content/lines/crisis-more2.js', c);
console.log('fixed: slots 9 条 + 角色位 4 条');
