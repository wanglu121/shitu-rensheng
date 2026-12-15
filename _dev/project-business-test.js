'use strict';
const assert=require('node:assert/strict');
const loaded=require('./_loadbrowser')({skipBoot:true}),ST=loaded.ST;
assert.deepEqual(loaded.bad,[]);
const make=require('./_office-fixture')(ST),{gen:G,inst:I,project:P,decision:D}=ST.svc;
const all=ST.content.templates,copy=x=>JSON.parse(JSON.stringify(x));
let checks=0;
function ok(x,msg){assert.ok(x,msg);checks++;}
function eq(x,y,msg){assert.deepEqual(x,y,msg);checks++;}
function fresh(line,role,band) {
  const s=make(line,role,87101,band);
  s.date={y:2,m:1};s.stats.months=12;s.projects=[];s.followQueue=[];s.followBacklog=[];
  s.businessFlows=[];s.decisionCases=[];s.attrs={...s.attrs,rep:85,sub:85,net:80,health:90};
  return s;
}
let serial=0;
function resolve(s,id,decide,fw) {
  const uid='pb-'+(++serial);
  s.monthEvents={y:s.date.y,m:s.date.m,officeVersion:4,
    items:[{uid,tplId:id,...(fw?{follow:true,required:true,fw}: {})}],done:[]};
  const ev=G.byUid(s,uid);ok(ev,'实例可重建 '+id);
  const index=ev.opts.findIndex(o=>o.decide===decide);ok(index>=0,decide);
  const rec=G.resolve(s,uid,index);ok(rec,'真实结算 '+id);
  return {ev,rec};
}
function advance(s,n=1) {
  for(let i=0;i<n;i++){
    s.stats.months++;s.date.m++;if(s.date.m>12){s.date.y++;s.date.m=1;}
    s.followLastMonth=null;D.tick(s,[]);
  }
}
const entries=all.filter(t=>t.projectType);
eq(entries.length,88); /* +16：任务B四类型项目卡 + 8：法检司法专项卡（execution/public-interest × 4 层级） */
eq(Object.keys(ST.content.projectCatalog).length,22); /* +4：任务B四类型 +2：法检司法专项（execution/public-interest） */
for(const band of ['county','city','province','central']) {
  for(const t of entries.filter(t=>t.bandGate[0]===band)) {
    for(const role of ['M','D','C']) {
      const s=fresh(t.ownerLine,role,band);
      ok(I.authorized(s,t,'daily'),t.id+'/'+role+' 真实职责入口');
      const {ev,rec}=resolve(s,t.id,'accomplish');
      eq(s.projects.length,role==='M'?1:0,'只由主官批准创建');
      if(role==='C') ok(I.variantOf(t,s).opts.every(o=>!o.startProject),'经办版本不携带批准字段');
      if(role!=='M')continue;
      const p=s.projects[0];eq(p.typeKey,t.projectType);eq(p.band,band);
      eq(p.stageIdx,1);eq(p.settled.length,1);ok(p.approvalPolCredited);
      eq(P.creditApproval(s,p,rec),0,'首阶段不重复计分');
      const node=P.makeInstance(s,p);
      ok(!node.body.includes('收益测算按最好的情形'),'专型阶段替换通用族');
      eq(new Set(node.opts.map(o=>o.decide)).size,4);
      ok(node.body.includes(ST.content.projectCatalog[t.projectType].stages.build.evidence));
      const dc=ST.cfg.score.pv.mods.difficultyComp[s.pay.region] || 1;
      eq(P.polOf(s,p,'great'),Math.round(ST.cfg.chain.stagePol.great*ST.cfg.chain.polFactor[
        s.lv<=1?0:s.lv<=3?1:s.lv<=5?2:s.lv<=7?3:s.lv<=9?4:5]*dc*10)/10,
        '保留原阶段分数与地区难度补偿');
      if(band==='province'||band==='central') {
        ok(node.body.includes(band==='central'?'省级':'市级'),'按相邻层对接');
        assert.doesNotMatch(node.body,/12315|村口|田埂/);
      }
    }
  }
}
// 分段验收保持原环；白核不冒充进度（矩阵 idle 不推进）；折中推进补齐余项后照常进下一阶段。
const ps=fresh('water','M','city');
resolve(ps,'project.flood.city','tradeoff');
const p=ps.projects[0];eq(p.planState,'partial');
p.truth={calc:1,fund:1,build:1};   /* 实情全好：结果由动作决定，不受实情干扰 */
let ev=P.makeInstance(ps,p);ok(ev.body.includes('未覆盖部分'));
let opt=ev.opts.find(o=>o.decide==='accomplish');
const held=P.settle(ps,ev.uid,opt.tier,opt);
eq(held.advanced,false);eq(p.stageIdx,1,'白核不冒充进度（矩阵 idle 不推进）');eq(p.blocked,'conditions');
ev=P.makeInstance(ps,p);ok(ev.body.includes('本阶段前次尚未完成'),'白核后进重核卡');
opt=ev.opts.find(o=>o.decide==='tradeoff');
P.settle(ps,ev.uid,opt.tier,opt);eq(p.stageIdx,2,'折中推进（实情好）补齐余项进下一阶段');
eq(p.planState,'verified');eq(p.residualStages.length,0,'余项清单随推进清空');
const clone=copy(ps);clone.post.kind='deputy';clone.post.title='副局长';
ev=P.makeInstance(clone,clone.projects[0]);
ok(ev.opts.every(o=>o.stageAdvance===false),'副职核验不代替主官完成项目阶段');
eq(P.makeInstance(copy(ps),copy(p)),P.makeInstance(ps,p),'节点按存档确定性重建');

