'use strict';
/* ============================================================================
 * _dev/plain-template-reach.js —— 模板可达性穷举（哪些模板玩家永远看不到）
 * ----------------------------------------------------------------------------
 * 三版教训（前两版都因"构造的玩家不合法"而失真）：
 *   1. 随机入职抽样 → 岗位是真的，但全是「本科→lv0 科员→县/乡镇」，
 *      市/省/中央根本没测到。
 *   2. 手拼岗位穷举 → 覆盖全，但岗位是假的：引擎四维过闸把模板全滤掉，年池中位 0。
 *   3. sysPosts / sysPostsOfDept → 只覆盖系统机关（委员会/民代会/法检监），
 *      政府口各部门拿不到。
 *
 * 正确做法：**岗位一律由引擎生成**——
 *   PP.candidate(s, rng, {band, lv}) 产出该玩家可去的合法岗位（deptName/org/
 *   line/sys/职称全齐），沿候选链逐级爬升就是一条真实可达的职业路径。
 *
 * 回答：
 *   1. 每个 (层级, 职级, 岗位) 的年池里有多少张模板
 *   2. 每张模板被多少个组合覆盖 —— 0 组合覆盖的才是真死内容
 *
 * 用法：node _dev/plain-template-reach.js [局数] [每级额外候选数]
 * ========================================================================== */
const load = require('./_loadbrowser.js');
const NL = String.fromCharCode(10);

const GAMES = parseInt(process.argv[2] || '40', 10);
const EXTRA = parseInt(process.argv[3] || '2', 10);

const r = load({ skipBoot: true });
if (r.bad.length) { console.error('LOAD BAD:', r.bad); process.exit(1); }
const ST = r.ST;
const PP = ST.svc.postpath;
const RS = ST.svc.rng;

const all = ST.content.templates || [];
const plainIds = new Set(all.filter(function (t) { return !t.factFill; }).map(function (t) { return t.id; }));

const HIER = { town: 'county', county: 'city', city: 'province', province: 'central' };
const cover = new Map();
const comboLine = new Map();
const poolSizes = [];
let poolErr = 0, tried = 0, climbed = 0;
const linesSeen = new Set();

function buildPool(post, lv, edu, seedTag) {
  const s = ST.rt.engine.newRun(20260712, { education: edu });
  if (ST.svc.entry && ST.svc.entry.accept && !(s.entry && s.entry.accepted)) ST.svc.entry.accept(s);
  s.post = Object.assign({}, post);
  s.lv = lv;
  s.education = edu;
  tried++;
  try {
    ST.svc.gen.ensureYear(s, true);
    const ids = new Set((s.pool || []).map(function (it) { return it.tplId; }).filter(Boolean));
    poolSizes.push(ids.size);
    linesSeen.add(s.post.line || (ST.svc.inst.lineOf ? ST.svc.inst.lineOf(s) : '?'));
    ids.forEach(function (id) {
      cover.set(id, (cover.get(id) || 0) + 1);
      if (!comboLine.has(id)) comboLine.set(id, s.post.line);
    });
    return true;
  } catch (e) { poolErr++; return false; }
}

for (let g = 0; g < GAMES; g++) {
  let s = ST.rt.engine.newRun(20260712 + g * 104729, { education: 'bachelor' });
  if (ST.svc.entry && ST.svc.entry.accept && !(s.entry && s.entry.accepted)) ST.svc.entry.accept(s);
  let cur = s.post;
  let curLv = s.lv;
  for (let step = 0; step < 12; step++) {
    /* 当前岗位建池 */
    buildPool(cur, curLv, 'bachelor', 'g' + g);
    const rng = RS.stream(s, 'reach|' + g + '|' + step);
    /* 同档位多抽几个候选，扩大条线覆盖 */
    for (let k = 0; k < EXTRA; k++) {
      try {
        const c = PP.candidate(s, rng, { band: cur.band, lv: curLv + 1, rePlaces: true });
        if (c && c.deptName) { buildPool(c, c.lv, 'bachelor', 'g' + g); climbed++; }
      } catch (e) {}
    }
    /* 爬到上一级行政层级 */
    const nb = HIER[cur.band];
    if (!nb) break;
    let nxt = null;
    for (let k = 0; k < 6 && !nxt; k++) {
      try {
        const c = PP.candidate(s, rng, { band: nb, lv: curLv + 1, rePlaces: true });
        if (c && c.deptName) nxt = c;
      } catch (e) {}
    }
    if (!nxt) break;
    cur = nxt; curLv = nxt.lv; climbed++;
  }
  if ((g + 1) % 10 === 0) console.log('  进度 ' + (g + 1) + '/' + GAMES + '，建池 ' + tried + ' 次');
}

poolSizes.sort(function (a, b) { return a - b; });
const ne = poolSizes.filter(function (n) { return n > 0; });
console.log('建池 ' + tried + ' 次（失败 ' + poolErr + '），候选岗位 ' + climbed + ' 个，覆盖条线 ' + linesSeen.size + ' 条');
if (ne.length) {
  console.log('年池模板数（非空池）：最少 ' + ne[0] + '，中位 ' + ne[Math.floor(ne.length / 2)] +
    '，最多 ' + ne[ne.length - 1] + '；空池 ' + (poolSizes.length - ne.length) + ' 个');
} else {
  console.log('!! 所有池都是空的——岗位构造仍不合法，结论不可用');
}

const dead = all.filter(function (t) { return !cover.has(t.id); });
const deadPlain = dead.filter(function (t) { return plainIds.has(t.id); });
console.log('');
console.log('=== 可达性 ===');
console.log('  全部模板 ' + all.length + ' 张，0 组合覆盖：' + dead.length + ' 张（固定文案 ' + deadPlain.length +
  '，语料/分支 ' + (dead.length - deadPlain.length) + '）');

const deadByLine = {};
dead.forEach(function (t) {
  const ln = comboLine.get(t.id) || t.line || '?';
  deadByLine[ln] = (deadByLine[ln] || 0) + 1;
});
console.log('--- 0 覆盖模板按条线 ---');
Object.keys(deadByLine).sort(function (a, b) { return deadByLine[b] - deadByLine[a]; }).forEach(function (ln) {
  console.log('  ' + ln + '：' + deadByLine[ln] + ' 张');
});

const KIND_LINES = ['trap', 'crisis', 'link', 'follow', 'derive'];
const kindDead = dead.filter(function (t) { return KIND_LINES.indexOf(t.line) >= 0; });
const poolDead = dead.filter(function (t) { return KIND_LINES.indexOf(t.line) < 0; });
console.log('');
console.log('  事件种类线（trap/crisis/link/follow/derive，不走岗位池）：' + kindDead.length + ' 张 —— 不能按岗位判死');
console.log('  岗位线里的 0 覆盖：' + poolDead.length + ' 张');
