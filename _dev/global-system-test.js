'use strict';
const assert = require('assert');
const ST = require('./_loadbrowser')().ST;
const make = require('./_office-fixture')(ST);
const { office: O, inst: I, gen: G, offers: OF, postpath: PP, linkage: L } = ST.svc;
let checks = 0;
function ok(v, why) { assert.ok(v, why); checks++; }
function eq(a, b, why) { assert.deepStrictEqual(a, b, why); checks++; }
const tpl = id => ST.content.all().find(t => t.id === id);
const sourceCases = [['org', 'M'], ['party-lead', 'D'], ['party-lead', 'M']];
for (const [line, role] of sourceCases) {
  for (let seed = 1; seed <= 24; seed++) {
    const s = make(line, role, seed);
    if (line === 'org') {
      const minister = ST.cfg.posts.sysPosts('city', 7).find(e => e.dept === '市委组织部' && e.title === '部长');
      s.post = PP.sysCandidate(s, ST.svc.rng.at(seed, 'real-standing'), { band: 'city', lv: minister.lv, entry:minister });
      s.lv = minister.lv;
    }
    for (const type of ['reuse', 'rotate']) {
      const candidates = OF.build(s, type);
      eq(candidates.length, type === 'reuse' ? 6 : 4, '合法候选供给 ' + line + '/' + role + '/' + seed);
      candidates.forEach(c => ok(O.assess(s, c, type).ok, '所有生成路径最终准入'));
      if (role === 'D' && line === 'party-lead')
        ok(candidates.every(c => O.describe(s, c).committee && c.title === '副书记'), '副书记交流保留实职身份');
      if (line === 'org') ok(candidates.every(c =>
        c.band !== 'city' || O.describe(s, c).standing), '市委常委同层重用不丢常委身份');
    }
  }
}
const deputy = make('party-lead', 'D');
eq(PP.dutyText(deputy), '组织群团协调、组织建设', '专职副书记不套委员会办公室文秘分工');
ok(PP.qualifier(deputy).includes('专职副书记'), '副书记身份说明对应党群领导职责');
const illegal = PP.candidate(deputy, ST.svc.rng.at(9, 'invalid'), {
  band: 'county', lv: 4, kind: 'deputy', title: '副县长', sys: 'gov' });
deputy.pendingOffer = { type: 'reuse', list: [illegal] };
const before = JSON.stringify(deputy);
eq(OF.apply(deputy, 0), null, '旧档非法待选被落地复核拒绝');
eq(JSON.stringify(deputy), before, '非法任命不改薪酬、岗位、履历、项目或随机流');
const retained = make('org', 'M'); delete retained.post.lv;
const title = retained.post.title;
PP.display(retained); PP.display(retained);
eq(retained.post.title, title, '显示旧档不按行政阶梯改写组织部长职务');
eq(O.describe(retained).standing, true, '旧档常委绑定仍能识别');
const people = make('fin', 'C');
people.post.org.mid = '人事科';
eq(I.lineOf(people), 'duty-personnel', '人事科与财政业务科归口不同');
ok(!I.authorized(people, tpl('lk.bud1'), 'link'), '人事科不能编财政预算草案');
ok(I.pickable(people).every(t => t.line === 'duty-personnel'), '内设支持事务来自自己的职责');
const cases = [['fin', 'C'], ['fin', 'I'], ['fin', 'D'], ['gov', 'D'], ['gov', 'E'],
  ['gov', 'M'], ['party-lead', 'D'], ['party-lead', 'M'], ['org', 'M'], ['court', 'M'],
  ['proc', 'E'], ['npc', 'M'], ['audit', 'C'], ['housing', 'M']];
