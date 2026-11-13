/* ============================================================================
 * _dev/peopletest.js —— 关键人物相对偏移模型回归（用户 2026-11-14）
 * ----------------------------------------------------------------------------
 * 用户口径：
 *  ① 僚属/人脉显示必须与职位变动同步——不能当了副市长，僚属还是科员、副科长；
 *  ② 人脉职位必须高于玩家——要么协作单位领导，要么本单位领导，
 *     不能一个副科长拿底下的科员当人脉。
 * 验证：
 *  A1 init 规模 3~5、姓名/职务非空（含亲属「（家眷）」）；
 *  A2 关系构成：必有上级+协作；人脉类 off≥1（恒高于玩家）、僚属 off≤-1；
 *  A3 同步：玩家 lv 提到 6（副市长档）后 describe 现算——名单不再出现科员/主任科员；
 *  A4 层级纠偏：县级建制的人随档位升到 lv8，职务落到省级口径（不出「县政府副市长」）；
 *  A5 僚属跟随玩家层级（玩家在市，僚属职务带市局口径）；
 *  A6 旧档兼容：无 off 的老记录不崩、按 rel 重推；
 *  A7 tick：同年只掷一次、落马后 alive=false、lastPeopleYear 记年。
 * ========================================================================== */
var fs = require('fs'), path = require('path');
var ROOT = path.resolve(__dirname, '..');
var FILES = [
  'L0-config/index.js','L0-config/ranks.js','L0-config/deptprofiles.js','L0-config/panel.js',
  'L0-config/settle.js','L0-config/score.js','L0-config/scale.js','L0-config/slot.js',
  'L0-config/matrix.js','L0-config/chain.js','L0-config/posts.js','L0-config/move.js',
  'L0-config/powers.js','L0-config/perf.js','L0-config/salary.js','L0-config/doc.js',
  'L0-config/econ.js','L0-config/ending.js','L0-config/asset.js','L0-config/expense.js',
  'L1-model/state.js','L2-services/rng.js',
  'L5-content/names.js','L5-content/matters.js','L5-content/orgs.js',
  'L5-content/lines/index.js','L5-content/lines/gov.js','L5-content/lines/gov-inner.js',
  'L2-services/template.js','L2-services/instantiate.js','L2-services/pool.js',
  'L2-services/generate.js','L2-services/postpath.js','L2-services/people.js',
  'L3-runtime/engine.js'
];
var ST = { content: {}, cfg: {}, svc: {} };
global.ST = ST;
global.window = global;
FILES.forEach(function (f) {
  var p = path.join(ROOT, f);
  if (!fs.existsSync(p)) { console.log('MISSING', f); return; }
  var code = fs.readFileSync(p, 'utf8');
  new Function(code).call(global);
});
var ST_ = global.ST;
var PE = ST_.svc.people, E = ST_.rt.engine;
var pass = 0, fail = 0;
function A(c, m, extra) {
  if (c) pass++;
  else { fail++; console.log('FAIL', m, extra === undefined ? '' : ':: ' + JSON.stringify(extra)); }
}

/* 构造一个最小可跑的局面（绕开 newRun 的开局流程依赖） */
function mkState(lv, band) {
  var s = {
    seed: 20261114, lv: lv || 0,
    date: { y: 2027, m: 3 },
    post: { band: band || 'county', deptName: '随云县发展和改革局', kind: 'chief',
            prov: '岳湾省', city: '临水市', county: '随云县', town: '澄江镇',
            place: '随云县' },
    attrs: { rep: 50, sub: 50, net: 50, health: 90 }
  };
  return s;
}

/* ---- A1/A2：init 规模与相对偏移约束（多种子） ---- */
[11, 22, 33, 44, 55].forEach(function (seed) {
  var s = mkState(2);                 /* 副科级玩家 */
  s.seed = seed;
  PE.init(s);
  A(s.people.length >= 3 && s.people.length <= 5, 'A1 人数 3~5 seed=' + seed, s.people.length);
  A(s.people.every(function (p) { return p.name && p.post; }), 'A1 姓名职务非空 seed=' + seed);
  var rels = s.people.map(function (p) { return p.rel; });
  A(rels.indexOf('superior') >= 0 && rels.indexOf('colleague') >= 0,
    'A2 必有上级与协作 seed=' + seed, rels);
  s.people.forEach(function (p) {
    if (p.rel === 'kin') { A(p.post === '（家眷）', 'A1 亲属家眷占位 seed=' + seed, p.post); return; }
    A(typeof p.off === 'number', 'A2 off 已记 seed=' + seed, p.rel);
    if (p.rel === 'subordinate') A(p.off <= -1, 'A2 僚属低于玩家 seed=' + seed, p.off);
    else A(p.off >= 1, 'A2 人脉高于玩家 seed=' + seed, p.rel + ':' + p.off);
  });
});

