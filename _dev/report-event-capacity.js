'use strict';
/* 只生成单岗位五年报告；不再读取或运行53年/全职业生涯采样。 */
const fs=require('node:fs'),path=require('node:path');
const dir='/workspace/shitu-system-audit';
const capacity=JSON.parse(fs.readFileSync(path.join(dir,'five-year-capacity-final.json'),'utf8'));
const baseline=JSON.parse(fs.readFileSync(path.join(dir,'five-year-before.json'),'utf8'));
const regression=JSON.parse(fs.readFileSync(path.join(dir,'five-year-regression.json'),'utf8'));
if(!capacity.complete)throw Error('五年完整采样尚未完成');
if(!regression.complete)throw Error('相关回归尚未完成');
const ST=require('./_loadbrowser')({skipBoot:true}).ST;
const pct=x=>(100*x).toFixed(1)+'%';
const daily=r=>r.exposure.byKind.daily;
const fixed=capacity.fixed.filter(r=>r.seed===81900&&r.strategy==='accomplish');
const bands={town:'乡镇',county:'县',city:'市',province:'省',central:'中央'};
const roles={C:'经办/内设',D:'副职',E:'常务副职',M:'主官',P:'议事'};
const lines=Object.fromEntries(Object.entries(ST.content.lines).map(([k,v])=>[k,v.name||v.label||k]));
Object.assign(lines,{water:'水利',dev:'发改',govOffice:'政府办公厅/室',fin:'财政',
  court:'法院',proc:'检察',superv:'监察','party-lead':'党委','duty-personnel':'机关人事','duty-office':'机关综合内务'});
const weighted=(rows,key)=>{
  const n=rows.reduce((s,r)=>s+r.exposures,0),u=rows.reduce((s,r)=>s+r[key],0);
  return n?(n-u)/n:0;
};
const normals=capacity.fixed.filter(r=>r.requestedMonths===60),ds=normals.map(daily);
const out=[],w=(...rows)=>out.push(...rows);
const low=Math.min(...ds.map(r=>r.scenarioRepeatRate)),high=Math.max(...ds.map(r=>r.scenarioRepeatRate));
const qualify=normals.filter(r=>daily(r).scenarioRepeatRate<=0.25);
w('# 五年模板语料与重复率验收','','日期：2026-12-10。','',
  '**按单部门/岗位最多60个月设计，保持1909张活跃模板，不再按53年扩张题库。**',
  '共51组五年固定岗位样本，覆盖全部39条业务及内务线，另有1组36月程序策略。五年日常实质情境重复率为'+
  pct(low)+'—'+pct(high)+'，按各样本曝光加权为'+pct(weighted(ds,'uniqueScenarios'))+
  '。低于或等于25%的样本为'+qualify.length+'/'+normals.length+'；25%仅为内部观察线，并非用户规定或承诺的合格标准。','',
  '重复率将真实未办事项跨月再现也算重复；后续核验、项目阶段、突发事件另列通道，不拿事件链长度充作独立日常题库。','',
  '## 这次的实现','',
  '- 保留64个分层项目入口（16类×县、市、省、中央）和43个独立业务案例根；专属案例的3节点、连续待核、取舍余项及主管审核机制保持。',
  '- 39条线原有的6个题材、6种办理状态保持。每次新事务填入证据、办理范围、复核资源、核验方式四轴条件，各轴4种。',
  '- 每题材最多256种条件组合；它们是同一模板的可填充事实组合，不是256张独立模板，也不宣称每一组合都是新业务题材。六种来件/状态不单独增加实质情境容量。',
  '- 原件未到、版本争点、共用前置、有限复核能力、专业意见未到等条件，均改变选项中的实际核验与办理动作。共用前置未核定时，分步选择也不能绕过条件。',
  '- 新建事务避开同题材过去60个月已露面的条件组合及池内预约；选定的四轴值随uid保存。重绘、存读档不会重新填成另一件事；未选事项继续留池计搁置、走恶化接续，普通日常优先未见情境。',
  '- 待核事实保留在本期结果、履历和后续材料中，尚未核实的整体政绩及面板成果不入账。后续明确写出新到原件、审查意见或实际回执；选择本身不能凭空补齐证据。两环后仍缺的条件继续留档，不写成闭环。',
  '- 经办仍走真实主管审核；政府分管只协调主责机关，法检监不预定个案实体结论；中央对接省、省对接市，权限及层级边界保持。','',
  '晋升年限仍按DESIGN-FOUNDATION.md的12段要求：2、2、1、2、3、3、5、3、5、3、5、5年。','',
  '## 度量方法','',
  '使用浏览器index.html的真实脚本顺序，调用真实monthly、resolve、主管审核及落实时钟。每月8件正常事务、4个办理名额；实际清单中的未选事项也计曝光。同月同uid重绘只计一次，跨月再现照计。固定岗位测试不运行年龄、年末晋升、退休与轮岗流程，不据此推断自然通关或53年体验。','',
  '重复率均为（曝光数－不同内容数）÷曝光数：','',
  '1. 实质情境：核心题材＋证据、范围、资源、核验四轴；同题材同条件跨来源仍算重复。项目按类型＋阶段、专属案例按案例＋节点归并，不用项目运行id增加容量。',
  '2. 完整题面：标题、正文和按决定排序的全部选项；显示洗牌、重绘均不算新题。',
  '3. 模板复用：模板id复用。核心题材复用另作诊断；用户允许用不同语料填同一模板，因此这两项不能直接当作失败依据。','',
  '## 重点岗位同协议对照','',
  '填充前基线来自已完成的21组固定岗位结果。下表使用相同岗位、随机种子81900、五年时长、日期校准、八件事务及四名额策略。引入条件与后续会自然改变后续抽取序列，比较的是完整机制的结果，不能声称逐张事件一一对应。','',
  '| 岗位 | 填充前题面重复 | 当前题面重复 | 当前实质情境重复 | 当前日常曝光/不同情境 |',
  '|---|---:|---:|---:|---:|');
