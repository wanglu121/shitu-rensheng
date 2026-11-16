/* _probe_branch.js —— 分支叙事探针（2026-11-17 用户口径：恶化/衍生/项目链要「变」）
 * 验证：
 *  A 原事件恶化预警句按来源分化（people 舆情 / own 问责 / cross 协调 / bureau 内部）
 *  B 衍生事件正文三段式：前情 → 升级态势（按来源）→ derive 模板正文
 *  C 项目链：init 选项 next=recheck → build 走「重新核算」稳妥线；next=risky → build 走「推进快问题暴露」冒进线
 *  D 竞争链：p.compete → init「两家单位都要牵头」，选 bid → build「进入比选」
 */
'use strict';
var LOADED = require('./_loadbrowser.js')();
var ST = LOADED.ST;
if (!ST || !ST.svc || !ST.svc.gen) { console.error('加载失败：', LOADED.bad); process.exit(2); }
var E = ST.rt.engine, G = ST.svc.gen, EN = ST.svc.entry, PJ = ST.svc.project;
var fails = 0;
function ok(c, m) { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) fails++; }

/* ---------- A：恶化预警句按来源分化 ---------- */
(function () {
  console.log('[A] 恶化预警句按来源分化');
  var all = ST.content.all();
  var bySrc = { people: null, own: null, cross: null, bureau: null };
  all.forEach(function (t) {
    if (t.variants || t.source === 'incident' || t.source === 'key') return;
    if ((t.line || 'gov') === 'derive') return;
    if (bySrc[t.source] === null) bySrc[t.source] = t;
  });
  Object.keys(bySrc).forEach(function (src) {
    var t = bySrc[src];
    if (!t) { ok(false, src + '：找不到样本模板'); return; }
    var s = E.newRun(4100 + src.length);
    EN.accept(s);
    s.lv = 3;
    s.pool = [{ uid: 'tX', tplId: t.id, fp: '', born: { y: s.date.y, m: s.date.m }, decay: 9, esc: 0 }];
    s.monthEvents = { y: s.date.y, m: s.date.m, items: [{ uid: 'tX', tplId: t.id }], done: [], incidentQueue: [] };
    var ins = G.byUid(s, 'tX');
    var tail = (ins.body || '').split('\n').filter(Boolean).pop() || '';
    console.log('    ' + src + '（' + t.id + '）：' + tail.slice(0, 46) + '…');
    ok(!!ins.escPath, src + '：实例带 escPath 标签');
    ok(tail.length > 10 && tail.indexOf('各方都在等一个结果') < 0, src + '：升级句已按来源定制（非旧通用句）');
  });
  var marks = Object.keys(bySrc).map(function (src) {
    return G.escPathOf(src).label;
  }).join('/');
  console.log('    四类路径：' + marks);
  ok(G.escPathOf('people').label === '舆情化' && G.escPathOf('own').label === '问责整改' &&
     G.escPathOf('cross').label === '协调破裂' && G.escPathOf('bureau').label === '内部松动',
    '四类升级路径标签正确');
})();

/* ---------- B：衍生事件正文三段式 ---------- */
(function () {
  console.log('[B] 衍生事件正文三段式');
  var s = E.newRun(4200);
  EN.accept(s);
  s.lv = 1; /* drv.C1.a 是科员位模板 */
  s.monthEvents = {
    y: s.date.y, m: s.date.m, done: [], incidentQueue: [],
    items: [{ uid: 'd1', tplId: 'drv.C1.a', derived: true, required: true,
      origin: '测试·村道积水点整治', originSource: 'people', originSubject: '张三',
      originUid: 'tX', skipMonths: 8 }]
  };
  var d = G.byUid(s, 'd1');
  var paras = (d.body || '').split('\n').filter(Boolean);
  console.log('    段1：' + paras[0]);
  console.log('    段2：' + (paras[1] || '').slice(0, 40) + '…');
  ok(paras.length >= 3, '正文至少三段（前情/升级态势/后果处置）');
  ok(paras[0].indexOf('前情') >= 0 && paras[0].indexOf('拖了8个月') >= 0, '前情段带拖期月数');
  ok((paras[1] || '').indexOf('舆情') >= 0 || (paras[1] || '').indexOf('社交平台') >= 0,
    'people 来源的升级态势段是舆情化内容');
  ok(!!d.originSubject, '衍生实例带 originSubject 要素');
})();

