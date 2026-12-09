'use strict';
/* 真实 index 加载、真实选项结算、真实月推进；不替换随机数，不强制审查命中。
 * node _dev/discipline-review-test.js --out=/workspace/discipline-review-results.json */
const assert = require('assert'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const loaded = require('./_loadbrowser')({ skipBoot: true });
const ST = loaded.ST, E = ST.rt.engine, G = ST.svc.gen, P = ST.svc.punish, A = ST.svc.asset;
const make = require('./_office-fixture')(ST), copy = s => JSON.parse(JSON.stringify(s));
let checks = 0;
function ok(v, text) { assert.ok(v, text); checks++; }
function eq(a, b, text) { assert.deepStrictEqual(a, b, text); checks++; }
eq(loaded.bad, [], '真实脚本顺序加载无异常');
function state(seed, role = 'C', line = 'fin') {
  const s = make(line, role, seed);
  s.date = { y: 1, m: 1 }; s.stats.months = 0; s._lastReviewAt = copy(s.date);
  s.attrs.risk = 12; s.reviewRisk = 0; s.punish = []; s.disciplineEvidence = [];
  return s;
}
function play(s, id, decide, suffix = '0') {
  const uid = 'audit:' + id + ':' + suffix;
  s.monthEvents = { y: s.date.y, m: s.date.m,
    items: [{ uid, tplId: id, incident: true, required: true, noSlot: true }], done: [] };
  const ins = G.byUid(s, uid);
  ok(ins, '真实模板可实例化：' + id);
  const index = ins.opts.findIndex(o => o.decide === decide);
  ok(index >= 0, '找到真实决定类型：' + id + '/' + decide);
  const r = G.resolve(s, uid, index);
  ok(r, '公开结算入口成功');
  return r;
}
function review(s, att = 'full') {
  if (!s.pendingReview) s.pendingReview = P.makeReview(s);
  return P.resolveReview(s, att);
}
for (const att of ['full', 'partial', 'shift', 'refuse']) {
  const s = state(70101); s.attrs.risk = 100; P.tagRisk(s, 100, 'integrity');
  eq(review(s, att).outcome, 'none', '风险与线索满分不能代替违规事实：' + att);
  eq(s.punish.length, 0, '不能因为态度不好凭空认定受贿');
}
const clean = state(70102);
eq(P.makeReview(clean).kind, 'routine', '例行来文有独立来源');
for (const [id, role] of [['trap.P1.h', 'C'], ['trap.P2.h', 'D'], ['trap.M5.h', 'M'],
  ['trap.M3.f', 'C'], ['trap.S3.n', 'M']]) {
  const s = state(70103, role);
  if (id === 'trap.S3.n') { s.post = make('gov', 'M', 70103).post; s.lv = s.post.lv; }
  const before = A.total(s);
  play(s, id, 'procedural');
  eq(A.total(s), before, '封存、退交及如实报告不生成非法资产：' + id);
  eq(P.pendingEvidence(s).length, 0, '合法程序不制造违规事实');
  eq((s.trapLedger || []).length, 0, '合法程序不挂新违规旧账');
  eq(review(s).outcome, 'none', '合法程序无处分');
}
for (const id of ['trap.C4.a', 'trap.P1.h']) {
  const s = state(70104), before = s.attrs.risk;
  const rec = play(s, id, 'improper');
  ok(s.attrs.risk - before >= 12, '受贿风险大幅上升，包括低即时线索的挂账方式');
  eq(P.pendingEvidence(s).length, 1, '实际收钱留可审结事实');
  const uid = rec.uid;
  P.tagRisk(s, -100, 'duty');
  ST.svc.apply.delta(s, { risk: -12 });
  ok(P.pendingEvidence(s).length === 1, '好事及线索分下降不抹违规');
  ok(P.riskFloor(s) > 0 && s.attrs.risk >= P.riskFloor(s), '未审结事实保留风险底线');
  const out = review(s, 'full');
  ok(out.outcome !== 'none', '全部交代可从宽，但实际受贿不免处分');
  eq(P.pendingEvidence(s).length, 0, '核实并处分后结案');
  const count = s.punish.length;
  if (s.over) eq(review(s), null, '司法终局不能再次审查');
  else eq(review(s).outcome, 'none', '同一事实不会重复处分');
  eq(s.punish.length, count, '已处理处分数量不增加');
  eq(s.disciplineEvidence.find(e => e.uid === uid).status, 'handled', '事实与处分结果关联');
}
const over = state(70105);
over.post = make('pub', 'C', 70105).post; over.lv = over.post.lv;
play(over, 'trap.C1.b', 'improper');
ok(over.attrs.risk >= 22, '越权风险至少加10');
ok(review(over).outcome !== 'none', '实际越权能查明并处理');
const procedural = state(70106, 'D');
procedural.post = make('transport', 'D', 70106).post; procedural.lv = procedural.post.lv;
play(procedural, 'crisis.D4.a', 'tradeoff');
eq(P.pendingEvidence(procedural).length, 1, '应急留痕不齐同样接受核查');
const exempt = review(procedural);
eq(exempt.outcome, 'none', '有记录和合理说明的轻微程序瑕疵可免处分');
eq(exempt.exemptCount, 1, '无处分结论明确记载从宽理由');
eq(procedural.disciplineEvidence[0].status, 'exempt', '免处分也真正审结');
const medical = state(70107);
play(medical, 'crisis.C1.c', 'improper');
eq(P.pendingEvidence(medical).length, 0, '病体硬撑办事不顺不自动认定违法');
const financial = state(70115);
A.init(financial).illegal = 1000000;
const stockRisk = financial.attrs.risk;
ok(A.takeOffer(financial).ok, '低价股票通过真实资产入口成交');
eq(financial.attrs.risk - stockRisk, 12, '实际接股提高面板风险12');
ok(review(financial).outcome !== 'none', '利益股票接受行为可以查明');
const laundered = state(70116);
A.init(laundered).laundered = 100000;
A.yearEnd(laundered, []);
ok(laundered.attrs.risk >= 24 && P.pendingEvidence(laundered).length === 1,
  '非法资金洗白提高风险并留下独立事实');
ok(review(laundered).outcome !== 'none', '洗白行为可以处理');
const anomaly = state(70117);
anomaly.money = 10000000;
A.yearEnd(anomaly, []);
eq(P.pendingEvidence(anomaly).length, 0, '单纯财产超收入是待核线索');
eq(review(anomaly).outcome, 'none', '不能仅凭财产异常自动认定受贿');
const chain = state(70118);
const chainDelta = ST.svc.inst.optDelta(chain, 'poor', 1, { corrupt: true },
  { chainDelta: { poor: { risk: 3 } } }, null, { decide: 'improper' });
ok(chainDelta.review >= 15 && chainDelta.risk >= 12 && chainDelta.discipline.proven,
  '链环同样结算实际涉腐风险与事实');
ST.svc.apply.delta(chain, chainDelta, { uid: 'chain-corrupt', tier: 'poor' });
ok(review(chain).outcome !== 'none', '链环涉腐与日常行为共用审查');
const frozen = state(70108);
P.add(frozen, 'warn');
play(frozen, 'trap.C4.a', 'improper');
for (let m = 0; m < 6 && !frozen.pendingReview; m++) E.nextMonth(frozen);
ok(frozen.pendingReview, '处分期的新违规仍触发审查');
ok(review(frozen).outcome !== 'none', '处分期新违规可以另行处理');
eq(frozen.punish.length, 2, '新事实追加一次处分');
const relapse = state(70109);
P.add(relapse, 'major', { fromReview: true, nature: 'duty' });
P.recordEvidence(relapse, { nature: 'duty', points: 25, proven: true, mitigable: false },
  'new-duty', '新发生的严重失职'); relapse.attrs.risk = 40;
eq(review(relapse, 'partial').outcome, 'demote', '近三年同类记大过再犯逐级加重到降级');
const batch = state(70110);
play(batch, 'trap.P1.h', 'improper', 'first');
batch.pendingReview = P.makeReview(batch);
P.recordEvidence(batch, { nature: 'style', points: 10, proven: true, mitigable: false },
  'later-fact', '本次审查范围以外的新行为');
review(batch);
eq(P.pendingEvidence(batch).map(e => e.uid), ['later-fact'], '本次范围外的事实不能被一并清账');
ok(batch.reviewRisk >= 80, '未核查的新事实线索保留');
const legacy = state(70111);
delete legacy.disciplineEvidence;
legacy.cvLog = [{ uid: 'old-bribe', tplId: 'trap.P1.h', y: 1, m: 1, decide: 'improper',
  body: '收信封接受请托' }];
legacy.reviewRisk = 0; legacy.riskLedger = { integrity: 12 };
eq(P.pendingEvidence(legacy).length, 1, '旧档明确受贿记录恢复为待审事实');
ok(review(legacy).outcome !== 'none', '旧档低线索分仍能查明');
const legacyDone = copy(legacy); delete legacyDone.disciplineEvidence;
eq(P.pendingEvidence(legacyDone).length, 0, '旧档已处分的历史不重复恢复');
const oldUnmarked = state(70113);
delete oldUnmarked.disciplineEvidence;
oldUnmarked.cvLog = [{ uid: 'old-duty', tplId: 'gov.C4.b', y: 1, m: 1,
  decide: 'improper', body: '虚记已答复直接办结' }];
eq(P.pendingEvidence(oldUnmarked).length, 1, '旧档明确失职和造假决定同样恢复');
const legacyRiskOnly = state(70114); delete legacyRiskOnly.disciplineEvidence;
legacyRiskOnly.attrs.risk = 100; legacyRiskOnly.riskLedger = { integrity: 100 };
eq(review(legacyRiskOnly).outcome, 'none', '无行为记录的旧风险台账不能造罪');
const save = ST.rt.save;
const persisted = state(70112);
play(persisted, 'trap.P1.h', 'improper'); persisted.pendingReview = P.makeReview(persisted);
const serialized = save.exportText(persisted);
const imported = save.importText(serialized, 0);
eq(imported, true, '待审事实可导入');
const restored = save.slotRead(0);
eq(restored.disciplineEvidence, persisted.disciplineEvidence, '事实原样恢复');
eq(restored.pendingReview, persisted.pendingReview, '审查范围原样恢复');
eq(restored.rng, persisted.rng, '读档不消耗随机流');
eq(review(restored), review(copy(persisted)), '相同存档得出同一结论');
for (const change of [
  s => { s.disciplineEvidence[0].points = -1; },
  s => { s.disciplineEvidence[0].status = 'invented'; },
  s => { s.disciplineEvidence[0].proven = 'true'; },
  s => { s.disciplineEvidence.push(copy(s.disciplineEvidence[0])); },
  s => { s.pendingReview.evidenceIds = {}; }
]) {
  const s = copy(persisted); change(s);
  assert.throws(() => save.importText(save.exportText(s)), /存档/, '无效证据存档被拒绝'); checks++;
}

const cohorts = {};
for (const scenario of ['routine', 'bribe', 'repeated', 'overreach', 'procedural']) {
  const rows = [];
  for (let i = 0; i < 128; i++) {
    const s = state(880001 + i * 17, scenario === 'procedural' ? 'D' : 'C',
      scenario === 'procedural' ? 'transport' : scenario === 'overreach' ? 'pub' : 'fin');
    if (scenario === 'bribe' || scenario === 'repeated') {
      play(s, 'trap.P1.h', 'improper', 'a');
      if (scenario === 'repeated') {
        play(s, 'trap.P1.h', 'improper', 'b'); play(s, 'trap.P1.h', 'improper', 'c');
      }
    } else if (scenario === 'overreach') play(s, 'trap.C1.b', 'improper');
    else if (scenario === 'procedural') play(s, 'crisis.D4.a', 'tradeoff');
    else { s.attrs.risk = 95; P.tagRisk(s, 95, 'integrity'); }
    const riskAtStart = s.attrs.risk;
    let month = 0, conclusion = null;
    while (!conclusion && month < 6) {
      E.nextMonth(s); month++;
      if (s.pendingReview) conclusion = review(s, 'full');
    }
    rows.push({ seed: s.seed, riskAtStart, month: conclusion ? month : null,
      outcome: conclusion ? conclusion.outcome : null, pending: P.pendingEvidence(s).length });
  }
  const reviewed = rows.filter(r => r.outcome !== null), punished = rows.filter(r => r.outcome && r.outcome !== 'none');
  cohorts[scenario] = { n: rows.length, reviewed: reviewed.length, punished: punished.length,
    meanMonths: +(reviewed.reduce((n, r) => n + r.month, 0) / reviewed.length).toFixed(2),
    maxMonths: Math.max(...reviewed.map(r => r.month)), within3: reviewed.filter(r => r.month <= 3).length,
    initialRisk: rows[0].riskAtStart, rows };
  eq(reviewed.length, rows.length, '六个月内全部完成核查：' + scenario);
  eq(punished.length, ['routine', 'procedural'].includes(scenario) ? 0 : rows.length,
    '实际违规有处理，例行及可说明程序无误罚：' + scenario);
  ok(rows.every(r => r.pending === 0), '核查真正审结：' + scenario);
}
const root = path.join(__dirname, '..'), html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const sourceFiles = ['index.html', ...Array.from(html.matchAll(/<script\s+src="([^"]+)"\s*><\/script>/g),
  m => m[1]).filter(p => p !== 'boot.js')].map(p => ({
  path: p, sha256: crypto.createHash('sha256').update(fs.readFileSync(path.join(root, p))).digest('hex')
}));
const result = { checks, runtimeHash: crypto.createHash('sha256').update(JSON.stringify(sourceFiles)).digest('hex'),
  sourceFiles, seedRange: '880001 + i*17, i=0..127', cohorts,
  limits: ['控制单一行为后的六个月短生涯；完整生涯晋升概率另行验证', '未替换随机数或改变生产配置'] };
const out = process.argv.find(a => a.startsWith('--out='));
if (out) fs.writeFileSync(out.slice(6), JSON.stringify(result, null, 2) + '\n');
console.log(checks + '/' + checks + ' PASS：真实选项、事实审查、存档及640个短生涯');
console.log(JSON.stringify(Object.fromEntries(Object.entries(cohorts).map(([k, v]) => [k, {
  n: v.n, reviewed: v.reviewed, punished: v.punished, meanMonths: v.meanMonths,
  maxMonths: v.maxMonths, within3: v.within3, initialRisk: v.initialRisk
}])), null, 2));
