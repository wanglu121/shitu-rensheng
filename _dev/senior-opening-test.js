'use strict';
/* 累进供给核验：真实资格、年度随机流、两通道、任期与存档。 */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const loaded=require('./_loadbrowser')({skipBoot:true}),ST=loaded.ST;
const {promote:PR,postpath:PP,rng:R,offers:OF}=ST.svc,{engine:E,save:SV}=ST.rt;
const make=require('./_office-fixture')(ST),copy=x=>JSON.parse(JSON.stringify(x));
let checks=0;
const eq=(a,b,msg)=>{assert.deepEqual(a,b,msg);checks++;};
const ok=(v,msg)=>{assert.ok(v,msg);checks++;};
eq(loaded.bad,[],'真实浏览器顺序加载');
function state(seed,lv=10) {
  const s=make('fin','D',seed);
  s.lv=lv;s.age=53;s.date={y:32,m:6};s.stats.months=377;
  s.lastPromoMonth=300;s.lastMoveMonth=353;s._pwAttempts=0;
  s.post=PP.candidate(s,R.at(seed,'opening-test'),{band:PP.bandPool(lv)[0],lv,sys:'gov'});
  s.attrs={pol:600,health:85,rep:60,net:60,sub:60,risk:0};s.polLedger=[{y:31,m:6,amount:600,note:'资格测试'}];
  s.perf={year:31,score:80,band:'good'};s.perfLog=[];s.reviewRisk=0;s.punish=[];
  s.pendingOffer=null;s.pendingReview=null;s.perfPlan=null;s.over=null;
  /* pol 门槛 need 是展示文案，夹具直接给足量政绩（600 ≥ lv11 门槛380） */ s.polLedger[0].amount=600;
  return s;
}
function nextYear(s) {s.date.y++;s.age++;s.stats.months+=12;s._pwAttempts=0;}
function find(test,lv=10) {
  for(let seed=850000;seed<850200;seed++){const s=state(seed,lv);if(test(s))return s;}
  throw Error('缺少自然年度夹具');
}
const bases={8:.97,9:.97,10:.96,11:.95};
for(const lv of [8,9,10,11]) {
  const s=state(850001,lv),before=copy(s),vp=PR.vacancyProgress(s);
  eq(vp.opening,bases[lv],'各级别初始供给');
  eq(PR.vacancy(s).status,'ready','正式触发前只展示待核验机会');
  for(let n=0;n<8;n++){PR.canApply(s);PR.vacancy(s);PR.prob(s);}
  eq(s.seniorVacancyChecks,undefined,'查看不增加核验次数');eq(s.rng,before.rng,'查看不推进随机流');eq([s.lv,s.post.title],[before.lv,before.post.title],'查看不改变职级岗位');
  const own=copy(s),org=copy(s),a=PR.tryPromote(own),b=PR.tryPromote(org,{org:true});
  eq(a,b,'个人与组织同样供给、分数和排序');
  eq(own.seniorVacancyChecks,org.seniorVacancyChecks,'两通道写入相同核验记录');
  eq(a.vacancyChecked,true,'有缺和无缺都实际核验');
  eq(a.opening,bases[lv],'首次实际核验采用初始概率');
  eq(PR.vacancyProgress(own).opening,Math.min(.99,+(bases[lv]+.02).toFixed(2)),'核验后下次增加2个百分点');
  const record=copy(own.seniorVacancyChecks),rng=copy(own.rng);
  own.date.m=10;own.attrs.rep=100;own.education='doctor';
  const again=PR.tryPromote(own,{org:true});
  eq(again.called,false,'同年不重复考察');
  eq(!!again.vacancyChecked,false,'同年重复调用不再查供给');
  eq(own.seniorVacancyChecks,record,'换月和增强属性不能刷次数');
  eq(own.rng,rng,'年度供给使用独立随机流');
  eq(SV.importText(SV.exportText(own),6),true,'有缺与无缺记录可存读档');
  const saved=SV.slotRead(6);
  eq(saved.seniorVacancyChecks,record,'读档保留次数、概率和结果');
  eq(PR.tryPromote(saved).called,false,'读档后不能重复核验');
  const moved=copy(saved);
  moved.post=PP.candidate(moved,R.at(s.seed,'changed-office'),{band:PP.bandPool(lv)[0],lv,sys:'gov'});
  eq(PR.vacancyProgress(moved),PR.vacancyProgress(saved),'同级平调保留进度');
}
const empty=find(s=>PR.tryPromote(copy(s)).vacancy==='none');
const r=PR.tryPromote(empty);
eq([r.called,r.vacancyChecked,r.opening],[false,true,.96],'无缺也用掉第一轮核验');
eq(empty.seniorRounds,undefined,'供给不足没有虚构考察结论');
eq(empty.seniorVacancyChecks[0].attempt,1,'首次无缺留档');
const orgAgain=E.personnelWindow(empty);
eq(!!orgAgain.pr.vacancyChecked,false,'组织不能再查个人查过的同年供给');
eq(empty._pwAttempts,0,'纯无缺核验不占组织人事次数');
const pure=find(s=>PR.tryPromote(copy(s)).vacancy==='none');
pure.lastMoveMonth=pure.stats.months-12;
const pureResult=E.personnelWindow(pure);
eq([pureResult.pr.vacancyChecked,pureResult.pr.called,pure._pwAttempts],[true,false,0],
  '组织首次纯无缺核验仅增加供给次数');
