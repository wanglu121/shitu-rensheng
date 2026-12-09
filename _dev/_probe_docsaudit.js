'use strict';
/* ============================================================================
 * _dev/_probe_docsaudit.js —— 任命文书独立全面审计探针（只读，不改产品代码）
 * 用法：node _dev/_probe_docsaudit.js
 * 覆盖：band(town/county/city/province/national) × system × kind × 典型职务，
 *       逐份检查发文机关/正文病句/文号/日期；重点：兼岗逐顶、进班子、boardSeat、县委办新口径。
 * ========================================================================== */
const path = require('path');
const fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const ST = require(path.join(__dirname, '_loadbrowser.js'))().ST;
const AP = ST.svc.appoint;
const P = ST.cfg.posts;

const PLACES = {
  town:     { prov: '江南省', city: '潮阳市', county: '随云县', town: '柳塘镇' },
  county:   { prov: '江南省', city: '潮阳市', county: '随云县', town: '柳塘镇' },
  city:     { prov: '江南省', city: '潮阳市', county: '随云县', town: '柳塘镇' },
  province: { prov: '江南省', city: '潮阳市', county: '随云县', town: '柳塘镇' },
  national: { prov: '', city: '', county: '', town: '' }
};
const BANDS = ['town', 'county', 'city', 'province', 'national'];
const SEED = 20261116;

function mkState(band, idx) {
  const s = ST.model.create(2026, {});
  s.name = '张启明';
  s.seed = SEED + idx;
  s.date = { y: 1, m: 3, d: 15 };
  s.stats = s.stats || {};
  s.stats.appointSeq = 1 + (idx % 5);
  s.post = Object.assign({ band: band, title: '科员', kind: 'staff', deptName: '', sys: 'gov' }, PLACES[band]);
  return s;
}
const DEPT_TOKEN = { town: '镇', county: '县', city: '市', province: '省', national: '' };
/* place 已是带层级字的全称（潮阳市/随云县/江南省/柳塘镇），直接接后缀，避免双层级字 */
function govOrg(band, place) {
  if (band === 'national') return '政务院';
  return place + '人民政府';
}
/* short 可能带层级字前缀（市财政局/县公安局），先剥掉再接全称辖区 */
function deptNameFor(band, place, short) {
  if (band === 'national') return short;
  const tk = DEPT_TOKEN[band] || '';
  let base = String(short || '');
  if (tk && base.charAt(0) === tk) base = base.slice(1);
  return (place || '') + base;
}

