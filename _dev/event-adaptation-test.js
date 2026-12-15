'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const loaded=require('./_loadbrowser')({skipBoot:true}),ST=loaded.ST;
assert.deepEqual(loaded.bad,[]);
const {inst:I,gen:G,postpath:PP,promote:P}=ST.svc, C=ST.cfg.posts, E=ST.rt.engine;
const all=ST.content.templates, copy=x=>JSON.parse(JSON.stringify(x));
const base=E.newRun(78190);ST.svc.entry.accept(base);
const bands=['town','county','city','province','central'];
const seats=new Map();
for(const band of bands) for(let lv=0;lv<=13;lv++) for(const entry of C.sysPosts(band,lv)) {
  const s={...base,lv};
  s.post=PP.sysCandidate(s,ST.svc.rng.at(81,'authored-seat'),{band,lv,entry});
  if(!s.post)continue;
  const key=[band,I.lineOf(s),I.roleOf(s)].join('/');
  if(!seats.has(key))seats.set(key,s);
}
for(const band of bands.slice(1)) for(const dept of ST.cfg.institutions.pool(band,true))
  for(const kind of ['staff','deputy','exec','chief']) {
    if(ST.cfg.institutions.chiefOnly(dept)&&kind!=='chief')continue;
    const grade=C.gradeOf({band,kind,sys:'gov',deptName:dept,org:{top:dept}});
    const lv=kind==='staff'?1:grade?grade.careerLv:C.GRADE_SPEC.BAND_LEAD[band]-(kind==='chief'?2:3);
    const s={...base,lv};
    s.post=PP.candidate(s,ST.svc.rng.at(81,'dept-seat'),{band,lv,sys:'gov',kind,dept,
      title:kind==='staff'?'科员':kind==='chief'?'主任':kind==='exec'?'常务副主任':'副主任'});
    s.post.org={top:dept,mid:'',sec:'',sub:''};s.post.deptName=dept;
    const key=[band,I.lineOf(s),I.roleOf(s)].join('/');
    if(!seats.has(key))seats.set(key,s);
  }
let views=0, builds=0, flow=0;
for(const t of all) {
  assert.ok(ST.content.lines[t.ownerLine],t.id+' 主责必须真实存在');
  assert.equal(t.version,4,t.id);
  if(['trap','crisis','follow','derive','link'].includes(t.line)) {
    flow++;assert.equal(t.flowRewrite,true,t.id+' 整体流程必须有新事实');
  }
  if(!t.authoredScenarios) {
    assert.deepEqual(t.bandGate,['county'],t.id+' 县级手写个案不得扩大投放');
    continue;
  }
  for(const [key,v] of Object.entries(t.variants)) for(const [band,view] of Object.entries(v.bandViews)) {
    views++;
    assert.equal(view.band,band);
    assert.deepEqual([...new Set(view.opts.map(o=>o.decide))].sort(),
      ['accomplish','improper','procedural','tradeoff'],t.id+'/'+key+'/'+band);
    assert.equal(view.opts.length,4);
    if(band==='province'||band==='central') {
      assert.doesNotMatch(view.title+' '+view.body,/12315|村口|田埂|镇里|村民堵|大厅排队|拿着锄头|戒严/);
      for(const o of view.opts.filter(o=>o.decide!=='improper'))
        assert.doesNotMatch(o.text,/直接(?:命令|指挥)(?:某县|乡镇|省)|收走手机|强行清场|直接宣判/);
    }
    const adjacent={town:'county',county:'town',city:'county',province:'city',central:'province'}[band];
    assert.deepEqual(view.targetBands,[view.sceneScale==='unit'?band:adjacent]);
    const s=seats.get([band,t.ownerLine,key[0]].join('/'));
    if(!s || !I.roleAllows(s,t))continue;
    const channel=['trap','crisis'].includes(t.line)?'incident':
      ['follow','derive','link'].includes(t.line)?t.line:'daily';
    if(!I.authorized(s,t,channel))continue;
    const ins=I.build(t,s,'authoring-'+t.id+'-'+band);
    assert.ok(ins);builds++;
    assert.doesNotMatch(ins.title+'\n'+ins.body+'\n'+ins.opts.map(o=>o.text).join('\n'),/\{[a-zA-Z_]+\}/);
  }
}
assert.equal(flow,145); /* +10：C 工程部门间接口衍生件（drv3.*）；+8：任务B联动链（lk.spc/lk.insp 族） */
assert.ok(views>30000 && builds>1000);


