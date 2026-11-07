/* 探针：newRun 各种子落在哪个起点档位、房价系数多少 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(r) { require(path.join(ROOT, r)); }
['L0-config/index','L0-config/ranks','L0-config/panel','L0-config/settle','L0-config/score','L0-config/scale','L0-config/slot','L0-config/matrix','L0-config/chain','L0-config/posts','L0-config/move','L0-config/powers','L0-config/perf','L0-config/salary','L0-config/doc','L0-config/econ','L0-config/ending','L0-config/asset','L0-config/expense',
 'L1-model/state','L2-services/rng','L2-services/template','L2-services/instantiate','L2-services/pool','L2-services/generate','L2-services/project','L2-services/apply','L2-services/panel','L2-services/perf','L2-services/promote','L2-services/punish','L2-services/salary','L2-services/entry','L2-services/offers','L2-services/postpath','L2-services/appoint','L2-services/asset','L2-services/expense','L2-services/rest','L2-services/family','L5-content/names','L5-content/orgs','L5-content/matters','L5-content/lines/index','L3-runtime/engine','L3-runtime/save'].forEach(load);
var fs = require('fs');
fs.readdirSync(path.join(ROOT,'L5-content/lines')).filter(function(f){ return f.endsWith('.js') && f!=='index.js'; }).forEach(function(f){ load('L5-content/lines/'+f); });
var ST = global.ST, E = ST.rt.engine, A = ST.svc.asset;
[20261101, 20261031, 20261102, 20261103].forEach(function(sd){
  var s = E.newRun(sd);
  var def = A.defOf('house','flat_old');
  console.log(sd, '| band=' + s.post.band, '| line=' + (s.post.line||'-'), '| title=' + (s.post.title||s.post.name||'-'),
    '| region=' + (s.pay && s.pay.region), '| flat_old=' + A.priceWanOf(s,'house',def) + '万');
});
