'use strict';
/* 真模板 → 洗牌后的所选决定 → 队列 → 月初投放 → 重建/存档 → 第二环。 */
var assert = require('assert');
var loaded = require('./_loadbrowser.js')(), ST = loaded.ST;
var G = ST.svc.gen, I = ST.svc.inst, E = ST.rt.engine, PL = ST.svc.pool;
var all = ST.content.all(), checks = 0;
var sharedFollow = JSON.stringify(all.filter(function(t){return t.id==='flw.K1.a';})[0]);
/* 隔离随机“新联动链”起点；下面单独验证真实投放的节点互斥。 */
var originalNextFor = ST.svc.linkage.nextFor;
ST.svc.linkage.nextFor = function () { return null; };
function ok(value, message) { assert.ok(value, message); checks++; }
/* 后续卡前情只保留决定的冒号前标签（2026-12-13 轻量化），断言按标签比对。 */
function core(text) { var s=String(text||''), i=s.search(/[：:]/); return i>0?s.slice(0,i):s; }
function eq(actual, expected, message) { assert.deepStrictEqual(actual, expected, message); checks++; }
function clone(value) { return JSON.parse(JSON.stringify(value)); }
function tpl(id) { return all.filter(function (t) { return t.id === id; })[0]; }
var makeOffice = require('./_office-fixture')(ST);
function state(role, line, band) {
  var s = makeOffice(line || 'fin', role || 'C',61120,band || 'county');
  if (role === 'D' && (line || 'fin') === 'fin') s.lv = s.post.lv = 5; // 市财政局副局长
  s.date = { y: 2, m: 11 };
  s.pool = []; s.followQueue = []; s.monthEvents = null;
  s.projects = []; s.linkage = {}; delete s.followLastMonth;
  return s;
}
function event(s, id, uid, extra) {
  uid = uid || 'original';
  s.monthEvents = { y: s.date.y, m: s.date.m,
    items: [Object.assign({ uid: uid, tplId: id }, extra)], done: [], incidentQueue: [] };
  return G.byUid(s, uid);
}
function decide(s, uid, key) {
  var ins = G.byUid(s, uid);
  assert.ok(ins, '当前岗位不能办理：' + s.monthEvents.items.map(function (it) { return it.tplId; }).join(','));
  var idx = ins.opts.findIndex(function (o) { return o.decide === key; });
  ok(idx >= 0, '实例必须有决定类型 ' + key);
  return G.markDone(s, uid, idx);
}
function at(s, month) {
  s.date = { y: Math.floor((month - 1) / 12), m: (month - 1) % 12 + 1 };
  s.pool = []; G.monthly(s);
  return G.instances(s).filter(function (ins) { return ins.follow; })[0];
}
function published(s, fw) { return at(s, fw.dueAt); }
function routeFor(id, key, role, extra) {
  var source = tpl(id), roles = source.variants ? Object.keys(source.variants).map(function (k) { return k[0]; }) : source.roles;
  role = roles.indexOf(role || 'C') >= 0 ? role || 'C' : roles[0];
  var line = source.ownerLine;
  var s = state(role, line, source.bandGate && source.bandGate.length === 1 ? source.bandGate[0] : 'city');
  event(s, id, 'original', extra);
  var rec = decide(s, 'original', key);
  return { s: s, rec: rec, fw: s.followQueue[0] };
}

/* 1. 明确决定优先于档位；真实派生降档保留分期决定与 advance。 */
var split = routeFor('drv2.D5.b', 'tradeoff', 'D', { derived: true });
eq(split.rec.tier, 'pass', '派生降档仍为合格');
eq(split.rec.decide, 'tradeoff', '降档不能把分期决定变成程序等待');
eq(split.fw.route, 'settlementStage', '分期补偿接履约核对');
eq(split.fw.dueAt - split.fw.queuedAt, 2, '分期核对延迟两个月');
var force = routeFor('drv2.D5.b', 'improper', 'D', { derived: true });
eq(force.rec.advance, true, '派生中的强推标记保留');
eq(force.fw.route, 'settlementViolation', '同一事件实际强推接程序和安置纠正');
eq(force.fw.dueAt - force.fw.queuedAt, 1, '违规纠正延迟一个月');
var splitCard = published(split.s, split.fw), forceCard = published(force.s, force.fw);
ok(/分期补偿/.test(splitCard.title) && /强推实施/.test(forceCard.title), '玩家能看到不同后果');
ok(splitCard.body.indexOf(core(split.rec.text)) >= 0, '前情包含真实所选分期决定的标签');
ok(!/（久拖未办：/.test(splitCard.title), '标题不能截断恶化括号');
ok(splitCard.body.indexOf('本次核对尚未判定失约') >= 0, '核对不凭空宣判违约');
ok(!/家属|预警响应|死者/.test(splitCard.body), '补偿分期不串成事故善后');

