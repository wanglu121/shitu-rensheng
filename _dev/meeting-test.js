'use strict';
/* 真岗位、真模板、真 resolve / 月结 / 存档，验证会议不是独立刷分事件。 */
const assert = require('assert');
const loaded = require('./_loadbrowser')({skipBoot:true}), ST = loaded.ST;
const {meeting:M,gen:G,decision:D,project:P,inst:I} = ST.svc, E = ST.rt.engine;
const make = require('./_office-fixture')(ST), copy = v => JSON.parse(JSON.stringify(v));
let checks = 0, seq = 0;
function ok(v,msg) { assert.ok(v,msg); checks++; }
function eq(a,b,msg) { assert.deepStrictEqual(a,b,msg); checks++; }
function state(line='gov',role='M',band='county') {
  const s = make(line,role,61120,band);
  s.date = {y:2,m:5}; s.attrs.sub=s.attrs.rep=s.attrs.net=85;
  s.panels.gdp=1000;s.panels.budget=100;s.panels.debt=20;
  s.polLedger=[];s.attrs.pol=0;s.pay.region='T2';
  s.decisionCases=[];s.projects=[];s.cvLog=[];s.followQueue=[];s.followBacklog=[];
  if (line==='gov'||line==='party-lead') {
    const lv={town:4,county:6,city:8,province:10}[band];
    s.lv=s.post.lv=lv-(role==='M'?0:1);
    if(line==='gov')s.post.title=(role==='M'?'':role==='E'?'常务副':'副')+
      ({town:'镇长',county:'县长',city:'市长',province:'省长'}[band]);
  }
  ST.svc.perf.resetYear(s);return s;
}
function setup(s,id,dk='accomplish',facts,uid) {
  uid=uid||'meeting-'+(++seq);
  s.monthEvents={y:s.date.y,m:s.date.m,items:[{uid,tplId:id,caseFacts:facts||{
    evidence:'complete',scope:'independent',resource:'available',method:'originals'}}],done:[],incidentQueue:[]};
  const ins=G.byUid(s,uid);ok(ins,id+' 在真实岗位可办理');
  const index=ins.opts.findIndex(o=>o.decide===dk);ok(index>=0,'原决定存在');
  return {ins,index,opt:ins.opts[index],uid,item:s.monthEvents.items[0]};
}
function play(s,id='gov.M3.z',dk='accomplish',action,facts) {
  const e=setup(s,id,dk,facts),rec=G.resolve(s,e.uid,e.index,action);
  ok(rec,'真实事务提交成功');return {e,rec,c:D.find(s,rec.caseId)};
}
function tick(s,n=1) {
  for(let i=0;i<n;i++){if(++s.date.m>12){s.date.m=1;s.date.y++;}D.tick(s,[]);}
}
eq(loaded.bad,[],'真实页面脚本顺序全部加载');
eq(M.date(ST.svc.pool.monthIndex({date:{y:2,m:5}})+1),{y:2,m:6},'复报日期使用真实月序');
eq(M.date(ST.svc.pool.monthIndex({date:{y:2,m:12}})+1),{y:3,m:1},'跨年复报日期准确');
for(const band of ['town','county','city','province']) {
  const secretary=state('party-lead','M',band),governor=state('gov','M',band);
  eq(M.access(secretary,'party').role,'chair',band+' 书记主持党委议事');
  eq(M.access(secretary,'gov').vote,false,'书记不取得政府表决权');
  eq(M.access(secretary,'gov').chair,false,'书记不主持同级政府常务会');
  eq(M.access(governor,'party').role,'member','政府主官以党委副书记身份参议');
  eq(M.identities(governor).partyDeputy,true,'政府主官有明确副书记身份');
  eq(M.access(governor,'gov').role,'chair','政府主官主持政府会');
  ok(!/全会|选举/.test(M.name(secretary,'party')+M.name(governor,'gov')),'只包含决策性质会议');
  const e=setup(secretary,'party-lead.F4.1.0');
  const p=M.preview(secretary,e.item,e.ins,e.opt);
  eq(p.sessions[0].members.at(-1).me,true,'书记本人末位表态');
  eq(p.sessions[0].members.at(-1).chair,true,'主持人排最后');
}
const deputy=state('gov','D'),executive=state('gov','E'),department=state('fin','M');
deputy.post.standing=false;
eq(M.access(deputy,'party',{line:'gov'}).role,'observer','普通副职只列席相关党委议题');
eq(M.access(deputy,'party').vote,false,'普通副职不自动取得常委表决权');
eq(M.access(deputy,'gov').role,'member','副职参与本级政府集体讨论');
deputy.post.standing=true;
eq(M.access(deputy,'party').vote,true,'明确兼常委的政府副职可以表决');
eq(M.access(executive,'party').vote,true,'常务副职按实际常委身份参议');
const partyDeputy=state('party-lead','D'),partyDeputyEvent=setup(partyDeputy,'party-lead.F4.1.0');
eq(M.route(partyDeputy,partyDeputyEvent.item,partyDeputyEvent.ins),'party','副书记的重大分管议题同样进入党委决策会议');
eq(M.preview(partyDeputy,partyDeputyEvent.item,partyDeputyEvent.ins,partyDeputyEvent.opt).sessions[0].access.role,
 'member','副书记在真实议题中参议，不能主持');