let months = 0;
for (const [line, role] of cases) {
  const s = make(line, role);
  for (let m = 0; m < 18; m++) {
    s.monthEvents = null;
    const me = G.monthly(s), instances = G.instances(s);
    eq(me.items.filter(x => !x.incident).length, 8, '月度八件 ' + line + '/' + role + '/' + m);
    eq(instances.length, me.items.length, '所有预留事项都能显示，不暗中丢卡');
    for (const ins of instances) {
      if (ins.link) ok(L.officeAllows(s, ins.tplId), '联动节点属于实际主办职责');
      if (!ins.derived && !ins.follow && !ins.incident && !ins.link && !ins.chain && !ins.personal)
        ok(I.authorized(s, tpl(ins.tplId), 'daily'), '所有日常事项符合岗位和阶段 ' + ins.tplId);
    }
    const ordered = instances.filter(x => x.required).concat(instances.filter(x => !x.required));
    let used = 0;
    for (const ins of ordered) {
      if (!ins.incident && used >= 4) break;
      const index = ins.opts.findIndex(o => o.decide === (m % 3 === 0 ? 'procedural' : 'accomplish'));
      ok(G.resolve(s, ins.uid, index < 0 ? 0 : index), '真实结算入口能办理');
      if (!ins.incident) used++;
    }
    eq(G.slotsLeft(s), 0, '四件办理上限不变');
    s.date.m++; if (s.date.m > 12) { s.date.m = 1; s.date.y++; }
    ST.svc.decision.tick(s, []);
    months++;
  }
}
const staff = make('fin', 'C'), chief = make('gov', 'M');
for (const s of [staff, chief]) {
  s.panelY0 = { gdp: 1000, budget: 100, env: 50, debt: 100 };
  Object.assign(s.panels, { gdp: 1100, budget: 120, env: 55, debt: 90 });
}
eq(ST.rt.engine.panelYear(staff, []).pol, 0, '科员不把全辖区GDP增长领作个人政绩');
ok(ST.rt.engine.panelYear(chief, []).pol > 0, '政府主官仍按实际辖区治理结算');
for (const s of [make('party-lead', 'D'), people]) {
  const original = I.pickable(s)[0];
  const after = G.pickDerive(s, 'after', original);
  ok(after, '党委和内设岗位的搁置问题仍有后果');
  const copy = O.consequence(s, after, false);
  ok(I.authorized(s, copy, 'derive'), '后果使用本岗位责任版本');
  ok(!/自行批准|直接批复|决定开工/.test(copy.opts[0].text), '后果不借行政审批权限');
}
const high = make('gov', 'M'); high.lv = 13;
high.post = PP.sysCandidate(high, ST.svc.rng.at(1, 'high'), {
  band:'central', lv:13, entry:ST.cfg.posts.centralSeats(13)[0]
});
ok(O.describe(high).committee, '最高党务岗位按委员会职责办理');
eq(O.describe(high).authority, 'party-chief', '主席不按普通行政副职办理');
eq(OF.build(high, 'promote').length, 0, '最高职级不产生同级假晋升');
eq(ST.cfg.ranks.careerLevel(12), ST.cfg.ranks.careerLevel(13), '主席席位与其他正国级同级');
for (const [line, expected] of [['party-lead', /县委书记$/], ['court', /人民法院院长$/],
  ['proc', /人民检察院检察长$/], ['npc', /常务委员会主任$/]]) {
  const s = make(line, 'D');
  ST.svc.people.refreshAll(s); ST.svc.people.describe(s);
  const leader = s.people.find(p => p.role === 'lead-same');
  ok(leader && expected.test(leader.post), '直属领导属于真实本机关 ' + line);
}
const inner = make('fin', 'I');
ok(ST.svc.punish.tierOf(inner, 60).isLeader, '内设负责人承担领导责任');
ok(ST.svc.punish.tierOf(high, 60).isLeader, '最高委员会负责人承担领导责任');
ok(!ST.svc.punish.tierOf(staff, 60).isLeader, '科员不混入领导处分线');
const oldMonth = make('fin', 'C');
G.monthly(oldMonth);
delete oldMonth.monthEvents.officeVersion; // 真实旧档没有当前权限版本标记。
const oldDaily = oldMonth.monthEvents.items.filter(it => !it.incident);
oldDaily[0].tplId = 'gov.M3.a';
oldDaily[1].tplId = 'gov.M3.a';
oldMonth.monthEvents.done = [{ uid: oldDaily[0].uid, tplId: 'gov.M3.a',
  title: '旧年度已办事项', text: '原决定完整保留', tier: 'pass', decide: 'procedural' }];
const receipt = JSON.stringify(oldMonth.monthEvents.done), balance = oldMonth.money;
eq(G.reconcileOffice(oldMonth), 1, '旧月只替换不相容的未办卡');
eq(oldMonth.monthEvents.items.filter(it => !it.incident).length, 8, '旧月修复后仍有八件含已办记录');
eq(G.instances(oldMonth).length, oldMonth.monthEvents.items.length, '已办旧事项可作为归档记录回看');
eq(JSON.stringify(oldMonth.monthEvents.done), receipt, '旧决定不重算或丢失');
eq(oldMonth.money, balance, '读档修复不重复发薪或扣现金');
eq(G.slotsLeft(oldMonth), 3, '读档保留已用名额');
const repaired = JSON.stringify(oldMonth.monthEvents);
eq(G.reconcileOffice(oldMonth), 0, '再次读档修复幂等');
eq(JSON.stringify(oldMonth.monthEvents), repaired, '相同月份不反复换卡');
const ledger = make('fin', 'C'), ins = { uid: 'ledger', tplId: 'fin.C4.c' };
O.note(ledger, ins, { uid: ins.uid, decide: 'procedural' });
O.note(ledger, ins, { uid: ins.uid, decide: 'procedural' });
eq(O.stats(ledger).count, 1, '岗位办理台账幂等');
ledger.post = make('edu', 'C').post;
eq(O.stats(ledger).count, 0, '换部门不把旧单位办件显示为新岗位成果');
console.log(checks + '/' + checks + ' PASS：全局岗位、候选、职责、后果、归属；' + months + ' 个真实岗位月');
