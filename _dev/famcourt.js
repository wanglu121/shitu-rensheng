/* 家属接触期 / 婚后日常 / 生育 测试（用户 m08530⑪）
 * 跑：node _dev/famcourt.js
 */
var path = require('path');
var FILES = ['L0-config/index', 'L0-config/ranks', 'L0-config/panel', 'L0-config/settle', 'L0-config/score', 'L0-config/scale', 'L0-config/slot', 'L0-config/matrix', 'L0-config/chain', 'L0-config/move', 'L0-config/powers', 'L0-config/perf', 'L0-config/salary', 'L0-config/doc', 'L0-config/econ', 'L0-config/ending', 'L2-services/rng', 'L2-services/template', 'L2-services/instantiate', 'L2-services/pool', 'L2-services/generate', 'L2-services/project', 'L2-services/apply', 'L2-services/panel', 'L1-model/state', 'L5-content/names', 'L5-content/lines/index', 'L5-content/lines/gov', 'L2-services/perf', 'L2-services/promote', 'L2-services/punish', 'L2-services/salary', 'L3-runtime/engine', 'L2-services/family'];
FILES.forEach(function (f) { require(path.join(__dirname, '..', f + '.js')); });
var ST = global.ST;

var bad = 0, total = 0;
function ok(name, cond, extra) {
  total++;
  if (!cond) { bad++; console.log('  ✗ ' + name + (extra ? '  ← ' + extra : '')); }
  else console.log('  ✓ ' + name + (extra ? '  (' + extra + ')' : ''));
}

var F = ST.svc.family;
var s = ST.rt.engine.newRun(20261101);
s.age = 27; s.money = 300000;
var f = F.init(s);

console.log('—— 一、相亲 → 接触期 ——');
var cands = F.offers(s, 4);
ok('提供 4 位候选', cands.length === 4, cands.map(function (c) { return c.name; }).join('／'));
var c0 = cands[0];
F.startCourt(s, c0);
ok('进入接触期（未成家）', !f.married && !!f.courting, f.courting && f.courting.name);
ok('感情从 26 起', f.love >= 26 && f.love <= 40, 'love=' + f.love);
ok('认识月数 0', F.courtMonths(s) === 0);
ok('此刻不能登记', F.canMarry(s) === false, 'love=' + f.love + ' months=' + F.courtMonths(s));
ok('summary 显示接触中', /接触中/.test(F.summary(s)), F.summary(s));

console.log('—— 二、每月只能选一次三选一（2026-11-16 定稿）——');
var m0 = s.money;
var r1 = F.act(s, 'date');
ok('约会成功（吃饭看电影）', r1.ok === true, r1.ok ? ('+' + r1.add + ' → ' + r1.love) : r1.msg);
ok('扣了钱', s.money === m0 - 800, 'money ' + m0 + '→' + s.money);
var r2 = F.act(s, 'walk');
ok('同月不可再做（每月一次）', r2.ok === false && /本月|这个月/.test(r2.msg), r2.msg);
ok('actLeft 已置灰', F.actLeft(f, s) === false);

console.log('—— 三、换月重置、感情累积到可登记 ——');
var guard = 0;
while (!F.canMarry(s) && guard++ < 40) {
  s.date.m++;
  if (s.date.m > 12) { s.date.m = 1; s.date.y++; }
  F.act(s, 'date');        // 每月一次：吃饭看电影
}
ok('攒到可登记', F.canMarry(s) === true, 'love=' + f.love + ' months=' + F.courtMonths(s));
ok('满 3 个月才可登记', F.courtMonths(s) >= 3, 'months=' + F.courtMonths(s));

console.log('—— 四、登记结婚继承感情 ——');
var loveBefore = f.love;
F.marry(s);
ok('已成家', f.married === true);
ok('接触期已清', !f.courting && !f.courtSince);
ok('感情延续接触期数值', f.love === loveBefore, loveBefore + ' → ' + f.love);
ok('summary 变配偶', !/接触中/.test(F.summary(s)), F.summary(s));

