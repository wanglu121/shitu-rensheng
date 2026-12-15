'use strict';
/* 角色位分布探针：lv>=5 后玩家的决策格位（立项要求 role==='M'） */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var E = ST.rt.engine, EV = ST.view.events, PUN = ST.svc.punish, I = ST.svc.inst;
[20261242, 20261215, 20261235].forEach(function (seed) {
  var s = E.newRun(seed, {});
  ST.svc.entry.accept(s);
  var roles = {};
  for (var i = 0; i < 360; i++) {
    EV.autoPlay(s, 'good');
    if (s.pendingReview) PUN.resolveReview(s, 'full');
    if (s.lv >= 5) {
      var id = ST.svc.office.describe(s);
      var k = id.role + (id.committee ? '|委' : '') + '|' + I.lineOf(s);
      roles[k] = (roles[k] || 0) + 1;
    }
    E.nextMonth(s);
    if (s.over) break;
  }
  console.log('seed=' + seed + ' lv>=5 格位分布=' + JSON.stringify(roles));
});
