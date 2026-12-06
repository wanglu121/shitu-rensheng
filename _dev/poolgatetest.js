'use strict';
/* 候选池「入常门槛」校验（现实干部管理惯例：先入常、再提副书记；
 * 2026-11-14 用户提示按现实核实——副市长直接重用为副书记现实罕见）
 *   现实中副市长直接重用为市委副书记很罕见——一般先「入常」（进班子任常委兼
 *   部门正职、升任常务副职、转任纪委书记等），再提副书记/书记。因此：
 *   ① 未入常来源（普通副市长/副县长等）：晋升/重用/轮岗三池不得出现
 *      党委班子正副职（书记/副书记，中央层为主席/副主席）候选；
 *   ② 已入常来源（常务副市长/组织部长/县委副书记/纪委书记）：班子岗位可出现；
 *   ③ 未入常来源的党委口候选只应是「入常路径」岗位（常委部门正职等）或非党委系统。 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'calendar', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain', 'posts',
  'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L5-content/names.js', 'L5-content/orgs.js',
  'L2-services/postpath.js', 'L2-services/entry.js', 'L2-services/offers.js', 'L2-services/appoint.js']
  .forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, PP = ST.svc.postpath, OF = ST.svc.offers, AP = ST.svc.appoint, P = ST.cfg.posts;
var bad = 0;
function chk(cond, msg) { if (!cond) { console.log('  !! ' + msg); bad++; } }
/* 党委班子正副职（本级委员会班子，非工作部门岗位）
 * 2026-11-24 修判定：政法委书记（standing=true，入常路径岗）与纪委书记（standing=true）
 * title 也是「书记」，但属党委工作部门正职、是入常路径，不是委员会班子正副职。
 * 未入常来源经 offers.js standing 低频闸（政法口30%/其他10%）可达，不应判为班子岗。
 * 只有 standing=false 的委员会正副职（书记/副书记/主席/副主席）才是班子岗。 */
function isBoard(c) {
  return P.postSys(c || {}) === 'party' && !c.standing &&
    /^(?:书记|副书记|主席|副主席)$/.test(String((c && c.title) || ''));
}

/* 造一个带指定岗位的状态（岗位字段手工给定，辖区用固定值） */
function mkState(seed, lv, deptName, title, kind, band) {
  var s = ST.model.create(seed, {});
  s.seed = seed;
  s.name = '韦兴';
  s.lv = lv;
  s.entry = { line: 'gov' };
  s.post = {
    band: band || 'city', lv: lv, kind: kind, title: title,
    deptName: deptName, display: title,
    sys: P.postSys({ deptName: deptName, title: title }) || 'gov',
    org: { band: band || 'city', top: deptName, mid: '', sec: '', sub: '' },
    prov: '江南省', city: '临江市', county: '', town: '',
    core: 0.70, circle: 0.50, depth: 1
  };
  return s;
}

var N = 120, seed0 = 30100;

/* ---------------- ① 未入常来源：副市长 ---------------- */
console.log('=== ① 副市长（未入常）：三池不得出现党委班子岗位 ===');
var fB = { reuse: 0, promote: 0, rotate: 0 }, partySeen = {};
for (var i = 0; i < N; i++) {
  var s = mkState(seed0 + i, 7, '临江市人民政府', '副市长', 'deputy');
  chk(AP.orgMembership(null, s.post).committee === false, '副市长应判为未入常');
  ['reuse', 'promote', 'rotate'].forEach(function (t) {
    var pool = OF.build(s, t);
    chk(pool.length > 0, '副市长 ' + t + ' 池为空');
    if (t === 'reuse') chk(pool.length === 6, '副市长重用池 ' + pool.length + ' ≠ 6');
    pool.forEach(function (c) {
      if (isBoard(c)) {
        fB[t]++;
        console.log('     !! ' + t + ' 池出现班子岗位：' + c.title + ' @ ' + c.deptName);
      }
      if (P.postSys(c) === 'party') partySeen[c.title] = (partySeen[c.title] || 0) + 1;
    });
  });
}
chk(fB.reuse === 0 && fB.promote === 0 && fB.rotate === 0,
  '副市长三池出现班子岗位 ' + JSON.stringify(fB));
console.log('   副市长池中党委口候选分布：' + JSON.stringify(partySeen));