var source = tpl('fin.C4.c'), savedOpt = source.opts[1], savedViews=[];
try {
  source.opts[1] = Object.assign({}, savedOpt, { tier: 'great', decide: 'procedural' });
  Object.keys(source.variants).forEach(function(key) {
    var v=source.variants[key];savedViews.push([v,v.opts[1]]);
    v.opts[1]=Object.assign({},v.opts[1],{tier:'great',decide:'procedural'});
  });
  var explicit = routeFor(source.id, 'procedural');
  eq(explicit.rec.tier, 'great', '同档位上的显式程序决定');
  eq(explicit.fw.route, 'approval', '高档位仍按所选程序决定报审');
} finally { source.opts[1] = savedOpt; savedViews.forEach(function(row){row[0].opts[1]=row[1];}); }

/* 报审只进入审批后续，不得同时启动施工项目；实际推进仍保留原项目入口。 */
var startChance = ST.svc.project.START_CHANCE;
try {
  ST.svc.project.START_CHANCE = 1;
  ['gov.E5.b', 'fin.D2.c'].forEach(function (id) {
    var waiting = routeFor(id, 'procedural', 'E');
    ok(!waiting.rec.startProject, id + ' 报审不凭空起新项目');
    eq(waiting.s.projects.length, 0, id + ' 报审不占项目容量');
  });
  var advancing = routeFor('gov.E5.b', 'accomplish', 'E');
  ok(!advancing.rec.startProject, '既有续建工程不再次立项');
  var approved = routeFor('gov.M3.z', 'accomplish', 'M');
  ok(!!approved.rec.startProject, '明确批准实施才创建新项目');
} finally { ST.svc.project.START_CHANCE = startChance; }

/* 2. 各业务的合法取舍/报审和实际违规分开，不以整张卡风险标记定罪。 */
[
  ['fin.C4.c', 'tradeoff', 'tranche'], ['fin.E3.a', 'tradeoff', 'phased'],
  ['gov.E5.b', 'tradeoff', 'preparation'], ['gov.E5.b', 'improper', 'constructionViolation'],
  ['natres.P3.a', 'tradeoff', 'allocation'], ['united.M3.b', 'tradeoff', 'consultation'],
  ['tax.C1.a', 'improper', 'dataRepair'], ['dev.P6.a', 'procedural', 'approval'],
  ['fin.D2.c', 'procedural', 'approval'], ['fin.D2.c', 'improper', 'ovr']
].forEach(function (row) {
  var source = tpl(row[0]), opt = source.opts.filter(function (o) { return o.decide === row[1]; })[0];
  eq(G.followRouteFor(source, { decide: opt.decide, advance: opt.advance, mods: opt.mods }),
    row[2], row.join(' / '));
});
var risky = tpl('trap.D5.a');
ok(!!risky, '使用真实带腐败风险背景的模板');
var honest = G.followRouteFor(risky,{decide:'accomplish',mods:risky.opts[0].mods});
ok(honest !== 'disc', '合法选择不能因为模板有腐败背景进入函询');
var corrupt={s:state('D','fin'),fw:{v:2,route:'disc',kind:'disc',personal:true,subject:risky.title}};
eq(G.followRouteFor(risky,{decide:'improper',mods:risky.opts[3].mods}),'disc','按真实不当决定判断腐败后续');
corrupt.fw.ownerScope=ST.svc.project.scopeOf(corrupt.s.post);
corrupt.fw.dueAt=corrupt.s.date.y*12+corrupt.s.date.m+1;
corrupt.fw.queuedAt=corrupt.fw.dueAt-1;
corrupt.s.followQueue=[corrupt.fw];
eq(corrupt.fw.route, 'disc', '不当选择才进入函询');
var discCard = published(corrupt.s, corrupt.fw);
decide(corrupt.s, discCard.uid, 'accomplish');
eq(corrupt.s.followQueue[0].route, 'discReview', '已发生不当行为如实说明仍需核实，不自动澄清');

