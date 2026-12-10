'use strict';
const assert = require('assert'), fs = require('fs'), path = require('path'), os = require('os');
const loaded = require('./_loadbrowser')({ skipBoot: true }), ST = loaded.ST;
const make = require('./_office-fixture')(ST), P = ST.svc.punish, A = ST.svc.asset;
let checks = 0;
function eq(a,b,n) { assert.deepStrictEqual(a,b,n); checks++; }
function ok(a,n) { assert.ok(a,n); checks++; }
function state(seed=91) {
  const s=make('fin','C',seed); s.date={y:1,m:1}; s.disciplineEvidence=[];
  s.punish=[]; s.reviewRisk=0; s.attrs.risk=12; A.init(s); return s;
}
function bribe(s,amount,uid='bribe') {
  P.recordEvidence(s,{nature:'integrity',points:12,amount,proven:true},uid,'受贿');
  A.grantBribe(s,amount,'受贿');
}
function review(s,att='full',refund=false) {
  s.pendingReview=P.makeReview(s); return P.resolveReview(s,att,{restitute:refund});
}
eq(loaded.bad,[],'真实脚本加载');
const matrix=[];
for (const amount of [29999,30000,199999,200000,2999999,3000000]) {
  for(const att of ['full','partial','shift','refuse']) for(const refund of [false,true]) {
    const s=state();bribe(s,amount);const out=review(s,att,refund);
    eq(out.outcome,amount>=30000?'expel':'demerit','金额门槛独立态度与退赃');
    if(amount>=30000) {
      eq(s.over.ending.key,'jailed','固定司法结局');
      eq(out.judgment.amount,amount,'原始金额不因退赃下降');
      eq(out.judgment.fullRestitution,refund,'只有主动足额退赃有刑期优惠');
      ok(out.judgment.months<=out.judgment.baseMonths,'刑期计算');
      const imported=ST.rt.save.importText(ST.rt.save.exportText(s),0);
      eq(imported,true,'司法终局可导入');
      eq(ST.rt.save.slotRead(0).over.judgment,out.judgment,'司法记录读档保存');
      matrix.push({amount,att,refund,months:out.judgment.months});
    }
    eq(P.pendingEvidence(s).length,0,'事实结案');
  }
}
const cumulative=state();bribe(cumulative,20000,'a');
eq(review(cumulative).outcome,'demerit','首笔不达门槛行政处分');
cumulative.date.m=2;bribe(cumulative,20000,'b');
const cumulOut=review(cumulative);
eq(cumulOut.judgment.amount,40000,'行政已处理金额仍参与累计');
eq(cumulOut.outcome,'expel','两笔累计达到司法门槛');
const spent=state();bribe(spent,200000);
const a=A.init(spent);a.illegal=0;a.illicitProps=[];a.illicitStock=0;spent.money=50000;
const spentOut=review(spent,'full',true);
eq(spentOut.judgment.fullRestitution,false,'钱不够不能伪造足额退赃');
eq(spentOut.judgment.outstanding,150000,'已花本金形成未退余额');
eq(spent.money,0,'主动现金补还');
const twice=A.restitute(spent,200000,true);
eq(twice.principal,0,'重复操作不重复追回');
const old=state();bribe(old,200000);delete old.disciplineEvidence[0].amount;
eq(review(old).judgment.amount,200000,'旧版事实从唯一匹配资产流水补回金额');
const risk=state();P.recordEvidence(risk,{nature:'duty',points:8,proven:true},'duty','失职');
const high=JSON.parse(JSON.stringify(risk));high.attrs.risk=100;high.reviewRisk=100;
eq(review(risk,'full').outcome,review(high,'refuse').outcome,'同一事实不因风险或态度改变处分');
const clean=state();clean.attrs.risk=100;
eq(review(clean,'refuse').outcome,'none','无事实不处分');
for (const mutate of [
  s=>s.over.judgment.months=-1,
  s=>s.over.judgment.fullRestitution='yes',
  s=>s.asset.recoveredPrincipal=-1,
  s=>s.disciplineEvidence[0].amount=-1
]) {
  const s=state();bribe(s,200000);review(s);
  mutate(s);
  assert.throws(()=>ST.rt.save.importText(ST.rt.save.exportText(s)),/存档/);checks++;
}
const output={checks,matrix};
/* 结果文件写到 --out= 指定路径、回归日志目录或系统临时目录，
 * 不再依赖固定的 /workspace 路径（2026-12-11） */
const out=process.argv.find(a=>a.startsWith('--out='))?.slice(6)
  ||path.join(process.env.SHITU_REGRESSION_LOG_DIR||os.tmpdir(),'justice-boundary-results.json');
fs.writeFileSync(out,JSON.stringify(output,null,2));
console.log(JSON.stringify({checks,combinations:48}));
