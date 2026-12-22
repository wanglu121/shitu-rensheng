'use strict';
/* 全局岗位供给：重用与轮岗候选池的规模、准入、层级/条线匹配与实职身份。
   测的是新引擎 offers/office/postpath 服务真实存在的机制：
   OF.build / O.assess / O.describe / OF.isIdlePost /
   PP.bandPool / PP.sysCandidate。
   候选数量按层级与画像浮动，这里不写死条数。 */
const assert = require('assert');
const loaded = require('./_loadbrowser')({skipBoot:true}), ST = loaded.ST;
const {offers:OF, office:O, postpath:PP, rng:R, entry:EN} = ST.svc;
const E = ST.rt.engine;
let checks = 0;
function ok(v,msg){assert.ok(v,msg);checks++;}
function eq(a,b,msg){assert.deepStrictEqual(a,b,msg);checks++;}

/* 玩家一律由引擎生成：newRun → entry.accept → postpath.candidate */
function player(seed, lv, band, kind, sys) {
  const s = E.newRun(seed, {education:'bachelor'});
  EN.accept(s);
  s.lv = lv;
  s.post = PP.candidate(s, R.at(seed, 'global-system'), {band, lv, sys: sys || 'gov', kind: kind});
  s.post.lv = lv;
  s.date = {y:14, m:6};
  s.age = 42;
  s.stats = {months:200, eventsDone:0, promote:0};
  s.lastPromoMonth = 60; s.lastMoveMonth = 60;
  s.attrs = {pol:0, health:85, rep:60, sub:60, net:40, circle:20, risk:10};
  s.perf = {year:13, score:85, band:'good'};
  s.perfLog = []; s.polLedger = []; s.punish = []; s.perfPlan = null;
  s.pendingOffer = null; s.pendingReview = null; s.reviewRisk = 0; s.stayFix = 0;
  return s;
}

/* 常规平级流动（lv≤10）：候选必须落在本级允许流动的层级档内 */
const FLOW_PROFILES = [
  [1,'county','staff','gov'], [3,'county','deputy','gov'], [4,'county','chief','gov'],
  [6,'city','chief','gov'], [8,'province','chief','gov'], [10,'central','chief','gov']
];
const SEEDS = [81001, 81002, 81003];

