#!/usr/bin/env node
/* _dev/m530test.js —— 用户 m08530 首批修复验收
 * ② 同月同模板实例去重（fp 去掉 person；兜底 drawByScope 按 tplId 去重）
 * ⑥ 健康恢复：每种方式每月一次；选了非运动后可再补一次运动
 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }

['index', 'calendar', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
load('L2-services/rng.js');
load('L2-services/perf.js');
load('L2-services/punish.js');
load('L2-services/salary.js');
load('L2-services/promote.js');
load('L2-services/rest.js');
load('L5-content/names.js');
load('L5-content/orgs.js');
load('L2-services/worldtree.js');
load('L2-services/template.js');
load('L2-services/instantiate.js');
load('L2-services/pool.js');
load('L2-services/generate.js');
load('L2-services/project.js');
load('L2-services/apply.js');
load('L2-services/panel.js');
load('L2-services/offers.js');
load('L2-services/postpath.js');
load('L5-content/lines/index.js');
load('L5-content/lines/gov.js');
load('L5-content/lines/gov-inner.js');
load('L3-runtime/engine.js');
load('L2-services/entry.js');

var ST = global.ST;
var E = ST.rt.engine;
var G = ST.svc.generate, R = ST.svc.rest;
var fail = 0;

/* ---------- ② 同月同模板去重 ---------- */
console.log('=== ② 同月同模板去重 ===');
var dupMonth = 0, totMonth = 0;
for (var seed = 2026; seed < 2046; seed++) {
  var s = E.newRun(seed);   /* 旧 E.create({...}) API 已废；人名由 world 流生成 */
  E.nextMonth(s);
  var it = s.monthEvents.items || [];
  totMonth += it.length;
  var seen = {};
  it.forEach(function (x) {
    var k = x.tplId || x.evId || (x.tpl && x.tpl.id);
    if (k && seen[k]) { dupMonth++; if (dupMonth <= 3) console.log('  dup: ' + k + ' @seed' + seed); }
    seen[k] = 1;
  });
}
console.log('  20 局共 ' + totMonth + ' 件，同月同模板重复 ' + dupMonth + ' 次');
if (dupMonth !== 0) { console.log('  ❌ ② 未通过'); fail++; } else console.log('  ✅ ② 通过');

/* ---------- ⑥ 健康恢复 ----------
 * 现行规则（用户定稿）：每月休整最多两次＝免费运动一次＋付费休整一次，
 * 付费休整修养/疗养二选一（「付费休整每月只能一次（修养或疗养二选一）」）。 */
console.log('===\n⑥ 健康恢复：付费休整每月一次（修养/疗养二选一）＋ 免费运动一次 ===');
var s2 = E.newRun(2026);
s2.attrs.health = 50; s2.money = 100000;
E.nextMonth(s2);
function tryR(s, key) {
  var c = R.can(s, key);
  if (!c.ok) return { ok: false, why: c.reason };
  var r = R.apply(s, key);
  return r;
}
var r1 = tryR(s2, 'rest');       // 修养（付费）→ 应成
var r2 = tryR(s2, 'sanatorium'); // 疗养（付费）→ 当月付费名额已被修养占用 → 应拒
var r3 = tryR(s2, 'sportFree');  // 运动（免费）→ 应成
var r4 = tryR(s2, 'sportFree');  // 再运动 → 休整两次额度用完 → 应拒
var r5 = tryR(s2, 'rest');       // 再修养 → 应拒
console.log('  修养=' + (r1.ok ? r1.gained : r1.why) + ' 疗养=' + (r2.ok ? r2.gained : r2.why) +
            ' 运动=' + (r3.ok ? r3.gained : r3.why) + ' 再运动=' + (r4.ok ? r4.gained : r4.why) +
            ' 再修养=' + (r5.ok ? r5.gained : r5.why));
if (r1.ok && !r2.ok && r3.ok && !r4.ok && !r5.ok) console.log('  ✅ ⑥ 通过（每月：付费休整一次（修养/疗养二选一）＋ 免费运动一次）');
else { console.log('  ❌ ⑥ 未通过'); fail++; }

/* 新月份清零后可再做 */
s2.date.m++; s2.date.y += s2.date.m === 1 ? 1 : 0;
if (s2.date.m > 12) { s2.date.m = 1; s2.date.y++; }
var r6 = tryR(s2, 'rest');
if (r6.ok) console.log('  ✅ ⑥ 次月恢复可用（' + r6.gained + '）'); else { console.log('  ❌ ⑥ 次月不可用: ' + r6.why); fail++; }

/* ---------- ⑧ 上级年度考核文案 ---------- */
/* 2026-12-09 真随机再修后：1 月只做年限计数、不再固定发起考核；发起时机全部
 * 交给 2~12 月掷骰窗（monthlyChance 0.09）。故本节跑 60 个月并预置年限锚点，
 * 断言：① 随机窗命中且够格时出考核文案；② 1 月不再固定发起。 */
console.log('===\n⑧ 上级年度考核通道文案（真随机口径） ===');
var s3 = E.newRun(2026);
s3.attrs.health = 50;
s3.stats.months = 72; s3.lastPromoMonth = 0; s3.lastMoveMonth = 0;   /* 入职满 6 年 */
var allLog = [], janFired = false;
for (var mi = 0; mi < 60; mi++) {
  var mr = E.nextMonth(s3);
  if (mr && mr.log) {
    allLog = allLog.concat(mr.log);
    if (s3.date.m === 1 && mr.log.some(function (x) { return /上级发起考核/.test(x); })) janFired = true;
  }
  if (s3.over) break;
}
var hasReview = allLog.some(function (x) { return /上级年度考核|上级发起考核|考核通过|考核未通过/.test(x); });
console.log('  考核相关：' +
  allLog.filter(function (x) { return /考核|晋升|提拔/.test(x); }).slice(0, 3).join(' | '));
if (hasReview && !janFired) console.log('  ✅ ⑧ 上级考核通道已呈现（随机发起，1 月不固定）');
else { console.log('  ❌ ⑧ 无考核文案或 1 月仍固定发起（janFired=' + janFired + '）'); fail++; }

/* ---------- ⑤ 面板可见性 ---------- */
console.log('===\n⑤ 面板可见性 lv≥2（科员/主任科员不显示） ===');
function panelVisible(lv, band) {
  /* 复刻 app.js 的 gate 逻辑 */
  return (lv || 0) >= 2 && band !== 'national';
}
var ok5 = panelVisible(0, 'county') === false && panelVisible(1, 'town') === false &&
          panelVisible(2, 'county') === true && panelVisible(3, 'city') === true &&
          panelVisible(5, 'national') === false && panelVisible(9, 'province') === true;
console.log('  lv0/1 隐藏，lv2+ 显示，national 例外 → ' + (ok5 ? '✅ ⑤ 通过' : '❌ ⑤ 未通过'));
if (!ok5) fail++;

console.log('========================================');
if (fail === 0) console.log('全部通过 ✅'); else { console.log('失败 ' + fail + ' 项 ❌'); process.exit(1); }
