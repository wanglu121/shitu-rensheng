'use strict';
/* 真实模板、选项与月推进，验证后果定档；不替换游戏随机数。 */
const assert=require('assert'),fs=require('fs'),os=require('os'),path=require('path');
const loaded=require('./_loadbrowser')({skipBoot:true}),ST=loaded.ST;
const make=require('./_office-fixture')(ST),P=ST.svc.punish,E=ST.rt.engine;
let checks=0;
function eq(a,b,t){assert.deepStrictEqual(a,b,t);checks++;}
function ok(a,t){assert.ok(a,t);checks++;}
const tpl=id=>ST.content.templates.find(t=>t.id===id);
function state(seed,role='C',line='fin',band){
  const s=make(role==='E' ? 'gov' : line,role,seed,band);s.date={y:1,m:1};s.punish=[];s.disciplineEvidence=[];
  if(role==='E') s.post.areas=[ST.cfg.institutions.fieldOf(line)];
  if (role!=='C' && s.lv<5) s.lv=s.post.lv=5;
  if (role==='M' && s.post.band==='city' && s.lv<6) s.lv=s.post.lv=6;
  s._lastReviewAt={y:1,m:1};s.reviewRisk=0;s.attrs.risk=12;return s;
}
function play(s,id,choice){
  const uid='consequence:'+id;
  const incident=tpl(id).source==='incident';
  s.monthEvents={y:s.date.y,m:s.date.m,items:[{uid,tplId:id,incident,required:incident,noSlot:incident}],done:[]};
  const ins=ST.svc.gen.byUid(s,uid);ok(ins,'实例化 '+id);
  const i=ins.opts.findIndex(o=>o.decide===choice);ok(i>=0,'选择 '+choice);
  const r=ST.svc.gen.resolve(s,uid,i);ok(r,'真实结算 '+id);return r;
}
function review(s,att,refund=false){
  s.pendingReview=s.pendingReview||P.makeReview(s);
  return P.resolveReview(s,att,{restitute:refund});
}
eq(loaded.bad,[],'真实脚本加载');
eq(ST.cfg._check.powers(),[],'六档处分配置自检');
const editedTraps=['trap.C1.a','trap.C4.a','trap.C4.b','trap.C5.a',
 'trap.D5.a','trap.D5.b','trap.D5.c','trap.M5.a'];
