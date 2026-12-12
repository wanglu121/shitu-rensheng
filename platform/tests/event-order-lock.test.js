'use strict';
/* ============================================================================
 * platform/tests/event-order-lock.test.js —— 事件目录顺序锁校验
 * ----------------------------------------------------------------------------
 * order 决定「随机流第 k 次抽样对应哪张卡」。在 order 中间插入模板会让后续模板
 * 序号位移，存量存档带着已存的随机流继续推进时，抽到的事件就与当初不是一回事。
 * 收割器自己检不出（event-catalog 用已提交的 order 组装注册表、收割器再从注册表
 * 反推 order，自洽回路），所以用独立于回路之外的锁来守：
 *   · 已提交的 event-type-map.js 的 order 必须让锁里的模板留在原序号上
 *   · 新模板只能追加在末尾
 *   · 比较器本身做反向自检，保证这条断言不会变成空转
 * ========================================================================== */
var LOCK = require('../../_dev/order-lock.js');

function run() {
  var results = [];
  function test(name, fn) {
    try { fn(); results.push({ name: name, ok: true, error: '' }); }
    catch (e) { results.push({ name: name, ok: false, error: (e && e.message) || String(e) }); }
  }
  function assert(c, m) { if (!c) throw new Error(m); }

  test('顺序锁文件存在且 order 非空', function () {
    var l = LOCK.readLock();
    assert(l, '缺少 _dev/event-order-lock.json');
    assert(Array.isArray(l.order) && l.order.length > 0, '锁里的 order 为空');
    return l.order.length + ' 张';
  });

  test('已提交的 order 让锁里的模板留在原序号（order 只能追加）', function () {
    var l = LOCK.readLock();
    var cur = LOCK.readCommittedOrder();
    var cmp = LOCK.compare(l.order, cur);
    if (!cmp.ok) {
      var why = [];
      if (cmp.moved) why.push('序号 ' + cmp.moved.index + '：' + cmp.moved.was + ' -> ' + cmp.moved.now);
      if (cmp.removed.length) why.push('被移除 ' + cmp.removed.length + ' 张');
      throw new Error('顺序锁未通过：' + why.join('；') + '。要改顺序请显式跑 node _dev/harvest-events.js --lock');
    }
    return '锁 ' + cmp.lockedCount + ' 张序号不变，现共 ' + cmp.currentCount + ' 张（新增 ' + cmp.added.length + ' 张在末尾）';
  });

  test('锁里的模板都还在当前 order 里', function () {
    var l = LOCK.readLock();
    var cur = LOCK.readCommittedOrder();
    var set = new Set(cur);
    var lost = l.order.filter(function (id) { return !set.has(id); });
    assert(!lost.length, '锁里的模板消失了：' + lost.slice(0, 5).join(', '));
    return '无模板消失';
  });

  test('反向自检：比较器能抓出「中间插入」与「删除」，放行「末尾追加」', function () {
    var l = LOCK.readLock();
    var base = l.order.slice(0, 50);
    var inserted = base.slice();
    inserted.splice(10, 0, 'zz.inserted.template');
    var c1 = LOCK.compare(base, inserted);
    assert(!c1.ok, '中间插入居然没被抓出来');
    assert(c1.moved && c1.moved.index === 10, '插入点定位不对：' + JSON.stringify(c1.moved));
    var removed = base.slice();
    removed.splice(20, 1);
    var c2 = LOCK.compare(base, removed);
    assert(!c2.ok, '删除模板居然没被抓出来');
    assert(c2.removed.length === 1, '删除没被记下');
    var appended = base.concat(['zz.appended.template']);
    var c3 = LOCK.compare(base, appended);
    assert(c3.ok, '末尾追加不该算违规：' + JSON.stringify(c3));
    return '插入/删除能抓住，末尾追加放行';
  });

  return results;
}

module.exports = { run: run };