/* 全库横跨所有条线检查风险背景：每个可用合法选项均不进入违纪/越权纠正。 */
var riskLines = {};
all.forEach(function (t) {
  var units = t.variants ? Object.keys(t.variants).map(function (k) {
    return Object.assign({}, t, t.variants[k]);
  }) : [t];
  units.forEach(function (unit) {
    if (!unit.flags || !(unit.flags.corrupt || unit.flags.overreach)) return;
    riskLines[t.line] = true;
    (unit.opts || []).forEach(function (o) {
      var dk = I.decisionKey(o.tier, o);
      if (dk === 'improper') return;
      var route = G.followRouteFor(unit, { decide: dk, advance: o.advance === true, mods: o.mods || {} });
      ok(['disc', 'ovr', 'constructionViolation', 'settlementViolation'].indexOf(route) < 0,
        unit.id + ' 合法选项不得误入违规后续');
    });
  });
});
ok(Object.keys(riskLines).length >= 20, '风险背景核对覆盖多条线');
Object.keys(G.FOLLOW_PROFILES).forEach(function (id) {
  ok(!!tpl(id), '业务准入 id 必须真实存在：' + id);
});

/* 3. 真实槽位沿用；重建/真正存档 API 不改变顺序、选择、到期或 RNG。 */
var continuity = routeFor('united.M3.b', 'tradeoff', 'M');
var parentValues = clone(continuity.fw.root.values);
var card = published(continuity.s, continuity.fw);
eq(card.values.place, parentValues.place, '地点沿用');
eq(card.values.person, parentValues.person, '当事人沿用');
ok(card.body.indexOf(parentValues.place) >= 0 && card.body.indexOf(parentValues.person) >= 0, '正文显示原地点和当事人');
var preBuild = clone(continuity.s.rng);
eq(G.byUid(continuity.s, card.uid), card, '同一实例重建稳定');
eq(continuity.s.rng, preBuild, '重建不推进持久随机流');
var storage = {};
Object.defineProperty(global, 'localStorage', { configurable: true, value: {
  getItem: function (k) { return storage[k] || null; },
  setItem: function (k, v) { storage[k] = v; },
  removeItem: function (k) { delete storage[k]; }
} });
ok(ST.rt.save.slotWrite(continuity.s, 0), '真实存档写入成功');
var restored = ST.rt.save.slotRead(0);
eq(G.byUid(restored, card.uid), card, '读档原样回放已投放后续及选项顺序');
var pending = routeFor('fin.C4.c', 'tradeoff');
ok(ST.rt.save.slotWrite(pending.s, 1), '排队中的后续可存档');
var pendingRestored = ST.rt.save.slotRead(1);
eq(pendingRestored.followQueue, pending.s.followQueue, '队列日期、选择和金额完整恢复');
eq(published(pendingRestored, pendingRestored.followQueue[0]),
  published(pending.s, pending.s.followQueue[0]), '读档后到期投放结果一致');
var paidCard = G.instances(pending.s).filter(function (ins) { return ins.follow; })[0];
eq(paidCard.values.amount, pending.fw.root.values.amount, '原金额不重新抽取');
ok(paidCard.body.indexOf(pending.fw.root.values.amount) >= 0, '正文显示原金额');

