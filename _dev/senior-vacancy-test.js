'use strict';
/* 真实年历、竞争、岗位和任命。选取会自然胜出/落选的种子，不替换随机流。 */
const assert = require('assert');
const loaded = require('./_loadbrowser')({skipBoot:true}), ST = loaded.ST;
const {promote:PR, offers:OF, postpath:PP, office:O, punish:PUN} = ST.svc;
const {engine:E, save:SV} = ST.rt;
const AP = ST.svc.appoint, C = ST.cfg.posts;
const make = require('./_office-fixture')(ST), copy = x => JSON.parse(JSON.stringify(x));
let checks = 0;
const eq = (a,b,msg) => { assert.deepStrictEqual(a,b,msg); checks++; };
const ok = (a,msg) => { assert.ok(a,msg); checks++; };
eq(loaded.bad, [], '按真实页面顺序加载');
function state(seed, lv=8) {
  const s = make('fin','D',seed);
  s.lv=lv; s.age=53; s.date={y:32,m:6}; s.stats.months=377;
  s.lastPromoMonth=300; s.lastMoveMonth=353;
  s.post = PP.candidate(s,ST.svc.rng.at(seed,'senior-test'),{band:PP.bandPool(lv)[0],lv,sys:'gov'});
  s.attrs={pol:0,health:85,rep:89,net:55,sub:78,risk:5};
  s.reviewRisk=0; s.punish=[]; s.pendingReview=null; s.pendingOffer=null;
  s.perf={year:31,band:'excellent',score:95}; s.perfLog=[];
  s.polLedger=[{y:31,m:8,amount:600,note:'测试政绩'}]; s.stayFix=0;
  s._pwAttempts=0;
  return s;
}
for(let lv=8;lv<=11;lv++){
  for(let seed=740000;seed<740040;seed++){
    const s=state(seed,lv), seats=OF.seniorSeats(s,s.date.y);
    eq(seats.length, lv >= 10 ? 4 : 2, '年度固定供给：副国级全实缺，以下含实权与闲职两类');
    if (lv >= 10) ok(seats.every(c=>c.type==='promote'),'副国级及以上不存在闲职，年度供给全为实缺任命（2026-12-15 用户裁定）');
    else ok(seats.some(c=>c.type==='idle')&&seats.some(c=>c.type==='promote'),'两类去向均有真实席位');
    eq(new Set(seats.map(c=>c.seat)).size,seats.length,'实缺彼此独立');
    const seat=seats[0];
    ok(seat&&seat.lv===lv+1&&O.assess(s,seat,'promote').ok,'固定空缺都是目标级合法建制');
    const revised=copy(s);
    revised.post=PP.candidate(revised,ST.svc.rng.at(seed,'new-post'),{band:PP.bandPool(lv)[0],lv,sys:'gov'});
    revised.date.m=10;
    eq(OF.seniorSeats(revised,revised.date.y).map(c=>c.seat),seats.map(c=>c.seat),'同一年度换月及平调不更换已发布岗位（席位身份不变，呈现文案随现职）');
  }
}
for (const lv of [11,12,13]) {
  for (const row of C.centralSeats(lv)) {
    const s=state(750101,lv);
    const c=PP.sysCandidate(s,ST.svc.rng.at(s.seed,'f11'),{band:row.band||'central',lv,entry:row});
    const shown=PP.candSummary(s,c), files=AP.appointPack(s,c,'promote').files;
    eq(shown.roles.committee,row.hats.find(h=>h.startsWith('政议局'))||null,'政议局身份只随明列的席位');
    eq(shown.roles.board,row.boards.join('，')||null,'组委会身份按席位');
    ok(shown.main.includes(C.centralPostTitle(row)) && !/公安部公安部|政务院办公厅政务院秘书长/.test(shown.main),'完整职位不叠机关');
    if (row.seatNo) ok(shown.main.includes('第'+row.seatNo+'席'),'同名职务在择岗界面可区分');
    eq(files.some(f=>f.type==='GB'),!!row.boards.length,'只对明列组委会身份发文');
    ok(files.every(f=>!f.red),'中央任命有实际对应的合规文书');
    eq(files.some(f=>/当选国家元首/.test(f.body)),lv===13,'国家元首只任命到主席席位');
    if (row.sys==='party'&&lv<13) ok(!files.some(f=>f.type==='P2'||f.type==='P2d'),'委员会工作机关不走民大任命');
  }
}
function find(check,lv=8,configure=()=>{}){
  for(let i=0;i<160;i++){
    const s=state(750000+i,lv);
    configure(s);
    if(check(s))return s;
  }
  throw Error('没找到自然夹具');
}
const empty=find(s=>PR.tryPromote(copy(s)).vacancy==='none');
const initialRng=copy(empty.rng);
eq(PR.canApply(empty).qualified,true,'无空缺仍可达候选资格');
eq(PR.canApply(empty).ok,true,'供给尚未核验时允许正式申请');
for (const org of [false,true]) eq(PR.tryPromote(empty,{org}).called,false,'无缺两渠道都不考察');
eq(empty.seniorVacancyChecks.length,1,'无缺核验计一次，两通道同年共用结果');
eq(PR.canApply(empty).ok,false,'已核验无缺后不能重复申请');
eq(empty.rng,initialRng,'无缺不推进随机流');
eq(empty.seniorRounds,undefined,'无缺不伪造综合考察结果');
eq(E.directPromote(empty,false,false),false,'高层空池兜底不可晋升');
eq(E.directPromote(empty,false,true),false,'高层空池不能变相闲职晋升');
eq(E.beginPromotion(empty,{called:true,ok:true}),null,'无胜出记录不创建任命');
eq(OF.makePending(empty,'promote'),null,'普通推荐渠道不能造高层岗位');
const outside=state(750000);
outside.date.m=1;eq(PR.vacancy(outside).status,'outside','一月不开放');
outside.date.m=12;eq(PR.vacancy(outside).status,'outside','十二月不另开一轮');