/* ---- 候选岗位清单（真源 posts.sysPosts + 手工补齐政府/公安/内设/复合岗） ---- */
function buildCases() {
  const cases = [];
  let n = 0;
  function add(band, c, tag) {
    cases.push(Object.assign({ _id: ++n, _band: band, _tag: tag || '' }, c));
  }
  BANDS.forEach(function (band) {
    const pl = PLACES[band];
    const self = AP.place({ post: { band: band, prov: pl.prov, city: pl.city, county: pl.county, town: pl.town } }, false, band);
    /* ① 真源 sysPosts 覆盖 party/peoplecongress/court/procuratorate/supervisory/disc × chief/deputy/exec */
    for (let lv = 0; lv <= 13; lv++) {
      P.sysPosts(band, lv).forEach(function (p) {
        add(band, { kind: p.kind, lv: lv, sys: p.sys, title: p.title, display: p.title,
          band: band, deptName: p.dept, org: { mid: '', top: p.dept } }, 'sysPosts');
      });
    }
    /* ② 政府本级正/副/常务 */
    const govChief = { town: '镇长', county: '县长', city: '市长', province: '省长', national: '总理' }[band];
    const govDep = { town: '副镇长', county: '副县长', city: '副市长', province: '副省长', national: '副总理' }[band];
    if (govChief) add(band, { kind: 'chief', lv: band === 'national' ? 11 : 6, sys: 'gov', title: govChief, display: govChief, band: band, deptName: govOrg(band, self), org: { mid: '', top: govOrg(band, self) } }, 'gov-chief');
    if (govDep) {
      add(band, { kind: 'deputy', lv: 5, sys: 'gov', title: govDep, display: govDep, band: band, deptName: govOrg(band, self), org: { mid: '', top: govOrg(band, self) } }, 'gov-deputy');
      if (band !== 'town' && band !== 'national') add(band, { kind: 'exec', lv: 6, sys: 'gov', title: '常务' + govDep, display: '常务' + govDep, band: band, deptName: govOrg(band, self), org: { mid: '', top: govOrg(band, self) } }, 'gov-exec');
    }
    /* ③ 政府组成部门正/副/常务（财政口为样例） */
    const deptShort = { town: '财政所', county: '财政局', city: '财政局', province: '财政厅', national: '财政部' }[band];
    const chiefT = { town: '所长', county: '局长', city: '局长', province: '厅长', national: '部长' }[band];
    const depT = { town: '副所长', county: '副局长', city: '副局长', province: '副厅长', national: '副部长' }[band];
    if (deptShort) {
      const dn = deptNameFor(band, self, deptShort);
      if (band !== 'national') add(band, { kind: 'chief', lv: 5, sys: 'gov', title: chiefT, display: chiefT, band: band, deptName: dn, org: { mid: '', top: dn } }, 'gov-dept-chief');
      add(band, { kind: 'deputy', lv: 4, sys: 'gov', title: depT, display: depT, band: band, deptName: dn, org: { mid: '', top: dn } }, 'gov-dept-deputy');
      if (band !== 'town' && band !== 'national') add(band, { kind: 'exec', lv: 5, sys: 'gov', title: '常务' + depT, display: '常务' + depT, band: band, deptName: dn, org: { mid: '', top: dn } }, 'gov-dept-exec');
    }
    /* ④ 政府秘书长/办公室主任（新口径合并岗） */
    const sec = P.govSecretaryOf(band);
    if (sec) {
      const secDn = band === 'province' ? '省人民政府办公厅' : band === 'city' ? '市政府办公室' : '县政府办公室';
      add(band, { kind: 'chief', lv: sec.lv, sys: 'gov', title: sec.title, display: sec.title, band: band,
        deptName: deptNameFor(band, self, secDn.replace(/^(省|市|县)/, '')), org: { mid: '', top: deptNameFor(band, self, secDn.replace(/^(省|市|县)/, '')) } }, 'gov-secretary');
    }
    /* ⑤ 省级副秘书长兼办公厅主任 */
    if (band === 'province') {
      const dsec = P.govDeputySecOf(band);
      if (dsec) add(band, { kind: 'chief', lv: dsec.lv, sys: 'gov', title: dsec.title, display: dsec.title, band: band, deptName: dsec.dept, org: { mid: '', top: dsec.dept } }, 'gov-deputy-sec');
    }
    /* ⑥ 公安正/副/内设 + 双重任命复合岗 */
    const pubOrg = P.sysOrgan('police', band);
    if (pubOrg) {
      const pd = deptNameFor(band, self, pubOrg);
      if (band !== 'national' && band !== 'town') add(band, { kind: 'chief', lv: 5, sys: 'police', title: '公安局局长', display: '公安局局长', band: band, deptName: pd, org: { mid: '', top: pd } }, 'police-chief');
      add(band, { kind: 'deputy', lv: 4, sys: 'police', title: '副局长', display: '副局长', band: band, deptName: pd, org: { mid: '', top: pd } }, 'police-deputy');
      if (band !== 'national' && band !== 'town') add(band, { kind: 'chief', lv: 3, sys: 'police', title: '支队长', display: '支队长', band: band, deptName: pd, org: { mid: '治安管理', top: pd } }, 'police-inner');
      add(band, { kind: 'deputy', lv: 2, sys: 'police', title: '副支队长', display: '副支队长', band: band, deptName: pd, org: { mid: '治安管理支队', top: pd } }, 'police-inner-deputy');
      if (band === 'county') add(band, { kind: 'chief', lv: 5, sys: 'police', title: '副县长兼公安局局长', display: '副县长兼公安局局长', band: band, deptName: pd, org: { mid: '', top: pd } }, 'police-dual');
    }
    /* ⑦ 内设/非领导职务 */
    const anyDept = deptNameFor(band, self, deptShort || '财政局');
    add(band, { kind: 'inner', lv: 3, sys: 'gov', title: '科长', display: '科长', band: band, deptName: anyDept, org: { mid: '预算', top: anyDept } }, 'inner-chief');
    add(band, { kind: 'inner', lv: 2, sys: 'gov', title: '副科长', display: '副科长', band: band, deptName: anyDept, org: { mid: '预算', top: anyDept } }, 'inner-deputy');
    add(band, { kind: 'staff', lv: 0, sys: 'gov', title: '科员', display: '科员', band: band, deptName: anyDept, org: { mid: '', top: anyDept } }, 'staff');
    add(band, { kind: 'clerk', lv: 1, sys: 'gov', title: '主任科员', display: '主任科员', band: band, deptName: anyDept, org: { mid: '', top: anyDept } }, 'clerk');
  });
  /* ⑧ 复合「兼」岗（逐顶行文重点） */
  add('city', { kind: 'deputy', lv: 5, sys: 'gov', title: '市政府副秘书长兼办公室主任', display: '市政府副秘书长兼办公室主任', band: 'city', deptName: '市政府办公室', org: { mid: '', top: '市政府办公室' } }, 'composite-sec');
  add('province', { kind: 'chief', lv: 7, sys: 'gov', title: '省政府副秘书长兼办公厅主任', display: '省政府副秘书长兼办公厅主任', band: 'province', deptName: '省人民政府办公厅', org: { mid: '', top: '省人民政府办公厅' } }, 'composite-dsec');
  /* ⑨ 县委办主任新口径（只 A₁p、无常委、无常务副主任、无 GB） */
  add('county', { kind: 'chief', lv: 4, sys: 'party', title: '主任', display: '主任', band: 'county', deptName: '县委办公室', org: { mid: '', top: '县委办公室' } }, 'county-party-office');
  add('county', { kind: 'exec', lv: 3, sys: 'party', title: '常务副主任', display: '常务副主任', band: 'county', deptName: '县委办公室', org: { mid: '', top: '县委办公室' } }, 'county-party-office-exec');
  add('town', { kind: 'chief', lv: 3, sys: 'party', title: '主任', display: '主任', band: 'town', deptName: '镇委员会办公室', org: { mid: '', top: '镇委员会办公室' } }, 'town-party-office');
  return cases;
}

