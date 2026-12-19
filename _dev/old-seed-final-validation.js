'use strict';
/* 旧种子收尾治理验收：36线36个月 + 四策略 + 9岗位 + 字数/框架词扫描。
 * 用法：node _dev/all-lines-review.js > /tmp/all-lines.json */
const load = require('./_loadall');
const ST = load();
const MC = ST.svc.matterCore;
const LINES = {
  mca:{name:'民政',chief:'局长',sys:'gov',county:'临湖县民政局'},
  justice:{name:'司法',chief:'局长',sys:'gov',county:'临湖县司法局'},
  fin:{name:'财政',chief:'局长',sys:'gov',county:'临湖县财政局'},
  org:{name:'组织部',chief:'部长',sys:'party',county:'临湖县委组织部'},
  prop:{name:'宣传部',chief:'部长',sys:'party',county:'临湖县委宣传部'},
  polaff:{name:'政法委员会',chief:'书记',sys:'party',county:'临湖县委政法委员会'},
  superv:{name:'纪律委员会/监察院',chief:'书记',sys:'disc',county:'临湖县纪律检查委员会'},
  office:{name:'委员会办公厅（室）',chief:'主任',sys:'party',county:'临湖县委员会办公室'},
  gov:{name:'政府综合',chief:'县长',sys:'gov',county:'临湖县人民政府'},
  govOffice:{name:'政府办公厅（室）',chief:'主任',sys:'gov',county:'临湖县人民政府办公室'},
  dev:{name:'发展改革',chief:'主任',sys:'gov',county:'临湖县发展改革委员会'},
  tech:{name:'技术发展',chief:'局长',sys:'gov',county:'临湖县技术发展局'},
  fsr:{name:'金融资产监督管理',chief:'局长',sys:'gov',county:'临湖县金融资产监督管理局'},
  tax:{name:'税务',chief:'局长',sys:'gov',county:'临湖县税务局'},
  tobacco:{name:'烟草专卖',chief:'局长',sys:'gov',county:'临湖县烟草专卖局'},
  health:{name:'卫生健康',chief:'主任',sys:'gov',county:'临湖县卫生健康委员会'},
  hrss:{name:'人力资源和社会保障',chief:'局长',sys:'gov',county:'临湖县人力资源和社会保障局'},
  pub:{name:'公安',chief:'局长',sys:'police',county:'临湖县公安局'},
  culture:{name:'文化和旅游',chief:'局长',sys:'gov',county:'临湖县文化和旅游局'},
  mem:{name:'应急管理',chief:'局长',sys:'gov',county:'临湖县应急管理局'},
  housing:{name:'住房和城乡建设',chief:'局长',sys:'gov',county:'临湖县住房和城乡建设局'},
  transport:{name:'交通运输',chief:'局长',sys:'gov',county:'临湖县交通运输局'},
  agri:{name:'农业农村',chief:'局长',sys:'gov',county:'临湖县农业农村局'},
  court:{name:'法院',chief:'院长',sys:'court',county:'临湖县人民法院'},
  proc:{name:'检察院',chief:'检察长',sys:'procuratorate',county:'临湖县人民检察院'},
  cyber:{name:'网信',chief:'主任',sys:'party',county:'临湖县委网信办'},
  edu:{name:'教育和体育',chief:'局长',sys:'gov',county:'临湖县教育和体育局'},
  audit:{name:'审计',chief:'局长',sys:'gov',county:'临湖县审计局'},
  water:{name:'水利',chief:'局长',sys:'gov',county:'临湖县水利局'},
  united:{name:'统一战线工作部',chief:'部长',sys:'party',county:'临湖县委统一战线工作部'},
  policy:{name:'政策研究室',chief:'主任',sys:'party',county:'临湖县委政策研究室'},
  power:{name:'电网',chief:'经理',sys:'gov',county:'临湖县供电公司'},
  data:{name:'数据统计',chief:'局长',sys:'gov',county:'临湖县数据统计局'},
  natres:{name:'自然资源',chief:'局长',sys:'gov',county:'临湖县自然资源局'},
  mee:{name:'生态环境',chief:'局长',sys:'gov',county:'临湖县生态环境局'},
  npc:{name:'民众代表大会',chief:'主任',sys:'peoplecongress',county:'临湖县民众代表大会常务委员会'}
};
const NINE = [
  ['乡镇科员',{band:'town',kind:'staff',title:'科员',deptName:'青山镇人民政府',sys:'gov',org:{top:'青山镇人民政府',band:'town'}}],
  ['街道办主任',{band:'county',kind:'chief',title:'主任',deptName:'望岳街道办事处',sys:'gov',platformType:'street',org:{top:'望岳街道办事处',band:'county'}}],
  ['县民政局长',{band:'county',kind:'chief',title:'局长',deptName:'临湖县民政局',sys:'gov',org:{top:'临湖县民政局',band:'county'}}],
  ['县财政局长',{band:'county',kind:'chief',title:'局长',deptName:'临湖县财政局',sys:'gov',org:{top:'临湖县财政局',band:'county'}}],
  ['县司法局长',{band:'county',kind:'chief',title:'局长',deptName:'临湖县司法局',sys:'gov',org:{top:'临湖县司法局',band:'county'}}],
  ['县长',{band:'county',kind:'chief',title:'县长',deptName:'临湖县人民政府',sys:'gov',org:{top:'临湖县人民政府',band:'county'}}],
  ['市财政局长',{band:'city',kind:'chief',title:'局长',deptName:'安平市财政局',sys:'gov',org:{top:'安平市财政局',band:'city'}}],
  ['省财政厅处长',{band:'province',kind:'inner',title:'处长',deptName:'河东省财政厅',sys:'gov',org:{top:'河东省财政厅',mid:'预算处',band:'province'}}],
  ['财政部处长',{band:'central',kind:'inner',title:'处长',deptName:'财政部',sys:'gov',org:{top:'财政部',mid:'预算司',band:'central'}}]
];
function pct(n,d){return d?Math.round(n/d*1000)/10:0;}
const projNames={}; // projectName -> line
Object.entries(MC.LINE_PROFILES).forEach(([line,lp])=>lp.projects.forEach(p=>{projNames[p.name]=line;}));
function runPost(name,post,months,strategy='robust',sampleMonths=0){
  const s={seed:20261218,date:{y:2027,m:3},attrs:{},cvLog:[],post:JSON.parse(JSON.stringify(post))};
  MC.init(s);s.core2.month=1;
  const rows=[],briefings=[],samples=[];
  for(let month=1;month<=months;month++){
    ST.svc.gen.monthly(s);
    const initial=ST.svc.gen.instances(s);
    initial.filter(i=>!i.briefing).forEach(i=>rows.push({post:name,month,title:i.title,seedId:i.seedId,seedLine:i.seedLine,inboxSourceKind:i.inboxSourceKind,returnCount:i.returnCount||0,crossLineRole:i.adapter&&i.adapter.crossLineRole||null,coordinationRole:i.adapter&&i.adapter.coordinationRole||null,form:i.adapter&&i.adapter.form||null,body:i.body,personalOpts:i.personalOpts.map(o=>o.text)}));
    const briefing=initial.find(i=>i.briefing);
    if(briefing)briefings.push({post:name,month,title:briefing.title,body:briefing.body});
    if(month<=sampleMonths)samples.push({month,items:initial.map(i=>({title:i.title,body:i.body,personalOpts:i.personalOpts.map(o=>o.text),dispositionOpts:i.dispositionOpts.map(o=>o.text),inboxSourceKind:i.inboxSourceKind,attentionCost:i.attentionCost,briefing:!!i.briefing}))});
    for(let guard=0;guard<30;guard++){
      const open=ST.svc.gen.instances(s).filter(i=>!i.done);if(!open.length)break;
      const ins=open[0];let idx=-1;
      if(ins.briefing)idx=0;
      else if(ins.personalAvailable)idx=ins.opts.findIndex(o=>o.personal&&o.decide===strategy);
      if(idx<0)idx=ins.opts.findIndex(o=>o.core2Disposition===(strategy==='delay'?'defer-observe':strategy==='aggressive'?'push-downward':'delegate-deputy'));
      if(idx<0)idx=ins.opts.findIndex(o=>o.core2Disposition);
      if(idx<0)idx=ins.opts.findIndex(o=>o.available!==false);
      const rec=ST.svc.gen.resolve(s,ins.uid,idx);
      if(!rec)throw new Error(name+' month '+month+' resolve failed '+ins.title);
    }
    if(month<months){MC.advanceMonth(s.core2,s.seed);s.date.m++;if(s.date.m>12){s.date.m=1;s.date.y++;}}
  }
  return {name,profile:MC.profileForState(s),rows,briefings,samples,ledgers:{...s.core2.ledgers},perfHistory:s.core2.perfHistory.slice(),
    projects:s.core2.projects.map(p=>({id:p.id,name:p.name,line:p.line,band:p.band,status:p.status,progress:Math.round(p.progress),quality:Math.round(p.quality),completedMonth:p.completedMonth,achievementCredited:Math.round(p.achievementCredited*10)/10}))};
}
const isReturn=x=>x.returnCount>0||['disposition-return','consequence'].includes(x.inboxSourceKind);
// deterministic random 3 lines for display sampling (seeded LCG)
let rngState=20261219;const rnd=()=>{rngState=(rngState*1103515245+12345)%2147483648;return rngState/2147483648;};
const keys=Object.keys(LINES);const shuffled=keys.slice();
for(let i=shuffled.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}
const sampleLines=shuffled.slice(0,3);
const out={sampleLines,lines:{},nine:null};
for(const line of (process.argv[2]?[process.argv[2]]:keys)){
  const c=LINES[line];
  const post={band:'county',kind:'chief',title:c.chief,deptName:c.county,sys:c.sys,org:{top:c.county,band:'county'}};
  const r=runPost('县'+c.name+c.chief,post,36,'robust',sampleLines.includes(line)?2:0);
  const rows=r.rows;
  const curatedIds=new Set(MC.lineMatters(line).map(m=>m.id).concat(line==='mca'?MC.mcaMatters.map(m=>m.id):[]));
  const groups={};rows.forEach(x=>{const k=x.personalOpts.join('|');groups[k]=(groups[k]||0)+1;});
  const contam=r.briefings.filter(b=>Object.entries(projNames).some(([pn,pl])=>pl!==line&&b.body.includes(pn))).length;
  const strat={};
  for(const st of (process.env.LEAN?[]:['robust','aggressive','harmonious','delay'])){
    const t=MC.runLineTerm(line,st,20261218,36);
    strat[st]={achievement:Math.round(t.ledgers.achievement*10)/10,risk:Math.round(t.ledgers.risk),
      projects:t.projects.map(p=>({name:p.name,status:p.status,progress:p.progress,completedMonth:p.completedMonth,credited:Math.round(p.achievementCredited*10)/10}))};
  }
  out.lines[line]={name:c.name,profileLine:r.profile.line,profileId:r.profile.id,attention:r.profile.attention,inboxSize:r.profile.inboxSize,
    inbox:rows.length,fresh:rows.filter(x=>x.inboxSourceKind==='fresh-seed').length,
    returns:rows.filter(isReturn).length,returnPct:pct(rows.filter(isReturn).length,rows.length),
    curated:rows.filter(x=>curatedIds.has(x.seedId)).length,curatedPct:pct(rows.filter(x=>curatedIds.has(x.seedId)).length,rows.length),
    ownLine:rows.filter(x=>x.seedLine===line).length,ownPct:pct(rows.filter(x=>x.seedLine===line).length,rows.length),
    crossLine:rows.filter(x=>x.crossLineRole).length,crossPct:pct(rows.filter(x=>x.crossLineRole).length,rows.length),
    noFrame:rows.filter(x=>x.seedLine&&x.seedLine!==line&&!x.crossLineRole&&!x.coordinationRole).length,
    briefingContam:contam,briefings:r.briefings.length,
    uniqueSeeds:new Set(rows.map(x=>x.seedId)).size,
    optRepeatPct:pct(Object.values(groups).filter(n=>n>=3).reduce((a,b)=>a+b,0),rows.length),
    emptyMonths:36-new Set(rows.map(x=>x.month)).size,
    legacyFresh:rows.filter(x=>x.inboxSourceKind==='fresh-seed'&&!curatedIds.has(x.seedId)).length,
    legacyFreshPct:pct(rows.filter(x=>x.inboxSourceKind==='fresh-seed'&&!curatedIds.has(x.seedId)).length,rows.length),
    genericSkeleton:rows.filter(x=>/资金方|施工方|索赔函|窝工|社会资本方|变更签证|停待损失|协同单位问衔接|受益群众代表第二次|演示数据顶了实测|测算与实际两张皮/.test(x.title+x.body)).length,
    bodyAvg:Math.round(rows.reduce((a,x)=>a+x.body.length,0)/rows.length),
    bodyP90:rows.map(x=>x.body.length).sort((a,b)=>a-b)[Math.floor(rows.length*0.9)],
    optAvg:Math.round(rows.flatMap(x=>x.personalOpts).reduce((a,o)=>a+o.length,0)/rows.flatMap(x=>x.personalOpts).length),
    optP90:rows.flatMap(x=>x.personalOpts).map(o=>o.length).sort((a,b)=>a-b)[Math.floor(rows.flatMap(x=>x.personalOpts).length*0.9)],
    frameworkHits:rows.filter(x=>/本级主官|本线|本座位|决策门槛|可用资源是|评价看|保什么、压什么/.test(x.title+x.body+x.personalOpts.join(''))).length,
    frameworkHitsBriefing:r.briefings.filter(b=>/本级主官|本线|本座位|决策门槛|可用资源是|评价看|保什么、压什么/.test(b.title+b.body)).length,
    achievementReal:Math.round(r.ledgers.achievement*10)/10,perfHistory:r.perfHistory,
    projectsReal:r.projects.filter(p=>p.line===line),
    strategies:strat,samples:r.samples,
    legacyRows:rows.filter(x=>x.inboxSourceKind==='fresh-seed'&&!curatedIds.has(x.seedId)).map(x=>({line,month:x.month,title:x.title,body:x.body,personalOpts:x.personalOpts,seedId:x.seedId,seedLine:x.seedLine,crossLineRole:x.crossLineRole,coordinationRole:x.coordinationRole,form:x.form})),curatedRows:rows.filter(x=>curatedIds.has(x.seedId)&&x.inboxSourceKind==='fresh-seed').map(x=>({line,month:x.month,title:x.title,body:x.body,personalOpts:x.personalOpts,form:x.form}))};
  console.error('done',line);
}