const loser=find(s=>{ const r=PR.tryPromote(copy(s));return r.called&&!r.ok; },8,s=>{
  s.polLedger[0].amount=310;
});
const winner=find(s=>{ const r=PR.tryPromote(copy(s));return r.called&&r.ok&&r.rank>1; },8,s=>{
  s.polLedger[0].amount=400;s.attrs.rep=94;s.attrs.net=67;s.attrs.sub=77;
});
const once=copy(loser), before=copy(loser);
eq(PR.vacancy(loser),PR.canApply(loser).vacancy,'观察显示同一待核验机会与概率');
eq(loser,before,'查看晋升与空缺不改状态');
const rejected=PR.tryPromote(once);
ok(rejected.called&&!rejected.ok,'个人实际落选');
const later=copy(once);later.date.m=10;
later.attrs.rep=100;later.polLedger[0].amount+=1000;
eq(PR.vacancy(later).status,'filled','办了新成果也不能重考已经填补的席位');
eq(PR.tryPromote(later,{org:true}).called,false,'个人失败后组织不能重掷');
eq(SV.importText(SV.exportText(once),1),true,'落选记录能存读档');
eq(PR.tryPromote(SV.slotRead(1),{org:true}).called,false,'读档后两条通道仍共用已决席位');
const fresh=find(s=>{
  s.date.y++;return PR.tryPromote(copy(s)).vacancy==='open';
});
fresh.seniorRounds=[{y:fresh.date.y-1,lv:fresh.lv,won:false}];
ok(PR.tryPromote(fresh,{org:true}).called,'次年有新缺可正常参加');
const orgFirst=copy(loser);
const failedBoard=E.personnelWindow(orgFirst);
ok(failedBoard.pr.called&&!failedBoard.pr.ok,'组织可以先实际考察');
eq(orgFirst.seniorRounds.length,1,'仅一次晋升实缺考察记次');
eq(PR.tryPromote(orgFirst).called,false,'组织先考察后个人也不能再考');
const failedAndRotated=copy(loser);
failedAndRotated._pwAttempts=1;
failedAndRotated.lastMoveMonth=failedAndRotated.stats.months-PR.tenureLimit(failedAndRotated)*12;
const secondBoard=E.personnelWindow(failedAndRotated);
ok(secondBoard.pr.called&&!secondBoard.pr.ok,'第二次实际考察落选');
eq(failedAndRotated._pwAttempts,2,'同轮落选与轮岗合计一次，不突破年度两次额度');
ok(failedAndRotated.pendingOffer&&failedAndRotated.pendingOffer.type==='rotate',
  '第二次考察落选后仍能完成同轮到期轮岗');

