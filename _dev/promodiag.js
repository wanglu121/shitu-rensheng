/* 晋升链路诊断：逐级打印 S / g / p，以及被拦下的真实原因。
 * 目的：判断「圆融路线 0 晋升」是权重不合理，还是被某个门槛一票否决。 */
var path = require('path');
global.window = global;
var ST = require('./_loadall.js')();

function pickTier(ev, want) {
  var o = null;
  ev.opts.forEach(function (x) { if (x.tier === want) o = x; });
  if (!o) o = ev.opts[0];
  return o;
}

function play(mode, years, seed) {
  var s = ST.rt.engine.newRun(seed, {});
  var blocked = {}, promos = [], perfTrace = [];
  for (var y = 0; y < years * 12; y++) {
    if (s.over) break;
    /* 突发事件先清（不占名额） */
    var all = ST.svc.gen.instances(s);
    all.filter(function (e) { return e.incident && !e.done; }).forEach(function (ev) {
      var o = pickTier(ev, mode === 'round' ? 'pass' : mode);
      var rec = ST.svc.gen.markDone(s, ev.uid, ev.opts.indexOf(o));
      if (rec) ST.svc.apply.delta(s, rec.d || {}, { tier: rec.tier });
    });
    /* 日常：按档位挑，办满名额 */
    var list = ST.svc.gen.instances(s).filter(function (e) { return !e.done && !e.incident; });
    var left = ST.svc.gen.slotsLeft(s);
    for (var i = 0; i < list.length && left > 0; i++) {
      var ev = list[i];
      var o2 = pickTier(ev, mode === 'round' ? 'pass' : mode);
      var rec2 = ST.svc.gen.markDone(s, ev.uid, ev.opts.indexOf(o2));
      if (!rec2) continue;
      ST.svc.apply.delta(s, rec2.d || {}, { tier: rec2.tier });
      left--;
    }
    var before = s.lv;
    var r = ST.rt.engine.nextMonth(s);
    if (s.lv !== before) promos.push({ y: s.date.y, m: s.date.m, from: before, to: s.lv });
    if (s.pendingOffer && ST.svc.offers) { try { ST.svc.offers.apply(s, 0); } catch (e) {} }
    if (s.date.m === 12) {
      perfTrace.push({ y: s.date.y, lv: s.lv, perf: (s.perf && s.perf.score) || 0 });
    }
  }
  return { s: s, promos: promos, perf: perfTrace };
}

function report(mode, label) {
  var r = play(mode, 30, 777);
  var s = r.s;
  var tip = ST.svc.promote.prob(s);
  console.log('\n===== ' + label + ' =====');
  console.log('30 年后 lv=' + s.lv + ' 年龄 ' + s.age +
    ' 口碑 ' + Math.round(s.attrs.rep) + ' 僚属 ' + Math.round(s.attrs.sub) +
    ' 人脉 ' + Math.round(s.attrs.net) + ' 风险 ' + Math.round(s.attrs.risk) +
    ' 健康 ' + Math.round(s.attrs.health));
  console.log('晋升次数 ' + r.promos.length + '：' +
    r.promos.map(function (p) { return p.y + '.' + p.m + ' ' + p.from + '→' + p.to; }).join(', '));
  if (tip) {
    console.log('当前 S=' + tip.S.toFixed(3) + ' g=' + tip.g.toFixed(3) +
      ' p=' + (tip.p * 100).toFixed(1) + '%  comp=' + tip.comp + ' bias=' + tip.bias +
      ' 停留修正=' + tip.stayFix.toFixed(2));
    console.log('归一化：绩效 ' + tip.f.f1.toFixed(2) + ' 政绩 ' + tip.f.f2.toFixed(2) +
      '(累计' + tip.norms.detail.polPts + '/Bz' + tip.norms.detail.bz + ') 人脉 ' + tip.f.f3.toFixed(2) +
      ' 僚属 ' + tip.f.f4.toFixed(2) + ' 口碑 ' + tip.f.f5.toFixed(2) +
      ' 健康 ' + tip.f.f6.toFixed(2) + ' 廉洁 ' + tip.f.f7.toFixed(2));
    console.log('权重：' + JSON.stringify(tip.w));
  }
  var ca = ST.svc.promote.canApply(s);
  if (ca && ca.items) {
    console.log('前置条件：' + ca.items.map(function (i) {
      return i.label + '[' + (i.ok ? 'OK' : 'NG') + ']';
    }).join(' '));
  }
  console.log('绩效轨迹：' + r.perf.slice(-6).map(function (p) {
    return p.y + ':' + p.perf;
  }).join(' '));
}

report('pass', '圆融（全选合格）');
report('good', '务实（全选良好）');
report('great', '较真（全选优秀）');
report('poor', '糊弄（全选不合格）');