/* ---- 检查器 ---- */
const ISSUES = [];
function flag(cat, sev, c, f, msg, extra) {
  ISSUES.push({ cat: cat, sev: sev, id: c && c._id, band: c && c._band, tag: c && c._tag,
    title: c && (c.title || c.display), sys: c && c.sys, kind: c && c.kind,
    type: f && f.type, org: f && f.org, docNo: f && f.docNo,
    body: f && f.body, msg: msg, extra: extra });
}
const DUP_RE = /(政府|委员会|办公厅|办公室|公安局|公安厅|派出所|检察院|法院|监察院|纪律检查委员会|组织部|宣传部|统战部|政法部|民大常委会|民众代表大会|秘书长|县长|市长|省长|镇长|局长|厅长|部长|主任|书记|检察长|院长|监察长|副县长|副市长)\1/;
const PH_RE = /\{[^{}]{1,20}\}|undefined|NaN|\bnull\b/;

function expectOrg(type, org, band, c) {
  if (!org) return '空发文机关';
  const nat = band === 'national';
  switch (type) {
    case 'A0': return /组委会$/.test(org) && !/人民政府|民大/.test(org) ? null : 'A₀ 应为【本级组委会】';
    case 'A1': return /(委$|委员会$|委员会中央$)/.test(org) && !/人民政府|民大/.test(org) ? null : 'A₁ 应为【上级委员会】';
    case 'A1p': return /(委$|委员会$|委员会中央$)/.test(org) && !/人民政府|民大/.test(org) ? null : 'A₁′ 应为【本级委员会】';
    case 'B1': return /民众代表大会$/.test(org) && !/人民政府|委$/.test(org) ? null : 'B₁ 应为【民众代表大会】';
    case 'B2': return /民大常委会$/.test(org) && !/人民政府/.test(org) ? null : 'B₂ 应为【民大常委会】';
    case 'C': return /(人民政府$|政务院$)/.test(org) && !/民大|委$/.test(org) ? null : 'C 应为【人民政府/政务院】';
    case 'D': return /民大常委会$/.test(org) && !/人民政府/.test(org) ? null : 'D 应为【上级民大常委会】';
    case 'E1': return !/人民政府$|民众代表大会$/.test(org) ? null : 'E₁ 不应为【人民政府/民代会】';
    case 'GB': return /(委$|委员会$|委员会中央$)/.test(org) && !/人民政府|民大/.test(org) ? null : 'GB 应为【批准设立它的委员会】';
    case 'JW': return /纪律检查委员会$/.test(org) ? null : 'JW 应为【纪律检查委员会】';
    case 'P1': return /(委员会中央|全国委员会)$/.test(org) ? null : 'P₁ 应为【全国委员会】';
    case 'P2': return /全国民众代表大会$/.test(org) ? null : 'P₂ 应为【全国民众代表大会】';
    case 'P2d': return /国家元首$/.test(org) ? null : 'P₂d 应为【国家元首】';
    default: return null;
  }
}

