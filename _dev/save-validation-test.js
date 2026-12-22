'use strict';
/* 新 schema 3 存档的校验闭环。
 * ----------------------------------------------------------------------------
 * 测的是新架构真实存在的机制：
 *   - rt.save.exportText / importText 与手动槽位、自动档的读写；
 *   - rt.save.core2Problem：core2（schema/五本账/事项/项目/绩效年账）结构校验；
 *   - importText 对坏档一律拒绝且不覆盖旧档（手动槽位与自动档都不动）；
 *   - 旧 schema 2 档由 matter-core 读档时自动迁移到 schema 3，旧事项不丢弃。
 * 玩家一律由引擎生成：E.newRun(seed,{education}) + entry.accept(s)。
 */
const assert = require('assert');
const loaded = require('./_loadbrowser')({ skipBoot: true });
const ST = loaded.ST;
const save = ST.rt.save;
const E = ST.rt.engine;
const EN = ST.svc.entry;

let checks = 0;
function check(actual, expected, message) {
  assert.deepStrictEqual(actual, expected, message);
  checks++;
}
function ok(a, message) { assert.ok(a, message); checks++; }

const SEEDS = [61120, 90211, 33107];
const copy = v => JSON.parse(JSON.stringify(v));

/* 存档的「核心字段」：往返后必须一字不差 */
function coreOf(s) {
  return {
    name: s.name, seed: s.seed, education: s.education, lv: s.lv, age: s.age,
    date: s.date, months: s.stats.months, attrs: s.attrs,
    post: { band: s.post.band, title: s.post.title, deptName: s.post.deptName, org: s.post.org },
    core2: { schema: s.core2.schema, month: s.core2.month, ledgers: s.core2.ledgers },
    matterIds: s.core2.matters.map(m => m.id),
    uids: (s.monthEvents.items || []).map(i => i.uid),
    careerPosts: s.careerPosts
  };
}
function decode(text) { return JSON.parse(Buffer.from(text, 'base64').toString('utf8')); }
function freshRun(seed) {
  const s = E.newRun(seed, { education: 'bachelor' });
  EN.accept(s);
  return s;
}

/* 坏档样本：都是新 schema 3 里真实存在的非法结构 */
const BAD = [
  { label: '缺 core2 段', mutate: b => { delete b.core2; }, problem: 'core2' },
  { label: 'core2 schema 号非法', mutate: b => { b.core2.schema = 7; }, problem: 'schema' },
  { label: '五本账数值越界', mutate: b => { b.core2.ledgers.trust = 150; }, problem: '五本账' },
  { label: '五本账缺 achievement', mutate: b => { b.core2.ledgers.achievement = 'x'; }, problem: 'achievement' },
  { label: '缺五本账 ledgers', mutate: b => { delete b.core2.ledgers; }, problem: 'ledgers' },
  { label: 'matters 不是数组', mutate: b => { b.core2.matters = {}; }, problem: 'matters' },
  { label: 'matters 缺字段', mutate: b => { b.core2.matters = [{ id: 'm-1', title: '缺字段事项' }]; }, problem: 'matters' },
  { label: 'projects 缺字段', mutate: b => { b.core2.projects = [{ id: 'p-1' }]; }, problem: 'projects' },
  { label: '绩效年账结构错', mutate: b => { b.core2.perfYear = { weighted: 1 }; }, problem: '绩效年账' },
  { label: 'core2.month 非法', mutate: b => { b.core2.month = -1; }, problem: 'month' },
  { label: '年度报表结构错', mutate: b => { b.annualReports = [{ year: 1 }]; }, problem: null },
  { label: '机关路径不是对象', mutate: b => { b.post.org = []; }, problem: null },
  { label: '当月事务条目非法', mutate: b => { b.monthEvents.items[0].uid = 123; }, problem: null },
  { label: '已办集合不是数组', mutate: b => { b.monthEvents.done = {}; }, problem: null },
  { label: '缺版本标记 v', mutate: b => { delete b.v; }, problem: null }
];

