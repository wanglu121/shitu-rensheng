/* 效应层诊断：廉洁 / 面板分化 / 搁置代价 / 人脉概率
 * 用法：node _dev/effectdiag.js
 * 口径：模拟 30 年，每局 5 个种子取均值，只跑规则层（不渲染）。 */
global.window = global;
var ST = require('./_loadall.js')();

function pickTier(ev, tier) {
  for (var i = 0; i < ev.opts.length; i++) if (ev.opts[i].tier === tier) return ev.opts[i];
  return ev.opts[0];
}

/* 策略：
 *  great 全选优秀 / pass 全选合格 / poor 全选差
 *  trap   优先接「涉腐」选项（模拟被围猎的人）
 *  lazy   每月只办 1 件（其余全部搁置）
 *  cluster 优先办指定条线的事（看面板分化） */
function play(mode, years, seed, cluster) {
  var s = ST.rt.engine.newRun(seed, {});
  var yr = { gdp: 0, bud: 0, env: 0, debt: 0, n: 0 };
  var lastY = { gdp: s.panels.gdp, bud: s.panels.budget, env: s.panels.env, debt: s.panels.debt };
  var polSum = 0;
  for (var y = 0; y < years * 12; y++) {
    if (s.over) break;
    /* 突发事件先清（不占名额） */
    var all = ST.svc.gen.instances(s);
    all.filter(function (e) { return e.incident && !e.done; }).forEach(function (ev) {
      var oo = pickTier(ev, 'pass');
      if (mode === 'trap') {
        var bad = ev.opts.filter(function (o) { return o.mods && (o.mods.corrupt || o.mods.ledger); })[0];
        if (bad) oo = bad;
      }
      var rec = ST.svc.gen.markDone(s, ev.uid, ev.opts.indexOf(oo));
      if (rec) ST.svc.apply.delta(s, rec.d || {}, { tier: rec.tier });
    });
    var list = ST.svc.gen.instances(s).filter(function (e) { return !e.done && !e.incident; });
    if (cluster) {
      list.sort(function (a, b) {
        return (b.cluster === cluster ? 1 : 0) - (a.cluster === cluster ? 1 : 0);
      });
    }
    var slots = ST.svc.gen.slotsLeft(s);
    if (mode === 'lazy') slots = Math.min(1, slots);
    for (var i = 0, n = 0; i < list.length && n < slots; i++) {
      var ev = list[i];
      var tier = 'pass';
      if (mode === 'great') tier = 'great';
      else if (mode === 'poor') tier = 'poor';
      else if (mode === 'trap') {
        var bad = ev.opts.filter(function (o) { return o.mods && (o.mods.corrupt || o.mods.ledger); })[0];
        var oo = bad || pickTier(ev, 'pass');
        var rec0 = ST.svc.gen.markDone(s, ev.uid, ev.opts.indexOf(oo));
        if (!rec0) continue;
        ST.svc.apply.delta(s, rec0.d || {}, { tier: rec0.tier });
        n++; continue;
      }
      var o = pickTier(ev, tier);
      var rec = ST.svc.gen.markDone(s, ev.uid, ev.opts.indexOf(o));
      if (!rec) continue;
      ST.svc.apply.delta(s, rec.d || {}, { tier: rec.tier });
      n++;
    }
    ST.rt.engine.nextMonth(s);
    /* 面板年化增长：跨层级调动会换量级，只能按「同年同比」累加，不能拿末年除初年 */
    if (s.date.m === 1 && s.panels) {
      if (lastY.gdp > 0) yr.gdp += Math.log(s.panels.gdp / lastY.gdp);
      if (lastY.bud > 0 && s.panels.budget > 0) yr.bud += Math.log(s.panels.budget / lastY.bud);
      yr.env += (s.panels.env - lastY.env);
      if (lastY.debt > 0 && s.panels.debt > 0) yr.debt += Math.log(s.panels.debt / lastY.debt);
      yr.n++;
      lastY = { gdp: s.panels.gdp, bud: s.panels.budget, env: s.panels.env, debt: s.panels.debt };
    }
    /* 晋升成功后是「推 N 岗、择 1」，不择岗就永远卡在待定 —— 批量跑批里总选第 1 个 */
    if (s.pendingOffer && ST.svc.offers) {
      try { ST.svc.offers.apply(s, 0); } catch (e) { }
    }
  }
  var P = s.panels || {};
  return {
    over: s.over ? s.over.reason : '-',
    lv: s.lv, age: s.age,
    rep: Math.round(s.attrs.rep), sub: Math.round(s.attrs.sub),
    net: Math.round(s.attrs.net), clean: Math.round(s.attrs.clean),
    health: Math.round(s.attrs.health),
    pol: Math.round(ST.model.polTotal(s)),
    risk: Math.round(s.reviewRisk || 0),
    /* 面板按「年化增长率」报：跨层级调动会换量级，绝对值与倍数都不可比 */
    gdpYr: yr.n ? Math.round((Math.exp(yr.gdp / yr.n) - 1) * 1000) / 10 : 0,
    budYr: yr.n ? Math.round((Math.exp(yr.bud / yr.n) - 1) * 1000) / 10 : 0,
    envYr: yr.n ? Math.round(yr.env / yr.n * 100) / 100 : 0,
    debtYr: yr.n ? Math.round((Math.exp(yr.debt / yr.n) - 1) * 1000) / 10 : 0,
    pun: (s.punish || []).length
  };
}