const deputyEvent=setup(deputy,'gov.E5.a');
ok(M.preview(deputy,deputyEvent.item,deputyEvent.ins,deputyEvent.opt).sessions[0].members.some(r=>r.me&&r.title==='副县长'),
 '政府副职按实际职务列入成员，不冒用其他分工身份');
eq(M.access(department,'party',{line:'fin'}).role,'observer','财政部门主官按议题列席');
eq(M.access(department,'party',{line:'health'}).role,'none','无关部门不自动列席');
eq(M.access(department,'gov',{line:'fin'}).chair,false,'部门局长不主持本级政府常务会');
const org=state('org','M');
eq(M.access(org,'party').vote,true,'兼常委的组织部长参议');
org.post.standing=false;org.post.kind='deputy';org.post.title='副部长';org.post.lv=org.lv=5;
eq(M.access(org,'party').vote,false,'普通组织部门副职不因部门获得常委席位');
const staff=state('fin','C');
eq(M.access(staff,'party',{line:'fin'}).vote,false,'经办人不能表决');
eq(M.access(staff,'gov',{line:'fin'}).chair,false,'经办人不能主持');
eq(M.access(executive,'party',{band:'province',line:'gov'}).role,'none','禁止越级参议');
eq(M.access(executive,'gov',{jurisdiction:'另一辖区'}).role,'none','禁止跨辖区取得会议身份');
function central(seat) {
  const s=state();
  const c=ST.cfg.posts.centralSeats(seat==='主席'?13:12).find(p=>p.title===seat);
  s.post=ST.svc.postpath.sysCandidate(s,ST.svc.rng.at(s.seed,'central-meeting'),{band:'central',lv:c.lv,entry:c});
  s.lv=s.post.lv=c.lv;return s;
}
const premier=central('总理'),chair=central('主席'),speaker=central('主任');
eq(M.name(premier,'gov'),'政务院常务会','中央行政会采用游戏对应名称');
eq(M.name(chair,'party'),'政议局会议','中央党委会采用游戏对应名称');
eq(M.access(premier,'party').vote,true,'总理凭政议局常委帽子参议');
eq(M.access(premier,'gov').chair,true,'总理主持政务院会议');
eq(M.access(chair,'party').chair,true,'中央主席主持政议局会议');
eq(M.access(speaker,'party').vote,true,'中央民大主任凭实际常委帽子参议');
eq(M.access(speaker,'gov').chair,false,'中央其他常委不自动主持政务院');
const minister=state('fin','M','central');
eq(M.access(minister,'party').vote,false,'中央部长不因正部职级自动进入政议局');
// 会前准备和重绘不能耗名额、抽新人物或推进随机流。
const s=state(),e=setup(s,'gov.M3.z'),baseline=copy(s);
const preview=M.preview(s,e.item,e.ins,e.opt);
eq(M.preview(s,e.item,e.ins,e.opt),preview,'会前方案与成员意见稳定');
eq(s,baseline,'预览不改变状态');
eq(preview.sessions[0].access.label,'参议·委员会副书记','玩家参议身份展示准确');
eq(preview.sessions[1].access.role,'chair','同一个玩家在政府会主持');
eq(preview.route,'both','只有重大方向与行政方案共同事项走两条程序');
const rec=G.resolve(s,e.uid,e.index);
const c=D.find(s,rec.caseId);
eq(c.status,'implementing','通过后进入落实');
eq(s.monthEvents.done.length,1,'双程序只算一件事');
eq(s.acc.count,1,'双身份不重复计算办件');
eq(ST.model.polTotal(s),0,'通过决议时不能领取项目政绩');
eq(s.projects.length,0,'实施节点未核验前不生成项目阶段成果');
eq(G.resolve(s,e.uid,e.index),null,'同一事务不可重复提交');
eq(c.meeting.tasks.length,1,'一条责任任务，不按两顶帽子重复交办');
tick(s);
eq(c.status,'fulfilled','到期核验后形成实际成果');
eq(s.projects.length,1,'实际立项节点连接原项目链');
eq(s.projects[0].approvalPolCredited,true,'项目阶段只结算一次');
ok(ST.model.polTotal(s)>0,'落实后才记政绩');
eq(s.polLedger.length,1,'双程序仍只记一次项目成果');
eq(c.meeting.credit.responsibility,c.meeting.responsibility,'按本人的行政职责记账');
eq(Object.values(c.meeting.responsibility).reduce((a,b)=>a+b,0),1,'多身份共享一份职责贡献');
const after=copy(s);D.tick(s,[]);D.tick(s,[]);
eq(s.polLedger,after.polLedger,'月结核验幂等');eq(s.acc,after.acc,'核验不重复办件');
eq(c.meeting.tasks[0].status,'审定范围已核验','落实状态回写责任任务');
// 同期议题进入同一会议排期，议题和个人责任各自保存。
const other=setup(s,'gov.E5.a');
const same=M.preview(s,other.item,other.ins,other.opt);
const future=state();future.date.m=6;
const f=setup(future,'gov.E5.a');
eq(M.preview(future,f.item,f.ins,f.opt).sessions[0].id,same.sessions[0].id,'同期同级政府会议共享排期');
// 普通行政办理不强制上会；落实核验也不是再开一次会。
const ordinary=state('gov');
const normal=setup(ordinary,'govnew.C4.shuttle');
eq(M.route(ordinary,normal.item,normal.ins),'','普通行政事项按职责直接办理');
eq(M.route(ordinary,{follow:true},e.ins),'','落实反馈不新增会议事务');
eq(M.route(ordinary,{incident:true},e.ins),'','突发处置保持原有入口');
// 硬条件与成员分歧：人脉再高也不能替代财力或原始材料。
const pressure=state();pressure.panels.debt=380;
const pe=setup(pressure,'gov.E5.a');
const all=M.preview(pressure,pe.item,pe.ins,pe.opt,{position:'support'});
const staged=M.preview(pressure,pe.item,pe.ins,pe.opt,{approach:'phased',position:'modify'});
ok(all.sessions[0].members.some(r=>r.position==='modify'&&r.concern==='resources'),'具体财力分歧进入成员意见');
eq(staged.result,'modified','可按实际财力修改本期范围');
const scarce=state();scarce.panels.debt=500;scarce.attrs.net=100;
const x=play(scarce,'gov.E5.a');
eq(x.c.status,'meetingDeferred','财力硬条件不足必须暂缓');
eq(ST.model.polTotal(scarce),0,'暂缓不记成果');
const lowNet=copy(scarce);lowNet.attrs.net=0;
eq(M.preview(lowNet,x.e.item,x.e.ins,x.e.opt,{except:x.c.id}).result,
 M.preview(scarce,x.e.item,x.e.ins,x.e.opt,{except:x.c.id}).result,'人脉不替代硬条件');
