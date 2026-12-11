'use strict';
/* 任命文书四类确凿问题的回归断言（team-lead 派单 / 审计 82 例清零）：
 *   P1 叠词「秘书长秘书长」
 *   P2 主送机关层级串味（city/province/town/national 套 county 抬头）
 *   P3 党委称谓错（「×委员会」应为规范简称「×委」）
 *   P4 国家级 GB「经委员会中央批准」被红线误报缺「研究决定」
 * 用法：node _dev/docheadtest.js
 */
var path = require('path');
var ST = require(path.join(__dirname, '_loadbrowser.js'))().ST;
var AP = ST.svc.appoint, P = ST.cfg.posts;
var OK = 0, BAD = 0;
function chk(n, c, x) { if (c) OK++; else { BAD++; console.log('FAIL ' + n + (x ? ('  : ' + x) : '')); } }

var PLACES = {
  town:     { prov: '江南省', city: '潮阳市', county: '随云县', town: '柳塘镇' },
  county:   { prov: '江南省', city: '潮阳市', county: '随云县', town: '柳塘镇' },
  city:     { prov: '江南省', city: '潮阳市', county: '随云县', town: '柳塘镇' },
  province: { prov: '江南省', city: '潮阳市', county: '随云县', town: '柳塘镇' },
  central: { prov: '', city: '', county: '', town: '' }
};
function mkState(band) {
  var s = ST.model.create(2026, {});
  s.name = '张启明'; s.seed = 20261116; s.date = { y: 1, m: 3, d: 15 };
  s.stats = s.stats || {}; s.stats.appointSeq = 1;
  s.post = Object.assign({ band: band, title: '科员', kind: 'staff', deptName: '', sys: 'gov' }, PLACES[band]);
  return s;
}
function bodiesOf(pack) {
  return pack.files.map(function (f) { return f.body; }).join(' | ');
}
function gbOf(pack) {
  var all = pack.files.concat(pack.board ? [pack.board] : []);
  return all.filter(function (f) { return f.type === 'GB'; })[0] || null;
}

/* ---------- P1 秘书长不叠词 ---------- */
function secCand(band) {
  for (var lv = 0; lv <= 13; lv++) {
    var e = P.sysPosts(band, lv).filter(function (p) { return p.title === '秘书长'; })[0];
    if (e) return { kind: e.kind, lv: e.lv, sys: e.sys, title: e.title, display: e.title,
      band: band, deptName: e.dept, org: { mid: '', top: e.dept } };
  }
  return null;
}
['city', 'province'].forEach(function (band) {
  var c = secCand(band);
  chk('P1 ' + band + '  sysPosts 有党委秘书长候选', !!c);
  if (!c) return;
  var all = bodiesOf(AP.appointPack(mkState(band), c, 'promote'));
  chk('P1 ' + band + '  任职文书无「秘书长秘书长」叠词', !/秘书长秘书长/.test(all), all);
});
chk('P1 central  F11 不另设党委秘书长', !secCand('central'));
/* 正反例：去重不能误伤正常拼接（书记仍写「潮阳市委书记」） */
var shCand = { kind: 'chief', lv: 6, sys: 'party', title: '书记', display: '书记',
  band: 'city', deptName: '市委', org: { mid: '', top: '市委' } };
var shAll = bodiesOf(AP.appointPack(mkState('city'), shCand, 'promote'));
chk('P1 反例  书记正常拼成「潮阳市委书记」', /潮阳市委书记/.test(shAll), shAll);
chk('P1 反例  书记文书不出现叠字', !/书记书记/.test(shAll), shAll);

