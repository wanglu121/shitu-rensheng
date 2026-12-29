'use strict';
const assert = require('node:assert/strict');
const loaded = require('./_loadbrowser')({skipBoot:true});
assert.deepEqual(loaded.bad, []);
const ST = loaded.ST, C = ST.cfg.posts, I = ST.cfg.institutions;
const { gen:G, inst:EV, postpath:PP, office:O } = ST.svc, { engine:E, save:SV } = ST.rt;
const bands = ['county','city','province','central'];
const roles = ['staff','deputy','chief'];
const catalog = ST.content.templates; /* 退役空壳已删，应为 undefined */
assert.deepEqual(C._check(), []);
assert.deepEqual(ST.cfg.deptprofiles.check(), []);
/* 2026-12-15 用户口径：npc 0.03 全额回填政府口（民大只作退休前落点，基层入职无民大场景） */
assert.deepEqual(C.POOL_W, { gov:0.48, party:0.30, legal:0.12, disc:0.10, npc:0 });
assert.deepEqual(ST.cfg.ranks.minYearsChain, [2,2,1,2,3,3,5,3,5,3,5,5,null,null]);
for (const [name, cls, pool] of [
  ['公安部','gov','gov'], ['国家监察委员会','committee','disc'], ['中央纪律检查委员会','committee','disc'],
  ['市委办公室','committee','party'], ['人民法院','court','legal'],
  ['人民检察院','procuratorate','legal'], ['全国民众代表大会常务委员会','npc','npc']
]) {
  const job = { deptName:name };
  assert.equal(C.sysOf(job), cls, name);
  assert.equal(C.poolClassOf(job), pool, name);
}
assert.equal(I.town.length, 7);
/* 2026-12-23 wang 翻原文档纠正：乡镇综合治理办公室（非综合事务办公室）、
 * 乡镇不设综治中心、县级不设综治办（常务副书记不兼综治办主任）。 */
assert.ok(I.town.includes('综合治理办公室') && !I.town.includes('综合事务办公室')
  && !I.town.some(n=>n.includes('综治中心')), '乡镇机构称谓按纠正后设定');
assert.ok(C.sysPosts('town',3).some(e=>(e.areas||[]).includes('综合治理办公室')), '副书记分管综合治理办公室');
assert.ok(!C.sysPosts('county',4).some(e=>(e.hats||[]).some(h=>h.includes('综治办'))), '县级不设综治办');
/* 2026-12-23 wang 定：县级综治中心为县委政法委内设部门（占 3 股之一）。 */
assert.ok(Object.keys(I.units('县委政法委员会','county')).includes('综治中心'), '县综治中心为政法委内设');
/* 2026-12-23 内设补齐审计批：硬错误与职能大项替换、群团职能不占名额、
 * 民大各级一致只到主任副主任层、监察委员会6室派驻组非内设。 */
assert.equal(I.units('县监察委员会','county').length, 6, '监察委员会6室');
assert.ok(!I.units('县监察委员会','county').includes('派驻纪检监察组'), '派驻组不是监察委员会内设');
for (const band of bands) assert.equal(I.units('民众代表大会',band).length, 9, band+' 民大3工委+6专委各级一致');
assert.ok(Object.keys(I.units('县人民政府办公室','county')).includes('信访股'), '县政府办信访显性');
assert.ok(Object.keys(I.units('县发展改革委员会','county')).includes('市场监督管理股'), '县发改商务显性');
assert.ok(Object.keys(I.units('县公安局','county')).includes('交通管理大队')
  && !Object.keys(I.units('县公安局','county')).includes('政治部'), '县公安交通恢复、政治部兼任不占名额');
assert.ok(Object.keys(I.units('市公安局','city')).includes('经济犯罪侦查支队'), '市公安经侦恢复');
assert.ok(Object.keys(I.units('省公安厅','province')).includes('经济犯罪侦查总队')
  && Object.keys(I.units('省公安厅','province')).includes('政治部'), '省公安经侦+政治部显性');
assert.ok(Object.keys(I.units('公安部','central')).includes('经济犯罪侦查局')
  && Object.keys(I.units('公安部','central')).includes('政治部')
  && !Object.keys(I.units('公安部','central')).includes('网络安全保卫局'), '公安部网安移除、经侦政治部显性');
