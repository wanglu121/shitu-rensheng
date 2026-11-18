/* ============================================================================
 * _dev/_probe_eventchain_fit.js —— 事件链主题承接 + 岗位视角闸（2026-11-18 截图）
 * ① follow 后续卡的 subject 必须来自父事件标题主干，不是词槽随机词
 * ② 会议纪要正文不再写成「纪要你下午写出来」（主官只定盘子）
 * ③ 夜里抽查值班（查八个乡镇）不对乡镇长投放
 * 跑：node _dev/_probe_eventchain_fit.js
 * ========================================================================== */
'use strict';
var LOADED = require('./_loadbrowser.js')();
var ST = LOADED.ST;
if (!ST || !ST.svc || !ST.svc.gen) { console.error('加载失败：', LOADED.bad); process.exit(2); }
var E = ST.rt.engine, G = ST.svc.gen, EN = ST.svc.entry, I = ST.svc.inst;
var all = ST.content.all();
var fails = 0;
function ok(c, m) { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) fails++; }
function tplById(id) { for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i]; return null; }

/* ① 复现 gov.C5.e（上级来检查·接待标准）办结后的 follow subject */
(function () {
  console.log('[①] 事件链主题承接');
  var tid = 'gov.C5.e', tpl = tplById(tid);
  ok(!!tpl, '找到父事件模板 ' + tid);
  if (!tpl) return;
  var s = E.newRun(6101); EN.accept(s);
  /* 直接构造入队场景：把模板实例塞进 pool + monthEvents，markDone */
  s.pool = s.pool || [];
  s.pool.push({ uid: 'tX', tplId: tid, fp: '', born: { y: s.date.y, m: s.date.m }, decay: 0 });
  s.monthEvents = { y: s.date.y, m: s.date.m, items: [{ uid: 'tX', tplId: tid }], done: [], incidentQueue: [] };
  var ins = G.byUid(s, 'tX');
  console.log('  父事件标题：' + ins.title);
  /* 该模板 flags.corrupt → 办结走 disc 后续链 */
  var idx = 0;
  for (var i = 0; i < ins.opts.length; i++) if (ins.opts[i].tier === 'great') idx = i;
  G.markDone(s, 'tX', idx);
  var q = s.followQueue || [];
  ok(q.length >= 1, '办结后 followQueue 入队 ' + q.length + ' 条');
  if (q.length) {
    var f = q[0];
    console.log('  入队 subject：' + f.subject + ' | origin：' + f.origin);
    /* subject 必须来自父标题主干，不得是 flavorwords 随机词 */
    var expect = ins.title.split(/[，,、;；]/)[0].trim();
    ok(f.subject === expect, 'subject 取父标题主干「' + expect + '」');
    var BAD = /地质灾害应急演练|防汛值班物资保障|补偿标准/;
    ok(!BAD.test(f.subject), 'subject 非词槽随机词');
    /* 主题关键词应与父标题同源 */
    var kw = f.subject.slice(0, 3);
    ok(ins.title.indexOf(kw) >= 0, 'subject 与父标题主题同源（「' + kw + '」）');
  }
})();

/* ② 会议纪要语料施事视角 */
(function () {
  console.log('\n[②] 会议纪要主官视角');
  var t = tplById('gov.C4.c');
  ok(!!t, '找到会议纪要模板');
  if (!t) return;
  console.log('  正文：' + t.body);
  ok(!/纪要你下午写出来|你写出来|你拟/.test(t.body), '正文不写「你拟稿/你写出来」');
  ok(/等你定盘子|办公室|拟了出来/.test(t.body), '正文是「办公室拟稿、主官定盘子」');
  var g = (t.opts || []).filter(function (o) { return o.tier === 'great'; })[0];
  ok(/你定盘子|定稿送/.test(g ? g.text : ''), '最优选项保持主官定盘子口径');
})();

/* ③ 抽查值班对乡镇长不可投放 */
(function () {
  console.log('\n[③] 抽查值班层级视角闸');
  var t = tplById('gov.C1.h');
  ok(!!t, '找到抽查值班模板');
  if (!t) return;
  ok(Array.isArray(t.bandGate) && t.bandGate.indexOf('town') < 0, '声明 bandGate 排除 town');
  /* 构造镇长 state 与县长 state，检查 pickable */
  function mk(band, title, dept) {
    var s = E.newRun(6201); EN.accept(s);
    s.lv = 3;
    s.post = { band: band, prov: '河北省', city: '安平市', county: '河东县', town: '青坪镇',
      deptName: dept, title: title, kind: 'chief', lv: 3, sys: 'gov',
      org: { top: dept, mid: '', sec: '', sub: '' }, depth: 1, core: 0.7, circle: 0.5 };
    return s;
  }
  var town = mk('town', '镇长', '青坪镇人民政府');
  var county = mk('county', '县长', '河东县人民政府');
  var pickTown = I.pickable(town, [t]);
  var pickCounty = I.pickable(county, [t]);
  ok(pickTown.length === 0, '乡镇长池抽不到抽查值班（实际 ' + pickTown.length + '）');
  ok(pickCounty.length === 1, '县长池仍可抽到抽查值班（实际 ' + pickCounty.length + '）');
})();

console.log('\n' + (fails ? ('FAIL ' + fails) : 'OK: 全部通过'));
process.exit(fails ? 1 : 0);
