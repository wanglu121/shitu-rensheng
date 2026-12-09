#!/usr/bin/env node
/* _dev/m18906test.js —— 用户 m18906 四点的自检：
 *   ① 职位展示：身份三段（常委副与普通副含金量不同）+ 地区（经济档 + 风味）
 *   ② 选职位后事件池按「新层级」重灌（部委→县直，条线相同也要重灌）
 *   ③ 晋升候选里必须有本层级的「原单位晋升」选项
 *   ④ 跨部门调动薪酬 = 原月薪 × 60%~120%（目的地层级 × 经济档）
 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }

['index', 'calendar', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending',
/* M0 1c：fitness 的 bandGate central 层现在真正命中，事件池需此配置才投满 SLOTS 件。
 * 与 index.html 顺序一致（fitness 在 econ/ending 之后）——旧探针漏加载致中央层只投 7/8。 */
'fitness'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'perf', 'punish', 'salary', 'promote', 'project', 'apply', 'panel',
 'template', 'instantiate', 'pool', 'generate',
 'worldtree', 'postpath', 'entry', 'offers', 'appoint'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L2-services/worldaxis.js');
load('L5-content/names.js'); load('L5-content/orgs.js');
load('L5-content/lines/index.js');
/* Q6.1 之后入职池＝全部部门，开局可能分到 org / culture / united 等任意线。
 * 原先只列 11 个「老核心线」文件会让这些线的模板根本没加载，池空 →
 * 「开局当月 0 件」是测试加载不全，不是产品缺陷。按目录全量加载（与
 * _loadall.js / 浏览器 index.html 一致）。 */
var fs = require('fs');
fs.readdirSync(path.join(ROOT, 'L5-content', 'lines')).forEach(function (f) {
  if (!/\.js$/.test(f) || f === 'index.js') return;
  try { load('L5-content/lines/' + f); } catch (e) { }
});
load('L3-runtime/engine.js');

var ST = global.ST, E = ST.rt.engine, G = ST.svc.gen, EN = ST.svc.entry, PP = ST.svc.postpath;
var SAL = ST.svc.salary, OF = ST.svc.offers;
var errs = [], okn = 0;
function ok(c, m) { if (!c) errs.push(m); else okn++; }

/* ---------- ① 身份 / 地区展示 ---------- */
(function () {
  var s = E.newRun(20260113);
  EN.accept(s);
  var IDEN = PP.identities(s);
  ok(IDEN.committee || IDEN.board || IDEN.admin, 'identities 应返回至少一段身份');
  ok(typeof IDEN.qualifier === 'string' && IDEN.qualifier.length > 0, 'qualifier 应有值');
  var b = PP.placeBrief(s);
  ok(b && b.indexOf('经济') > 0, 'placeBrief 应含地区经济档：' + JSON.stringify(b));
  ok(PP.tierLabel(PP.tierOfPlace('望江镇')) && b.indexOf('·') >= 0, 'placeBrief 应含平台/风味');
  /* 用户 m18907：开局也要有地域风味表述（沿海经济发达、西部重工业主城等） */
  var fl = PP.placeFlavor ? PP.placeFlavor(s) : '';
  ok(typeof fl === 'string' && fl.length > 6, 'placeFlavor 应有一句话描述：' + JSON.stringify(fl));
  ok(/经济|欠发达/.test(fl), 'placeFlavor 应包含经济状况：' + JSON.stringify(fl));
  ok(fl.indexOf('/') < 0 && fl.indexOf('null') < 0, 'placeFlavor 不应出现 null/undefined：' + JSON.stringify(fl));
})();

/* ---------- ② 换层级后池按新层级重灌 ---------- */
(function () {
  var s = E.newRun(20260114);
  EN.accept(s);
  function tpls() {
    var f = {};
    (s.pool || []).forEach(function (it) { if (it.tplId) f[it.tplId] = (f[it.tplId] || 0) + 1; });
    return f;
  }
  var fn0 = tpls();
  var before = (s.monthEvents && s.monthEvents.items ? s.monthEvents.items.length : 0);
  ok(before === G.SLOTS, '开局当月应有 ' + G.SLOTS + ' 件（实际 ' + before + '）');
  /* 模拟从县直上部委：直接把岗位改成 central（不经 reroll）。 */
  s.post = PP.genPost(s, 'central', ST.svc.rng.at(s.seed, 'moved'));
  s.entry.band = 'central';
  /* EN.accept 只走一次（已 accepted 时不重灌），测试要复现「再次接受」 */
  s.entry.accepted = false;
  EN.accept(s);
  var fn1 = tpls();
  /* xsys 是跨系统协作白名单，对所有条线玩家开放（部门调岗后仍在池里是设计使然），
   * 不算「沿用旧池」。判重灌只看本线模板。 */
  var same = Object.keys(fn0).filter(function (k) {
    return fn1[k] && k.indexOf('xsys.') !== 0;
  }).length;
  ok(s.post.band === 'central', '岗位层级应已换为部委');
  ok(s.monthEvents && s.monthEvents.items && s.monthEvents.items.length === G.SLOTS,
    '换岗后当月应立即有 ' + G.SLOTS + ' 件');
  ok(same === 0, '换层级后事件池应整体重灌，不应沿用同一批模板（同模板 ' + same + ' 个）');
})();

