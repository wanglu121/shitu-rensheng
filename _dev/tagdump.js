/* FIX 复核辅助：按档位打印全部标题，供人工判读错标 */
const ST = require('./_loadbrowser.js')().ST;
const ts = ST.content.templates;
const which = process.argv[2] || 'urgency2';
const key = which.replace(/\d+$/, '');
const val = Number(which.match(/\d+$/)[0]);
const FULL = { u: 'urgency', p: 'priority', d: 'decay' };
const arr = ts.filter(t => t[FULL[key]] === val);
console.log(`== ${FULL[key]}=${val} 共 ${arr.length} 条 ==`);
for (const t of arr) {
  console.log(`${t.id.padEnd(14)} [${t.source}/${t.size}] ${String(t.title).replace(/\{[^}]+\}/g, '○').slice(0, 44)}`);
}
