'use strict';
const assert=require('node:assert/strict');
const loaded=require('./_loadbrowser')({skipBoot:true}),ST=loaded.ST;
assert.deepEqual(loaded.bad,[]);
const {inst:I,gen:G,decision:D}=ST.svc,F=ST.content.scenarioFill;
const all=ST.content.templates,seats=require('./_scenario-seats')(ST);
const copy=x=>JSON.parse(JSON.stringify(x)),choices=['accomplish','tradeoff','procedural','improper'];
let checks=0,combinations=0,views=0;
function ok(x,msg){assert.ok(x,msg);checks++;}
function eq(a,b,msg){assert.deepEqual(a,b,msg);checks++;}
function candidate(line,band,role) {
  return [...seats.values()].find(s=>I.lineOf(s)===line&&(!band||s.post.band===band)&&
    (!role||I.roleOf(s)===role)&&I.authorized(s,all.find(t=>t.id===line+'.F4.0.0'),'daily'));
}
const complete={evidence:'complete',scope:'independent',resource:'available',method:'originals'};
const facts=[];
for(const evidence of F.axes.evidence)for(const scope of F.axes.scope)
  for(const resource of F.axes.resource)for(const method of F.axes.method)
    facts.push({evidence,scope,resource,method});
eq(facts.length,256);
for(const line of Object.keys(ST.content.sectorScenarios)) {
  const s=copy(candidate(line));ok(s,'真实岗位 '+line);
  const t=all.find(t=>t.id===line+'.F4.0.0'),before=JSON.stringify(t),rng=copy(s.rng);
  const texts=new Set();
  for(const condition of facts) {
    const ev=I.build(t,s,'matrix',{caseFacts:condition});combinations++;
    /* 多句题材（第五轴 defect）在条件缺失时按 rng 流选定变体，
     * 四轴部分仍须与传入条件一致（2026-12-11）。 */
    if(F.multiDefect(F.profileOf(t)))
      ok(F.axes.defect.includes(ev.values.caseFacts.defect),'多句题材第五轴取值合法');
    const {defect:_,...fourAxis}=ev.values.caseFacts;
    eq(fourAxis,condition);
    /* 领导端·交办选项由 leader.js 按岗位追加（玩家是领导就有），不属于模板
     * 自身选项集——这里只断言模板四档的决定键。 */
    eq(ev.opts.filter(o=>o.act!=='delegate').map(o=>o.decide).sort(),choices.slice().sort());
    /* 2026-12-14 片段级改写：依据句可取 LLM 登记变体，断言放行
     * 「原句或其变体任一命中」——守住正文保留具体业务凭据的口径。 */
    const evidHit=[ST.content.sectorScenarios[line][0].evidence]
      .concat((ST.content.corpus.llmFrags&&ST.content.corpus.llmFrags.evidence[ST.content.sectorScenarios[line][0].evidence])||[]);
    ok(evidHit.some(w=>ev.body.includes(w)),'保留具体业务凭据');
    texts.add(ev.body);
    const full=ev.opts.find(o=>o.decide==='accomplish'),partial=ev.opts.find(o=>o.decide==='tradeoff');
    if(condition.scope==='sharedPrerequisite'){
      /* A工程层级切面：折中选项文案按模板×档位取 bandLayer，「共用前置
       * 不拆分」的语义规则改由生成期闸门锁定；断言校验选项文案确实来自
       * 层级切面，缺失时回落原句口径。 */
      const bl=ST.content.bandLayer,band=I.bandOf(s),meta=t.factFill||{};
      const per=bl&&bl.opts&&(bl.opts[t.id+'|'+band]||
        (bl.famOpts&&bl.famOpts[(meta.functionKey?'fn|'+meta.functionKey:meta.line+'|'+meta.index)+'|'+band]));
      /* 政府分管首长视角经 headOption 包装协调前缀（见下方「政府分管保持
       * 协调边界」），切面文案本身不变——对表时按同一条件补前缀。 */
      const head=ST.svc.office.describe(s).govHead&&['D','E'].includes(I.roleOf(s))?'请负责部门：':'';
      ok(per?partial.text===head+per[1]:/前提没弄清，先不分开做/.test(partial.text),'共用前置不能拆分绕过');
    }
    if(full.factResult.status==='pending') {
      eq(full.d.pol,0,'尚未核实的实绩不入账');eq(full.d.panelPending,true);
      ok(!/整体已完成/.test(F.outcome(full.factResult)));
    }
    if(['court','proc','superv','polaff'].includes(line))
      ok(ev.body.includes('不能预定个案实体结论'),'法检监边界保持');
  }
  eq(texts.size,256,'四轴必须改变实际题面 '+line);
  eq(JSON.stringify(t),before,'不污染原模板 '+line);eq(s.rng,rng,'不推进存档随机流');
  const first=I.build(t,s,'parity');
  eq(first.values,I.slotVals(t,s,'parity'),'补池指纹与实例填充一致');
  eq(I.build(t,s,'parity'),first,'同uid稳定重建');
  for(const key of Object.keys(complete)) {
    const changed={...complete,[key]:F.axes[key][1]};
    const a=I.build(t,s,'axis',{caseFacts:complete}),b=I.build(t,s,'axis',{caseFacts:changed});
    /* A工程层级切面：选项文案按模板×档位取 bandLayer，四轴条件改由
     * 正文题面与结算结果承载差异（上方 texts.size===256 已锁）；
     * 这里改锁「选项文案确实来自层级切面」，缺失回落原组装口径。
     * B工程实据轴（2026-12-15）：optsEv0 按 evidence 改写首选项——
     * evidence 轴变化时首选项随实情换（a≠b），其余轴变化时首选项
     * 仍取同一实情句（a===b）。对表按各自实情取 optsEv0，缺失回落波1句。 */
    const bl=ST.content.bandLayer,band=I.bandOf(s),meta=t.factFill||{};
    const per=bl&&bl.opts&&(bl.opts[t.id+'|'+band]||
      (bl.famOpts&&bl.famOpts[(meta.functionKey?'fn|'+meta.functionKey:meta.line+'|'+meta.index)+'|'+band]));
    const ev0Of=f=>{const e0=bl&&bl.optsEv0&&bl.optsEv0[t.id+'|'+band+'|'+f.evidence];return e0||per[0];};
    const head=ST.svc.office.describe(s).govHead&&['D','E'].includes(I.roleOf(s))?'请负责部门：':'';
    if(per)ok(a.opts.find(o=>o.decide==='accomplish').text===head+ev0Of(complete)&&b.opts.find(o=>o.decide==='accomplish').text===head+ev0Of(changed),
      '选项文案取自层级切面 '+line+'/'+key);
    else ok(a.opts.find(o=>o.decide==='accomplish').text!==b.opts.find(o=>o.decide==='accomplish').text,
      '条件改变实质动作 '+line+'/'+key);
  }
}
// 每个题材、每个合法层级与角色仍保留权限包装和完整四种决定。
for(const s of seats.values()) for(const t of all.filter(t=>t.factFill)) {
  if(!I.authorized(s,t,'daily'))continue;
  const effective=I.effectiveTpl(t,s),ev=I.build(t,s,'view-'+t.id);
  views++;eq(ev.role,I.roleOf(s));eq(ev.source,effective.source);
  /* 领导端·交办选项由 leader.js 按岗位追加，模板自身仍是四档 */
  eq(ev.opts.filter(o=>o.act!=='delegate').length,4);eq(ev.phase,effective.phase);
  for(const o of ev.opts) {
    /* 领导端·交办选项的档位来自僚属执行预案，不与模板四档对表 */
    if(o.act==='delegate')continue;
    const old=effective.opts.find(x=>x.decide===o.decide);
    eq(o.tier,old.tier);
    if(o.decide!=='improper')ok(!/^(拟办|复核|审核|协调|审定|议事)：/.test(o.text),'选项直接写动作，岗位仍由实例元数据保留');
  }
  ok(ev.body.includes(ST.content.sceneBoundary(t.factFill.line,s.post.band,t.factFill.internal)));
  if(ST.svc.office.describe(s).govHead && ['D','E'].includes(ev.role))
    ok(ev.opts.find(o=>o.decide==='accomplish').text.startsWith('请负责部门：'),'政府分管保持协调边界');
}
const make=require('./_office-fixture')(ST);
function state(role='D') {
  const s=make('water',role,81900,'city');
  s.date={y:2,m:1};s.stats.months=12;s.pool=[];s.monthEvents=null;s.followQueue=[];s.followBacklog=[];
  s.decisionCases=[];s.attrs={...s.attrs,sub:85,rep:85,net:80,health:90};return s;
}
function next(s) {
  s.stats.months++;s.date.m++;if(s.date.m>12){s.date.m=1;s.date.y++;}
  D.tick(s,[]);
}
function resolve(s,t,uid,fw,decide='accomplish') {
  s.monthEvents={y:s.date.y,m:s.date.m,officeVersion:4,
    items:[{uid,tplId:t.id,...(fw?{follow:true,required:true,fw}: {})}],done:[]};
  const ev=G.byUid(s,uid);ok(ev);
  const rec=G.resolve(s,uid,ev.opts.findIndex(o=>o.decide===decide));ok(rec);
  return {ev,rec};
}
const t=all.find(t=>t.id==='water.F4.0.0'),s=state();
let uid='facts-0';
for(let n=0;n<100;n++) {
  uid='facts-'+n;
  if(I.build(t,s,uid).opts.find(o=>o.decide==='accomplish').factResult.pending.length>=3)break;
}
const root=resolve(s,t,uid);
eq(root.rec.factResult.status,'pending');
ok(root.rec.outcome.includes('事情还没全部解决'));
const fw=s.followQueue.shift();ok(fw,'没有旧profile的待核也有接续入口');
eq(fw.root.values.caseFacts,root.ev.values.caseFacts);
eq(fw.root.scene.actions,choices.map(key=>root.ev.opts.find(o=>o.decide===key).text),
  '后续按决定取动作，洗牌不串档');
