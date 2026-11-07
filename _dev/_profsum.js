/* 读取 --cpu-prof 输出，按函数自耗时排序 */
var fs = require('fs');
var d = process.argv[2];
var f = fs.readdirSync(d).filter(function (x) { return /\.cpuprofile$/.test(x); })[0];
var p = JSON.parse(fs.readFileSync(d + '/' + f, 'utf8'));
var byId = {}; p.nodes.forEach(function (n) { byId[n.id] = n; });
var dt = {};
p.timeDeltas.forEach(function (dl, i) { var id = p.samples[i]; dt[id] = (dt[id] || 0) + dl; });
var self = {};
Object.keys(dt).forEach(function (id) {
  var n = byId[id]; if (!n) return;
  var fr = n.callFrame;
  var url = String(fr.url || '').split(/[\\/]/).pop();
  var k = (fr.functionName || '?') + ' @' + url + ':' + (fr.lineNumber + 1);
  self[k] = (self[k] || 0) + dt[id];
});
var tot = 0; Object.keys(self).forEach(function (k) { tot += self[k]; });
console.log('total ' + (tot / 1e6).toFixed(1) + 's');
Object.keys(self).map(function (k) { return [k, self[k]]; })
  .sort(function (a, b) { return b[1] - a[1]; })
  .slice(0, 15)
  .forEach(function (e) { console.log((e[1] / 1e6).toFixed(2) + 's  ' + e[0]); });