/* ---- A3：同步——玩家升到 lv6（副市长档），名单整体上移；回落 lv0 落回基层 ---- */
var s3 = mkState(0);
PE.init(s3);
s3.people = [
  { rel: 'superior', label: '上级', name: '沈延年', off: 2, band: 'county', alive: true },
  { rel: 'colleague', label: '协作', name: '闻人靖', off: 2, band: 'county', alive: true },
  { rel: 'subordinate', label: '僚属', name: '陆知遥', off: -1, band: 'county', alive: true }
];
s3.lv = 6;
var desc = PE.describe(s3);
A(desc.length === 3, 'A3 describe 全量返回');
A(!/科员|科长/.test(desc[0].post) && !/科员|科长/.test(desc[1].post), 'A3 lv6 后人脉不再落在科层', [desc[0].post, desc[1].post]);
A(/县长|局长/.test(desc[2].post), 'A3 lv6 玩家的僚属落到县处档', desc[2].post);
s3.lv = 0;
var desc0 = PE.describe(s3);
A(/科员/.test(desc0[2].post), 'A3 lv0 时僚属落回科员档', desc0[2].post);
A(/副局长|局长|副县长/.test(desc0[0].post), 'A3 lv0 时人脉仍是领导职务', desc0[0].post);

/* ---- A4：层级纠偏——县级建制的人随档位上行落到省级口径 ---- */
var s4 = mkState(6);
PE.init(s4);
s4.people = [{ rel: 'superior', label: '上级', name: '沈延年', off: 2, band: 'county', alive: true }];
var d4 = PE.describe(s4)[0];
A(d4.post.indexOf('县人民政府') < 0, 'A4 不出现「县人民政府」错位前缀', d4.post);
A(/副省长|厅长|部长/.test(d4.post), 'A4 lv8 上行落到省/部口径', d4.post);

/* ---- A5：僚属跟随玩家层级——玩家在市里，僚属落市局口径 ---- */
var s5 = mkState(6, 'city');
PE.init(s5);
s5.people = [{ rel: 'subordinate', label: '僚属', name: '陆知遥', off: -2, band: 'county', alive: true }];
var d5 = PE.describe(s5)[0];
A(/^市/.test(d5.post) && d5.post.indexOf('县') < 0, 'A5 僚属随玩家迁层（市局口径）', d5.post);
A(d5.post.indexOf('科员') < 0, 'A5 lv6 玩家的僚属不是科员', d5.post);

/* ---- A6：旧档兼容——无 off 的老记录按 rel 重推，不崩 ---- */
var s6 = mkState(6);
PE.init(s6);
s6.people = [
  { rel: 'superior', label: '上级', name: '沈延年', lv: 1, band: 'county', post: '随云县发改局主任科员', alive: true },
  { rel: 'subordinate', label: '下属', name: '陆知遥', lv: 0, band: 'county', post: '随云县发改局科员', alive: true },
  { rel: 'kin', label: '亲属', name: '沈宜', post: '（家眷）', alive: true }
];
var d6 = PE.describe(s6);
A(d6.length === 3, 'A6 旧档人数不丢');
A(d6[0].post.indexOf('科员') < 0, 'A6 旧档上级按新口径抬到玩家之上', d6[0].post);
A(d6[1].post.length > 0 && d6[1].rel === '僚属', 'A6 旧档下属改称僚属', d6[1]);

/* ---- A7：tick 年锁、落马与缓存刷新 ---- */
var s7 = mkState(5);
PE.init(s7);
s7.date = { y: 2031, m: 1 };
PE.tick(s7);
A(s7.lastPeopleYear === 2031, 'A7 tick 记年');
PE.tick(s7);                      /* 同年再掷应被年锁拦下 */
A(s7.lastPeopleYear === 2031, 'A7 同年只掷一次');
s7.people.forEach(function (p) { if (p.rel !== 'kin') A(!!p.post, 'A7 tick 后职务缓存非空', p.rel); });
/* 落马记录不被 tick 复活/改动 */
var s8 = mkState(7);
PE.init(s8);
s8.people = [{ rel: 'colleague', label: '协作', name: '闻人靖', off: 1, band: 'county', alive: false, fallen: true, fallenYear: 2032 }];
s8.date = { y: 2033, m: 1 };
PE.tick(s8);
A(s8.people[0].alive === false && s8.people[0].fallenYear === 2032, 'A7 落马记录不被 tick 复活');

console.log('==== peopletest: ' + pass + ' PASS / ' + fail + ' FAIL ====');
process.exit(fail ? 1 : 0);
