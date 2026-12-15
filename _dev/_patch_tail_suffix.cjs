'use strict';
/* ============================================================================
 * _dev/_patch_tail_suffix.cjs —— 收割库「万能分步尾巴」替换（2026-12-15）
 * ----------------------------------------------------------------------------
 * 用户录屏纠偏：分步选项尾巴「；剩下的约好谁来做、什么时候做」在收割库
 * 烧死 18780 处、运行时 corpus.js / scenario-authoring.js 各硬编码一处、
 * band-layer.js 生成时混入 91 处。运行时两处已改哈希变体池；本脚本把
 * 收割库里的出现按「前文 80 字哈希」替换为变体（同模板同变体、跨模板互异，
 * 不进指纹、不动随机流）。band-layer 由进度台账重落盘，不在本脚本范围。
 * 幂等：替换目标含原句特征串，替换后不再匹配。
 * 用法：node _dev/_patch_tail_suffix.cjs
 * ========================================================================== */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIR = path.join(ROOT, 'L5-content/harvest');
const OLD = '；剩下的约好谁来做、什么时候做';
const POOL = [
  '余下部分定好承办人和完成时限',
  '没办完的列张清单，写明谁接手、何时交',
  '剩余事项排好先后，责任落到具体的人',
  '剩下的分期推进，每期定死时限',
  '未完成部分约好交接时间和经办人',
  '余项立台账，逐项写明责任人和节点'
];

function pick(ctx) {
  let h = 0;
  for (let i = 0; i < ctx.length; i++) h = (h * 31 + ctx.charCodeAt(i)) >>> 0;
  return POOL[h % POOL.length];
}

const files = fs.readdirSync(DIR).filter(f => f.endsWith('.js'));
let grand = 0;
for (const f of files) {
  const p = path.join(DIR, f);
  const before = fs.readFileSync(p, 'utf8');
  let n = 0;
  const after = before.replace(new RegExp(OLD.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'),
    (m, offset, s) => { n++; return '；' + pick(s.slice(Math.max(0, offset - 80), offset)); });
  if (n) { fs.writeFileSync(p, after); console.log(f + ': ' + n + ' 处'); }
  grand += n;
}
console.log('共替换 ' + grand + ' 处（' + files.length + ' 个文件）');
