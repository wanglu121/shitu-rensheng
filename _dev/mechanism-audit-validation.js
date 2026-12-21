'use strict';
/* 机制四项实测（2026-12-21 wang 追问）：
 * 1 事情分类/构成 2 恶化必办堵门 3 联动链 4 多步/项目多环节
 * + 突发按本心/处置座位分化。样本未精选（固定种子真实局）。
 * 用法：node _dev/mechanism-audit-validation.js */
const ST = require('./_loadall')();
const MC = ST.svc.matterCore;
let failures = [];
function check(cond, label, detail) {
  if (!cond) failures.push(label);
  console.log((cond ? 'PASS ' : 'FAIL ') + label + (detail ? ' :: ' + detail : ''));
}
function fresh(seed, post) {
  const s = { seed, date: { y: 2027, m: 1 }, attrs: {}, cvLog: [], post };
  MC.init(s); s.core2.seed = seed; s.core2.month = 1; return s;
}
const SEATS = [
  ['市人社科员', { line: 'hrss', band: 'city', kind: 'clerk', scope: 'staff', sys: 'gov' }, null],
  ['县民政局长', { line: 'mca', band: 'county', kind: 'chief', scope: 'department', sys: 'gov' }, null],
  ['县委书记', { line: 'party-lead', band: 'county', kind: 'chief', scope: 'committee', sys: 'party', title: '县委书记', place: '临湖县' },
    { band: 'county', kind: 'chief', title: '县委书记', deptName: '临湖县委', sys: 'party', org: { top: '临湖县委', band: 'county' }, prov: '河东省', city: '安平市', county: '临湖县' }],
  ['省委书记', { line: 'party-lead', band: 'province', kind: 'chief', scope: 'committee', sys: 'party', title: '省委书记', place: '河东省' },
    { band: 'province', kind: 'chief', title: '省委书记', deptName: '河东省委', sys: 'party', org: { top: '河东省委', band: 'province' }, prov: '河东省' }]
];

/* 1+3+4 真实局 36 月：分类构成、联动环、项目节点/阶段、必办出现 */
const agg = {};
for (const [label, input, post] of SEATS) {
  const s = fresh(20261218, post), p = MC.seatProfileFor(input);
  const cat = {}; let full = 0, capBreach = 0, reqMonths = 0, chainRings = 0,
    projNodes = 0, authSteps = 0;
  for (let m = 1; m <= 36; m++) {
    s.core2.month = m; s.core2.agenda = null; s.core2.supplyKey = null;
    const ag = MC.buildAgenda(s.core2, p);
    if (ag.length >= (p.inboxSize || 6)) full++;
    const comp = s.core2.agenda.composition;
    Object.entries(comp.category || {}).forEach(([k, v]) => {
      cat[k] = (cat[k] || 0) + v;
      if (v > s.core2.agenda.categoryCap && ag.length >= (p.inboxSize || 6)) capBreach++;
    });
    if (ag.some(x => x.required)) reqMonths++;
    chainRings += ag.filter(x => x.inboxSourceKind === 'linkage-chain').length;
    projNodes += ag.filter(x => x.kind === 'project-node').length;
    MC.handleInboxMonth(s.core2, m % 3 ? 'robust' : 'delay', s);
    authSteps = s.core2.consequences.filter(c => c.kind === 'authorization').length;
    if (m < 36) {
      const adv = MC.advanceMonth(s.core2, s.seed);
      if (adv.blocked) { /* 必办未清：亲自办掉再进月（模拟玩家） */
        adv.required.forEach(r => {
          const mm = MC.findMatter(s.core2, r.id);
          if (mm && ['active', 'escalated'].indexOf(mm.status) >= 0)
            MC.resolveMatter(s.core2, mm, MC.optionsForMatter(mm)[0]);
          else if (mm) { mm.required = false; mm.requiredDone = true; }
        });
        MC.advanceMonth(s.core2, s.seed);
      }
    }
  }
  agg[label] = { cat, full, capBreach, reqMonths, chainRings, projNodes, authSteps,
    stages: (s.core2.projects || []).map(x => MC.projectStage(x) + Math.round(x.progress) + '%'),
    sudden: (s.core2.suddenLog || []).map(x => x.category + '/' + x.tier + ':' + x.title) };
  console.log('\n[' + label + '] 满箱 ' + full + '/36 分类构成', cat);
  console.log('  必办月=' + reqMonths + ' 联动环到箱=' + chainRings +
    ' 项目节点=' + projNodes + ' 授权多步=' + authSteps + ' 项目阶段=', agg[label].stages);
  console.log('  突发样本(未精选)=', agg[label].sudden);
  check(full >= 34, label + ' 满箱率', full + '/36');
}
check(Object.values(agg).every(a => Object.keys(a.cat).length >= 5),
  '四座位分类齐全（≥5类/座位）');
