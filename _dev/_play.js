/* 跑批用的「每月办满 3 件」策略器（M2 引擎版）
 * mode: good=总选最优档 / lazy=总选最差档 / mix=随机
 * 用法：var play = require('./_play.js')(ST);  play(s, 'good');
 */
module.exports = function (ST) {
  var TIER = { poor: 0, pass: 1, good: 2, great: 3 };
  return function play(s, mode) {
    var list = ST.svc.gen.instances(s).sort(function (a, b) {
      return (b.required ? 1 : 0) - (a.required ? 1 : 0);
    });
    var done = 0;
    list.forEach(function (ev) {
      if (!ev.noSlot && ST.svc.gen.slotsLeft(s) <= 0) return;
      var doneRec = (s.monthEvents.done || []).some(function (r) { return (r.uid || r.id) === ev.uid; });
      if (doneRec) return;
      var opts = ev.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; });
      var pick = mode === 'good' ? opts[0]
        : mode === 'lazy' ? opts[opts.length - 1]
        /* avg：走中间路线——挑「合格」档，多数模板里就是第二/第三个选项，不碰涉腐 */
        : mode === 'avg' ? (opts.filter(function (o) { return o.tier === 'pass'; })[0] || opts[1] || opts[0])
        /* mix＝普通玩家：在三个「不是最差」的选项里随手挑，不会主动去选明知违纪的那条。
         * 原来是在四个选项里均匀随机，等于把「随机」当成「一半时间在违纪」，
         * 结果普通玩家 7 折概率被开除，档位设计失去意义。最差路线交给 lazy。 */
        : (function () {
            var ok = opts.filter(function (o) { return o.tier !== 'poor'; });
            var pool = ok.length ? ok : opts;
            return pool[Math.floor(ST.svc.rng.stream(s, 'pick').next() * pool.length)];
          })();
      var idx = ev.opts.indexOf(pick);
      var rec = ST.svc.gen.resolve(s, ev.uid, idx);
      if (!rec) return;
      done++;
    });
    return done;
  };
};
