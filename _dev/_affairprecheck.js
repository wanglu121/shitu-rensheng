/* 写回前最终校验：源码 id 集合 ≡ 运行时模板 ≡ 映射键 */
const fs = require('fs');
const ST = require('./_loadbrowser.js')().ST;
const MAP = require('./_affair-map.json');
const html = fs.readFileSync('index.html', 'utf8');
const srcs = [...html.matchAll(/<script src="(L5-content\/lines\/[^"]+)"/g)].map(m => m[1]);
const srcIds = [];
srcs.forEach(f => fs.readFileSync(f, 'utf8').split('\n').forEach(l => {
  const m = l.match(/^\s*id:\s*'([^']+)'/);
  if (m) srcIds.push(m[1]);
}));
const T = ST.content.templates;
const ids = T.map(t => t.id);
const varKeys = [];
T.forEach(t => { if (t.variants) Object.keys(t.variants).forEach(k => varKeys.push(t.id + '@' + k)); });
const need = ids.concat(varKeys);
const missing = need.filter(k => !MAP[k]);
const extra = Object.keys(MAP).filter(k => need.indexOf(k) < 0);
const dupSrc = srcIds.filter((x, i) => srcIds.indexOf(x) !== i);
console.log('模板数', T.length, '| 源码 id 行', srcIds.length, '| 源码重复', dupSrc.length);
console.log('映射键', Object.keys(MAP).length, '| 需要', need.length,
  '(单格位', ids.length, '+ 变体', varKeys.length, ')');
console.log('缺映射', missing.length, missing.slice(0, 12).join(' '));
console.log('多余映射', extra.length, extra.slice(0, 12).join(' '));
/* 按 line 求和，核对是否等于模板数 */
const byLine = {}; T.forEach(t => { const k = String(t.line); byLine[k] = (byLine[k] || 0) + 1; });
console.log('按 line 求和', Object.values(byLine).reduce((a, b) => a + b, 0), '| line 种类', Object.keys(byLine).length);
console.log('无 line 字段', T.filter(t => !t.line).length);