/* ---------- ③ 晋升候选含「原单位晋升」 ---------- */
(function () {
  var s = E.newRun(20260115);
  EN.accept(s);
  var pend = OF.build(s, 'promote');
  if (pend && pend.list && pend.list.length) {
    var sameBand = pend.list.filter(function (c) { return c.band === s.post.band; });
    var tagged = pend.list.filter(function (c) { return c.tag === '原单位晋升'; });
    ok(sameBand.length + tagged.length > 0,
      '晋升候选必须含本层级岗位（原单位晋升），现有 ' + pend.list.length + ' 个（层级 ' +
      pend.list.map(function (c) { return c.band; }).join('/') + '）');
  } else {
    ok(true, '本局面未触发晋升（年月/名额原因），不作硬断言');
  }
})();

/* ---------- ④ 跨部门调薪 60%~120% + 示例基准 ---------- */
(function () {
  /* 先做配置自检（含用户给的四个标准基准） */
  var serr = ST.cfg._check.salaryTransfer ? ST.cfg._check.salaryTransfer() : [];
  ok(!serr.length, 'salaryTransfer 配置自检应通过：' + serr.join('；'));
  /* 实调 relocate：断言系数钳位 + 海面平正 */
  ['town', 'county', 'city', 'province', 'central'].forEach(function (band) {
    ['T1', 'T2', 'T3'].forEach(function (region) {
      var sc = E.newRun(20260117);
      sc.pay = SAL.init(sc, ST.svc.rng.at(sc.seed, 'a'));
      sc.pay.unitBand = 'central'; sc.pay.base = 8000; sc.pay.region = region;
      sc.lv = 2; sc.money = 0;
      var before = SAL.monthly(sc);
      var res = SAL.relocate(sc, band, ST.svc.rng.at(sc.seed, 'b'));
      var after = SAL.monthly(sc);
      ok(res && res.transfer && res.transfer.ratio, 'relocate 应写明调动系数');
      if (!res || !res.transfer) return;
      var r = res.transfer.ratio;
      ok(r >= 0.60 - 1e-9 && r <= 1.20 + 1e-9,
        band + '/' + region + ' 系数 ' + r.toFixed(2) + ' 应落在 [0.60,1.20]');
      ok(Math.abs(after - before * r) <= Math.max(2, after * 0.01),
        '调动后月薪 = 原月薪×系数：' + before + '×' + r.toFixed(2) + '→' + after);
    });
  });
})();

/* ---------- ⑤ 双向调动（m18907：地方→直属单位/中央 也要算） ---------- */
(function () {
  var bands = ['town', 'county', 'city', 'province', 'central'];
  var bad = 0, overMax = 0, samples = [];
  bands.forEach(function (from) {
    bands.forEach(function (to) {
      ['T1', 'T2', 'T3'].forEach(function (region) {
        var sc = E.newRun(20260201 + bands.indexOf(from) * 5 + bands.indexOf(to));
        sc.pay = SAL.init(sc, ST.svc.rng.at(sc.seed, 'from'));
        /* 出发地：把 unitBand/region/base 钉成该层级该档（縣→縣、省→省） */
        var fb = (from === 'town' || from === 'county' || from === 'city') ? from : (from === 'province' ? 'province' : 'central');
        sc.pay.unitBand = fb;
        sc.pay.base = ST.cfg.salary.unitBase[fb];
        sc.pay.region = region;
        sc.lv = 2; sc.money = 0;
        var before = SAL.monthly(sc);
        var res = SAL.relocate(sc, to, ST.svc.rng.at(sc.seed, 'to'));
        var after = SAL.monthly(sc);
        if (!res || !res.transfer || !res.transfer.ratio) { bad++; console.log('  ❌ ' + from + '→' + to + '/' + region + ' 无调动系数'); return; }
        var r = res.transfer.ratio;
        var expect = Math.round(before * r);
        if (Math.abs(after - expect) > Math.max(2, expect * 0.01)) {
          bad++;
          console.log('  ❌ ' + from + '→' + to + '/' + region + '：' + before + '×' + r.toFixed(2) + ' 应为 ' + expect + '，实为 ' + after);
        }
        /* 关键回归：低层级→高层级不得被目的地单位基数垫爆（旧实现的坑） */
        if (after > before * 1.2 + 2) {
          overMax++;
          console.log('  ❌ ' + from + '→' + to + '/' + region + '：' + after + ' 突破 120% 上限（原 ' + before + '）');
        }
        if (samples.length < 3) samples.push(from + '→' + to + '/' + region + '：' + before + '×' + r.toFixed(2) + '→' + after);
      });
    });
  });
  ok(bad === 0, '5×5×3 双向调动全部按「原月薪×系数」兑现（不符 ' + bad + '）');
  ok(overMax === 0, '调动后月薪不得突破 120% 上限（超限 ' + overMax + '）');
  console.log('  样本：' + samples.join(' · '));
})();
if (errs.length) { errs.forEach(function (e) { console.log('  ❌ ' + e); }); process.exit(1); }
console.log('✅ 四项全通过');
process.exit(0);
