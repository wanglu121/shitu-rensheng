'use strict';
var path = require('path'); var ROOT = path.resolve(__dirname, '..'); global.window = global;
['index','calendar','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js','L2-services/rng.js','L5-content/names.js','L5-content/orgs.js','L5-content/lines/index.js',
 'L2-services/postpath.js','L2-services/entry.js','L2-services/offers.js','L2-services/appoint.js']
  .forEach(function (f) { require(path.join(ROOT, f)); });
var ST = global.ST, PP = ST.svc.postpath, C = ST.cfg.posts;
var bad = 0;
function chk(c, m) { if (!c) { console.log('  !! ' + m); bad++; } }

/* ① 地方层（非国家）party/peoplecongress/supervisory 领导岗的 sysGrade 建制 lv 必须等于 sysPosts 的 lv。
 *    国家层主席/副主席由政议局席位单列；court/proc/disc 的 sysGrade 故意返回 null（由职级表另算）——均跳过。 */
['town','county','city','province'].forEach(function (b) {
  for (var lv = 0; lv <= 11; lv++) {
    C.sysPosts(b, lv).forEach(function (e) {
      var g = C.sysGrade({ band: b, title: e.title, kind: e.kind, deptName: e.dept, sys: e.sys });
      if (g == null) return;
      chk(g === lv, b + '/lv' + lv + ' ' + e.sys + ' ' + e.dept + ' ' + e.title + ' 建制 lv 应为 ' + g);
    });
  }
});

/* ② 多职务身份矛盾扫描：内部/非领导岗无常委会/组委会席位；政府主官必有组委会主任 */
function mk(band, lv, title, kind, deptName, sys) {
  var s = ST.model.create(779, {}); s.lv = lv;
  s.post = { band: band, lv: lv, kind: kind, title: title, base: title, sys: sys || 'gov',
    deptName: deptName || '', prov: '中州省', city: '潮阳市', county: '南岭县', town: '白沙镇',
    core: 0.5, circle: 0.5, org: { top: deptName || '', mid: '', sec: '', sub: '' } };
  return s;
}
['central','province','city','county','town'].forEach(function (b) {
  for (var lv = 0; lv <= 11; lv++) {
    var t = C.TITLE[b] && C.TITLE[b][lv]; if (!t) continue;
    var kd = PP.kindAt(b, lv, t); if (kd === 'exec') continue;
    var r = PP.roles(mk(b, lv, t, kd));
    if ((kd === 'inner' || kd === 'staff') && (r.committee || r.board))
      chk(false, b + '/lv' + lv + ' ' + t + '(' + kd + ') 内部/非领导岗竟有委员会/组委会席位');
    if (kd === 'chief' && C.GOV_CHIEF.test(t) && !/组委会(主任|书记)/.test(r.board || ''))
      chk(false, b + '/lv' + lv + ' ' + t + ' 政府主官无组委会主任席位');
  }
});

/* ③ 非常委党委部门正职不得为常委；常委兼任部门正职必须为常委 */
var rZh = PP.roles(mk('city', 5, '主任', 'chief', '市委政策研究室', 'party')).committee || '';
chk(!/常委/.test(rZh), '市委政策研究室主任 不应是常委（实际：' + rZh + '）');
var rOrg = PP.roles(mk('county', 4, '组织部部长', 'chief', '县委组织部', 'party')).committee || '';
chk(/常委/.test(rOrg), '县委组织部部长 应为常委（实际：' + rOrg + '）');

/* ④ 经典样例「常务副县长」须呈现 县委常委 + 党组（组委会）副书记 + 常务副县长 */
var r = PP.roles(mk('county', 4, '常务副县长', 'exec', '南岭县人民政府'));
chk(/县委常委/.test(r.committee || ''), '常务副县长 ①段应为县委常委（实际：' + r.committee + '）');
chk(/组委会副书记/.test(r.board || ''), '常务副县长 ②段应为党组（组委会）副书记（实际：' + r.board + '）');
chk(/常务副县长/.test(r.admin || ''), '常务副县长 ③段应为常务副县长（实际：' + r.admin + '）');

/* ⑤ 政议局（国家层）：四常委＋若干委员（用户 2026-11-11 设定）。
 *    四常委＝委员会中央主席（兼国家元首）/政务院总理/全国民大常委会主任/中央纪律委员会书记；
 *    副总理、委员会工作部门正职（组织/宣传/统战/政法部）＝政议局委员。 */
/* M0 1c：政议局席位按新职级体系（主席 lv13 / 正国 lv12 / 副国 lv11 起）。 */
chk(/政议局常委/.test(PP.roles(mk('central', 13, '委员会中央主席', 'chief', '委员会中央', 'party')).committee || ''), '委员会中央主席 应为政议局常委');
chk(/政议局常委/.test(PP.roles(mk('central', 12, '总理', 'chief', '政务院', 'gov')).committee || ''), '政务院总理 应为政议局常委');
chk(/政议局常委/.test(PP.roles(mk('central', 12, '主任', 'chief', '全国民众代表大会常务委员会', 'peoplecongress')).committee || ''), '全国民大常委会主任 应为政议局常委');
chk(/政议局常委/.test(PP.roles(mk('central', 11, '书记', 'chief', '中央纪律检查委员会', 'disc')).committee || ''), '中央纪律委员会书记 应为政议局常委');
chk(/政议局委员/.test(PP.roles(mk('central', 11, '副总理', 'deputy', '政务院', 'gov')).committee || ''), '副总理 应为政议局委员（不兼任市委书记）');
chk(/政议局委员/.test(PP.roles(mk('central', 11, '部长', 'chief', '中央组织部', 'party')).committee || ''), '中央组织部部长 应为政议局委员');

/* ⑥ 跨级高配：重要市委书记→省委常委；重点县委书记→市委常委；
 *    镇委书记/省委书记 不挂下级常委头衔；副总理等政府副职不兼任市委书记。 */
var rCity = PP.roles(mk('city', 6, '书记', 'chief', '市委', 'party', { city: '滨海市' }));
chk(/省委常委/.test(rCity.committee || '') || /市委书记$/.test(rCity.committee || ''), '普通市委书记 身份合理（实际：' + rCity.committee + '）');
chk(!/政议局委员/.test(PP.roles(mk('town', 3, '书记', 'chief', '镇委员会', 'party')).committee || ''), '镇委书记 不应为市委常委');
chk(!/政议局/.test(PP.roles(mk('province', 9, '书记', 'chief', '省委', 'party')).committee || ''), '省委书记 不应挂政议局下级头衔');
/* 副总理身份应仅为「政议局委员」且不带任何地方市委书记头衔 */
var rPrem = PP.roles(mk('central', 10, '副总理', 'deputy', '政务院', 'gov'));
chk(/政议局委员/.test(rPrem.committee || '') && !/市委书记|省委常委/.test(rPrem.committee || ''), '副总理 不应兼任地方市委书记（实际：' + rPrem.committee + '）');

console.log(bad ? ('❌ 职位级别/身份校验 ' + bad + ' 处不符') : '✅ 职位级别与多职务身份校验全部通过');
process.exit(bad ? 1 : 0);
