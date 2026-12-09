/* 常务副职层级门槛测试（用户 m08530 补充设定 + m10056 纠错 / 规格 P0092、P0101-P0126）
 * 口径（判据是「正职是否高配」，P0118）：
 *   政府本级    县区级起（乡镇明文不设，P0092）
 *   公安/法院/检察院/监察院  县区级起（正职高配）
 *   常代会      一律不设（m10895：对照现实人大常委会，主任/副主任/秘书长，无「常务副主任」称谓）
 *   委员会本级  一律不设（只设书记/副书记/常委，无「常务副书记」）
 *   委员会工作部门 县区级起设（正职由常委/政议员兼任＝高配；组织部/宣传部/统战部/
 *               政法部/办公厅/网信办 → 常务副部长/常务副主任，规格 P0079/P0085）
 *   政府条线部门  一律不设（用户 2026-11-17：照搬现实——政府口只有公安设常务
 *               副局长；发改/财政等组成部门无常务副局长，国家发改委无常务副主任）
 *   内设负责人（副处长）与正职（县长）都不是常务。
 * 跑：node _dev/exectest.js
 */
'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index', 'calendar', 'ranks', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending'].forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js', 'L2-services/rng.js', 'L5-content/names.js', 'L5-content/orgs.js', 'L2-services/postpath.js', 'L2-services/offers.js'].forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, PP = ST.svc.postpath, OF = ST.svc.offers, C = ST.cfg.posts;
var bad = 0, total = 0;
function ok(name, cond, extra) {
  total++;
  if (!cond) { bad++; console.log('  ✗ ' + name + (extra ? '  ← ' + extra : '')); }
  else console.log('  ✓ ' + name + (extra ? '  (' + extra + ')' : ''));
}

var s = ST.model.create(20261101, {});
var rng = ST.svc.rng.at(s.seed, 'exec');
PP.init(s, rng); PP.refresh(s, false);

function cand(band, lv, kind, extra) {
  var o = { band: band, lv: lv, kind: kind, core: 0.70 };
  for (var k in (extra || {})) o[k] = extra[k];
  return PP.candidate(s, rng, o);
}

console.log('—— 一、门槛表 P.execGate ——');
ok('乡镇政府不设常务副县长', C.execGate('town', 'gov', '副县长') === false);
ok('县区级设常务副县长', C.execGate('county', 'gov', '副县长') === true);
ok('市州级设常务副市长', C.execGate('city', 'gov', '副市长') === true);
ok('省级设常务副省长', C.execGate('province', 'gov', '副省长') === true);
ok('政府部委不设常务副部长（发改委/财政部无此称谓）', C.execGate('central', 'gov', '副部长') === false);
ok('县局不设常务副局长（现实政府口只有公安设常务）', C.execGate('county', 'gov', '副局长') === false);
ok('市局不设常务副局长', C.execGate('city', 'gov', '副局长') === false);
ok('政府厅局不设常务副厅长', C.execGate('province', 'gov', '副厅长') === false);
/* 委员会：本级不设（无「常务副书记」），工作部门设（正职由常委/政议员兼任＝高配） */
ok('县区委员会工作部门设常务副部长', C.execGate('county', 'party', '副部长') === true);
ok('市级委员会工作部门设常务副部长', C.execGate('city', 'party', '副部长') === true);
ok('省级委员会工作部门设常务副部长', C.execGate('province', 'party', '副部长') === true);
ok('中央委员会工作部门设常务副部长（中组部/中宣部/统战部）', C.execGate('central', 'party', '副部长') === true);
ok('市委员会办公厅设常务副主任', C.execGate('city', 'party', '副主任') === true);
  ok('县区委办不设常务副主任（用户 2026-11-14 裁定）', C.execGate('county', 'party', '副主任', '随云县委办公室') === false);
  ok('县区委组织部仍设常务副部长（传部门名不受影响）', C.execGate('county', 'party', '副部长', '随云县委组织部') === true);