/* ---------- C：项目链选择驱动分支 ---------- */
(function () {
  console.log('[C] 项目链：init 选择决定 build 变体');
  /* 稳妥线：init 选 great（recheck）→ build 应是「重新核算后再报」 */
  var s1 = E.newRun(4301); EN.accept(s1); s1.lv = 5;
  var p1 = PJ.start(s1, { name: '测试产业园', size: 1.5, line: 'miit', cluster: 'commerce_soe', place: '临江' });
  p1.compete = false;
  var i0 = PJ.makeInstance(s1, p1);
  ok(!!i0.opts[0].next, 'init 选项带 next 分支键');
  PJ.settle(s1, i0.uid, 'great', { next: 'recheck', text: i0.opts[0].text });
  var i1 = PJ.makeInstance(s1, p1);
  console.log('    recheck → ' + i1.title);
  ok(i1.title.indexOf('重新核算') >= 0, '选「退回重做测算」→ 下一阶段是「重新核算后的方案再上会」');
  PJ.settle(s1, i1.uid, 'great', { next: 'solid', text: i1.opts[0].text });
  var i2 = PJ.makeInstance(s1, p1);
  console.log('    solid → ' + i2.title);
  ok(i2.title.indexOf('一次通过') >= 0, '建设期稳妥 → 建成阶段「验收一次通过」');

  /* 冒进线：init 选 poor（risky）→ build 应是「推进快问题暴露」 */
  var s2 = E.newRun(4302); EN.accept(s2); s2.lv = 5;
  var p2 = PJ.start(s2, { name: '测试产业园', size: 1.5, line: 'miit', cluster: 'commerce_soe', place: '临江' });
  p2.compete = false;
  var q0 = PJ.makeInstance(s2, p2);
  PJ.settle(s2, q0.uid, 'poor', { next: 'risky', text: q0.opts[3].text });
  var q1 = PJ.makeInstance(s2, p2);
  console.log('    risky → ' + q1.title);
  ok(q1.title.indexOf('问题也在暴露') >= 0 || q1.title.indexOf('超支') >= 0 || q1.title.indexOf('窟窿') >= 0,
    '选「按上报的数立」→ 下一阶段是「推进快，问题暴露」');
  PJ.settle(s2, q1.uid, 'poor', { next: 'strain', text: q1.opts[3].text });
  var q2 = PJ.makeInstance(s2, p2);
  console.log('    strain → ' + q2.title);
  ok(q2.title.indexOf('旧账') >= 0 || q2.title.indexOf('对不上') >= 0,
    '建设期冒进 → 建成阶段「验收卡在旧账上」');
  /* settled 里记录了 next */
  ok(p2.settled[0].next === 'risky' && p2.settled[1].next === 'strain', 'settle 记录每阶段所选分支');
})();

/* ---------- D：竞争链 ---------- */
(function () {
  console.log('[D] 竞争链（两家单位抢牵头）');
  var s3 = E.newRun(4400); EN.accept(s3); s3.lv = 5;
  var r = PJ.start(s3, { name: '测试物流园', size: 2.0, line: 'dev', cluster: 'commerce_soe', place: '临江' });
  r.compete = true;
  var r0 = PJ.makeInstance(s3, r);
  console.log('    init → ' + r0.title);
  ok(r0.title.indexOf('两家单位') >= 0, '竞争项目 init =「两家单位都要牵头」');
  ok(r0.opts[0].next === 'bid', '比选选项带 next=bid');
  PJ.settle(s3, r0.uid, 'great', { next: 'bid', text: r0.opts[0].text });
  var r1 = PJ.makeInstance(s3, r);
  console.log('    bid → ' + r1.title);
  ok(r1.title.indexOf('比选') >= 0, '选「都出方案」→ 下一阶段「两家方案都交了，进入比选」');
  PJ.settle(s3, r1.uid, 'great', { next: 'sel', text: r1.opts[0].text });
  var r2 = PJ.makeInstance(s3, r);
  console.log('    sel → ' + r2.title);
  ok(r2.title.indexOf('履约到位') >= 0, '按评分定标 → 建成阶段「中标单位履约到位」');
  /* 非竞争项目不受影响 */
  var s4 = E.newRun(4401); EN.accept(s4); s4.lv = 5;
  var w = PJ.start(s4, { name: '测试道路', size: 1.5, line: 'transport', cluster: 'urban', place: '临江' });
  var w0 = PJ.makeInstance(s4, w);
  ok(w0.title.indexOf('两家') < 0, '非竞争项目仍走常规模板');
})();

console.log(fails ? '\n探针失败 ' + fails + ' 项' : '\n探针全部通过');
process.exit(fails ? 1 : 0);
