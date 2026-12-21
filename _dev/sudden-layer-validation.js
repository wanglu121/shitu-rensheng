'use strict';
/* 突发层恢复验证（2026-12-21 wang 纠正）：
 * 围猎/说情/突发独立通道，不占几选几名额，强制弹窗处置，
 * 不能交办/暂缓/自动处置；频率恢复原校准（约0.87次/年、间隔≥2月）。
 * 用法：node _dev/sudden-layer-validation.js */
const ST = require('./_loadall')();
const MC = ST.svc.matterCore;
let failures = [];
function check(cond, label, detail) {
  if (!cond) failures.push(label + (detail ? ' :: ' + detail : ''));
  console.log((cond ? 'PASS ' : 'FAIL ') + label + (detail ? ' :: ' + detail : ''));
  return cond;
}
function fresh(seed, month) {
  const s = { seed: seed, date: { y: 2027, m: 1 }, attrs: {}, cvLog: [],
    post: { band: 'county', kind: 'chief', title: '县委书记', deptName: '临湖县委',
      sys: 'party', org: { top: '临湖县委', band: 'county' },
      prov: '河东省', city: '安平市', county: '临湖县' } };
  MC.init(s); s.core2.seed = seed; s.core2.month = month || 1; return s;
}
const profileInput = { line: 'party-lead', band: 'county', kind: 'chief',
  scope: 'committee', sys: 'party', title: '县委书记' };

/* 1 频率：200 个种子 × 10 年排期 */
let total = 0, years = 0, gapOk = true, dist = [0, 0, 0, 0];
for (let seed = 1; seed <= 200; seed++) {
  const core = { seed: seed * 7919 };
  for (let y = 1; y <= 10; y++) {
    const ms = MC.suddenScheduleMonths(core, y);
    total += ms.length; years += 1; dist[ms.length] += 1;
    for (let i = 1; i < ms.length; i++) if (ms[i] - ms[i - 1] < 2) gapOk = false;
    if (ms.some(m => m < 2 || m > 12)) gapOk = false;
  }
}
check(Math.abs(total / years - 0.87) < 0.08, '年均突发约0.87次', (total / years).toFixed(3));
check(gapOk, '同年间隔≥2月且首月不出');
console.log('  年次数分布 0/1/2/3 =', dist.map(d => (d / years).toFixed(3)).join('/'),
  '（原权重 0.38/0.42/0.16/0.04）');

/* 2 长局真实生成：12 种子 × 120 月，类别齐全、不连重、普通箱满 */
const catCount = {}; let suddenTotal = 0, inboxShort = 0, quotaTouched = 0;
for (let seed = 1; seed <= 12; seed++) {
  const s = fresh(seed * 104729, 1);
  const profile = MC.seatProfileFor(profileInput);
  for (let m = 1; m <= 120; m++) {
    s.core2.month = m; s.core2.agenda = null; s.core2.supplyKey = null;
    const agenda = MC.buildAgenda(s.core2, profile);
    if (agenda.length < (profile.inboxSize || 6)) inboxShort += 1;
    if (agenda.some(x => x.interrupt)) quotaTouched += 1;
    MC.handleInboxMonth(s.core2, 'robust', s);
    if (m < 120) MC.advanceMonth(s.core2, s.seed);
  }
  (s.core2.suddenLog || []).forEach(x => {
    suddenTotal += 1; catCount[x.category] = (catCount[x.category] || 0) + 1;
  });
  const log = s.core2.suddenLog || [];
  for (let i = 1; i < log.length; i++)
    if (log[i].category === log[i - 1].category)
      check(false, '类别不连重 seed' + seed);
}
check(suddenTotal > 60, '长局突发真实生成', suddenTotal + ' 件/12局×10年');
check(catCount.temptation > 0 && catCount.pleading > 0 && catCount.crisis > 0,
  '围猎/说情/突发三类齐全', JSON.stringify(catCount));
/* 同座位连跑10年的合成局普通供给本身有短箱月（与突发无关，
 * 突发月构成已单独验不挤箱）；这里只卡短箱率不因突发恶化。 */
