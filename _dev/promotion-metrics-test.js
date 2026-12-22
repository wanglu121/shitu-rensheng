'use strict';
/* 晋升指标：六项归一化的单调性、健康只管去向、廉洁项、处分冻结与晋升随机流。
   测的是新引擎 promote 服务真实存在的机制：PR.norms / PR.S / PR.prob /
   PR.canApply / PR.tryPromote / PR.placement。 */
const assert = require('assert');
const loaded = require('./_loadbrowser')({skipBoot:true}), ST = loaded.ST;
const {promote:PR, punish:PUN, postpath:PP, rng:R, entry:EN} = ST.svc;
const E = ST.rt.engine;
let checks = 0;
function ok(v,msg){assert.ok(v,msg);checks++;}
function eq(a,b,msg){assert.deepStrictEqual(a,b,msg);checks++;}
const copy = s => JSON.parse(JSON.stringify(s));
/* 非高层职级的晋升概率就是概率本身；高层走竞争榜，这里用不到。 */
const chance = info => (info && info.senior) ? info.S : info.p;

/* 玩家一律由引擎生成：newRun → entry.accept → postpath.candidate */
function player(seed, lv, band, kind) {
  const s = E.newRun(seed, {education:'bachelor'});
  EN.accept(s);
  s.lv = lv;
  s.post = PP.candidate(s, R.at(seed, 'promo-metrics'), {band, lv, sys:'gov', kind: kind});
  s.post.lv = lv;
  s.date = {y:12, m:6};
  s.age = 40;
  s.stats = {months:180, eventsDone:0, promote:0};
  s.lastPromoMonth = 0; s.lastMoveMonth = 0;
  s.attrs = {pol:0, health:80, net:60, sub:70, rep:80, circle:30, risk:10};
  s.perf = {year:11, score:85, band:'good'};
  s.perfLog = [];
  /* 任职期政绩：正处级起有政绩门槛，基准值取刚好够过 lv6 门槛 */
  s.polLedger = [{y:12, m:1, amount:200, note:'任职期政绩'}];
  s.punish = []; s.perfPlan = null;
  s.pendingOffer = null; s.pendingReview = null; s.reviewRisk = 0; s.stayFix = 0;
  return s;
}

