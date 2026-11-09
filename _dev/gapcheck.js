/* 逐条线 × 来源 × 属性标签覆盖普查（开发用） */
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
console.log('线数:', Object.keys(byLine).length, ' 模板总数:', ts.length);
console.log('\n== people / cross 缺口线（按缺多少排序）==');
const rows = Object.keys(byLine).map(L => {
  const x = byLine[L];
  return { L, n: x.n, people: x.src.people || 0, cross: x.src.cross || 0, own: x.src.own || 0, bureau: x.src.bureau || 0 };
}).sort((a, b) => (a.people + a.cross) - (b.people + b.cross));
for (const r of rows.filter(r => r.people + r.cross <= 6)) {
  console.log(`${r.L.padEnd(14)} 总${String(r.n).padStart(3)}  people=${String(r.people).padStart(3)}  cross=${String(r.cross).padStart(3)}  own=${String(r.own).padStart(3)}  bureau=${String(r.bureau).padStart(3)}`);
}
console.log('\n== 角色位覆盖（P/M 缺口 = 高职级语料薄）==');
const roles = { C: 0, D: 0, E: 0, M: 0, P: 0 };
for (const t of ts) for (const r of (t.roles || [])) roles[r] = (roles[r] || 0) + 1;
console.log(JSON.stringify(roles));
