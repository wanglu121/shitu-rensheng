'use strict';
/* 基础设定对齐：学历定起始职级、出身隔离、晋升门槛随职级变化、退休年龄分档、
   降级处分真实降级、平级重用与轮岗真实落地。
   测的是新引擎真实存在的机制：E.newRun / ST.svc.entry.accept / ST.svc.postpath.candidate /
   PR.canApply 的资格项 / E.retireAge / ST.svc.punish.add /
   ST.svc.offers.makePending / ST.svc.offers.apply。 */
const assert = require('assert');
const loaded = require('./_loadbrowser')({skipBoot:true}), ST = loaded.ST;
const {promote:PR, offers:OF, office:O, postpath:PP, punish:PUN, rng:R, entry:EN} = ST.svc;
const E = ST.rt.engine;
let checks = 0;
function ok(v,msg){assert.ok(v,msg);checks++;}
function eq(a,b,msg){assert.deepStrictEqual(a,b,msg);checks++;}

/* 玩家一律由引擎生成：newRun → entry.accept → postpath.candidate */
function player(seed, lv, band) {
  const s = E.newRun(seed, {education:'bachelor'});
  EN.accept(s);
  s.lv = lv;
  s.post = PP.candidate(s, R.at(seed, 'foundation'), {band, lv, sys:'gov', kind:'chief'});
  s.post.lv = lv;
  s.date = {y:20, m:6};
  s.age = 44;
  s.stats = {months:230, eventsDone:0, promote:0};
  s.lastPromoMonth = 90; s.lastMoveMonth = 180;
  s.attrs = {pol:0, health:85, rep:60, sub:60, net:40, circle:20, risk:10};
  s.perf = {year:19, score:85, band:'good'};
  s.perfLog = []; s.punish = []; s.perfPlan = null;
  s.pendingOffer = null; s.pendingReview = null; s.reviewRisk = 0; s.stayFix = 0;
  return s;
}

function main() {
  eq(loaded.bad, [], '真实脚本全部加载');

  /* ① 学历决定起始职级与起始年龄 */
  for (const [edu, lv, age] of [['bachelor',0,22], ['master',1,24], ['doctor',2,27]]) {
    for (const seed of [61001, 61002, 61003]) {
      const s = E.newRun(seed, {education:edu});
      eq(s.education, edu, '开局按学历定人：' + edu);
      eq(s.lv, lv, '学历' + edu + '起级为 lv' + lv);
      eq(s.age, age, '学历' + edu + '起级年龄为 ' + age);
      ok(ST.cfg.ranks.educationStartLv[edu] === lv, '设定表里学历' + edu + ' 的起始职级就是 lv' + lv);
    }
  }

  /* ② 出身隔离：出身不进人物状态，也不进属性 */
  for (const [edu] of [['bachelor'], ['master'], ['doctor']]) {
    for (const seed of [61001, 61002, 61003]) {
      const plain = E.newRun(seed, {education:edu});
      const born = E.newRun(seed, {education:edu, origin:'merchant'});
      ok(!('origin' in born), '出身不写进人物状态：' + edu);
      eq(born.attrs, plain.attrs, '出身不影响属性初值：' + edu);
      eq(born.lv, plain.lv, '出身不影响起始职级：' + edu);
      eq(born.age, plain.age, '出身不影响起始年龄：' + edu);
    }
  }

  /* ③ 晋升门槛项随职级变化：按门槛项的 label/reason 断言，不用内部键 */
  const POL = 260;
  for (const lv of [5, 6, 7, 8, 9, 10, 11]) {
    const s = player(62000 + lv, lv, lv <= 6 ? 'city' : 'province');
    s.polLedger = [{y:20, m:8, amount:POL, note:'任职期政绩'}];
    const item = PR.canApply(s).items.filter(x => x.label === '政绩积累')[0];
    if (lv < 6) {
      ok(!item, '正处级以下不设政绩门槛项：lv' + lv);
      continue;
    }
    ok(!!item, '正处级起设政绩门槛项：lv' + lv);
    eq(item.need, '达到本级要求', '政绩门槛只给定性要求文案：lv' + lv);
    if (lv <= 8) {
      eq(item.ok, true, '同一笔政绩在低职级已达标：lv' + lv);
      eq(item.cur, '已达本级要求', '达标时门槛项显示定性结论：lv' + lv);
    } else {
      eq(item.ok, false, '同一笔政绩在高职级不达标：lv' + lv);
      eq(item.cur, '未达本级要求', '未达标时门槛项显示定性结论：lv' + lv);
      ok(/政绩积累未达本级要求/.test(item.reason), '未达标时门槛项给出原因：lv' + lv);
    }
  }

  /* ④ 退休年龄随职级分档 */
  const retire = [8, 9, 10, 11, 12, 13].map(lv => E.retireAge(player(63000 + lv, lv, lv >= 9 ? 'central' : 'province')));
  eq(retire, [60, 63, 66, 70, 75, 75], '退休年龄按职级分档（60/63/66/70/75）');
  ok(retire.every((a, i) => i === 0 || a >= retire[i-1]), '退休年龄逐级不降');

  /* ⑤ 降级处分真实改变职级 */
  for (const seed of [64001, 64002, 64003]) {
    const s = player(seed, 8, 'province');
    const rec = PUN.add(s, 'demote');
    ok(!!rec && rec.demoted === true, '降级处分成立');
    eq(rec.demoteTo, 7, '降级目标职级低一级');
    ok(!!s.pendingOffer && s.pendingOffer.type === 'demote', '降级后给出待择的降级岗位');
    eq(s.pendingOffer.list.length, 1, '降级只给一个待择岗位');
    eq(s.pendingOffer.list[0].lv, 7, '待择岗位就是降级后的职级');
    eq(s.lv, 8, '择岗落定前职级未变');
    ok(!!OF.apply(s, 0), '降级任命可以落地');
    eq(s.lv, 7, '落地后职级真实下降');
    eq(s.post.lv, 7, '新岗位职级与降级后一致');
  }

  /* ⑥ 平级重用与轮岗：候选池可生成、准入通过、任命真实落地 */
  for (const type of ['reuse', 'rotate']) {
    for (const seed of [65001, 65002, 65003]) {
      const s = player(seed, 8, 'province');
      s.stayFix = 0.21;
      const pend = OF.makePending(s, type);
      ok(!!pend && pend.list.length > 0, '真实候选池可生成：' + type);
      const chosen = pend.list[0];
      ok(O.assess(s, chosen, type).ok, '待任岗位通过任职准入：' + type);
      eq(chosen.lv, s.lv, '平级调动的候选与本人同职级：' + type);
      ok(!!OF.apply(s, 0), '任命可以落地：' + type);
      eq(s.lv, 8, '平级调动不改变职级：' + type);
      eq(s.post.title, chosen.title, '落地后职务与所选岗位一致：' + type);
      eq(s.post.deptName, chosen.deptName, '落地后机关与所选岗位一致：' + type);
      eq(s.stayFix, 0.21, '平级调动保留停留修正：' + type);
      eq(OF.apply(s, 0), null, '不得重复任命：' + type);
    }
  }
}
try { main(); }
catch (err) { console.error('FAIL：' + ((err && err.message) || err)); process.exit(1); }
console.log(checks + '/' + checks + ' PASS：学历定级、出身隔离、晋升门槛随职级、退休分档、降级与平级落地');
process.exit(0);
