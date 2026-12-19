'use strict';
/* 三条线验收：真实收件箱36个月、四策略、盲测代理、9岗位复审、层级/座位变换。
 * 用法：node _dev/three-lines-validation.js [--json] [--write-samples] */
const fs = require('fs');
const path = require('path');
const load = require('./_loadall');
const ST = load();
const MC = ST.svc.matterCore;
const POSTS = {
  mca: ['县民政局长', { band:'county', kind:'chief', title:'局长', deptName:'临湖县民政局', sys:'gov', org:{top:'临湖县民政局',band:'county'} }],
  justice: ['县司法局长', { band:'county', kind:'chief', title:'局长', deptName:'临湖县司法局', sys:'gov', org:{top:'临湖县司法局',band:'county'} }],
  fin: ['县财政局长', { band:'county', kind:'chief', title:'局长', deptName:'临湖县财政局', sys:'gov', org:{top:'临湖县财政局',band:'county'} }]
};
const NINE = [
  ['乡镇科员',{band:'town',kind:'staff',title:'科员',deptName:'青山镇人民政府',sys:'gov',org:{top:'青山镇人民政府',band:'town'}}],
  ['街道办主任',{band:'county',kind:'chief',title:'主任',deptName:'望岳街道办事处',sys:'gov',platformType:'street',org:{top:'望岳街道办事处',band:'county'}}],
  POSTS.mca, POSTS.fin, POSTS.justice,
  ['县长',{band:'county',kind:'chief',title:'县长',deptName:'临湖县人民政府',sys:'gov',org:{top:'临湖县人民政府',band:'county'}}],
  ['市财政局长',{band:'city',kind:'chief',title:'局长',deptName:'安平市财政局',sys:'gov',org:{top:'安平市财政局',band:'city'}}],
  ['省财政厅处长',{band:'province',kind:'inner',title:'处长',deptName:'河东省财政厅',sys:'gov',org:{top:'河东省财政厅',mid:'预算处',band:'province'}}],
  ['财政部处长',{band:'central',kind:'inner',title:'处长',deptName:'财政部',sys:'gov',org:{top:'财政部',mid:'预算司',band:'central'}}]
];
function pct(n,d){return d?Math.round(n/d*1000)/10:0;}
function runPost(name,post,months,strategy='robust'){
  const s={seed:20261218,date:{y:2027,m:3},attrs:{},cvLog:[],post:JSON.parse(JSON.stringify(post))};
  MC.init(s);s.core2.month=1;
  const rows=[],briefings=[],samples=[];
  for(let month=1;month<=months;month++){
    ST.svc.gen.monthly(s);
    const initial=ST.svc.gen.instances(s);
    initial.filter(i=>!i.briefing).forEach(i=>rows.push({post:name,month,title:i.title,body:i.body,seedId:i.seedId,seedLine:i.seedLine,matterId:i.matterId,inboxSourceKind:i.inboxSourceKind,returnCount:i.returnCount||0,crossLineRole:i.adapter&&i.adapter.crossLineRole||null,coordinationRole:i.adapter&&i.adapter.coordinationRole||null,personalOpts:i.personalOpts.map(o=>o.text),dispositionOpts:i.dispositionOpts.map(o=>o.text)}));
    const briefing=initial.find(i=>i.briefing);
    if(briefing)briefings.push({post:name,month,title:briefing.title,body:briefing.body});
    if(month<=3)samples.push({month,items:initial.map(i=>({title:i.title,body:i.body,personalOpts:i.personalOpts.map(o=>o.text),dispositionOpts:i.dispositionOpts.map(o=>o.text),inboxSourceKind:i.inboxSourceKind,attentionCost:i.attentionCost,briefing:!!i.briefing}))});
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
  return {name,profile:MC.profileForState(s),rows,briefings,samples,ledgers:{...s.core2.ledgers},perfHistory:s.core2.perfHistory.slice(),projects:s.core2.projects.map(p=>({id:p.id,name:p.name,line:p.line,band:p.band,status:p.status,progress:Math.round(p.progress),quality:Math.round(p.quality),debt:Math.round(p.debt),legitimacy:Math.round(p.legitimacy),support:Math.round(p.support),risk:Math.round(p.risk),responsibility:p.responsibility,achievementCredited:p.achievementCredited})),achievementLedger:s.core2.achievementLedger.slice()};
}
function summarizeRun(r,line){
  const rows=r.rows, isReturn=x=>x.returnCount>0||['disposition-return','consequence'].includes(x.inboxSourceKind);
  const groups={};rows.forEach(x=>{const k=x.personalOpts.join('|');groups[k]=(groups[k]||0)+1;});
  return {post:r.name,line:line||r.profile.line,profile:r.profile.id,inbox:rows.length,months:Math.max(...rows.map(x=>x.month)),
    fresh:rows.filter(x=>x.inboxSourceKind==='fresh-seed').length,returns:rows.filter(isReturn).length,
    returnPct:pct(rows.filter(isReturn).length,rows.length),
    curated:rows.filter(x=>/^(mca|justice|fin)-/.test(x.seedId)||['care-night','relief-list','community-rule','funding','funeral-fee','veteran-post','shelter-rain','adoption-backlog'].includes(x.seedId)).length,
    curatedPct:pct(rows.filter(x=>/^(mca|justice|fin)-/.test(x.seedId)||['care-night','relief-list','community-rule','funding','funeral-fee','veteran-post','shelter-rain','adoption-backlog'].includes(x.seedId)).length,rows.length),
    ownLine:rows.filter(x=>x.seedLine===(line||r.profile.line)).length,
    crossLine:rows.filter(x=>x.crossLineRole).length,crossLinePct:pct(rows.filter(x=>x.crossLineRole).length,rows.length),
    uniqueSeeds:new Set(rows.map(x=>x.seedId)).size,seedRepeats:rows.length-new Set(rows.map(x=>x.seedId)).size,
    distinctOptionGroups:Object.keys(groups).length,
    repeatedOptionGroupPct:pct(Object.values(groups).filter(n=>n>=3).reduce((a,b)=>a+b,0),rows.length),
    emptyMonths:36-new Set(rows.map(x=>x.month)).size,
    minInboxMonth:Math.min(...Array.from({length:Math.max(...rows.map(x=>x.month))},(_,i)=>rows.filter(x=>x.month===i+1).length)),
    briefingContamination:r.briefings.filter(b=>line&&line!=='mca'&&/本线项目：[^。]*(养老照护体系|救助精准化|社区治理规则)/.test(b.body)).length,
    ledgers:Object.fromEntries(Object.entries(r.ledgers).map(([k,v])=>[k,Math.round(v*10)/10])),
    perfHistory:r.perfHistory,projects:r.projects.filter(p=>!line||p.line===line),
    achievementSources:r.achievementLedger.map(a=>({kind:a.kind,amount:a.amount,projectId:a.projectId,reason:a.reason}))};
}
const lineRuns={};const lineSummary={};
for(const [line,[name,post]] of Object.entries(POSTS)){lineRuns[line]=runPost(name,post,36);lineSummary[line]=summarizeRun(lineRuns[line],line);}
const strategies={};
for(const line of Object.keys(POSTS)){strategies[line]={};for(const strategy of ['robust','aggressive','harmonious','delay']){const r=MC.runLineTerm(line,strategy,20261218,36);strategies[line][strategy]={ledgers:Object.fromEntries(Object.entries(r.ledgers).map(([k,v])=>[k,Math.round(v*10)/10])),perfHistory:r.perfHistory,projects:r.projects,achievementSources:r.achievementLedger.map(a=>a.kind+':'+a.amount)};}}
/* 盲测代理：遮部门名/项目名后，只按权力资源、对手、红线词分类。
 * 这不是真人盲测，只验证文本里是否存在可分辨的权力形状。 */
const blindRules={
  mca:/救助|低保|养老|床位|残疾|儿童|妇女|退役|慈善|社区议事|殡葬|收养|福彩|社会组织|地名/g,
  justice:/复议|应诉|诉讼|合法性|执法监督|法律援助|调解|社区矫正|律师|公证|鉴定|规范性文件|备案审查|普法|戒毒|出所|安置帮教/g,
  fin:/预算|库款|债务|采购|绩效评价|非税|票据|转移支付|财政出资|决算|国有资产|社保基金|应急支出|补助结算/g
};
function mask(text){return String(text).replace(/民政局|司法局|财政局|民政|司法|财政|养老照护体系|救助精准化|社区治理规则|行政争议实质化解|公共法律服务均等化|社区矫正与安置帮教衔接|预算绩效与零基预算改革|政府债务风险化解|国库集中支付与采购绩效/g,'[部门]');}
const blindRows=[];
for(const [line,r] of Object.entries(lineRuns)){
  r.rows.filter(x=>x.month<=6&&x.inboxSourceKind==='fresh-seed').forEach(x=>{
    const text=mask(x.title+' '+x.body+' '+x.personalOpts.join(' '));
    const scores=Object.fromEntries(Object.entries(blindRules).map(([k,re])=>[k,(text.match(re)||[]).length]));
    const predicted=Object.entries(scores).sort((a,b)=>b[1]-a[1])[0][0];
    blindRows.push({line,predicted,correct:predicted===line,scores,title:mask(x.title)});
  });
}
const blind={total:blindRows.length,correct:blindRows.filter(x=>x.correct).length,accuracy:pct(blindRows.filter(x=>x.correct).length,blindRows.length),
  byLine:Object.fromEntries(Object.keys(POSTS).map(line=>{const xs=blindRows.filter(x=>x.line===line);return [line,{total:xs.length,correct:xs.filter(x=>x.correct).length,accuracy:pct(xs.filter(x=>x.correct).length,xs.length)}];})),
  misses:blindRows.filter(x=>!x.correct).slice(0,12)};
const nineRuns=NINE.map(([name,post])=>runPost(name,post,6));
const nineRows=nineRuns.flatMap(r=>r.rows),nineBriefings=nineRuns.flatMap(r=>r.briefings);
const isReturn=x=>x.returnCount>0||['disposition-return','consequence'].includes(x.inboxSourceKind);
const nine={inbox:nineRows.length,fresh:nineRows.filter(x=>x.inboxSourceKind==='fresh-seed').length,returns:nineRows.filter(isReturn).length,
  returnPct:pct(nineRows.filter(isReturn).length,nineRows.length),
  briefingContamination:nineBriefings.filter(b=>b.post!=='县民政局长'&&/本线项目：[^。]*(养老照护体系|救助精准化|社区治理规则)/.test(b.body)).length,
  territorialNoFrame:nineRows.filter(x=>['乡镇科员','街道办主任','县长'].includes(x.post)&&x.seedLine&&x.seedLine!=='gov'&&!x.coordinationRole&&!x.crossLineRole).length,
  byPost:Object.fromEntries(nineRuns.map(r=>[r.name,summarizeRun(r)]))};
const transformState={};MC.init(transformState);transformState.core2.month=1;
const transforms={};
for(const line of Object.keys(POSTS)){
  const seed=MC.lineMatters(line)[0];
  transforms[line]=[
    ['县主官',{line,band:'county',kind:'chief',scope:'department'}],
    ['市主官',{line,band:'city',kind:'chief',scope:'department'}],
    ['省内设',{line,band:'province',kind:'inner',scope:'inner'}],
    ['部内设',{line,band:'central',kind:'inner',scope:'inner'}],
    ['县副职',{line,band:'county',kind:'deputy',scope:'department'}],
    ['县内设',{line,band:'county',kind:'inner',scope:'inner'}],
    ['县科员',{line,band:'county',kind:'staff',scope:'staff'}]
  ].map(([label,input])=>{const r=MC.adaptSeed(transformState.core2,seed,input,{dryRun:true});return {label,title:r.spec.title,decisionObject:r.spec.context.decisionObject,firstOption:r.spec.options[0].label,projectId:r.spec.projectId};});
}
const result={lineSummary,strategies,blind,nine,transforms,
  toolboxes:Object.fromEntries(Object.entries(MC.LINE_PROFILES).map(([line,lp])=>[line,{toolbox:lp.toolbox,projects:lp.projects.map(p=>p.name),matterCount:lp.matters.length}]))};
if(process.argv.includes('--write-samples')){
  const dir=path.join(__dirname,'..','..','..','your_files');
  for(const [line,r] of Object.entries(lineRuns)){
    const lines=[`# ${r.name}前3个月真实收件箱样本`,'','真实运行时经 gen.monthly/gen.instances/gen.resolve 展示与办理；能亲自办选稳健项，注意力不足交办副职。',''];
    r.samples.forEach(m=>{lines.push(`## 第${m.month}月`,'');m.items.forEach((i,idx)=>{lines.push(`### ${idx+1}. ${i.title}`,'',i.body,'',`- 来源：${i.inboxSourceKind}；注意力：${i.attentionCost}`,'- 亲自选项：');i.personalOpts.forEach((o,j)=>lines.push(`  ${j+1}. ${o}`));if(i.dispositionOpts.length){lines.push('- 处置选项：');i.dispositionOpts.forEach((o,j)=>lines.push(`  ${j+1}. ${o}`));}lines.push('');});});
    fs.writeFileSync(path.join(dir,`three-lines-${line}-sample.md`),lines.join('\n'));
  }
}
if(process.argv.includes('--json'))console.log(JSON.stringify(result,null,2));
else{
  console.log(JSON.stringify({lineSummary,strategies,blind,nine:{inbox:nine.inbox,fresh:nine.fresh,returns:nine.returns,returnPct:nine.returnPct,briefingContamination:nine.briefingContamination,territorialNoFrame:nine.territorialNoFrame},transforms},null,2));
}
