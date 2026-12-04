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
  A(s.people.length >= 2 && s.people.length <= 6, 'A1 人数 2~6 seed=' + seed, s.people.length);
  A(s.people.every(function (p) { return p.name && p.post; }), 'A1 姓名职务非空 seed=' + seed);
  var rels = s.people.map(function (p) { return p.rel; });
  A(rels.indexOf('leader') >= 0, 'A2 必有直属领导 seed=' + seed, rels);
  A(rels.indexOf('subordinate') < 0, 'A2 僚属改派生、不进 s.people seed=' + seed, rels);
  s.people.forEach(function (p) {
    /* 2026-11-18：亲戚＝亲朋中任高级干部者，不再「（家眷）」占位，同样职级高于玩家 */
    A(typeof p.off === 'number', 'A2 off 已记 seed=' + seed, p.rel);
    A(p.off >= 1, 'A2 人脉高于玩家（含亲戚） seed=' + seed, p.rel + ':' + p.off);
    A(p.post !== '（家眷）', 'A2 亲戚不再家眷占位 seed=' + seed, p.post);
  });
});

/* ---- B：副县长场景（用户 2026-11-17） ----
 * 僚属（PE.peers 派生）= 同县其他副县长 + 分管的局局长（不再出现科员/主任科员）；
 * 人脉 = 县长/县委书记等直属领导 + 市局局长等有纽带（师生/同门/同乡/旧友）的上级；
 * 「协作」「上级」旧标注消失。 */
var sB = mkState(5, 'county');        /* M0 1c：新体系副县长 = lv5（旧 lv4） */
sB.seed = 20261117;
sB.post.title = '副县长'; sB.post.kind = 'deputy'; sB.post.base = '副县长';
sB.post.deptName = '随云县人民政府';
sB.post.clusters = ['justice', 'urban'];
PE.init(sB);
var aidesB = PE.peers(sB);
var dB = PE.describe(sB);
var netsB = dB.filter(function (p) { return p.relKey !== 'kin'; });
A(aidesB.length >= 3 && aidesB.length <= 5, 'B1 僚属 3~5', aidesB.length);
A(aidesB.every(function (p) { return /副县长|局长/.test(p.post); }), 'B1 僚属都是副县长/局长', aidesB.map(function (p) { return p.post; }));
A(aidesB.some(function (p) { return /副县长/.test(p.post); }), 'B1 有同级副县长同僚', aidesB.map(function (p) { return p.post; }));
A(aidesB.some(function (p) { return /局长/.test(p.post); }), 'B1 有直管局长', aidesB.map(function (p) { return p.post; }));
A(aidesB.every(function (p) { return !/科员|副主任科员|主任科员|副科长|科长/.test(p.post); }), 'B1 僚属不再落在科层', aidesB.map(function (p) { return p.post; }));
/* 同一批僚属名单稳定（派生同岗位可复现） */
A(JSON.stringify(aidesB) === JSON.stringify(PE.peers(sB)), 'B1 同岗位僚属名单可复现');
A(netsB.length >= 2, 'B2 人脉含直属领导与纽带上级', netsB.length);
A(netsB.some(function (p) { return /县长|县委书记/.test(p.post); }), 'B2 有县长/县委书记直属领导', netsB.map(function (p) { return p.post; }));
A(netsB.some(function (p) { return /^临水市.+局长|^临水市.+副市长/.test(p.post); }), 'B2 有市局局长/副市长等纽带上级', netsB.map(function (p) { return p.post; }));
A(netsB.every(function (p) { return p.rel !== '协作' && p.rel !== '上级'; }), 'B2 无协作/上级旧标注', netsB.map(function (p) { return p.rel; }));
A(netsB.every(function (p) { return ['领导', '师生', '同门', '同乡', '旧友', '亲戚'].indexOf(p.rel) >= 0; }), 'B2 关系均为领导或纽带', netsB.map(function (p) { return p.rel; }));
/* 直管部门与分管领域对口（justice→公安 / urban→自然资源、住房） */
A(aidesB.filter(function (p) { return /局长/.test(p.post); }).every(function (p) {
  return /公安|自然资源|住房|发改|财政|卫生健康|民政|市场监督|农业农村|交通运输|生态环境|教育/.test(p.post);
}), 'B3 直管局来自机关池', aidesB.map(function (p) { return p.post; }));

/* ---- B4（2026-11-18）：直属领导按真实上下级；亲戚是高级干部；僚属办公室称谓 ---- */
function mkPostState(kind, title, dept, band, lv, sys) {
  return {
    seed: 20261118, lv: lv, date: { y: 2033, m: 7 },
    post: { kind: kind, title: title, base: title, deptName: dept, band: band,
      sys: sys || 'gov', clusters: ['livelihood'], core: 0.6,
      prov: '河东省', city: '青川市', county: '柳塘县', town: '柳塘镇', place: '柳塘县' },
    attrs: { rep: 50, sub: 50, net: 50, health: 90 }
  };
}
function leadersOf(st) { PE.init(st); return PE.describe(st).filter(function (p) { return p.rel === '领导'; }); }
A(/柳塘县委书记/.test(leadersOf(mkPostState('chief', '主任', '柳塘县委办公室', 'county', 3, 'party'))[0].post),
  'B4 党委部门正职（县委办主任）直属=党委书记');
A(/副县长/.test(leadersOf(mkPostState('chief', '局长', '柳塘县教育局', 'county', 3))[0].post),
  'B4 政府部门正职（县教育局长）直属=分管副县长');
A(/副省长/.test(leadersOf(mkPostState('chief', '厅长', '河东省民政厅', 'province', 7))[0].post),
  'B4 省厅长直属=分管副省长');
