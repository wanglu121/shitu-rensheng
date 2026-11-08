/* 用户 2026-11-09 定做「免职通知」模板回归。
 * 免职通知和任职通知是两种公文——处分类职务变化（绩效/处分降级、劝退、
 * 撤职、开除）里「免」的那一半，任职模板套不上。
 * 验证：
 *   ① 处分降级择岗：PUN.add('major') → demote 1选1 → resolvePending 落地
 *      → 旧职免职红头在前、新职任职红头在后，两套都入档
 *   ② 兜底直改降级（摘掉 offers 服务模拟无择岗环境）：免职+任职红头照发
 *   ③ 撤职 → 《关于给予××同志撤职处分的决定》单份红头 + 本局结束
 *   ④ 开除且移送司法 → 《开除处分决定》正文含移送司法机关
 *   ⑤ 劝退模板 → 《关于辞退××同志的决定》，正文含辞退与解除任用关系
 *   ⑥ 全谱扫描：promote/reuse/rotate/idle 四池真实候选逐个过 dismissPack，
 *      检查字段完整性、红线措辞、叠字与「免去」语义
 * 4.4 劝退分支在 yearEnd 深处（需要真实绩效不合格两轮），其归档挂点
 * archiveDismissDocs(s, postSnap(s), {quit:true}) 与 ⑤ 同构，模板层覆盖。 */
var ST = require('./_loadall.js')();
var ENG = ST.rt.engine;
var AP = ST.svc.appoint;
var PUN = ST.svc.punish;
var OF = ST.svc.offers;
var fails = 0;

function mkDeputy(seed) {
  var s = ENG.newRun(seed);
  s.name = '周明远';
  s.date = { y: 6, m: 3 };
  s.lv = 4;
  s.post = {
    band: 'city', kind: 'deputy', title: '副局长', sys: 'gov',
    deptName: '历云市民政局',
    prov: '汉东省', city: '历云市', county: '随云县', town: '望江镇',
    org: { top: '历云市民政局', mid: '', sec: '', sub: '' }
  };
  return s;
}
function redOf(s, kind) {
  return (s.docs || []).filter(function (d) {
    return d.kind === kind && d.org && d.no && d.body;
  });
}
function fail(msg) { console.log('!! ' + msg); fails++; }

/* ---- ① 处分降级择岗：免职（旧职）在前、任职（新职）在后 ---- */
console.log('='.repeat(72));
console.log('① 处分降级择岗（记大过 → 降级 1 选 1 → 落地归档）');
var s1 = mkDeputy(61001);
PUN.add(s1, 'major', { note: '测试' });
if (!s1.pendingOffer || s1.pendingOffer.type !== 'demote') {
  fail('处分降级未弹出择岗');
} else {
  var lvBefore = s1.lv;
  ENG.resolvePending(s1, 'best');
  var dm = redOf(s1, '免职');
  var ap1 = redOf(s1, '任免');
  console.log('   落定：lv ' + lvBefore + ' → ' + s1.lv + '（' + s1.post.title + '）  免职红头 ' + dm.length + ' 份  任职红头 ' + ap1.length + ' 份');
  if (s1.lv !== lvBefore - 1) fail('择岗落定后未降一级');
  if (!dm.length) fail('处分降级择岗没有免职红头入档');
  if (!ap1.length) fail('处分降级择岗没有任职红头入档');
  if (dm.length && ap1.length) {
    var idxDm = s1.docs.indexOf(dm[0]), idxAp = s1.docs.indexOf(ap1[ap1.length - 1]);
    if (idxDm > idxAp) fail('免职红头排在任职红头之后（顺序应免在前、任在后）');
  }
  dm.forEach(function (d) {
    console.log('   免职件：' + d.org + ' 《' + d.title + '》 ' + d.no);
    console.log('   正文：' + d.body.replace(/\n/g, ' ⏎ '));
    if (!/免去/.test(d.body)) fail('免职正文没有「免去」语义');
    if (!/历云市民政局副局长/.test(d.body)) fail('免职正文没写旧职全称（历云市民政局副局长）');
  });
}

