'use strict';
/* _dev/_cleanup_mismatch.js —— 一次性清理：删除 gen-*.js 中「框架×簇词错配」的 people 模板
 * 依据 _dev/gen-frames-people.js 的 only/not 声明（2026-11-16 细节②修复）。
 * 直接按 title 匹配框架 → 校验模板 cluster → 重写 gen-<line>.js。
 * 用法：node _dev/_cleanup_mismatch.js */
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const frames = require('./gen-frames-people.js');
const byTitle = {};
frames.forEach(f => { byTitle[f.title] = f; });

/* 与 gen-batch.js 同款：捕获桩解析现有 gen 文件 */
function readExistingGen(line) {
  const p = path.join(ROOT, 'L5-content', 'lines', 'gen-' + line + '.js');
  if (!fs.existsSync(p)) return [];
  const src = fs.readFileSync(p, 'utf8');
  const captured = [];
  const fakeST = { content: { addTemplates: function (list) { captured.push.apply(captured, list); } } };
  const realST = global.ST;
  global.ST = fakeST;
  try { new Function(src)(); } catch (e) { console.error('读取现有 ' + line + ' 失败：' + e.message); }
  global.ST = realST;
  return captured;
}

function writeRaw(line, list) {
  const p = path.join(ROOT, 'L5-content', 'lines', 'gen-' + line + '.js');
  const L = [];
  L.push('/* ============================================================================');
  L.push(' * L5-content/lines/gen-' + line + '.js —— 4:1:1:2 配平生成模板（' + list.length + ' 张）');
  L.push(' * 由 _dev/gen-batch.js 生成：框架 × 线内簇词组合，确定性输出，逐张过 T.check。');
  L.push(' * ========================================================================== */');
  L.push('(function (ST) {');
  L.push("  'use strict';");
  L.push('  ST.content.addTemplates([');
  list.forEach((t, i) => {
    L.push('    ' + JSON.stringify(t, null, 2).replace(/\n/g, '\n    ') + (i < list.length - 1 ? ',' : ''));
  });
  L.push("  ], '" + line + "');");
  L.push("})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));");
  fs.writeFileSync(p, L.join('\n') + '\n');
}

function badTpl(frame, t) {
  if (!frame) return false;
  if (frame.only && !frame.only.includes(t.cluster)) return true;
  if (frame.not && frame.not.includes(t.cluster)) return true;
  return false;
}

const genDir = path.join(ROOT, 'L5-content', 'lines');
const files = fs.readdirSync(genDir).filter(f => /^gen-.+\.js$/.test(f)).sort();
let totalRemoved = 0, touched = 0;
const detail = [];
for (const f of files) {
  const line = f.slice(4, -3);
  const list = readExistingGen(line);
  const kept = [], removed = [];
  list.forEach(t => {
    const frame = t.source === 'people' ? byTitle[t.title] : null;
    (frame && badTpl(frame, t) ? removed : kept).push(t);
  });
  if (removed.length) {
    writeRaw(line, kept);
    totalRemoved += removed.length;
    touched++;
    detail.push('  ' + line + ': 删 ' + removed.length + ' 留 ' + kept.length);
  }
}
console.log('清理完成：' + touched + ' 个文件，共删 ' + totalRemoved + ' 张错配模板');
detail.forEach(d => console.log(d));
