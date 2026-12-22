'use strict';
/* 高层补缺竞争：候选名单、年度实缺池、补缺核验与录取后的任命。
   测的是新引擎 promote/offers/office 服务真实存在的机制：
   PR.seniorCandidates / PR.seniorSlots / PR.seniorStanding / PR.vacancy /
   PR.seniorAppointments / PR.seniorAppointment / OF.seniorSeats / O.assess。
   不再手工挑「自然夹具」种子：直接对一批种子统计真实行为。 */
const assert = require('assert');
const loaded = require('./_loadbrowser')({skipBoot:true}), ST = loaded.ST;
const {promote:PR, offers:OF, office:O, postpath:PP, rng:R, entry:EN} = ST.svc;
const E = ST.rt.engine;
let checks = 0;
function ok(v,msg){assert.ok(v,msg);checks++;}
function eq(a,b,msg){assert.deepStrictEqual(a,b,msg);checks++;}

/* 玩家一律由引擎生成：newRun → entry.accept → postpath.candidate */
function senior(seed, lv, pol) {
  const s = E.newRun(seed, {education:'bachelor'});
  EN.accept(s);
  s.lv = lv;
  s.post = PP.candidate(s, R.at(seed, 'senior-vacancy'), {band: PP.bandPool(lv)[0], lv, sys:'gov'});
  s.post.lv = lv;
  s.date = {y:30, m:6};
  s.age = 50;
  s.stats = {months:300, eventsDone:0, promote:0};
  s.lastPromoMonth = 120; s.lastMoveMonth = 240;
  s.attrs = {pol:0, health:85, rep:70, sub:70, net:55, circle:20, risk:5};
  s.reviewRisk = 0; s.punish = []; s.pendingReview = null; s.pendingOffer = null;
  s.perf = {year:29, band:'good', score:82}; s.perfLog = [];
  s.polLedger = [{y:29, m:8, amount:pol, note:'任职期政绩'}];
  s.stayFix = 0;
  return s;
}

const SEEDS = [760000, 760001, 760002, 760003, 760004, 760005, 760006, 760007];
/* 各级的政绩门槛不同，用刚够过门槛的政绩（等级越高门槛越高） */
const LEVELS = [[8, 300], [9, 320], [10, 400], [11, 450]];

function main() {
  eq(loaded.bad, [], '真实脚本全部加载');
  const model = ST.cfg.score.seniorVacancies;
  let withCandidates = 0, wins = 0, losses = 0, noVacancy = 0, winset = 0, lossset = 0;

  for (const [lv, pol] of LEVELS) {
    const rule = model.tiers[lv];
    ok(!!rule, '本级走高层补缺竞争规则：lv' + lv);
    for (const seed of SEEDS) {
      const tag = 'lv' + lv + '/seed' + seed;
      const s = senior(seed, lv, pol);

      /* ① 候选名单：人数、来源与齐备程度 */
      const cands = PR.seniorCandidates(s);
      if (cands.length) withCandidates++;
      ok(cands.length >= 1, '本轮高层竞争有候选对手：'+tag);
      const slots = PR.seniorSlots(s);
      const seats = OF.seniorSeats(s, s.date.y);
      const usable = seats.filter(x => O.assess(s, x, 'promote').ok);
      ok(slots >= 1, '本级有可录取的实缺名额：'+tag);
      ok(slots <= usable.length, '录取名额不超过年度实缺池：'+tag);
      const cap = Math.max(slots + 1, Math.ceil(slots * model.applicantsPerSeat)) - 1;
      ok(cands.length >= slots, '候选人数不少于录取名额（竞争真实存在）：'+tag);
      ok(cands.length <= cap, '候选人数不超过竞争模型算出的对手上限：'+tag);
      const standing = PR.seniorStanding(s);
      eq(standing.slots, slots, '竞争榜名额与年度实缺一致：'+tag);
      eq(standing.complete, cands.length === cap, '候选名单齐备与否如实反映在竞争榜上：'+tag);
      eq(standing.total, cands.length + 1, '竞争榜含本人与全部候选：'+tag);

      cands.forEach(c => {
        const p = c.profile.post;
        ok(p && p.title && p.org && p.org.top, '候选是真实建制岗位：'+tag);
        eq(p.lv, lv, '候选与本人同职级（同级竞争）：'+tag);
        ok(PP.bandPool(lv).indexOf(p.band) >= 0, '候选层级档在本级可任范围：'+tag);
        ok(O.assess({lv:c.profile.lv, post:{}, date:c.profile.date}, p, 'rotate').ok,
          '候选岗位本身可任（真实准入）：'+tag);
        ok(!!c.name && !!c.label, '候选有名有姓：'+tag);
        ok(typeof c.profile.score === 'number' || typeof PR.seniorScore(c.profile).score === 'number',
          '候选有可比的综合评分：'+tag);
      });

      /* ② 补缺期：期内待核验、期外不开放 */
      eq(PR.vacancy(s).status, 'ready', '补缺期内给出待核验机会：'+tag);
      const outside = senior(seed, lv, pol);
      outside.date.m = 1;
      eq(PR.vacancy(outside).status, 'outside', '补缺期外不开放高层考察：'+tag);

      /* ③ 实际考察：胜出与落选都要能观测到 */
      const res = PR.tryPromote(s);
      if (!res.called) {
        /* 本轮核验没出缺：不算考察，也不产生录取 */
        noVacancy++;
        eq(res.vacancy, 'none', '本轮核验无缺时不发起考察：'+tag);
        eq(s.seniorRounds, undefined, '无缺不产生考察记录：'+tag);
        eq(PR.seniorAppointment(s), null, '无缺时没有可任命席位：'+tag);
        continue;
      }
      ok(res.rank >= 1 && res.rank <= standing.total, '考察给出竞争排名：'+tag);
      eq(res.ok, res.rank <= slots, '录取与否由排名与名额决定：'+tag);
      if (res.ok) {
        wins++; winset++;
        eq(s.seniorRounds[0].won, true, '考察胜出记入本轮结果：'+tag);
        const appt = PR.seniorAppointment(s);
        ok(!!appt, '胜出后给出可任命席位：'+tag);
        eq(appt.lv, lv + 1, '任命席位是目标级实缺：'+tag);
        ok(usable.some(x => x.title === appt.title && x.deptName === appt.deptName),
          '任命席位出自年度实缺池：'+tag);
        ok(PR.seniorAppointments(s).length <= usable.length, '可任席位不超过年度空缺池：'+tag);
        eq(PR.vacancy(s).status, 'filled', '本轮考察后席位落实：'+tag);
      } else {
        losses++; lossset++;
        ok(res.rank > slots, '落选是排名落在录取名额之外：'+tag);
        eq(s.seniorRounds[0].won, false, '落选记入本轮结果：'+tag);
        eq(PR.seniorAppointment(s), null, '落选时没有可任命席位：'+tag);
        eq(PR.seniorAppointments(s).length, 0, '落选时不列可任席位：'+tag);
      }
    }
  }
  ok(withCandidates > 0, '至少存在有候选对手的种子');
  ok(wins > 0, '胜出的轮次能被观测到');
  ok(losses > 0, '落选的轮次能被观测到');
  ok(winset > 0 && lossset > 0, '高层竞争既有胜出也有落选');
}
try { main(); }
catch (err) { console.error('FAIL：' + ((err && err.message) || err)); process.exit(1); }
console.log(checks + '/' + checks + ' PASS：高层候选名单、年度实缺池、补缺核验与录取任命');
process.exit(0);
