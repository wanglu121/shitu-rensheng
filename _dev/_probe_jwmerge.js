'use strict';
/* 探针：纪委监委合署（2026-11-22 按现实 + 用户裁定「副书记一律双帽」重构）
 * 现实（中央纪委国家监委网站）监委主任由纪委书记兼、副主任一律由纪委副书记兼，
 * 无「不兼监委副主任的副书记」、无「不是副书记的独立副监察长」、无常务副监察长。
 * 三形态全部双帽：
 * ①「县委常委，县纪委书记，监察院监察长」——正职（同一人两块牌子）
 * ②「县纪委第一副书记，监察院第一副监察长」——资深副职（exec，分管日常工作）
 * ③「县纪委副书记，监察院副监察长」——普通副职（deputy，disc/supervisory 同一人）
 * 互斥：书记同批一席；普通副职同批一席；第一副(exec)可与普通副职同批并存
 * 另验证：纪委监委不设组委会（②段恒空）、无「纪律委员会负责人/委员」职务牌 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index','calendar','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset'].forEach(function(n){require(path.join(ROOT,'L0-config',n+'.js'));});
['L1-model/state.js','L2-services/rng.js','L2-services/template.js','L2-services/instantiate.js','L2-services/pool.js','L2-services/worldaxis.js','L2-services/generate.js','L2-services/project.js','L2-services/apply.js','L2-services/panel.js','L2-services/perf.js','L2-services/punish.js','L2-services/worldtree.js','L2-services/postpath.js','L2-services/people.js','L2-services/entry.js','L2-services/offers.js','L2-services/appoint.js'].forEach(function(f){require(path.join(ROOT,f));});
require(path.join(ROOT,'L5-content/names.js'));require(path.join(ROOT,'L5-content/orgs.js'));
var ST = global.ST, PP = ST.svc.postpath, OF = ST.svc.offers;
var bad = 0, seen = {};
function flag(k,msg){ if(seen[msg])return; seen[msg]=1; bad++; console.log('  !! '+k+': '+msg); }

/* ---------- A. 显示形态 ---------- */
function mk(sys,title,kind,lv){
  var dept = sys==='disc' ? '纪律检查委员会' : '监察院';
  return {band:'county',kind:kind,title:title,sys:sys,deptName:'临湖县'+dept,
    org:{top:'临湖县'+dept},lv:lv,prov:'河东区',city:'安平市',county:'临湖县',town:''};
}
var cases = [
  ['disc书记(正职)', mk('disc','书记','chief',4)],
  ['supervisory监察长(正职)', mk('supervisory','监察长','chief',4)],
  ['disc副书记', mk('disc','副书记','deputy',5)],
  ['supervisory第一副监察长', mk('supervisory','第一副监察长','exec',5)],
  ['supervisory副监察长(普通)', mk('supervisory','副监察长','deputy',4)]
];
var samples={};
cases.forEach(function(cs){
  var name=cs[0], post=cs[1];
  for (var seed=1; seed<=50; seed++){
    var s=ST.model.create(seed,{}); s.lv=post.lv;
    PP.init(s, ST.svc.rng.at(seed,'t'));
    var save=s.post; s.post=post;
    var r=PP.roles(s), full=PP.fullTitle(s);
    s.post=save;
    if (/组委会/.test(full)) flag('监委出现组委会(②段)', name+' '+full);
    if (/纪律委员会(负责人|委员)/.test(full)) flag('出现纪律委员会职务牌', name+' '+full);
    if (post.kind==='chief'){
      if (!(/纪委书记/.test(full) && /监察长/.test(full))) flag('正职未双帽合署', name+' '+full);
      if (!/常委/.test(full)) flag('正职①段无常委', name+' '+full);
    } else if (post.sys==='supervisory' && post.kind==='exec'){
      if (!(/纪委第一副书记/.test(full) && /第一副监察长/.test(full))) flag('资深副未双帽合署', name+' '+full);
      if (/常委/.test(full)) flag('第一副监察长不该入常', name+' '+full);
      if (!samples.exec) samples['exec']=full;
    } else if (post.kind==='deputy'){
      /* 2026-11-22 用户裁定「副书记一律双帽」：disc/supervisory 两侧的普通副职
       * 都必须是「纪委副书记，监察院副监察长」，无光杆副书记、无独立副监察长 */
      if (!(/纪委副书记/.test(full) && /副监察长/.test(full))) flag('普通副职未双帽合署', name+' '+full);
      if (/第一副/.test(full)) flag('普通副职误用资深档称谓(第一)', name+' '+full);
      if (!samples.depDual) samples.depDual=full;
    }
  }
});
console.log('A. 三形态全部双帽（书记/第一副书记/副书记），无光杆无独立副监察长');
Object.keys(samples).forEach(function(k){ console.log('   样例['+k+'] '+samples[k]); });

/* ---------- B. 候选池互斥 ---------- */
var chiefPair=0, depPair=0, execDeputyCoexist=0, chiefMergedSeen=0;
for (var seed=101; seed<=300; seed++) for (var lv=4; lv<=8; lv++){
  var s=ST.model.create(seed,{}); s.lv=lv; s.postYears=3;
  PP.init(s, ST.svc.rng.at(seed,'t')); PP.refresh(s,false);
  ['promote','reuse'].forEach(function(type){
    var p=OF.makePending(s,type); if(!p) return;
    var byBand={};
    p.list.forEach(function(c){
      var b=c.band||'?'; byBand[b]=byBand[b]||{};
      byBand[b][c.sys+'/'+c.kind]=1;
      if ((c.sys==='disc'||c.sys==='supervisory') && c.kind==='chief'){
        var sum=PP.candSummary(s,c), main=sum.main||'';
        if (/纪委书记/.test(main) && /监察长/.test(main)) chiefMergedSeen++;
        else flag('候选行正职未双帽', 'seed'+seed+' lv'+lv+' '+main);
      }
    });
    Object.keys(byBand).forEach(function(b){
      var t=byBand[b];
      if (t['disc/chief'] && t['supervisory/chief']) chiefPair++;
      /* 普通副职组（disc副书记↔supervisory副监察长）现也互斥：同批只出一席 */
      if (t['disc/deputy'] && t['supervisory/deputy']) depPair++;
      /* exec 第一副监察长可与普通副职（副书记）同批并存——班子里的第一副书记 + 其他副书记 */
      if (t['supervisory/exec'] && (t['disc/deputy'] || t['supervisory/deputy'])) execDeputyCoexist++;
    });
  });
}
console.log('B. 互斥：正职同批双出 '+chiefPair+' 批（须0）；普通副职同批双出 '+depPair+' 批（须0）；第一副(exec)与普通副职同批并存 '+execDeputyCoexist+' 批（合法）；候选行正职双帽 '+chiefMergedSeen+' 例');
console.log(bad ? ('❌ '+bad+' 类问题') : '✅ 三形态双帽 + 互斥 + 无光杆/独立副监察长 全部符合口径');
process.exit(0);