const cases = buildCases();
let generated = 0, fileCount = 0;
const seqSeen = {};
cases.forEach(function (c) {
  const band = c._band;
  const s = mkState(band, c._id);
  let pack;
  try { pack = AP.appointPack(s, c, 'promote'); }
  catch (e) { flag('EXCEPTION', 'high', c, null, '生成异常: ' + e.message); return; }
  if (!pack || !pack.files) { flag('EXCEPTION', 'high', c, null, '未生成 files'); return; }
  generated++;
  const types = pack.files.map(function (f) { return f.type; }).join(',');
  seqSeen[c._tag + '|' + band] = seqSeen[c._tag + '|' + band] || {};
  seqSeen[c._tag + '|' + band][types] = (seqSeen[c._tag + '|' + band][types] || 0) + 1;

  /* 日期一致性：pack.dateText 与每份 dateText/正文日期 */
  const pdate = pack.dateText || '';
  pack.files.forEach(function (f) {
    fileCount++;
    const all = [f.org, f.docTitle, f.docNo, f.body, f.to].filter(Boolean).join(' | ');
    /* 发文机关与程序匹配 */
    const eo = expectOrg(f.type, f.org, band, c);
    if (eo) flag('ORG', 'high', c, f, eo + '（实得 ' + f.org + '）');
    /* 红线（产品自带） */
    if (f.red) flag('REDLINE', 'high', c, f, '产品自带红线: ' + f.red);
    /* 占位符 / undefined / NaN */
    if (PH_RE.test(all)) flag('PLACEHOLDER', 'high', c, f, '残留占位符/undefined/NaN', all.match(PH_RE)[0]);
    /* 叠词病句 */
    const dup = all.match(DUP_RE);
    if (dup) flag('DUPWORD', 'high', c, f, '叠词病句：' + dup[0], all);
    /* 空机关名 / 空正文 */
    if (!f.org || !f.body) flag('EMPTY', 'high', c, f, '发文机关或正文为空');
    /* 主送机关（to）层级串味：A1p/C 的 toLine 对 city/town/province 用 county 兜底 */
    const to = f.to || '';
    if ((band === 'city' || band === 'province') && /各乡镇(委员会|人民政府)|县委各部委/.test(to))
      flag('TOLINE', 'high', c, f, '主送机关层级串味（' + band + ' 级文件写「各乡镇/县委」）：' + to);
    if (band === 'town' && /各乡镇(委员会|人民政府)/.test(to))
      flag('TOLINE', 'med', c, f, '乡镇级文件主送机关写「各乡镇」：' + to);
    if (band === 'national' && /各乡镇|县委|市委|省委/.test(to))
      flag('TOLINE', 'high', c, f, '国家级文件主送机关写地方层级：' + to);
    /* A₁ 主送党委应写简称「随云县委/潮阳市委/江南省委」，不是「随云县委员会」全称 */
    if (f.type === 'A1' && /县委员会：|市委员会：|省委员会：/.test(to))
      flag('CMTNAME', 'high', c, f, 'A₁ 主送机关党委称谓错误（应为「×委」）：' + to);
    /* A₁′ 党委正职「根据上级决定」段应写「潮阳市委/江南省委」简称 */
    if (f.type === 'A1p' && /县委员会决定|市委员会决定|省委员会决定/.test(f.body || ''))
      flag('CMTNAME', 'high', c, f, 'A₁′ 正文上级党委称谓错误（应为「×委决定」）', f.body);
    /* 文号格式 */
    if (f.docNo && /[P2d]/.test(f.type) === false && !/〔\d{4}〕\d+号/.test(f.docNo) && f.type !== 'P2') {
      flag('DOCNO', 'med', c, f, '文号格式异常：' + f.docNo);
    }
    if (f.docNo && /\{|\}|undefined|NaN/.test(f.docNo)) flag('DOCNO', 'high', c, f, '文号残留模板：' + f.docNo);
    /* 地方文件文号不应带「第」（doc.js 口径） */
    if (/第\d/.test(f.docNo || '') && /^(A|B|C|D|E|GB|JW)/.test(f.type)) flag('DOCNO', 'med', c, f, '文号带「第」：' + f.docNo);
    /* 文号年份与日期年份一致 */
    const ym = /〔(\d{4})〕/.exec(f.docNo || '');
    const dym = /(\d{4})年/.exec(f.dateText || pdate || '');
    if (ym && dym && ym[1] !== dym[1]) flag('DATE', 'med', c, f, '文号年份(' + ym[1] + ')与日期年份(' + dym[1] + ')不一致');
    /* 正文日期与文件日期一致 */
    const bd = (f.body || '').match(/\d{4}年\d{1,2}月\d{1,2}日/g);
    if (bd && f.dateText && bd[0] !== f.dateText) flag('DATE', 'low', c, f, '正文日期(' + bd[0] + ')与落款(' + f.dateText + ')不一致');

    /* ---- 层级串味 ---- */
    const sys = P.postSys(c);
    const body = f.body || '';
    if (f.type === 'A1p' && sys === 'party' && /人民政府/.test(body)) flag('CROSS', 'high', c, f, '党委 A₁′ 正文出现「人民政府」任党委职务');
    if (f.type === 'C' && /party|peoplecongress|court|procuratorate|supervisory|disc/.test(sys)) flag('CROSS', 'high', c, f, '政府 C 文件任非政府系统职务');
    /* 「常委」需排除「常委会会议」这一正常程序措辞 */
    if (f.type === 'C' && /任[^。；]{0,8}常委(?!会)/.test(body)) flag('CROSS', 'high', c, f, 'C 文件出现「任常委」');
    if ((f.type === 'B1' || f.type === 'B2') && /任[^。；]{0,8}常委(?!会)/.test(body)) flag('CROSS', 'high', c, f, 'B 类文件出现「任常委」');
    /* 法检正副职/公安正副职不得兼常委（identityRules）——排除「常委会会议」 */
    if ((f.type === 'A1' || f.type === 'A1p') && /court|procuratorate|police/.test(sys) && /任[^。；]{0,8}常委(?!会)/.test(body)) {
      flag('CROSS', 'high', c, f, '法检/公安 A 类文件出现「任常委」（违反身份规则）');
    }
  });
  /* ---- 重点：县委办主任新口径（仅 county；乡镇党委办主任按旧口径入常含 A₁，不在此判） ---- */
  if (c._tag === 'county-party-office') {
    const hasGB = pack.files.some(function (f) { return f.type === 'GB'; });
    const a1p = pack.files.filter(function (f) { return f.type === 'A1p'; })[0];
    if (hasGB) flag('FOCUS', 'high', c, pack.files.filter(function (f) { return f.type === 'GB'; })[0], '县委办主任不应发 GB 组委会文书');
    if (pack.files.some(function (f) { return f.type === 'A1'; })) flag('FOCUS', 'high', c, null, '县委办主任不应发 A₁ 上级批准文');
    if (a1p && /任[^。；]{0,8}常委(?!会)/.test(a1p.body)) flag('FOCUS', 'high', c, a1p, '县委办主任 A₁′ 不应写「任常委」');
  }
  /* ---- 重点：复合岗兼的逐顶行文 ---- */
  if (c._tag === 'composite-sec' || c._tag === 'composite-dsec' || c._tag === 'police-dual') {
    const hasJian = pack.files.some(function (f) { return /兼/.test(f.body); });
    if (hasJian && c._tag !== 'police-dual') flag('FOCUS', 'med', c, null, '复合岗正文仍出现「兼」，应逐顶单独行文');
  }
});

