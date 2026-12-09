'use strict';
/* 调动全组合审计：来源岗位 × 目标岗位 × 调动类型（promote/reuse/rotate），
 * 结合现实干部管理权限校验任命文书机制合法性：
 *  · 文件序列与 T21 决策表一致、发文机关正确（上级党委/本级党委/民大/政府）；
 *  · 党内职务不走人大/政府程序，人大职务不走政府任免，党委本级不发党组文书；
 *  · 副书记「下管一级」：调动任免只发上级一份；常委兼任部门正职只发本级一份；
 *  · 政府正职必经民代会选举（B₁），副职/部门正职必经民大常委会（B₂）；
 *  · 跨地区 reuse 由上级党委直接决定；
 *  · 全部文件过措辞红线（checkRedline）与占位符检查。
 * 只审「机制合法」，不审「仕途合理」（组合合理性由 offers 池概率控制）。 */
var path = require('path'); var ROOT = path.resolve(__dirname, '..');
global.window = global;
['index','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending']
  .forEach(function (n) { require(path.join(ROOT, 'L0-config', n + '.js')); });
['L1-model/state.js','L2-services/rng.js','L5-content/names.js','L5-content/orgs.js',
 'L2-services/entry.js','L2-services/postpath.js','L2-services/offers.js','L2-services/appoint.js']
  .forEach(function (f) { require(path.join(ROOT, f)); });

var ST = global.ST, AP = ST.svc.appoint, P = ST.cfg.posts;
var bad = [];
function chk(cond, tag, msg) { if (!cond) bad.push('[' + tag + '] ' + msg); }

/* 岗位定义（市级为主）：k=标识, deptName/title/kind/lv 决定岗位，sys 由引擎推断 */
var POSTS = [
  { k: '党委书记',       deptName: '临江市委员会', title: '书记', kind: 'chief', lv: 7 },
  { k: '党委副书记',     deptName: '临江市委员会', title: '副书记', kind: 'deputy', lv: 7 },
  { k: '组织部长',       deptName: '临江市委员会组织部', title: '部长', kind: 'chief', lv: 6 },
  { k: '政法委书记',     deptName: '临江市委员会政法委员会', title: '书记', kind: 'chief', lv: 6 },
  { k: '市委办公厅主任', deptName: '临江市委员会办公室', title: '主任', kind: 'chief', lv: 5 },
  { k: '党委部门副职',   deptName: '临江市委员会组织部', title: '副部长', kind: 'deputy', lv: 5 },
  { k: '市长',           deptName: '临江市人民政府', title: '市长', kind: 'chief', lv: 7 },
  { k: '副市长',         deptName: '临江市人民政府', title: '副市长', kind: 'deputy', lv: 6 },
  { k: '常务副市长',     deptName: '临江市人民政府', title: '常务副市长', kind: 'exec', lv: 6 },
  { k: '市政府秘书长',   deptName: '临江市人民政府办公室', title: '秘书长', kind: 'chief', lv: 6 },
  { k: '财政局长',       deptName: '临江市财政局', title: '局长', kind: 'chief', lv: 5 },
  { k: '副局长',         deptName: '临江市财政局', title: '副局长', kind: 'deputy', lv: 4 },
  { k: '发改主任',       deptName: '临江市发展和改革委员会', title: '主任', kind: 'chief', lv: 5 },
  { k: '人大主任',       deptName: '临江市民众代表大会', title: '主任', kind: 'chief', lv: 7 },
  { k: '人大副主任',     deptName: '临江市民众代表大会', title: '副主任', kind: 'deputy', lv: 6 },
  { k: '纪委书记',       deptName: '临江市纪律检查委员会', title: '书记', kind: 'chief', lv: 6 },
  { k: '法院院长',       deptName: '临江市人民法院', title: '院长', kind: 'chief', lv: 6 },
  { k: '检察长',         deptName: '临江市人民检察院', title: '检察长', kind: 'chief', lv: 6 },
  { k: '公安局长',       deptName: '临江市公安局', title: '局长', kind: 'chief', lv: 6 }
];
function fullPost(p, city) {
  return { band: 'city', prov: '江南省', city: city || '临江市', deptName: p.deptName,
    title: p.title, kind: p.kind, lv: p.lv, org: { band: 'city', top: p.deptName } };
}
function snap(p) {
  return { lv: p.lv, kind: p.kind, band: 'city', sys: P.postSys({ deptName: p.deptName, title: p.title }) || 'gov',
    title: p.title, deptName: p.deptName, org: { band: 'city', top: p.deptName }, display: p.title,
    prov: '江南省', city: '临江市' };
}
function isPartyCmt(d) { return /委员会$/.test(d) && !/政法|组织|宣传|统战|纪律/.test(d); }

