#!/usr/bin/env node
/* _dev/perftest.js —— 年度绩效结算单元测试
 * ----------------------------------------------------------------------------
 * 口径来源（4.1，用户 m01617 定稿）：每办成一件事按档位记分
 *   不合格 0 / 合格 6 / 良好 8 / 优秀 10，年度绩效 = 平均档位分 × 10（0~100）。
 * 2026-12-23 改造：原先只打印期望值、从不判定成败（等于没测），
 *   现在改为真断言；同时删掉随旧供给引擎退役的 settle/scale/slot/matrix/chain。
 */
'use strict';
var assert = require('node:assert/strict');
global.window = global;
require('../L0-config/index.js'); require('../L0-config/score.js');
require('../L0-config/ranks.js'); require('../L0-config/panel.js');
require('../L0-config/move.js'); require('../L0-config/powers.js');
require('../L1-model/state.js'); require('../L2-services/rng.js');
require('../L2-services/perf.js'); require('../L2-services/punish.js');
var ST = global.ST;
var PF = ST.svc.perf, PUN = ST.svc.punish;
var checks = 0;
function eq(a, b, m) { assert.deepStrictEqual(a, b, m); checks++; }
function ok(v, m) { assert.ok(v, m); checks++; }

function fresh() { return ST.model.create(1, {}); }

/* ① 用户算例：2 合格 / 5 良好 / 3 优秀 → (2×6+5×8+3×10)/10 = 82 分（良好档） */
var s = fresh();
PF.resetYear(s);
for (var i = 0; i < 2; i++) PF.addTier(s, 'pass');
for (i = 0; i < 5; i++) PF.addTier(s, 'good');
for (i = 0; i < 3; i++) PF.addTier(s, 'great');
var r = PF.yearScore(s, 1);
eq(r.score, 82, '用户算例 2合格/5良好/3优秀 = 82 分');
eq(r.band, 'good', '82 分落在良好档');
eq(r.parts.count, 10, '年度绩效按已办事件件数平均');
eq(r.rawScore, 82, '无处分时原始分不被压低');

/* ② 全档极值：全优秀满分、全不合格归零 */
s = fresh(); PF.resetYear(s);
for (i = 0; i < 36; i++) PF.addTier(s, 'great');
r = PF.yearScore(s, 1);
eq(r.score, 100, '全年 36 件优秀 = 100 分');
eq(r.band, 'excellent', '满分落在优秀档');
s = fresh(); PF.resetYear(s);
for (i = 0; i < 36; i++) PF.addTier(s, 'poor');
r = PF.yearScore(s, 1);
eq(r.score, 0, '全年 36 件不合格 = 0 分');
eq(r.band, 'fail', '0 分落在不合格档');

/* ③ 全合格：平均 6 分 → 60 分，落合格档 */
s = fresh(); PF.resetYear(s);
for (i = 0; i < 36; i++) PF.addTier(s, 'pass');
r = PF.yearScore(s, 1);
eq(r.score, 60, '全年 36 件合格 = 60 分');
eq(r.band, 'pass', '60 分落合格档');

/* ④ 一年没办任何事：按 emptyScore 口径回退，而不是 0 分判死刑 */
s = fresh(); PF.resetYear(s);
r = PF.yearScore(s, 1);
eq(r.score, 60, '一件没办按 emptyScore 回退 60 分');
eq(r.band, 'pass', '回退分落合格档');

/* ⑤ 规模权重只做轻微区分（0.95~1.15），不因事件大小压垮绩效 */
s = fresh(); PF.resetYear(s);
var small = PF.addTier(s, 'great', 0.5), big = PF.addTier(s, 'great', 2.5);
ok(small > 0 && small < big, '大事件档位分高于小事件');
ok(Math.abs(small / 10 - 0.95) < 1e-9, 'size=0.5 的权重为 0.95');
ok(Math.abs(big / 10 - 1.15) < 1e-9, 'size=2.5 的权重为 1.15');
ok(big / small < 1.25, '规模造成的分差不超过 25%');

/* ⑥ 分档边界（左闭右开） */
eq(PF.band(0), 'fail', '0 分 → 不合格');
eq(PF.band(49), 'fail', '49 分 → 不合格');
eq(PF.band(50), 'pass', '50 分 → 合格');
eq(PF.band(69), 'pass', '69 分 → 合格');
eq(PF.band(70), 'good', '70 分 → 良好');
eq(PF.band(89), 'good', '89 分 → 良好');
eq(PF.band(90), 'excellent', '90 分 → 优秀');
eq(PF.band(100), 'excellent', '100 分 → 优秀');

/* ⑦ 处分当年封顶：原始分保留，结算分被压到档位上限 */
for (const [key, cap] of [['warn', 89], ['demerit', 69]]) {
  const p = fresh();
  p.date = { y: 4, m: 12 };
  PF.resetYear(p);
  for (let k = 0; k < 48; k++) PF.addTier(p, 'great', 1);
  PUN.add(p, key);
  const res = PF.yearScore(p, 4);
  eq(res.rawScore, 100, key + ' 当年原始分仍是 100');
  eq(res.score, cap, key + ' 当年绩效被封顶到 ' + cap);
  ok(res.score < res.rawScore, key + ' 封顶确实压低了结算分');
}

console.log(checks + '/' + checks + ' PASS：年度绩效结算口径（算例/极值/回退/规模/分档/处分封顶）');