// 每条业务、内务线均有独立三节点案例；法律机关不取得行政工程项目入口。
eq(new Set(Object.values(ST.content.businessCases).map(c=>c.line)).size,39);
eq(Object.keys(ST.content.businessCases).length,43);
for(const spec of Object.values(ST.content.businessCases)) {
  eq(spec.stages.length,3);
  eq(new Set(spec.stages.map(row=>row.issue)).size,3,'每一环有新矛盾');
  for(const band of ['county','city','province','central']) {
    const scene=ST.content.businessScene(spec.key,band,1,'partial');
    ok(scene.body.includes(spec.stages[1].evidence));
    eq(scene.targetBands,[/^duty-/.test(spec.line)?band:{county:'town',city:'county',province:'city',central:'province'}[band]]);
  }
}
for(const line of ['court','proc','superv','org','party-lead']) {
  const s=fresh(line,'M','city');
  /* 任务B（2026-12-15 用户拍板）：四类型新卡按牵头条线归口（polaff/superv/org/gov），
   * 经济工程族（harvest 原卡）法检监仍全面禁入；新卡走各自条线入口，法检监不牵头。
   * 2026-12-15 用户裁定：法检有自己的条线专项——法院执行攻坚、检察院公益诉讼
   * 由各自牵头；法检监不牵头的只是政府行政工程、经济类项目。 */
  const econ = entries.filter(t=>!/^project\.(special-campaign|inspection-join|party-building|livelihood|execution|public-interest)\./.test(t.id));
  ok(econ.every(t=>!I.authorized(s,t,'daily')),line+' 无行政工程批准权');
}
/* 法检条线专项：法院可发起执行攻坚、检察院可发起公益诉讼，对方条线不可越线牵头 */
{
  const sc = entries.find(t=>t.id==='project.execution.city');
  const pi = entries.find(t=>t.id==='project.public-interest.city');
  ok(I.authorized(fresh('court','M','city'),sc,'daily'),'法院可牵头执行攻坚专项');
  ok(!I.authorized(fresh('proc','M','city'),sc,'daily'),'检察院不可牵头法院执行攻坚');
  ok(I.authorized(fresh('proc','M','city'),pi,'daily'),'检察院可牵头公益诉讼专项');
  ok(!I.authorized(fresh('court','M','city'),pi,'daily'),'法院不可牵头检察院公益诉讼');
}
const town=fresh('gov','M','town');
ok(entries.every(t=>!I.authorized(town,t,'daily')),'镇无县市省中央项目入口');
ok(I.authorized(town,all.find(t=>t.id==='case.heat'),'daily'),'镇可承担本镇保供衔接');

