#!/usr/bin/env node
'use strict';
/* ============================================================================
 * _dev/eventsupplytest.js —— 事件供给回归（新引擎席位容量口径）
 * ----------------------------------------------------------------------------
 * 旧口径「每月固定 8 件」（G.SLOTS）随旧供给引擎整体退役，本测试不再引用。
 * 新架构的月度件数由座位画像决定：画像声明 inboxSize（几选几档位——科员 5、
 * 内设副职 6、部门主官 6、班子正职 8），当月议程装满该档位，再加一件运行
 * 简报（阅知不占亲办名额）。本测试测的就是这条机制，而不是任何写死常量：
 *   1. 非突发月件数 === 该座位画像的议程容量 + 1（多的一件是运行简报）；
 *   2. 容量三口径一致：s.monthEvents.inboxSize === MC.attentionState(core).inboxSize
 *      === 画像档位 inboxSize === MC.PICK_SPECS[画像档位].inbox；亲办额度
 *      attentionState.budget === 画像 quota；
 *   3. 同一画像下件数逐月恒定；换座位（科员/副职/部门主官/班子正职）件数随
 *      画像变化，旧引擎「固定 8 件」的口径已不成立；
 *   4. 突发件走独立弹窗通道：不进 agenda.matterIds、不占亲办名额、不计入容量，
 *      突发月不计入件数基线；
 *   5. uid 唯一、无空白月。
 * 玩家与岗位一律由引擎生成：E.newRun + entry.accept + postpath.candidate 选岗。
 *
 * 用法：node _dev/eventsupplytest.js
 * ========================================================================== */

var assert = require('node:assert/strict');

var NSEEDS = 30, NMONTHS = 18;
var checks = 0;
function ok(v, msg) { assert.ok(v, msg); checks++; }
function eq(a, b, msg) { assert.deepStrictEqual(a, b, msg); checks++; }

/* 座位档位表：岗位由引擎抽（postpath.candidate），这里只声明想坐哪一档。 */
var SEATS = [
  { label: '科员（开局默认）', post: null },
  { label: '县长（班子正职）', post: { band: 'county', lv: 3, sys: 'gov', kind: 'chief', dept: '县政府办公室', title: '县长' } },
  { label: '副县长（内设副职）', post: { band: 'county', lv: 2, sys: 'gov', kind: 'deputy', dept: '县政府办公室', title: '副县长' } },
  { label: '县委办公室主任（部门主官）', post: { band: 'county', lv: 3, sys: 'party', kind: 'chief', dept: '县委办公室', title: '办公室主任' } },
  { label: '市局副局长（部门副职）', post: { band: 'city', lv: 4, sys: 'gov', kind: 'deputy', dept: '市市场监督管理局', title: '副局长' } }
];

