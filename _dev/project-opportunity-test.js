'use strict';
/* 用真实建制岗位与月度抽取比较项目机会，同时检查容量、来源与职责边界。 */
const assert=require('assert'),loaded=require('./_loadbrowser')({skipBoot:true}),ST=loaded.ST;
const {project:P,pool:PL,gen:G,inst:I,postpath:PP}=ST.svc;
const make=require('./_office-fixture')(ST),cfg=ST.cfg.chain.opportunities;
let checks=0;
function ok(v,m){assert.ok(v,m);checks++;}
function eq(a,b,m){assert.deepStrictEqual(a,b,m);checks++;}
eq(loaded.bad,[],'按浏览器顺序加载');
eq(ST.cfg._check.chain(),[],'项目机会配置有效');
function chief(band,seed) {
  const s=make('gov','M',seed,'county'),lv={county:6,city:8,province:10,central:12}[band];
  const title={county:'县长',city:'市长',province:'省长',central:'总理'}[band];
  s.lv=lv;s.post=PP.candidate(s,ST.svc.rng.at(seed,'opportunity-post'),{
    band,lv,kind:'chief',sys:'gov',dept:band==='central'?'政务院':'人民政府',title});
  const identity=ST.svc.office.describe(s);
  ok(identity.govHead&&identity.kind==='chief'&&!PP.invalidGovOffice(s.post),'真实政府主官席位：'+band);
  s.rng={};s.pool=[];s.monthEvents=null;
  return s;
}
const report=[];
for(const band of ['county','city','province','central']) {
  const s=chief(band,310001),t=ST.content.all().find(t=>t.id==='project.access.'+band);
  ok(t&&I.authorized(s,t,'daily'),'合法项目适岗：'+band);
  eq(PL.crossMonthWeight(t,s),PL.PROJECT_ENTRY_BOOST*cfg[band].entryWeight,'抽取读取本级入口权重');
  const cap=cfg[band].maxActive;
  for(let i=0;i<cap+1;i++)P.start(s,{approved:true,size:1.5,typeKey:'access',name:'合法批准工程'});
  eq(s.projects.filter(p=>!p.scheduled).length,cap,'在建容量按机关层级');
  eq(s.projects[cap].scheduled,true,'容量外的批准项目进入排期');
  eq(P.canStart(s),false,'在建容量已满不能新增随机入口');
  const before=JSON.stringify(s.projects);
  P.due(s);P.due(s);
  eq(JSON.stringify(s.projects),before,'查看到期项目不重复释放排期');
  let normal=0,raised=0;
  for(let seed=1;seed<=48;seed++) {
    for(const high of [false,true]) {
      const current=cfg[band];
      cfg[band]=high?current:{entryWeight:1,maxActive:2,startChance:0.45};
      try {
        const x=chief(band,310000+seed);G.monthly(x);
        const items=x.monthEvents.items.filter(i=>!i.incident);
        eq(items.length,8,'项目加权仍为每月八件');
        const sources={};
        let offers=0;
        items.filter(i=>!i.chain&&!i.follow&&!i.link&&!i.derived).forEach(i=>{
          const tpl=ST.content.all().find(t=>t.id===i.tplId),source=PL.sourceOf(x,tpl);
          sources[source]=(sources[source]||0)+1;
          if((tpl.opts||[]).some(o=>o.startProject&&o.startProject.approved))offers++;
        });
        Object.entries(sources).forEach(([source,n])=>ok(n<=PL.srcCap(source,8),'项目机会不突破来源配额'));
        eq(x.projects.length,0,'看到入口不会自动批准立项');
        if(high)raised+=offers;else normal+=offers;
      } finally {cfg[band]=current;}
    }
  }
  report.push({band,months:48,normal,raised});
  if(band==='county')eq(raised,normal,'县级保持原机会');
  else ok(raised>normal,'市、省与中央的实际月清单项目机会增加');
}
for(const line of ['org','court','proc','superv']) {
  const s=make(line,'M');
  ok(!ST.content.all().filter(t=>t.projectType).some(t=>I.authorized(s,t,'daily')),
    '项目权重不会给无工程职责机关项目批准权：'+line);
}
console.log(JSON.stringify(report));
console.log(checks+'/'+checks+' PASS：项目层级机会、实际抽取、在建排期及职责配额');