eq(pure.seniorVacancyChecks.length,1,'纯核验留下独立供给记录');
const rotating=find(s=>PR.tryPromote(copy(s)).vacancy==='none');
rotating.lastMoveMonth=rotating.stats.months-PR.tenureLimit(rotating)*12;
const rotateResult=E.personnelWindow(rotating);
eq([rotateResult.pr.vacancyChecked,rotateResult.pr.called,rotating._pwAttempts],[true,false,0],
  '无缺后晋升年限已达标，不平调重置岗位年限（2026-12-22 调速）');
ok(!rotating.pendingOffer,'达标者原地等下一年补缺，不被轮岗堵住');
nextYear(empty);
const second=PR.tryPromote(empty,{org:true});
eq(second.vacancyChecked,true,'第二年可以再核验');
eq(second.opening,.98,'第二次实际申请/考察有缺概率98%');
eq(empty.seniorVacancyChecks[1].attempt,2,'两通道共用累计次数');
const board=find(s=>PR.tryPromote(copy(s)).vacancy==='none');
board.attrs.health=50;
const boardResult=E.personnelWindow(board);
eq(boardResult.pr.vacancyChecked,true,'组织正式核验无缺');
ok(boardResult.log.some(x=>x.includes('补缺')),'月报记录供给核验结论（不露内部概率）');
eq(board._pwAttempts,1,'同次核验与闲职安置只算一次组织窗口');
ok(board.pendingOffer&&board.pendingOffer.type==='idle','无缺后仍可按原规则平调闲职');
for(const change of [
  s=>{s.lastPromoMonth=s.stats.months;},s=>{s.lastMoveMonth=s.stats.months;},
  s=>{s.polLedger=[];},s=>{s.perf.band='pass';},s=>{s.pendingReview={kind:'routine'};},
  s=>{s.age=66;},s=>{s.date.m=1;},s=>{s.date.m=12;},
  s=>{s.pendingOffer={type:'promote',list:[{}]};}
]) {
  const x=state(850010);change(x);
  eq(!!PR.tryPromote(x).vacancyChecked,false,'资格不足、待任命或窗口外不计次数');
  eq(x.seniorVacancyChecks,undefined,'不产生供给记录');
  eq(PR.vacancyProgress(x).count,0,'不偷加下一次概率');
}
const attempts=ST.cfg.score.seniorVacancies.profileAttempts;
try {
  ST.cfg.score.seniorVacancies.profileAttempts=0;
  const x=state(850010);
  eq(!!PR.tryPromote(x).vacancyChecked,false,'名单不齐不消耗正式核验机会');
  eq(PR.vacancyProgress(x).count,0,'名单不齐不加概率');
}finally{ST.cfg.score.seniorVacancies.profileAttempts=attempts;}
const longWait=state(850015);longWait.attrs={pol:400,health:85,rep:36,net:26,sub:35,risk:0};longWait.polLedger=[{y:31,m:6,amount:400}];longWait.perf={year:31,score:75,band:'good'};
for(let n=1;n<=10;n++) {
  const result=PR.tryPromote(longWait,{org:n%2===0});
  eq(result.vacancyChecked,true,'每年实际核验一次');
  eq(result.opening,Math.min(.99,+(.96+(n-1)*.02).toFixed(2)),'按有效次数递增并封顶99%');
  eq(longWait.seniorVacancyChecks[n-1].attempt,n,'累计序号准确');
  ok(!result.ok,'低综合分夹具持续留在本级，不能靠供给概率必升');
  nextYear(longWait);
}
eq(SV.importText(SV.exportText(longWait),6),true,'多年度累计记录可导入');
const reset=copy(longWait);reset.lastPromoMonth=reset.stats.months;
eq(PR.vacancyProgress(reset).count,0,'新的职级任期重新开始累计');
eq(PR.vacancyProgress(reset).opening,.96,'新任期回到初始概率');
reset.lv=11;
eq(PR.vacancyProgress(reset).opening,.95,'下一职级从其初始值开始');
const old=state(850020);
old.seniorRounds=[{lv:10,y:31,won:false}];
eq(PR.vacancyProgress(old).count,1,'旧档认定仍有证据的那次考察');
eq(PR.tryPromote(old).opening,.98,'旧档下一次从98%开始');
eq(SV.importText(SV.exportText(old),6),true,'旧记录与新累计记录兼容');
const completed=find(s=>PR.tryPromote(copy(s)).called);PR.tryPromote(completed);
const newPeriod=copy(completed);newPeriod.lastPromoMonth=newPeriod.stats.months;
eq(PR.vacancyProgress(newPeriod).count,0,'同年职级变化后不把上一任期的新考察当成旧档补计');
const historical=copy(old),step=ST.cfg.score.seniorVacancies.openingStep;
const current=copy(PR.vacancy(historical));
try {
  ST.cfg.score.seniorVacancies.openingStep=.1;
  eq(PR.vacancy(historical).opening,current.opening,'调平不改已核验的概率');
  eq(PR.vacancy(historical).status,current.status,'调平不重抽已核验结果');
  eq(SV.importText(SV.exportText(historical),6),true,'存档保留历史概率');
}finally{ST.cfg.score.seniorVacancies.openingStep=step;}
for(const change of [
  s=>{s.seniorVacancyChecks[0].attempt=0;},s=>{s.seniorVacancyChecks[0].opening=1.01;},
  s=>{s.seniorVacancyChecks[0].status='filled';},s=>{s.seniorVacancyChecks[0].rankMonth=-1;},
  s=>{s.seniorVacancyChecks.push(copy(s.seniorVacancyChecks[0]));},
  s=>{s.seniorVacancyChecks[0].y=s.date.y+1;}
]) {
  const bad=copy(old);change(bad);
  assert.throws(()=>SV.importText(SV.exportText(bad),6),/存档/);checks++;
}
function window(seed,age) {
  const x=state(seed),start=x.stats.months;
  x.age=age;x.lastPromoMonth=start;
  const rows=[];
  for(let n=0;x.age<66;n++) {
    const result=PR.tryPromote(x,{org:n%2===0});
    if(result.vacancyChecked)rows.push({age:x.age,attempt:result.vacancyAttempt,
      opening:result.opening,found:result.vacancy==='open'});
    else eq(x.seniorVacancyChecks,undefined,'年限未满不提前累计');
    nextYear(x);
  }
  return rows;
}
const samples=[];
for(let seed=851000;seed<851256;seed++) {
  const early=window(seed,55),late=window(seed,60);
  eq(early.map(r=>r.opening),[.96,.98,.99,.99,.99,.99],'55岁正部满足五年后有六次渐增机会');
  eq(late.map(r=>r.opening),[.96],'60岁正部只有退休前的一次机会');
  eq(early[0].found,late[0].found,'相同首次窗口只因有缺随机数相同而得到同一结果');
  samples.push({seed,early,late});
}
const summary={seeds:samples.length,earlyChecks:6,lateChecks:1,
  earlyAny:samples.filter(x=>x.early.some(r=>r.found)).length,
  lateAny:samples.filter(x=>x.late.some(r=>r.found)).length,
  nominalEarlyAny:1-[.96,.98,.99,.99,.99,.99].reduce((n,p)=>n*(1-p),1),nominalLateAny:.96};
ok(summary.earlyAny>summary.lateAny,'较长时间窗口有更多累计供给机会');
const out=process.argv.find(a=>a.startsWith('--out='))?.slice(6);
if(out){fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,JSON.stringify({checks,summary,samples},null,2));}
console.log(checks+'/'+checks+' PASS：累进供给、年度去重、资格与存档、55/60岁窗口');
console.log(JSON.stringify(summary));