ok('乡镇委员会不设「部」，故无常务副部长', C.execGate('town', 'party', '副部长') === false);
ok('委员会本级不设常务副书记', C.execGate('province', 'party', '副书记') === false);
ok('县区委员会本级不设常务副书记', C.execGate('county', 'party', '副书记') === false);
ok('委员会本级「常委」不是常务副职', C.execGate('central', 'party', '常委') === false);
ok('乡镇派出所不设常务', C.execGate('town', 'police', '副局长') === false);
ok('县区公安局设常务', C.execGate('county', 'police', '副局长') === true);
ok('县区法院设常务副院长（P0105）', C.execGate('county', 'court', '副院长') === true);
ok('县区检察院设常务副检察长（P0110）', C.execGate('county', 'procuratorate', '副检察长') === true);
ok('常代会不设常务副主任（m10895）', C.execGate('county', 'npc', '副主任') === false);
ok('乡镇人代会不设常务副主席', C.execGate('town', 'npc', '副主席') === false);
ok('内设负责人（副处长）不是常务', C.execGate('province', 'gov', '副处长') === false);
ok('正职不是常务', C.execGate('county', 'gov', '县长') === false);

console.log('—— 二、头衔生成 ——');
/* M0 1c：新职级体系下 常务副县长=county lv5（旧 lv4）、常务副市长=city lv7（旧 lv6）。 */
var c1 = cand('county', 5, 'exec');
ok('县政府：常务副县长', c1.kind === 'exec' && c1.title === '常务副县长', c1.title);
ok('常务副县长挂在政府本级', /人民政府$/.test(c1.org.top) && !/局$/.test(c1.org.top), c1.org.top);
ok('法定名仍保留在 base', c1.base === '副县长', c1.base);

var c2 = cand('city', 7, 'exec');
ok('市政府：常务副市长', c2.kind === 'exec' && c2.title === '常务副市长', c2.title);

/* M0 1c：省厅 lv7 = 副厅长（旧 lv6）；政府条线部门不设常务，exec 请求退回普通副职 */
var c3 = cand('province', 7, 'exec');
ok('省厅退回副厅长（无常务副厅长）', c3.kind === 'deputy' && c3.title === '副厅长', c3.kind + '/' + c3.title);
ok('副厅长仍挂在厅本级', /厅$/.test(c3.org.top), c3.org.top);

/* M0 1c：部委 lv9 = 副部长（旧 lv8）；同理无「常务副部长」 */
var c4 = cand('central', 9, 'exec');
ok('部委退回副部长（无常务副部长）', !/^常务/.test(c4.title) && c4.title === '副部长', c4.kind + '/' + c4.title);

console.log('—— 三、不该出现常务的地方 ——');
/* M0 1c：副局长 county lv3（旧 lv2）、city lv5（旧 lv4）。 */
var c5 = cand('county', 3, 'exec', { dept: '县财政局' });
ok('县财政局退回副局长（政府组成部门不设常务）', c5.kind === 'deputy' && c5.title === '副局长', c5.kind + '/' + c5.title);
var c6 = cand('city', 5, 'exec', { dept: '市财政局' });
ok('市财政局退回副局长', c6.kind === 'deputy' && c6.title === '副局长', c6.kind + '/' + c6.title);
var c7 = cand('town', 4, 'exec');
/* 乡镇序列止于镇长，lv4 在乡镇无合法岗位（P.BAND_POOL 不会派到），这里只验「不得出现常务」 */
ok('乡镇层级不出现常务', !/^常务/.test(c7.title), c7.kind + '/' + c7.title);
var c7b = cand('town', 5, 'exec');
ok('乡镇正职请求常务也不变常务镇长', !/^常务/.test(c7b.title), c7b.kind + '/' + c7b.title);
var c8 = cand('province', 4, 'exec');
ok('省厅内设（副处长）无常务', !/^常务/.test(c8.title), c8.title);

console.log('—— 四、kindAt 认常务 ——');
/* M0 1c：岗位 lv 新体系（旧 county4→5 / county5→6 / province6→7） */
ok('常务副县长 → exec', PP.kindAt('county', 5, '常务副县长') === 'exec');
ok('副县长 → deputy', PP.kindAt('county', 5, '副县长') === 'deputy');
ok('县长 → chief', PP.kindAt('county', 6, '县长') === 'chief');
ok('常务副厅长 → exec', PP.kindAt('province', 7, '常务副厅长') === 'exec');

console.log('—— 五、fixExec 落地到 s.post ——');
var p1 = { band: 'county', kind: 'exec', base: '副县长', title: '副县长', sys: 'gov', org: { top: '某县人民政府' } };
var s1 = { post: p1, lv: 5, seed: 7 };
PP.fixExec(s1);
ok('县级 exec → 常务副县长', p1.kind === 'exec' && p1.title === '常务副县长', p1.title);
var p2 = { band: 'county', kind: 'exec', base: '副局长', title: '副局长', sys: 'gov' };
PP.fixExec({ post: p2, lv: 3, seed: 7 });
ok('县局 exec 请求退回副局长（政府组成部门不设常务）', p2.kind === 'deputy' && p2.title === '副局长', p2.kind + '/' + p2.title);
var p3 = { band: 'county', kind: 'deputy', base: '副局长', title: '副局长', sys: 'gov' };
PP.fixExec({ post: p3, lv: 3, seed: 7 });
ok('普通副职不被改名', p3.kind === 'deputy' && p3.title === '副局长');