const edited=ST.content.templates.filter(t=>(t.opts||[]).some(o=>o.mods?.consequence)||editedTraps.includes(t.id));
eq(edited.length,26,'本轮26个相关事件');
for(const t of edited)eq(ST.svc.template.checkOptions(t),[],'改写选项契约 '+t.id);
for(const [c,key] of [
  [{kind:'publicity',loss:0,deaths:0,injuries:0},'warn'],
  [{kind:'accident',loss:1,deaths:0,injuries:0},'demerit'],
  [{kind:'accident',loss:999999,deaths:0,injuries:0},'demerit'],
  [{kind:'accident',loss:1000000,deaths:0,injuries:0},'demote'],
  [{kind:'accident',loss:9999999,deaths:0,injuries:0},'demote'],
  [{kind:'accident',loss:10000000,deaths:0,injuries:0},'dismiss'],
  [{kind:'accident',loss:0,deaths:1,injuries:0},'demote'],
  [{kind:'accident',loss:0,deaths:2,injuries:0},'demote'],
  [{kind:'accident',loss:0,deaths:3,injuries:0},'dismiss'],
  [{kind:'accident',loss:0,deaths:0,injuries:1},'demote'],
  [{kind:'accident',loss:0,deaths:0,injuries:9},'demote'],
  [{kind:'accident',loss:0,deaths:0,injuries:10},'dismiss']
])eq(P.consequenceKey(c),key,'后果边界');
const cases=[
 ['crisis.C4.a','C','warn'],['crisis.C4.b','C','demerit'],
 ['crisis.D4.a','D','demerit'],['crisis.C7.a','C','demerit'],
 ['crisis.C1.a','C','demote'],['crisis.C1.b','C','demote'],
 ['crisis.C5.a','C','demote'],['crisis.D1.a','D','demote'],
 ['crisis.E2.a','E','demote'],['crisis.D2.a','D','dismiss'],
 ['crisis.D6.a','D','dismiss'],['crisis.M3.a','M','dismiss'],
 ['crisis.M5.a','M','dismiss'],['crisis.M6.a','M','warn'],
 ['crisis.D4.b','D','warn'],['crisis.D5.a','D','warn']
];
const examples=[];
for(const [id,role,key]of cases){
  for(const att of ['full','partial','shift','refuse']){
    const s=state(81701,role,tpl(id).ownerLine),before=s.lv;
    const r=play(s,id,'improper');
    ok(r.consequence&&r.outcome.includes(r.consequence),'后果选择后显示');
    ok(s.docs.some(d=>d.kind==='事件后果'),'后果档案');
    eq(P.pendingEvidence(s).length,1,'留真实责任事实');
    ok(s.attrs.risk>=20,'风险至少增加8并保留事实底线');
    const out=review(s,att);
    eq(out.outcome,key,'后果固定处分 '+id+'/'+att);
    ok(out.note.includes(r.consequence),'审查交代因果事实');
    if(key==='demerit'){
      eq(s.lv,before,'记过不降级');eq(s.pendingOffer,null,'记过不产生降级择岗');
      eq(P.active(s)[0].periodYears,2,'记过冻结晋升两年');
      ok(P.waitYears(s)>=2,'等待还须满足本级任职年限');ok(P.frozen(s),'记过晋升冻结');
      eq(P.perfCapScore(s),69,'当年绩效封顶合格');ok(P.payFrozen(s),'当年不涨薪');
      s.date.y=3;P.releaseDue(s);eq(P.frozen(s),false,'期满解除');
    }
    if(key==='demote'){
      ok(!s.over,'降级不结束本局');
      eq(s.pendingOffer.type,'demote','真正弹出降级择岗');
      const pay=ST.svc.salary.monthly(s);
      ok(ST.svc.offers.apply(s,0),'落地降级岗位');
      eq(s.lv,before-1,'独立降一级');ok(ST.svc.salary.monthly(s)<=pay,'降低薪资');
      eq(P.frozen(s),true,'降级期冻结晋升');
      eq(ST.svc.promote.norms(s).detail.punish,'demote','晋升识别降级处分');
    }
    if(key==='dismiss')eq(s.over.ending.key,'dismissed','事故责任撤职未自动涉刑');
    eq(P.pendingEvidence(s).length,0,'审结关闭事实');
    if(att==='full')examples.push({id,key,option:r.text,consequence:r.consequence,note:out.note});
  }
  for(const choice of ['accomplish','tradeoff','procedural']){
    const s=state(81702,role,tpl(id).ownerLine);play(s,id,choice);
    eq(P.pendingEvidence(s).length,id==='crisis.D4.a'&&choice==='tradeoff'?1:0,'合理处置不认事故责任');
    eq(review(s,'full').outcome,'none','依法处理或可说明程序瑕疵免处分');
  }
}
for(const [id,role] of [['trap.D5.c','D'],['trap.M5.a','M']]){
  const outcomes=[];
  for(const att of ['full','refuse'])for(const refund of [false,true]){
    const s=state(81703,role);const r=play(s,id,'improper');
    /* 「收咨询费/收资料费」是选项对行为本身的描述（d359b25 改写口径），
     * 不属处分定性词；禁词只保留处分与定性标签（2026-12-11）。 */
    ok(!/利益输送|受贿|双开|记过|降级/.test(r.text),'自然情境文案');
    const out=review(s,att,refund);eq(out.outcome,'expel','利益交换固定开除');
    eq(s.over.ending.key,'jailed','移送司法');
    outcomes.push(out.judgment.months);
  }
  ok(Math.max(...outcomes)>Math.min(...outcomes),'态度与退赃只影响刑期');
}
const batch=state(81704,'C','housing');play(batch,'crisis.C4.a','improper');
P.recordEvidence(batch,{nature:'integrity',points:12,amount:200000,proven:true},'bribe','受贿');
ST.svc.asset.grantBribe(batch,200000);
eq(review(batch,'full').outcome,'expel','轻微舆情不遮蔽同时核实的涉腐');
const clerk=state(81705);clerk.lv=0;
P.add(clerk,'demote');eq(clerk.punish[0].periodYears,5,'无级可降折算五年');eq(clerk.lv,0,'不出现负职级');
const major=state(81706);const majorLv=major.lv;
P.add(major,'major');eq(major.lv,majorLv,'原记大过也不自动降级');eq(major.pendingOffer,null,'记大过不混入降级');
for(const [id,key]of [['gov.M6.public_service','warn'],['gov.M6.relief_accounts','demerit']]){
 for(const choice of ['accomplish','tradeoff','procedural','improper']){
  const s=state(81710,'M',tpl(id).ownerLine,'province');s.lv=s.post.lv=8;
  ok(ST.svc.inst.pickable(s,ST.content.templates).some(t=>t.id===id),'高层监督事件真实入池');
  const r=play(s,id,choice),out=review(s,'full');
  eq(out.outcome,choice==='improper'?key:'none','高层监督按实际责任定档');
  if(choice==='improper')examples.push({id,key,option:r.text,consequence:r.consequence,note:out.note});
 }
}
const mixed=state(81709);
const md=ST.svc.inst.optDelta(mixed,'poor',1,{corrupt:true,
 consequence:{kind:'publicity',loss:0,deaths:0,injuries:0,description:'利益安排引起舆情'}},
 ST.content.templates.find(t=>t.id==='crisis.C4.a'),null,{decide:'improper'});
