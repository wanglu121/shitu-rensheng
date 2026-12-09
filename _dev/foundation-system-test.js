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
assert.deepEqual(C.POOL_W, { gov:0.45, party:0.30, legal:0.12, disc:0.10, npc:0.03 });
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
assert.equal(catalog.some(t=>['miit','medins','samr','commerce'].includes(t.line)),false);
assert.equal(catalog.some(t=>t.id==='commerce.C4.a'&&t.line==='dev'),true);
assert.equal(catalog.some(t=>t.id==='medins.C4.a'&&t.line==='health'),true);
assert.ok(ST.content.foundationAudit.archived > 0);
const archivedJob=job('dev','city','staff',19);
const retired=Object.values(ST.content.retiredTemplates).find(t=>t.line==='dev'&&EV.authorized(archivedJob,t,'daily'));
assert.ok(retired && !catalog.some(t=>t.id===retired.id));
archivedJob.monthEvents={ y:archivedJob.date.y,m:archivedJob.date.m,officeVersion:1,
  items:[{uid:'t990',tplId:retired.id}],done:[] };
assert.equal(G.byUid(archivedJob,'t990').tplId,retired.id);
assert.equal(G.resolve(archivedJob,'t990',0).tplId,retired.id);
const local = job('fsr','city','deputy',1), central = job('fsr','central','deputy',2);
const finance = catalog.find(t=>t.line==='fsr' && t.roles.includes('D') && t.bandGate?.length===1);
assert.ok(finance);
assert.equal(EV.fitGate(finance,EV.variantOf(finance,local),local),false);
assert.ok(EV.pickable(central,catalog).some(t=>t.line==='fsr'&&t.bandGate?.length===1));
assert.ok(EV.pickable(local,catalog).some(t=>t.id==='fsrf.C4.e'));

const distribution = {};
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
      for (const [key,n] of Object.entries(sources)) assert.ok(n<=ST.svc.pool.srcCap(key,8));
      previous=new Set(daily.map(x=>x.tplId));
      for (let k=0; k<16 && G.slotsLeft(s)>0; k++) {
        const available = G.instances(s).filter(v=>!v.done);
        const candidate = available.find(v=>v.required) || available.find(v=>!v.noSlot);
        assert.ok(candidate);
        assert.ok(G.resolve(s,candidate.uid,0), `${line}/${role}/${m}/${candidate.tplId}`);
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
assert.equal(ST.svc.offers.centralTransfer(premier,'rotate').length,4);

console.log(JSON.stringify(distribution));
console.log('PASS：真实页面的建制、单位和五口，72 个薄条线月份、八选四及旧档一次性迁移');
