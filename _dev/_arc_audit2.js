/* _arc_audit2.js —— 事务形态扩建审计：各触发类别的模板数与线分布 */
'use strict';
var LOADED = require('./_loadbrowser.js')();
var ST = LOADED.ST;
if (!ST || !ST.svc) { console.error('加载失败：', LOADED.bad); process.exit(2); }
var G = ST.svc.gen;
var all = ST.content.all();

function bucket(t) {
  if (t.variants) return 'variants主题族';
  var ln = t.line || 'gov';
  if (ln === 'follow') return 'follow后续';
  if (ln === 'derive') return 'derive衍生';
  if (ln === 'link') return 'link联动链';
  if (t.id && t.id.indexOf('lk.') === 0) return 'link联动链';
  if (t.chain || t.stage) return 'project项目链';
  if (G.isFollowTpl(t)) return '领导关注→follow';
  if (t.source === 'incident') return '突发→inc后续';
  if (t.flags && t.flags.corrupt) return '违纪→disc后续';
  if (t.flags && t.flags.overreach) return '越权→ovr后续';
  if (t.source === 'key' || t.key) return '重点→key后续';
  return '一次办结';
}
var cnt = {}, byLine = {};
all.forEach(function (t) {
  var b = bucket(t);
  cnt[b] = (cnt[b] || 0) + 1;
  byLine[b] = byLine[b] || {};
  var ln = t.line || 'gov';
  byLine[b][ln] = (byLine[b][ln] || 0) + 1;
});
Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; }).forEach(function (b) {
  var lines = Object.keys(byLine[b]).map(function (k) { return k + ':' + byLine[b][k]; }).join(' ');
  console.log(cnt[b] + '\t' + b + '\t[' + lines + ']');
});
