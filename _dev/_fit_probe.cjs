'use strict';
/* 单卡准入诊断：正职状态下 harvest 卡为何不可选 */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, I = ST.svc.inst, P = ST.svc.pool;
var s = E.newRun(20261222, {});
ST.svc.entry.accept(s);
/* 快进：直接抬到 lv4 正职（县委政研室），与探针观测一致 */
s.lv = 4; s.post.lv = 4; s.post.kind = 'chief'; s.post.title = '主任';
var cards = ST.content.templates.filter(function (t) { return t.id === 'project.reserve.county'; });
console.log('卡存在=' + (cards.length === 1));
var t = cards[0];
console.log('crossLine=' + t.crossLine + ' phase=' + t.phase + ' bandGate=' + JSON.stringify(t.bandGate));
console.log('gateOf(4)=' + JSON.stringify(I.gateOf(4)));
console.log('lineOf=' + I.lineOf(s) + ' roleOf=' + I.roleOf(s));
var ok = I.authorized(s, t, 'pool');
console.log('authorized(pool)=' + ok);
/* 逐条闸门手查 */
var line = I.lineOf(s), tl = t.line, owner = t.ownerLine;
console.log('tl=' + tl + ' owner=' + owner + ' bandOf=' + I.bandOf(s));
console.log('sysGate=' + JSON.stringify(t.sysGate) + ' sysCls=' + I.sysClsOf(s));
if (t.sysGate && t.sysGate.indexOf(I.sysClsOf(s)) < 0) console.log('→ 卡在 sysGate');
console.log('fitGate=' + I.fitGate(t, null, s));
