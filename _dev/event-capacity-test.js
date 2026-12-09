'use strict';
/* 五年固定真实岗位，调用实际 monthly/resolve 及主管审核。
 * 不模拟53年、不扩模板、不修改抽取随机流；可按线/seed筛选并缓存续跑。 */
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const { createHash } = require('node:crypto');
const loaded = require('./_loadbrowser')({ skipBoot: true }), ST = loaded.ST;
assert.deepEqual(loaded.bad, []);
const make = require('./_office-fixture')(ST), { gen:G,inst:I,decision:D } = ST.svc;
const { createTracker } = require('./_event-exposure');
const seats = require('./_scenario-seats')(ST);
const bands = ['county','city','province','central'];
const specs = [
  ['water','city','D'], ['dev','county','M'], ['govOffice','province','D'],
  ['water','county','M'], ['water','province','M'], ['water','central','M'],
  ['dev','city','M'], ['dev','province','M'], ['dev','central','M'],
  ['fin','province','C'], ['court','central','M'], ['proc','province','D'],
  ['superv','province','M'], ['party-lead','central','M']
].map(([line,band,role])=>({line,band,role,fixture:'baseline'}));
function realSeat(line,band,role) {
  return [...seats.values()].find(s => I.lineOf(s)===line && s.post.band===band &&
    I.roleOf(s)===role && I.authorized(s,ST.content.templates.find(t=>t.id===line+'.F4.0.0'),'daily'));
}
for (const line of Object.keys(ST.content.sectorScenarios)) {
  if (specs.some(spec=>spec.line===line)) continue;
  let selected;
  for (const band of ['city','province','county','central']) {
    for (const role of ['D','M','C']) if(realSeat(line,band,role)) {
      selected={line,band,role,fixture:'real'}; break;
    }
    if(selected)break;
  }
  assert.ok(selected,'至少一个真实岗位：'+line);
  specs.push(selected);
}
for (const seed of [81917,81953]) for (const spec of specs.slice(0,3))
  specs.push({...spec,seed});
specs.push({line:'water',band:'province',role:'D',fixture:'baseline',strategy:'procedural',months:36});
const selectedLines=(process.env.SHITU_CAPACITY_LINES||'').split(',').filter(Boolean);
const selectedSeeds=(process.env.SHITU_CAPACITY_SEEDS||'').split(',').filter(Boolean).map(Number);
const runs=specs.map(spec=>({...spec,seed:spec.seed||81900,strategy:spec.strategy||'accomplish',
  months:spec.months||60})).filter(spec=>
    (!selectedLines.length||selectedLines.includes(spec.line))&&
    (!selectedSeeds.length||selectedSeeds.includes(spec.seed)));
const reportPath=process.env.SHITU_CAPACITY_REPORT||'/workspace/shitu-system-audit/five-year-capacity.json';
const protocol='five-year-facts-v1';
const root=path.resolve(__dirname,'..');
const scriptPaths=[...fs.readFileSync(path.join(root,'index.html'),'utf8')
  .matchAll(/<script\s+src="([^"]+)"\s*><\/script>/g)].map(m=>path.join(root,m[1]));