const count=scarce.acc.count,slots=scarce.monthEvents.done.length;
tick(scarce,2);
eq(x.c.status,'meetingDeferred','暂缓不能随着月份自动变成批准');
scarce.panels.debt=20;
const reviewed=D.reviewMeeting(scarce,x.c.id,x.e.index,{approach:'coordinate',position:'support'});
eq(reviewed.status,'implementing','资源补齐后原议题可以重议');
eq(scarce.acc.count,count,'重议不重新算绩效办件');eq(scarce.monthEvents.done.length,slots,'重议不多占名额');
eq(reviewed.meeting.rounds.length,2,'重议保留原会议和分歧');
ok(ST.rt.save.importText(ST.rt.save.exportText(scarce),3),'重议后无事实字段的旧式方案仍可读档');
tick(scarce,2);eq(reviewed.status,'fulfilled','重议后仍须实际核验');
eq(D.reviewMeeting(scarce,x.c.id,x.e.index,{}),null,'已兑现不能靠重议刷分');
const missing=state('party-lead');
const missingPlay=play(missing,'party-lead.F4.1.0','accomplish',{},{
 evidence:'originalMissing',scope:'independent',resource:'available',method:'originals'});
eq(missingPlay.c.status,'meetingDeferred','原始证据不足只能暂缓');
eq(D.reviewMeeting(missing,missingPlay.c.id,missingPlay.e.index,{
 approach:'coordinate',position:'support'}).status,'meetingDeferred','协调不伪造原始证据');