for(const choice of ['accomplish','tradeoff','procedural','improper']) {
  const s=fresh('water','D','province');
  const {ev}=resolve(s,'case.ecoflow',choice);
  const flow=s.businessFlows[0],fw=s.followQueue.shift();
  eq(flow.history[0].decide,choice);eq(fw.businessFlow.step,choice==='accomplish'||choice==='tradeoff'?1:0);
  eq(fw.businessFlow.state,{accomplish:'verified',tradeoff:'partial',procedural:'pending',improper:'repair'}[choice]);
  advance(s,2);
  const next=G.followTemplate(all.find(t=>t.id===G.followTplOf(fw)),fw,s);
  ok(I.authorized(s,next,fw.personal?'personal':'follow'));
  ok(next.body.includes(fw.businessFlow.step===1?ST.content.businessCases.ecoflow.stages[1].evidence:
    ST.content.businessCases.ecoflow.stages[0].evidence));
  assert.notEqual(next.title,choice==='procedural'||choice==='improper'?ev.title+'新名字':ev.title);
  eq(next.coreKey,'case.ecoflow.'+fw.businessFlow.step);
  const second=resolve(s,'flw.K1.a','accomplish',fw);
  ok(!second.ev.body.includes('已办结'),'业务接续不把原程序和取舍宣称办结');
  ok(flow.history.length===2);
  eq(flow.residual,[],'完整选项明示核清并补齐余项');
}
// 3 节点可完整结束；持续程序处理超过老两环仍保留原节点与待核事实。
const chain=fresh('water','D','central');resolve(chain,'case.ecoflow','accomplish');
for(let n=0;n<2;n++) {
  const fw=chain.followQueue.shift();advance(chain,2);resolve(chain,'flw.K1.a','accomplish',fw);
}
eq(chain.businessFlows[0].closed,true);eq(chain.businessFlows[0].history.length,3);eq(chain.followQueue.length,0);
const retry=fresh('water','D','city');resolve(retry,'case.ecoflow','procedural');
for(let n=0;n<4;n++) {
  const fw=retry.followQueue.shift();advance(retry);resolve(retry,'flw.K1.a','procedural',fw);
}
eq(retry.businessFlows[0].step,0);eq(retry.businessFlows[0].history.length,5);
ok(retry.followQueue[0].ring>2,'不受旧两环截断');

// C 的真实主管审核/落实回调才解锁下一环，拟办当天不提前推进。
const staff=fresh('water','C','city');resolve(staff,'case.ecoflow','accomplish');
eq(staff.businessFlows[0].step,0);eq(staff.followQueue.length,0);
ok(staff.decisionCases[0].businessEpisode);
for(let n=0;n<6 && !staff.followQueue.length;n++)advance(staff);
ok(staff.followQueue.length,'主管真实审核完成后接续');
const cf=staff.followQueue[0];eq(cf.businessFlow.step,staff.decisionCases[0].status==='fulfilled'?1:0);
ok(staff.businessFlows[0].history.some(h=>h.authority),'真实审核记录保留');

// 存档恢复、跨部门交接和个人不当责任均不串入新岗位的业务权力。
ok(ST.rt.save.slotWrite(retry,0));const restored=ST.rt.save.slotRead(0);ok(restored);
eq(restored.businessFlows,retry.businessFlows);eq(restored.followQueue,retry.followQueue);
eq(G.followTemplate(all.find(t=>t.id==='flw.K1.a'),restored.followQueue[0],restored),
  G.followTemplate(all.find(t=>t.id==='flw.K1.a'),retry.followQueue[0],retry));
const moved=fresh('water','D','city');resolve(moved,'case.ecoflow','tradeoff');
moved.post=fresh('fin','D','city').post;G.onTransfer(moved);
eq(moved.followQueue.length,0);ok(moved.businessFlows[0].handedOver);ok(moved.followHandover.length);
const personal=fresh('water','D','city');resolve(personal,'case.ecoflow','improper');
personal.post=fresh('fin','D','city').post;G.onTransfer(personal);
ok(personal.followQueue[0].personal);
advance(personal);const fw=personal.followQueue.shift();
const explanation=resolve(personal,'flw.K1.a','accomplish',fw);
ok(explanation.ev.body.includes('仅提交本人知情记录'));eq(personal.businessFlows[0].step,0);
ok(personal.businessFlows[0].personalExplained);eq(personal.followQueue.length,0);
eq(ST.svc.template.checkAll(all).errors,[]);
console.log(checks+'/'+checks+' PASS：88 个分层项目入口、39 条业务线与 43 条专属案例链；审批、余项、重试、存档及移交');
