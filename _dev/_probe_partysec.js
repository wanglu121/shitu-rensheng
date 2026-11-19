'use strict';
/* 探针：党委复合岗「副秘书长兼办公厅主任」（任务 #213，2026-11-20 用户口径）
 * 验证：建制表 → sysPosts → 候选池 → 显示 → 文种 → 人脉 lead-same 全链路。 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'calendar', 'ranks', 'deptprofiles', 'panel', 'settle', 'effect', 'score', 'scale',
 'slot', 'matrix', 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending',
 'asset', 'expense', 'fitness']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
require(path.join(ROOT, 'L1-model', 'state.js'));
['rng', 'template', 'instantiate', 'pool', 'linkage', 'generate', 'project', 'apply', 'panel',
 'perf', 'punish', 'salary', 'rest', 'family', 'asset', 'expense', 'worldtree', 'worldaxis',
 'people', 'postpath', 'entry', 'offers', 'appoint', 'promote']
  .forEach(function (n) { require(path.join(ROOT, 'L2-services', n + '.js')); });
['names', 'matters', 'orgs'].forEach(function (n) { require(path.join(ROOT, 'L5-content', n + '.js')); });

var ST = global.ST, C = ST.cfg.posts, PP = ST.svc.postpath, OF = ST.svc.offers, AP = ST.svc.appoint, PE = ST.svc.people;
var ok = 0, bad = 0;
function chk(cond, msg) { if (cond) { ok++; } else { console.log('  FAIL ' + msg); bad++; } }

/* 0. posts.js 内建自测（含本轮新增复合岗断言） */
var probs = C.selfTest ? C.selfTest() : [];
chk(probs.length === 0, 'posts.selfTest 应全绿：' + JSON.stringify(probs));

/* 1. sysPosts 建制输出 */
var city5 = C.sysPosts('city', 5).filter(function (e) { return e.sys === 'party'; });
var chief = city5.filter(function (e) { return e.kind === 'chief' && /办公厅/.test(e.dept); })[0];
chk(!!chief && chief.title === '副秘书长兼办公厅主任' && chief.dept === '市委办公厅',
  '市 lv5 办公厅正职=复合岗@市委办公厅，实得 ' + JSON.stringify(chief));
var prov7 = C.sysPosts('province', 7).filter(function (e) { return e.sys === 'party' && e.kind === 'chief' && /办公厅/.test(e.dept); })[0];
chk(!!prov7 && prov7.title === '副秘书长兼办公厅主任' && prov7.dept === '省委办公厅' && prov7.lv === 7,
  '省 lv7 办公厅正职=复合岗@省委办公厅');
var cty3 = C.sysPosts('county', 3).filter(function (e) { return e.sys === 'party' && e.kind === 'chief' && /办公室/.test(e.dept); })[0];
chk(!!cty3 && cty3.title === '主任' && cty3.dept === '县委办公室', '县 lv3 党委办正职保持「主任」');
var sec6 = C.sysPosts('city', 6).filter(function (e) { return e.sys === 'party' && e.kind === 'chief' && /秘书长/.test(e.title); })[0];
chk(!!sec6 && sec6.dept === '市委秘书长' && sec6.standing, '市 lv6 市委秘书长独立入常岗仍在');

/* 2. 候选池：sysPool 应出现复合岗 */
var s0 = { seed: 20261120, lv: 5, post: { band: 'city', kind: 'deputy', title: '副主任', deptName: '潮阳市委办公厅', sys: 'party', lv: 4, prov: '北原省', city: '潮阳市' }, people: [] };
var pool = OF.sysPool(s0, 5, 'party');
var hit = pool.filter(function (p) { return p.dept === '市委办公厅' && p.title === '副秘书长兼办公厅主任'; })[0];
chk(!!hit, 'sysPool(city,5,party) 应含「市委办公厅·副秘书长兼办公厅主任」候选');
/* 秘书长是 standing 岗，sysPool 有 15% 入常门槛掷骰——建制存在性直接查 sysPosts */
chk(C.sysPosts('city', 6).some(function (e) { return e.sys === 'party' && e.dept === '市委秘书长'; }), 'sysPosts(city,6) 含市委秘书长岗');
chk(!C.sysPosts('city', 5).some(function (e) { return /(^|[^副])秘书长/.test(e.title); }), 'sysPosts(city,5) 不应含（正职）秘书长岗');

/* 3. sysCandidate → candText 显示 */
if (hit) {
  var cand = PP.sysCandidate(s0, ST.svc.rng.at(1, 'probe'), { band: 'city', lv: 5, entry: { sys: 'party', band: 'city', lv: 5, title: hit.title, kind: 'chief', dept: hit.dept, standing: false } });
  cand.prov = '北原省'; cand.city = '潮阳市';
  var txt = PP.candText(s0, cand);
  chk(/副秘书长兼办公厅主任/.test(txt), '候选行应显示复合岗，实得：' + txt);
  chk(/市委办公厅/.test(txt), '候选行应显示市委办公厅，实得：' + txt);
  chk(!/常委会/.test(cand.standing ? '' : ''), ''); // 占位
  chk(!PP.roles({ post: cand, lv: 5, seed: 1 }).committee, '复合岗不应入常（①段为空）');
}

/* 4. 任命文种：复合岗走党内程序 A₁p（本级党委决定） */
var cand2 = { band: 'city', lv: 5, kind: 'chief', title: '副秘书长兼办公厅主任', sys: 'party', deptName: '潮阳市委办公厅', type: 'promote' };
var seq = AP.sequence(null, cand2);
chk(seq && seq.seq.join('+') === 'A1p', '复合岗文种应为 A₁p（本级党委决定），实得 ' + (seq && seq.seq.join('+')));

/* 5. 人脉 lead-same：玩家在市委办公厅任副主任时，直属领导显示复合岗 */
var s1 = { seed: 7, lv: 4, post: { band: 'city', kind: 'deputy', title: '副主任', deptName: '潮阳市委办公厅', sys: 'party', lv: 4, prov: '北原省', city: '潮阳市' }, people: [{ rel: 'subordinate', label: '领导', role: 'lead-same', name: '测试上级', off: 1, band: 'city', alive: true }] };
var desc = PE.describe(s1).filter(function (d) { return d.name === '测试上级'; })[0];
chk(!!desc && /市委副秘书长兼办公厅主任/.test(desc.post), 'lead-same 应显示「潮阳市委副秘书长兼办公厅主任」，实得 ' + (desc && desc.post));

/* 6. 玩家本人任复合岗：fullTitle / kindAt */
var s2 = { seed: 9, lv: 5, post: { band: 'city', kind: 'chief', title: '副秘书长兼办公厅主任', base: '副秘书长兼办公厅主任', deptName: '潮阳市委办公厅', sys: 'party', lv: 5, prov: '北原省', city: '潮阳市' } };
chk(PP.kindAt('city', 5, '副秘书长兼办公厅主任') === 'chief', 'kindAt 应认复合岗为正职格位');
var ft = PP.fullTitle(s2);
chk(/副秘书长兼办公厅主任/.test(ft) && !/常委/.test(ft), '玩家 fullTitle 应为光杆复合岗（不入常），实得：' + ft);

console.log('partysec probe: ' + ok + ' ok, ' + bad + ' fail');
process.exit(bad ? 1 : 0);