const beforeSupplement=copy(missing.acc),supplementPol=ST.model.polTotal(missing);
ok(D.supplementMeeting(missing,missingPlay.c.id),'可以组织实际补证并申请有权单位复核');
eq(D.supplementMeeting(missing,missingPlay.c.id),null,'同一待回复补证申请不能重复提交');
eq(missingPlay.c.meeting.proposal.ins.values.caseFacts.evidence,'originalMissing','申请不立即补出原件');
ok(ST.rt.save.importText(ST.rt.save.exportText(missing),3),'补证待回复状态可以保存');
const supplementRead=ST.rt.save.slotRead(3);
tick(missing);tick(supplementRead);
eq(supplementRead.decisionCases,missing.decisionCases,'读档后补证回复稳定');
eq(missingPlay.c.status,'meetingDeferred','收到补证回复不自动通过会议');
eq(missingPlay.c.meeting.supplements[0].status,'received','下一月收到有依据的专业与有权机关回复');
eq(missing.acc,beforeSupplement,'补证回复不重复记原办件');
eq(ST.model.polTotal(missing),supplementPol,'补证回复不领取原案成果');
eq(D.reviewMeeting(missing,missingPlay.c.id,missingPlay.e.index,{
 approach:'coordinate',position:'support'}).status,'implementing','新材料和权限回复经原会议重议后才能实施');
eq(missingPlay.c.meeting.supplements.length,1,'重议保留补证和权限回复证据');
tick(missing);eq(missingPlay.c.status,'fulfilled','补证、重议后按实际结果兑现');
ok(ST.model.polTotal(missing)>supplementPol,'补证后的真实业务成果按实际完成范围记账');
const weak=state('party-lead');weak.attrs.sub=weak.attrs.rep=10;weak.attrs.net=100;
const weakPlay=play(weak,'party-lead.F4.1.0','accomplish',{},{
 evidence:'originalMissing',scope:'independent',resource:'available',method:'originals'});
ok(D.supplementMeeting(weak,weakPlay.c.id),'低论证质量也可以依法申请补证');
tick(weak);
eq(weakPlay.c.meeting.supplements[0].status,'returned','补证不到位收到继续补材料的真实回复');
eq(weakPlay.c.meeting.proposal.ins.values.caseFacts.evidence,'originalMissing','高人脉不能把未完成补证改成材料齐备');
const permission=state('party-lead');
const perm=play(permission,'party-lead.F4.0.0','accomplish',{},{
 evidence:'complete',scope:'sharedPrerequisite',resource:'available',method:'originals'});
