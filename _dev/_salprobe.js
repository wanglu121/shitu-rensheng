global.window = global;
var path = require('path');
function load(p){ require(path.join(__dirname, '..', p)); }
['L0-config/index.js','L0-config/ranks.js','L0-config/panel.js','L0-config/settle.js','L0-config/score.js','L0-config/scale.js','L0-config/slot.js','L0-config/matrix.js','L0-config/chain.js','L0-config/posts.js','L0-config/move.js','L0-config/powers.js','L0-config/perf.js','L0-config/salary.js','L0-config/doc.js','L0-config/econ.js','L0-config/ending.js','L0-config/asset.js','L0-config/deptprofiles.js','L1-model/state.js','L2-services/rng.js','L2-services/perf.js','L2-services/punish.js','L2-services/salary.js','L2-services/promote.js','L5-content/names.js','L2-services/template.js','L2-services/instantiate.js','L2-services/pool.js','L2-services/generate.js','L2-services/project.js','L2-services/apply.js','L2-services/panel.js','L2-services/family.js','L2-services/asset.js','L3-runtime/engine.js'].forEach(load);
var ST = global.ST, E = ST.rt.engine, SAL = ST.svc.salary, A = ST.svc.asset;
var s = E.newRun(2026);
ST.svc.entry && ST.svc.entry.accept(s);
console.log('单位', s.post && s.post.unitBand, '地区', s.pay && s.pay.region, '基薪', s.pay && s.pay.base);
console.log('SAL.monthly =', SAL.monthly(s));
console.log('年终补贴 =', SAL.yearEndSubsidy(s));
console.log('存款', s.money, '已婚?', !!(s.family && s.family.spouse));
var cur = [];
for (var i = 0; i < 24; i++) { E.nextMonth(s); cur.push(Math.round((s.money||0)/1000)); }
console.log('24 月存款(千元):', cur.join(','));
console.log('quote house 10y:', JSON.stringify(A.quote(s,'house','flat_old',10)));
