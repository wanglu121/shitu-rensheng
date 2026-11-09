/* 模板标签字段分布普查（开发用） */
const fs = require('fs');
const dir = 'L5-content/lines';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));
let keys = {};
let vals = { source: {}, decay: {}, urgency: {}, flags: {}, size: {}, priority: {} };
let total = 0, perLine = {};
for (const f of files) {
  const txt = fs.readFileSync(dir + '/' + f, 'utf8');
  for (const m of txt.matchAll(/^\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*:/gm)) keys[m[1]] = (keys[m[1]] || 0) + 1;
  const ids = [...txt.matchAll(/\bid:\s*['"]([a-zA-Z0-9._-]+)['"]/g)].map(m => m[1]).filter(x => /\./.test(x));
  perLine[f] = ids.length;
  total += ids.length;
  for (const m of txt.matchAll(/source:\s*['"](\w+)['"]/g)) vals.source[m[1]] = (vals.source[m[1]] || 0) + 1;
  for (const m of txt.matchAll(/decay:\s*(true|false)/g)) vals.decay[m[1]] = (vals.decay[m[1]] || 0) + 1;
  for (const m of txt.matchAll(/urgency:\s*(\d)/g)) vals.urgency[m[1]] = (vals.urgency[m[1]] || 0) + 1;
  for (const m of txt.matchAll(/priority:\s*['"](\w+)['"]/g)) vals.priority[m[1]] = (vals.priority[m[1]] || 0) + 1;
  for (const m of txt.matchAll(/size:\s*([\d.]+)/g)) vals.size[m[1]] = (vals.size[m[1]] || 0) + 1;
  for (const m of txt.matchAll(/flags:\s*\{([^}]*)\}/g)) {
    const inner = m[1];
    for (const f2 of ['overreach', 'corrupt', 'frontline']) if (new RegExp(f2 + ':\\s*true').test(inner)) vals.flags[f2] = (vals.flags[f2] || 0) + 1;
  }
}
console.log('total templates:', total);
console.log('per line:', perLine);
console.log('keys:', keys);
console.log('values:', vals);