function run() {
  var loaded = require('./_loadbrowser.js')({ skipBoot: true });
  var ST = loaded.ST;
  ok(ST && ST.svc && ST.svc.gen && ST.svc.matterCore, '新核心与供给入口已就位');
  eq(loaded.bad, [], '真实脚本顺序加载无错误（skipBoot 跳过 DOM 启动器）');
  eq(ST.content.all().length, 0, '旧模板语料已清零：供给只走新 Matter 议程，没有旧事件池');
  eq(typeof ST.svc.gen.SLOTS, 'undefined', '旧供给引擎的 SLOTS 常量已退役');
  eq(typeof ST.svc.linkage, 'undefined', '旧联动服务 linkage 已退役');
  eq(Object.keys(ST.svc.pool || {}).join(','), 'monthIndex',
    '旧事件池 pool 只剩月份索引，供给配额等旧接口已退役');

  var E = ST.rt.engine, G = ST.svc.gen, MC = ST.svc.matterCore, PP = ST.svc.postpath;

  /* 建局：引擎生成玩家与岗位。 */
  function newRun(seed, seat) {
    var s = E.newRun(seed);
    ST.svc.entry.accept(s);
    if (seat.post) {
      s.post = PP.candidate(s, ST.svc.rng.at(seed, 'seat-' + seat.label), seat.post);
      if (ST.svc.office && ST.svc.office.recordPost) ST.svc.office.recordPost(s, true);
      /* 换座位后按新画像重建当月议程，否则当月仍是旧座位的容量。 */
      G.monthly(s);
    }
    return s;
  }

  var months = 0, incidentMonths = 0, requiredMonths = 0;
  var capTally = {}, countTally = {}, profCounts = {}, profCaps = {};
  var seatLabel = {};
  var t0 = Date.now();

  for (var sd = 1; sd <= NSEEDS; sd++) {
    var seed = sd * 7919 + 13;
    var seat = SEATS[(sd - 1) % SEATS.length];
    seatLabel[seat.label] = (seatLabel[seat.label] || 0) + 1;
    var s = newRun(seed, seat);

    for (var mi = 0; mi < NMONTHS; mi++) {
      if (!s.monthEvents || !s.monthEvents.items) G.monthly(s);
      var me = s.monthEvents, items = me.items || [];
      var at = 'seed' + seed + '（' + seat.label + '）第' + (mi + 1) + '月';
      var profile = MC.profileForState(s);
      var att = MC.attentionState(s.core2);
      var agenda = s.core2.agenda || {};
      var cap = me.inboxSize;
      months++;

      /* 1. 无空白月 + uid 唯一 + uid 走新核心命名 */
      ok(items.length > 0, at + '：当月清单不为空（无空白月）');
      var uids = items.map(function (x) { return x.uid; });
      ok(new Set(uids).size === uids.length, at + '：事项 uid 唯一');
      ok(uids.every(function (u) { return String(u).indexOf('core2:') === 0; }),
        at + '：事项 uid 全部是新核心 core2: 命名');

      /* 2. 容量三口径一致：清单口径 / 注意力口径 / 画像档位口径 */
      eq(me.inboxSize, att.inboxSize, at + '：清单口径与注意力口径的收件箱容量一致');
      eq(att.inboxSize, profile.inboxSize, at + '：容量等于该座位画像声明的收件箱档位');
      ok(profile.pickTier && MC.PICK_SPECS[profile.pickTier],
        at + '：画像有可查的几选几档位（' + (profile.pickTier || '无') + '）');
      eq(att.inboxSize, MC.PICK_SPECS[profile.pickTier].inbox,
        at + '：容量等于该档位在 PICK_SPECS 里的箱位（几选几档位是真源）');
      eq(att.budget, profile.pickQuota, at + '：亲办额度等于画像档位配额（几选几）');

      /* 3. 非突发件数 === 容量 + 1（多的一件是运行简报） */
      var nonInc = items.filter(function (x) { return !x.incident; });
      var briefs = items.filter(function (x) { return x.tplId === 'core2.briefing'; });
      eq(nonInc.length, cap + 1, at + '：非突发件数等于议程容量 + 1（多的一件是运行简报）');
      eq(briefs.length, 1, at + '：多出的那一件确为运行简报（阅知不占亲办名额）');
      eq(agenda.matterIds.length, cap, at + '：当月议程装满该容量的普通事项');

      /* 4. 突发件走独立通道：不进普通议程、不占亲办名额、不计入容量 */
      var incs = items.filter(function (x) { return x.incident; });
      if (incs.length) {
        incidentMonths++;
        incs.forEach(function (x) {
          ok((agenda.matterIds || []).indexOf(String(x.uid).slice(6)) < 0,
            at + '：突发件不进普通议程（单独弹窗）');
          ok((agenda.incidentIds || []).indexOf(String(x.uid).slice(6)) >= 0,
            at + '：突发件登记在突发队列');
          eq(x.attentionCost, 0, at + '：突发件不占亲办名额');
        });
      }

      /* 5. 画像与容量逐月记账（稳定性在末尾汇总断言） */
      if (!profCounts[profile.id]) { profCounts[profile.id] = {}; profCaps[profile.id] = {}; }
      profCounts[profile.id][nonInc.length] = true;
      profCaps[profile.id][cap] = true;
      capTally[cap] = (capTally[cap] || 0) + 1;
      countTally[nonInc.length] = (countTally[nonInc.length] || 0) + 1;

      if (MC.requiredBlocking(s.core2).length) requiredMonths++;

      /* 玩家操作：按引擎推荐档批量办件，再进月。 */
      ST.view.events.autoPlay(s, 'good');
      if (s.over) break;
      E.nextMonth(s);
    }
  }
  var secs = ((Date.now() - t0) / 1000).toFixed(2);

  /* 6. 稳定性：同一画像下件数逐月恒定，且恒等于该画像容量 + 1 */
  var profIds = Object.keys(profCounts);
  ok(profIds.length >= 10, '本轮覆盖了多个座位画像（' + profIds.length + ' 个）');
  profIds.forEach(function (pid) {
    var counts = Object.keys(profCounts[pid]).map(Number);
    var caps = Object.keys(profCaps[pid]).map(Number);
    eq(counts.length, 1, '画像 ' + pid + ' 的月度件数逐月恒定');
    eq(caps.length, 1, '画像 ' + pid + ' 的议程容量逐月恒定');
    eq(counts[0], caps[0] + 1, '画像 ' + pid + ' 的件数恒等于其议程容量 + 1');
  });

  /* 7. 件数随座位画像变化：旧引擎「每月固定 8 件」已不成立 */
  var capValues = Object.keys(capTally).map(Number);
  ok(capValues.length >= 3, '本轮覆盖到多个容量档位（' + capValues.join('/') + '）');
  ok(new Set(Object.keys(countTally).map(Number)).size >= 3,
    '月度件数随座位画像变化，不是任何固定值');
  ok(capValues.every(function (c) { return MC.PICK_SPECS.staff.inbox === c ||
    MC.PICK_SPECS['inner-deputy'].inbox === c || MC.PICK_SPECS.chief.inbox === c ||
    MC.PICK_SPECS['team-chief'].inbox === c; }), '观测到的容量都落在几选几档位表内');
  eq(months, NSEEDS * NMONTHS, '仿真覆盖 ' + NSEEDS + ' 种子 × ' + NMONTHS + ' 月');
  ok(incidentMonths >= 1, '本轮覆盖到突发月（突发不占容量的断言才有意义）：' + incidentMonths + ' 个月');
  ok(months === NSEEDS * NMONTHS && profIds.length > 0,
    '全程逐月校验过无空白月与 uid 唯一（每月各一条断言）');

  console.log('加载脚本数=' + loaded.count + ' 失败=' + loaded.bad.length +
    '  画像=' + profIds.length + '  容量分布=' + JSON.stringify(capTally) +
    '  件数分布=' + JSON.stringify(countTally));
  console.log('座位档位分布=' + JSON.stringify(seatLabel) +
    '  突发月=' + incidentMonths + '  必办月=' + requiredMonths +
    '  仿真 ' + NSEEDS + ' 种子 × ' + NMONTHS + ' 月，耗时 ' + secs + 's');
  console.log(checks + '/' + checks + ' PASS：新架构月度件数＝座位画像议程容量+1（容量三口径一致，突发不计入，uid 唯一、无空白月）');
}

try {
  run();
} catch (e) {
  console.error('FAIL：' + (e && e.message ? e.message : e));
  process.exit(1);
}
process.exit(0);
