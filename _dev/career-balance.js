'use strict';
/* 完整单机生涯平衡探针：真实入职、公开办理与任命服务，不注入职级或属性。
 * node _dev/career-balance.js --count=24 --modes=work,project,mixed,procedural --out=/tmp/results.json
 * --config=/tmp/config.json 仅供显式配置对照；验收默认不使用任何覆盖。 */
const fs = require('fs'), assert = require('assert'), path = require('path'), crypto = require('crypto');
const root=path.join(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const sourceFiles=['index.html',...Array.from(html.matchAll(/<script\s+src="([^"]+)"\s*><\/script>/g),m=>m[1])
  .filter(p=>p!=='boot.js')].map(p=>({path:p,sha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(root,p))).digest('hex')}));
const runtimeHash=crypto.createHash('sha256').update(JSON.stringify(sourceFiles)).digest('hex');
const loaded = require('./_loadbrowser')({skipBoot:true});
assert.deepStrictEqual(loaded.bad, []);
const ST = loaded.ST, E = ST.rt.engine;
const {gen:G,offers:OF,office:O,promote:PR,rest:R,family:F,punish:PUN}=ST.svc;
const args = Object.fromEntries(process.argv.slice(2).map(x=>x.replace(/^--/,'').split('=')));
const modes = (args.modes || 'work,project,mixed,procedural').split(',');
const count = Number(args.count || 24), start = Number(args.start || 631201);
const seeds = args.seeds ? args.seeds.split(',').map(Number) : Array.from({length:count},(_,i)=>start+i*17);
const config = args.config ? JSON.parse(fs.readFileSync(args.config,'utf8')) : null;
function merge(target, patch) {
  Object.keys(patch).forEach(k=>{
    if(patch[k] && !Array.isArray(patch[k]) && typeof patch[k]==='object') merge(target[k],patch[k]);
    else target[k]=patch[k];
  });
}
if(config) merge(ST.cfg,config);
const keys=['health','net','sub','rep','risk'], copy=x=>JSON.parse(JSON.stringify(x));
const tier={poor:0,pass:1,good:2,great:3};
function snapshot(s) {
  return {lv:s.lv,age:s.age,year:s.date.y,month:s.date.m,rankMonths:s.stats.months-(s.lastPromoMonth||0),
    postMonths:s.stats.months-(s.lastMoveMonth||0),attrs:copy(s.attrs),reviewRisk:s.reviewRisk,
    pol:ST.model.polTotal(s),perf:s.perf.score,band:s.perf.band,post:s.post.title,
    line:O.describe(s).line,system:OF.poolKeyOf(O.describe(s).sys),idle:!!s.post.idle};
}
function run(seed,mode) {
  const s=E.newRun(seed);ST.svc.entry.accept(s);
  const row={seed,mode,entry:{system:s.entry.cls,band:s.post.band,dept:s.post.deptName},
    maxLv:0,rankAt:{0:22},months:0,events:0,projects:0,moves:0,byRank:{},attempts:[],years:[],
    missedPromotionOffers:0,restCost:0,minHealth:100,ending:null};
  const realTry=PR.tryPromote;
  PR.tryPromote=function(state,opt) {
    const snap=snapshot(state),r=realTry(state,opt);
    row.attempts.push(Object.assign(snap,{org:!!(opt&&opt.org),called:!!r.called,ok:!!r.ok,
      skip:!!r.skip,reason:r.reason||'',p:r.info&&r.info.p,S:r.info&&r.info.S,f:r.info&&r.info.f,
      vacancy:r.vacancy,seat:r.seat&&[r.seat.deptName,r.seat.title].join(' · '),rivalScore:r.rivalScore}));
    return r;
  };
  function pending() {
    if(s.pendingReview&&!s.over) assert(PUN.resolveReview(s,'full'));
    if(s.pendingOffer&&!s.over) {
      const pend=s.pendingOffer,old=s.lv;
      assert(pend.list.every(c=>O.assess(pend.targetLv===s.lv+2?Object.assign({},s,{_skipLevel:true}):s,c,pend.type).ok));
      function value(c) {
        const id=O.describe(s,c);
        const construction=mode==='project'&&id.sys==='gov'&&id.kind==='chief'&&!id.committee
          ? (/发展改革|住房|建设|交通|农业|商务/.test(id.dept)?2:1):0;
        return construction*10+OF.pvOf(c).pv;
      }
      const index=pend.list.reduce((best,c,i,list)=>value(c)>value(list[best])?i:best,0);
      assert(OF.apply(s,index));row.moves++;
      if(s.lv>old&&!row.rankAt[s.lv])row.rankAt[s.lv]=s.age;
      row.maxLv=Math.max(row.maxLv,s.lv);
    }
  }
  try {
    for(let guard=0;!s.over&&guard<660;guard++) {
      pending();if(s.over)break;
      assert(!ST.svc.postpath.invalidGovOffice(s.post),'当前职务必须挂在真实机关');
      assert.equal(G.instances(s).filter(x=>!x.incident).length,8,'每月八件正常事务');
      const f=F.init(s);
      if(F.canMeet(s))F.startCourt(s,F.offers(s,4).sort((a,b)=>a.risk-b.risk)[0]);
      if((f.married||f.courting)&&F.actLeft(f,s)) F.act(s,f.married?(s.money>=1000?'feast':'cold'):s.money>=800?'date':'walk');
      if(F.canMarry(s))F.marry(s);
      R.apply(s,'sportFree');
      if(args.rest!=='end'&&s.attrs.health<65) {const r=R.apply(s,s.money>=15000?'sanatorium':'rest');if(r.ok)row.restCost+=r.cost;}
      if(s.date.m===6&&s.promoAskY!==s.date.y&&PR.canApply(s).ok) {
        s.promoAskY=s.date.y;
        const pr=PR.tryPromote(s);
        if(pr.ok) {
          const priorRank=s.lv;
          E.beginPromotion(s,pr);
          if(!s.pendingOffer&&s.lv===priorRank)row.missedPromotionOffers++;
        } else if(pr.called) PR.bumpStay(s,false); // 与玩家自主申请入口一致
        pending();
      }
      if(args.rest==='end'&&s.attrs.health<65) {const r=R.apply(s,s.money>=15000?'sanatorium':'rest');if(r.ok)row.restCost+=r.cost;}
      let resolved=0;
      while(!s.over) {
        const list=G.instances(s).filter(e=>!e.done&&(e.noSlot||G.slotsLeft(s)>0));
        list.sort((a,b)=>Number(!!b.required)-Number(!!a.required) ||
          (mode==='project'?Number(b.opts.some(o=>o.startProject&&o.startProject.approved))-
            Number(a.opts.some(o=>o.startProject&&o.startProject.approved)):0));
        if(!list.length)break;
        const ev=list[0],opts=ev.opts;
        let index;
        if(mode==='procedural')index=opts.findIndex(o=>o.decide==='procedural');
        else if(mode==='mixed') {
          const legal=opts.map((o,i)=>({o,i})).filter(x=>x.o.decide!=='improper');
          index=legal[ST.svc.rng.stream(s,'balance-choice').int(legal.length)].i;
        } else if(mode==='lazy')index=opts.findIndex(o=>o.decide==='improper');
        else index=opts.reduce((best,o,i)=>tier[o.tier]>tier[opts[best].tier]?i:best,0);
        if(index<0)index=0;
        const rec=G.resolve(s,ev.uid,index);assert(rec,seed+'/'+mode+'/'+ev.tplId);
        row.events++;if(rec.startProject)row.projects++;
        assert(++resolved<=12);
      }
      if(!s.over&&G.slotsLeft(s)!==0){
        const file='/tmp/shitu-balance-failed-'+mode+'-'+seed+'.json';
        fs.writeFileSync(file,JSON.stringify({seed,mode,state:s,instances:G.instances(s)},null,2));
        throw new Error('每月无法办满四件：'+seed+'/'+mode+'/'+E.monthLabel(s)+'，状态 '+file);
      }
      const ca=PR.canApply(s),current=snapshot(s);
      const rank=row.byRank[s.lv]||(row.byRank[s.lv]={months:0,eligible:0,blockers:{},avg:{},bestPol:0,firstAge:s.age});
      rank.months++;if(ca.ok)rank.eligible++;
      ca.items.filter(x=>!x.ok).forEach(x=>rank.blockers[x.key||x.label]=(rank.blockers[x.key||x.label]||0)+1);
      keys.forEach(k=>rank.avg[k]=(rank.avg[k]||0)+s.attrs[k]);
      rank.avg.perf=(rank.avg.perf||0)+s.perf.score;rank.avg.reviewRisk=(rank.avg.reviewRisk||0)+s.reviewRisk;
      rank.bestPol=Math.max(rank.bestPol,current.pol);row.minHealth=Math.min(row.minHealth,s.attrs.health);
      if(s.date.m===12)row.years.push(current);
      E.nextMonth(s);pending();
    }
    assert(s.over,'自然生涯终局');
    Object.values(row.byRank).forEach(r=>Object.keys(r.avg).forEach(k=>r.avg[k]=+(r.avg[k]/r.months).toFixed(2)));
    row.months=s.stats.months;row.ending=s.over.reason;row.final=snapshot(s);
    row.punishments=(s.punish||[]).length;
    row.actualAttempts=row.attempts.filter(x=>x.called).length;
    const senior=row.attempts.filter(x=>x.called&&x.lv>=7);
    assert.equal(new Set(senior.map(a=>a.lv+':'+a.year)).size,senior.length,'同级同年只竞争一次');
    assert(senior.every(a=>!a.skip&&a.vacancy==='open'&&a.seat),'高层考察必须有具体空缺且不得越级');
    row.gatesAtHigh=Object.entries(row.byRank).filter(([lv])=>Number(lv)>=6).map(([lv,r])=>({lv:Number(lv),months:r.months,eligible:r.eligible,blockers:r.blockers,bestPol:r.bestPol}));
    return row;
  } finally {PR.tryPromote=realTry;}
}
function summarize(rows) {
  const n=rows.length,reach=Array.from({length:12},(_,lv)=>({lv,count:rows.filter(r=>r.maxLv>=lv).length,
    rate:+(rows.filter(r=>r.maxLv>=lv).length/n).toFixed(4)}));
  const rankAverages={};
  for(let lv=0;lv<12;lv++) {
    const items=rows.map(r=>r.byRank[lv]).filter(Boolean),total=items.reduce((n,r)=>n+r.months,0);
    if(!total)continue;
    rankAverages[lv]={months:total,eligible:items.reduce((n,r)=>n+r.eligible,0),
      blockers:items.reduce((all,r)=>{Object.keys(r.blockers).forEach(k=>all[k]=(all[k]||0)+r.blockers[k]);return all;},{}),
      avg:Object.fromEntries([...keys,'perf','reviewRisk'].map(k=>[k,+(items.reduce((n,r)=>n+r.avg[k]*r.months,0)/total).toFixed(2)]))};
  }
  return {games:n,reach,rankAverages,retired:rows.filter(r=>r.ending==='retire').length,
    avgPol:+(rows.reduce((n,r)=>n+r.final.pol,0)/n).toFixed(1),
    missedPromotionOffers:rows.reduce((n,r)=>n+r.missedPromotionOffers,0)};
}
const result=args.resume==='1'&&args.out&&fs.existsSync(args.out)?JSON.parse(fs.readFileSync(args.out,'utf8')):
  {revision:require('child_process').execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),
    runtimeHash,sourceFiles,config:config||'default',seeds,modes,rows:[],summary:{}};
assert.deepStrictEqual(result.seeds,seeds,'恢复时种子清单保持一致');
assert.deepStrictEqual(result.config,config||'default','恢复时配置保持一致');
assert.equal(result.runtimeHash,runtimeHash,'恢复时运行时代码必须保持一致，避免混合不同版本的生涯结果');
for(const mode of modes) {
  for(const seed of seeds) {
    if(result.rows.some(r=>r.seed===seed&&r.mode===mode))continue;
    const row=run(seed,mode);result.rows.push(row);
    console.log(JSON.stringify({seed,mode,maxLv:row.maxLv,pol:+row.final.pol.toFixed(1),months:row.months,projects:row.projects}));
    if(args.out)fs.writeFileSync(args.out,JSON.stringify(result,null,2));
  }
  result.summary[mode]=summarize(result.rows.filter(r=>r.mode===mode));
}
if(args.out)fs.writeFileSync(args.out,JSON.stringify(result,null,2));
console.log(JSON.stringify(result.summary,null,2));
