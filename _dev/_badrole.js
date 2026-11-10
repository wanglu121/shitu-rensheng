/* 角色位错配体检：列出硬错配，分级
 * P0-1  C 与 M/P 同挂（经办与正职同卡）
 * P0-2  S>=1.5 挂 C（大事件发科员）
 * P0-3  M 与 P 同挂（政府正职 vs 委员会正职，职能不同）
 * P1-1  C 与 D/E 同挂且无 variants（同一段经办文字发给副职）
 * 用法：node _dev/_badrole.js [p0|p1|all]
 */
const ST = require('./_loadbrowser.js')().ST;
const T = ST.content.templates.filter(t => t.line !== 'link');
const mode = process.argv[2] || 'all';
const out = { 'P0-1': [], 'P0-2': [], 'P0-3': [], 'P1-1': [] };
T.forEach(t => {
  if (t.variants) return;
  const r = t.roles || [];
  const has = x => r.indexOf(x) >= 0;
  const sz = t.size || 1;
  const rec = t.id + ' [' + r.join('') + '] p' + t.phase + ' S' + sz + ' ' + (t.line || '?') + ' :: ' + t.title;
  if ((has('C') && has('M')) || (has('C') && has('P'))) out['P0-1'].push(rec);
  if (sz >= 1.5 && has('C')) out['P0-2'].push(rec);
  if (has('M') && has('P')) out['P0-3'].push(rec);
  if (has('C') && (has('D') || has('E')) && !has('M') && !has('P')) out['P1-1'].push(rec);
});
Object.keys(out).forEach(k => {
  if (mode !== 'all' && mode.toLowerCase() !== k.split('-')[0].toLowerCase()) return;
  console.log('\n### ' + k + ' (' + out[k].length + ')');
  out[k].forEach(x => console.log('  ' + x));
});