var TYPES = ['promote', 'reuse', 'rotate'];
var n = 0;
POSTS.forEach(function (from) {
  POSTS.forEach(function (to) {
    TYPES.forEach(function (type) {
      if (from.k === to.k) return; /* 同岗位不构成调动，现实中不存在，跳过退化组合 */
      var tag = from.k + '→' + to.k + '(' + type + ')';
      var s = ST.model.create(2026, {}); s.name = '韦兴'; s.lv = to.lv;
      var cross = from.k === '常务副市长' && to.k === '发改主任'; /* 占位，真实跨地区见下方专项 */
      s.post = fullPost(to);
      var c = { deptName: to.deptName, title: to.title, kind: to.kind, band: 'city', lv: to.lv,
        display: to.title, type: type, org: { band: 'city', top: to.deptName } };
      c.prev = snap(from);
      var seq, pk;
      try { seq = AP.sequence(s, c, type); pk = AP.appointPack(s, c, type); }
      catch (e) { bad.push('[' + tag + '] 抛异常: ' + e.message); return; }
      n++;
      var types = pk.files.map(function (f) { return f.type; }).join('+');
      var bodies = pk.files.map(function (f) { return String(f.body || ''); }).join(' | ');
      chk(seq && seq.seq && seq.seq.length, tag, '序列为空');
      chk(pk.files.length >= 1, tag, '无文件');
      var toSys = P.postSys({ deptName: to.deptName, title: to.title });
      /* #294（2026-11-24 用户拍板）：地方委员会书记兼任本级民大常委会主任，
       * 书记走党委程序（A₁/A₁′），民大主任走本级民代会选举（B₁），两套程序、
       * 两份文书、职务分记——书记岗位的 B₁ 正文出现民大机关名属正常，豁免。 */
      var isPartyChiefTo = toSys === 'party' && to.kind === 'chief' && /^书记$/.test(String(to.title || '')) &&
        isPartyCmt(String(to.deptName || '')); /* 委员会本级书记；政法委书记等常委部门正职不算 */
      pk.files.forEach(function (f) {
        chk(f.org && f.docTitle && f.docNo && f.body, tag, '文件字段缺失: ' + f.type);
        chk(!/undefined|NaN|\{|\}|【待/.test(f.body), tag, '占位残留: ' + String(f.body).slice(0, 60));
        chk(!AP.checkRedline(f.type, f.body), tag, '红线: ' + f.type + ' ' + AP.checkRedline(f.type, f.body));
        chk(!/江南省民众代表大会|民大常委会|人民政府|人民法院|人民检察院/.test(f.body) ||
            toSys !== 'party' || (isPartyChiefTo && f.type === 'B1') ||
            /政法委员会|办公厅|组织部|宣传部|统战部/.test(to.deptName) === false && false,
          tag, 'party 岗位文书出现人大/政府机关名: ' + String(f.body).slice(0, 60));
      });
      /* 系统越界 */
      if (toSys === 'party') {
        if (isPartyChiefTo) {
          /* 书记：promote/reuse A₁（上级决定书记）+B₁（民大主任选举）；
           * rotate 再加 A₁′（本级党委全会通过书记）。副书记仍严禁 B₁。 */
          chk(types === (type === 'rotate' ? 'A1+A1p+B1' : 'A1+B1'), tag,
            '书记应 ' + (type === 'rotate' ? 'A1+A1p+B1' : 'A1+B1') + '（#294 职务分记）: ' + types);
        } else {
          chk(!/(^|\+)(B1|B2|C|P1|P2)(\+|$)/.test(types), tag, '党委职务走了人大/政府程序: ' + types);
        }
        chk(!pk.board, tag, '党委本级发了党组文书');
      }
      if (toSys === 'peoplecongress') chk(!/(^|\+)C(\+|$)/.test(types), tag, '人大职务走了政府任免: ' + types);
      if (toSys === 'disc') chk(!pk.board, tag, '纪委发了党组文书');
      /* 任命程序现实性 */
      if (to.k === '市长') chk(/\bB1\b|(^|\+)B1(\+|$)/.test(types), tag, '市长应经民代会选举(B₁): ' + types);
      if (to.k === '副市长' || to.k === '常务副市长') chk(/(^|\+)B2(\+|$)/.test(types), tag, '副市长应经民大常委会(B₂): ' + types);
      if (to.k === '财政局长' || to.k === '发改主任') chk(/(^|\+)B2(\+|$)/.test(types), tag, '部门正职应经民大常委会(B₂): ' + types);
      if (to.k === '人大主任' || to.k === '人大副主任') chk(types === 'B1' || types === 'B1+GB', tag, '人大正副职应本级民代会选举(B₁)±党组: ' + types);
      if (to.k === '纪委书记' && type !== 'rotate') chk(types === 'A1+A1p', tag, '纪委书记应 A₁+A₁p: ' + types);
      if (to.k === '党委副书记' && type !== 'rotate')
        chk(types === 'A1' && pk.files.length === 1, tag, '副书记任免按下管一级只发上级一份: ' + types);
      if ((to.k === '组织部长' || to.k === '政法委书记') && type !== 'rotate' &&
          (from.k === '党委副书记' || from.k === '党委书记' || from.k === '组织部长' || from.k === '政法委书记'))
        chk(types === 'A1p' && pk.files.length === 1, tag, '已有常委身份兼任部门正职只发本级一份: ' + types);
      /* 发文机关 */
      pk.files.forEach(function (f) {
        if (f.type === 'A1' || f.type === 'A1p') chk(/委$/.test(f.org) || /委员会中央/.test(f.org), tag, f.type + ' 发文机关应为党委: ' + f.org);
        if (f.type === 'B1' || f.type === 'B2') chk(/民大|民众代表大会/.test(f.org), tag, f.type + ' 发文机关应为民大: ' + f.org);
      });
    });
  });
});

