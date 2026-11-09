/* 全量条线普查：每线总数 × 来源构成 × 角色位（开发用） */
const ST = require('./_loadbrowser.js')().ST;
const ts = ST.content.templates;
const byLine = {};
for (const t of ts) {
  const L = t.line || '(none)';
  byLine[L] = byLine[L] || { n: 0, src: {}, roles: {} };
  byLine[L].n++;
  byLine[L].src[t.source] = (byLine[L].src[t.source] || 0) + 1;
  for (const r of (t.roles || [])) byLine[L].roles[r] = (byLine[L].roles[r] || 0) + 1;
}
const rows = Object.keys(byLine).map(L => {
  const x = byLine[L];
  return { L, n: x.n, src: x.src, roles: x.roles };
}).sort((a, b) => b.n - a.n);
console.log('线数 ' + rows.length + '  模板 ' + ts.length + '  平均 ' + (ts.length / rows.length).toFixed(1) + ' 条/线');
console.log('\n线            总数 | own bur ppl crs inc key | C    D    E    M    P  ');
for (const r of rows) {
  const s = r.src, g = k => String(s[k] || 0).padStart(3);
  const ro = r.roles, R = k => String(ro[k] || 0).padStart(4);
  console.log(
    r.L.padEnd(13) + String(r.n).padStart(4) + ' | ' +
    g('own') + ' ' + g('bureau') + ' ' + g('people') + ' ' + g('cross') + ' ' + g('incident') + ' ' + g('key') + ' | ' +
    R('C') + ' ' + R('D') + ' ' + R('E') + ' ' + R('M') + ' ' + R('P'));
}
