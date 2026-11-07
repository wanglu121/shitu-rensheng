/* 实例化验证（M2-2）：
 * 1) 同 uid 同 seed 必得同一实例（确定性）
 * 2) 渲染后不残留 {占位符}
 * 3) Δ 全部落在 3.5.4 硬上限内
 * 4) 19 格 × 2 变体都能被实例化
 */
var path = require('path');
var FILES = [
  'L0-config/index', 'L0-config/ranks', 'L0-config/panel', 'L0-config/settle', 'L0-config/score',
  'L0-config/scale', 'L0-config/slot', 'L0-config/matrix', 'L0-config/chain', 'L0-config/move',
  'L0-config/powers', 'L0-config/perf', 'L0-config/salary', 'L0-config/doc', 'L0-config/econ',
  'L0-config/ending',
  'L1-model/state', 'L2-services/rng', 'L2-services/template', 'L2-services/instantiate',
  'L2-services/perf', 'L2-services/salary',
  'L5-content/names', 'L5-content/lines/index', 'L5-content/lines/gov'
];
FILES.forEach(function (f) { require(path.join(__dirname, '..', f + '.js')); });
var ST = global.ST;

var fails = 0, checks = 0;
function ok(cond, msg) { checks++; if (!cond) { fails++; console.log('  ✗ ' + msg); } }

/* 造一个「正处级·政府正职」的局面，让 19 格大多可开 */
var s = ST.model.create(2024, {});
s.post = { kind: 'chief', core: 0.70, band: 'county', deptKey: 'gov', deptName: '县人民政府办公室' };
s.pay = { region: 'T2', base: 4200, unitBand: 'county' };
s.lv = 5;
s.people = [{ name: '周正国', alive: true }, { name: '李成梁', alive: true }];

var list = ST.content.all();
console.log('='.repeat(64));
console.log('实例化验证 · 模板 ' + list.length + ' 张 · 局面 科员/正处级 chief');
console.log('='.repeat(64));

/* 1) 逐张实例化 */
var badBrace = [], det = [], capBad = [], empty = [];
list.forEach(function (t, i) {
  var a = ST.svc.inst.build(t, s, 'u' + i);
  var b = ST.svc.inst.build(t, s, 'u' + i);
  if (JSON.stringify(a) !== JSON.stringify(b)) det.push(t.id);
  if (/\{[a-zA-Z_]+\}/.test(a.title + a.body + a.opts.map(function (o) { return o.text; }).join(''))) {
    badBrace.push(t.id);
  }
  a.opts.forEach(function (o) {
    var d = o.d || {}, C = ST.cfg.settle.attrCap;
    if (Math.abs(d.rep) > C.rep) capBad.push(t.id + ' rep=' + d.rep);
    if (Math.abs(d.sub) > C.sub) capBad.push(t.id + ' sub=' + d.sub);
    if (Math.abs(d.net) > C.net) capBad.push(t.id + ' net=' + d.net);
    if (d.health > 0 || d.health < -C.health) capBad.push(t.id + ' health=' + d.health);
  });
  if (!a.title || !a.body) empty.push(t.id);
});
ok(det.length === 0, '确定性：' + det.join(',') + ' 两次实例化不一致');
ok(badBrace.length === 0, '残留占位符：' + badBrace.join(','));
ok(capBad.length === 0, 'Δ 越上限：' + capBad.slice(0, 6).join(' / '));
ok(empty.length === 0, '空标题/正文：' + empty.join(','));

/* 2) 抽 4 张样例打印，人工看文案 */
console.log('\n[样例]');
['gov.C1.b', 'gov.D5.a', 'gov.M5.a', 'gov.P3.a'].forEach(function (id) {
  var t = list.filter(function (x) { return x.id === id; })[0];
  if (!t) return;
  var ins = ST.svc.inst.build(t, s, 'sample_' + id);
  console.log('\n  ── ' + ins.tplId + ' [' + ins.role + ins.phase + ' · S' + ins.size + ' · ' +
    ST.cfg.settle.tierName[t.opts[0].tier] + '…] ' + ins.title);
  console.log('     ' + ins.body);
  ins.opts.forEach(function (o, i) {
    console.log('     ' + String.fromCharCode(65 + i) + '. ' + o.text + '   〔' +
      ST.cfg.settle.tierName[o.tier] + ' 政绩' + (o.d.pol >= 0 ? '+' : '') + o.d.pol +
      ' 口碑' + (o.d.rep >= 0 ? '+' : '') + o.d.rep + ' 风险' + (o.d.risk >= 0 ? '+' : '') + o.d.risk + '〕');
  });
});

/* 3) 角色位/阶段闸门：科员只该看到 C4 */
var junior = ST.model.create(2024, {});
junior.post = { kind: 'staff', core: 0.70, band: 'county', deptKey: 'gov', deptName: '县人民政府办公室' };
junior.pay = { region: 'T2' };
junior.lv = 0;
var pick0 = ST.svc.inst.pickable(junior, list);
var phases0 = {};
pick0.forEach(function (t) { phases0[t.phase] = 1; });
console.log('\n[科员可出模板] ' + pick0.length + ' 张，阶段 ' + Object.keys(phases0).join(','));
/* 用户 m01401 裁定后 stageGate lv0–1 = [1,4,5,7]：经办能提动议、能执行、
 * 能跑要素手续、能回写，但都不能拍板（阶段 2/3/6 一律不出）。 */
var ph0 = Object.keys(phases0).sort().join(',');
ok(pick0.length > 0 && ph0 === '1,4,5,7' && !phases0['2'] && !phases0['3'] && !phases0['6'],
   '科员应只出阶段 1,4,5,7，实为 ' + ph0);

var chief = junior;
chief.post = { kind: 'chief', core: 0.70, band: 'county', deptKey: 'gov' };
chief.lv = 5;
var pick5 = ST.svc.inst.pickable(chief, list);
console.log('[正处·正职可出模板] ' + pick5.length + ' 张');

console.log('\n' + (fails === 0 ? '✅ 全部通过（' + checks + ' 项）' : '❌ ' + fails + '/' + checks + ' 项失败'));
process.exit(fails === 0 ? 0 : 1);