function main() {
  eq(loaded.bad, [], '真实脚本全部加载');

  for (const seed of [41001, 41002, 41003]) {
    for (const [lv, band, kind] of [[2,'county','staff'], [4,'county','chief'], [6,'city','chief']]) {
      const s = player(seed, lv, band, kind);
      const tag = 'lv' + lv + '/seed' + seed;
      const baseS = PR.S(s).S;
      const baseP = PR.prob(s);
      const baseN = PR.norms(s);
      ok(baseP && typeof baseP.p === 'number', '非高层职级给概率晋升：'+tag);
      eq(baseN.f7, 1, '无处分无审查风险时廉洁项 f7 为 1：'+tag);

      /* ① 提高人脉/僚属/口碑：综合分严格上升，晋升概率不下降 */
      for (const key of ['net','sub','rep']) {
        const more = copy(s);
        more.attrs[key] += 10;
        ok(PR.S(more).S > baseS, '提高'+key+'提高晋升综合分：'+tag);
        ok(chance(PR.prob(more)) >= chance(baseP), '提高'+key+'不降低晋升概率：'+tag);
      }

      /* ② 健康不进评分，只决定任职去向 */
      const sick = copy(s);
      sick.attrs.health = 40;
      eq(PR.S(sick).S, baseS, '健康不进入晋升评分：'+tag);
      eq(PR.prob(sick).p, baseP.p, '健康不改变晋升概率：'+tag);
      ok(!('health' in PR.norms(sick)) && !('f6' in PR.norms(sick)), '六项归一化里没有健康项：'+tag);
      eq(PR.placement(s).idle, false, '健康正常时按现职安排去向：'+tag);
      ok(PR.placement(sick).idle === true && PR.placement(sick).reason === '健康欠佳',
        '健康欠佳改走闲职安置（健康只管去向）：'+tag);

      /* ③ 政绩未饱和时增加政绩提高综合分，饱和后不再变化 */
      const pol1 = copy(s); pol1.polLedger = [{y:12, m:1, amount:120, note:'政绩测试'}];
      const pol2 = copy(s); pol2.polLedger = [{y:12, m:1, amount:160, note:'政绩测试'}];
      ok(PR.norms(pol1).f2 < 1, '测试用的政绩还没饱和：'+tag);
      ok(PR.norms(pol2).f2 > PR.norms(pol1).f2, '未饱和时政绩归一化随政绩上升：'+tag);
      ok(PR.S(pol2).S > PR.S(pol1).S, '未饱和时增加政绩提高综合分：'+tag);
      const sat1 = copy(s); sat1.polLedger = [{y:12, m:1, amount:5000, note:'政绩饱和'}];
      const sat2 = copy(s); sat2.polLedger = [{y:12, m:1, amount:9000, note:'政绩饱和'}];
      eq(PR.norms(sat1).f2, 1, '政绩归一化到 1 即封顶：'+tag);
      eq(PR.S(sat2).S, PR.S(sat1).S, '政绩饱和后继续增加不再提高综合分：'+tag);

      /* ④ 审查风险升高压低廉洁项，不提高综合分 */
      const risky = copy(s);
      risky.reviewRisk = 60;
      ok(PR.norms(risky).f7 < baseN.f7, '审查风险压低廉洁项 f7：'+tag);
      ok(PR.S(risky).S <= baseS, '审查风险升高不提高综合分：'+tag);
      if (PR.S(s).w.clean > 0)
        ok(PR.S(risky).S < baseS, '廉洁权重生效的职级审查风险确实拉低综合分：'+tag);

      /* ⑤ 实际处分折减廉洁项并冻结晋升 */
      const warned = copy(s);
      PUN.add(warned, 'warn');
      eq(PR.norms(warned).f7, ST.cfg.score.norm.f7_clean.tiers.warn, '警告处分按档折减廉洁项：'+tag);
      const items = PR.canApply(warned).items;
      const punishItem = items.filter(x => x.key === 'punish')[0];
      ok(punishItem && punishItem.ok === false, '处分冻结项判为不满足：'+tag);
      ok(/处分期/.test(punishItem.reason), '处分冻结项写明原因：'+tag);
      eq(PR.canApply(warned).ok, false, '实际处分冻结晋升资格：'+tag);
      eq(PR.tryPromote(warned).called, false, '实际处分期间不掷晋升骰：'+tag);
      if (lv < 6)
        eq(items.map(x => x.key).join(','), 'lvYears,postYears,punish,retire',
          '正处级以下的资格项只有年限/岗位/处分/年龄：'+tag);

      /* ⑥ 资格不满足时不消耗晋升随机流（与资格满足时对照） */
      const blocked = copy(s);
      blocked.stats.months = 6;
      const fail = PR.tryPromote(blocked);
      eq(fail.called, false, '资格不满足不发起晋升考察：'+tag);
      eq(fail.qualFail, true, '资格不满足被资格闸拦下：'+tag);
      ok(!blocked.rng || blocked.rng.promo === undefined, '资格不满足时不消耗晋升随机流：'+tag);
      const control = copy(s);
      const done = PR.tryPromote(control);
      eq(done.called, true, '资格满足时确实发起晋升考察（对照）：'+tag);
      ok(control.rng && typeof control.rng.promo === 'number',
        '资格满足时消耗晋升随机流（对照）：'+tag);
    }
  }
}
try { main(); }
catch (err) { console.error('FAIL：' + ((err && err.message) || err)); process.exit(1); }
console.log(checks + '/' + checks + ' PASS：晋升指标单调性、健康只管去向、廉洁项、处分冻结与晋升随机流');
process.exit(0);