assert.ok(Object.keys(I.units('县民政局','county')).includes('社会救助和拥军优抚股'), '县民政退役军人显性');
assert.ok(Object.keys(I.units('市委办公室','city')).includes('社会工作科'), '市委办社会工作显性');
assert.ok(Object.keys(I.units('市委组织部','city')).includes('编制委员会办公室'), '市组织部编办显性');
assert.ok(Object.keys(I.units('省委办公室','province')).includes('档案处')
  && !Object.keys(I.units('省委办公室','province')).includes('机关事务管理处'), '省委办档案显性、机关事务不误植党委口');
assert.ok(Object.keys(I.units('省技术发展厅','province')).includes('知识产权处'), '省技术发展知识产权显性');
assert.ok(Object.keys(I.units('省民政厅','province')).includes('残疾人儿童福利处'), '省民政残疾人福利显性');
assert.ok(Object.keys(I.units('中央组织部','central')).includes('干部教育培训局')
  && !Object.keys(I.units('中央组织部','central')).includes('机关事务管理局'), '中央组织部干部教育培训显性');
assert.ok(Object.keys(I.units('中央办公厅','central')).includes('社会工作司')
  && Object.keys(I.units('中央办公厅','central')).includes('档案局'), '中央办公厅社会工作/档案显性');
assert.ok(Object.keys(I.units('技术发展部','central')).includes('知识产权局'), '中央技术发展知识产权显性');
assert.ok(Object.keys(I.units('民政部','central')).includes('退役军人事务司'), '中央民政退役军人事务司显性（合并部叫司）');
assert.ok(Object.keys(I.units('发展改革委员会','central')).includes('商务司')
  && Object.keys(I.units('发展改革委员会','central')).includes('市场监督管理局'), '发改商务司/市场监督管理局显性');
assert.ok(Object.keys(I.units('中央组织部','central')).includes('老干部局'), '中央组织部老干部局正厅显性');
assert.ok(!JSON.stringify(ST.cfg.institutionData.units).match(/港澳台|知识分了|非党派|数字中国|机关党委|党建科/), '内设名无现实地名/错别字/禁用词残留');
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
/* 电网总经理/烟草局长＋副手两档（F6.4，2026-12-23 wang 裁定）：副手低正职一档
 * 保连贯（县 lv3/lv4、市 lv5/lv6、省 lv7/lv8、中央 lv9/lv10），供电副职
 * 称副总经理；不设内设、入职池排除科员直入。 */
for (const [ix, band] of bands.entries()) {
  const dlv = ix * 2 + 3;
  const dep = C.sysPosts(band, dlv).filter(e=>I.leaderOnly(e.dept));
  const chief = C.sysPosts(band, dlv + 1).filter(e=>I.leaderOnly(e.dept));
  assert.deepEqual(dep.map(e=>e.title+'/'+e.kind).sort(), ['副局长/deputy','副总经理/deputy'], band+' 副手席');
  assert.deepEqual(chief.map(e=>e.title+'/'+e.kind).sort(), ['局长/chief','总经理/chief'].sort(), band+' 正职席');
  assert.ok(!I.pool(band, false).some(n=>I.leaderOnly(n)), band+' 入职池不含电网/烟草');
}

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
/* 街道四办一队+班子9人+梯队（F5补充，2026-12-23 wang批准） */
assert.deepEqual(I.streetUnits, ['综合治理办公室','社会事务办公室','平安建设办公室','城市管理办公室','综合行政执法队']);
assert.deepEqual(I.units('望岳街道办事处','county'), I.streetUnits);
const streetLv4 = ST.cfg.posts.sysPosts('county',4).filter(x=>/街道/.test(x.dept));
assert.ok(streetLv4.some(x=>x.title==='工委书记' && (x.hats||[]).includes('民大工委主任')), '书记兼民大工委主任');
assert.ok(streetLv4.some(x=>x.title==='办事处主任' && (x.hats||[]).includes('工委副书记')), '副书记兼主任');
assert.ok(!streetLv4.some(x=>x.title==='民大工委主任'), '民大工委主任不单列');
const streetLv3 = ST.cfg.posts.sysPosts('county',3).filter(x=>/街道|派出所/.test(x.dept) && /望岳/.test(x.dept));
assert.equal(streetLv3.length, 7, '街道lv3七席: '+streetLv3.map(x=>x.title).join(','));
const streetLv2 = ST.cfg.posts.sysPosts('county',2).filter(x=>/望岳街道/.test(x.dept));
assert.deepEqual(streetLv2.map(x=>x.unit).sort(), [...I.streetUnits].sort(), 'lv2四办主任+队长');
/* 方案A旧种子全删后：旧合并线不复活、模板目录清零，
 * 供给真源是 36 线条线池（LINE_PROFILES + lineMatters）。 */