eq(perm.c.meeting.sessions[0].result,'deferred','党委不能替代必要权限');
eq(perm.c.meeting.sessions[1].result,'deferred','前置方向未过，政府不提前批准实施');
const reject=state();const rejected=play(reject,'gov.E5.a','accomplish',{position:'reject',final:'reject'});
eq(rejected.c.status,'meetingRejected','行政首长在讨论后不采纳方案');
eq(reject.followQueue.filter(fw=>fw.originUid===rejected.c.uid).length,0,'否决方案不留下虚构实施的后续卡');
eq(reject.followBacklog.filter(fw=>fw.originUid===rejected.c.uid).length,0,'否决方案不堵塞后续待办容量');
tick(reject,4);eq(ST.model.polTotal(reject),0,'否决不自动兑现');
const secretary=state('party-lead');
const se=setup(secretary,'party-lead.F4.1.0');
const dissent=M.preview(secretary,se.item,se.ins,se.opt,{position:'reject'});
eq(dissent.sessions[0].votes.reject,1,'书记反对记录为一票');
eq(dissent.result,'adopted','书记个人意见不替代党委多数决议');
// 政府不同意见可以保留；列席人不能作出行政最终决定。
const observing=state('fin','M');observing.post.band='county';
const obIns=copy(pe.ins);obIns.tplId='fin.E3.a';obIns.line=obIns.ownerLine='fin';
const ob=M.preview(observing,{},obIns,pe.opt,{position:'reject',final:'reject'});
eq(ob.sessions[0].access.role,'observer','部门按相关议题列席');
ok(ob.result!=='rejected','列席人的反对不变成行政否决');
// 月份与读档稳定，旧档不追补会议或过去的成果。
const pending=state(),savePlay=play(pending,'gov.E5.a');
ok(ST.rt.save.importText(ST.rt.save.exportText(pending),0),'真实存档可保存会议和成员意见');
const read=ST.rt.save.slotRead(0);
eq(read.decisionCases,pending.decisionCases,'会议、期限、意见、责任完整保存');
eq(read.rng,pending.rng,'读档不抽新成员');
tick(read,2);tick(pending,2);eq(read.polLedger,pending.polLedger,'读档后兑现一致');
const legacy=copy(state());delete legacy.decisionCases;
ok(ST.rt.save.importText(ST.rt.save.exportText(legacy),1),'无会议字段旧档可读取');
D.tick(legacy,[]);eq(ST.model.polTotal(legacy),0,'旧档不追补历史会议奖励');
for(const mutate of [
 s=>{s.decisionCases[0].meeting.credited='yes';},
 s=>{s.decisionCases[0].meeting.sessions[0].access.vote='yes';},
 s=>{s.decisionCases[0].meeting.result='elected';}
]) {
 const broken=copy(pending);mutate(broken);
 assert.throws(()=>ST.rt.save.importText(ST.rt.save.exportText(broken),2),/存档/);checks++;
}
const transfer=state();transfer.panels.debt=500;const tr=play(transfer,'gov.E5.a');
transfer.post.county='另一县';tick(transfer);
eq(tr.c.status,'handedOver','调动后待议方案移交原单位');
eq(D.reviewMeeting(transfer,tr.c.id,tr.e.index,{}),null,'不能在新单位审原单位议题');
// 八件选四件：会议不额外生成卡、不绕过名额。
const monthly=state(),first=setup(monthly,'gov.E5.a'),baseItem=monthly.monthEvents.items[0];
monthly.monthEvents.items=Array.from({length:8},(_,n)=>Object.assign({},baseItem,{uid:'monthly-'+n}));
for(let n=0;n<4;n++){
 const ins=G.byUid(monthly,'monthly-'+n),idx=ins.opts.findIndex(o=>o.decide==='accomplish');
 ok(G.resolve(monthly,ins.uid,idx),'前四件可以办理');
}
eq(monthly.monthEvents.items.length,8,'没有独立会议卡挤占八件供给');
eq(G.slotsLeft(monthly),0,'四件达到名额上限');
eq(monthly.acc.count,4,'会议审议没有多记绩效办件');
eq(G.resolve(monthly,'monthly-4',0),null,'会议不能绕过第五件名额限制');
// 年度责任区分：仅经济增长不能给书记发行政执行成绩。
const partyYear=state('party-lead'),govYear=state('gov');
for(const run of [partyYear,govYear]) {
 run.panelY0={gdp:1000,budget:100,env:run.panels.env,debt:20};
 run.panels.gdp=1100;run.panels.budget=110;run.panels.debt=20;
}
eq(E.panelYear(partyYear,[],2).pol,0,'书记没有落实记录，不能凭全辖区增长领行政成绩');
ok(E.panelYear(govYear,[],2).pol>0,'政府主官按行政治理成效承担年度责任');
const result=state('party-lead');play(result,'party-lead.F4.1.0');tick(result);
result.panelY0={gdp:1000,budget:100,env:result.panels.env,debt:20};
ok(E.panelYear(result,[],2).verified>0,'书记年度统计依据实际落实的部署');
console.log(checks+'/'+checks+' PASS：双主官、会议身份、成员议事、决议落实、重议、8/4与存档');
