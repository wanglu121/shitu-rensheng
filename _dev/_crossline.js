#!/usr/bin/env node
/* _dev/deptsim.js —— 换部门后事件是否换口（用户 m05689 ②）
 * 玩法：入职后把部门改成教育局，走 3.5.12 净化 + 重生成，看当月六件事的模板归属。
 */
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }

['index', 'calendar', 'ranks', 'deptprofiles', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix',
 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending'
].forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
['rng', 'perf', 'punish', 'salary', 'promote'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L5-content/names.js');
load('L5-content/orgs.js');
['template', 'instantiate', 'pool', 'generate', 'project', 'apply', 'panel'].forEach(function (n) {
  load('L2-services/' + n + '.js');
});
load('L5-content/lines/index.js');
['gov','gov-inner','dev','fin','pub','edu','dept','gov-more','dev-more','fin-more','pub-more','mca','hrss','medins','health','natres','housing','mee','mem','samr','tax','tobacco','fsr','power','transport','commerce','agri','miit','org','prop','polaff','united','cyber','office','policy','justice','culture','audit','npc','court','proc','superv','derive','dept-more','thin-more','thin-more2','thin-more3','thin-more4','thin-more5','spec-gap','web-more']
  .forEach(function (n) { load('L5-content/lines/' + n + '.js'); });
['postpath', 'worldtree', 'entry'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L3-runtime/engine.js');


var ST = global.ST, E = ST.rt.engine, G = ST.svc.gen, I = ST.svc.inst, EN = ST.svc.entry;
var DP = ST.cfg.deptprofiles;
var CASES = [
  ['县民政局','mca'], ['县人力资源和社会保障局','hrss'], ['县医疗保障局','medins'],
  ['县卫生健康委员会','health'], ['县自然资源局','natres'], ['县住房和城乡建设局','housing'],
  ['县生态环境局','mee'], ['县应急管理局','mem'], ['县市场监督管理局','samr'],
  ['县税务局','tax'], ['县烟草专卖局','tobacco'], ['县金融监督管理局','fsr'],
  ['县供电公司','power'], ['县交通运输局','transport'], ['县商务局','commerce'],
  ['县农业农村局','agri'], ['县工业和信息化局','miit'], ['县委组织部','org'],
  ['县委宣传部','prop'], ['县委政法部','polaff'], ['县委统战部','united'],
  ['县委网信办','cyber'], ['县委办公厅','gov'], ['县委政策研究室','gov'],
  ['县司法局','justice'], ['县文化和旅游局','culture'], ['县审计局','audit'],
  ['县民众代表大会','npc'], ['县人民法院','court'], ['县人民检察院','proc'],
  ['县监察院','superv'], ['县教育局','edu'], ['县财政局','fin'],
  ['县发展和改革局','dev'], ['县公安局','pub'], ['县统计局','audit'],
  ['县人民政府办公室','gov']
];
var bad = 0, total = 0;
CASES.forEach(function (cs, ci) {
  var s = E.newRun(2026 + ci);
  if (s && s.entry && s.entry.pending) { try { EN.accept(s, 0); } catch (e) {} }
  s.post.deptName = cs[0];
  s.post.band = 'county'; if (s.post.org) s.post.org.band = 'county';
  if (s.post.org) s.post.org.deptName = cs[0];
  var want = ST.cfg.panel.lineKeyOfDept(cs[0]);
  /*DBG*/ if (process.env.DBG) { var pk = I.pickable(s); console.log('dbg', cs[0], 'lineOf', I.lineOf(s), 'role', I.roleOf(s), 'pick', pk.length, pk[0] && pk[0].line); }
  if (want !== cs[1]) { console.log('MAP', cs[0], 'want', cs[1], 'got', want); bad++; }
  if (G.purge) { try { G.purge(s); } catch (e) {} }
  for (var m = 0; m < 3; m++) {
    s.post.deptName = cs[0];
    if (s.post.org) s.post.org.deptName = cs[0];
    try { G.purge(s); } catch (e) {}
    if (process.env.DBG && /人民检察|监察院/.test(cs[0])) console.log('pre-monthly', cs[0], 'dept=', s.post.deptName, 'band=', s.post.band, 'line=', I.lineOf(s), 'pool=', (s.pool||[]).length);
    try { G.monthly(s); } catch (e) { console.log('GEN', cs[0], e.message); bad++; break; }
    var evs = (s.monthEvents && s.monthEvents.items) || [];
    evs.forEach(function (it) {
      /* 突发事件（3.5.1 第 2 类）走 yearly 独立通道，允许跨条线模板 */
      if (it.incident) return;
      total++;
      var t = ST.content.templates.filter(function (x) { return x.id === it.tplId; })[0];
      if (!t) { if (it.chain || it.derived) return; }
      var line = t ? (t.line || 'gov') : '?';
      /* 合法例外：
       *   · 通用部门事务 dept（用户 m10175④：薄条线并入无专业内容的部门日常）
       *   · 派生后果 drv（用户 m10175③：久拖未办的独立第二段）
       *   · want=dept 时退 gov 本级事务（3.5.12 兜底口径） */
      var okLine = (line === cs[1])
        || (line === 'dept' && cs[1] !== 'gov')
        /* 派生线在内容库里的 line 值是 'derive'（derive.js 里 line:'derive'），
         * 早期这里只认 'drv' 前缀写法，导致派生事件被判成跨线串味。 */
        || (line === 'derive' || line === 'drv')
        || (cs[1] === 'dept' && line === 'gov');
      if (!okLine) {
        console.log('CROSS', cs[0], 'want', cs[1], 'got', line, it.tplId||it.uid);
        bad++;
      }
    });
    try { E.nextMonth(s); } catch (e) {}
  }
});
console.log('事件总数', total, '异常', bad);
process.exit(bad ? 1 : 0);