const MC = ST.svc.matterCore;
assert.equal(catalog, undefined);
for (const dead of ['miit','medins','samr','commerce'])
  assert.equal(MC.LINE_PROFILES[dead], undefined, dead + ' 不得复活为独立条线');
assert.ok(MC.lineMatters('dev').length > 0 && MC.lineMatters('health').length > 0);
assert.equal(ST.content.retiredTemplates, undefined);
const obsoleteJob=job('dev','city','staff',19);
obsoleteJob.core2 = clone(base.core2);
obsoleteJob.monthEvents={ y:obsoleteJob.date.y,m:obsoleteJob.date.m,officeVersion:1,
  items:[{uid:'t990',tplId:'gen-obsolete',required:true}],incidentQueue:['t990'],done:[] };
G.monthly(obsoleteJob); /* 旧 reconcileOffice 别名已删，读档对账即 monthlySupply */
assert.equal(G.byUid(obsoleteJob,'t990'),null);
assert.ok(!obsoleteJob.monthEvents.incidentQueue.includes('t990'));
for (const line of Object.keys(MC.LINE_PROFILES)) {
  assert.ok(MC.lineMatters(line).length >= 24, line + ' 条线池过薄');
  for (const m of MC.lineMatters(line)) {
    /* 抢救冲突文本不带选项，adaptSeed 时按座位生成四策略 */
    if (!(m.options||[]).length) continue;
    assert.deepEqual([...new Set(m.options.map(o=>o.strategy))].sort(),
      ['aggressive','delay','harmonious','robust'], m.id);
  }
}
/* 同线不同层级：议程满箱且决策范围分化（县域 vs 省份间） */
function agendaFor(line, band, role) {
  const profile = MC.seatProfileFor({ line, band, kind:role, scope:'department',
    sys:'gov', title:role==='staff'?'科员':'主任', place:'临湖县' });
  const st = {}; MC.init(st);
  st.core2.seed = 20261218; st.core2.month = 2;
  const agenda = MC.buildAgenda(st.core2, profile);
  assert.equal(agenda.length, profile.inboxSize, `${line}/${band}/${role} 未满箱`);
  return agenda;
}
const fsrCounty = agendaFor('fsr','county','deputy');
const fsrCentral = agendaFor('fsr','central','deputy');
assert.notEqual(fsrCounty.map(m=>m.title).join('|'),
  fsrCentral.map(m=>m.title).join('|'));
assert.ok(fsrCentral.some(m=>/省份|全国/.test(m.title + m.body)),
  '中央座位事项落到省份间尺度');
assert.ok(!fsrCounty.some(m=>/省份间|全国扩面/.test(m.title)),
  '县级座位不拿中央尺度事项');
/* 落马关联说明走突发通道具名生成 */
const witness = clone(base);
G.fallenHook(witness,{name:'许文青'});
const fallen = witness.core2.matters.find(m=>m.seedId==='fallen-许文青');
assert.ok(fallen && fallen.title.includes('许文青'));
assert.ok(fallen.interrupt || fallen.sudden, '落马关联走突发独立通道');
/* 全层级×代表线×三角色供给满箱、标题无框架词 */
const distribution = {};
for (const line of ['water','data','fsr','govOffice','united','court']) {
  distribution[line] = {};
  for (const band of bands) for (const role of roles) {
    const agenda = agendaFor(line, band, role);
    for (const m of agenda) {
      assert.ok(m.title && m.body, `${line}/${band}/${role} 空卡`);
      assert.doesNotMatch(m.title, /本级主官|本线事务|决策门槛|（县·|（市·/);
    }
    distribution[line][band + '/' + role] = agenda.length;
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
assert.equal(transfers.length,3,'总理之外只剩三个 lv12 常委同级分工');
/* 全国民大常委会主任是 lv12 正国级实职常委席（offers.js 明注），
 * 与总理/纪委书记/办公厅主任同级互转合法；民大只作退休落点
 * 指地方民大与专委会/工委会，不含中央主任席。 */
assert.ok(transfers.every(c=>c.lv===12 && c.standing),'中央交流只在 lv12 常委席间互转');
assert.ok(transfers.some(c=>c.sys==='peoplecongress'),'含全国民大常委会主任实职席');

console.log(JSON.stringify(distribution));
console.log('PASS：建制、单位和五口；36 线条线池与四策略；全层级代表线议程满箱；旧档升级与中央交流');
