'use strict';
/* 运行时模板变体结构诊断 */
var loaded = require('./_loadbrowser')({ skipBoot: true });
var ST = loaded.ST;
var I = ST.svc.inst;
var t = ST.content.templates.filter(function (x) { return x.id === 'project.reserve.county'; })[0];
console.log('variants=' + (t.variants ? Object.keys(t.variants).join(',') : 'null'));
console.log('bandScenes=' + (t.bandScenes ? Object.keys(t.bandScenes).join(',') : 'null'));
var s = E_new();
function E_new() { var r = ST.rt.engine.newRun(20261222, {}); ST.svc.entry.accept(r); return r; }
s.lv = 4; s.post.lv = 4; s.post.kind = 'chief';
var vv = I.variantOf(t, s);
console.log('variantOf(M chief lv4)=' + (vv ? '命中 phase=' + vv.phase + ' band=' + vv.band : 'null'));
if (vv && vv.bandViews) console.log('bandViews=' + Object.keys(vv.bandViews).join(','));