function main() {
  check(loaded.bad, [], '真实脚本全部加载');

  /* ① 合法档：export/import 往返一致，核心字段不丢 */
  const states = {};
  SEEDS.forEach((seed, i) => {
    const tag = '种子' + seed;
    const s = freshRun(seed);
    states[seed] = s;
    check(save.core2Problem(s), null, '新建档无 core2 结构问题：' + tag);
    const text = save.exportText(s);
    ok(typeof text === 'string' && text.length > 0, '合法档可导出存档码：' + tag);
    check(decode(text), copy(s), '导出码解码后与原状态逐字段一致（按可持久化形态比较）：' + tag);
    const slot = i;
    check(save.importText(text, slot), true, '合法档可导入手动槽位：' + tag);
    const back = save.slotRead(slot);
    ok(!!back, '导入后可读回该槽位：' + tag);
    check({
      name: back.name, seed: back.seed, lv: back.lv, age: back.age,
      date: back.date, months: back.stats.months, attrs: back.attrs,
      post: coreOf(back).post, ledgers: back.core2.ledgers,
      schema: back.core2.schema, coreMonth: back.core2.month,
      careerPosts: back.careerPosts
    }, {
      name: s.name, seed: s.seed, lv: s.lv, age: s.age,
      date: s.date, months: s.stats.months, attrs: s.attrs,
      post: coreOf(s).post, ledgers: s.core2.ledgers,
      schema: s.core2.schema, coreMonth: s.core2.month,
      careerPosts: s.careerPosts
    }, '读回档的核心字段一字不差：' + tag);
    const backIds = back.core2.matters.map(m => m.id);
    ok(s.core2.matters.every(m => backIds.indexOf(m.id) >= 0), '读回档保留全部事项 id：' + tag);
    const backUids = back.monthEvents.items.map(i => i.uid);
    ok(s.monthEvents.items.every(i => backUids.indexOf(i.uid) >= 0), '读回档保留当月事务清单：' + tag);
  });

  /* ② 坏档：importText 必须抛错，且旧档不被覆盖 */
  const base = states[SEEDS[0]];
  const good = save.exportText(save.slotRead(0));
  check(save.write(base), true, '自动档写入成功');
  const goodAuto = save.exportText(save.loadSlot('auto'));
  ok(goodAuto.length > 0, '自动档可读回');
  for (const item of BAD) {
    const bad = copy(base);
    item.mutate(bad);
    const code = save.exportText(bad);
    assert.throws(() => save.importText(code, 0), /存档/, item.label + '：导入必须报错');
    checks++;
    check(save.exportText(save.slotRead(0)), good, item.label + '：手动槽位旧档不被覆盖');
    check(save.exportText(save.loadSlot('auto')), goodAuto, item.label + '：自动档旧档不被覆盖');
    assert.throws(() => save.importText(code, 'auto'), /存档/, item.label + '：写自动档也必须报错');
    checks++;
    check(save.exportText(save.loadSlot('auto')), goodAuto, item.label + '：自动档写档失败后仍是旧档');
    assert.throws(() => save.importText(code, 5), /存档/, item.label + '：空槽位导入同样必须报错');
    checks++;
    check(save.slotRead(5), null, item.label + '：坏档不会落进空槽位');
    /* core2Problem 能指出 core2 类问题；非 core2 结构问题由通用结构校验拦截 */
    const problem = save.core2Problem(bad);
    if (item.problem) {
      ok(typeof problem === 'string' && problem.length > 0,
        item.label + '：core2Problem 报出问题');
      ok(problem.indexOf(item.problem) >= 0,
        item.label + '：core2Problem 指向具体问题项（' + item.problem + '）');
    } else {
      check(problem, null, item.label + '：不属于 core2 结构问题，由通用结构校验拦截');
    }
  }

  /* ③ 数值溢出与原型污染：必须被拒，且不污染 Object.prototype */
  const overflow = JSON.stringify(base).replace(/"money":-?\d+(\.\d+)?/, '"money":1e309');
  assert.throws(() => save.importText(Buffer.from(overflow, 'utf8').toString('base64'), 0),
    /存档/, '数值溢出的存档码必须被拒');
  checks++;
  check(save.exportText(save.slotRead(0)), good, '溢出存档码不覆盖旧档');
  const polluted = copy(base);
  Object.defineProperty(polluted, '__proto__', { value: { polluted: true }, enumerable: true });
  assert.throws(() => save.importText(save.exportText(polluted), 0), /存档/, '带 __proto__ 的存档码必须被拒');
  checks++;
  check(save.exportText(save.slotRead(0)), good, '原型污染存档码不覆盖旧档');
  check(Object.prototype.polluted, undefined, '导入不改动 Object.prototype');

  /* ④ 旧 schema 2 档：读档时由 matter-core 自动迁移到 schema 3，旧事项不丢 */
  const old = copy(base);
  old.core2.schema = 2;
  old.core2.matters = [{ id: 'legacy-1', title: '旧事项', status: 'closed', month: 1 }];
  old.core2.agenda = null;
  old.core2.matterSeq = 0;
  old.core2.consequenceSeq = 0;
  old.core2.consequences = [];
  check(save.core2Problem(old), null, '旧 schema 2 档在结构校验上仍可接受');
  check(save.importText(save.exportText(old), 3), true, '旧 schema 2 档可导入');
  const migrated = save.slotRead(3);
  ok(!!migrated, '旧档读回成功');
  check(migrated.core2.schema, 3, '旧 schema 2 档读档后自动迁移到 schema 3');
  const legacy = migrated.core2.matters.filter(m => m.source === 'legacy-history');
  ok(legacy.length >= 1, '旧事项迁入 legacy-history 未被丢弃');
  check(legacy[0].status, 'closed', '迁入的旧事项按已结案处理');
  check(legacy[0].title, '旧事项', '迁入的旧事项保留原题');
  check(save.core2Problem(migrated), null, '迁移后的档不再有 core2 结构问题');

  /* ⑤ 导入长度上限（R7）：超限在解码前拒绝且不覆盖旧档；上限本身留足余量 */
  ok(save.MAX_IMPORT_CHARS >= 8 * 1024 * 1024, '导入上限不低于 8Mi 字符（后期 MB 级存档可导入）');
  assert.throws(() => save.importText('A'.repeat(save.MAX_IMPORT_CHARS + 1), 0),
    /过长/, '超限存档码必须被拒');
  checks++;
  check(save.exportText(save.slotRead(0)), good, '超限存档码不覆盖旧档');
  assert.throws(() => save.importText(null, 0), /存档/, '非字符串导入必须报错而非崩溃');
  checks++;

  /* ⑥ 落盘回执与校验（R8）：flushWrite/verify 如实报告，不冒充成功 */
  const receipt = save.flushWrite(base);
  ok(receipt.written === true, 'flushWrite 写入自动档成功');
  ok(typeof receipt.flushed === 'boolean' && receipt.ok === (receipt.written && receipt.flushed),
    'flushWrite 回执 ok = written && flushed');
  const verified = save.verify('auto');
  if (receipt.flushed) {
    ok(verified.ok === true && verified.size > 0, '落盘确认后 verify 读回自动档通过');
  } else {
    ok(verified.ok === false && /落盘|内存/.test(verified.reason),
      '无法确认落盘时 verify 判失败并说明原因');
  }
  ok(save.verify(8).ok === false, '空槽位 verify 不冒充通过');
  ok(save.verify(99).ok === false, '非法槽位 verify 不冒充通过');

  /* ⑥b P3-5：缺 _named 但已有生涯数据的档读回视为已立名，不重弹；
   * 真新档（未入职 0 月）不推断，立名屏照常。 */
  const namedless = copy(base);
  delete namedless._named;
  namedless.entry = Object.assign({}, namedless.entry, { accepted: true });
  namedless.stats = Object.assign({}, namedless.stats, { months: 14 });
  check(save.importText(save.exportText(namedless), 4), true, '缺 _named 的生涯档可导入');
  check(save.slotRead(4)._named, true, '有生涯数据缺 _named 读回推断已立名');
  const freshNamedless = E.newRun(424242, { education: 'bachelor' });
  delete freshNamedless._named;
  check(save.importText(save.exportText(freshNamedless), 5), true, '真新档可导入');
  ok(!save.slotRead(5)._named, '真新档缺 _named 不推断（仍弹立名）');

  /* ⑦ 读回档可继续推进（不抛错） */
  const cont = save.slotRead(0);
  assert.doesNotThrow(() => E.nextMonth(cont), '读回的合法档可继续推进月份');
  checks++;
}

try { main(); }
catch (err) { console.error('FAIL：' + ((err && err.message) || err)); process.exit(1); }
console.log(checks + '/' + checks + ' PASS：新 schema 3 存档的合法往返、坏档拒绝不覆盖旧档与 core2Problem 定位');
process.exit(0);