function seat(line,band,role) {
  const s=copy(seats.get([band,line,role].join('/')));
  assert.ok(s,line+'/'+band+'/'+role);s.pool=[];s.monthEvents=null;
  s.followQueue=[];s.followBacklog=[];s.date={y:2,m:5};return s;
}
const water=all.find(t=>t.id==='water.F4.0.1');
const province=seat('water','province','D'),central=seat('water','central','D');
assert.notEqual(I.variantOf(water,province).title,I.variantOf(water,central).title);
/* 层级区隔在标题（跨市 / 跨省），正文按 .uicraft.md 第 6/7 条走轻量通用职责口径。 */
assert.match(I.variantOf(water,province).title,/跨市/);
assert.match(I.variantOf(water,central).title,/跨省/);
const centralView=I.variantOf(water,central);
assert.doesNotMatch(centralView.title+'\n'+centralView.body+'\n'+centralView.opts.map(o=>o.text).join('\n'),/向某县、镇直接下达|直接向县镇下达/);
const wrong=copy(water);
I.variantOf(wrong,central).targetBands=['county'];
assert.equal(I.authorized(central,wrong,'daily'),false,'中央不得跳过省级指向县');
const complaint=copy(water);
I.variantOf(complaint,central).title='12315投诉';
assert.equal(I.authorized(central,complaint,'daily'),false,'中央不得出现基层投诉场景');
const crisis=all.find(t=>t.id==='crisis.D6.a'),badCrisis=copy(crisis);
badCrisis.variants.D.bandViews.province.targetBands=['town'];
assert.equal(I.authorized(province,badCrisis,'incident'),false,'突发通道同样拦截省厅直接到镇');
assert.match(I.variantOf(crisis,central).title,/跨省/);
assert.match(I.variantOf(crisis,central).opts.find(o=>o.decide==='accomplish').text,/属地指挥机构/);

// 真实决定 → 接续队列 → 原业务事实、层级与四种动作全部继承。
for(const band of ['county','province','central']) {
  const s=seat('water',band,'D'),uid='follow-original';
  s.monthEvents={y:2,m:5,officeVersion:4,items:[{uid,tplId:water.id}],done:[]};
  const ins=G.byUid(s,uid),idx=ins.opts.findIndex(o=>o.decide==='tradeoff');
  assert.ok(G.resolve(s,uid,idx));
  const fw=s.followQueue[0]||s.followBacklog[0];
  assert.ok(fw&&fw.root.scene);
  const next=all.find(t=>t.id===G.followTplOf(fw)),adapted=G.followTemplate(next,fw,s);
  assert.equal(adapted.ownerLine,'water');
  assert.equal(adapted.band,band);
  assert.deepEqual(adapted.targetBands,fw.root.scene.targetBands);
  assert.ok(I.authorized(s,adapted,'follow'));
  /* 后续卡继承口径（2026-12-13 第二轮重复治理）：正文不再重贴原事件全文，
   * 改为一句话承接 + 前情/新消息由 review 补；原业务问题的实质线索落到选项里。
   * 旧断言 adapted.body.includes(ins.body) 要求逐字包含原文，与轻量化设计冲突已过期。 */
  assert.ok(adapted.body.indexOf('这件事接着办') === 0,'后续卡以承接语开头，不重贴原事件全文');
  assert.ok(!adapted.body.includes(ins.body),'后续卡正文不再重复整段原事件正文');
  assert.ok(adapted.opts[0].text.includes(fw.root.scene.actions[0]),'继承原题实质办理动作');
  assert.ok(adapted.opts[1].text.includes(fw.root.scene.actions[1]),'继承取舍范围');
}
const municipal=seat('fin','city','D');
assert.equal(I.authorized(municipal,all.find(t=>t.id==='fin.C4.c'),'daily'),false);
const town=seat('gov','town','D'),highWater=copy(water);
assert.equal(I.authorized(town,highWater,'daily'),false,'镇无省级部门职责');