function main() {
  eq(loaded.bad, [], '真实脚本全部加载');
  const reuseCounts = [], rotateCounts = [];

  for (const [lv, band, kind, sys] of FLOW_PROFILES) {
    for (const seed of SEEDS) {
      const tag = 'lv' + lv + '/' + band + '/' + kind + '/seed' + seed;
      const s = player(seed, lv, band, kind, sys);
      const self = O.describe(s);
      for (const type of ['reuse', 'rotate']) {
        const list = OF.build(s, type);
        ok(list.length > 0, type + ' 候选池非空：'+tag);
        ok(list.length <= OF.CAP[type], type + ' 候选数不超过供给上限（不写死条数）：'+tag);
        if (type === 'reuse') reuseCounts.push(list.length);
        else rotateCounts.push(list.length);
        list.forEach(c => {
          ok(O.assess(s, c, type).ok, '每条候选都通过任职准入：'+tag+'/'+c.title);
          eq(ST.cfg.ranks.careerLevel(c.lv), ST.cfg.ranks.careerLevel(s.lv),
            '候选与来源岗位同级（平级调动不越级）：'+tag);
          ok(PP.bandPool(c.lv).indexOf(c.band) >= 0, '候选层级档是该职级真实建制档：'+tag+'/'+c.band);
          const cid = O.describe(s, c);
          const raw = EN.lineOf(c.org.top) || EN.lineOf(c.deptName);
          ok(!!raw, '候选机关能归到真实条线：'+tag+'/'+c.title);
          ok(cid.line === raw || (cid.committee && cid.line === 'party-lead'),
            '候选条线与其真实机关一致（委员会岗位按党务归口）：'+tag+'/'+c.title);
          ok(!!c.deptName && !!(c.org && c.org.top), '候选挂在真实机关上：'+tag+'/'+c.title);
          ok(!OF.isIdlePost(c), '平级供给不落闲职：'+tag+'/'+c.title);
          if (self.leader)
            ok(O.describe(s, c).leader === true, '调动后仍是实职领导职务：'+tag+'/'+c.title);
        });
      }
    }
  }

  /* 央地交流（副国级及以上）：席位按中央建制给出，职级仍同级 */
  for (const [lv, band, kind] of [[11,'central','chief'], [12,'central','chief'], [13,'central','chief']]) {
    for (const seed of SEEDS) {
      const tag = 'lv' + lv + '/中央交流/seed' + seed;
      const s = player(seed, lv, band, kind);
      for (const type of ['reuse', 'rotate']) {
        const list = OF.build(s, type);
        ok(list.length > 0, '高层同级交流有席位：'+tag);
        list.forEach(c => {
          ok(O.assess(s, c, type).ok, '高层交流候选通过任职准入：'+tag+'/'+c.title);
          eq(ST.cfg.ranks.careerLevel(c.lv), ST.cfg.ranks.careerLevel(s.lv),
            '高层交流只在同级之间：'+tag+'/'+c.title);
          ok(!OF.isIdlePost(c), '高层交流只给实权席位：'+tag+'/'+c.title);
          ok(c.band === 'central' || (c.band === 'province' && c.lv >= 10),
            '高层交流席位来自中央建制或央地交流省席：'+tag+'/'+c.band);
        });
        if (type === 'reuse') reuseCounts.push(list.length);
        else rotateCounts.push(list.length);
      }
    }
  }
  /* 候选规模随层级与画像浮动，不是固定条数 */
  ok(new Set(reuseCounts).size > 1, '重用候选数量随层级/画像变化（不写死 6）');
  ok(new Set(rotateCounts).size > 1, '轮岗候选数量随层级/画像变化（不写死 4）');
  ok(Math.max.apply(null, reuseCounts) > Math.min.apply(null, reuseCounts),
    '高层交流的可任席位少于基层重用池（规模随层级变化）');

  /* 跨系统调动：候选真的跨到别的系统，且仍是实职 */
  for (const seed of SEEDS) {
    const tag = '跨系统/seed' + seed;
    const s = player(seed, 6, 'city', 'chief', 'gov');
    const all = OF.build(s, 'reuse').concat(OF.build(s, 'rotate'));
    const systems = Array.from(new Set(all.map(c => c.sys)));
    ok(systems.length >= 2, '候选池真的跨系统流动：'+tag+'/' + systems.join(','));
    all.forEach(c => {
      ok(O.assess(s, c, 'rotate').ok || O.assess(s, c, 'reuse').ok, '跨系统候选同样通过准入：'+tag+'/'+c.title);
      ok(O.describe(s, c).leader === true, '跨系统调动后保留实职领导身份：'+tag+'/'+c.title);
      ok(!OF.isIdlePost(c), '跨系统调动不落闲职：'+tag+'/'+c.title);
      const cid = O.describe(s, c);
      const raw = EN.lineOf(c.org.top) || EN.lineOf(c.deptName);
      ok(cid.line === raw || (cid.committee && cid.line === 'party-lead'),
        '跨系统候选条线与机关一致：'+tag+'/'+c.title);
    });
  }

  /* 党委专职副书记：平级重用/轮岗不降格为普通副职，保留委员会实职身份 */
  const row = (ST.cfg.posts.sysPosts('county', 5) || [])
    .filter(r => r.title === '副书记' && r.dept === '县委')[0];
  ok(!!row, '建制表里有真实的县委副书记席位');
  for (const seed of SEEDS) {
    const tag = '县委副书记/seed' + seed;
    const s = player(seed, 5, 'county', 'chief', 'party');
    s.post = PP.sysCandidate(s, R.at(seed, 'global-system'), {band:'county', lv:5, entry:row});
    s.post.lv = 5;
    eq(O.describe(s).committee, true, '本人身份是委员会领导：'+tag);
    eq(O.describe(s).title, '副书记', '本人职务是专职副书记：'+tag);
    for (const type of ['reuse', 'rotate']) {
      const list = OF.build(s, type);
      ok(list.length > 0, type + ' 有候选：'+tag);
      list.forEach(c => {
        ok(O.assess(s, c, type).ok, '专职副书记的候选通过准入：'+tag+'/'+c.title);
        eq(O.describe(s, c).committee, true, '调动后仍是委员会领导实职：'+tag+'/'+c.title);
        eq(c.title, '副书记', '专职副书记不被降格为普通副职：'+tag+'/'+c.title);
      });
    }
  }
}
try { main(); }
catch (err) { console.error('FAIL：' + ((err && err.message) || err)); process.exit(1); }
console.log(checks + '/' + checks + ' PASS：重用与轮岗候选供给、准入、层级条线匹配与实职身份');
process.exit(0);
