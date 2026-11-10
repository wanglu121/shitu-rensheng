/* 导出多角色位模板明细（同一段文字发给多个格位的存量卡）
 * 用法：node _dev/_multi_dump.js [line1,line2,...] */
const ST = require('./_loadbrowser.js')().ST;
const T = ST.content.templates.filter(t => !t.variants && (t.roles || []).length > 1);
const out = {};
T.forEach(t => {
  const k = t.line || '?';
  (out[k] = out[k] || []).push({
    id: t.id, roles: t.roles.join(''), ph: t.phase, size: t.size || 1,
    src: t.source, scope: t.scope || 'external', title: t.title
  });
});
const want = process.argv[2] ? process.argv[2].split(',') : Object.keys(out).sort((a, b) => out[b].length - out[a].length);
want.forEach(l => {
  if (!out[l]) return;
  console.log('### ' + l + ' (' + out[l].length + ')');
  out[l].forEach(x => console.log('  ' + x.id + ' [' + x.roles + '] p' + x.ph + ' S' + x.size + ' ' + x.src + '/' + x.scope + ' :: ' + x.title));
});