const fingerprint=createHash('sha256').update([
  __filename, ...['_event-exposure.js','_scenario-seats.js','_office-fixture.js','_loadbrowser.js'].map(p=>path.join(__dirname,p)),
  ...scriptPaths
].map(p=>fs.readFileSync(p,'utf8')).join('\n')).digest('hex');
let results=[],checks=0;
try {
  const old=JSON.parse(fs.readFileSync(reportPath,'utf8'));
  if(old.protocol===protocol&&old.fingerprint===fingerprint) {results=old.fixed;checks=old.checks;}
} catch {}
const key = row=>[row.line,row.band,row.role,row.seed,row.strategy,row.requestedMonths||row.months].join('/');
function saveProgress() {
  fs.mkdirSync(path.dirname(reportPath),{recursive:true});
  fs.writeFileSync(reportPath,JSON.stringify({protocol,fingerprint,checks,
    complete:specs.every(spec=>results.some(row=>key(row)===key({...spec,seed:spec.seed||81900,
      strategy:spec.strategy||'accomplish',months:spec.months||60}))),
    requested:runs.length,planned:specs.length,methods:{
      duration:'固定真实岗位60月；程序策略36月单列，仅验证持续待核',
      repeat:'(曝光数-去重数)/曝光数；统计实际清单，含未选择事项',
      scenario:'核心题材+证据/范围/资源/核验四轴；来源、姓名、金额、项目运行id不加容量',
      simulation:'实际 monthly/resolve、decision.tick；八件正常事务、四个名额；不强制晋升或模拟寿命'
    },fixed:results},null,2));
}
function ok(x,msg) {assert.ok(x,msg);checks++;}
function fresh(spec) {
  const s = spec.fixture==='real'?JSON.parse(JSON.stringify(realSeat(spec.line,spec.band,spec.role))):
    make(spec.line,spec.role,spec.seed,spec.band);
  s.seed=spec.seed;
  const grade=ST.cfg.posts.gradeOf(s.post);
  if(grade&&['chief','deputy','exec','chair'].includes(s.post.kind))s.lv=s.post.lv=grade.careerLv;
  s.date={y:2,m:1};s.stats.months=12;s.pool=[];s.monthEvents=null;s.projects=[];
  s.followQueue=[];s.followBacklog=[];s.businessFlows=[];s.decisionCases=[];
  return s;
}
function playMonth(s,tracker,strategy,row) {
  ok(s.stats.months===(s.date.y-1)*12+s.date.m-1,'日期和月数一致');
  D.tick(s,[]);G.monthly(s);
  const list=G.instances(s);
  ok(list.filter(ev=>!ev.incident).length===8,'正常事务八件 '+row.line+'/'+s.post.band);
  ok(new Set(list.map(ev=>ev.uid)).size===list.length,'实例无重复');
  tracker.observe(s,list);
  for(let n=0;n<12;n++) {
    const pending=G.instances(s).filter(ev=>!ev.done&&(ev.noSlot||G.slotsLeft(s)>0))
      .sort((a,b)=>Number(!!b.required)-Number(!!a.required)||
        Number(b.opts.some(o=>o.startProject&&o.startProject.approved))-
        Number(a.opts.some(o=>o.startProject&&o.startProject.approved))||
        Number(!!b.caseKey)-Number(!!a.caseKey));
    if(!pending.length)break;
    const ev=pending[0];
    let index=ev.opts.findIndex(o=>o.decide===strategy);
    if(index<0)index=ev.opts.findIndex(o=>o.decide==='accomplish');
    if(index<0)index=0;
    const rec=G.resolve(s,ev.uid,index);
    ok(rec,'实际办理成功 '+ev.title);
    row.resolved++;
    if(rec.startProject)row.projectStarts++;
    if(rec.projectId)row.projectStages++;
    if(rec.projectDone)row.completedProjects++;
    if(ev.caseKey||s.monthEvents.items.find(it=>it.uid===ev.uid).fw?.businessFlow)row.businessResolved++;
    if(rec.factResult?.status==='pending')row.factPending++;
    if(rec.factResult?.status==='verified')row.factVerified++;
    if(s.over)break;
  }
  ok(G.slotsLeft(s)===0,'四名额可办满');
  ok(!s.over,'内容压力测试未终局');
  s.stats.months++;s.date.m++;
  if(s.date.m>12){s.date.y++;s.date.m=1;}
}
for (const spec of runs) {
  if(results.some(row=>key(row)===key(spec)))continue;
  const s=fresh(spec),tracker=createTracker();
  const row={...spec,requestedMonths:spec.months,actualLine:I.lineOf(s),
    actualDepartment:s.post.deptName,eligible:I.pickable(s,ST.content.templates)
      .filter(t=>t.source!=='incident'&&!G.isFollowTpl(t)).length,resolved:0,projectStarts:0,
    projectStages:0,completedProjects:0,businessResolved:0,factPending:0,factVerified:0};
  for(let m=0;m<spec.months;m++)playMonth(s,tracker,spec.strategy,row);
  row.exposure=tracker.report();
  row.targetDaily=row.exposure.byContentLine[spec.line]?.daily;
  ok(row.targetDaily?.exposures>0,'目标业务/内务线实际触达 '+spec.line);
  row.businessFinished=s.businessFlows.filter(f=>f.closed).length;
  row.businessAttempts=s.businessFlows.reduce((n,f)=>n+f.history.length,0);
  row.businessPending=s.businessFlows.filter(f=>!f.closed&&!f.handedOver).length;
  results.push(row);saveProgress();
  const daily=row.exposure.byKind.daily;
  console.log(JSON.stringify({line:row.line,band:row.band,role:row.role,seed:row.seed,
    strategy:row.strategy,daily:daily.exposures,scenario:daily.scenarioRepeatRate,
    fullText:daily.fullTextRepeatRate,projects:row.projectStarts,finished:row.completedProjects,
    businessFinished:row.businessFinished}));
}
saveProgress();
console.log(checks+'/'+checks+' PASS：五年固定岗位；完整性/低重复结论请读取结果，流程PASS不等于容量达标');
