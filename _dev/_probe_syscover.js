'use strict';
/* ============================================================================
 * _dev/_probe_syscover.js —— 五系统口（委员会/民大/法/检/监+纪委）覆盖审计
 * 用法：node _dev/_probe_syscover.js
 * ----------------------------------------------------------------------------
 * 回答用户问题：「委员会/民大/法/检/监是否都覆盖了？」
 *   A. 五系统口 × 4 层级 × 5 角色：事件池非空 + 池线构成（本线∪xsys），
 *      并对全部实例复跑三维四断言（姿态/越级/金额/matrix=no）。
 *   B. xsys sysGate 双向验证：37 张跨系统卡 × 6 系统口玩家——
 *      sysGate 不含本口的卡不得出现在该口玩家 pickable（防「文旅局财务科
 *      撞上纪检监察」式职位-事件错配）。
 * ========================================================================== */
const ST = require('./_loadbrowser.js')().ST;
const I = ST.svc.inst, F = ST.cfg.fitness;
const ALL = ST.content.templates || [];
const GB = ST.cfg.scale.levelBase.govInvest;

const ROLES = [
  { r: 'C', kind: 'staff',  title: '科员' },
  { r: 'D', kind: 'deputy', title: '副职' },
  { r: 'E', kind: 'exec',   title: '常务副职' },
  { r: 'M', kind: 'chief',  title: '正职' },
  { r: 'P', kind: 'chair',  title: '主官' }
];
/* 系统口 × 层级 → 机关名 */
const ORGS = [
  { key: '委员会本级', sys: 'party',   nm: { county: '随云县委员会', city: '临水市委员会', province: '岳湾省委员会', national: '中央委员会' } },
  { key: '党委办',     sys: 'party',   nm: { county: '随云县委员会办公室', city: '临水市委员会办公室', province: '岳湾省委员会办公厅', national: '中央委员会办公厅' } },
  { key: '组织部',     sys: 'party',   nm: { county: '随云县委组织部', city: '临水市委组织部', province: '岳湾省委组织部', national: '中央组织部' } },
  { key: '民大',       sys: 'npc',     nm: { county: '随云县民众代表大会', city: '临水市民众代表大会', province: '岳湾省民众代表大会', national: '中央民众代表大会' } },
  { key: '法院',       sys: 'court',   nm: { county: '随云县人民法院', city: '临水市中级人民法院', province: '岳湾省高级人民法院', national: '最高人民法院' } },
  { key: '检察院',     sys: 'proc',    nm: { county: '随云县人民检察院', city: '临水市人民检察院', province: '岳湾省人民检察院', national: '最高人民检察院' } },
  { key: '监察院',     sys: 'superv',  nm: { county: '随云县监察院', city: '临水市监察院', province: '岳湾省监察院', national: '国家监察院' } },
  { key: '纪委',       sys: 'disc',    nm: { county: '随云县纪律委员会', city: '临水市纪律委员会', province: '岳湾省纪律委员会', national: '中央纪律委员会' } }
];
const GEO = {
  county:   { county: '随云县', city: '临水市', prov: '岳湾省' },
  city:     { city: '临水市', prov: '岳湾省' },
  province: { prov: '岳湾省' },
  national: {}
};
const LEAK = {
  county:   /(省委|省政府|省里|省厅|中央|部委|部里)/,
  city:     /(中央|部委|部里|政务院)/,
  province: /(省级|省政府|省督查)/,
  national: /(县里|县政府|县级|市里|市政府|市级|镇里|乡里)/
};
const HARDM = /(\d+(?:\.\d+)?)\s*(亿元|万元|元)/;
function toWan(v, u) { return u === '亿元' ? v * 10000 : (u === '万元' ? v : v / 10000); }
function mkPost(kind, title, deptName, band) {
  return { seed: 20261116, lv: 9, date: { y: 1, m: 1 },
    attrs: { rep: 50, sub: 50, net: 50, health: 80, pol: 0 },
    panels: { budget: 40 }, pay: { region: 'T2' }, rng: {},
    post: Object.assign({ kind: kind, title: title, deptName: deptName, band: band,
      sys: 'gov', core: (kind === 'chief' || kind === 'chair') ? 1.0 : 0.7 }, GEO[band]) };
}

let bad = 0;
function fail(msg) { bad++; console.log('  FAIL ' + msg); }

