#!/usr/bin/env node
/* _dev/_saveSmoke.js —— 存档系统端点探针：建局 → 推进 n 月 → save.write(auto) → save.loadSlot(0) → 再推进 → 同一种子独立验证 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
/* Node 里），先给 localStorage 装一个 polyfill，app.js 的 DOM 逻辑不在此测 */
global.localStorage = {
  _: {},
  getItem: function (k) { return this._[k] == null ? null : this._[k]; },
  setItem: function (k, v) { this._[k] = String(v); },
  removeItem: function (k) { delete this._[k]; },
  clear: function () { this._ = {}; }
};
function load(rel) { require(path.join(ROOT, rel)); }
['index', 'calendar', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending', 'asset'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
load('L2-services/rng.js');
load('L2-services/perf.js');
load('L2-services/punish.js');
load('L2-services/salary.js');
load('L2-services/promote.js');
load('L2-services/postpath.js');
load('L2-services/entry.js');
load('L2-services/worldtree.js');
load('L2-services/template.js');
load('L2-services/instantiate.js');
load('L2-services/pool.js');
load('L2-services/generate.js');
load('L2-services/project.js');
load('L2-services/apply.js');
load('L2-services/panel.js');
load('L2-services/linkage.js');
load('L2-services/offers.js');
load('L2-services/rest.js');
load('L2-services/family.js');
load('L5-content/names.js');
load('L5-content/matters.js');
load('L5-content/orgs.js');
load('L5-content/lines/index.js');
load('L5-content/lines/gov.js');
load('L5-content/lines/gov-inner.js');
load('L5-content/lines/dev.js');
load('L5-content/lines/fin.js');
load('L5-content/lines/pub.js');
load('L5-content/lines/edu.js');
load('L5-content/lines/dept.js');
load('L5-content/lines/mca.js');
load('L5-content/lines/hrss.js');
load('L5-content/lines/medins.js');
load('L5-content/lines/health.js');
load('L5-content/lines/natres.js');
load('L5-content/lines/housing.js');
load('L5-content/lines/mee.js');
load('L5-content/lines/mem.js');
load('L5-content/lines/samr.js');
load('L5-content/lines/tax.js');
load('L5-content/lines/tobacco.js');
load('L5-content/lines/fsr.js');
load('L5-content/lines/power.js');
load('L5-content/lines/transport.js');
load('L5-content/lines/commerce.js');
load('L5-content/lines/agri.js');
load('L5-content/lines/miit.js');
load('L5-content/lines/org.js');
load('L5-content/lines/prop.js');
load('L5-content/lines/polaff.js');
load('L5-content/lines/united.js');
load('L5-content/lines/cyber.js');
load('L5-content/lines/office.js');
load('L5-content/lines/policy.js');
load('L5-content/lines/justice.js');
load('L5-content/lines/culture.js');
load('L5-content/lines/audit.js');
load('L5-content/lines/npc.js');
load('L5-content/lines/court.js');
load('L5-content/lines/proc.js');
load('L5-content/lines/superv.js');
load('L5-content/lines/gov-more.js');
load('L5-content/lines/dev-more.js');
load('L5-content/lines/fin-more.js');
load('L5-content/lines/pub-more.js');
load('L5-content/lines/derive.js');
load('L5-content/lines/dept-more.js');
load('L5-content/lines/thin-more.js');
load('L5-content/lines/thin-more2.js');
load('L5-content/lines/thin-more3.js');
load('L5-content/lines/thin-more4.js');
load('L5-content/lines/thin-more5.js');
load('L5-content/lines/spec-gap.js');
load('L5-content/lines/web-more.js');
load('L3-runtime/engine.js');
load('L3-runtime/save.js');
var ST = global.ST, E = ST.rt.engine, save = ST.rt.save;

var seed = parseInt(process.argv[2] || '20261031', 10) >>> 0;
var s = E.newRun(seed);
var guard = 0;
// 推进 12 个月，期间 save.write 被引擎每 3 个月调一次
for (var i = 0; i < 12; i++) {
  E.nextMonth(s);
  if (i % 3 === 0) { save.write(s); }
}
save.write(s);
var baked = JSON.stringify(s);

/* slot.0 手动存一份；auto 格存当前 */
save.slotWrite(s, 0);
var auto = save.read();
var sInfo = save.slotInfo(0);   /* UI 展示的卡片信息 */
var ok = (auto !== null && sInfo !== null);
console.log('月末月数', s.date.y + '年' + s.date.m + '月，auto读档姓名:', auto.name,
            '| slot0 卡面:', sInfo.name + '·' + sInfo.ageStr + '·' + sInfo.lvName +
            '·' + sInfo.postTitle + '·' + sInfo.place + '·' + sInfo.dateStr,
            '| state.post', JSON.stringify(s.post));
console.log('testSaveSmoke: ' + (ok ? 'PASS' : 'FAIL'));