/* 跨地区专项：A市常务副市长 → B市常务副市长（reuse） */
(function () {
  var s = ST.model.create(2026, {}); s.name = '韦兴'; s.lv = 6;
  s.post = { band: 'city', prov: '江南省', city: '临州市', deptName: '临州市人民政府', title: '常务副市长', kind: 'exec', lv: 6, org: { band: 'city', top: '临州市人民政府' } };
  var c = { deptName: '临州市人民政府', title: '常务副市长', kind: 'exec', band: 'city', lv: 6, display: '常务副市长', type: 'reuse', org: { band: 'city', top: '临州市人民政府' } };
  c.prev = { lv: 6, kind: 'exec', band: 'city', sys: 'gov', title: '常务副市长', deptName: '临江市人民政府', org: { band: 'city', top: '临江市人民政府' }, display: '常务副市长', prov: '江南省', city: '临江市' };
  var pk = AP.appointPack(s, c, 'reuse');
  var types = pk.files.map(function (f) { return f.type; }).join('+');
  chk(types === 'A1+B2+C', '跨地区·常务副市长', '应为 A1+B2+C: ' + types);
  chk(/临州市/.test(String(pk.files[0].body)) && !/临江市委/.test(String(pk.files[0].body)), '跨地区·常务副市长', '新辖区任职不应出现旧辖区党委');
})();

/* ---- 职位生成全条线 × 调动类型：deptprofiles.LINES × band × lv × promote/reuse/rotate ---- */
var BANDS = ['town', 'county', 'city', 'province', 'central'];
var LV = { town: [0, 2, 3], county: [0, 2, 3, 4, 5], city: [0, 3, 4, 5, 6], province: [0, 3, 5, 6, 7, 8], central: [0, 5, 7, 9, 10] };
var D = ST.cfg.deptprofiles;
D.LINES.forEach(function (L) {
  var deptBase = L.depts[0];
  BANDS.forEach(function (band) {
    (LV[band] || []).forEach(function (lv) {
      var title = (P.TITLE[band] || [])[lv]; if (!title) return;
      var kind = (lv <= 1) ? 'staff' : (/^副/.test(title) ? 'deputy' : 'chief');
      TYPES.forEach(function (type) {
        var tag = L.name + '|' + band + '|lv' + lv + '|' + title + '(' + type + ')';
        var s = ST.model.create(7, {}); s.name = '测试员'; s.lv = lv;
        s.post = { band: band, prov: '北原省', city: '潮阳市', county: '随云县', town: '云溪镇', title: title, kind: kind, deptName: deptBase, org: { band: band, deptName: deptBase, top: deptBase } };
        var c = { kind: kind, lv: lv, title: title, display: title, band: band, deptName: deptBase, type: type,
          prov: '北原省', city: '潮阳市', county: '随云县', town: '云溪镇', org: { top: deptBase } };
        c.prev = { lv: lv, kind: kind, band: band, sys: P.postSys(c) || 'gov', title: title, deptName: deptBase,
          org: { band: band, top: deptBase }, display: title, prov: '北原省', city: '潮阳市', county: '随云县', town: '云溪镇' };
        var pk;
        try { pk = AP.appointPack(s, c, type); }
        catch (e) { bad.push('[' + tag + '] 抛异常: ' + e.message); return; }
        var toSys = P.postSys(c);
        var types = pk.files.map(function (f) { return f.type; }).join('+');
        pk.files.forEach(function (f) {
          chk(f.org && f.docTitle && f.docNo && f.body, tag, '文件字段缺失: ' + f.type);
          chk(!/undefined|NaN|\{|\}|【待/.test(f.body), tag, '占位残留: ' + String(f.body).slice(0, 60));
          chk(!AP.checkRedline(f.type, f.body), tag, '红线: ' + f.type + ' ' + AP.checkRedline(f.type, f.body));
        });
        if (band !== 'central' && toSys === 'party' &&
            /(^|\+)(B1|B2|C|P1|P2)(\+|$)/.test(types)) {
          /* national 层的 P₁/P₂ 是既有国家级公告轨道（3.6.6），不按越界判罚 */
          bad.push('[' + tag + '] 党委职务走了人大/政府程序: ' + types);
        }
        if (toSys === 'party') chk(!pk.board, tag, '党委发了党组文书');
        if (toSys === 'disc') chk(!pk.board, tag, '纪委发了党组文书');
        if (toSys === 'peoplecongress') chk(!/(^|\+)C(\+|$)/.test(types), tag, '人大职务走了政府任免: ' + types);
      });
    });
  });
});

console.log('组合数: ' + n + '，问题数: ' + bad.length);
bad.slice(0, 40).forEach(function (b) { console.log('  ✗ ' + b); });
if (bad.length) process.exit(1);
console.log('\u2705 调动全组合审计通过');