/* ---------- A. 池构成 + 四断言 ---------- */
console.log('[A] 五系统口岗位：池构成 + 三维四断言');
const lineDist = {};
ORGS.forEach(function (og) {
  ['county', 'city', 'province', 'national'].forEach(function (band) {
    ROLES.forEach(function (rc) {
      const s = mkPost(rc.kind, rc.title, og.nm[band], band);
      const pick = I.pickable(s, ALL);
      const key = og.key;
      lineDist[key] = lineDist[key] || { n: 0, lines: {} };
      lineDist[key].n += pick.length;
      pick.forEach(function (t) { const l = t.line || 'gov'; lineDist[key].lines[l] = (lineDist[key].lines[l] || 0) + 1; });
      if (!pick.length) fail(og.key + '/' + band + '/' + rc.r + ' 空池');
      /* 四断言 */
      const role = I.roleOf(s);
      const own = [s.post.town, s.post.county, s.post.city, s.post.prov].filter(Boolean);
      const re = LEAK[band], ceil = GB[band][1] * 2.05;
      pick.forEach(function (t, i) {
        const vv = t.variants ? I.variantOf(t, s) : null;
        const af = I.affairOf(t, vv);
        if ((F.matrix[role] || {})[af] === 'no') { fail(og.key + '/' + band + '/' + rc.r + '/' + t.id + ' matrix=no 泄漏'); return; }
        const uid = 'sc_' + og.sys + '_' + band + '_' + rc.r + '_' + i;
        let inst;
        try { inst = I.build(t, s, uid); } catch (e) { fail(uid + '/' + t.id + ' build: ' + e.message); return; }
        if (!t.variants) {
          const g = (inst.opts || []).find(function (o) { return o.tier === 'great'; });
          const want = I.roleStance(s, uid);
          if (!g || g.text.indexOf(want) !== 0) fail(og.key + '/' + band + '/' + rc.r + '/' + t.id + ' 姿态缺失');
        }
        let txt = inst.title + inst.body + inst.opts.map(function (o) { return o.text; }).join('');
        own.forEach(function (n) { txt = txt.split(n).join(''); });
        const m = txt.match(re);
        if (m) fail(og.key + '/' + band + '/' + rc.r + '/' + t.id + ' 越级残留 "' + m[1] + '"');
        const mm = txt.match(HARDM);
        if (mm && toWan(parseFloat(mm[1]), mm[2]) > ceil) fail(og.key + '/' + band + '/' + rc.r + '/' + t.id + ' 金额越档 ' + mm[0]);
      });
    });
  });
});
Object.keys(lineDist).forEach(function (k) {
  const d = lineDist[k];
  const top = Object.keys(d.lines).sort(function (a, b) { return d.lines[b] - d.lines[a]; })
    .slice(0, 4).map(function (l) { return l + '×' + d.lines[l]; }).join(' ');
  console.log('  ' + k + ': 平均池 ' + Math.round(d.n / 20) + ' 张/岗，主要线 [' + top + ']');
});

/* ---------- B. sysGate 双向验证 ---------- */
console.log('[B] xsys sysGate 双向验证（37 张跨系统卡 × 各系统口玩家）');
const XSYS = ALL.filter(function (t) { return (t.line || '') === 'xsys'; });
const SYS_POSTS = [
  ['gov',    '随云县教育局'],
  ['party',  '随云县委员会'],
  ['npc',    '随云县民众代表大会'],
  ['legal',  '随云县人民法院'],
  ['legal2', '随云县人民检察院'],
  ['superv', '随云县监察院']
];
let gcheck = 0, gbad = 0;
SYS_POSTS.forEach(function (sp) {
  const s0 = mkPost('chief', '局长', sp[1], 'county');
  const cls = I.sysClsOf(s0);
  /* 该口 5 角色各自的可达集：sysGate 放行的卡至少对一个角色可达；
   * sysGate 不放行的卡对任何角色都不得出现。 */
  const perRole = ROLES.map(function (rc) {
    const s = mkPost(rc.kind, rc.title, sp[1], 'county');
    const ids = {};
    I.pickable(s, ALL).forEach(function (t) { ids[t.id] = 1; });
    return { r: rc.r, ids: ids };
  });
  XSYS.forEach(function (t) {
    if (!t.sysGate) return;             /* 无闸卡对所有口开放 */
    gcheck++;
    const should = t.sysGate.indexOf(cls) >= 0;
    const hits = perRole.filter(function (p) { return p.ids[t.id]; });
    if (should && !hits.length) { gbad++; fail('sysGate 应投未投：' + sp[0] + ' 全角色缺 ' + t.id + ' gate=' + JSON.stringify(t.sysGate)); }
    if (!should && hits.length) { gbad++; fail('sysGate 越口投放：' + sp[0] + ' 角色 ' + hits.map(function (h) { return h.r; }).join(',') + ' 收到 ' + t.id + ' gate=' + JSON.stringify(t.sysGate)); }
  });
});
console.log('  sysGate 断言 ' + gcheck + ' 次，越口/漏投 ' + gbad + ' 例');
/* 各口专属卡清单（展示用） */
const gated = {};
XSYS.forEach(function (t) { if (t.sysGate) t.sysGate.forEach(function (c) { gated[c] = (gated[c] || 0) + 1; }); });
console.log('  带闸卡按口分布：' + JSON.stringify(gated) + '；无闸通用卡 ' + XSYS.filter(function (t) { return !t.sysGate; }).length + ' 张');

console.log('\n系统口覆盖审计：' + (bad === 0 ? 'PASS' : 'FAIL（' + bad + ' 违规）'));
process.exit(bad ? 1 : 0);