check(inboxShort / (12 * 120) < 0.15, '普通收件箱短箱率受控（合成长局）',
  '短箱月=' + inboxShort + '/1440');
check(quotaTouched === 0, '突发从不进普通议程');

/* 3 强制处置：不能交办/暂缓/自动处置；满额可办不扣健康 */
const s3 = fresh(424242, 5);
const p3 = MC.seatProfileFor(profileInput);
MC.buildAgenda(s3.core2, p3);
const beforeIds = s3.core2.agenda.matterIds.join();
const sm = MC.createNonLineMatter(s3.core2, p3, 'team', 'pleading', { sudden: true });
check(!!sm && sm.interrupt && sm.sudden.label === '说情', '说情突发件生成', sm && sm.title);
check(s3.core2.agenda.matterIds.join() === beforeIds, '生成不挤普通收件箱');
check((s3.core2.agenda.incidentIds || []).includes(sm.id), '挂 incidentIds 独立通道');
check(MC.attentionCostOf(sm) === 0 && sm.attentionCost === 0, '不占亲办名额');
check(MC.disposeMatter(s3.core2, sm, 'delegate-deputy').ok === false, '不能交办');
check(MC.disposeMatter(s3.core2, sm, 'defer-observe').ok === false, '不能暂缓');
const inst = MC.monthlyInstances(s3).find(i => i.matterId === sm.id);
check(!!inst && inst.incident && inst.suddenLabel === '说情' &&
  inst.dispositionOpts.length === 0 && inst.personalAvailable,
  '实例标突发/说情且无处置项');
s3.core2.agenda.attentionUsed = s3.core2.agenda.attentionBudget;
const healthBefore = s3.core2.health;
const rec = MC.resolveInstance(s3, inst.uid, 1); /* aggressive 接受说情 */
check(!!rec && rec.noSlot === true, '亲办满额仍可处置突发');
check(s3.core2.agenda.attentionUsed === s3.core2.agenda.attentionBudget &&
  s3.core2.health === healthBefore, '处置不占名额不扣健康');
check(s3.core2.redlineLog.some(r => r.category === 'pleading') &&
  ((s3.core2.pendingDisciplineFacts || []).some(f => /说情/.test(f.note || '')) ||
   JSON.stringify(s3.disciplineEvidence || {}).indexOf('说情') >= 0),
  '接受说情红线+处分事实入账');

/* 4 未处置不被月结自动处置 */
const s4 = fresh(777, 5);
const p4 = MC.seatProfileFor(profileInput);
MC.buildAgenda(s4.core2, p4);
const sm4 = MC.createNonLineMatter(s4.core2, p4, 'team', 'temptation', { sudden: true });
MC.advanceMonth(s4.core2, s4.seed);
check(['active', 'escalated', 'inbox'].includes(sm4.status) &&
  !(s4.core2.lastAutoDisposed || []).some(x => x.matterId === sm4.id),
  '月结不自动处置突发', sm4.status);
s4.core2.agenda = null;
MC.buildAgenda(s4.core2, p4);
check((s4.core2.agenda.incidentIds || []).includes(sm4.id), '跨月仍在突发通道阻断');

/* 5 存档往返：sudden 字段与 incidentIds 不丢 */
const s5 = fresh(999, 5);
const p5 = MC.seatProfileFor(profileInput);
MC.buildAgenda(s5.core2, p5);
const sm5 = MC.createNonLineMatter(s5.core2, p5, 'team', 'crisis', { sudden: true });
const round = JSON.parse(JSON.stringify(s5.core2));
const rm = round.matters.find(m => m.id === sm5.id);
check(!!rm && rm.interrupt && rm.sudden.category === 'crisis' &&
  round.agenda.incidentIds.includes(sm5.id), '存档往返突发字段完整');

console.log(failures.length ? '\nFAILURES: ' + failures.length : '\nALL OK');
process.exit(failures.length ? 1 : 0);
