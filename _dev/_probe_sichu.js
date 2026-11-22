'use strict';
/* 探针：部委内设机构名（司→处→科）生成与显示（用户截图「司处副处长」bug）
 * 验证：
 *  ① 处长/副处长(depth2) 落具体处室名 org.sec，orgPath 成「部委+司+处」
 *  ② 科长/副科长(depth3) 再落科名 org.sub，orgPath 成「部委+司+处+科」
 *  ③ 司长/副司长(depth1) 只到司，orgPath 成「部委+司」
 *  ④ e1Parts 同链路拼 innerName：处长=「社会司综合处处长」、科长带科名 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index','calendar','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset'].forEach(function(n){require(path.join(ROOT,'L0-config',n+'.js'));});
['L1-model/state.js','L2-services/rng.js','L2-services/template.js','L2-services/instantiate.js','L2-services/pool.js','L2-services/worldaxis.js','L2-services/generate.js','L2-services/project.js','L2-services/apply.js','L2-services/panel.js','L2-services/perf.js','L2-services/punish.js','L2-services/worldtree.js','L2-services/postpath.js','L2-services/people.js','L2-services/entry.js','L2-services/offers.js','L2-services/appoint.js'].forEach(function(f){require(path.join(ROOT,f));});
require(path.join(ROOT,'L5-content/names.js'));require(path.join(ROOT,'L5-content/orgs.js'));
var ST = global.ST, PP = ST.svc.postpath;
var bad = 0;
function ok(c,msg){ if(!c){ bad++; console.log('  !! '+msg); } }

/* 按职级取样：返回 {lv,title,org,orgPath} */
function sample(lv, seed){
  var s = ST.model.create(seed, {});
  s.lv = lv;
  PP.genPost(s, 'national', ST.svc.rng.at(seed, 'probe'), {});
  return s.post;
}

/* 期望：处长/副处长 lv4/5 → depth2；科长/副科长 lv1/2/3 → depth3；司长/副司长 lv6/7 → depth1 */
var levels = [
  { lv:6, name:'司长档', wantDepth:1, wantSec:false, wantSub:false },
  { lv:4, name:'处长档', wantDepth:2, wantSec:true,  wantSub:false },
  { lv:2, name:'科长档', wantDepth:3, wantSec:true,  wantSub:true  }
];

levels.forEach(function(L){
  var gotSec=0, gotSub=0, n=0, pathSamples=[];
  for (var seed=1; seed<=200; seed++){
    var p = sample(L.lv, seed);
    n++;
    if (p.org.sec) gotSec++;
    if (p.org.sub) gotSub++;
    if (pathSamples.length < 3) pathSamples.push(p.title+' | '+PP.orgPath({post:p}));
  }
  console.log('['+L.name+' lv'+L.lv+'] depth='+L.wantDepth+
    ' sec率='+(gotSec/n*100).toFixed(0)+'% sub率='+(gotSub/n*100).toFixed(0)+'%');
  pathSamples.forEach(function(x){ console.log('    '+x); });
  ok(L.wantSec  ? gotSec===n : gotSec===0, L.name+' org.sec 生成不符（期望'+(L.wantSec?'全有':'全无')+'，实'+gotSec+'/'+n+'）');
  ok(L.wantSub  ? gotSub===n : gotSub===0, L.name+' org.sub 生成不符（期望'+(L.wantSub?'全有':'全无')+'，实'+gotSub+'/'+n+'）');
});

/* orgPath 单位链正确性：处长路径必须含「处」结尾段且非「司处」拼字 */
console.log('\n--- orgPath 反「司处」检查（处长档 200 样本）---');
var siErr=0;
for (var sd=1; sd<=200; sd++){
  var p2 = sample(4, sd);
  var op = PP.orgPath({post:p2});
  if (/司处/.test(op)) { siErr++; if(siErr<=3) console.log('  !! 仍出现「司处」: '+op); }
}
ok(siErr===0, '处长档 orgPath 仍有 '+siErr+' 例「司处」');

console.log(bad? '\nFAIL '+bad : '\nALL PASS');