/* ---- 汇总输出 ---- */
const byCat = {};
ISSUES.forEach(function (i) { byCat[i.cat] = (byCat[i.cat] || 0) + 1; });
console.log('=== 覆盖：候选 ' + cases.length + ' / 成功生成 ' + generated + ' / 文书 ' + fileCount + ' ===');
console.log('=== 问题分类统计 ===');
console.log(JSON.stringify(byCat, null, 2));
console.log('\n=== 序列分布（tag|band → 序列 → 次数）===');
Object.keys(seqSeen).sort().forEach(function (k) {
  const o = seqSeen[k];
  console.log('  ' + k + ' : ' + Object.keys(o).map(function (t) { return t + '×' + o[t]; }).join(' ; '));
});
console.log('\n=== 问题明细（前 120 条）===');
ISSUES.slice(0, 120).forEach(function (i, ix) {
  console.log('\n[' + (ix + 1) + '] ' + i.cat + '/' + i.sev + ' id=' + i.id + ' ' + i.band + ' ' + i.tag + ' | ' + i.title + ' | ' + (i.sys || '') + '/' + (i.kind || '') + ' | ' + (i.type || ''));
  console.log('    ' + i.msg + (i.extra ? '  <<' + i.extra + '>>' : ''));
  if (i.org) console.log('    机关: ' + i.org + '  文号: ' + i.docNo);
  if (i.body) console.log('    正文: ' + i.body.slice(0, 260).replace(/\n/g, '⏎'));
});
const out = { summary: { cases: cases.length, generated: generated, files: fileCount, byCat: byCat }, issues: ISSUES };
fs.writeFileSync(path.join(__dirname, '_audit_tmp', 'docsaudit_result.json'), JSON.stringify(out, null, 2), 'utf8');
console.log('\n完整结果已写入 _dev/_audit_tmp/docsaudit_result.json');
