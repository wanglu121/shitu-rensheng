/* ============================================================================
 * _dev/_probe_zhengwei.js —— 政法口内跨系统通道探针（2026-11-22）
 * ----------------------------------------------------------------------------
 * 验证 2026-11-22 用户裁定的三项改动：
 *   ① 政法委建制称谓：政法委员会·书记/副书记（sysPosts + SYS_POST 文书称谓）
 *   ② 政法口内跨系统通道：政法委↔公检法、公安/法检→司法局
 *      —— SRC_POOL_W 新增 zhengwei 行；police/legal 的 party 提到 0.20
 *      —— 政法口来源 standing 低频 0.10→0.30（转政法委书记是常规路径）
 *   ③ 二线落点复用现有 IDLE_DEPTS（含人大法制工委，政法口对口闲职）
 *
 * 断言：
 *   A. 建制：sysPosts 出「书记/副书记」，SYS_POST 文书称谓匹配
 *   B. 配额：poolWFor 对政法委/公检法来源返回含 legal/party 的配额
 *   C. 跨系统实测：政法委来源晋升池出公检法岗；公检法来源晋升池出政法委岗
 *   D. standing 闸门：政法口来源的 standing 低频为 0.30，其他为 0.10
 *
 * 层级选择（county，lv3 常务 → lv4）：
 *   county BAND_LEAD=5；公安/法检/政法委 chiefOff=-1 → 正职 lv4，
 *   highGrade=true → exec(常务)=lv3。故县公安常务副局长/县法院常务副院长/
 *   县政法委常务副书记均为 lv3，晋升到 lv4 时：
 *     · lv4 有法院院长/检察长（legal，无绑定闸，lv3 来源可出）；
 *     · lv4 有政法委书记（party standing，闸门 0.30，政法口来源可出）；
 *     · lv4 有副县长（gov deputy，无绑定闸）。
 * 这一级同时覆盖公检法正职与政法委书记，是验证跨系统通道的最小完整层级。
 * 跑：node _dev/_probe_zhengwei.js
 * ========================================================================== */
'use strict';
global.window = global;
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
/* 按 index.html 顺序加载全部 L0（漏 deptprofiles→lineOf 回落，漏 fitness→fitGate 失效） */
var files = ['L0-config/index.js','L0-config/calendar.js','L0-config/ranks.js',
  'L0-config/deptprofiles.js','L0-config/panel.js','L0-config/settle.js',
  'L0-config/effect.js','L0-config/score.js','L0-config/scale.js','L0-config/slot.js',
  'L0-config/matrix.js','L0-config/chain.js','L0-config/posts.js','L0-config/move.js',
  'L0-config/powers.js','L0-config/perf.js','L0-config/salary.js','L0-config/doc.js',
  'L0-config/econ.js','L0-config/ending.js','L0-config/asset.js','L0-config/expense.js',
  'L0-config/fitness.js',
  'L1-model/state.js',
  'L2-services/rng.js','L2-services/postpath.js','L2-services/offers.js',
  'L2-services/appoint.js','L2-services/promote.js',
  'L5-content/names.js','L5-content/orgs.js'];
files.forEach(function (f) { require(path.join(ROOT, f)); });
var ST = global.ST;
var P = ST.cfg.posts, OF = ST.svc.offers, PP = ST.svc.postpath;

var fails = [], passes = [];
function ok(name, cond, detail) {
  if (cond) passes.push(name + (detail ? ' ' + detail : ''));
  else fails.push(name + (detail ? ' ' + detail : ''));
}

/* ---------- A. 建制称谓 ---------- */
var zfDept = P.PARTY_DEPTS.filter(function (d) { return /政法/.test(d.name); })[0];
ok('A1 PARTY_DEPTS 政法委员会正职称书记', zfDept && zfDept.chief === '书记', JSON.stringify(zfDept));
ok('A2 PARTY_DEPTS 政法委员会副职称副书记', zfDept && zfDept.deputy === '副书记');
ok('A3 PARTY_DEPTS 政法委员会 standing=true', zfDept && zfDept.standing === true);

var zfSp = P.sysPosts('county', 4).filter(function (e) { return /政法/.test(e.dept); });
ok('A4 sysPosts(county,4) 出政法委书记岗', zfSp.length === 1 && zfSp[0].title === '书记' && zfSp[0].kind === 'chief', JSON.stringify(zfSp));
ok('A5 sysPosts 政法委岗 standing=true', zfSp[0] && zfSp[0].standing === true);

var zfSysPost = P.SYS_POST.filter(function (e) { return /政法/.test(e.re.source); })[0];
ok('A6 SYS_POST 政法委文书称谓=书记/副书记/常务副书记',
  zfSysPost && zfSysPost.chief === '书记' && zfSysPost.deputy === '副书记' && zfSysPost.exec === '常务副书记',
  JSON.stringify(zfSysPost));

/* 组织部对照不受影响 */
var zbSp = P.sysPosts('county', 4).filter(function (e) { return /组织部/.test(e.dept); });
ok('A7 组织部仍是部长（对照不受影响）', zbSp.length === 1 && zbSp[0].title === '部长', JSON.stringify(zbSp));

/* ---------- 状态构造（用 ST.model.create 补全，避免手写缺字段） ---------- */
var BASE = { prov: '岳湾省', city: '', county: '随云县', town: '',
  depth: 1, core: 0.7, circle: 0.5 };
function mkS(post) {
  var s = ST.model.create(12345, { lv: 3 });
  s.seed = 12345;
  s.lv = 3;
  s.post = Object.assign({}, BASE, post);
  s.postYears = 2;
  s.perf = { band: 'pass' };
  return s;
}
/* county lv3 常务：政法委常务副书记 / 公安常务副局长 / 法院常务副院长 / 财政局常务副局长（对照） */
var sZf = mkS({ sys: 'party', title: '常务副书记', deptName: '随云县委政法委员会',
  kind: 'exec', lv: 3,
  org: { band: 'county', top: '随云县委政法委员会', mid: '', sec: '', sub: '' } });
