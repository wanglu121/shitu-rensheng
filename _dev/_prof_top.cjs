'use strict';
/* 解析 --cpu-prof 输出的 cpuprofile，按函数聚合热点。用法：node _prof_top.cjs <profile文件> [topN] */
var fs = require('fs');
var file = process.argv[2];
var topN = Number(process.argv[3] || 20);
var d = JSON.parse(fs.readFileSync(file, 'utf8'));
var nodes = d.nodes || [];
var byId = {};
nodes.forEach(function (n) { byId[n.id] = n; });
var byF = {};
nodes.forEach(function (n) {
  if (!n || !n.callFrame) return;
  var cf = n.callFrame;
  var f = (cf.functionName || '(anon)') + ' @' + (cf.url || '').split('/').pop() + ':' + cf.lineNumber;
  byF[f] = (byF[f] || 0) + (n.hitCount || 0);
});
var total = 0;
Object.keys(byF).forEach(function (k) { total += byF[k]; });
console.log('total samples:', total, ' nodes:', nodes.length);
Object.keys(byF).map(function (k) { return [k, byF[k]]; })
  .sort(function (a, b) { return b[1] - a[1]; })
  .slice(0, topN)
  .forEach(function (e) { console.log((e[1] * 100 / total).toFixed(1) + '%  ' + e[0]); });
