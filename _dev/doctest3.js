/* 用户 2026-11-09 任命文书测试（三个手搓用例）：
 *   ① 云中市民众代表大会农业农村委员会主任（人大专门委员会正职，city）
 *   ② 汉东省委员会组织部老干部局综合科科长（党委机关内设科室，province）
 *   ③ 历云市民政局副局长（政府组成部门副职，city）
 * 目的：这三个职务形态走一遍 appointPack，检查红头机关、文号、措辞、
 * 职级标注、红线校验有没有硬伤。地名用用户原字（云中/汉东/历云）。 */
var ST = require('./_loadall.js')();
var AP = ST.svc.appoint;

function mkState(place, lvNow) {
  var s = ST.rt.engine.newRun(20260101);
  s.name = '周明远';
  s.date = { y: 6, m: 3 };
  s.stats = s.stats || {};
  s.stats.appointSeq = 7;
  s.lv = lvNow || 4;
  s.post = {
    band: place.band, kind: 'chief', title: '调研员', deptName: '原单位',
    prov: place.prov, city: place.city, county: place.county, town: place.town,
    org: { top: '原单位', mid: '', sec: '', sub: '' }
  };
  return s;
}

var CASES = [
  {
    label: '① 云中市民众代表大会农业农村委员会主任（city·专门委员会正职）',
    place: { band: 'city', prov: '汉东省', city: '云中市', county: '随云县', town: '望江镇' },
    c: {
      band: 'city', lv: 6, kind: 'chief', title: '主任', sys: 'peoplecongress',
      deptName: '云中市民众代表大会农业农村委员会',
      org: { top: '云中市民众代表大会农业农村委员会', mid: '', sec: '', sub: '' },
      city: '云中市', prov: '汉东省'
    }
  },
  {
    label: '② 汉东省委员会组织部老干部局综合科科长（province·党委内设科室）',
    place: { band: 'province', prov: '汉东省', city: '云中市', county: '随云县', town: '望江镇' },
    c: {
      band: 'province', lv: 3, kind: 'inner', title: '科长', sys: 'party',
      deptName: '汉东省委员会组织部老干部局',
      org: { top: '汉东省委员会组织部', mid: '老干部局综合', sec: '', sub: '' },
      prov: '汉东省'
    }
  },
  {
    label: '③ 历云市民政局副局长（city·政府组成部门副职）',
    place: { band: 'city', prov: '汉东省', city: '历云市', county: '随云县', town: '望江镇' },
    c: {
      band: 'city', lv: 4, kind: 'deputy', title: '副局长', sys: 'gov',
      deptName: '历云市民政局',
      org: { top: '历云市民政局', mid: '', sec: '', sub: '' },
      city: '历云市', prov: '汉东省'
    }
  }
];

var fails = 0;
CASES.forEach(function (cs) {
  var s = mkState(cs.place);
  console.log('='.repeat(72));
  console.log(cs.label);
  console.log('='.repeat(72));
  var seq = AP.sequence(s, cs.c, 'promote');
  console.log('序列: [' + seq.seq.join(' → ') + ']  ' + (seq.note || ''));
  var pack = AP.appointPack(s, cs.c, 'promote');
  console.log('序列说明: ' + pack.note);
  pack.files.forEach(function (f) {
    console.log('-'.repeat(72));
    console.log(f.label + ' ' + f.org + '  《' + f.docTitle + '》');
    console.log('文号: ' + f.docNo + '   印章: ' + f.seal);
    if (f.to) console.log('主送: ' + f.to);
    console.log('日期: ' + f.dateText);
    console.log('正文: ' + f.body.replace(/\n/g, ' ⏎ '));
    if (f.red) { console.log('!! 红线违规: ' + f.red); fails++; }
  });
  console.log('');
});

/* ---- 补充：游戏真实数据流走一遍（闲职池 1 案 + 系统口 3 案），别只测手搓数据 ---- */
console.log('='.repeat(72));
console.log("补充：游戏真实候选（offers.build(idle) / sysCandidate）生成的文书");
console.log('='.repeat(72));
(function () {
  var PP = ST.svc.postpath;
  var OF = ST.svc.offers;
  var rng = ST.svc.rng.stream;
  function dumpReal(title, s, c) {
    console.log('-'.repeat(72));
    console.log(title + '  [kind=' + c.kind + ' title=' + c.title + ' lv=' + c.lv +
      ' dept=' + (c.deptName || '') + ' mid=' + ((c.org && c.org.mid) || '') + ']');
    var pack = AP.appointPack(s, c, 'idle');
    pack.files.forEach(function (f) {
      console.log('  ' + f.label + ' ' + f.org + ' 《' + f.docTitle + '》 ' + f.docNo);
      console.log('  正文: ' + f.body.replace(/\n/g, ' ⏎ '));
      if (f.red) { console.log('  !! 红线违规: ' + f.red); fails++; }
    });
  }
  /* 闲职池：民大机关（真实流） */
  var sIdle = mkState({ band: 'city', prov: '汉东省', city: '云中市', county: '随云县', town: '望江镇' }, 5);
  sIdle._nearRetirePlacing = 'health';
  var idleList = OF.build(sIdle, 'idle');
  idleList.slice(0, 2).forEach(function (c, i) {
    dumpReal('真实·闲职池 #' + (i + 1), sIdle, c);
  });
  /* 系统口：市委组织部部长 / 市民大常委会主任 / 市民大常委会副主任（真实流） */
  var sSys = mkState({ band: 'city', prov: '汉东省', city: '云中市', county: '随云县', town: '望江镇' }, 6);
  var r2 = rng(sSys, 'offertest');
  [
    { sys: 'party', lv: 6, dept: '市委组织部' },
    { sys: 'peoplecongress', lv: 7, dept: '民众代表大会常务委员会' },
    { sys: 'peoplecongress', lv: 6, dept: '民众代表大会常务委员会' }
  ].forEach(function (q) {
    var c = PP.sysCandidate(sSys, r2, { band: 'city', lv: q.lv, sys: q.sys, dept: q.dept });
    if (c) dumpReal('真实·系统口 ' + q.sys + ' lv' + q.lv + ' ' + q.dept, sSys, c);
    else console.log('（sysCandidate 未产出: ' + q.sys + ' lv' + q.lv + '）');
  });
})();

console.log('='.repeat(72));
console.log(fails ? ('红线违规 ' + fails + ' 处') : '红线校验：全部通过');