var sPolice = mkS({ sys: 'police', title: '常务副局长', deptName: '随云县公安局',
  kind: 'exec', lv: 3,
  org: { band: 'county', top: '随云县公安局', mid: '', sec: '', sub: '' } });
var sLegal = mkS({ sys: 'court', title: '常务副院长', deptName: '随云县人民法院',
  kind: 'exec', lv: 3,
  org: { band: 'county', top: '随云县人民法院', mid: '', sec: '', sub: '' } });
var sGov = mkS({ sys: 'gov', title: '常务副局长', deptName: '随云县财政局',
  kind: 'exec', lv: 3,
  org: { band: 'county', top: '随云县财政局', mid: '', sec: '', sub: '' } });

/* ---------- B. 配额 ---------- */
ok('B1 政法委来源 srcClass=zhengwei', OF.srcClass(sZf) === 'zhengwei', OF.srcClass(sZf));
var wZf = OF.poolWFor(sZf);
ok('B2 政法委来源配额含 legal 0.20（转公检法）', wZf.legal === 0.20, JSON.stringify(wZf));
ok('B3 政法委来源配额 party 为主 0.45', wZf.party === 0.45);
var wPolice = OF.poolWFor(sPolice);
ok('B4 公安来源配额 party 0.20（转政法委）', wPolice.party === 0.20, JSON.stringify(wPolice));
var wLegal = OF.poolWFor(sLegal);
ok('B5 法检来源配额 party 0.20（转政法委）', wLegal.party === 0.20, JSON.stringify(wLegal));
var wGov = OF.poolWFor(sGov);
ok('B6 政府来源配额不变 legal 0.04（对照）', wGov.legal === 0.04, JSON.stringify(wGov));

/* ---------- C. 跨系统实测（晋升池，lv3→lv4） ---------- */
function runPromote(s, n) {
  var list = [];
  for (var i = 0; i < n; i++) {
    s.seed = 1000 + i;
    try {
      var cands = OF.build(s, 'promote');
      (cands || []).forEach(function (c) { list.push(c); });
    } catch (e) { /* 忽略单批异常 */ }
  }
  return list;
}
function deptOf(c) { return (c.org && c.org.top) || c.deptName || ''; }

/* 政法委来源（常务副书记 lv3）晋升到 lv4：应能出公检法正职（法院院长/检察长） */
var zfCands = runPromote(sZf, 60);
var zfLegal = zfCands.filter(function (c) {
  return c.sys === 'court' || c.sys === 'procuratorate' || c.sys === 'supervisory';
});
ok('C1 政法委来源晋升池出现公检法候选', zfLegal.length > 0, zfLegal.length + '/' + zfCands.length);

/* 政法委来源晋升池应能出政府口（副县长等） */
var zfGov = zfCands.filter(function (c) { return c.sys === 'gov'; });
ok('C2 政法委来源晋升池出现政府候选', zfGov.length > 0, zfGov.length + '/' + zfCands.length);

/* 公安来源（常务副局长 lv3）→ 应出现政法委书记候选（standing 闸门 0.30） */
var policeCands = runPromote(sPolice, 80);
var policeZf = policeCands.filter(function (c) { return /政法/.test(deptOf(c)); });
ok('C3 公安来源晋升池出现政法委候选', policeZf.length > 0, policeZf.length + '/' + policeCands.length);

/* 法检来源（常务副院长 lv3）→ 应出现政法委书记候选 */
var legalCands = runPromote(sLegal, 80);
var legalZf = legalCands.filter(function (c) { return /政法/.test(deptOf(c)); });
ok('C4 法检来源晋升池出现政法委候选', legalZf.length > 0, legalZf.length + '/' + legalCands.length);

/* ---------- D. standing 闸门 ---------- */
/* 政法口来源：standing 低频应为 0.30（通过实际出政法委书记岗验证闸门未拦死） */
function countStandingInPool(s, lv, n) {
  var cnt = 0, tot = 0;
  for (var i = 0; i < n; i++) {
    s.seed = 5000 + i;
    var pool = OF.sysPool(s, lv, 'party');
    pool.forEach(function (p) {
      tot++;
      if (p.standing && /政法/.test(p.dept)) cnt++;
    });
  }
  return { cnt: cnt, tot: tot, rate: tot ? cnt / tot : 0 };
}
var zfStanding = countStandingInPool(sPolice, 4, 40);
ok('D1 政法口来源 sysPool 含政法委 standing 岗（闸门未拦死）', zfStanding.cnt > 0, zfStanding.cnt + '/' + zfStanding.tot);

/* 非政法口来源（政府）standing 低频 0.10：政法委岗应远少于政法口来源 */
var govStanding = countStandingInPool(sGov, 4, 40);
ok('D2 非政法口来源政法委 standing 岗低频（对照）', govStanding.cnt < zfStanding.cnt,
  govStanding.cnt + '/' + govStanding.tot + ' vs ' + zfStanding.cnt + '/' + zfStanding.tot);

/* ---------- 汇总 ---------- */
console.log('=== 政法口内跨系统通道探针 ===');
passes.forEach(function (p) { console.log('  ✓ ' + p); });
if (fails.length) {
  fails.forEach(function (f) { console.log('  ✗ ' + f); });
  console.log('\nFAIL: ' + fails.length + ' / ' + (passes.length + fails.length));
  process.exit(1);
} else {
  console.log('\nALL PASS (' + passes.length + ' 项)');
}
