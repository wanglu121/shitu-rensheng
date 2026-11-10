/* 多角色位模板按「职权跨度」分层——决定哪些必须拆变体、哪些可共用
 * 层级：经办层 C(0) / 副职层 D,E(1) / 正职层 M,P(2)
 * 用法：node _dev/_multitier.js
 */
const ST = require('./_loadbrowser.js')().ST;
const LV = { C: 0, D: 1, E: 1, M: 2, P: 2 };
const multi = ST.content.templates.filter(t => !t.variants && (t.roles || []).length > 1);
const tiers = { same: [], one: [], two: [] };
multi.forEach(t => {
  const l = t.roles.map(r => LV[r]);
  const span = Math.max(...l) - Math.min(...l);
  const rec = { id: t.id, line: t.line, roles: t.roles.join(''), span, size: t.size || 1, src: t.source, title: t.title };
  if (span === 0) tiers.same.push(rec);
  else if (span === 1) tiers.one.push(rec);
  else tiers.two.push(rec);
});
const show = (name, arr) => {
  console.log('\n== ' + name + ' (' + arr.length + ') ==');
  const byLine = {};
  arr.forEach(x => (byLine[x.line] = byLine[x.line] || []).push(x.id + '[' + x.roles + ']'));
  Object.entries(byLine).sort((a, b) => b[1].length - a[1].length)
    .forEach(([l, ids]) => console.log('  ' + l + ' ' + ids.length + ': ' + ids.join(' ')));
};
show('同层（可共用文字，D+E / M+P）', tiers.same);
show('跨一层（C↔副职）', tiers.one);
show('跨两层（经办↔正职 / 副职↔正职）', tiers.two);
console.log('\n合计', multi.length);
/* 同层里也不都安全：M+P 是政府正职 vs 委员会正职，职能不同，文字通常也不能共用 */
const mp = tiers.same.filter(x => /M/.test(x.roles) && /P/.test(x.roles));
console.log('其中 M+P 同挂（政府正职≠委员会正职）：', mp.length, mp.map(x => x.id).join(' '));