/* ---------- P2 主送机关按层级映射 ---------- */
function to(type, band, c) { return AP.toLine(mkState(band), type, c || { band: band }); }
var a1pCity = to('A1p', 'city');
chk('P2 city A1p  各县（市、区）委员会 + 市委各部委', /各县（市、区）委员会/.test(a1pCity) && /市委各部委/.test(a1pCity), a1pCity);
chk('P2 city A1p  不串味「各乡镇/县委」', !/各乡镇|县委/.test(a1pCity), a1pCity);
var a1pProv = to('A1p', 'province');
chk('P2 province A1p  各市（州）委员会 + 省委各部委', /各市（州）委员会/.test(a1pProv) && /省委各部委/.test(a1pProv), a1pProv);
chk('P2 province A1p  不串味「各乡镇/县委」', !/各乡镇|县委/.test(a1pProv), a1pProv);
var a1pTown = to('A1p', 'town');
chk('P2 town A1p  各村（居）委员会 + 镇委员会各室（v0.73 去「党」化口径）', /各村（居）委员会/.test(a1pTown) && /镇委员会各室/.test(a1pTown), a1pTown);
chk('P2 town A1p  不写「各乡镇」', !/各乡镇/.test(a1pTown), a1pTown);
var a1pNat = to('A1p', 'central');
chk('P2 central A1p  全国委员会各组成部门', /全国委员会各组成部门/.test(a1pNat), a1pNat);
chk('P2 central A1p  不写地方层级', !/各乡镇|县委|市委|省委/.test(a1pNat), a1pNat);
var a1pCty = to('A1p', 'county');
chk('P2 county A1p  保持原口径「各乡镇委员会，县委各部委」', /各乡镇委员会，县委各部委/.test(a1pCty), a1pCty);
var cCity = to('C', 'city');
chk('P2 city C  各县（市、区）人民政府 + 市政府各部门', /各县（市、区）人民政府/.test(cCity) && /市政府各部门/.test(cCity), cCity);
chk('P2 city C  不串味「各乡镇人民政府」', !/各乡镇人民政府/.test(cCity), cCity);
var cProv = to('C', 'province');
chk('P2 province C  各市（州）人民政府 + 省政府各部门', /各市（州）人民政府/.test(cProv) && /省政府各部门/.test(cProv), cProv);
chk('P2 province C  不串味「各乡镇人民政府」', !/各乡镇人民政府/.test(cProv), cProv);
var cTown = to('C', 'town');
chk('P2 town C  各村（居）民委员会 + 镇属各站所', /各村（居）民委员会/.test(cTown) && /镇属各站所/.test(cTown), cTown);
var cNat = to('C', 'central');
chk('P2 central C  政务院各部门', /政务院各部门/.test(cNat), cNat);
var cCty = to('C', 'county');
chk('P2 county C  保持原口径「各乡镇人民政府」', /各乡镇人民政府/.test(cCty), cCty);

/* ---------- P3 党委称谓规范简称 ---------- */
chk('P3 A1 主送  随云县委（非「随云县委员会：」）',
  to('A1', 'county', { band: 'county', sys: 'party' }) === '随云县委：',
  to('A1', 'county', { band: 'county', sys: 'party' }));
var townSec = { kind: 'chief', lv: 3, sys: 'party', title: '书记', display: '书记',
  band: 'town', deptName: '镇委员会', org: { mid: '', top: '镇委员会' } };
var tPack = AP.appointPack(mkState('town'), townSec, 'promote');
var tA1p = tPack.files.filter(function (f) { return f.type === 'A1p'; })[0];
chk('P3 任职 A1p 正文  根据随云县委决定（非「随云县委员会决定」）',
  !!tA1p && /根据随云县委决定/.test(tA1p.body) && !/随云县委员会决定/.test(tA1p.body),
  tA1p && tA1p.body);
var tDis = AP.dismissPack(mkState('town'), townSec, {});
var tDisA1p = tDis.files.filter(function (f) { return f.type === 'A1p'; })[0];
chk('P3 免职 A1p 正文  根据随云县委决定（非「随云县委员会决定」）',
  !!tDisA1p && /根据随云县委决定/.test(tDisA1p.body) && !/随云县委员会决定/.test(tDisA1p.body),
  tDisA1p && tDisA1p.body);

/* ---------- P4 国家级 GB 红线不误报 ---------- */
var natCourt = { kind: 'deputy', lv: 6, sys: 'court', title: '副院长', display: '副院长',
  band: 'central', deptName: '最高人民法院', org: { mid: '', top: '最高人民法院' } };
var natGB = gbOf(AP.appointPack(mkState('central'), natCourt, 'promote'));
chk('P4 central  生成了 GB 组委会文书', !!natGB);
chk('P4 central GB  按设计写「经委员会中央批准」', !!natGB && /经委员会中央批准/.test(natGB.body), natGB && natGB.body);
chk('P4 central GB  无红线误报', !!natGB && !natGB.red, natGB && natGB.red);
var ctyCourt = { kind: 'deputy', lv: 4, sys: 'court', title: '副院长', display: '副院长',
  band: 'county', deptName: '人民法院', org: { mid: '', top: '人民法院' } };
var ctyGB = gbOf(AP.appointPack(mkState('county'), ctyCourt, 'promote'));
chk('P4 county GB  仍要求「研究决定」', !!ctyGB && /研究决定/.test(ctyGB.body), ctyGB && ctyGB.body);
chk('P4 county GB  无红线', !!ctyGB && !ctyGB.red, ctyGB && ctyGB.red);
/* 直接反例：非中央发文机关缺「研究决定」必须报错；中央「批准」必须放行 */
chk('P4 反例  非中央发文机关缺「研究决定」→报错',
  !!AP.checkBoardRedline('经某县委批准：任某同志某组委会委员。', '某组委会', '某县委'));
chk('P4 反例  中央发文机关「批准」→放行',
  !AP.checkBoardRedline('经委员会中央批准：任某同志某组委会委员。', '某组委会', '委员会中央'));

console.log('\n' + (BAD === 0 ? '✅ 全通过' : '❌ 失败') + '（' + (OK + BAD) + ' 项，失败 ' + BAD + '）');
process.exit(BAD === 0 ? 0 : 1);