console.log('—— 五、婚后日常与生育 ——');
/* 婚后按钮组换成 F.HOME（聚餐/全家出游/冷淡），接触期的约会项目一律失效。 */
ok('婚后有独立按钮组', Array.isArray(F.HOME) && F.HOME.length === 3,
  F.HOME.map(function (x) { return x.key; }).join('/'));
s.date.m++; if (s.date.m > 12) { s.date.m = 1; s.date.y++; }   // 跨月：上月维护槽已用掉
var m3 = s.money;
var r3 = F.act(s, 'feast');
ok('家庭聚餐花钱经营', r3.ok === true && r3.cost === 1000 && s.money === m3 - 1000,
  r3.ok ? ('+' + r3.add + ' love=' + r3.love) : r3.msg);
ok('婚后不能再用约会项目', F.act(s, 'date').ok === false, F.act(s, 'date').msg);
ok('婚后同月也只能维护一次', F.act(s, 'outing').ok === false && F.actLeft(f, s) === false);
s.date.m++; if (s.date.m > 12) { s.date.m = 1; s.date.y++; }
var lvCold = f.love;
var rCold = F.act(s, 'cold');
ok('冷淡全家感情下降', rCold.ok === true && f.love < lvCold, lvCold + ' → ' + f.love);
ok('可谈孩子（感情≥60）', F.canChild(s) === true, 'love=' + f.love + ' age=' + s.age);
var k = F.haveChild(s);
ok('添了孩子', k && f.kids === 1, k ? ('花费 ' + (k.cost / 10000).toFixed(2) + ' 万') : 'null');
ok('孩子有记录时序', !!f.childAt, JSON.stringify(f.childAt));
ok('孩子有姓名性别', !!(f.kidAt && f.kidAt[0] && f.kidAt[0].name && f.kidAt[0].sex),
  f.kidAt && f.kidAt[0] ? (f.kidAt[0].name + '（' + (f.kidAt[0].sex === 'f' ? '女' : '男') + '）') : '无');

s.age = 47;
var ageBlock = F.childBlock(s);
ok('超过 46 岁不能再添孩子且有明确原因', !F.canChild(s) && ageBlock && ageBlock.key === 'age' &&
  /47 岁/.test(ageBlock.msg), ageBlock && ageBlock.msg);

console.log('—— 六、处太久没结果 → 淡了 ——');
var s2 = ST.rt.engine.newRun(20261101);
s2.age = 29; s2.money = 300000;
var f2 = F.init(s2);
var cc = F.offers(s2, 4)[0];
F.startCourt(s2, cc);
f2.courtSince = { y: s2.date.y - 2, m: s2.date.m };   // 足足两年
ok('已处满 24 个月', F.courtMonths(s2) >= 24, 'months=' + F.courtMonths(s2));
var log2 = [];
F.yearEnd(s2, log2);
ok('自动散了', !f2.courting, log2.join(' ') || '(无日志)');
ok('散伙有日志', log2.length > 0, log2.join(' '));

console.log('—— 七、主动散伙 / 冷却 ——');
var s3 = ST.rt.engine.newRun(20261101);
s3.age = 28; s3.money = 300000;
var f3 = F.init(s3);
F.startCourt(s3, F.offers(s3, 4)[0]);
var lv3 = f3.love;
F.dropCourt(s3, 1);
ok('散伙后感情清零（与确认文案一致）', f3.love === 0, lv3 + ' → ' + f3.love);
ok('主动散也进一年冷却（防重抽候选人）', f3.nextMeetY === s3.date.y + 1 && !F.canMeet(s3),
  'nextMeetY=' + f3.nextMeetY);

console.log('\n合计 ' + total + ' 项，失败 ' + bad + ' 项');
process.exit(bad ? 1 : 0);
