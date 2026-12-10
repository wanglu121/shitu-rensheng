'use strict';
/* 独立复算画像；固定种子比较只描述有缺时的条件竞争，不当作人口晋升率。 */
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const loaded = require('./_loadbrowser')({skipBoot:true}), ST = loaded.ST;
const {promote:PR, postpath:PP, office:O, rng:R} = ST.svc, {engine:E, save:SV} = ST.rt;
const make = require('./_office-fixture')(ST), copy = x => JSON.parse(JSON.stringify(x));
let checks = 0;
const eq = (a,b,msg) => { assert.deepEqual(a,b,msg); checks++; };
const ok = (v,msg) => { assert.ok(v,msg); checks++; };
const near = (a,b,msg) => { assert.ok(Math.abs(a-b)<1e-10,msg); checks++; };
eq(loaded.bad, [], '真实浏览器加载顺序');
function state(seed,lv=8) {
  const s=make('fin','D',seed);
  s.lv=lv;s.age=53;s.date={y:32,m:6};s.stats.months=377;s.lastPromoMonth=0;s.lastMoveMonth=300;
  s.post=PP.candidate(s,R.at(seed,'profile-test'),{band:PP.bandPool(lv)[0],lv,sys:'gov'});
  s.attrs={pol:600,health:85,rep:89,net:55,sub:78,risk:5};
  s.perf={year:31,score:95,band:'excellent'};s.perfLog=[];s.punish=[];s.reviewRisk=0;
  s.pendingOffer=null;s.pendingReview=null;s.perfPlan=null;s.polLedger=[{y:31,m:8,amount:600,note:'测试'}];
  return s;
}
function recalculate(p) {
  const C=ST.cfg.score,w=C.weights[p.lv].w;
  const bz=C.bz[p.lv<=8?3:p.lv<=10?4:5].bz;
  const pol=p.polLedger.reduce((n,e)=>{
    const age=p.date.y-e.y,coef=e.decayExempt?1:C.decay.find(d=>age<=d.maxYears).coef;
    return n+e.amount*coef;
  },0);
  const clean=C.norm.f7_clean.tiers.clean*(1-C.riskCoef*Math.min(100,Math.max(0,p.reviewRisk))/100);
  const base=w.perf*p.perf.score/100+w.pol*Math.min(1,Math.max(0,pol/bz))+
    w.net*Math.min(1,Math.max(0,(p.attrs.net-20)/80))+w.sub*p.attrs.sub/100+w.rep*p.attrs.rep/100+w.clean*clean;
  const special=p.perfLog.slice(-3).length===3&&p.perfLog.slice(-3).every(r=>r.band==='excellent')
    ? C.formula.special.threeYearsExcellent:0;
  const bonus=Math.min(C.seniorVacancies.bonusCap,special*C.seniorVacancies.bonusScale);
  const edu=C.eduPromo[p.post.band][p.education];
  return {base,bonus,score:+((base+bonus)*edu).toFixed(4)};
}
const samples=[], names={bachelor:'本科',master:'硕士',doctor:'博士'};
let imageCount=0;
for(const lv of [8,9,10,11]) {
  for(let seed=820000;seed<820096;seed++) {
    const s=state(seed,lv), before=copy(s), candidates=PR.seniorCandidates(s), standing=PR.seniorStanding(s);
    const slots=lv>=10?4:2;
    eq([standing.slots,standing.total,candidates.length],[slots,slots*2.5,slots*2.5-1],
      '实际岗位数决定晋升名额和候选人数');
    eq(standing.admitted,standing.rank<=slots,'录取前N名');
    eq(standing.cutoffScore,standing.rows[slots-1].score,'录取线取第N名分数');
    eq(s,before,'生成与排序不改玩家状态或推进随机流');
    eq(PR.prob(s).p,null,'不再虚构高层胜出概率');
    for(const c of candidates) {
      imageCount++;
      const p=c.profile, calc=recalculate(p), score=PR.seniorScore(p);
      const benchmark=ST.cfg.score.seniorVacancies.benchmarks[lv].find(b=>b.id===p.benchmarkId);
      ok(benchmark,'实测履历有可追溯基准');
      eq([p.education,p.perf.score,p.attrs.net,p.attrs.sub,p.attrs.rep,p.reviewRisk,
        p.polLedger[0].amount,p.perfLog.map(r=>r.score)],
        [benchmark.education,benchmark.perf,benchmark.net,benchmark.sub,benchmark.rep,
          benchmark.risk,benchmark.pol,benchmark.history],'整帧属性与履历来自同一普通玩家基准');
      eq(score.score,calc.score,'独立复算最终分');
      near(score.baseS,calc.base,'独立复算六项加权');
      near(score.bonus,calc.bonus,'独立复算有依据的连续优秀加分');
      eq(PR.qualification(p).ok,true,'共用资格入口通过');
      ok(p.age<E.retireAge(p),'未到退休线');
      ok(E.getTenure(p,'rank')>=ST.cfg.score.base[lv].minYears,'本级最低年限');
      ok(E.getTenure(p,'post')>=1,'岗位年限');
      const start=ST.cfg.ranks.educationStartLv[p.education];
      const earliest=ST.cfg.ranks.educationStartAge[p.education]+
        ST.cfg.score.base.slice(start,lv).reduce((n,r)=>n+r.minYears,0);
      ok(p.age>=earliest+E.getTenure(p,'rank'),'年龄能容纳入职和历级最低年限');
      ok(['good','excellent'].includes(p.perf.band),'绩效良好以上');
      ok(O.assess({lv:p.lv,post:{},date:p.date},p.post,'rotate').ok,'实际岗位符合建制');
      eq([p.yearGreat,p.yearInvest,p.fame],[undefined,undefined,undefined],'不凭空记重大成就');
      eq(PR.seniorScore({...copy(s),...copy(p)}),score,'把同一画像作为玩家仍得相同分');
    }
    const improved=copy(s);improved.attrs={...improved.attrs,net:100,sub:100,rep:100};
    improved.polLedger[0].amount=5000;improved.education='doctor';
    improved.post=PP.candidate(improved,R.at(seed,'new-office'),{band:PP.bandPool(lv).slice(-1)[0],lv,sys:'gov'});
    improved.date.m=10;
    eq(PR.seniorCandidates(improved),candidates,'玩家属性学历岗位与月份不改变对手');
    ok(PR.seniorStanding(improved).rank<=standing.rank,'玩家增强不会反向降低名次');
    const next=copy(s);next.date.y++;
    ok(JSON.stringify(PR.seniorCandidates(next))!==JSON.stringify(candidates),'下一年度更新名单');
    if(seed===820000) {
      const bz=ST.cfg.score.bz[3].bz;
      try {
        ST.cfg.score.bz[3].bz=bz*.9;
        eq(PR.seniorCandidates(s),candidates,'调整评分分母不自动增加对手政绩');
      } finally {ST.cfg.score.bz[3].bz=bz;}
    }
    if(seed===820000) {
      eq(SV.importText(SV.exportText(s),5),true,'未考察画像可随存档复原');
      eq(PR.seniorCandidates(SV.slotRead(5)),candidates,'读档名单和履历一致');
    }
    const strategies=[['qualification',PR.qualification(s).items.find(x=>x.key==='pol').need],
      ['fulfilled',600],['strong',5000]].map(([key,pol])=>{
      const player=copy(s);player.polLedger[0].amount=pol;
      if(key==='strong')player.attrs={...player.attrs,net:90,sub:90,rep:95};
      const rank=PR.seniorStanding(player);
      return {key,pol,score:rank.playerScore,newWon:rank.admitted,rank:rank.rank};
    });
    samples.push({seed,lv,slots,open:PR.tryPromote(copy(s)).vacancy==='open',
      cutoff:standing.cutoffScore,strategies,
      candidates:standing.candidates.map(c=>({id:c.id,score:c.score,base:c.baseS,bonus:c.bonus,
        age:c.profile.age,education:names[c.profile.education],kind:c.profile.profileKind,
        perf:c.profile.perf.score,pol:c.f.detail.polPts,risk:c.profile.reviewRisk,
        net:c.profile.attrs.net,sub:c.profile.attrs.sub,rep:c.profile.attrs.rep,
        post:c.profile.post.deptName+' · '+c.profile.post.title}))});
  }
}
// 尚未考察的分数随配置变化；已决轮次按历史快照保留，不追溯重算。
const s=state(820000),originalWeight=ST.cfg.score.weights[8].w.pol;
const pre=PR.seniorStanding(s);
try {
  ST.cfg.score.weights[8].w.pol=originalWeight*.5;
  ok(PR.seniorStanding(s).rivalScore!==pre.rivalScore,'配置变化不会读到缓存旧分');
} finally {ST.cfg.score.weights[8].w.pol=originalWeight;}
let decided;
for(let seed=830000;seed<830100;seed++) {
  const x=state(seed);if(PR.tryPromote(x).called){decided=x;break;}
}
ok(decided,'实际年度轮次可考察');
const history=copy(PR.seniorStanding(decided));
eq(decided.seniorRounds[0].model,'profile-v2','新轮次保存多名额模型');
eq(decided.seniorRounds[0].seats.length,history.slots,'存档包含完整岗位快照');
const legacy=copy(decided);
legacy.seniorRounds[0].model='profile-v1';
delete legacy.seniorRounds[0].slots;delete legacy.seniorRounds[0].seats;
legacy.seniorRounds[0].won=legacy.seniorRounds[0].playerRank===1;
eq(SV.importText(SV.exportText(legacy),5),true,'旧单名额画像存档仍可导入');
eq(PR.seniorStanding(SV.slotRead(5)).slots,1,'旧轮次保留原单名额判定');
eq(PR.seniorStanding(SV.slotRead(5)).admitted,legacy.seniorRounds[0].won,'不追溯翻案旧记录');
try {
  ST.cfg.score.weights[8].w.pol=0;
  eq(PR.seniorStanding(decided),history,'调平不重算已经作出的决定');
  eq(SV.importText(SV.exportText(decided),5),true,'历史快照不依赖新评分配置');
} finally {ST.cfg.score.weights[8].w.pol=originalWeight;}
for(const mutate of [
  x=>x.seniorRounds[0].candidates[0].profile.perf='invalid',
  x=>x.seniorRounds[0].candidates[0].score='invalid',
  x=>x.seniorRounds[0].playerRank=99,
  x=>x.seniorRounds[0].candidates.push(copy(x.seniorRounds[0].candidates[0])),
  x=>x.seniorRounds[0].candidates[0].tie+=1
]) {
  const bad=copy(decided);mutate(bad);
  assert.throws(()=>SV.importText(SV.exportText(bad),5),/存档/);checks++;
}
// 控制所有人的分数相同，实际考察中每个身份都能胜出，且年度排序固定。
const originalScore=PR.seniorScore, tieWins={player:0,'candidate-1':0,'candidate-2':0,
  'candidate-3':0,'candidate-4':0};