/* 4. 延迟、跨年、非队首到期、同月防重和互斥。 */
var schedule = routeFor('fin.C4.c', 'tradeoff');
var firstDue = schedule.fw.dueAt;
ok(!at(schedule.s, firstDue - 1), '未到期不投放');
eq(schedule.s.followQueue.length, 1, '未到期项仍排队');
ok(!!at(schedule.s, firstDue), '跨年后如期投放');
eq(schedule.s.date, { y: 3, m: 1 }, '两个月延迟正确跨年');
var monthBefore = clone(schedule.s.monthEvents), qBefore = clone(schedule.s.followQueue);
G.monthly(schedule.s);
eq(schedule.s.monthEvents, monthBefore, '同月重建原样保留已投放必办卡');
eq(schedule.s.followQueue, qBefore, '同月重复月初不重复消费');
var nonHead = state('C');
nonHead.followQueue = [
  Object.assign({}, pending.fw, { dueAt: PL.monthIndex(nonHead) + 3 }),
  Object.assign({}, pending.fw, { route: 'approval', dueAt: PL.monthIndex(nonHead) + 1 })
];
var next = at(nonHead, PL.monthIndex(nonHead) + 1);
eq(next.followRoute, 'approval', '队首未到期不堵住后面的到期事件');
eq(nonHead.followQueue.length, 1, '未到期队首保留');
eq(nonHead.monthEvents.items.filter(function (it) { return !it.incident; }).length, G.SLOTS, '后续包含在月度八件内');
eq(nonHead.monthEvents.items.filter(function (it) { return it.follow; }).length, 1, '每月最多一件后续');
var usedBefore = G.slotsLeft(nonHead);
decide(nonHead, next.uid, 'procedural');
eq(G.slotsLeft(nonHead), usedBefore - 1, '后续正常占用一个日常办理名额');
var blocked = state('C');
blocked.followQueue = [Object.assign({}, pending.fw, { dueAt: PL.monthIndex(blocked) })];
var realDue = ST.svc.project.due, realLK = ST.svc.linkage.nextFor;
try {
  ST.svc.project.due = function () { return { uid: 'project-due' }; };
  G.monthly(blocked);
  ok(!blocked.monthEvents.items.some(function (it) { return it.follow; }), '项目到期节点与后续互斥');
  eq(blocked.followQueue.length, 1, '被项目节点让位的后续顺延');
  ST.svc.project.due = function () { return null; };
  ST.svc.linkage.nextFor = function () { return { uid: 'link-due', tplId: 'gov.C4.a', nodeId: 'test', linkId: 'test' }; };
  blocked.date.m++;
  G.monthly(blocked);
  ok(!blocked.monthEvents.items.some(function (it) { return it.follow; }), '联动节点与后续互斥');
  eq(blocked.followQueue.length, 1, '被联动节点让位的后续顺延');
} finally { ST.svc.project.due = realDue; ST.svc.linkage.nextFor = realLK; }
var neglected = state('C');
neglected.followQueue = [Object.assign({}, pending.fw, { dueAt: PL.monthIndex(neglected) })];
neglected.pool = [{ uid: 'neglected', tplId: 'gov.C4.a', fp: 'neglected',
  born: clone(neglected.date), decay: 999 }];
var realOdds = G.deriveOdds;
try {
  G.deriveOdds = function () { return 1; };
  G.monthly(neglected);
  ok(neglected.monthEvents.items.some(function (it) { return it.derived; }), '真实搁置派生投放');
  ok(!neglected.monthEvents.items.some(function (it) { return it.follow; }), '搁置派生与后续互斥');
  eq(neglected.followQueue.length, 1, '被搁置派生让位的后续保留');
} finally { G.deriveOdds = realOdds; }

/* 引擎真实推进两个月，而非只手动修改日期；相同状态得到相同投放。 */
var engineFlow = state('C','fin','county'); engineFlow.date = { y: 2, m: 3 };
event(engineFlow, 'fin.C4.c');
decide(engineFlow, 'original', 'tradeoff');
var replay = clone(engineFlow);
E.nextMonth(engineFlow); E.nextMonth(replay);
ok(!G.instances(engineFlow).some(function (ins) { return ins.follow; }), '引擎推进第一月不提前触发');
E.nextMonth(engineFlow); E.nextMonth(replay);
ok(G.instances(engineFlow).some(function (ins) { return ins.follow; }), '引擎推进第二月实际投放后续');
eq(engineFlow.monthEvents, replay.monthEvents, '真实引擎相同状态的投放确定');
eq(engineFlow.followQueue, replay.followQueue, '真实引擎排队结果确定');

/* 5. 第二环保留根事项和直接父选择，按新决定继续分流，两环后收束。 */
var chain = routeFor('gov.E5.b', 'improper', 'E');
var first = published(chain.s, chain.fw);
var firstRec = decide(chain.s, first.uid, 'procedural');
var secondFw = chain.s.followQueue[0];
eq(secondFw.route, 'approval', '纠正中选择报审，不能当成拒不整改挂牌督办');
eq(secondFw.root.uid, 'original', '根事项 uid 保留');
eq(secondFw.root.tplId, 'gov.E5.b', '根模板 id 保留');
eq(secondFw.parent.uid, first.uid, '直接父环 uid 保留');
eq(secondFw.parent.choice.text, firstRec.text, '直接父环真实选择保留');
var second = published(chain.s, secondFw);
ok(second.body.indexOf(core(chain.rec.text)) >= 0 && second.body.indexOf(core(firstRec.text)) >= 0, '第二环显示两次选择的因果标签');
decide(chain.s, second.uid, 'improper');
eq(chain.s.followQueue.length, 0, '第二环即使再选不当也不接第三环');
ok(!(G.byUid(chain.s, second.uid).done.startProject), '后续不会另起项目链');