const own=copy(winner), org=copy(winner);
const wages=copy(own.pay), r=PR.tryPromote(own);
ok(r.ok&&!r.skip&&r.rank>1&&r.rank<=r.info.standing.slots,'非第一名在录取范围内胜出且不越级');
const transition=E.beginPromotion(own,r);
ok(transition&&transition.pending,'胜出后生成待确认任命');
eq(PR.canApply(own).senior,true,'待任命仍保留高层竞争模式');
eq(PR.canApply(own).p,null,'待任命不虚构零概率');
eq(E.personnelWindow(org).promoted,true,'同一条件的组织通道也按同一竞争榜');
eq(org.pendingOffer,own.pendingOffer,'两条通道确定同一个实际席位');
eq(own.pendingOffer.list,r.seats.filter(c=>c.type!=='idle'),'健康且非临退只选择年度池的实权岗位');
eq(own.pay,wages,'胜出和待选时未提前涨薪');
eq(own.lv,8,'确认前不变职级');
eq(SV.importText(SV.exportText(own),2),true,'待任命存档可导入');
const restored=SV.slotRead(2), tampered=copy(restored);
tampered.pendingOffer.list[0].title='其他岗位';
eq(OF.apply(tampered,0),null,'不得把竞得的岗位换成同级其他岗位');
ok(OF.apply(restored,0),'确认任命落地');
eq([restored.lv,restored.post.title,restored.post.deptName],[9,r.seat.title,r.seat.deptName],'职级、职务和机关都与同一空缺一致');
eq(OF.apply(restored,0),null,'不得重复任命');
for(const mutate of [
  s=>s.seniorRounds[0].won='true',
  s=>s.seniorRounds[0].y+=1,
  s=>s.seniorRounds.push(copy(s.seniorRounds[0])),
  s=>s.seniorRounds[0].slots+=1,
  s=>s.seniorRounds[0].seats[0].seat=s.seniorRounds[0].seats[1].seat,
  s=>s.seniorRounds[0].seats[0].lv+=1,
  s=>s.pendingOffer.seniorYear-=1
]){
 const bad=copy(own);mutate(bad);
 assert.throws(()=>SV.importText(SV.exportText(bad),2),/存档/);checks++;
}
const old=copy(own);delete old.pendingOffer.seniorYear;delete old.seniorRounds;
eq(SV.importText(SV.exportText(old),2),true,'旧版已有合法待任命不追溯取消');
ok(OF.apply(SV.slotRead(2),0),'旧版已进入任命阶段兼容');
for(const lv of [8,9,10,11]){
  const previous=state(750101,lv);
  previous.seniorRounds=[{y:previous.date.y,lv,won:true}];
  const originalSeats=OF.seniorSeats(previous,previous.date.y,true);
  previous.pendingOffer={type:'promote',list:originalSeats,y:previous.date.y,m:previous.date.m,
    targetLv:lv+1,seniorYear:previous.date.y,payOnAppointment:true};
  eq(SV.importText(SV.exportText(previous),2),true,'旧版高层待任命可导入');
  const saved=SV.slotRead(2),seat=originalSeats[0];
  ok(OF.apply(saved,0),'旧版无安置类别按原年度算法复原席位');
  eq([saved.post.title,saved.post.seat],[seat.title,seat.seat||null],'旧版已获准任命不重抽去向');
}

const weak=copy(winner), strong=copy(winner);
weak.polLedger[0].amount=PR.canApply(weak).items.find(x=>x.key==='pol').need;
strong.polLedger[0].amount=680;
ok(PR.prob(strong).S>PR.prob(weak).S,'资格以上仍由已兑现政绩拉开综合分');
eq(OF.seniorSeats(weak,weak.date.y),OF.seniorSeats(strong,strong.date.y),'政绩不会凭空改变岗位数量');
strong.stayFix=0.28;
const p=PR.prob(strong).standing;
strong.stayFix=0;eq(PR.prob(strong).standing,p,'旧存档等待加成不叠入高层竞争');
PR.bumpStay(strong,false);eq(strong.stayFix,0,'高层不自动累计等待加成');
for(const [change,key] of [
 [s=>{s.perf.band='pass';},'seniorPerformance'],
 [s=>{s.polLedger=[];},'pol'],
 [s=>{s.pendingReview={kind:'routine'};},'review'],
 [s=>{PUN.add(s,'warn');},'punish'],
 [s=>{s.lastMoveMonth=s.stats.months;},'postYears'],
 [s=>{s.age=E.retireAge(s);},'retire']
]){
 const s=copy(winner);change(s);
 ok(PR.canApply(s).items.some(x=>x.key===key&&!x.ok),'资格项显示原因 '+key);
 eq(PR.tryPromote(s,{org:true}).called,false,'不达资格不能竞争 '+key);
 eq(s.seniorRounds,undefined,'不达资格不消耗席位');
}
const bg=ST.cfg.score.formula.special.breakGlass, original=bg.prob;
try{
 bg.prob=1;
 const entry=find(s=>{
   s.polLedger[0].amount=5000;s.yearGreat=1;
   return PR.tryPromote(copy(s)).ok;
 },7);
 const r=PR.tryPromote(entry);
 ok(r.ok&&!r.skip,'副厅通过考察也不能破格绕过正厅后的空缺');
 eq(E.directPromote(entry,true,false),false,'直接任命不能跨过空缺规则');
}finally{bg.prob=original;}