try {
  PR.seniorScore=p=>({...originalScore(p),score:.8});
  for(let seed=840000;seed<840300;seed++) {
    const x=state(seed),rank=PR.seniorStanding(x);
    rank.rows.slice(0,rank.slots).forEach(r=>tieWins[r.id]++);
    eq(PR.seniorStanding(x),rank,'同分次序年内稳定');
    const result=PR.tryPromote(x);
    if(result.called)eq(result.ok,rank.admitted,'同分按共同排序录取前N人');
  }
  ok(Object.values(tieWins).every(n=>n>85&&n<155),'同分每个身份都有进入录取范围的机会');
} finally {PR.seniorScore=originalScore;}
// 显式覆盖第N名和第N+1名，以及8个岗位、20名候选人的规则。
const seats=ST.svc.offers.seniorSeats;
try {
  for(const slots of [2,4,8]) {
    ST.svc.offers.seniorSeats=(s,y)=>Array.from({length:slots},(_,i)=>{
      const row=copy(seats(s,y)[0]);row.seat='boundary-seat-'+i;return row;
    });
    for(const target of [slots,slots+1]) {
      let tested=false;
      for(let seed=850005;seed<850100;seed++) {
        const x=state(seed,slots===2?8:10);
        const ownCandidates=PR.seniorCandidates(x);
        // 控制边界分数，保留真实候选人、供给核验和存档流程。
        const ownAhead=new Set(ownCandidates.slice(0,target-1).map(c=>c.profile.seed));
        PR.seniorScore=p=>({...originalScore(p),score:p.synthetic?(ownAhead.has(p.seed)?.9:.7):.8});
        const rank=PR.seniorStanding(x),result=PR.tryPromote(x);
        eq([rank.slots,rank.total,rank.rank],[slots,Math.ceil(slots*2.5),target],
          '岗位数、候选人数和精确排名');
        if(!result.called)continue;
        eq(result.ok,target<=slots,'第N名录取，第N+1名落选');
        eq(SV.importText(SV.exportText(x),5),true,'边界判定及岗位快照可存读档');
        tested=true;break;
      }
      ok(tested,'边界在实际有缺考察中得到验证');
    }
  }
} finally {ST.svc.offers.seniorSeats=seats;PR.seniorScore=originalScore;}
const attempts=ST.cfg.score.seniorVacancies.profileAttempts;
try {
  ST.cfg.score.seniorVacancies.profileAttempts=0;
  const empty=state(820000);
  eq(PR.canApply(empty).ok,false,'无人合格不自动胜出');
  eq(PR.tryPromote(empty).called,false,'缺少名单不作晋升决定');
  eq(empty.seniorRounds,undefined,'不齐备不消耗年度机会');
} finally {ST.cfg.score.seniorVacancies.profileAttempts=attempts;}
// 已知独立边界：61 岁刚升正部，满五年时已到本级 66 岁退休线。
const late=state(820000,10), appointment=late.stats.months;
late.lastPromoMonth=appointment;
for(let years=0;years<=5;years++) {
  late.age=61+years;late.stats.months=appointment+years*12;
  eq(PR.qualification(late).ok,false,'61岁升正部没有退休前五年资格窗口');
  eq(PR.tryPromote(late).called,false,'候选画像规则不会绕过年限或退休线');
}
const summary=[8,9,10,11].map(lv=>{
  const rows=samples.filter(s=>s.lv===lv), images=rows.flatMap(s=>s.candidates);
  return {lv,rounds:rows.length,open:rows.filter(s=>s.open).length,
    scoreMin:Math.min(...images.map(c=>c.score)),scoreMax:Math.max(...images.map(c=>c.score)),
    scoreMean:+(images.reduce((n,c)=>n+c.score,0)/images.length).toFixed(4),
    comparisons:['qualification','fulfilled','strong'].map(key=>{
      const open=rows.filter(s=>s.open).map(s=>s.strategies.find(t=>t.key===key));
      return {key,open:open.length,newWon:open.filter(t=>t.newWon).length};
    })};
});
const out=process.argv.find(a=>a.startsWith('--out='))?.slice(6);
if(out){fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,JSON.stringify({checks,imageCount,tieWins,summary,samples},null,2));}
console.log(checks+'/'+checks+' PASS：'+imageCount+'个合格画像独立复算、年度名单、同分公平、历史兼容和空池');
console.log(JSON.stringify({tieWins,summary}));