/* ---- ② 兜底直改降级：摘掉 offers 服务，punish 直改分支照发两套红头 ---- */
console.log('='.repeat(72));
console.log('② 兜底直改降级（无择岗服务：先免职后任职，红头照发）');
var s2 = mkDeputy(61002);
ST.svc.offers = null;                        /* 模拟宿主/跑批环境无择岗服务 */
var rec2 = PUN.add(s2, 'major', { note: '测试' });
ST.svc.offers = OF;                           /* 立即恢复，别影响后续用例 */
var dm2 = redOf(s2, '免职'), ap2 = redOf(s2, '任免');
console.log('   直改：demoted=' + (rec2 && rec2.demoted) + '  lv→' + s2.lv +
  '（' + s2.post.title + '）  免职红头 ' + dm2.length + ' 份  任职红头 ' + ap2.length + ' 份');
if (!rec2 || !rec2.demoted) fail('兜底分支未直改降级');
if (!dm2.length) fail('兜底直改没有免职红头');
if (!ap2.length) fail('兜底直改没有任职红头');
if (dm2.length && ap2.length && s2.docs.indexOf(dm2[0]) > s2.docs.indexOf(ap2[ap2.length - 1]))
  fail('兜底路径免职红头排在任职红头之后');
if (dm2.length && !/历云市民政局副局长/.test(dm2[0].body)) fail('兜底免职正文没写旧职全称');

/* ---- ③ 撤职：单份《处分决定》+ 本局结束 ---- */
console.log('='.repeat(72));
console.log('③ 撤职（处分类出局 → 《撤职处分决定》红头）');
var s3 = mkDeputy(61003);
PUN.add(s3, 'dismiss', { note: '测试' });
var dm3 = redOf(s3, '处分');
if (!s3.over) fail('撤职未结束本局');
if (!dm3.length) fail('撤职没有处分决定红头');
dm3.forEach(function (d) {
  console.log('   处分件：' + d.org + ' 《' + d.title + '》 ' + d.no);
  console.log('   正文：' + d.body.replace(/\n/g, ' ⏎ '));
  if (!/撤职处分/.test(d.title + d.body)) fail('撤职红头缺「撤职处分」');
  if (!/免去/.test(d.body)) fail('撤职决定没有「免去其职务」');
});
if (dm3.length && dm3.length > 1) fail('撤职决定应是单份，实出 ' + dm3.length + ' 份');

/* ---- ④ 开除且移送司法 ---- */
console.log('='.repeat(72));
console.log('④ 开除（移送司法 → 正文含「移送司法机关」）');
var s4 = mkDeputy(61004);
PUN.add(s4, 'expel', { note: '测试', transfer: true });
var dm4 = redOf(s4, '处分');
if (!s4.over || s4.over.reason !== 'expel') fail('开除未结束本局（reason=' + (s4.over && s4.over.reason) + '）');
if (!dm4.length) fail('开除没有处分决定红头');
dm4.forEach(function (d) {
  console.log('   处分件：' + d.org + ' 《' + d.title + '》');
  console.log('   正文：' + d.body.replace(/\n/g, ' ⏎ '));
  if (!/开除处分/.test(d.title + d.body)) fail('开除红头缺「开除处分」');
  if (!/移送司法机关/.test(d.body)) fail('移送司法的开除决定缺「移送司法机关」');
});