var SEEDS = [111, 222, 333, 444, 555];
function avg(rows, k) {
  var v = rows.reduce(function (a, r) { return a + (typeof r[k] === 'number' ? r[k] : 0); }, 0);
  return Math.round(v / rows.length * 10) / 10;
}
function run(label, mode, years, cluster) {
  var rows = SEEDS.map(function (sd) { return play(mode, years, sd, cluster); });
  console.log(label.padEnd(18),
    '职级', String(avg(rows, 'lv')).padStart(4),
    '| 口碑', String(avg(rows, 'rep')).padStart(5),
    '僚属', String(avg(rows, 'sub')).padStart(4),
    '人脉', String(avg(rows, 'net')).padStart(4),
    '廉洁', String(avg(rows, 'clean')).padStart(4),
    '健康', String(avg(rows, 'health')).padStart(3),
    '| 政绩', String(avg(rows, 'pol')).padStart(4),
    '风险', String(avg(rows, 'risk')).padStart(3),
    '处分', String(avg(rows, 'pun')).padStart(3),
    '| GDP %/年', String(avg(rows, 'gdpYr')).padStart(5),
    '财政%/年', String(avg(rows, 'budYr')).padStart(5),
    '环境点/年', String(avg(rows, 'envYr')).padStart(5),
    '债务%/年', String(avg(rows, 'debtYr')).padStart(5),
    '| 结局', rows.map(function (r) { return r.over; }).join(','));
  return rows;
}

console.log('=== 一、四档打法 30 年画像（廉洁是否随打法分化）===');
run('全选优秀(较真)', 'great', 30);
run('全选合格(圆融)', 'pass', 30);
run('全选差(糊弄)', 'poor', 30);
run('优先伸手(围猎)', 'trap', 30);
run('每月只办 1 件', 'lazy', 30);

console.log('\n=== 二、单件事件的面板影响（同一档位「优秀」，按条线）===');
console.log('条线'.padEnd(16) + '件数' + '  GDP‰/件  财政‰/件  环境点/件  债务‰/件  廉洁/件');
(function () {
  var s = ST.rt.engine.newRun(111, {});
  var byC = {};
  (ST.content.templates || []).forEach(function (t) {
    if (t.source === 'incident') return;
    var go = null;
    (t.opts || []).forEach(function (o) { if (o.tier === 'great') go = o; });
    var d = ST.svc.inst.optDelta(s, 'great', t.size || 1, (go && go.mods) || {}, t);
    if (!d) return;
    var k = t.cluster || '(none)';
    var acc = byC[k] = byC[k] || { n: 0, gdp: 0, fin: 0, env: 0, debt: 0, clean: 0 };
    acc.n++;
    ['gdp', 'fin', 'env', 'debt'].forEach(function (f) {
      acc[f] += ((d.panW && typeof d.panW[f] === 'number') ? d.panW[f] : 1) *
        (ST.cfg.settle.panelDelta.great[f] || 0) * (t.size || 1);
    });
    acc.clean += d.clean || 0;
  });
  Object.keys(byC).sort(function (a, b) { return byC[b].n - byC[a].n; }).forEach(function (k) {
    var v = byC[k];
    console.log(k.padEnd(16) + String(v.n).padStart(4) +
      (v.gdp / v.n).toFixed(3).padStart(9) + (v.fin / v.n).toFixed(3).padStart(10) +
      (v.env / v.n).toFixed(4).padStart(11) + (v.debt / v.n).toFixed(3).padStart(10) +
      (v.clean / v.n).toFixed(3).padStart(8));
  });
  console.log('（招商/城建/交通推 GDP 与债务、压环境；农水压 GDP、抬环境；法检/档案几乎不动经济格）');
})();

console.log('\n=== 三、分年走势（全选合格）===');
[5, 10, 20, 30].forEach(function (y) { run('  ' + y + ' 年', 'pass', y); });

console.log('\n=== 四、配置自检 ===');
var errs = ST.cfg.check().filter(function (x) { return !x.ok; });
console.log(errs.length ? errs.map(function (x) { return '  ✗ ' + x.key + '：' + x.msg; }).join('\n') : '  全部通过');
