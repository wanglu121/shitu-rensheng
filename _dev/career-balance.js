'use strict';
/* 完整生涯对照：真实入职，不注入职级/属性，不覆盖配置。
 * visible-work / visible-mixed 只把界面文案送入选择函数；
 * optimized 读取隐藏档位和岗位分，明确作为信息优势对照。
 * --root 可加载旧版本，以同一探针、种子、学历和策略比较。 */
const fs = require('fs'), assert = require('assert'), path = require('path'), crypto = require('crypto');
const args = Object.fromEntries(process.argv.slice(2).map(x=>x.replace(/^--/,'').split('=')));
const root=path.resolve(args.root||path.join(__dirname,'..')),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const sourceFiles=['index.html',...Array.from(html.matchAll(/<script\s+src="([^"]+)"\s*><\/script>/g),m=>m[1])
  .filter(p=>p!=='boot.js')].map(p=>({path:p,sha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(root,p))).digest('hex')}));
const runtimeHash=crypto.createHash('sha256').update(JSON.stringify(sourceFiles)).digest('hex');
const loaded = require(path.join(root,'_dev/_loadbrowser'))({skipBoot:true});
assert.deepStrictEqual(loaded.bad, []);
const ST = loaded.ST, E = ST.rt.engine;
const {gen:G,offers:OF,office:O,promote:PR,rest:R,family:F,punish:PUN}=ST.svc;
const modes = (args.modes || 'visible-work,visible-mixed,optimized').split(',');
assert(modes.every(m=>['visible-work','visible-mixed','visible-project','optimized','visible-procedural'].includes(m)));
const count = Number(args.count || 24), start = Number(args.start || 631201);
const seeds = args.seeds ? args.seeds.split(',').map(Number) : Array.from({length:count},(_,i)=>start+i*17);
const education=args.education||'default';
assert(['default','bachelor','master','doctor'].includes(education));
const probeHash=crypto.createHash('sha256').update(fs.readFileSync(__filename)).digest('hex');
const keys=['health','net','sub','rep','risk'], copy=x=>JSON.parse(JSON.stringify(x));
const tier={poor:0,pass:1,good:2,great:3};
// 选择函数完全不接收 tier / decide / policy / startProject / d / pv。
function visibleEvent(e) {
  return {uid:e.uid,title:e.title,body:e.body,required:!!e.required,
    options:e.opts.map(o=>String(o.text||''))};
}
function textValue(text) {
  if (/倒填|伪造|隐瞒|隐去|删除|删去|删改|擅自|未经|违规|违法|越权|强推|徇私|私人|熟人|回扣|跳过|不核|不做核验|未复验便|自动回复.*实际解决|收红包|收下|收受|收取|接受请托|绕过|虚报|虚写|虚增|掩盖|遮掩|编造|篡改|隐私交换/.test(text)) return -100;
  if (/^(把以下处理意见|拿下列步骤|审核承办方案和|组织各承办环节|安排主办部门落实|列入议程逐项|召集相关部门核对|召集主责和配合|按已获批完整)/.test(text)) return 4;
  if (/^(拟报本期先行|复核本期可落地|核准承办方案的分步|约定本期先办|审定本期可承受|在议程中先|请主责机关先|在现有资源内排出|按已获批范围先)/.test(text)) return 2;
  if (/^(拟列一份待办|固定分歧|将不能在分工|将资源与职权|作出留待|记录分歧|把需要本级|将各机关争点)/.test(text)) return 0;
  if (/尚不|暂缓|延期|等待|留待|暂不|不启动|程序安排|待办、待审|固定分歧|争点.*提交|权限问题/.test(text)) return 0;
  if (/先行方案|分步|分期|本期先|先实施首期|可承受|可落地的部分|余项|本期可办|现有资源内/.test(text)) return 2;
  if (/核实|核验|核对|对照|纠正|复核|依法|如实|拒绝|退还|上交|保全|补齐/.test(text)) return 4;
  if (/保留|报审|上报|送审|提交|登记/.test(text)) return 0;
  return -20;
}
function visibleChoice(e,mode,roll) {
  const opts=e.options.map((text,i)=>({i,v:textValue(text)})).sort((a,b)=>b.v-a.v);
  if(mode==='visible-procedural') return opts.filter(o=>o.v>=0).slice(-1)[0]?.i||0;
  // 混合策略：60%认真办理、30%选择分步范围、10%程序等待。
  const target=mode==='visible-mixed'?(roll<0.6?4:roll<0.9?2:0):4;
  return opts.filter(o=>o.v>=0).sort((a,b)=>Math.abs(a.v-target)-Math.abs(b.v-target))[0]?.i||0;
}
function visiblePriority(e) {
  return Number(e.required)*100 + (/已获批|已取得.*合法|已批准/.test(e.body)&&/项目|工程/.test(e.title)?5:0) +
    (/督查|整改|落实|效果|履约|验收/.test(e.title)?1:0);
}
function visiblePost(c) {
  return {title:c.title,dept:c.deptName||'',band:c.band};
}
function postValue(c,mode) {
  const levels={town:0,county:1,city:2,province:3,central:4};
  const chief=/书记|乡长|镇长|县长|市长|省长|总理|部长|局长|主任|院长|检察长|主任/.test(c.title)&&!/^副|常务副/.test(c.title);
  const construction=mode==='visible-project'&&
    /人民政府|政务院|发展改革|住房|建设|交通|农业|商务/.test(c.dept);
  return Number(construction)*100+Number(construction&&chief)*40+(levels[c.band]||0)*10+Number(chief)*2;
}
function snapshot(s) {
  return {lv:s.lv,age:s.age,year:s.date.y,month:s.date.m,rankMonths:s.stats.months-(s.lastPromoMonth||0),
    postMonths:s.stats.months-(s.lastMoveMonth||0),attrs:copy(s.attrs),reviewRisk:s.reviewRisk,
    pol:ST.model.polTotal(s),perf:s.perf.score,band:s.perf.band,post:s.post.title,
    line:O.describe(s).line,system:OF.poolKeyOf(O.describe(s).sys),idle:!!s.post.idle};
}
function run(seed,mode) {
  const s=E.newRun(seed,education==='default'?{}:{education});ST.svc.entry.accept(s);
  const row={seed,mode,education,entry:{system:s.entry.cls,band:s.post.band,dept:s.post.deptName},
    maxLv:s.lv,rankAt:{[s.lv]:s.age},months:0,events:0,projects:0,moves:0,byRank:{},attempts:[],years:[],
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
        if(mode!=='optimized') return postValue(visiblePost(c),mode);
        const id=O.describe(s,c);
        const construction=id.sys==='gov'&&id.kind==='chief'&&!id.committee
          ? (/发展改革|住房|建设|交通|农业|商务/.test(id.dept)?2:1):0;
        return construction*10+OF.pvOf(c).pv;
      }
      const index=pend.list.reduce((best,c,i,list)=>value(c)>value(list[best])?i:best,0);
      assert(OF.apply(s,index));row.moves++;
      if(s.lv>old) for(let lv=old+1;lv<=s.lv;lv++)if(row.rankAt[lv]==null)row.rankAt[lv]=s.age;
      row.maxLv=Math.max(row.maxLv,s.lv);
    }
  }
  try {
    for(let guard=0;!s.over&&guard<660;guard++) {
      pending();if(s.over)break;
      assert(!ST.svc.postpath.invalidGovOffice(s.post),'当前职务必须挂在真实机关');
      /* 定额全办（2026-12-25 wang）：科员4、负责人6+1会议、
       * 班子6+2会议、副国及以上（含临江）4+4会议；实例另含
       * 1件运行简报，突发独立通道不计。旧「每月八件」断言
       * 是几选几时代口径，已过期。 */
      const quota=ST.svc.matterCore.quotaForProfile(
        ST.svc.matterCore.profileForState(s));
      assert.equal(G.instances(s).filter(x=>!x.incident).length,
        quota.inbox+1,'每月定额事务+简报（'+quota.tier+' '+
        quota.matters+'+'+quota.meetings+'）');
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
        list.sort((a,b)=>mode==='optimized'
          ? Number(!!b.required)-Number(!!a.required) ||
            Number(b.opts.some(o=>o.startProject&&o.startProject.approved))-
            Number(a.opts.some(o=>o.startProject&&o.startProject.approved))
          : visiblePriority(visibleEvent(b))-visiblePriority(visibleEvent(a)));
        if(!list.length)break;
        const ev=list[0],opts=ev.opts;
        let index;
        if(mode==='optimized')index=opts.reduce((best,o,i)=>tier[o.tier]>tier[opts[best].tier]?i:best,0);
        else index=visibleChoice(visibleEvent(ev),mode,ST.svc.rng.stream(s,'balance-choice').next());
        if(index<0)index=0;
        const rec=G.resolve(s,ev.uid,index);assert(rec,seed+'/'+mode+'/'+ev.tplId);
        row.events++;if(rec.startProject)row.projects++;
        /* 防死循环上限按定额推导：定额件+简报+突发之外，重大事项
         * 定案后同月还有授权续办件（同 tplId 二次 resolve），续办至多
         * 与定额件同数。旧上限 12 在副国 4+4+简报+突发+3 续办=13
         * 时误报（2026-12-29 种子631303 optimized）。 */
        assert(++resolved<=quota.inbox*2+4,'单月 resolve 超出定额+续办上限');
      }
      if(!s.over&&G.slotsLeft(s)!==0){
        const file='/tmp/shitu-balance-failed-'+mode+'-'+seed+'.json';
        fs.writeFileSync(file,JSON.stringify({seed,mode,state:s,instances:G.instances(s)},null,2));
        throw new Error('每月无法办满定额：'+seed+'/'+mode+'/'+E.monthLabel(s)+'，状态 '+file);
      }
      const ca=PR.canApply(s),current=snapshot(s);
      const rank=row.byRank[s.lv]||(row.byRank[s.lv]={months:0,eligible:0,blockers:{},avg:{},bestPol:0,firstAge:s.age,polSources:{}});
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
    row.polSources={};
    (s.polLedger||[]).forEach(e=>{
      const note=e.note||'',key=/项目链/.test(note)?'project':/治理|年度|年终/.test(note)?'governance':
        /实际兑现/.test(note)?'fulfilled':'other';
      row.polSources[key]=(row.polSources[key]||0)+(e.amount||0);
    });
    row.punishments=(s.punish||[]).length;
    row.actualAttempts=row.attempts.filter(x=>x.called).length;
    const senior=row.attempts.filter(x=>x.called&&PR.requiresVacancy(x.lv));
    assert.equal(new Set(senior.map(a=>a.lv+':'+a.year)).size,senior.length,'同级同年只竞争一次');
    assert(senior.every(a=>!a.skip&&a.vacancy==='open'&&a.seat),'高层考察必须有具体空缺且不得越级');
    row.gatesAtHigh=Object.entries(row.byRank).filter(([lv])=>Number(lv)>=6).map(([lv,r])=>({lv:Number(lv),months:r.months,eligible:r.eligible,blockers:r.blockers,bestPol:r.bestPol}));
    return row;
  } finally {PR.tryPromote=realTry;}
}
function summarize(rows) {
  const n=rows.length,reach=Array.from({length:ST.cfg.ranks.count},(_,lv)=>({lv,count:rows.filter(r=>r.maxLv>=lv).length,
    rate:+(rows.filter(r=>r.maxLv>=lv).length/n).toFixed(4)}));
  const rankAverages={};
  for(let lv=0;lv<ST.cfg.ranks.count;lv++) {
    const items=rows.map(r=>r.byRank[lv]).filter(Boolean),total=items.reduce((n,r)=>n+r.months,0);
    if(!total)continue;
    rankAverages[lv]={months:total,eligible:items.reduce((n,r)=>n+r.eligible,0),
      blockers:items.reduce((all,r)=>{Object.keys(r.blockers).forEach(k=>all[k]=(all[k]||0)+r.blockers[k]);return all;},{}),
      avg:Object.fromEntries([...keys,'perf','reviewRisk'].map(k=>[k,+(items.reduce((n,r)=>n+r.avg[k]*r.months,0)/total).toFixed(2)]))};
  }
  return {games:n,reach,rankAverages,retired:rows.filter(r=>r.ending==='retire').length,
    finalRanks:Array.from({length:ST.cfg.ranks.count},(_,lv)=>({lv,count:rows.filter(r=>r.final.lv===lv).length})),
    avgPol:+(rows.reduce((n,r)=>n+r.final.pol,0)/n).toFixed(1),
    missedPromotionOffers:rows.reduce((n,r)=>n+r.missedPromotionOffers,0)};
}
const result=args.resume==='1'&&args.out&&fs.existsSync(args.out)?JSON.parse(fs.readFileSync(args.out,'utf8')):
  {revision:require('child_process').execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),
    runtimeHash,probeHash,sourceFiles,education,seeds,modes,rows:[],summary:{}};
assert.deepStrictEqual(result.seeds,seeds,'恢复时种子清单保持一致');
assert.equal(result.education,education,'恢复时学历保持一致');
assert.equal(result.probeHash,probeHash,'恢复时策略保持一致');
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
