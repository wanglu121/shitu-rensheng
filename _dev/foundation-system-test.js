'use strict';
const assert = require('node:assert/strict');
const loaded = require('./_loadbrowser')({skipBoot:true});
assert.deepEqual(loaded.bad, []);
const ST = loaded.ST, C = ST.cfg.posts, I = ST.cfg.institutions;
const { gen:G, inst:EV, postpath:PP, office:O } = ST.svc, { engine:E, save:SV } = ST.rt;
const bands = ['county','city','province','central'];
const roles = ['staff','deputy','chief'];
const catalog = ST.content.templates;
assert.deepEqual(C._check(), []);
assert.deepEqual(ST.cfg.deptprofiles.check(), []);
/* 2026-12-15 用户口径：npc 0.03 全额回填政府口（民大只作退休前落点，基层入职无民大场景） */
assert.deepEqual(C.POOL_W, { gov:0.48, party:0.30, legal:0.12, disc:0.10, npc:0 });
assert.deepEqual(ST.cfg.ranks.minYearsChain, [2,2,1,2,3,3,5,3,5,3,5,5,null,null]);
for (const [name, cls, pool] of [
  ['公安部','gov','gov'], ['国家监察院','committee','disc'], ['中央纪律检查委员会','committee','disc'],
  ['市委办公室','committee','party'], ['人民法院','court','legal'],
  ['人民检察院','procuratorate','legal'], ['全国民众代表大会常务委员会','npc','npc']
]) {
  const job = { deptName:name };
  assert.equal(C.sysOf(job), cls, name);
  assert.equal(C.poolClassOf(job), pool, name);
}
assert.equal(I.town.length, 7);
assert.equal(C.sysPosts('town',4).length, 2);
assert.equal(C.sysPosts('town',3).length, 7);
assert.equal(C.sysPosts('county',2).filter(e=>e.unit===I.dispatch.court || e.unit===I.dispatch.procuratorate).length, 2);
assert.equal(C.centralSeats(12).length, 4);
for (const [ix, band] of bands.entries()) {
  for (const name of I.pool(band, false)) assert.equal(Object.keys(I.units(name,band)).length, ix + 3, band + '/' + name);
  assert.equal(I.units(I.nameOf('power',band),band).length,0);
  assert.equal(I.units(I.nameOf('tobacco',band),band).length,0);
  assert.equal(C.sysPosts(band,ix * 2 + 3).filter(e=>(e.hats||[]).includes('政治部主任')).length,1);
}
assert.equal(C.sysPosts('county',4).filter(e=>(e.hats||[]).includes('老干部股股长')).length,1);
assert.equal(C.sysPosts('central',9).filter(e=>(e.hats||[]).includes('老干部局局长')).length,1);
assert.equal(C.sysPosts('province',9).filter(e=>e.highConfig).length,2);

const base = E.newRun(2015231);
ST.svc.entry.accept(base);
const clone = a => JSON.parse(JSON.stringify(a));
function job(line, band, role, seed) {
  const s = clone(base), i = bands.indexOf(band);
  s.seed = seed;
  s.lv = role === 'staff' ? 0 : (role === 'chief' ? 4 : 3) + i * 2;
  const dept = I.nameOf(line,band);
  const org = { top:dept, mid:'', sec:'', sub:'' };
  s.post = { ...s.post, band, lv:s.lv, kind:role, sys:'gov', org, deptName:dept, line,
    title:role === 'staff' ? '科员' : role === 'deputy' ? '副主任' : '主任', core:0.70 };
  s.monthEvents = null; s.pool = [];
  return s;
}
assert.equal(I.lineOf('县商务局'), 'dev');
assert.equal(I.lineOf('县市场监督管理局'), 'dev');
assert.equal(I.lineOf('县医疗保障局'), 'health');
assert.equal(I.lineOf('省工业和信息化厅'), 'tech');
assert.equal(I.lineOf('望岳街道工委会纪工委'), 'superv');
assert.equal(C.poolClassOf({ deptName:'望岳街道工委会纪工委', title:'纪工委书记' }), 'disc');
assert.equal(catalog.some(t=>['miit','medins','samr','commerce'].includes(t.line)),false);
assert.equal(catalog.some(t=>t.id==='commerce.C4.a'||t.id==='medins.C4.a'),false);
assert.ok(catalog.some(t=>t.id==='dev.F4.2.2'&&t.line==='dev'));
assert.ok(catalog.some(t=>t.id==='health.F4.1.0'&&t.line==='health'));
assert.equal(ST.content.retiredTemplates, undefined);
assert.equal(catalog.some(t=>t.line==='dept'||t.line==='xsys'),false);
const obsoleteJob=job('dev','city','staff',19);
obsoleteJob.monthEvents={ y:obsoleteJob.date.y,m:obsoleteJob.date.m,officeVersion:1,
  items:[{uid:'t990',tplId:'gen-obsolete',required:true}],incidentQueue:['t990'],done:[] };