next(s);
const ft=all.find(t=>t.id===G.followTplOf(fw));
const firstFollow=resolve(s,ft,'facts-follow-1',fw);
eq(firstFollow.ev.values.caseFacts,root.ev.values.caseFacts);
/* 2026-12-13 用户纠偏：后续卡不再重贴原事件正文——前情由上情/当时选择交代，
 * 新消息由 review 补充，正文只留承接句。 */
ok(!firstFollow.ev.body.includes(root.ev.body),'后续不重贴原事件正文');
ok(firstFollow.ev.body.includes('这次有了新消息'));
ok(firstFollow.ev.body.length<200,'后续正文遵守篇幅约束');
eq(firstFollow.rec.factResult.pending,F.review(fw,s).remaining);
/* 同月撞题去重（2026-12-13 用户纠偏）：同题材同状态不同实例，
 * 标题后缀与开场句按 uid 取变体，不再同月多卡一个模样。 */
{
  const titles=new Set();
  for(let n=0;n<10;n++)titles.add(I.build(t,s,'title-div-'+n).title);
  ok(titles.size>1,'同模板不同实例标题有变体');
  ok(ST.content.corpus.openings.every(pool=>new Set(pool).size===pool.length),'开场句每状态备有变体');
  ok(ST.content.corpus.factTitles.every(pool=>new Set(pool).size===pool.length),'标题后缀每状态备有变体');
}
ok(ST.rt.save.slotWrite(s,0),'实际存档成功');
const restored=ST.rt.save.slotRead(0);ok(restored);
eq(restored.followQueue,copy(s.followQueue),'后续条件与当前结果完整保存');
eq(restored.cvLog,copy(s.cvLog),'事实和待核结果完整保存');
eq(copy(G.instances(restored)),copy(G.instances(s)),'存档后同月实例稳定（按JSON可持久化值）');
if(s.followQueue.length) {
  const second=s.followQueue.shift();next(s);
  const last=resolve(s,all.find(t=>t.id===G.followTplOf(second)),'facts-follow-2',second,'procedural');
  eq(last.rec.factResult.status,'pending','程序选择不能完成缺证业务');
  ok(last.rec.outcome.includes('事情还没全部解决'));
  eq(s.followQueue.length,0,'两环后余项留档，不伪造闭环');
}
const staff=state('C'),staffRoot=resolve(staff,t,uid);
ok(staffRoot.rec.authority==='proposed','经办仍需真实主管审核');
eq(staffRoot.rec.d.pol,0);
for(let n=0;n<4;n++)next(staff);
const c=D.find(staff,staffRoot.rec.caseId);
ok(c.status!=='fulfilled','缺证不会被主管时钟自动写成全部兑现');
ok(staff.cvLog.find(r=>r.uid===uid).outcome.includes('事情还没全部解决'));
const staffFollow=staff.followQueue.shift();ok(staffFollow,'经办待核可继续提交材料');
const staffReply=resolve(staff,all.find(t=>t.id===G.followTplOf(staffFollow)),'staff-follow',staffFollow);
eq(staffReply.rec.authority,'proposed','经办的补充意见仍须主管审定');
ok(staffReply.rec.outcome.includes('实际成果尚未兑现'));
eq(staffReply.rec.d.pol,0,'未审定的后续不能提前入账');
/* 选项不再重复同一句权限尾巴（2026-12-13 用户纠偏）。 */
ok(staffReply.ev.opts.filter(o=>o.decide!=='improper')
  .every(o=>!o.text.includes('单位决定按权限审定')),'选项权限尾巴已去重');