/* ---------------- ② sysPool 直查：门槛两侧对比 ---------------- */
console.log('=== ② sysPool 直查：副市长无班子岗、常务副市长有 ===');
var sA = mkState(seed0 + 900, 7, '临江市人民政府', '副市长', 'deputy');
var poolA = OF.sysPool(sA, 7, 'party');
chk(poolA.length > 0, '副市长 party 池为空（应仍有常委部门正职可转）');
/* 只拦党委班子正副职（standing=false）；政法委书记/纪委书记是入常路径岗位
 * （standing=true，副市长→常委兼政法委书记/纪委书记现实常见），不拦 */
chk(!poolA.some(function (e) { return e.sys === 'party' && !e.standing && /^(?:书记|副书记)$/.test(e.title); }),
  '副市长 party 池仍含班子岗位: ' + JSON.stringify(poolA.map(function (e) { return e.sys + '/' + e.title + (e.standing ? '(入常)' : '') })));
chk(poolA.some(function (e) { return e.sys === 'party' && e.title === '部长'; }),
  '副市长 party 池缺常委部门正职（部长）');
var sB = mkState(seed0 + 901, 7, '临江市人民政府', '常务副市长', 'exec');
chk(AP.orgMembership(null, sB.post).committee === true, '常务副市长应判为已入常');
var poolB = OF.sysPool(sB, 7, 'party');
chk(poolB.some(function (e) { return e.sys === 'party' && e.title === '副书记'; }),
  '常务副市长 party 池缺副书记: ' + JSON.stringify(poolB.map(function (e) { return e.sys + '/' + e.title; })));

/* ---------------- ③ 已入常来源：副书记岗位可达 ---------------- */
console.log('=== ③ 常务副市长/组织部长/县委副书记：班子岗位可达 ===');
function boardHit(mk, type, wantTitleRe, label) {
  var hit = 0, total = 0;
  for (var i = 0; i < N; i++) {
    var s = mk(seed0 + 1000 + i);
    var pool = OF.build(s, type);
    pool.forEach(function (c) {
      total++;
      if (isBoard(c) && (!wantTitleRe || wantTitleRe.test(c.title))) hit++;
    });
  }
  console.log('   ' + label + ' ' + type + '：班子候选 ' + hit + ' / ' + total + ' 个党委口候选');
  return hit;
}
chk(boardHit(function (sd) { return mkState(sd, 7, '临江市人民政府', '常务副市长', 'exec'); },
  'reuse', /副书记/, '常务副市长') > 0, '常务副市长重用池从未出现副书记');
chk(boardHit(function (sd) { return mkState(sd, 7, '临江市委员会组织部', '部长', 'chief'); },
  'reuse', /副书记/, '组织部长') > 0, '组织部长重用池从未出现副书记');
chk(boardHit(function (sd) { return mkState(sd, 5, '河县委员会', '副书记', 'deputy', 'county'); },
  'promote', /书记/, '县委副书记') > 0, '县委副书记晋升池从未出现县委书记');

/* ---------------- ④ 未入常来源：县委书记不可直达 ---------------- */
console.log('=== ④ 普通副县长（未入常）：晋升池不得出现县委书记 ===');
var hitD = 0;
for (var j = 0; j < N; j++) {
  var s4 = mkState(seed0 + 2000 + j, 5, '河县人民法院', '副县长', 'deputy', 'county');
  chk(AP.orgMembership(null, s4.post).committee === false, '副县长应判为未入常');
  OF.build(s4, 'promote').forEach(function (c) {
    if (isBoard(c)) {
      hitD++;
      console.log('     !! 晋升池出现班子岗位：' + c.title + ' @ ' + c.deptName);
    }
  });
}
chk(hitD === 0, '普通副县长晋升池出现班子岗位 ' + hitD + ' 次');

/* ---------------- ⑤ 纪委书记（入常岗位）转副书记可达 ---------------- */
console.log('=== ⑤ 纪委书记（已入常）：重用池副书记可达 ===');
chk(boardHit(function (sd) { return mkState(sd, 7, '临江市纪律检查委员会', '书记', 'chief'); },
  'reuse', /副书记/, '纪委书记') > 0, '纪委书记重用池从未出现副书记');

console.log(bad ? ('❌ 入常门槛校验 ' + bad + ' 处不符') : '✅ 入常门槛校验全部通过');
process.exit(bad ? 1 : 0);
