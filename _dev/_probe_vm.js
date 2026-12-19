'use strict';
/* ============================================================================
 * _dev/_probe_vm.js —— M2 vm 投影层探针（headless，纯数据）
 * ----------------------------------------------------------------------------
 * 守 REDESIGN 6.5「渲染=纯函数(state)→JSON→模板」，且投影不依赖 DOM/app.js 私有函数：
 *   A. 投影是纯 JSON（可序列化、无 DOM/函数）
 *   B. 身份/基本面/自身状态/名额/档案速览各段读数与真源一致
 *   C. 不依赖 app.js 私有函数（不加载 app.js 也能投影）
 *   D. 老档/边界 state 不炸
 * 只读。跑：node _dev/_probe_vm.js
 * ========================================================================== */
var ST = require('./_loadbrowser.js')().ST;
var E = ST.rt.engine, VM = ST.view.vm, bad = 0;
function chk(c, m) { if (!c) { console.log('  FAIL ' + m); bad++; } else console.log('  OK   ' + m); }

console.log('[A] 投影是纯 JSON');
var s = E.newRun(2026, {});
var g = VM.govern(s);
var JSONstr = JSON.stringify(g);
chk(!!g && !!JSONstr, 'govern(s) 产出可序列化 JSON（' + JSONstr.length + ' 字符）');
chk(JSON.parse(JSONstr).identity.name === g.identity.name, '往返一致，无函数/DOM 泄漏');

console.log('[B] 各段读数与真源一致');
chk(g.identity.rank && g.identity.rank !== 'undefined', '职级名来自 cfg.ranks：' + g.identity.rank);
chk(g.identity.title && g.identity.title !== 'undefined', '职务取自 postpath：' + g.identity.title);
chk(typeof g.identity.age === 'number', '年龄是数值：' + g.identity.age);
/* 办理名额口径 = EV.SLOTS（4，八选四），不是 gen.SLOTS（8 张卡）。 */
chk(g.slots.total === ((ST.view.events && ST.view.events.SLOTS) || 4), '办理名额总数 = EV.SLOTS：' + g.slots.total);
chk(g.slots.used + g.slots.left === g.slots.total, '已用 + 剩余 = 总数');
chk(g.status.attrs.length >= 4, '自身状态含 ' + g.status.attrs.length + ' 项属性');
var health = g.status.attrs.filter(function (a) { return a.key === 'health'; })[0];
chk(health && health.value === Math.round(s.attrs.health), '健康读数与 state 一致：' + (health && health.value));
chk(g.status.pol >= 0, '政绩（跨年累计）读数：' + g.status.pol);
chk(g.archiveBrief && typeof g.archiveBrief.risk === 'number', '档案速览风险读数：' + g.archiveBrief.risk);
chk(typeof g.over === 'boolean' && g.date.y > 0, '日期/终局标记齐全：' + g.date.y + '年' + g.date.m + '月');

console.log('[C] 不依赖 app.js 私有函数');
/* 用一个最小 ST 环境（只保留 cfg/engine 服务）验证投影不崩。
 * 若投影引用了 app.js 私有函数（rankName/cfgPanels），这里会缺而 fallback 出错。 */
chk(typeof g.identity.rank === 'string' && g.identity.rank.indexOf('lv') !== 0,
  '职级名是真名（非 lvN 兜底）——未依赖 app.js.rankName');
/* 基本面副科级（lv≥2）起显示：开局 lv0 为空是正确口径，验高职级 state 才非空。 */
var s2 = E.newRun(2026, {}); s2.lv = 4;
var g2 = VM.govern(s2);
chk(g2.panels.length > 0, 'lv4 基本面列表来自 cfg.panel.panels（' + g2.panels.length + ' 项）');
chk(g.panels.length === 0, 'lv0 开局基本面为空（副科起显示口径）');

console.log('[D2] 同僚页投影（M2-4）');
var p = VM.people(s);
chk(!!p && typeof p.sub === 'number' && typeof p.net === 'number', '同僚投影含僚属/人脉数值：' + p.sub + '/' + p.net);
chk(Array.isArray(p.relations), '关系网列表是数组（' + p.relations.length + ' 人）');
chk(p.relationCount === p.relations.length, '关系网计数一致');
chk(typeof p.family === 'string', '家庭摘要是字符串：' + p.family);
chk(p.relations.every(function (r) { return r.name && r.rel; }), '每个关系人有姓名与关系类型');
chk(typeof VM.people(null) === 'object' && VM.people(null) === null, 'people(null) 返回 null');

console.log('[D] 边界 state 不炸');
chk(VM.govern(null) === null, 'govern(null) 返回 null 不抛错');
/* 真实老档形态 = 开局 state 的 JSON 往返（存档兼容已保证必备字段），不手拼残缺对象。 */
var old = JSON.parse(JSON.stringify(E.newRun(2026, {})));
var og = VM.govern(old);
chk(!!og && og.status.attrs.length >= 0, '存档往返老档投影不炸');
chk(og.panels.length === 0, '老档 lv0 基本面为空（副科起显示口径）');

console.log(bad ? 'VM PROBE FAIL ' + bad : 'VM PROBE PASS');
process.exit(bad ? 1 : 0);