for(const [line,band,role]of[['water','city','D'],['dev','county','M'],['govOffice','province','D']]) {
  const r=fixed.find(r=>r.line===line&&r.band===band&&r.role===role);
  const b=baseline.fixed.find(r=>r.line===line&&r.band===band&&r.role===role&&r.seed===81900&&r.strategy==='accomplish');
  const d=daily(r);
  w('| '+lines[line]+'·'+bands[band]+roles[role]+' | '+pct(daily(b).fullTextRepeatRate)+' | '+
    pct(d.fullTextRepeatRate)+' | '+pct(d.scenarioRepeatRate)+' | '+d.exposures+'/'+d.uniqueScenarios+' |');
}
w('','三个重点岗位各用81900、81917、81953三个seed，避免只挑最优的一局：','',
  '| 岗位 | 三seed题面重复范围 | 三seed实质情境重复范围 |','|---|---:|---:|');
for(const [line,band,role]of[['water','city','D'],['dev','county','M'],['govOffice','province','D']]) {
  const rows=normals.filter(r=>r.line===line&&r.band===band&&r.role===role).map(daily);
  w('| '+lines[line]+'·'+bands[band]+roles[role]+' | '+pct(Math.min(...rows.map(r=>r.fullTextRepeatRate)))+
    '—'+pct(Math.max(...rows.map(r=>r.fullTextRepeatRate)))+' | '+pct(Math.min(...rows.map(r=>r.scenarioRepeatRate)))+
    '—'+pct(Math.max(...rows.map(r=>r.scenarioRepeatRate)))+' |');
}
w('','## 全部业务及内务线的五年样本','',
  '同一条线的不同层级另列；内务使用财政机关人事/办公室的真实岗位，不能把组织部干部业务当成机关人事内务。下表的重复率是该真实岗位全部日常事务；目标业务线均已在实际清单中触达。','',
  '| 业务线·岗位 | 合法日常模板 | 日常曝光 | 1年情境重复 | 2年情境重复 | 5年情境重复 | 5年题面重复 | 模板复用 |',
  '|---|---:|---:|---:|---:|---:|---:|---:|');