/* ---- ⑤ 劝退模板：《辞退决定》单份 ---- */
console.log('='.repeat(72));
console.log('⑤ 劝退（两度培训不合格 → 《关于辞退××同志的决定》）');
var s5 = ENG.newRun(61005);
s5.name = '周明远';
s5.date = { y: 6, m: 3 };
s5.lv = 0;
s5.post = {
  band: 'county', kind: 'clerk', title: '科员', sys: 'gov',
  deptName: '随云县教育局',
  prov: '汉东省', city: '历云市', county: '随云县', town: '望江镇',
  org: { top: '随云县教育局', mid: '', sec: '', sub: '' }
};
var pack5 = AP.dismissPack(s5, ENG.postSnap(s5), { quit: true });
console.log('   辞退件：' + pack5.files[0].org + ' 《' + pack5.files[0].docTitle + '》 ' + pack5.files[0].docNo);
console.log('   正文：' + pack5.files[0].body.replace(/\n/g, ' ⏎ '));
if (pack5.kind !== '辞退') fail('劝退 pack.kind 应为「辞退」，实为 ' + pack5.kind);
if (pack5.files.length !== 1) fail('劝退决定应为单份，实出 ' + pack5.files.length + ' 份');
if (!/关于辞退.·同志的决定|关于辞退.+的决定/.test(pack5.files[0].docTitle)) fail('劝退题名不对：' + pack5.files[0].docTitle);
if (!/辞退/.test(pack5.files[0].body)) fail('劝退正文没有「辞退」');
if (!/解除任用关系/.test(pack5.files[0].body)) fail('劝退正文没有「解除任用关系」');
if (/免去/.test(pack5.files[0].body)) fail('辞退是解除任用关系，不该写「免去」职务');
if (!/随云县教育局/.test(pack5.files[0].body)) fail('劝退正文没有本机关全称');

/* ---- ⑥ 全谱扫描：四池真实候选逐个过 dismissPack ---- */
console.log('='.repeat(72));
console.log('⑥ 全谱扫描（promote/reuse/rotate/idle 四池真实候选 × 免职模板）');
var scanned = 0, packs = 0, files = 0;
/* 叠字校验：会议名与单位名天然带叠字（老干部局局务会议 / 组织部部务会议 /
 * 综合科科长 / 计划科科员 / 综合股科员都是现实标准写法），只抓真正的拼接
 * bug——双重后缀「计划股科科员」（股后又补科）这种形态。 */
var DOUBLES = /(委员会){2}|(人民政府){2}|(机关){2}|股科科员|科股科|科科科|股股股/;
[2026, 7742, 5501].forEach(function (seed) {
  var sB = ENG.newRun(seed);
  sB.name = '测试乙';
  ['promote', 'reuse', 'rotate', 'idle'].forEach(function (tp) {
    var list;
    try { list = OF.build(sB, tp); } catch (e) { list = []; }
    list.forEach(function (c) {
      scanned++;
      var pack;
      try { pack = AP.dismissPack(sB, c, { reason: 'demote' }); }
      catch (e) { fail('dismissPack 抛异常 [' + tp + '] ' + (c.title || '') + ': ' + e.message); return; }
      packs++;
      pack.files.forEach(function (f) {
        files++;
        if (!f.org) fail('免职件缺发文机关 [' + tp + '] ' + (c.title || ''));
        if (!f.docNo || !/〔.*〕.*号/.test(f.docNo)) fail('免职件文号不成体 [' + tp + '] ' + (c.title || '') + ' → ' + f.docNo);
        if (!f.body) fail('免职件缺正文 [' + tp + '] ' + (c.title || ''));
        if (!/免去|给予|辞退/.test(f.body)) fail('免职正文没有「免」的语义 [' + f.type + '] ' + f.body.slice(0, 50));
        if (/^A/.test(f.type) && /决定任命/.test(f.body)) fail('A 类免职出现「决定任命」：' + f.body.slice(0, 60));
        if (/^B/.test(f.type) && /常务(?!委员)/.test(f.body)) fail('B 类免职出现「常务」：' + f.body.slice(0, 60));
        if (f.red) fail('免职件红线违规 [' + f.type + ']：' + f.red + ' → ' + f.body.slice(0, 50));
        var dd = DOUBLES.exec(f.body || '');
        if (dd) fail('免职正文叠字 "' + dd[0] + '"：' + f.body.slice(0, 70));
        if (!/关于免去.+同志职务的通知/.test(f.docTitle)) fail('免职题名不对：' + f.docTitle);
      });
      /* viaB2 口径：有 B₂ 在序列里时，党委件只「提名免去」、不「决定免去」 */
      var hasB2 = pack.files.some(function (f) { return f.type === 'B2'; });
      if (hasB2) {
        pack.files.forEach(function (f) {
          if (/^A/.test(f.type) && /研究决定：免去/.test(f.body))
            fail('须经常委会决定的职务，党委件应「提名免去」而非直接「免去」：' + f.body.slice(0, 60));
        });
      }
      /* 与任职文书文号不撞（同一机关任免共用代字、序号独立） */
      var ap0 = AP.appointPack(sB, c, 'promote');
      ap0.files.forEach(function (fa) {
        pack.files.forEach(function (fd) {
          if (fa.docNo === fd.docNo && fa.type === fd.type)
            fail('免职与任职文号撞号：' + fd.docNo + ' [' + fd.type + ']');
        });
      });
    });
  });
});
console.log('   扫描候选 ' + scanned + ' 个 → 免职 pack ' + packs + ' 套、文件 ' + files + ' 份');

