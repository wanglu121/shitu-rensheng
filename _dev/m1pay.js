/* 薪酬与处分跑批：验证月薪/年终补贴量级、处分触发与封顶、期满解除 */
'use strict';
var path=require('path'), ROOT=path.resolve(__dirname,'..');
global.window=global;
function load(r){ require(path.join(ROOT,r)); }
['index','ranks','panel','settle','score','scale','slot','matrix','chain','move','powers','perf','salary','doc','econ','ending']
  .forEach(function(n){ load('L0-config/'+n+'.js'); });
load('L1-model/state.js'); load('L2-services/rng.js'); load('L2-services/perf.js');
load('L2-services/punish.js'); load('L2-services/salary.js'); load('L2-services/promote.js');
load('L5-content/names.js'); load('L2-services/template.js'); load('L2-services/instantiate.js'); load('L2-services/pool.js'); load('L2-services/generate.js'); load('L2-services/project.js'); load('L2-services/apply.js'); load('L2-services/panel.js'); load('L5-content/lines/index.js'); load('L5-content/lines/gov.js',
 'L5-content/lines/gov-inner.js'); load('L3-runtime/engine.js');
var ST=global.ST;

/* 一局：只推进，看薪酬与处分 */
function one(seed){
  var s = ST.rt.engine.newRun(seed, {});
  var g=0, marks=[];
  while(!s.over && g++<800){
    if (s.date.m===1) {
      if (s.date.y===1 || s.date.y===10 || s.date.y===20) {
        marks.push({y:s.date.y, lv:s.lv, money:Math.round(s.money), monthly:ST.svc.salary.monthly(s),
          subsidy:ST.svc.salary.yearEndSubsidy(s), perf:(s.perf&&s.perf.score), band:(s.perf&&s.perf.band),
          region:s.pay.region, base:s.pay.base, perfB:s.pay.perfBonus, postB:s.pay.postBonus,
          punish:(s.punish||[]).length});
      }
    }
    ST.rt.engine.nextMonth(s); if (s.pendingOffer && ST.rt.engine.resolvePending) ST.rt.engine.resolvePending(s, 'best');
  }
  return { marks: marks, punish: s.punish||[], over: s.over, money: Math.round(s.money) };
}
var r = one(2024);
console.log('seed2024 全程：');
r.marks.forEach(function(m){ console.log('  第'+m.y+'年1月 lv'+m.lv, '月薪'+m.monthly, '年终补贴'+m.subsidy,
  '存款'+m.money, '绩效'+m.perf+'('+m.band+')', '加成 绩效'+m.perfB+' 职务'+m.postB, '地区'+m.region, '基数'+m.base, '处分'+m.punish); });
console.log('  终局', JSON.stringify(r.over&&r.over.reason||'—'), '存款', r.money);
if (r.punish.length) console.log('  处分记录', r.punish.map(function(p){ return p.name+'(y'+p.y+',期'+p.periodYears+(p.released?'已解除':'')+')'; }).join(' '));

/* 强制构造处分，验证封顶与解除 */
var s2 = ST.rt.engine.newRun(5, {});
s2.date.y = 10; s2.lv = 3; s2.lvYears = 0;
var rec = ST.svc.punish.add(s2, 'major', { note: '测试：记大过' });
console.log('\n记大过施加：', JSON.stringify({name:rec.name, period:rec.periodYears, endY:rec.endY, demoted:rec.demoted, lvAfter:s2.lv}));
console.log('  处分期内冻结 =', ST.svc.punish.frozen(s2), '；等待年限 =', ST.svc.punish.waitYears(s2));
s2.acc={sum: 9*36, count:36, byTier:{poor:0,pass:0,good:0,great:36}};   // 全年优秀
var pf = ST.svc.perf.yearScore(s2);
var cap = ST.svc.punish.perfCapScore(s2);
console.log('  当年绩效', pf.score, '封顶', cap, '→ 实得', Math.min(pf.score, cap));
s2.date.y = 13;
console.log('  到第13年解除 =', JSON.stringify(ST.svc.punish.releaseDue(s2).map(function(p){return p.name;})));
console.log('  解除后仍冻结 =', ST.svc.punish.frozen(s2), '；记录留存 =', s2.punish.length);

/* 科员记大过 → 5 年 */
var s3 = ST.rt.engine.newRun(6, {});
s3.date.y = 5; s3.lv = 0;
var r3 = ST.svc.punish.add(s3, 'major', {});
console.log('\n科员记大过：处分期', r3.periodYears, '年（应为5）；降级', r3.demoted, '；lv', s3.lv);