// ---- 旧种子骨架/模板句聚合 ----
function skeletonSig(x){
  const o=x.title.split('：')[0];
  let t=x.personalOpts.join('|');
  if(o)t=t.split(o).join('X');
  t=t.replace(/本月底前|下月上会前|本月内/g,'DL');
  t=t.replace(/，先解[^|]*/g,'，先解S');
  t=t.replace(/与[^|，]{2,14}分担/g,'与P分担');
  t=t.replace(/限[^|，]{2,14}?(?=DL|整改)/g,'限P');
  t=t.replace(/督促[^|，]{2,14}自查/g,'督促P自查');
  t=t.replace(/谈话函询[^|]*/g,'谈话函询P');
  return t;
}
const legacyAll=Object.values(out.lines).flatMap(l=>l.legacyRows||[]);
const sigCount={};legacyAll.forEach(x=>{const k=skeletonSig(x);sigCount[k]=(sigCount[k]||0)+1;});
const sigSorted=Object.entries(sigCount).sort((a,b)=>b[1]-a[1]);
const bodyPhrases=['说事情已经办完','先算完成、以后再补','你会怎么选','承办单位建议','期限本月底前','已经不是单个个案'];
const phraseStats={};
for(const ph of bodyPhrases){
  const hits=legacyAll.filter(x=>x.body.includes(ph));
  phraseStats[ph]={count:hits.length,lines:new Set(hits.map(x=>x.line)).size};
}
// 正文模板句：去掉具体名词后按句式骨架计数（取含模板标记的句子，数字/专名粗略归一）
const sentCount={};
legacyAll.forEach(x=>{x.body.split('。').forEach(sent=>{const t=sent.trim();if(t.length>=8)sentCount[t]=(sentCount[t]||0)+1;});});
const sentSorted=Object.entries(sentCount).filter(([,n])=>n>=5).sort((a,b)=>b[1]-a[1]).slice(0,20);
const formCount={};legacyAll.forEach(x=>{formCount[x.form||'unknown']=(formCount[x.form||'unknown']||0)+1;});
const curatedAll=Object.values(out.lines).flatMap(l=>l.curatedRows||[]);
const tailCount={};curatedAll.forEach(x=>x.personalOpts.forEach(o=>{const idx=o.lastIndexOf('，');const tail=idx>=0?o.slice(idx):o;tailCount[tail]=(tailCount[tail]||0)+1;}));
const tailSorted=Object.entries(tailCount).sort((a,b)=>b[1]-a[1]);
const curatedSent={};curatedAll.forEach(x=>{x.body.split('。').forEach(sent=>{const t=sent.trim();if(t.length>=8)curatedSent[t]=(curatedSent[t]||0)+1;});});
out.legacy={total:legacyAll.length,
  formDist:Object.fromEntries(Object.entries(formCount).sort((a,b)=>b[1]-a[1]).map(([k,n])=>[k,{count:n,pct:pct(n,legacyAll.length),pctAllInbox:pct(n,7776)}])),
  curatedTotal:curatedAll.length,curatedTailKinds:tailSorted.length,
  curatedTailTop:tailSorted.slice(0,10).map(([k,n])=>({tail:k,count:n})),
  curatedSentTop:Object.entries(curatedSent).filter(([,n])=>n>=5).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([k,n])=>({sent:k,count:n})),
  lawLines:Object.fromEntries(['court','proc','superv'].filter(l=>out.lines[l]).map(l=>[l,{legacy:(out.lines[l].legacyRows||[]).length,
    forms:Object.fromEntries(Object.entries((out.lines[l].legacyRows||[]).reduce((m,x)=>{m[x.form]=(m[x.form]||0)+1;return m;},{})).sort((a,b)=>b[1]-a[1])),
    samples:(out.lines[l].legacyRows||[]).slice(0,4)}])),
  skeletonKinds:sigSorted.length,
  topSkeleton:sigSorted.slice(0,8).map(([k,n])=>({sig:k,count:n,pct:pct(n,legacyAll.length)})),
  topSkeletonPct:sigSorted.length?pct(sigSorted[0][1],legacyAll.length):0,
  phraseStats,sentTop:sentSorted.map(([k,n])=>({sent:k,count:n})),
  genericByLine:Object.fromEntries(Object.entries(out.lines).filter(([,l])=>l.genericSkeleton>0).map(([k,l])=>[k,l.genericSkeleton])),
  samplesByLine:Object.fromEntries(Object.entries(out.lines).map(([k,l])=>[k,(l.legacyRows||[]).slice(0,3)]))};

const nineRuns=process.env.LEAN?[]:NINE.map(([name,post])=>runPost(name,post,6));
const nineRows=nineRuns.flatMap(r=>r.rows),nineBriefings=nineRuns.flatMap(r=>r.briefings);
out.nine={inbox:nineRows.length,fresh:nineRows.filter(x=>x.inboxSourceKind==='fresh-seed').length,
  returns:nineRows.filter(isReturn).length,returnPct:pct(nineRows.filter(isReturn).length,nineRows.length),
  briefingContam:nineBriefings.filter(b=>b.post!=='县民政局长'&&/本线项目：[^。]*(养老照护体系|救助精准化|社区治理规则)/.test(b.body)).length,
  territorialNoFrame:nineRows.filter(x=>['乡镇科员','街道办主任','县长'].includes(x.post)&&x.seedLine&&x.seedLine!=='gov'&&!x.coordinationRole&&!x.crossLineRole).length,
  byPost:Object.fromEntries(nineRuns.map(r=>[r.name,{inbox:r.rows.length,fresh:r.rows.filter(x=>x.inboxSourceKind==='fresh-seed').length,returns:r.rows.filter(isReturn).length}]))};
console.log(JSON.stringify(out));