assert.equal(G.reconcileOffice(obsoleteJob),1);
assert.equal(G.byUid(obsoleteJob,'t990'),null);
assert.deepEqual(obsoleteJob.monthEvents.incidentQueue,[]);
for (const t of catalog) {
  assert.ok(ST.content.lines[t.ownerLine], `没有主责 ${t.id}`);
  for (const v of t.variants ? Object.values(t.variants) : [t]) {
    assert.deepEqual([...new Set(v.opts.map(o=>o.decide))].sort(),
      ['accomplish','improper','procedural','tradeoff'], t.id);
  }
}
const local = job('fsr','city','deputy',1), central = job('fsr','central','deputy',2);
const finance = catalog.find(t=>t.id==='fsr.F4.5.0');
assert.ok(finance);
assert.match(EV.variantOf(finance,local).title,/国企担保/);
assert.match(EV.variantOf(finance,central).title,/金融机构/);
assert.ok(EV.pickable(central,catalog).some(t=>t.line==='fsr'&&t.bandScenes?.central));
assert.ok(EV.pickable(local,catalog).some(t=>t.id==='fsr.F4.4.0'));
const coordinator=job('govOffice','county','deputy',18);
Object.assign(coordinator.post,{ title:'副县长',org:{top:'人民政府'},deptName:'人民政府',line:'gov',areas:['农业农村'] });
assert.equal(EV.authorized(coordinator,catalog.find(t=>t.id==='waterf.C4.a'),'daily'),true);
/* 协调岗职责文案按 c1dcbd5 精简口径断言（2026-12-11） */
const coordBody=EV.variantOf(catalog.find(t=>t.id==='waterf.C4.a'),coordinator).body;
assert.match(coordBody,/审批、执法和案件交负责部门处理/);
assert.doesNotMatch(coordBody,/由你审批|你负责审批|你来审批/);
assert.equal(EV.seatOf(job('water','city','deputy',2)),'dept');
assert.doesNotMatch(EV.variantOf(catalog.find(t=>t.id==='waterf.C4.a'),job('water','city','deputy',2)).body,/你只协调分工范围内的责任单位/);
assert.equal(EV.authorized(coordinator,catalog.find(t=>t.id==='health.F4.1.3'),'daily'),false);
const witness=job('fsr','city','deputy',255);
G.fallenHook(witness,{name:'许文青'});
// 隔离补池随机性：先让真实月度抽取处理已经注入的这张卡。
const refill=G.refill;
try { G.refill=()=>0; G.monthly(witness); } finally { G.refill=refill; }
const witnessCard=G.instances(witness).find(v=>v.tplId==='drv.C5.b');
assert.ok(witnessCard && witnessCard.personal && witnessCard.title.includes('许文青'));
assert.equal(witnessCard.ownerLine,'superv');

const distribution = {};
const pool = ST.svc.pool;
const seats = new Set();
const supplyGaps = [];
const seatState = clone(base);
function checkSeat(s) {
  const k=JSON.stringify([s.post.band, EV.roleOf(s), EV.lineOf(s), EV.sysClsOf(s),
    EV.seatOf(s), EV.gateOf(s.lv), s.post.areas, s.post.core]);
  if (seats.has(k)) return;
  seats.add(k);
  const sources = {};
  EV.pickable(s,catalog).filter(t=>!G.isFollowTpl(t)).forEach(t=>{
    const source=pool.sourceOf(s,t);
    sources[source]=(sources[source]||0)+1;
  });
  const capacity=Object.entries(sources).reduce((sum,[source,count])=>{
    const cap=pool.srcCap(source,G.SLOTS);
    return sum+Math.min(cap,Math.max(0,count-cap));
  },0);
  if (capacity<G.SLOTS) supplyGaps.push(`${k} ${JSON.stringify(sources)} => ${capacity}`);
}
for (const band of ['town', ...bands]) for (let lv=0;lv<=13;lv++) {
  for (const entry of C.sysPosts(band,lv)) {
    seatState.lv=lv;
    seatState.post=PP.sysCandidate(seatState,ST.svc.rng.at(1,'foundation-supply'),{band,lv,entry});
    if (seatState.post) checkSeat(seatState);
  }
}
for (const band of bands) for (const line of Object.keys(I.gov)) {
  for (const role of I.chiefOnly(I.nameOf(line, band)) ? ['chief'] : roles) {
    const s=job(line,band,role,12);
    s.post.core=0.20;
    checkSeat(s);
  }
}
assert.deepEqual(supplyGaps, [], '避免连续出同一模板时仍满足月度来源和待办数');
for (const line of ['water','data','fsr','govOffice']) {
  distribution[line] = {};
  for (const role of roles) {
    const s = job(line,'city',role,31001);
    const source = EV.pickable(s,catalog).filter(t=>t.line===line).length;
    assert.ok(source>=8, `${line}/${role} 适配业务模板仅 ${source}`);
    const months = [];
    let previous = new Set();
    for(let m=1; m<=6; m++) {
      s.date.m=m;
      G.monthly(s);
      const instances=G.instances(s).filter(v=>!v.noSlot);
      months.push(instances.length);
      const daily=s.monthEvents.items.filter(x=>!x.incident&&!x.follow&&!x.derived&&!x.chain&&!x.link);
      assert.equal(instances.length,8, `${line}/${role} ${m}月: ${daily.map(x=>x.tplId).join(',')}`);
      const sources={};
      for (const x of daily) {
        const v=instances.find(y=>y.uid===x.uid);
        assert.ok(!previous.has(x.tplId), `${line}/${role}/${m}/${x.tplId} 连月出现`);
        assert.ok(!/\{place\}/.test(v.title));
        sources[v.source]=(sources[v.source]||0)+1;
      }
      for (const [key,n] of Object.entries(sources)) {
        /* 月度形势（第四步）：配额按当月主题取；主题配额为 0 的来源仍可能经
         * 最后防线漏进 1 张（宁滥勿缺），故 0 档上限放宽到 1。 */
        const cap = ST.svc.pool.srcCap(key, 8, s);
        assert.ok(n <= (cap === 0 ? 1 : cap), `${line}/${role}/${m}/${key} 来源超配额：${n} > ${cap}`);
      }
      previous=new Set(daily.map(x=>x.tplId));
      for (let k=0; k<16 && G.slotsLeft(s)>0; k++) {
        const available = G.instances(s).filter(v=>!v.done);
        const candidate = available.find(v=>v.required) || available.find(v=>!v.noSlot);
        assert.ok(candidate);
      const pick = candidate.opts.findIndex(o=>o.decide==='accomplish');
      assert.ok(G.resolve(s,candidate.uid,pick), `${line}/${role}/${m}/${candidate.tplId}`);
      }
      assert.equal(G.slotsLeft(s),0);
    }
    distribution[line][role]={source,months};
  }
}

