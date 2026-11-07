/* 绩效算法单元验证：用户 m01617 的算例必须复现 */
global.window = undefined;
require('../L0-config/index.js'); require('../L0-config/ranks.js'); require('../L0-config/panel.js');
require('../L0-config/settle.js'); require('../L0-config/score.js'); require('../L0-config/scale.js');
require('../L0-config/slot.js'); require('../L0-config/matrix.js'); require('../L0-config/chain.js');
require('../L0-config/move.js'); require('../L0-config/powers.js'); 
require('../L1-model/state.js'); require('../L2-services/rng.js'); require('../L2-services/perf.js');
require('../L2-services/punish.js');
require('../L2-services/salary.js');
var ST = global.ST;
var s = ST.model.create(1, {});
ST.svc.perf.resetYear(s);
// 用户算例：2 合格 5 良好 3 优秀
for (var i=0;i<2;i++) ST.svc.perf.addTier(s,'pass');
for (var i=0;i<5;i++) ST.svc.perf.addTier(s,'good');
for (var i=0;i<3;i++) ST.svc.perf.addTier(s,'great');
var r = ST.svc.perf.yearScore(s);
console.log('算例 2合格/5良好/3优秀 →', r.score, '(应为 77.5→78)', 'band=', r.band, JSON.stringify(r.parts));

// 全优秀 / 全不合格
ST.svc.perf.resetYear(s); for (var i=0;i<36;i++) ST.svc.perf.addTier(s,'great');
console.log('全年优秀 36 件 →', ST.svc.perf.yearScore(s).score, '(应 100)');
ST.svc.perf.resetYear(s); for (var i=0;i<36;i++) ST.svc.perf.addTier(s,'poor');
console.log('全年不合格 36 件 →', ST.svc.perf.yearScore(s).score, '(应 0)');
ST.svc.perf.resetYear(s); for (var i=0;i<36;i++) ST.svc.perf.addTier(s,'pass');
console.log('全年合格 36 件 →', ST.svc.perf.yearScore(s).score, '(应 50 → 不合格档)');
ST.svc.perf.resetYear(s);
console.log('一件没办 →', ST.svc.perf.yearScore(s).score, '(应回退 60)');