const moved=copy(s);moved.post=make('fin','D',81900,'city').post;
G.onTransfer(moved);eq(moved.followQueue.length,0,'待核原业务随岗位移交');
eq(ST.svc.template.checkAll(all).errors,[]);
/* 既有模板基数不含 projState 项目分支事件（第五步第二层，按条线克隆注册）。
 * 2026-12-12 题材扩容：39 线 × 9 新族 × 6 状态 = 2106 张 F4 追加，基数 1909 → 4015。
 * 2026-12-15 C 工程：10 张部门间接口衍生件（drv3.*）追加，基数 4015 → 4025。
 * 2026-12-15 任务B：16 张四类型项目卡 + 8 条联动链追加，基数 4025 → 4057。 */
eq(all.filter(t=>!t.factFill?.functionKey && !t.projState).length,4057,'既有模板规模保持，职能缺口独立登记');
const allocated=state(),initial=F.select(t,allocated,'reserve');
F.mark(t,allocated,initial);
const fresh=F.allocate(t,allocated,'reserve');
ok(F.key(fresh)!==F.key(initial),'五年内同题材新事务避开已见条件');
allocated.pool=[{uid:'reserve',tplId:t.id,caseFacts:fresh}];
eq(I.build(t,allocated,'reserve').values.caseFacts,fresh,'选定条件随uid稳定');
eq(I.slotVals(t,allocated,'reserve').caseFacts,fresh,'已预约条件与指纹一致');
const afterRecord=I.build(t,allocated,'reserve');F.mark(t,allocated,fresh);
eq(I.build(t,allocated,'reserve'),afterRecord,'露面登记不能改变当前题面');
const other=all.find(x=>x.id==='water.F4.0.5');
ok(F.key(F.allocate(other,allocated,'reserve'))!==F.key(fresh),'换来源不能重复同情境');
const PL=ST.svc.pool;PL.markSceneShown(allocated,t);PL.markSceneShown(allocated,t);PL.markSceneShown(allocated,t);
allocated.stats.months+=3;allocated.date.m+=3;
eq(PL.sceneInCool(allocated,t),false,'新条件不被模板标题三次上限封死');
allocated.evPlayed={[t.id]:12};ok(PL.pushable(allocated,[t]).length===1,'模板复用次数不封死新条件');
const escalated=state(),source=I.build(t,escalated,'original',{caseFacts:{
  ...complete,evidence:'originalMissing',resource:'reviewLate'}});
