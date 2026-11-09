/* 修复 tagattrs.js 中误插的 E 组（宽松锚点版） */
const fs = require('fs');
let ta = fs.readFileSync('_dev/tagattrs.js', 'utf8');
const lines = ta.split('\n');
// 找 E 组注释行
let start = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('more5') && lines[i].includes('/* ---- E')) { start = i; break; }
}
if (start < 0) { console.log('E-HEADER NOT FOUND'); process.exit(1); }
// 收集连续的 FIX 行（' 开头）
let end = start + 1;
while (end < lines.length && lines[end].trimStart().startsWith("'")) end++;
const eblock = lines.slice(start, end);
// 从原位置移除
lines.splice(start, end - start);
// 恢复被破坏的 forEach 尾部
for (let i = 0; i < lines.length; i++) {
  if (lines[i].startsWith('  map[t.id] = { u: u, p: p, d: d ') && lines[i].trimEnd() !== '  map[t.id] = { u: u, p: p, d: d };') {
    lines[i] = '  map[t.id] = { u: u, p: p, d: d };';
    // 下一行应为 };  stat... 开头的粘连行 → 拆开
    if (lines[i + 1] && lines[i + 1].startsWith('};')) {
      lines.splice(i + 1, 1, '};', lines[i + 1].slice(3));
    }
    break;
  }
}
ta = lines.join('\n');
// E 组插入到 FIX 对象结束前（第一个顶格 };）
const idx = ta.indexOf('\n};');
ta = ta.slice(0, idx) + '\n' + eblock.join('\n') + '\n};' + ta.slice(idx + 3);
fs.writeFileSync('_dev/tagattrs.js', ta);
console.log('repaired, E 组行数:', eblock.length);
