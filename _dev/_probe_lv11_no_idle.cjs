/* ============================================================================
 * _dev/_probe_lv11_no_idle.cjs —— 突变验证：副国级（lv11）及以上不存在闲职
 * 2026-12-15 用户裁定：
 *   ① lv11 全国民大常委会副主任不是闲职、不算边缘化（lv10 及以下地方民大
 *      副主任仍按闲职口径）；
 *   ② lv>=11 的 idle 触发无闲职落点（到龄正常退休，不出「退居二线·民大常委会」）；
 *   ③ lv10→11 晋升实缺可含民大副主任，signal 非 edge；
 *   ④ 晋升/重用/轮岗三池剔除 npc 口（民大只作退休前落点）。
 * 跑：node _dev/_probe_lv11_no_idle.cjs
 * ========================================================================== */
'use strict';
var ST = require('./_loadall')();
var OF = ST.svc.offers, PP = ST.svc.postpath;

var bad = 0;
function check(name, ok, detail) {
  console.log((ok ? '✅' : '❌') + ' ' + name + (detail != null ? '  → ' + detail : ''));
  if (!ok) bad++;
}

/* ① isIdlePost 职级门槛 */
check('isIdlePost lv11 民大副主任 = false',
  OF.isIdlePost({ sys: 'peoplecongress', lv: 11, dept: '全国民众代表大会常务委员会' }) === false);
check('isIdlePost lv12 民大主任 = false',
  OF.isIdlePost({ sys: 'peoplecongress', lv: 12, dept: '全国民众代表大会常务委员会' }) === false);
check('isIdlePost lv10 地方民大副主任 = true（口径不变）',
  OF.isIdlePost({ sys: 'peoplecongress', lv: 10, dept: '省民众代表大会常务委员会' }) === true);
check('isIdlePost lv10 政策研究室 = true（口径不变）',
  OF.isIdlePost({ sys: 'party', lv: 10, dept: '政策研究室' }) === true);

/* ② signalOf 兜底 */
check('signalOf idle lv11 不标 edge', OF.signalOf({ type: 'idle', lv: 11, core: 0.7 }) !== 'edge');
check('signalOf idle lv10 仍标 edge', OF.signalOf({ type: 'idle', lv: 10, core: 0.7 }) === 'edge');
check('signalOf demote 口径不动', OF.signalOf({ type: 'demote', lv: 12, core: 0.7 }) === 'edge');

/* ③ lv>=11 idle 触发返回空池 */
var s11 = ST.model.create(20261215, {});
s11.lv = 11; s11.date = { y: 2030, m: 6 };
s11.post = { band: 'central', sys: 'peoplecongress', lv: 11, deptName: '全国民众代表大会常务委员会', title: '副主任', kind: 'deputy' };
var idlePool11 = OF.build(s11, 'idle');
check('build(idle) lv11 返回空池（无退居二线形态）', Array.isArray(idlePool11) && idlePool11.length === 0,
  'len=' + idlePool11.length);
var s12 = ST.model.create(20261216, {});
s12.lv = 12; s12.date = { y: 2030, m: 6 };
s12.post = { band: 'central', sys: 'peoplecongress', lv: 12, deptName: '全国民众代表大会常务委员会', title: '主任', kind: 'chief' };
var idlePool12 = OF.build(s12, 'idle');
check('build(idle) lv12 返回空池', Array.isArray(idlePool12) && idlePool12.length === 0, 'len=' + idlePool12.length);

/* ④ lv10→11 晋升实缺可含民大副主任且 signal 非 edge（多 seed 扫描席位生成器） */
var sawVice = 0, sawEdge = 0;
for (var seed = 1; seed <= 60 && sawVice < 3; seed++) {
  var p = ST.model.create(seed * 7919, {});
  p.lv = 10; p.date = { y: 2030, m: 1 };
  p.post = { band: 'province', sys: 'gov', lv: 10, deptName: '省人民政府', title: '副省长', kind: 'deputy' };
  var seats = OF.seniorSeats(p, 2030);
  seats.forEach(function (c) {
    if (c.sys === 'peoplecongress') {
      sawVice++;
      if (c.signal === 'edge') sawEdge++;
      check('lv11 民大副主任晋升候选 type=promote / tag=实缺任命',
        c.type === 'promote' && c.tag === '实缺任命',
        c.deptName + '·' + c.title + ' signal=' + c.signal);
    }
  });
}
check('lv10→11 晋升池扫到民大副主任席（60 seed）', sawVice > 0, '命中 ' + sawVice + ' 席');
check('民大副主任晋升候选无一标 edge', sawEdge === 0);