check(Object.values(agg).reduce((n, a) => n + a.chainRings, 0) > 0,
  '联动链下一环真实到箱', '合计' + Object.values(agg).reduce((n, a) => n + a.chainRings, 0));
check(Object.values(agg).reduce((n, a) => n + a.projNodes, 0) > 0, '项目节点真实到箱');

/* 2 必办堵门专项：全不办局必出现必办且堵门、不能交办、亲办解除 */
{
  const s = fresh(777, null), p = MC.seatProfileFor(SEATS[1][1]);
  let blocked = null, reqTitle = null;
  for (let m = 1; m <= 18 && !blocked; m++) {
    s.core2.month = m; s.core2.agenda = null; s.core2.supplyKey = null;
    const ag = MC.buildAgenda(s.core2, p);
    const req = ag.filter(x => x.required);
    if (req.length) reqTitle = req[0].title;
    const adv = MC.advanceMonth(s.core2, s.seed);
    if (adv.blocked) blocked = adv;
  }
  check(!!blocked, '全不办局恶化派生必办并堵门', reqTitle || '');
  if (blocked) {
    const mm = MC.findMatter(s.core2, blocked.required[0].id);
    check(MC.disposeMatter(s.core2, mm, 'delegate-deputy').ok === false,
      '必办不能交办绕过');
    /* 必办免费（2026-12-22 wang 定）：不占亲办名额，名额花完也能定案，
     * 防月末卡死；仍堵进月（上方 blocked 已证）。 */
    check(MC.attentionCostOf(mm) === 0 && mm.attentionCost === 0,
      '必办不占亲办名额', 'cost=' + MC.attentionCostOf(mm));
    s.core2.agenda.attentionUsed = s.core2.agenda.attentionBudget;
    s.core2.agenda.attentionRemaining = 0;
    const reqIns = MC.monthlyInstances(s).filter(x => x.matterId === mm.id)[0];
    check(!!reqIns && reqIns.attentionCost === 0 &&
      reqIns.personalOpts.every(o => o.available),
      '亲办名额已满时必办仍可亲自定案');
    const monthBefore = s.core2.month;
    MC.resolveMatter(s.core2, mm, MC.optionsForMatter(mm)[0]);
    const adv2 = MC.advanceMonth(s.core2, s.seed);
    check(!adv2.blocked && s.core2.month === monthBefore + 1,
      '亲自定案后解除堵门进下月');
    console.log('  必办样本(未精选)：', mm.title, '|', mm.body.slice(0, 90));
  }
}

/* 3 联动链专项：定案→2月后下一环、档位影响面貌、三环走完 */
{
  const s = fresh(31337, null), p = MC.seatProfileFor(SEATS[1][1]);
  s.core2.month = 3;
  const m1 = MC.createNonLineMatter(s.core2, p, 'line', 'linkage');
  check(!!(m1 && m1.context.chain && m1.context.chain.ring === 1),
    '联动首环带链状态', m1 && m1.title);
  MC.transition(s.core2, m1, 'active', 'test');
  MC.resolveMatter(s.core2, m1, MC.optionsForMatter(m1)
    .filter(o => o.strategy === 'delay')[0]);
  const cons = s.core2.consequences.filter(c => c.kind === 'linkage-next');
  check(cons.length === 1 && cons[0].dueMonth === 5, '定案后排下一环(+2月)');
  s.core2.month = 5; MC.processConsequences(s.core2);
  const ring2 = s.core2.matters.filter(x => x.inboxSourceKind === 'linkage-chain')[0];
  check(!!ring2 && ring2.context.chain.ring === 2 &&
    /拖了/.test(ring2.body), '第二环到箱且带上一环拖延面貌', ring2 && ring2.title);
  if (ring2) {
    MC.resolveMatter(s.core2, ring2, MC.optionsForMatter(ring2)[0]);
    s.core2.month = 7; MC.processConsequences(s.core2);
    const ring3 = s.core2.matters.filter(x =>
      x.context && x.context.chain && x.context.chain.ring === 3)[0];
    check(!!ring3, '第三环到箱（验收环）', ring3 && ring3.title);
    console.log('  联动样本(未精选)：', m1.title, '→', ring2.title,
      '→', ring3 && ring3.title);
  }
}