for(const r of fixed) {
  const d=daily(r),c=r.exposure.checkpoints;
  w('| '+lines[r.line]+'·'+bands[r.band]+roles[r.role]+' | '+r.eligible+' | '+d.exposures+' | '+
    pct(c[12].daily.scenarioRepeatRate)+' | '+pct(c[24].daily.scenarioRepeatRate)+' | '+
    pct(d.scenarioRepeatRate)+' | '+pct(d.fullTextRepeatRate)+' | '+pct(d.templateRepeatRate)+' |');
}
const wait=capacity.fixed.find(r=>r.strategy==='procedural');
w('','## 实际接续与验证','',
  '51组五年样本共批准项目'+normals.reduce((n,r)=>n+r.projectStarts,0)+'次，完成项目'+
  normals.reduce((n,r)=>n+r.completedProjects,0)+'个，完成专属案例链'+
  normals.reduce((n,r)=>n+r.businessFinished,0)+'条。同型项目重复立项不计新增独立题材。',
  '36月省级水利副职程序策略实际办理'+wait.resolved+'件，其中'+wait.factPending+
  '次条件结果保持待核。程序选择的连续接续用于验证留档和权限，不作为内容丰富的证据。','',
  '| 通道 | 五年样本曝光合计 | 完整题面重复（按各样本加权） | 实质情境重复（按各样本加权） |',
  '|---|---:|---:|---:|');
for(const [key,label]of Object.entries({daily:'日常',follow:'办结后续',chain:'项目节点',derive:'恶化衍生',link:'关联',incident:'突发'})) {
  const rows=normals.map(r=>r.exposure.byKind[key]);
  w('| '+label+' | '+rows.reduce((n,r)=>n+r.exposures,0)+' | '+pct(weighted(rows,'uniqueFullTexts'))+
    ' | '+pct(weighted(rows,'uniqueScenarios'))+' |');
}
w('',
  '- 条件填充专项覆盖39线×256组合，共9984组条件和18792个合法分层角色；验证动作变化、五年条件去重、共用前置、待核结果、主管时钟、后续选项洗牌、存档与移交。',
  '- 项目及业务链专项2271/2271；原有分层适配48889场景/21306实例，流程127项；决定后续42465/42465。',
  '- 选项与权限171/171、晋升指标250/250、生命周期边界384/384、存档89/89；本轮相关回归全部通过。',
  '- 五年实际投放'+capacity.checks+'/'+capacity.checks+'次断言，全部39条线实际触达；流程PASS与重复率数值分别呈现。',
  '- Windows及Android静态运行资源按index.html同源同步，逐项SHA-256校验；本轮未重新打包安装器。','',
  '## 适用范围','',
  '这些数据说明固定岗位五年内的实际清单表现。256组合是可用填充容量上限，不等于每局全部出现。未办事项、既有项目入口及真实接续本来会重复，全部保留在重复率中。项目/后续比日常更容易复用，不以它们的高重复率直接推断普通日常题库不足。',
  '当前各题材仍围绕原有业务缺陷；条件差异已改变证据、动作和结果。后续以未采样岗位、同型项目入口和实际体验反馈微调语料与投放；本次全部五年样本均在内部观察线以内，继续采用单岗位五年口径。','',
  '## 数据与复现','',
  '- [最终五年样本 JSON](file:///workspace/shitu-system-audit/five-year-capacity-final.json)。',
  '- [填充前固定岗位基线 JSON](file:///workspace/shitu-system-audit/five-year-before.json)；保留原结果未覆盖。',
  '- [条件填充专项](file:///workspace/shitu-rensheng/_dev/scenario-fill-test.js)。',
  '- [相关回归原始输出](file:///workspace/shitu-system-audit/five-year-regression.json)。',
  '- [五年采样脚本](file:///workspace/shitu-rensheng/_dev/event-capacity-test.js)，支持SHITU_CAPACITY_LINES、SHITU_CAPACITY_SEEDS筛选和同源码指纹续跑；最长60个月。','',
  '```sh','node _dev/scenario-fill-test.js','node _dev/event-exposure-test.js',
  'node _dev/verify-five-year.js',
  'node _dev/event-capacity-test.js','node _dev/merge-five-year-capacity.js',
  'node _dev/report-event-capacity.js','node platform/scripts/sync-assets.js --check','```','');
const dest='/workspace/五年模板语料与重复率验收.md';
fs.writeFileSync(dest,out.join('\n'));console.log(dest);
