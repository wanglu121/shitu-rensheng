/* 级别分布核查：多路线 × 多随机种子，逐月跟踪 s.lv（含年度窗口与 offer 两条晋升通道）。
 * 目的：验证「圆融到高层该卡住、较真该走得远」是否成立，以及最高层的停滞年数。 */
var path = require('path');
global.window = global;
var ST = require('./_loadall.js')();

function pickTier(ev, want) {
  var o = null;
  ev.opts.forEach(function (x) { if (x.tier === want) o = x; });
  return o || ev.opts[0];
}

function play(mode, years, seed) {
  var s = ST.rt.engine.newRun(seed, {});
  var lastLv = s.lv, lastY = s.date.y, gap = 0, maxGap = 0, gapAtLv = 0;
  var trace = [];
  for (var i = 0; i < years * 12; i++) {
    if (s.over) break;
    ST.svc.gen.instances(s).filter(function (e) { return e.incident && !e.done; }).forEach(function (ev) {
      var o = pickTier(ev, mode);
      var rec = ST.svc.gen.markDone(s, ev.uid, ev.opts.indexOf(o));
      if (rec) ST.svc.apply.delta(s, rec.d || {}, { tier: rec.tier });
    });
    var list = ST.svc.gen.instances(s).filter(function (e) { return !e.done && !e.incident; });
    var left = ST.svc.gen.slotsLeft(s);
    for (var k = 0; k < list.length && left > 0; k++) {
      var ev2 = list[k];
      var o2 = pickTier(ev2, mode);
      var rec2 = ST.svc.gen.markDone(s, ev2.uid, ev2.opts.indexOf(o2));
      if (!rec2) continue;
      ST.svc.apply.delta(s, rec2.d || {}, { tier: rec2.tier });
      left--;
    }
    ST.rt.engine.nextMonth(s);
    if (s.pendingOffer && ST.svc.offers) { try { ST.svc.offers.apply(s, 0); } catch (e) { } }
    if (s.lv !== lastLv) {
      if (s.date.y - lastY > maxGap) { maxGap = s.date.y - lastY; gapAtLv = lastLv; }
      trace.push(s.date.y + ':' + lastLv + '>' + s.lv);
      lastLv = s.lv; lastY = s.date.y;
    }
  }
  var endGap = s.date.y - lastY;
  if (endGap > maxGap) { maxGap = endGap; gapAtLv = lastLv; }
  return {
    lv: s.lv, over: s.over ? s.over.reason : null, age: s.age, y: s.date.y,
    promos: trace.length, maxGap: maxGap, gapAtLv: gapAtLv, trace: trace,
    attrs: { rep: Math.round(s.attrs.rep), sub: Math.round(s.attrs.sub), net: Math.round(s.attrs.net), risk: Math.round(s.attrs.risk), health: Math.round(s.attrs.health) }
  };
}

var MODES = [['pass', '圆融'], ['good', '务实'], ['great', '较真'], ['poor', '糊弄']];
var SEEDS = [11, 22, 33, 44, 55, 66, 77, 88, 99, 123];

MODES.forEach(function (m) {
  var lvs = [], gaps = [], overs = 0, rows = [];
  SEEDS.forEach(function (sd) {
    var r = play(m[0], 35, sd);
    lvs.push(r.lv); gaps.push(r.maxGap);
    if (r.over) overs++;
    rows.push(r);
  });
  var avgLv = lvs.reduce(function (a, b) { return a + b; }, 0) / lvs.length;
  var avgGap = gaps.reduce(function (a, b) { return a + b; }, 0) / gaps.length;
  console.log('\n===== ' + m[1] + '（' + m[0] + '） 10 局 =====');
  console.log('终局级别：' + lvs.join(',') + '  平均 ' + avgLv.toFixed(2) + '  最高 ' + Math.max.apply(null, lvs));
  console.log('最长停滞：' + gaps.join(',') + ' 年  平均 ' + avgGap.toFixed(1) + ' 年');
  console.log('出局局数：' + overs + '/10');
  console.log('停滞最长的那局停在等级：' + rows.map(function (r, i) { return r.gapAtLv; }).join(','));
  console.log('样例轨迹（种子 11）：' + (rows[0].trace.slice(-12).join('  ') || '无晋升'));
  console.log('  终局年龄 ' + rows[0].age + ' 属性 ' + JSON.stringify(rows[0].attrs));
});
