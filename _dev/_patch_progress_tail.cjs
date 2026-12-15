'use strict';
/* ============================================================================
 * _dev/_patch_progress_tail.cjs —— 进度台账「万能分步尾巴」替换（2026-12-15）
 * ----------------------------------------------------------------------------
 * 把 _band_opts_progress.json 里 opts / famOpts 中含
 * 「；剩下的约好谁来做、什么时候做」的选项文本按「键+前文哈希」替换为变体，
 * 与 _patch_tail_suffix.cjs 同池。替换后由 gen-band-opts.cjs --emit 重落盘。
 * 幂等：替换目标含原句特征串，替换后不再匹配。
 * ========================================================================== */
const fs = require('fs');
const path = require('path');

const PROGRESS = path.join(__dirname, '_band_opts_progress.json');
const OLD = '；剩下的约好谁来做、什么时候做';
const OLD2 = '，剩下的约好谁来做、什么时候做';
const OLD_RE = /[；,，]剩下的约好谁来做、什么时候做/g;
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

const p = JSON.parse(fs.readFileSync(PROGRESS, 'utf8'));
let n = 0;
function walk(node, keyPath) {
  if (typeof node === 'string') {
    if (OLD_RE.test(node)) { OLD_RE.lastIndex = 0; return node.replace(OLD_RE, (m, offset, s) => pick(keyPath + s.slice(Math.max(0, offset - 80), offset))); }
    return node;
  }
  if (Array.isArray(node)) return node.map((x, i) => walk(x, keyPath + '[' + i + ']'));
  if (node && typeof node === 'object') {
    const out = {};
    for (const k of Object.keys(node)) out[k] = walk(node[k], keyPath + '|' + k);
    return out;
  }
  return node;
}
p.opts = walk(p.opts, 'opts');
p.famOpts = walk(p.famOpts, 'famOpts');
/* 计数：重扫一遍 */
(function count(node) {
  if (typeof node === 'string') { if (node.indexOf('剩下的约好谁来做') >= 0) n++; return; }
  if (Array.isArray(node)) return node.forEach(count);
  if (node && typeof node === 'object') return Object.values(node).forEach(count);
})(p.opts);
(function count(node) {
  if (typeof node === 'string') { if (node.indexOf('剩下的约好谁来做') >= 0) n++; return; }
  if (Array.isArray(node)) return node.forEach(count);
  if (node && typeof node === 'object') return Object.values(node).forEach(count);
})(p.famOpts);
fs.writeFileSync(PROGRESS, JSON.stringify(p));
console.log('台账替换完成，剩余含原句文本 ' + n + ' 条');
