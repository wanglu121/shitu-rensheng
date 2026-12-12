'use strict';
/* ============================================================================
 * _dev/order-lock.js —— 事件目录顺序锁
 * ----------------------------------------------------------------------------
 * 为什么需要锁：
 *   L5-content/event-type-map.js 的 order 决定「随机流第 k 次抽样对应哪张卡」。
 *   在 order 中间插入一张模板，后续所有模板的序号位移；存量存档带着已存的
 *   随机流状态继续推进时，抽到的事件就与当初不是一回事了。
 *
 *   收割器本身检不出这件事：event-catalog.js 用已提交的 order 组装注册表，
 *   收割器再从注册表反推 order —— 是个自洽回路，怎么改都"一致"。
 *   所以锁必须独立于回路之外：拿**已提交产物**的 order 与锁比。
 *
 * 规则：锁里的模板必须留在**原序号**上（锁是当前 order 的字面前缀）。
 *       新模板只能追加到末尾；插入或删除都会改变既有映射。
 *       要改顺序必须显式 node _dev/harvest-events.js --lock，并留下记录。
 * ========================================================================== */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const LOCK_FILE = path.join(__dirname, 'event-order-lock.json');
const MAP_FILE = path.join(ROOT, 'L5-content', 'event-type-map.js');

function readLock(file) {
  const f = file || LOCK_FILE;
  try {
    const o = JSON.parse(fs.readFileSync(f, 'utf8'));
    if (!o || !Array.isArray(o.order)) throw new Error('order 字段缺失');
    return o;
  } catch (e) {
    return null;
  }
}

/* 从已提交的 event-type-map.js 里取 order（不加载运行时，避免自洽回路） */
function readCommittedOrder(file) {
  const f = file || MAP_FILE;
  const src = fs.readFileSync(f, 'utf8');
  /* 兼容 CRLF 行尾：收割产物在 Windows 上可能以 \r\n 落盘。 */
  const m = src.match(/order:\s*\[([\s\S]*?)\]\s*,?\s*\r?\n/);
  if (!m) throw new Error('event-type-map.js 里找不到 order 数组');
  const arr = JSON.parse('[' + m[1] + ']');
  if (!Array.isArray(arr) || !arr.length) throw new Error('order 解析结果异常');
  return arr;
}

/* 锁 vs 当前 order：锁必须是当前 order 的字面前缀 */
function compare(lockOrder, currentOrder) {
  const cur = new Set(currentOrder);
  const removed = lockOrder.filter(id => !cur.has(id));
  const added = currentOrder.filter(id => lockOrder.indexOf(id) < 0);
  let firstDiff = -1;
  for (let i = 0; i < lockOrder.length; i++) {
    if (currentOrder[i] !== lockOrder[i]) { firstDiff = i; break; }
  }
  const moved = firstDiff >= 0
    ? { index: firstDiff, was: lockOrder[firstDiff], now: currentOrder[firstDiff] }
    : null;
  return {
    ok: removed.length === 0 && firstDiff < 0,
    removed: removed,
    added: added,
    moved: moved,
    lockedCount: lockOrder.length,
    currentCount: currentOrder.length
  };
}

function writeLock(order, note) {
  const out = {
    lockedAt: new Date().toISOString(),
    note: note || '事件目录顺序锁：order 只能追加不能插入（随机流依赖序号）。要改顺序用 harvest-events.js --lock 显式更新。',
    order: order
  };
  fs.writeFileSync(LOCK_FILE, JSON.stringify(out, null, 1) + String.fromCharCode(10), 'utf8');
  return out;
}

module.exports = {
  ROOT: ROOT, LOCK_FILE: LOCK_FILE, MAP_FILE: MAP_FILE,
  readLock: readLock, readCommittedOrder: readCommittedOrder,
  compare: compare, writeLock: writeLock
};
