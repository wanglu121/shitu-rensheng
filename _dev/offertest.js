'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending'].forEach(function(n){require(path.join(ROOT,'L0-config',n+'.js'));});
['L1-model/state.js','L2-services/rng.js','L5-content/names.js','L5-content/orgs.js','L2-services/postpath.js','L2-services/offers.js'].forEach(function(f){require(path.join(ROOT,f));});
var ST = global.ST, PP = ST.svc.postpath, OF = ST.svc.offers;
var bad = 0;
[0,2,4,6].forEach(function(lv){
  var s = ST.model.create(99+lv,{}); s.lv = lv;
  var rng = ST.svc.rng.at(s.seed,'t'); PP.init(s,rng); PP.refresh(s,false);
  console.log('--- lv'+lv, ST.cfg.ranks.byLv(lv).name, '|', PP.display(s));
  var p = OF.makePending(s,'promote');
  var n = p ? p.list.length : 0;
  (p?p.list:[]).forEach(function(c,i){
    console.log('   ', i, 'pv', c.pv, c.title, '|', PP.display({post:c,lv:c.lv,seed:s.seed}));
    if (c.lv !== lv+1) { console.log('     !! 职级不符'); bad++; }
  });
  if (lv === 0) {
    /* ⑦ 科员→主任科员：同部门职级晋升，只给 1 个岗位，不跨部门 */
    if (n !== 1) { console.log('   !! 职级晋升岗数 ' + n + ' ≠ 1'); bad++; }
    var c0 = p && p.list[0];
    if (c0) {
      if (c0.tag !== '本部门职级晋升') { console.log('   !! 缺职级晋升标记'); bad++; }
      if (c0.deptName !== (s.post && s.post.deptName)) { console.log('   !! 换了部门：' + c0.deptName + ' ≠ ' + (s.post && s.post.deptName)); bad++; }
      if (JSON.stringify(c0.org) !== JSON.stringify(s.post && s.post.org)) { console.log('   !! org 被重抽'); bad++; }
      if (!/主任科员/.test(c0.title)) { console.log('   !! 职称不是主任科员：' + c0.title); bad++; }
    }
  } else if (n !== 6) { console.log('   !! 岗数 ' + n + ' ≠ 6'); bad++; }
  var r = OF.apply(s,0);
  console.log('    =>', PP.display(s), '| lv', s.lv, '|', r && r.type);
  if (s.lv !== lv+1) { console.log('    !! 落定后职级没变'); bad++; }
  if (s.pendingOffer) { console.log('    !! pending 未清'); bad++; }
});
/* 重用池必须是 4 岗且职级不变 */
var s2 = ST.model.create(7,{}); s2.lv = 3;
PP.init(s2, ST.svc.rng.at(s2.seed,'t')); PP.refresh(s2,false);
var rp = OF.makePending(s2,'reuse');
console.log('--- reuse lv3 →', rp ? rp.list.length : 0, '岗');
(rp?rp.list:[]).forEach(function(c,i){ console.log('   ',i,'pv',c.pv,c.tag||'',c.title,'|',PP.display({post:c,lv:c.lv,seed:s2.seed})); if(c.lv!==3){console.log('  !! 重用不该改职级');bad++;} });
console.log(bad ? ('❌ ' + bad + ' 处不符') : '✅ 6.5/6.6 岗位池全部符合');
process.exit(bad?1:0);
