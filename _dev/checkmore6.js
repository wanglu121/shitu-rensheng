/* more6/more2 批次校验（court/proc/superv/xsys/crisis） */
const ST = require('./_loadbrowser.js')().ST;
const fs = require('fs');
const T = ST.svc.template;
let bad = 0, total = 0;
const srcCount = { own: 0, people: 0, cross: 0, bureau: 0, incident: 0 };
const ids = [];
for (const f of ['court-more6', 'proc-more6', 'superv-more6', 'xsys-more2', 'crisis-more2']) {
  const txt = fs.readFileSync('L5-content/lines/' + f + '.js', 'utf8');
  for (const m of txt.matchAll(/id:\s*'([^']+)'/g)) ids.push(m[1]);
}
for (const id of ids) {
  total++;
  const t = ST.content.templates.filter(x => x.id === id)[0];
  if (!t) { console.log('MISSING', id); bad++; continue; }
  srcCount[t.source]++;
  const errs = T.check(t);
  if (errs.length) { console.log('ERR', id, errs.join(' | ')); bad++; }
  const ph = [...new Set([...(String(t.title) + ' ' + String(t.body) + ' ' + t.opts.map(o => o.text).join(' ')).matchAll(/\{(\w+)\}/g)].map(m => m[1]))];
  const miss = ph.filter(p => !t.slots[p]);
  if (miss.length) { console.log('SLOT-MISS', id, miss.join(',')); bad++; }
}
console.log('新增', total, '条，构成 own/people/cross/bureau/incident =', JSON.stringify(srcCount));
for (const L of ['court', 'proc', 'superv', 'xsys', 'crisis']) {
  console.log(L, ST.content.templates.filter(t => t.line === L).length + ' 条');
}
console.log(bad === 0 ? '全部通过 check + 槽位对齐（含 opts）' : 'FAILURES: ' + bad);