var refusing = routeFor('gov.E5.b', 'improper', 'E');
var refusalCard = published(refusing.s, refusing.fw);
decide(refusing.s, refusalCard.uid, 'improper');
eq(refusing.s.followQueue[0].route, 'repair', '再次删改落实记录进入纠正，不凭空声称仍在施工');

/* 6. 岗位权限、旧档、幂等和队列上限。 */
['C', 'D', 'M'].forEach(function (role) {
  var c = routeFor('fin.C4.c', 'tradeoff', 'C');
  c.s.post = makeOffice('fin', role,61120,'county').post; c.s.lv = role === 'C' ? 1 : role === 'M' ? 5 : 4;
  var ins = published(c.s, c.fw);
  if (role === 'C') {
    ok(ins.opts.filter(function (o) { return o.decide !== 'improper'; })
      .every(function (o) { return /报主管|提交责任|按权限/.test(o.text); }),
    '科员所有合法后续选项均为拟办报审');
    eq(ins.phase, 4, '科员后续为执行阶段');
  }
  if (role === 'D') eq(ins.phase, 4, '副职按授权执行，不套主官议决阶段');
  if (role === 'M') ok(!/^拟/.test(ins.opts[0].text), '主官不强套科员拟办动作');
});
var staffReview = state('C');
var staffReviewCard = event(staffReview, 'flw.K3.a', 'staff-review', {
  follow: true, fw: { v: 2, ring: 2, route: 'keyBad', subject: '原事项', origin: '原事项' }
});
ok(!/你作为分管领导/.test(staffReviewCard.body) && /你负责核实、拟办和报送/.test(staffReviewCard.body),
  '督查后续按当前岗位称谓处理，科员不是分管领导');
var preparedCard = G.followTemplate(tpl('flw.A1.a'), {
  v: 2, route: 'approval', subject: '上会材料核验', ring: 1
}, state('D', 'edu'));
ok(!/你们报上去的两套方案/.test(preparedCard.body), '备齐上会材料不能被说成报了两套方案');
var legacy = state('D');
legacy.followQueue = [{ ring: 1, kind: 'ovr', origin: '旧档事项', originUid: 'old', subject: '旧档事项' }];
G.monthly(legacy);
var oldCard = G.instances(legacy).filter(function (ins) { return ins.follow; })[0];
ok(!!oldCard && /旧档事项/.test(oldCard.body), '旧 kind 队列无需新元数据即可投放');
decide(legacy, oldCard.uid, 'procedural');
eq(legacy.followQueue[0].route, 'approval', '旧档第二环也按实际选择继续');
eq(legacy.followQueue[0].root.title, '旧档事项', '旧档前情保留');
ok(!legacy.followQueue[0].root.choice, '不能编造旧档未记录的选择');
eq(G.markDone(legacy, oldCard.uid, 0), null, '重复办结为幂等');
eq(legacy.followQueue.length, 1, '重复办结不重复入队');
var capped = state('C'), queueRng = clone(capped.rng);
for (var n = 0; n < G.FOLLOW_QUEUE_MAX + 2; n++) {
  event(capped, 'fin.C4.c', 'payment-' + n); decide(capped, 'payment-' + n, 'tradeoff');
}
eq(capped.followQueue.length, G.FOLLOW_QUEUE_MAX, '队列有界');
eq(capped.followQueue[0].root.uid, 'payment-0', '满队列保留最旧待核事项');
eq(capped.followBacklog.length, 2, '超出调度窗口的事项保留在待接续清单');
eq(capped.rng, queueRng, '选择路由不消耗持久随机流');
var flw = tpl('flw.K1.a');
eq(JSON.stringify(flw), sharedFollow, '实例适配不修改共享内容模板');
console.log(checks + '/' + checks + ' PASS：决定关联后续事件');
ST.svc.linkage.nextFor = originalNextFor;
