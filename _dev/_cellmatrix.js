/* 每线×每格位的可用模板数（含 variants 变体算作该格位可用）
 * 用法：node _dev/_cellmatrix.js [minCount]
 */
const ST = require('./_loadbrowser.js')().ST;
const min = Number(process.argv[2] || 0);
const ROLES = ['C', 'D', 'E', 'M', 'P'];
const byLine = {};
ST.content.templates.forEach(t => {
  if (t.line === 'link') return;
  const l = t.line || 'gov';
  byLine[l] = byLine[l] || { total: 0, C: 0, D: 0, E: 0, M: 0, P: 0 };
  byLine[l].total++;
  if (t.variants) { Object.keys(t.variants).forEach(r => { if (byLine[l][r] != null) byLine[l][r]++; }); }
  else (t.roles || []).forEach(r => { if (byLine[l][r] != null) byLine[l][r]++; });
});
const pad = (s, n) => String(s).padEnd(n);
console.log(pad('line', 12) + pad('tot', 5) + ROLES.map(r => pad(r, 6)).join(''));
const rows = Object.entries(byLine).sort((a, b) => a[0].localeCompare(b[0]));
const gaps = { C: 0, D: 0, E: 0, M: 0, P: 0 };
rows.forEach(([l, v]) => {
  if (min && Math.min(...ROLES.map(r => v[r])) >= min) return;
  console.log(pad(l, 12) + pad(v.total, 5) + ROLES.map(r => pad(v[r], 6)).join(''));
  ROLES.forEach(r => { if (v[r] < 6) gaps[r]++; });
});
console.log('\n低于 6 张的线数：', ROLES.map(r => r + '=' + gaps[r]).join(' '), '| 总行数', rows.length);