/* 4 项目阶段/验收必办 */
{
  const s = fresh(999, null), p = MC.seatProfileFor(SEATS[1][1]);
  MC.buildAgenda(s.core2, p);
  const proj = s.core2.projects[0];
  const stages = [10, 40, 80].map(v => { proj.progress = v; return MC.projectStage(proj); });
  proj.status = 'operating';
  stages.push(MC.projectStage(proj));
  check(stages.join('/') === '立项筹备/开工建设/建成攻坚/运营达产',
    '项目四阶段派生', stages.join('/'));
  proj.status = 'active'; proj.progress = 100;
  const node = MC.createProjectNode(s.core2, proj, 'acceptance', '建成验收与影响核验');
  check(node.requiredCandidate === true && /建成攻坚|运营/.test(node.title),
    '验收节点带阶段且派生必办候选', node.title);
}

/* 5 突发座位分化：科员 vs 省委书记同类不同题、exam 标记 */
{
  const samples = {};
  for (const [label, input, post] of [SEATS[0], SEATS[3]]) {
    const s = fresh(555, post), p = MC.seatProfileFor(input);
    samples[label] = {};
    for (const cat of ['temptation', 'pleading', 'crisis']) {
      s.core2.month += 3;
      const m = MC.createNonLineMatter(s.core2, p, 'line', cat, { sudden: true });
      samples[label][cat] = m && (m.title + ' [exam=' + m.sudden.exam +
        ' tier=' + m.sudden.tier + ' cost=' + MC.attentionCostOf(m) + ']');
    }
    console.log('[' + label + ' 突发]', samples[label]);
  }
  check(samples['市人社科员'].temptation !== samples['省委书记'].temptation &&
    samples['市人社科员'].crisis !== samples['省委书记'].crisis,
    '科员与省委书记突发不同题');
  check(/exam=integrity/.test(samples['省委书记'].temptation) &&
    /exam=disposal/.test(samples['省委书记'].crisis),
    '围猎考本心/突发考处置标记');
  check(/tier=prov-leader/.test(samples['省委书记'].crisis),
    '省主官专属突发档');
}

/* 6 落马关联说明不卡死（2026-12-22 外部检查）：注入即激活、
 * 经实例处置成功；旧存档停在 inbox 的突发处置时自愈激活。 */
{
  const s = fresh(31337, SEATS[2][2]);
  MC.buildAgenda(s.core2, MC.seatProfileFor(SEATS[2][1]));
  ST.svc.gen.fallenHook(s, { name: '落马关系人' });
  const fm = s.core2.matters.find(m => m.source === 'fallen-association');
  check(!!fm && fm.status === 'active', '落马关联注入即激活', fm && fm.status);
  ST.svc.gen.monthly(s);
  const ins = ST.svc.gen.instances(s).find(e => e.matterId === fm.id);
  const rec = ins && ST.svc.gen.resolve(s, ins.uid, 0);
  check(!!rec && fm.status !== 'inbox' && fm.status !== 'active',
    '落马关联可处置结案', fm.status);
  /* 旧存档自愈：手工把突发打回 inbox，处置仍须成功 */
  const s2 = fresh(31338, SEATS[2][2]);
  MC.buildAgenda(s2.core2, MC.seatProfileFor(SEATS[2][1]));
  ST.svc.gen.fallenHook(s2, { name: '旧档关系人' });
  const fm2 = s2.core2.matters.find(m => m.source === 'fallen-association');
  fm2.status = 'inbox';
  ST.svc.gen.monthly(s2);
  const ins2 = ST.svc.gen.instances(s2).find(e => e.matterId === fm2.id);
  const rec2 = ins2 && ST.svc.gen.resolve(s2, ins2.uid, 0);
  check(!!rec2 && fm2.status !== 'inbox', '旧存档 inbox 突发处置自愈', fm2.status);
}

console.log(failures.length ? '\nFAILURES: ' + failures.join('; ') : '\nALL OK');
process.exit(failures.length ? 1 : 0);