for (const lv of [10,11]) {
  const run=find(s=>{
    s.attrs={...s.attrs,risk:0,rep:100,sub:100,net:100,health:100};
    s.polLedger[0].amount=5000; s.perf.score=100;
    return PR.tryPromote(copy(s)).ok;
  },lv);
  ok(E.beginPromotion(run, PR.tryPromote(run)), '副国及正国实缺获准');
  const activeSeats=PR.seniorAppointments(run,'active');
  eq(run.pendingOffer.list,activeSeats,'只显示本轮实权去向');
  const firstChoice=copy(run),allChoices=copy(run.pendingOffer.list);
  eq(allChoices,PR.seniorAppointments(firstChoice,'active'),'入围后玩家优先获得所有可任席位');
  ok(allChoices.length>1,'有不同可任去向供个人选择');
  const least=allChoices.reduce((index,c,i)=>c.pv<allChoices[index].pv?i:index,0);
  const picked=allChoices[least];
  ok(OF.apply(firstChoice,least),'主动选择较低岗位分的去向仍可确认');
  eq([firstChoice.post.seat,PR.pv(firstChoice).pv],[picked.seat,picked.pv],
    '个人所选较差岗位原样落地，不替玩家换岗');
  eq(SV.importText(SV.exportText(run),4),true,'四个席位可随存档恢复');
  const after=SV.slotRead(4);
  const last=after.pendingOffer.list.length-1,expected=after.pendingOffer.list[last].seat;
  ok(OF.apply(after,last),'可确认最后一个实权席位');
  eq(after.post.seat,expected,'实际任命等于所选席位');
  eq(after.lv,lv+1,'只提升一个职级');
  for (const type of ['reuse','rotate']) {
    const list=OF.build(after,type);
    const rows=(after.lv>=12?[12,13]:[11]).flatMap(grade=>C.centralSeats(grade));
    const legal=rows.filter(row=>row.sys!=='peoplecongress').map(row=>PP.sysCandidate(after,
      ST.svc.rng.at(after.seed,'transfer-check'),{band:'central',lv:row.lv,entry:row}))
      .filter(c=>O.assess(after,c,type).ok);
    eq(list.length,Math.min(4,legal.length),'高层同级调动按真实可任席位数提供去向');
    ok(list.every(c=>!OF.isIdlePost(c)),'正常高层交流只提供实权去向');
  }
  ok(OF.build(after,'idle').every(c=>C.centralPost(c)&&c.sys==='peoplecongress'),'高层闲职使用真实民大席位');
  if (lv===11) {
    eq(PR.prob(after),null,'正国级无进一步晋升');
    const years=after.lastPromoMonth, pay=after.pay.base;
    OF.makePending(after,'rotate'); const chair=after.pendingOffer.list.findIndex(c=>c.lv===13);
    ok(chair>=0&&OF.apply(after,chair),'调任主席通过同级分工');
    eq(after.lastPromoMonth,years,'常委分工不重置职级年限');
    eq(after.pay.base,pay,'分工调整不以晋升级计薪');
    const demotion = OF.build(after,'demote');
    eq(demotion.length,1,'正国级降级有实际岗位');
    ok(demotion[0].lv===11 && C.centralPost(demotion[0]),'从主席降级仍按正国到副国计算');
  }
}
console.log(checks+'/'+checks+' PASS：高层资格、固定席位、竞争、同年去重、任命与存档');