console.log('—— 六、角色串接（3.3.7 / 3.3.8）——');
var s2 = ST.model.create(777, {});
PP.init(s2, ST.svc.rng.at(s2.seed, 'x'));
s2.lv = 5;
s2.post.band = 'county';
s2.post.kind = 'exec';
s2.post.base = '副县长';
s2.post.title = '副县长';
s2.post.org = { top: '某县人民政府', mid: '', sec: '', sub: '' };
PP.fixExec(s2);
var r = PP.roles(s2);
ok('常务副职必进委员会常委会（常委）', !!r.committee && /常委$/.test(r.committee), r.committee);
ok('常务副职任组委会副书记', !!r.board && /组委会副书记$/.test(r.board), r.board);
ok('③段行政职务是常务副县长（常务不管具体领域，不写分管）',
  r.admin === '常务副县长', r.admin);
var ft = PP.fullTitle(s2);
ok('串接串成「X常委，政府组委会副书记、常务副县长」',
  /常委，.*组委会副书记、常务副县长$/.test(ft), ft);

console.log('—— 七、推岗里真的会出现 / 不会出现常务 ——');
var s3 = ST.model.create(31337, {});
s3.lv = 4;                       /* M0 1c：4 → 5 即副县长，正是能设常务的那一档 */
s3.post.band = 'county';
PP.init(s3, ST.svc.rng.at(s3.seed, 'p')); PP.refresh(s3, false);
var execN = 0, badBand = 0;
for (var i = 0; i < 40; i++) {
  var pend = OF.makePending(s3, 'promote');
  if (!pend) continue;
  pend.list.forEach(function (c) {
    if (c.kind === 'exec') {
      execN++;
      if (c.band !== 'county' && c.band !== 'city') badBand++;
      if (!/^常务/.test(c.title)) badBand++;
    }
  });
}
ok('晋升候选中出现常务副职', execN > 0, execN + ' 个');
ok('常务只出现在县/市两级（乡镇与省以上不设）', badBand === 0, '异常 ' + badBand);

/* 市局职级（M0 1c：city lv5 = 副局长）不应推出常务（政府组成部门不设常务） */
var s4 = ST.model.create(4242, {});
s4.lv = 5; s4.post.band = 'city';
PP.init(s4, ST.svc.rng.at(s4.seed, 'q')); PP.refresh(s4, false);
var badExec = 0;
for (var j = 0; j < 20; j++) {
  var pd = OF.makePending(s4, 'reuse');
  if (!pd) continue;
  pd.list.forEach(function (c) { if (c.kind === 'exec' || /^常务/.test(c.title)) badExec++; });
}
ok('市局重用候选没有常务（政府组成部门不设）', badExec === 0, '异常 ' + badExec);

console.log('—— 八、设置管理五条（用户 m11567 / 领导职数管理口径）——');
var R = C.EXEC_RULES;
ok('一机关只设一名常务副职', R.perOrg === 1, 'perOrg=' + R.perOrg);
ok('高配只及正职与常务两级', R.highGradeSpan === 2, 'span=' + R.highGradeSpan);
ok('常务是正职第一递补顺位', R.firstSuccessor === true);
ok('正式文件只写法定名（不写常务）', R.fileWording === 'base', R.fileWording);
ok('常务 ≠ 主持工作', R.notActing === true);
var whyGov = C.execWhy('county', 'gov', '副县长') || '';
var whyParty = C.execWhy('city', 'party', '副部长') || '';
var whyNpc = C.execWhy('province', 'npc', '副主任');
ok('execWhy 说明政府本级为何设', /常务/.test(whyGov), whyGov);
ok('execWhy 说明委员会工作部门为何设', /高配/.test(whyParty), whyParty);
ok('execWhy 不能设时返回 null', whyNpc === null);
ok('execGate 与 execWhy 口径一致', C.execGate('city', 'party', '副部长') === (whyParty !== ''));

console.log('');
console.log(bad === 0 ? '全部通过：' + total + ' 项' : '❌ 失败 ' + bad + ' / ' + total + ' 项');
process.exit(bad === 0 ? 0 : 1);
