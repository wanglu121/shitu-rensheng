'use strict';
/* 探针：部委文书 innerName（e1Parts 链路）逐档验证
 * 用户 2026-11-22 补充：不只发改委处长档，科长/副科长（处下设科）也要完整——
 * 不能退化成「XX司XX处科副科长」（处室名与科名粘连、缺科名）。
 * 复刻 appoint.js e1Parts 的单位链拼接，对司长/处长/科长三档断言文书内设名。 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index','calendar','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset'].forEach(function(n){require(path.join(ROOT,'L0-config',n+'.js'));});
['L1-model/state.js','L2-services/rng.js','L2-services/template.js','L2-services/instantiate.js','L2-services/pool.js','L2-services/worldaxis.js','L2-services/generate.js','L2-services/project.js','L2-services/apply.js','L2-services/panel.js','L2-services/perf.js','L2-services/punish.js','L2-services/worldtree.js','L2-services/postpath.js','L2-services/people.js','L2-services/entry.js','L2-services/offers.js','L2-services/appoint.js'].forEach(function(f){require(path.join(ROOT,f));});
require(path.join(ROOT,'L5-content/names.js'));require(path.join(ROOT,'L5-content/orgs.js'));
var ST = global.ST, PP = ST.svc.postpath;
var bad = 0;
function ok(c,msg){ if(!c){ bad++; console.log('  !! '+msg); } }

/* —— 复刻 e1Parts 的单位链 innerName 逻辑（与 appoint.js:678 对齐）—— */
function innerName(post){
  var og = post.org || {};
  var chain = [og.mid, og.sec, og.sub].filter(Boolean);
  var tt = String(post.title || '');
  var suf = '';
  if (/(长|主任)$/.test(tt)) { var m = /(科|处|庭|司|股|室)/.exec(tt); suf = m ? m[1] : ''; }
  var midRaw = '';
  if (suf && chain.length) {
    var idx = -1;
    for (var i = chain.length - 1; i >= 0; i--) { if (new RegExp(suf + '$').test(chain[i])) { idx = i; break; } }
    if (idx >= 0) midRaw = chain.slice(0, idx + 1).join('');
    else { midRaw = String(chain[0]); if (!(new RegExp(suf + '$')).test(midRaw)) midRaw += suf; }
  } else if (chain.length) { midRaw = String(chain[0]); }
  return midRaw + tt;
}

function sample(lv, seed){
  var s = ST.model.create(seed, {});
  s.lv = lv;
  PP.genPost(s, 'national', ST.svc.rng.at(seed, 'probe'), {});
  return s.post;
}

/* 三档：司长(6)=司、处长(4)=司+处、科长/副科长(2)=司+处+科 */
var levels = [
  { lv:6, name:'司长档', want:2, seg:'司', forbid:['司处','司科','处科'] },
  { lv:4, name:'处长档', want:3, seg:'处', forbid:['司处','司科','处科'] },
  { lv:2, name:'科长档', want:4, seg:'科', forbid:['司处','司科','处科'] }
];

levels.forEach(function(L){
  var segOk=0, glued=0, n=0, samples=[];
  for (var seed=1; seed<=300; seed++){
    var p = sample(L.lv, seed);
    var inn = innerName(p);
    n++;
    /* 链完整判据：① 含「司」；② 末段=目标单位级。「办公室」是合法处级内设（不带「处」
     * 字），处长可挂「办公室」；科长末段须为「科」。以「无粘连+含司+末段对」为准。 */
    var hasSi = /司|局|厅/.test(inn);   /* 部委内设 bureau 有司/局（执法监督局）/厅（办公厅） */
    var endOk;
    if (L.seg === '司') endOk = /司(副)?司长$/.test(inn);
    else if (L.seg === '处') endOk = /(处|办公室)(副)?处长$/.test(inn);
    else endOk = /科(副)?科长$/.test(inn);   /* 科 */
    var isGlued = L.forbid.some(function(g){ return new RegExp(g).test(inn); });
    if (hasSi && endOk && !isGlued) segOk++;
    if (isGlued) { glued++; if (glued<=3) console.log('  !! 粘连['+L.name+']: '+inn); }
    if (samples.length < 4) samples.push(inn);
  }
  console.log('['+L.name+' lv'+L.lv+'] 完整链 '+segOk+'/'+n+'，粘连 '+glued);
  samples.forEach(function(x){ console.log('    '+x); });
  ok(glued===0, L.name+' 仍有 '+glued+' 例粘连（司处/司科/处科）');
  ok(segOk===n, L.name+' 完整链 '+segOk+'/'+n+'（应全含「司」且到'+L.seg+'）');
});

/* 科档特别断言：innerName 须 司 + 处级单位(处/办公室) + 科 三段独立，无粘连 */
console.log('\n--- 科长档：司+处级+科 三段独立检查 ---');
var bothSeg=0, miss=0;
for (var sd=1; sd<=300; sd++){
  var p2 = sample(2, sd);
  var inn2 = innerName(p2);
  var unit = inn2.replace(/(副)?科长$/, '');
  /* 处级单位段 = 「X处」或「办公室」；科段 = 末尾「X科」；三段独立且不粘连 */
  var hasDiv = /处/.test(unit) || /办公室/.test(unit);
  var hasKe = /科$/.test(unit);
  if (/司|局|厅/.test(unit) && hasDiv && hasKe && !/处科$/.test(unit) && !/司科/.test(unit)) bothSeg++;
  else { miss++; if (miss<=3) console.log('  !! 三段缺['+p2.title+']: '+inn2); }
}
console.log('  司/局+处级+科 三段独立 '+bothSeg+'/300，缺 '+miss);
ok(miss===0, '科长档 ' + miss + ' 例处/科三段不独立');

console.log(bad? '\nFAIL '+bad : '\nALL PASS');