A(/教育局局长/.test(leadersOf(mkPostState('deputy', '副局长', '柳塘县教育局', 'county', 3))[0].post),
  'B4 部门副职直属=本部门正职（副局长→局长）'); /* M0 1c：旧副科 lv2→新 lv3 */
A(/民政厅厅长/.test(leadersOf(mkPostState('deputy', '副厅长', '河东省民政厅', 'province', 7))[0].post),
  'B4 副厅长直属=本部门正职（副厅长→厅长）'); /* M0 1c：旧副厅 lv6→新 lv7 */
/* 亲戚是高级干部（有高职、非家眷占位） */
var sKin = mkPostState('deputy', '副局长', '柳塘县教育局', 'county', 2);
PE.init(sKin);
var kinList = PE.describe(sKin).filter(function (p) { return p.rel === '亲戚'; });
A(kinList.every(function (p) { return p.post && p.post !== '（家眷）'; }), 'B4 亲戚为高级干部、非家眷占位', kinList);
/* 僚属：党委办公室不出现主官/副局长，副职称副主任、直管为内设股负责人 */
var sOffice = mkPostState('chief', '主任', '柳塘县委办公室', 'county', 3, 'party');
var officePeers = PE.peers(sOffice);
A(officePeers.every(function (p) { return !/办公室局长|办公室主任$/.test(p.post); }),
  'B4 办公室僚属无「局长/主官」', officePeers.map(function (p) { return p.post; }));
A(officePeers.every(function (p) { return !/副局长/.test(p.post); }), 'B4 办公室僚属无副局长',
  officePeers.map(function (p) { return p.post; }));
A(officePeers.some(function (p) { return /副主任/.test(p.post); }), 'B4 办公室同僚称副主任',
  officePeers.map(function (p) { return p.post; }));
/* 玩家升任县长后：同僚仍是副县长、直管局长仍是局长（建制不随玩家上移） */
sB.lv = 6; sB.post.title = '县长'; sB.post.kind = 'chief'; sB.post.base = '县长'; /* M0 1c：旧县长 lv5→新 lv6 */
var aidesB2 = PE.peers(sB);
A(aidesB2.filter(function (p) { return /副县长/.test(p.post); }).length >= 1, 'B4 县长班子的同僚仍是副县长', aidesB2.map(function (p) { return p.post; }));
A(aidesB2.some(function (p) { return /局长/.test(p.post); }), 'B4 县长的直管仍是局长', aidesB2.map(function (p) { return p.post; }));
A(aidesB2.every(function (p) { return !/县人民政府县长$/.test(p.post); }), 'B4 同僚/直管不因玩家升县长变成县长', aidesB2.map(function (p) { return p.post; }));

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
/* M0 1c：新 lv2 二级主任科员在县乡显示「股长」，是合法股级领导职务（非科员） */
A(/副局长|局长|副县长|股长/.test(desc0[0].post), 'A3 lv0 时人脉仍是领导职务', desc0[0].post);

/* ---- A4：层级纠偏——县级建制的人随档位上行落到省级口径 ---- */
/* M0 1c：旧副省 lv8→新 lv9（玩家 7 + off 2 = 9） */
var s4 = mkState(7);
PE.init(s4);
s4.people = [{ rel: 'superior', label: '上级', name: '沈延年', off: 2, band: 'county', alive: true }];
var d4 = PE.describe(s4)[0];
A(d4.post.indexOf('县人民政府') < 0, 'A4 不出现「县人民政府」错位前缀', d4.post);
A(/副省长|厅长|部长/.test(d4.post), 'A4 lv9 上行落到省/部口径', d4.post);

/* ---- A5：旧档僚属（subordinate）迁移为旧友，按原建制显示、不落科员 ---- */
var s5 = mkState(6, 'city');
PE.init(s5);
s5.people = [{ rel: 'subordinate', label: '僚属', name: '陆知遥', off: -2, band: 'county', alive: true }];
var d5 = PE.describe(s5)[0];
A(d5.rel === '旧友', 'A5 旧档僚属迁移为旧友', d5.rel);
A(/副县长|局长|县长/.test(d5.post), 'A5 旧档僚属按原建制显示', d5.post);
A(d5.post.indexOf('科员') < 0, 'A5 旧档僚属不落科员', d5.post);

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
A(d6[1].post.length > 0 && d6[1].rel === '旧友', 'A6 旧档下属迁移为旧友', d6[1]);

/* ---- A7：tick 年锁、落马与缓存刷新 ---- */
var s7 = mkState(5);
PE.init(s7);
s7.date = { y: 2031, m: 1 };
PE.tick(s7);
A(s7.lastPeopleYear === 2031, 'A7 tick 记年');
PE.tick(s7);                      /* 同年再掷应被年锁拦下 */
A(s7.lastPeopleYear === 2031, 'A7 同年只掷一次');
s7.people.forEach(function (p) { A(!!p.post, 'A7 tick 后职务缓存非空（含亲戚）', p.rel); });
/* 落马记录不被 tick 复活/改动 */
var s8 = mkState(7);
PE.init(s8);
s8.people = [{ rel: 'colleague', label: '协作', name: '闻人靖', off: 1, band: 'county', alive: false, fallen: true, fallenYear: 2032 }];
s8.date = { y: 2033, m: 1 };
PE.tick(s8);
A(s8.people[0].alive === false && s8.people[0].fallenYear === 2032, 'A7 落马记录不被 tick 复活');

console.log('==== peopletest: ' + pass + ' PASS / ' + fail + ' FAIL ====');
process.exit(fail ? 1 : 0);
