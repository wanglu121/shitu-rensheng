'use strict';
/* 真实岗位、真实办理入口：业务分类、立项阶段及地区补偿。 */
const assert = require('assert');
const loaded = require('./_loadbrowser')({skipBoot:true}), ST = loaded.ST;
const {gen:G,decision:D,project:P,inst:I,apply:AP}=ST.svc;
const save = ST.rt.save, make = require('./_office-fixture')(ST);
const copy = v => JSON.parse(JSON.stringify(v));
let checks=0, seq=0;
function eq(a,b,msg) { assert.deepStrictEqual(a,b,msg);checks++; }
function ok(v,msg) { assert.ok(v,msg);checks++; }
function near(a,b,msg) { ok(Math.abs(a-b)<1e-8,msg+': '+a+' / '+b); }
eq(loaded.bad,[],'按浏览器顺序加载全部真实脚本');
eq(ST.svc.template.checkAll(ST.content.all()).errors,[],'成果分类及全库模板声明有效');
function state(line='fin',role='D') {
  const s=make(line,role);
  s.polLedger=[];s.attrs.pol=0;s.pay.region='T2';
  s.attrs.rep=s.attrs.sub=s.attrs.net=85;
  s.panels.debt=s.panels.budget*0.2;
  s.decisionCases=[];s.cvLog=[];s.followQueue=[];s.followBacklog=[];
  ST.svc.perf.resetYear(s);
  return s;
}
function play(s,id,decide='accomplish',extra) {
  const uid='achievement-'+(++seq);
  s.monthEvents={y:s.date.y,m:s.date.m,items:[Object.assign({uid,tplId:id},extra)],done:[],incidentQueue:[]};
  const ins=G.byUid(s,uid), index=ins.opts.findIndex(o=>o.decide===decide);
  ok(index>=0,id+' 存在真实决定 '+decide);
  const before=ST.model.polTotal(s), rec=G.resolve(s,uid,index);
  ok(rec,id+' 可在真实岗位办理');
  return {ins,rec,index,delta:ST.model.polTotal(s)-before};
}
function tick(s,count=1) {
  for(let n=0;n<count;n++) {
    if(++s.date.m>12) {s.date.m=1;s.date.y++;}
    D.tick(s,[]);
  }
}
// 不同真实业务体系有少量履职政绩，核验环节不虚算辖区经济增长。
for(const line of ['fin','dev','edu','housing','transport','agri','audit','natres','org','court','proc','superv']) {
  for(const role of ['C','D','M']) {
    const s=state(line,role), panels=copy(s.panels), id='duty'+line+'1.M3.a';
    const r=play(s,id);
    eq(r.ins.opts[r.index].d.businessResult,true,line+'/'+role+' 是专业履职');
    const raw=r.ins.opts[r.index].d.pol;
    ok(raw>0,line+'/'+role+' 业务成果有明确计分');
    if(role==='C') {
      eq(r.delta,0,'经办拟案不提前领取成果');
      eq(s.decisionCases[0].status,'proposed','经办仍报主管审定');
      tick(s);
      eq(s.decisionCases[0].status,'adopted','主管按事实和资源审定');
      eq(ST.model.polTotal(s),0,'采纳不等同于已经兑现');
      tick(s);
      eq(s.decisionCases[0].status,'fulfilled','核验后兑现实际成果');
    }
    near(ST.model.polTotal(s),raw,'按本岗位办理范围记账');
    eq(s.panels,panels,'专业核验不把全辖区GDP当成本人成果');
    const total=ST.model.polTotal(s), count=s.acc.count;
    eq(G.resolve(s,r.rec.uid,r.index),null,'同一事项不能重复办理');
    D.tick(s,[]);D.tick(s,[]);
    near(ST.model.polTotal(s),total,'反馈幂等');
    eq(s.acc.count,count,'反馈不增加原办件数');
  }
}
// 完整办理、分步办理和程序等待仍有区别。
const decisions={};
for(const dk of ['accomplish','tradeoff','procedural','improper']) {
  const s=state('fin','C');play(s,'dutyfin1.M3.a',dk);tick(s,2);
  decisions[dk]=ST.model.polTotal(s);
}
ok(decisions.accomplish>decisions.tradeoff&&decisions.tradeoff>0,'分步办理按较小范围得分');
eq(decisions.procedural,0,'报审等待不冒充业务成果');
eq(decisions.improper,0,'未实际推进的不当办理不领成果');
// 机关综合运转与内部人事仍为内务，不获得业务政绩。
for(const [unit,line] of [['办公室','dutyoffice'],['人事科','dutypersonnel']]) {
  const s=state('fin','C');s.post.org.mid=unit;
  const panels=copy(s.panels);play(s,'duty'+line+'1.M3.a');tick(s,2);
  eq(ST.model.polTotal(s),0,'纯机关内务零政绩：'+unit);
  eq(s.panels,panels,'机关内务不改变地方经济');
}
// 同一个党委办公室内，纯文稿流转和实际督查履职也分别归类。
const officeEntry=ST.cfg.posts.sysPosts('city',5).find(p=>p.sys==='party'&&p.dept==='市委办公厅'&&p.kind==='chief');
ok(officeEntry,'使用真实党委办公室岗位');
for(const [topic,want] of [[1,0],[3,0],[5,0],[2,0.27]]) {
  const s=state('org','M');s.lv=5;
  s.post=ST.svc.postpath.sysCandidate(s,ST.svc.rng.at(s.seed,'office-achievement'),
    {band:'city',lv:5,entry:officeEntry});
  const panels=copy(s.panels);
  play(s,'dutyoffice'+topic+'.M3.a');
  near(ST.model.polTotal(s),want,'按实际工作主题区分业务和内务');
  eq(s.panels,panels,'党委办公室履职不变成辖区经济增长');
}
// 调离前的拟案和已采纳待核事项不在新单位领取成果。
for(const adopted of [false,true]) {
  const s=state('fin','C');play(s,'dutyfin1.M3.a');
  if(adopted) tick(s);
  s.post=copy(state('edu','C').post);
  tick(s,2);
  eq(s.decisionCases[0].status,'handedOver','原单位业务移交');
  eq(ST.model.polTotal(s),0,'新单位不领取旧单位待兑现业务');
}
// 新存档保持业务分类、审定状态与随机流，旧档不补写或重算历史。
const proposed=state('fin','C');play(proposed,'dutyfin1.M3.a');
ok(save.importText(save.exportText(proposed),0),'待审业务档可导入');
const restored=save.slotRead(0);
eq(restored.decisionCases,copy(proposed.decisionCases),'业务分类和原单位归属保存完整');
eq(restored.rng,proposed.rng,'读档不推进随机流');
tick(proposed,2);tick(restored,2);
eq(restored.polLedger,proposed.polLedger,'读档后只兑现一次相同成果');
const legacy=copy(proposed);delete legacy.decisionCases[0].businessResult;
legacy.decisionCases[0].originPol=0;legacy.polLedger=[];legacy.attrs.pol=0;
ok(save.importText(save.exportText(legacy),1),'旧业务档兼容');
const old=save.slotRead(1);D.tick(old,[]);
eq(ST.model.polTotal(old),0,'读档不追补旧年已办业务');
// 法定批准的首期与完整项目，立项阶段使用项目标准，只入账一次。
for(const region of ['T1','T2','T3']) {
  for(const dk of ['accomplish','tradeoff']) {
    const s=state('gov','M');s.pay.region=region;
    const r=play(s,'gov.M3.z',dk), p=s.projects[0], expected=P.polOf(s,p,r.rec.tier);
    near(r.delta,expected,'批准立项按项目阶段计分：'+region+'/'+dk);
    eq(p.approvalPolCredited,true,'立项已结算标记');
    near(p.settled[0].pol,expected,'项目台账与本人政绩一致');
    near(r.rec.effects.attrs.pol,expected,'回执显示实际入账');
    eq(s.polLedger.length,1,'不叠加日常小额政绩');
    eq(s.polLedger[0].note,'项目链·立项','立项记入项目阶段来源');
    const before=copy(s);
    eq(P.creditApproval(s,p,r.rec),0,'再次调用不重复入账');
    eq(s.polLedger,before.polLedger,'立项复算幂等');
    ok(save.importText(save.exportText(s),2),'已结算立项档可导入');
    const read=save.slotRead(2);
    eq(read.projects,copy(s.projects),'立项金额和结算标记完整保存');
    eq(read.polLedger,s.polLedger,'读档不重领立项政绩');
    const ins=P.makeInstance(s,p), option=ins.opts.findIndex(o=>o.stageAdvance!==false&&o.tier==='great');
    ok(option>=0,'存在合法推进的建设阶段');
    s.monthEvents={y:s.date.y,m:s.date.m,items:[{uid:ins.uid,chain:true}],done:[]};
    ok(G.resolve(s,ins.uid,option),'后续建设阶段可办理');
    near(ST.model.polTotal(s),expected+P.polOf(s,p,'great'),'建设阶段也只领一次地区补偿');
    eq(s.acc.count,2,'立项与建设各算一件');
  }
}
const waiting=state('gov','M');play(waiting,'gov.M3.z','procedural');
eq(waiting.projects.length,0,'未批准不创建项目');
eq(ST.model.polTotal(waiting),0,'暂缓报审没有立项政绩');
const capacity=state('gov','M');
for(let n=0;n<3;n++) play(capacity,'gov.M3.z');
eq(capacity.projects[2].scheduled,true,'已批准项目仍遵守同时在建上限');
eq(capacity.projects[2].approvalPolCredited,true,'待建设排期不抹掉已经完成的合法立项');
near(ST.model.polTotal(capacity),3*P.polOf(capacity,capacity.projects[0],'great'),'排期项目立项不重复少算');
const legacyProject=state('gov','M');
P.start(legacyProject,{approved:true,name:'旧档工程',size:2});
ok(save.importText(save.exportText(legacyProject),3),'无新增结算标记的旧项目档兼容');
const oldProject=save.slotRead(3);
eq(ST.model.polTotal(oldProject),0,'旧档读入不自动追补历史立项');
eq(oldProject.projects[0].approvalPolCredited,undefined,'旧项目不伪造已经结算的标记');
const invalidApproval=state('gov','M');
const invalid=P.start(invalidApproval,{approved:true,name:'批准边界测试',size:2,
  origin:{uid:'unapproved'}});
eq(P.creditApproval(invalidApproval,invalid,{uid:'unapproved',startProject:invalid.id,
  tier:'great',decide:'procedural'}),0,'程序等待不能调用批准阶段记账');
eq(ST.model.polTotal(invalidApproval),0,'无合法批准决定时不记立项分');
// 小额业务与项目阶段两条路径都读取同一真实配置；T3只乘一次。
for(const [region,want] of [['T1',10],['T2',10],['T3',13]]) {
  const s=state();s.pay.region=region;AP.delta(s,{pol:10});
  near(ST.model.polTotal(s),want,'地区补偿正确：'+region);
}
for(const mutate of [
  s=>{s.projects[0].approvalPolCredited='true';},
  s=>{s.decisionCases=[copy(proposed.decisionCases[0])];s.decisionCases[0].businessResult='true';}
]) {
  const bad=copy(capacity);mutate(bad);
  assert.throws(()=>save.importText(save.exportText(bad),2),/存档/);checks++;
}
console.log(checks+'/'+checks+' PASS：专业履职、立项阶段、地区补偿及存档幂等');
