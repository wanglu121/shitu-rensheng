'use strict';
/* 年龄/健康只影响去向：真实评分、随机流、年度空缺、任命与存档的成对回归。 */
const assert=require('assert');
const loaded=require('./_loadbrowser')({skipBoot:true}),ST=loaded.ST;
const {promote:PR,offers:OF,office:O,postpath:PP,rng:R}=ST.svc,{engine:E,save:SV}=ST.rt;
const make=require('./_office-fixture')(ST),copy=x=>JSON.parse(JSON.stringify(x));
let checks=0,pairs=0;
const eq=(a,b,msg)=>{assert.deepStrictEqual(a,b,msg);checks++;};
const ok=(a,msg)=>{assert.ok(a,msg);checks++;};
eq(loaded.bad,[],'按真实浏览器脚本顺序加载');
eq(ST.cfg._check.score(),[],'六项晋升配置自检');
eq(ST.cfg._check.move(),[],'安置配置自检');
function state(seed,lv){
  const s=make('fin','D',seed);
  s.lv=lv;s.date={y:32,m:6};s.age=40;s.stats.months=377;
  s.lastPromoMonth=0;s.lastMoveMonth=300;s._pwAttempts=0;
  s.post=PP.candidate(s,R.at(seed,'placement-fixture'),{band:PP.bandPool(lv)[0],lv,sys:'gov'});
  s.attrs={pol:5000,rep:100,sub:100,net:100,health:90,risk:0};
  s.polLedger=[{y:31,m:6,amount:5000,note:'实绩夹具'}];
  s.perf={year:31,score:100,band:'excellent'};s.perfLog=[];
  s.punish=[];s.perfPlan=null;s.pendingReview=null;s.pendingOffer=null;s.reviewRisk=0;s.stayFix=0;
  return s;
}
for(let lv=0;lv<=11;lv++){
  let won=false,lost=false;
  for(let seed=770000;seed<770030;seed++){
    const active=state(seed,lv),sick=copy(active),near=copy(active);
    sick.attrs.health=20;near.age=E.retireAge(near)-1;
    for(const other of [sick,near]){
      eq(PR.S(other),PR.S(active),'只改健康/年龄，六项评分完全一致：lv'+lv);
      eq(PR.prob(other),PR.prob(active),'只改健康/年龄，条件概率完全一致：lv'+lv);
      eq(PR.canApply(other).qualified,PR.canApply(active).qualified,'资格不受健康或临退影响');
      if(PR.requiresVacancy(lv))eq(PR.vacancy(other),PR.vacancy(active),'年度席位不依赖年龄/健康');
      pairs++;
    }
    const ra=PR.tryPromote(active),rs=PR.tryPromote(sick),rn=PR.tryPromote(near);
    eq(rs,ra,'健康差与健康好使用同一考察结果');
    eq(rn,ra,'临退休与非临退休使用同一考察结果');
    if(!ra.called||!ra.ok){lost=true;continue;}
    won=true;
    for(const [s,result,idle] of [[active,ra,false],[sick,rs,true],[near,rn,true]]){
      const wages=copy(s.pay),from=s.lv,transition=E.beginPromotion(s,result);
      ok(transition&&transition.pending,'通过考察后生成合法待任命：lv'+lv);
      const pend=s.pendingOffer;
      eq(new Set(pend.list.map(c=>O.describe(s,c).key)).size,pend.list.length,'待任命的各选项是不同真实岗位');
      ok(pend.list.every(c=>(c.type==='idle')===idle),'只提供符合年龄/健康的去向');
      ok(pend.list.every(c=>idle||!OF.isIdlePost(c)),'非临退健康者只去实权部门');
      ok(pend.list.every(c=>O.assess({...s,_skipLevel:pend.targetLv===s.lv+2},c,pend.type).ok),'所有去向匹配真实建制与职级');
      eq(s.pay,wages,'确认前不涨薪');
      eq(s.lv,from,'确认前不提前升职级');
      const to=pend.list[0].lv;
      if(PR.requiresVacancy(from)){
        eq(SV.importText(SV.exportText(s),3),true,'高层两类待任命均可存读档');
        const altered=copy(s);
        altered.pendingOffer.list[0]=OF.seniorSeats(s,s.date.y).find(c=>(c.type==='idle')!==idle);
        eq(OF.apply(altered,0),null,'不可把已安排的实权/闲职类别换掉');
        /* 待任命后休养/健康变化不重抽，也不让已定任命失效。 */
        s.attrs.health=idle?100:20;
      }
      ok(OF.apply(s,0),'实际任命成功：lv'+lv);
      eq(s.lv,to,'职级按通过的晋升提高');
      eq(s.post.idle,idle,'闲职状态与实际安置一致');
      eq(s.lastPromoMonth,s.stats.months,'实际晋升才重置职级任期');
      eq(s.lastMoveMonth,s.stats.months,'实际任命才重置岗位任期');
    }
    if(won&&lost)break;
  }
  ok(won,'每个职级均覆盖自然晋升成功：lv'+lv);
}
// 无法晋升时：年限不足、政绩不足、实际落选、无缺均先按安置规则平调。
for(const lv of [1,4,8,9,10,11,12,13]){
  for(const cause of ['health','near']){
    const s=state(771234,Math.min(lv,11));s.lv=lv;
    if(lv>=12)s.post=PP.sysCandidate(s,R.at(s.seed,'apex-fixture'),
      {band:'central',lv,entry:ST.cfg.posts.centralSeats(lv).find(p=>p.sys!=='peoplecongress')});
    s.lastPromoMonth=s.stats.months; // 职级未满最低年限，不能晋升。
    if(cause==='health')s.attrs.health=50;
    else s.age=E.retireAge(s)-1;
    const pay=copy(s.pay),rankStamp=s.lastPromoMonth,from=ST.cfg.ranks.careerLevel(s.lv);
    const result=E.personnelWindow(s);
    eq(result.promoted,false,'晋升不具资格也安排闲职');
    ok(s.pendingOffer&&s.pendingOffer.type==='idle','未晋升生成平级闲职去向：'+lv+'/'+cause);
    eq(s._pwAttempts,1,'同次闲职安置只计一次考察');
    ok(s.pendingOffer.list.every(c=>ST.cfg.ranks.careerLevel(c.lv)===from),'平调闲职保持职级');
    if(lv>=11)ok(s.pendingOffer.list.every(c=>ST.cfg.posts.centralPost(c)&&c.sys==='peoplecongress'),'高层只用真实民大常委会席位');
    eq(s.pay,pay,'待平调不改变工资');
    const expectedPay=copy(s),destination=s.pendingOffer.list[0].band;
    if(destination!==s.post.band)ST.svc.salary.relocate(expectedPay,destination,R.at(s.seed,'pay-check'));
    ok(OF.apply(s,0),'平级闲职可任命');
    eq(s.lastPromoMonth,rankStamp,'平调不重置职级任期');
    eq(s.pay.base,expectedPay.pay.base,'平调仅按既有跨层级调动系数计薪，不加晋升涨幅');
    eq(s.pay.pendingPost,pay.pendingPost,'平调闲职不误发晋升加成');
    const later=E.personnelWindow(s);
    eq(s.pendingOffer,null,'已在闲职不反复安排');
    eq(later.promoted,false,'年限仍不足保持闲职');
    s.age=40;s.attrs.health=90;s.lastPromoMonth=0;s.lastMoveMonth=300;
    if(s.lv<12){
      const revived=PR.tryPromote(s);
      eq(revived.called||revived.info.senior,true,'恢复后继续允许晋升（高层仍受年度空缺约束）');
      if(revived.ok){
        ok(E.beginPromotion(s,revived).pending,'恢复后获准晋升');
        ok(s.pendingOffer.list.every(c=>!OF.isIdlePost(c)),'恢复后去实权部门');
      }
    }
  }
}
// 明确59/62/65/69及正国74的当前职级边界；晋升后不能借延后退休线改派实权。
for(const [lv,age] of [[8,59],[9,62],[10,65],[11,69],[12,74]]){
  const s=state(771235,Math.min(lv,11));s.lv=lv;s.age=age-1;
  eq(PR.placement(s).idle,false,'退休前两年不提前闲置');
  s.age=age;eq(PR.placement(s).idle,true,'当前职级退休前一年安排闲职');
  if(lv<12)eq(PR.canApply(s).qualified,true,'临退仍有晋升资格');
  s.age=E.retireAge(s);
  if(lv<12)eq(PR.tryPromote(s).called,false,'实际到龄停止考察');
}
const early=state(771236,4);early.attrs.health=50;early.lastMoveMonth=early.stats.months;
eq(E.personnelWindow(early).pr.called,false,'普通健康差仍保留岗位满一年门槛');
eq(early.pendingOffer,null,'未满一年先休养');
early.attrs.health=20;
ok(E.personnelWindow(early).log.some(x=>x.includes('平调闲职')),'严重失能可立即转闲职');
let failedAndPlaced=false;
for(let seed=771300;seed<771400;seed++){
  const s=state(seed,8);s.attrs.health=50;s._pwAttempts=1;
  s.attrs.net=50;s.attrs.rep=80;s.attrs.sub=65;s.reviewRisk=10;
  s.perf.score=85;s.perf.band='good';s.polLedger[0].amount=400;
  const result=E.personnelWindow(s);
  if(!result.pr.called||result.pr.ok)continue;
  ok(s.pendingOffer&&s.pendingOffer.type==='idle','实际落选后同次平调闲职');
  eq(s._pwAttempts,2,'第二次落选加安置不会成为第三次考察');
  failedAndPlaced=true;
  break;
}
ok(failedAndPlaced,'覆盖自然落选后同次安置');
console.log(checks+'/'+checks+' PASS：'+pairs+'组成对评分/资格/结果，晋升与平级安置、退休线、真实高层席位及存档');
