/* 属性敏感度核查（用户 2026-11-09：其他数值是不是也不影响难度）。
 *
 * 做法：所有路线**都选「良好」档**（绩效口径完全一致，排除档位差异），
 * 只改变「本月挑哪三件事办」——即在不牺牲绩效的前提下，把资源导向
 * 政绩 / 人脉 / 口碑 / 僚属 / 风险中的一项。这样比较出的差距，
 * 只可能来自属性本身，不会混进「选了更差的档」。
 *
 * 输出：终局级别、达到副厅/正厅/省部级及以上的比例。 */
var ST = require('./_loadall.js')();

function recover(s) {
  if (ST.svc.rest.can(s, 'sportFree').ok) ST.svc.rest.apply(s, 'sportFree');
  if (s.attrs.health < 70 && ST.svc.rest.can(s, 'rest').ok) ST.svc.rest.apply(s, 'rest');
}
function goodOpt(ev) {
  var o = null;
  ev.opts.forEach(function (x) { if (x.tier === 'good') o = x; });
  return o || ev.opts[0];
}
function gain(o, mode) {
  var d = o.d || {};
  switch (mode) {
    case 'pol': return (d.pol || 0);
    case 'net': return (d.net || 0);
    case 'rep': return (d.rep || 0);
    case 'sub': return (d.sub || 0);
    case 'risk': return -(d.risk || 0);
    default: return 0;
  }
}

function play(mode, seed) {
  var s = ST.rt.engine.newRun(seed, {});
  var maxLv = s.lv;
  for (var i = 0; i < 55 * 12; i++) {
    if (s.over) break;
    /* 突发件必须处理（不占名额），档位同样取良好 */
    ST.svc.gen.instances(s).filter(function (e) { return e.incident && !e.done; }).forEach(function (ev) {
      var o = goodOpt(ev);
      var r = ST.svc.gen.markDone(s, ev.uid, ev.opts.indexOf(o));
      if (r) ST.svc.apply.delta(s, r.d || {}, { tier: r.tier });
    });
    var list = ST.svc.gen.instances(s).filter(function (e) { return !e.done && !e.incident; });
    var left = ST.svc.gen.slotsLeft(s);
    if (mode !== 'none') {
      /* 按目标属性排序后择优 —— 只改变「办哪三件」，不改「办成什么档」 */
      list = list.slice().sort(function (a, b) {
        return gain(goodOpt(b), mode) - gain(goodOpt(a), mode);
      });
    }
    for (var k = 0; k < list.length && left > 0; k++) {
      var ev2 = list[k];
      var o2 = goodOpt(ev2);
      var r2 = ST.svc.gen.markDone(s, ev2.uid, ev2.opts.indexOf(o2));
      if (!r2) continue;
      ST.svc.apply.delta(s, r2.d || {}, { tier: r2.tier });
      left--;
    }
    recover(s);
    ST.rt.engine.nextMonth(s);
    if (s.pendingOffer && ST.svc.offers) { try { ST.svc.offers.apply(s, 0); } catch (e) { } }
    if (s.lv > maxLv) maxLv = s.lv;
  }
  return { lv: s.lv, maxLv: maxLv, age: s.age, over: s.over ? s.over.reason : null, attrs: s.attrs };
}

var MODES = [
  ['none', '不挑（顺序办）'],
  ['pol', '政绩优先'],
  ['net', '人脉优先'],
  ['rep', '口碑优先'],
  ['sub', '僚属优先'],
  ['risk', '风险规避优先']
];
var SEEDS = [];
for (var sd = 1; sd <= 30; sd++) SEEDS.push(sd * 17 + 3);

console.log('全部走「良好」档（绩效一致），只改变本月办哪三件；30 局 × 到退休\n');
MODES.forEach(function (m) {
  var lvs = [], maxs = [], up = { bureau: 0, dept: 0, prov: 0 }, overs = 0, attrs = [];
  SEEDS.forEach(function (seed) {
    var r = play(m[0], seed);
    lvs.push(r.lv); maxs.push(r.maxLv);
    if (r.maxLv >= 6) up.dept++;
    if (r.maxLv >= 7) up.bureau++;
    if (r.maxLv >= 8) up.prov++;
    if (r.over && r.over !== 'retire') overs++;
    attrs.push(r.attrs);
  });
  var avg = function (a) { return a.reduce(function (x, y) { return x + y; }, 0) / a.length; };
  var avgAttr = function (k) { return avg(attrs.map(function (a) { return a[k] || 0; })).toFixed(0); };
  console.log('===== ' + m[1] + ' =====');
  console.log('  终局级别 平均 ' + avg(lvs).toFixed(2) + '（最高 ' + Math.max.apply(null, maxs) + '）' +
    '  到达副厅 ' + up.dept + '/30  正厅 ' + up.bureau + '/30  省部 ' + up.prov + '/30  非正常结束 ' + overs);
  console.log('  终局属性  口碑 ' + avgAttr('rep') + ' · 僚属 ' + avgAttr('sub') + ' · 人脉 ' + avgAttr('net') +
    ' · 风险 ' + avgAttr('risk') + ' · 健康 ' + avgAttr('health'));
});
