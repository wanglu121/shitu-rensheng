'use strict';
/* 晋升六项指标、实际资格与平级交流：真实配置和服务，不强制晋升掷骰命中。 */
const assert=require('assert');
const loaded=require('./_loadbrowser')({skipBoot:true}),ST=loaded.ST;
const {promote:PR,office:O,offers:OF,postpath:PP,punish:PUN}=ST.svc,E=ST.rt.engine;
const make=require('./_office-fixture')(ST),copy=x=>JSON.parse(JSON.stringify(x));
let checks=0;
function ok(v,msg){assert.ok(v,msg);checks++;}
function eq(a,b,msg){assert.deepStrictEqual(a,b,msg);checks++;}
eq(loaded.bad,[],'真实脚本全部加载');
function candidate(lv) {
  const s=make('fin','D');s.lv=lv;
  s.date={y:20,m:6};s.age=41;s.stats.months=233;s.lastPromoMonth=0;s.lastMoveMonth=0;
  const bands=PP.bandPool(lv),band=bands[0];
  s.post=PP.candidate(s,ST.svc.rng.at(81900+lv,'metrics-fixture'),{band,lv,sys:'gov'});
  s.attrs={pol:0,health:80,net:60,sub:70,rep:80,risk:12};
  s.perf={year:19,score:85,band:'good'};s.perfLog=[];s.punish=[];s.perfPlan=null;
  s.pendingOffer=null;s.pendingReview=null;s.reviewRisk=20;s.stayFix=0;
  s.polLedger=[{y:18,m:3,amount:2000,note:'指标边界测试'}];
  return s;
}
function chance(info) { return info.senior ? info.S : info.p; }
for(let lv=0;lv<=11;lv++){
  const s=candidate(lv),p=PR.prob(s),base=PR.S(s).S;
  ok(p&&(p.senior ? p.p===null&&p.standing.complete&&p.S>0 :
    p.p>0&&p.p<=ST.cfg.score.formula.cap.outer),'低层用概率，高层用合格画像的实际排序');
  ok(PR.canApply(s).qualified,'满足年限、政绩、健康与处分条件时具备候选资格：lv'+lv);
  for(const key of ['net','sub','rep']){
    const more=copy(s);more.attrs[key]+=10;
    ok(PR.S(more).S>base,'提高'+key+'增加综合分：lv'+lv);
    ok(chance(PR.prob(more))>=chance(p),'提高'+key+'不会反向降低晋升评价');
  }
  const sick=copy(s);sick.attrs.health=20;
  eq(PR.S(sick),PR.S(s),'健康不改变晋升评分：lv'+lv);
  eq(PR.prob(sick),p,'健康不改变晋升概率：lv'+lv);
  eq(PR.canApply(sick).qualified,true,'健康差仍具备晋升资格：lv'+lv);
  const perf=copy(s);perf.perf.score=95;perf.perf.band='excellent';
  ok(PR.S(perf).S>=base,'绩效不反向影响综合分');
  ok(chance(PR.prob(perf))>=chance(p),'绩效改善不降低晋升评价');
  const pol=copy(s);pol.polLedger[0].amount=10;
  const before=PR.S(pol).S,more=copy(pol);more.polLedger[0].amount=20;
  ok(PR.S(more).S>before,'未饱和的政绩增长提高综合分');
  ok(chance(PR.prob(more))>=chance(PR.prob(pol)),'政绩增长不降低评价');
  const risk=copy(s);risk.reviewRisk=50;
  ok(PR.S(risk).S<=base,'审查风险升高不会提高综合分');
  ok(chance(PR.prob(risk))<=chance(p),'审查风险升高不会提高晋升评价');
  const clean=copy(s);clean.reviewRisk=0;clean.punish=[];
  eq(PR.norms(clean).f7,1,'无处分无审查风险的廉洁项完整有效');
  PUN.add(clean,'warn');
  eq(PR.canApply(clean).ok,false,'实际处分仍冻结晋升');
  eq(PR.tryPromote(clean).called,false,'实际处分期间不掷晋升骰');
  const pending=copy(s);pending.pendingOffer={type:'promote',list:[{}]};
  eq(PR.tryPromote(pending).called,false,'待任命时不重复考察');
}
const senior=candidate(7);
senior.polLedger=[{y:18,m:3,amount:1,note:'边界'}];
const polCondition=PR.canApply(senior).items.find(x=>x.key==='pol');
/* 政绩门 need 是展示文案（不露内部数值），门槛数值按 cfg 真源算 */
const polGate=Math.round(ST.cfg.score.bz[3].bz*ST.cfg.score.formula.polGateRatio[7]);
senior.polLedger[0].amount=polGate-0.1;
const insufficient=PR.canApply(senior).items.find(x=>x.key==='pol');
eq(insufficient.ok,false,'差0.1分仍未满足政绩门槛');
eq(insufficient.cur,'未达本级要求','未达标只显定性结论，不露内部数值');
senior.polLedger[0].amount=polGate;
eq(PR.canApply(senior).ok,true,'真实到线才可以考察');
const ended=candidate(7);ended.age=E.retireAge(ended)-1;
eq(PR.tryPromote(ended).called,true,'退休前一年仍可晋升考察');
ended.age=E.retireAge(ended);
eq(PR.tryPromote(ended).called,false,'实际退休年龄才停止晋升');
const unfit=candidate(6);unfit.post.idle=true;unfit.attrs.health=59;
eq(PR.canApply(unfit).ok,true,'闲职健康差也能参与晋升考察');
unfit.attrs.health=80;
eq(PR.canApply(unfit).ok,true,'恢复健康后重新具备考察资格');
const active=copy(unfit);active.post.idle=false;
eq(PR.prob(unfit).p,PR.prob(active).p,'闲职标记不额外折减晋升概率');
// 玩家面板的廉政风险通过真实月度传导进入审查风险，不另扣一遍综合分。
const lowRisk=candidate(6),highRisk=copy(lowRisk);
lowRisk.attrs.net=highRisk.attrs.net=20;
lowRisk.attrs.risk=0;highRisk.attrs.risk=80;
lowRisk.reviewRisk=highRisk.reviewRisk=0;
eq(PR.S(lowRisk).S,PR.S(highRisk).S,'廉政风险不与审查风险重复扣分');
E.nextMonth(lowRisk);E.nextMonth(highRisk);
ok(highRisk.reviewRisk>lowRisk.reviewRisk,'面板风险通过真实月份增加审查风险');
ok(PR.S(highRisk).S<PR.S(lowRisk).S,'月度风险传导后综合分下降');
ok(PR.prob(highRisk).p<PR.prob(lowRisk).p,'月度风险传导后晋升机会下降');
// 实际平级任命不抹掉本职级的停留修正（重用/轮岗都保留），只有职级变化清零（2026-12-22 调速）。
for(const type of ['rotate','reuse','promote']){
  const s=make('fin','D');s.date={y:10,m:6};s.stats.months=113;
  s.lastMoveMonth=0;s.lastPromoMonth=0;s.stayFix=0.21;
  s.perf={year:9,score:95,band:'excellent'};
  s.polLedger=[{y:9,m:6,amount:2000,note:'资格'}];s.attrs.pol=2000;
  ok(OF.makePending(s,type),'真实候选池可生成：'+type);
  ok(s.pendingOffer.list.every(c=>O.assess(s,c,type).ok),'真实候选满足任职权限');
  ok(OF.apply(s,0),'真实任命可以落地');
  eq(s.stayFix,type==='promote'?0:0.21,'平级调动保留停留修正；晋升清零');
}
const apex=candidate(13);
apex.post=PP.sysCandidate(apex,ST.svc.rng.at(81210,'apex'),
  {band:'central',lv:13,entry:ST.cfg.posts.sysPosts('central',13).find(p=>p.sys==='party')});
apex.lastMoveMonth=180;
const oldPost=copy(apex.post),oldDocs=apex.docs.length,makePending=OF.makePending;
try{
  OF.makePending=(s,type)=>type==='rotate'?null:makePending(s,type);
  const result=E.personnelWindow(apex);
  eq(apex.post,oldPost,'最高岗位无合法轮岗时保留真实机关和职务');
  eq(apex.docs.length,oldDocs,'未发生任命不伪造文书');
  eq(apex.lastMoveMonth,180,'未发生调动不重置任期');
  eq(apex.lastOutcome.outcome,'stay','无合法岗位记录为留任');
  ok(result.log.some(x=>x.includes('无符合任职身份')),'玩家能看见未安排轮岗的原因');
  ST.svc.gen.monthly(apex);
  eq(ST.svc.gen.instances(apex).filter(x=>!x.incident).length,8,'顶层留任仍能获得八件真实事务');
}finally{OF.makePending=makePending;}
console.log(checks+'/'+checks+' PASS：晋升指标、门槛、健康、处分和轮岗修正');