/* ⑤ 三池剔除 npc 口：poolWFor 不含 npc 键（各来源口） */
['gov', 'party', 'zhengwei', 'npc', 'police', 'legal', 'disc'].forEach(function (cls) {
  var fake = { post: { sys: cls === 'npc' ? 'peoplecongress' : cls, lv: 5, deptName: 'X' } };
  var W = OF.poolWFor(fake);
  check('poolWFor(' + cls + ') 无 npc 键', !('npc' in W), JSON.stringify(W));
});

/* ⑥ 闲职池（idle 池）仍保留民大落点：lv10 常规 idle 触发仍出民大工委/常委会岗 */
var s10 = ST.model.create(20261217, {});
s10.lv = 10; s10.date = { y: 2030, m: 6 };
s10.post = { band: 'province', sys: 'gov', lv: 10, deptName: '省人民政府', title: '副省长', kind: 'deputy' };
var idlePool10 = OF.build(s10, 'idle');
var npcIdle = idlePool10.filter(function (c) { return c.sys === 'peoplecongress'; });
check('lv10 常规 idle 触发仍出民大落点（退休前落点保留）', npcIdle.length > 0,
  'idle 候选 ' + idlePool10.length + ' 席，其中民大 ' + npcIdle.length + ' 席');

/* ⑦ 政议局扩编（2026-12-15 用户拍板） */
var C = ST.cfg.posts;
var vice11 = C.centralSeats(11).filter(function (r) { return r.sys === 'peoplecongress'; });
check('lv11 民大常委会副主任共 4 席（不新增席位）', vice11.length === 4, String(vice11.length));
check('第一席副主任挂政议局委员+组委会副书记',
  JSON.stringify(vice11[0].hats) === JSON.stringify(['政议局委员', '民大常委会组委会副书记']),
  JSON.stringify(vice11[0].hats));
check('其余 3 席保持普通副主任',
  vice11.slice(1).every(function (r) { return r.hats.length === 0; }));

var lj = C.centralSeats(11).filter(function (r) { return r.pinnedProv === '临江省'; });
check('临江省书记高配席 lv11 入局', lj.length === 1 && lj[0].lv === 11 &&
  lj[0].title === '书记' && lj[0].band === 'province',
  lj.length ? 'lv=' + lj[0].lv : 'missing');
check('临江省书记挂政议局委员兼民大常委会主任',
  lj.length && JSON.stringify(lj[0].hats) === JSON.stringify(['政议局委员', '民大常委会主任']),
  lj.length ? JSON.stringify(lj[0].hats) : '');
var ljCand = PP.sysCandidate({ seed: 42, post: {}, date: { y: 2030, m: 1 }, attrs: {}, stats: {}, entry: {} },
  ST.svc.rng.at(42, 'probe'), { band: 'province', lv: 11, entry: lj[0] });
check('临江省书记候选钉死辖区临江省', ljCand.prov === '临江省' && ljCand.deptName === '临江省委',
  ljCand.deptName + '@' + ljCand.prov);

/* 通用省书记席不再落临江省（多 seed 扫描） */
var genRow = C.sysPosts('province', 10).find(function (r) { return r.sys === 'party' && r.title === '书记'; });
var ljHit = 0, scanned = 0;
for (var gs = 1; gs <= 120; gs++) {
  var gp = ST.model.create(gs * 104729, {});
  gp.lv = 10; gp.date = { y: 2030, m: 1 };
  gp.post = { band: 'province', sys: 'gov', lv: 10, deptName: '省人民政府', title: '副省长', kind: 'deputy' };
  var gc = PP.sysCandidate(gp, ST.svc.rng.at(gp.seed, 'probe-gen'), { band: 'province', lv: 10, entry: genRow });
  scanned++;
  if (gc.prov === '临江省') ljHit++;
}
check('通用 lv10 省书记席 120 seed 不落临江省', ljHit === 0, '命中 ' + ljHit + '/' + scanned);

/* lv10→11 晋升供给含临江省书记（高配入局可达） */
var sawLJ = 0;
for (var ls = 1; ls <= 60 && sawLJ < 2; ls++) {
  var lp = ST.model.create(ls * 15485863, {});
  lp.lv = 10; lp.date = { y: 2030, m: 1 };
  lp.post = { band: 'province', sys: 'gov', lv: 10, deptName: '省人民政府', title: '副省长', kind: 'deputy' };
  OF.seniorSeats(lp, 2030).forEach(function (c) {
    if (c.pinnedProv === '临江省' || (c.prov === '临江省' && c.title === '书记' && c.lv === 11)) {
      sawLJ++;
      check('临江省书记晋升候选 type=promote / signal 非 edge',
        c.type === 'promote' && c.signal !== 'edge', c.deptName + ' signal=' + c.signal);
    }
  });
}
check('lv10→11 晋升供给扫到临江省书记（60 seed）', sawLJ > 0, '命中 ' + sawLJ + ' 席');

console.log(bad ? ('\n❌ ' + bad + ' 项未通过') : '\n✅ 全部通过');
process.exit(bad ? 1 : 0);