// 仅改学历；同一年龄、岗位、政绩、年限、风险和候选条件。
for(const band of ['town','county','city','province','central']) {
  const s=seat(band==='town'?'gov':'fin',band,'D');
  s.age=50;s.stats.months=300;s.lastPromoMonth=0;s.lastMoveMonth=0;
  s.attrs={...s.attrs,health:85,rep:80,net:70,sub:80,risk:0};
  s.perf={band:'excellent',score:95};s.punish=[];s.pendingReview=null;
  s.polLedger=[{y:1,m:3,amount:1500,note:'学历概率验证'}];s.reviewRisk=0;
  const results=['bachelor','master','doctor'].map(education=>{
    const x=copy(s);x.education=education;
    return {p:P.prob(x),items:P.canApply(x).items};
  });
  assert.ok(results[1].p.p>=results[0].p.p && results[2].p.p>=results[1].p.p);
  assert.deepEqual(results[0].items,results[2].items,'学历不越过法定/游戏硬门槛');
  results.forEach((r,n)=>assert.equal(r.p.eduBoost,ST.cfg.score.eduPromo[band][['bachelor','master','doctor'][n]]));
}
const senior=seat('fin','central','M');senior.lv=senior.post.lv=11;
senior.age=55;senior.date={y:32,m:6};senior.stats.months=377;
senior.lastPromoMonth=0;senior.lastMoveMonth=0;senior.pendingOffer=null;
senior.attrs={...senior.attrs,health:85,rep:80,net:70,sub:80,risk:0};
senior.perf={band:'excellent',score:95};senior.punish=[];senior.pendingReview=null;
senior.polLedger=[{y:31,m:3,amount:600,note:'高层学历验证'}];senior.reviewRisk=0;
const bachelor=copy(senior),doctor=copy(senior);bachelor.education='bachelor';doctor.education='doctor';
assert.ok(P.prob(doctor).senior);
assert.ok(P.prob(doctor).S>P.prob(bachelor).S);
assert.equal(P.prob(doctor).p,null);
assert.ok(P.prob(doctor).standing.rank<=P.prob(bachelor).standing.rank);
assert.deepEqual(P.canApply(doctor).items,P.canApply(bachelor).items);
let contests=0;
for(let seed=780000;seed<780060;seed++) {
  const a=copy(bachelor),b=copy(doctor);a.seed=b.seed=seed;
  const ra=P.tryPromote(a),rb=P.tryPromote(b);
  assert.equal(ra.called,rb.called);
  if(!ra.called)continue;contests++;
  assert.equal(ra.rivalScore,rb.rivalScore);
  assert.equal(ra.ok,ra.rank<=ra.info.standing.slots);
  assert.equal(rb.ok,rb.rank<=rb.info.standing.slots);
  if(ra.ok)assert.equal(rb.ok,true,'同一竞争者，提高学历不能反向落选');
}
assert.ok(contests>0);
const polaff=ST.cfg.institutions.units('中央政法委员会','central');
assert.equal(Object.keys(polaff).length,6);
assert.deepEqual(Object.keys(polaff),['秘书局','法治局','综治督导局','基层社会治理局','维稳指导局','机关委员会']);
assert.deepEqual(ST.svc.template.checkAll(all).errors,[],'全库结构、选项和槽位契约');
assert.equal(all.some(t=>t.id==='commerce.C4.a'),false);
const linkCards=all.filter(t=>t.line==='link');
assert.equal(linkCards.length,40); /* +8：任务B联动链（lk.spc/lk.insp 族） */
assert.equal(linkCards.filter(t=>t.chainDelta).length,40,'联动专属结算表必须完整保留');
assert.equal(all.filter(t=>t.lvMin!=null&&t.lvMax!=null).length,47,'突发职级范围必须保留');
const budget=all.find(t=>t.id==='lk.bud1'),budgetSeat=seat('fin','county','C');
const budgetGreat=I.optDelta(budgetSeat,'great',0.5,{},budget);
assert.equal(budgetGreat.pol,4);
assert.equal(budgetGreat.health,-1);
assert.deepEqual(budgetGreat.pan,{budget:10,debt:-10});
const budgetPoor=I.optDelta(budgetSeat,'poor',0.5,{},budget);
assert.equal(budgetPoor.pol,-0.5);
assert.equal(budgetPoor.review,12);
assert.deepEqual(budgetPoor.pan,{debt:15});
assert.equal(all.find(t=>t.id==='trap.M5.c').lvMin,6);
assert.equal(all.find(t=>t.id==='trap.M5.c').lvMax,13);
assert.equal(I.incidentPool(budgetSeat).some(t=>t.id==='trap.M5.c'),false,'基层科员不得遭遇高层代持题');
assert.equal(fs.existsSync(path.resolve(__dirname,'../L5-content/lines/reviewed-government.js')),false);
console.log(`PASS：${views} 个分层角色场景、${builds} 个真实岗位实例、127 个整体流程；层级反例、后续继承及 ${contests} 轮学历竞争`);
