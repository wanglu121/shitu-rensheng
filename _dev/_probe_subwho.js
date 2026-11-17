/* 插桩：记录每次 attrs.sub 变动的来源与量，定位僚属值下滑的真凶 */
'use strict';
global.window = global;
var ST = require('./_loadall.js')();
var E = ST.rt.engine;
var M = ST.model;
var ledger = {};
var origAdd = M.addAttr;
M.addAttr = function (s, key, delta) {
  if (key === 'sub' && delta) {
    var st = new Error().stack.split('\n')[2] || '?';
    var m = st.match(/([A-Za-z0-9_.-]+\.js):(\d+)/);
    var k = m ? m[1].split(/[\\/]/).pop() + ':' + m[2] : st.trim().slice(0, 60);
    ledger[k] = (ledger[k] || 0) + delta;
  }
  return origAdd(s, key, delta);
};
var play = require('./_play.js')(ST);
var s = E.newRun(77001, {});
for (var m = 0; m < 60 && !s.over; m++) { play(s, 'mix'); E.nextMonth(s); if (s.pendingOffer && E.resolvePending) E.resolvePending(s, 'best'); }
console.log('60 月后 sub=' + s.attrs.sub);
Object.keys(ledger).sort(function (a, b) { return ledger[a] - ledger[b]; }).forEach(function (k) { console.log('  ' + k + '  Σ=' + ledger[k].toFixed(2)); });
