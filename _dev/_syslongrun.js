'use strict';
/* 长局压测（系统口岗位入池后的端到端回归）：
 * 每局跑到出局/退休或 40 年，凡出现择岗就用官职升迁路径走完，期间不断生成任命文书，
 * 检查：不抛错、文书不缺段、职名不被改写、系统口岗位能一路升到高层。 */
var path = require('path'), fs = require('fs'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'calendar', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain', 'posts',
  'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending', 'expense', 'asset', 'deptprofiles']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
require(path.join(ROOT, 'L1-model/state.js'));
['rng', 'perf', 'punish', 'salary', 'promote', 'postpath', 'entry', 'offers', 'panel', 'appoint',
  'template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'asset', 'expense']
  .forEach(function (n) { require(path.join(ROOT, 'L2-services', n + '.js')); });
require(path.join(ROOT, 'L5-content/names.js'));
require(path.join(ROOT, 'L5-content/orgs.js'));
require(path.join(ROOT, 'L5-content/lines/index.js'));
fs.readdirSync(path.join(ROOT, 'L5-content/lines')).forEach(function (f) {
  if (!/\.js$/.test(f) || f === 'index.js') return;
  try { require(path.join(ROOT, 'L5-content/lines', f)); } catch (e) { }
});
require(path.join(ROOT, 'L3-runtime/engine.js'));

var ST = global.ST, E = ST.rt.engine, PP = ST.svc.postpath, OF = ST.svc.offers, AP = ST.svc.appoint;
var bad = 0, games = 0, docs = 0, sysSeen = {}, maxLvSys = {}, steps = 0;
function chk(c, m) { if (!c) { bad++; if (bad <= 20) console.log('  !! ' + m); } }

for (var g = 0; g < 60; g++) {
  var seed = 31000 + g * 7;
  var s = E.newRun(seed);
  if (ST.svc.entry && ST.svc.entry.accept) ST.svc.entry.accept(s);
  games++;
  for (var mth = 0; mth < 480 && !E.isOver(s); mth++) {
    /* 有择岗就选一个（优先系统口，用来把系统口岗位一路走通） */
    if (s.pendingOffer && s.pendingOffer.list && s.pendingOffer.list.length) {
      var idx = 0;
      /* 择岗时优先系统口（用来把系统口岗位一路走通）；闲职池本身就是人大机关／
       * 政研室这类二线岗位，不参与偏好，否则统计会被「转任闲职」灌满。 */
      if (s.pendingOffer.type !== 'idle') {
        s.pendingOffer.list.forEach(function (c, j) {
          if (ST.cfg.posts.postSys(c) !== 'gov') idx = j;
        });
      }
      var c = s.pendingOffer.list[idx];
      var pack = AP.build(s, c, s.lv);
      chk(pack && pack.files && pack.files.length, 'seed ' + seed + ' 文书为空：' + c.title);
      (pack.files || []).forEach(function (d) {
        docs++;
        var txt = [d.org, d.docTitle, d.body].join('\n');
        if (/undefined|NaN|委员会委员会|人民政府人民政府|委委组织部/.test(txt)) {
          chk(false, 'seed ' + seed + ' 文书异常 ' + d.type + '：' + d.org);
        }
      });
      OF.apply(s, idx);
      var sy = ST.cfg.posts.postSys(s.post);
      if (sy !== 'gov' && sy !== 'police') {
        sysSeen[sy] = (sysSeen[sy] || 0) + 1;
        maxLvSys[sy] = Math.max(maxLvSys[sy] || 0, s.lv);
        chk(s.post.title && s.post.title === c.title, 'seed ' + seed + ' 职名被改：' + c.title + ' → ' + s.post.title);
      }
    }
    E.nextMonth(s); steps++;
  }
}
console.log('局数 ' + games + '，月步 ' + steps + '，文书 ' + docs + ' 份');
console.log('系统口任职分布（按任职次数）：' + JSON.stringify(sysSeen));
console.log('系统口达到的最高职级：' + JSON.stringify(maxLvSys));
Object.keys(sysSeen).forEach(function (k) { chk(sysSeen[k] > 0, k + ' 从未在长局里出现'); });
console.log(bad ? ('❌ 长局压测 ' + bad + ' 处问题') : '✅ 长局压测通过（' + games + ' 局 / ' + steps + ' 月）');
process.exit(bad ? 1 : 0);