const deriveTpl=G.pickDerive(escalated,'derive-facts',t);ok(deriveTpl,'真实岗位的恶化模板可选');
escalated.monthEvents={y:escalated.date.y,m:escalated.date.m,officeVersion:4,done:[],items:[{
  uid:'derive-facts',tplId:deriveTpl.id,derived:true,required:true,originTplId:t.id,originUid:'original',
  originFacts:source.values.caseFacts,originScene:{body:source.body,opts:source.opts,band:'city',
    sceneScale:'local',targetBands:['county']}}]};
const derived=G.instances(escalated)[0];ok(derived,'恶化卡仍可适配');
/* 恶化卡正文治理（2026-12-13）：不再重贴原事件全文，改为一句承接 +
 * 升级态势；原条件事实通过 caseFacts/factResult 继承（下面两条断言）。 */
ok(!derived.body.includes(source.body),'恶化卡不再重贴原事件正文全文');
ok(/这件事压了太久|拖了\d+个月没办|久拖未办/.test(derived.body),'恶化卡保留一句前情承接');
eq(derived.values.caseFacts,source.values.caseFacts);
eq(derived.opts.find(o=>o.decide==='accomplish').factResult.status,'pending','恶化不凭空补证');
console.log(`${checks}/${checks} PASS：39线×256条件=${combinations}；${views}个合法分层角色；动作、待核、主管审核、后续洗牌、存档和移交`);