const old = job('dev','central','deputy',19009);
delete old.rankSystem;
old.lv=8; old.post.lv=8; old.post.band='national';
old.post.deptName='商务部'; old.post.org.top='商务部'; old.evSkip={ 'dev.C1.a':2 };
const oldScope=JSON.stringify([JSON.stringify(['national','']),old.post.sys,old.post.deptName]);
const otherScope=ST.svc.project.scopeOf({band:'county',county:'外地县',sys:'gov',deptName:'外地县发展改革委员会'});
old.projects=[{ id:'legacy-1', stages:['审核'], stageIdx:0, n:1, size:1,
  ownerScope:oldScope, ownerPlace:'全国', deptName:old.post.deptName },
  { id:'legacy-2', stages:['审核'], stageIdx:0, n:1, size:1, ownerScope:otherScope, deptName:'外地县发展改革委员会' }];
old.postHis=[{ lv:2, band:'county', dept:'种子机关', title:'副局长' }];
old.monthEvents={ y:old.date.y,m:old.date.m,items:[],done:[],officeVersion:1 };
assert.equal(SV.importText(SV.exportText(old),2),true);
const upgraded=SV.slotRead(2);
assert.equal(upgraded.lv,9);
assert.equal(upgraded.post.band,'central');
assert.equal(upgraded.post.org.top,'发展改革委员会');
assert.equal(upgraded.postHis[0].lv,3);
assert.equal(upgraded.evSkip['dev.C1.a'],2);
assert.equal(upgraded.projects[0].ownerScope,ST.svc.project.scopeOf(upgraded.post));
assert.equal(upgraded.projects[0].deptName,upgraded.post.deptName);
assert.equal(upgraded.projects[1].ownerScope,otherScope);
assert.equal(upgraded.rankSystem,'foundation');
assert.equal(SV.slotWrite(upgraded,3),true);
assert.equal(SV.slotRead(3).lv,9);

const formerPremier=clone(base);
delete formerPremier.rankSystem;
formerPremier.lv=formerPremier.post.lv=11;
Object.assign(formerPremier.post,{ band:'national', sys:'gov', kind:'chief', title:'总理', base:'总理',
  org:{top:'政务院'}, deptName:'政务院', line:'gov' });
assert.equal(SV.importText(SV.exportText(formerPremier),4),true);
const premier=SV.slotRead(4);
assert.equal(premier.lv,12);
assert.equal(C.centralPost(premier.post).title,'总理');
const transfers=ST.svc.offers.centralTransfer(premier,'rotate');
assert.equal(transfers.length,3,'总理之外只剩三个合法实权同级分工');
assert.ok(transfers.every(c=>c.sys!=='peoplecongress'),'正常中央交流提供实权去向');

console.log(JSON.stringify(distribution));
console.log(`PASS：建制、单位和五口；${seats.size} 类真实岗位的相邻月待办容量；72 个薄条线月份、八选四`);