eq(md.discipline.nature,'integrity','同时涉腐的后果不覆盖违法性质');
ST.svc.apply.delta(mixed,md,{uid:'mixed-benefit'});
eq(review(mixed,'full').outcome,'expel','同一选项的舆情不遮蔽涉腐司法');
const expired=state(81707);P.add(expired,'major',{fromReview:true,nature:'duty'});
expired.date.y=5;P.recordEvidence(expired,{nature:'duty',points:25,proven:true},'later','新违规');
eq(review(expired,'partial').outcome,'major','三年前处分不无限加重');
const persisted=state(81708,'C','mem');play(persisted,'crisis.C4.b','improper');persisted.pendingReview=P.makeReview(persisted);
eq(ST.rt.save.importText(ST.rt.save.exportText(persisted),0),true,'后果存档导入');
const restored=ST.rt.save.slotRead(0);eq(review(restored,'full').outcome,'demerit','读档后果仍生效');
for(const change of [
 s=>s.disciplineEvidence[0].consequence.loss=-1,
 s=>s.disciplineEvidence[0].consequence.deaths=1.5,
 s=>s.disciplineEvidence[0].consequence.kind='fiction',
 s=>s.disciplineEvidence[0].consequence.description={}
]){
 const s=JSON.parse(JSON.stringify(persisted));change(s);
 assert.throws(()=>ST.rt.save.importText(ST.rt.save.exportText(s)),/存档/);checks++;
}
const cohorts={};
for(const [id,role,key]of cases.slice(0,5).concat([cases[9]])){
 const rows=[];
 for(let i=0;i<32;i++){
  const s=state(88101+i*17,role,tpl(id).ownerLine);play(s,id,'improper');let month=0;
  while(!s.pendingReview&&month<6){E.nextMonth(s);month++;}
  ok(s.pendingReview,'实际随机月审查');
  const out=review(s,'full');eq(out.outcome,key,'随机短生涯仍按后果定档');
  rows.push({seed:s.seed,months:month,outcome:out.outcome});
 }
 cohorts[id]={n:rows.length,meanMonths:rows.reduce((n,r)=>n+r.months,0)/rows.length,
   maxMonths:Math.max(...rows.map(r=>r.months)),rows};
}
const out=process.argv.find(a=>a.startsWith('--out='))?.slice(6)||path.join(os.tmpdir(),'discipline-consequence-results.json');
fs.writeFileSync(out,JSON.stringify({checks,examples,cohorts},null,2));
console.log(JSON.stringify({checks,events:cases.length+4,randomCareers:192,cohorts:Object.fromEntries(
 Object.entries(cohorts).map(([k,v])=>[k,{n:v.n,meanMonths:v.meanMonths,maxMonths:v.maxMonths}]))}));
