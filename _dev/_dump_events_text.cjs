#!/usr/bin/env node
'use strict';
/* 只读探针：开局后打印前 N 个月玩家真实看到的事件卡文案（标题+正文+选项） */
var LB = require('./_loadbrowser.js')();
var ST = LB.ST;
var E = ST.rt.engine, G = ST.svc.gen, EN = ST.svc.entry;

var SEED = Number(process.argv[2] || 81900);
var NMONTHS = Number(process.argv[3] || 4);

var s = E.newRun(SEED);
EN.accept(s);

for (var mi = 0; mi < NMONTHS; mi++) {
  var me = s.monthEvents || { items: [] };
  console.log('\n===== 第' + (mi + 1) + '个月 (' + s.date.y + '-' + s.date.m + ') 岗位:' + (s.post && s.post.deptName) + ' ' + (s.post && s.post.name) + ' =====');
  (me.items || []).forEach(function (x, i) {
    if (!x || x.incident) return;
    var t = (ST.content.all ? ST.content.all() : ST.content.templates).filter(function (q) { return q.id === x.tplId; })[0];
    var inst = null;
    try { inst = G.instance(s, x); } catch (e) {}
    var title = (inst && inst.title) || (t && t.title) || x.tplId;
    var body = (inst && (inst.body || inst.text)) || (t && (t.body || t.text)) || '';
    var opts = (inst && inst.options) || (t && t.options) || [];
    console.log('\n[' + (i + 1) + '] ' + title + '   (tpl=' + x.tplId + ')');
    if (body) console.log('    ' + String(body).replace(/\n/g, '\n    '));
    (opts || []).slice(0, 4).forEach(function (o) {
      console.log('    · ' + ((o && (o.label || o.text)) || JSON.stringify(o)).slice(0, 80));
    });
  });
  var todo = (me.items || []).filter(function (x) { return x && !x.incident && x.tplId !== 'chain'; }).slice(0, 4);
  todo.forEach(function (x) { try { G.markDone(s, x.uid, 0); } catch (e) {} });
  try { ST.svc.rest ? null : null; } catch (e) {}
  // 推进下个月：找 pool 的月结入口
  try { E.nextMonth(s); } catch (e) { console.log('ADVANCE FAIL: ' + e.message); break; }
}
