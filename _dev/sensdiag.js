/* 单属性敏感度：固定一个人（同职级、同绩效、同政绩、同岗位），
 * 只把某一项属性从 50 调到 70，看晋升概率 p 变多少倍。
 * 用来回答「其他数值到底影不影响难度」——直接给弹性，不看别的变量。 */
var ST = require('./_loadall.js')();

function mk(lv, attrs, polRatio) {
  var s = ST.rt.engine.newRun(11, {});
  s.lv = lv;
  s.lvYears = 99; s.postYears = 99; s.stayFix = 0;
  s.age = 40;
  s.date = { y: 10, m: 1 };
  s.attrs = {
    rep: attrs.rep != null ? attrs.rep : 50,
    sub: attrs.sub != null ? attrs.sub : 50,
    net: attrs.net != null ? attrs.net : 50,
    health: attrs.health != null ? attrs.health : 80,
    risk: attrs.risk != null ? attrs.risk : 20,
    pol: 0
  };
  s.perf = { score: 68, band: 'good', parts: { count: 3, byTier: { great: 0, good: 3, pass: 0, poor: 0 } } };
  var bz = (function (l) {
    var b = ST.cfg.score.bz;
    return l <= 1 ? b[0].bz : l <= 3 ? b[1].bz : l <= 5 ? b[2].bz : l <= 7 ? b[3].bz : l <= 9 ? b[4].bz : b[5].bz;
  })(lv);
  s.polLedger = [{ y: 10, amount: bz * (polRatio != null ? polRatio : 0.55), decayExempt: true }];
  s.post = {
    band: lv <= 3 ? 'county' : lv <= 5 ? 'city' : 'province',
    kind: 'deputy', title: '副职', core: 0.70, circle: 0.50, sys: 'gov', idle: false
  };
  s.punish = [];
  s.reviewRisk = 0;
  return s;
}

var ATTRS = [
  ['rep', '口碑'], ['sub', '僚属'], ['net', '人脉'], ['health', '健康'], ['risk', '风险（越低越好）']
];

[3, 5, 7, 9].forEach(function (lv) {
  var LVN = ST.cfg.ranks.byLv(lv).short + '→' + ST.cfg.ranks.byLv(lv + 1).short;
  var base = mk(lv, {});
  var p0 = ST.svc.promote.prob(base);
  console.log('\n===== ' + LVN + '（基准：口碑/僚属/人脉 50、健康 80、风险 20、绩效 68、政绩 55%、核心部门）=====');
  console.log('  基准 p = ' + (p0.p * 100).toFixed(2) + '%   S = ' + p0.S + '   pv = ' + p0.pv + '   comp = ' + p0.comp);
  ATTRS.forEach(function (a) {
    var k = a[0];
    /* 风险方向相反：+20 代表更好（风险降 20） */
    var delta = (k === 'risk') ? -20 : 20;
    var s2 = mk(lv, {});
    s2.attrs[k] = (k === 'risk' ? s2.attrs.risk + delta : s2.attrs[k] + delta);
    /* 廉政风险不是直接进 S，而是月度传导到审查风险（engine 的 pushCoef 1.6），
     * 再由 f7 折减。这里按稳态直接给传导结果，免得测「当月还没爬上去」。 */
    if (k === 'risk') s2.reviewRisk = Math.max(0, s2.attrs.risk * 1.6);
    var p1 = ST.svc.promote.prob(s2);
    console.log('  ' + a[1] + (k === 'risk' ? ' −20（传导后审查风险 ' + Math.round(s2.reviewRisk) + '）→ ' : ' +20 → ') +
      'p ' + (p1.p * 100).toFixed(2) + '%（×' + (p1.p / p0.p).toFixed(2) + '）  ΔS ' +
      (p1.S - p0.S >= 0 ? '+' : '') + (p1.S - p0.S).toFixed(3));
  });
  /* 反向再看一眼：风险从 20 升到 45（伸手路线的常态）会怎样 */
  var s3 = mk(lv, {});
  s3.attrs.risk = 45; s3.reviewRisk = 72;
  var p3 = ST.svc.promote.prob(s3);
  console.log('  风险 20→45（审查风险 72）→ p ' + (p3.p * 100).toFixed(2) +
    '%（×' + (p3.p / p0.p).toFixed(2) + '）  ΔS ' + (p3.S - p0.S).toFixed(3));

  /* 政绩与绩效：这两项才是权重主体，给个对照才知道「别的数值影响有多小」 */
  [0.30, 0.80].forEach(function (r) {
    var sp = mk(lv, {}, r);
    var pp = ST.svc.promote.prob(sp);
    console.log('  政绩 ' + Math.round(r * 100) + '%（基准 55%）→ p ' + (pp.p * 100).toFixed(2) +
      '%（×' + (pp.p / p0.p).toFixed(2) + '）  ΔS ' + (pp.S - p0.S).toFixed(3));
  });
  [55, 80].forEach(function (sc) {
    var sp = mk(lv, {});
    sp.perf = { score: sc, band: sc >= 60 ? 'good' : 'fail', parts: { count: 3, byTier: {} } };
    var pp = ST.svc.promote.prob(sp);
    console.log('  绩效 ' + sc + '（基准 68）→ p ' + (pp.p * 100).toFixed(2) +
      '%（×' + (pp.p / p0.p).toFixed(2) + '）  ΔS ' + (pp.S - p0.S).toFixed(3));
  });
});