/* ---- 手搓三案对照：免职侧也过一遍用户手搓的三个职务形态 ---- */
console.log('='.repeat(72));
console.log('⑦ 手搓案对照（③副局长 / ②党委科长 / ①人大专门委员会主任 的免职件）');
var CASES = [
  { label: '历云市民政局副局长（city·政府组成部门副职→C）',
    place: { band: 'city', prov: '汉东省', city: '历云市' },
    c: { band: 'city', lv: 4, kind: 'deputy', title: '副局长', sys: 'gov',
      deptName: '历云市民政局', org: { top: '历云市民政局', mid: '', sec: '', sub: '' }, city: '历云市', prov: '汉东省' } },
  { label: '汉东省委员会组织部老干部局综合科科长（province·党委内设科室→E1）',
    place: { band: 'province', prov: '汉东省' },
    c: { band: 'province', lv: 3, kind: 'inner', title: '科长', sys: 'party',
      deptName: '汉东省委员会组织部老干部局', org: { top: '汉东省委员会组织部', mid: '老干部局综合', sec: '', sub: '' }, prov: '汉东省' } },
  { label: '云中市民众代表大会农业农村委员会主任（city·专门委员会正职→B2）',
    place: { band: 'city', prov: '汉东省', city: '云中市' },
    c: { band: 'city', lv: 6, kind: 'chief', title: '主任', sys: 'peoplecongress',
      deptName: '云中市民众代表大会农业农村委员会', org: { top: '云中市民众代表大会农业农村委员会', mid: '', sec: '', sub: '' }, city: '云中市', prov: '汉东省' } }
];
CASES.forEach(function (cs) {
  var s = ENG.newRun(20260101);
  s.name = '周明远';
  s.date = { y: 6, m: 3 };
  s.lv = 4;
  s.post = { band: cs.place.band, kind: 'chief', title: '调研员', deptName: '原单位',
    prov: cs.place.prov, city: cs.place.city, county: '随云县', town: '望江镇',
    org: { top: '原单位', mid: '', sec: '', sub: '' } };
  console.log('   —— ' + cs.label);
  try {
    var pk = AP.dismissPack(s, cs.c, { reason: 'demote' });
    pk.files.forEach(function (f) {
      console.log('      ' + f.label + ' ' + f.org + ' 《' + f.docTitle + '》 ' + f.docNo);
      console.log('      正文: ' + f.body.replace(/\n/g, ' ⏎ '));
      if (f.red) { fail('手搓案红线违规：' + f.red); }
      var dd = DOUBLES.exec(f.body || '');
      if (dd) fail('手搓案叠字 "' + dd[0] + '"：' + f.body.slice(0, 70));
      if (!f.org || !f.docNo || !f.body) fail('手搓案缺字段');
    });
  } catch (e) { fail('手搓案 dismissPack 抛异常：' + e.message); }
});

console.log('='.repeat(72));
console.log(fails ? ('!! 免职通知回归失败：' + fails + ' 处') : '免职通知回归：全部通过');
process.exit(fails ? 1 : 0);
