/* 用户 2026-11-14 三要求审计：
 * ① 通用性——同一事务，科员/科长/处长/厅长/部长都能做；同级不同位置（县直/市直/省厅/部委科长）都能做。
 * ② 专属性——同事务不同级别/位置/角色，方式、内容、影响不同（变体体系覆盖与真实性）。
 * ③ 填充校验——实例语料与级别/地区/角色呼应：不越级（县直接对省）、不颠倒、
 *    不同级下发、不到中央部委；金额与区域/角色匹配（科员不审批几十亿）。
 * 用法：node _dev/reqaudit.js
 */
global.window = global;
var ST = require('./_loadall.js')();
var I = ST.svc.inst, E = ST.rt.engine;

/* ---------- 画像构造 ---------- */
function mkProfile(name, band, kind, title, dept, lv, budgetYi) {
  var s = E.newRun(20261114, {});
  s.lv = lv;
  s.post = {
    band: band, kind: kind, title: title, deptName: dept,
    sys: 'gov', core: 0.7, base: title,
    org: { band: band, top: dept }
  };
  s.post.title = title;
  s.panels = s.panels || {}; s.panels.budget = budgetYi;
  s.pay = s.pay || {}; s.pay.region = 'T2';
  return s;
}
var GOV_BUDGET = { town: 1, county: 40, city: 400, province: 20000, national: 200000 };
var PROFILES = [
  ['科员@县教育局', 'county', 'staff', '科员', '县教育局', 1],
  ['股长@县教育局', 'county', 'inner', '教育股股长', '县教育局', 2],
  ['副局长@县教育局', 'county', 'deputy', '副局长', '县教育局', 3],
  ['局长@县教育局', 'county', 'chief', '局长', '县教育局', 5],
  ['副县长', 'county', 'exec', '副县长', '随云县人民政府', 6],
  ['县长', 'county', 'chief', '县长', '随云县人民政府', 7],
  ['县委书记', 'county', 'chair', '书记', '河东县委', 8],
  ['科员@市教育局', 'city', 'staff', '科员', '市教育局', 2],
  ['科长@市教育局', 'city', 'inner', '科长', '市教育局', 3],
  ['局长@市教育局', 'city', 'chief', '局长', '市教育局', 5],
  ['副市长', 'city', 'exec', '副市长', '临水市人民政府', 8],
  ['市长', 'city', 'chief', '市长', '临水市人民政府', 9],
  ['科员@省教育厅', 'province', 'staff', '科员', '省教育厅', 3],
  ['处长@省教育厅', 'province', 'inner', '处长', '省教育厅', 5],
  ['厅长@省教育厅', 'province', 'chief', '厅长', '省教育厅', 8],
  ['省长', 'province', 'chief', '省长', '岳湾省人民政府', 11],
  ['科员@财政部', 'national', 'staff', '科员', '财政部', 4],
  ['处长@财政部', 'national', 'inner', '处长', '财政部', 6],
  ['司长@财政部', 'national', 'chief', '司长', '财政部', 8],
  ['部长', 'national', 'chief', '部长', '财政部', 12]
];
var states = {};
PROFILES.forEach(function (p) {
  states[p[0]] = mkProfile(p[0], p[1], p[2], p[3], p[4], p[5], GOV_BUDGET[p[1]]);
});

/* ---------- ① 通用性 ---------- */
console.log('\n===== ① 通用性：各画像可投模板数 / 事务覆盖 / 簇覆盖 =====');
var AFFAIRS = ['clerical', 'executive', 'deliberative', 'service'];
PROFILES.forEach(function (p) {
  var s = states[p[0]];
  var pool = I.pickable(s);
  var affairs = {}, clusters = {};
  pool.forEach(function (t) {
    var vr = t.variants ? I.variantOf(t, s) : null;
    var af = I.affairOf(t, vr);
    affairs[af] = 1;
    clusters[(vr && vr.cluster) || t.cluster || ''] = 1;
  });
  var miss = AFFAIRS.filter(function (a) { return !affairs[a]; });
  console.log('  ' + p[0] + '：池 ' + pool.length +
    '，簇 ' + Object.keys(clusters).length +
    '，缺事务 ' + (miss.length ? miss.join('/') : '无'));
});

/* ---------- ② 专属性 ---------- */
console.log('\n===== ② 专属性：变体主题覆盖与真实性 =====');
var tpls = ST.content.templates || [];
var themes = tpls.filter(function (t) { return t.variants; });
var keyCount = {}, fake = 0, multi = 0;
themes.forEach(function (t) {
  var ks = Object.keys(t.variants);
  if (ks.length > 1) multi++;
  ks.forEach(function (k) { keyCount[k] = (keyCount[k] || 0) + 1; });
  /* 假专属性：不同键的 title+body 完全一样 */
  var seen = {};
  ks.forEach(function (k) {
    var v = t.variants[k];
    var sig = v.title + '|' + v.body;
    if (seen[sig]) fake++;
    seen[sig] = 1;
  });
});
console.log('  变体主题 ' + themes.length + ' / 全库 ' + tpls.length +
  '，多变体主题 ' + multi + '，假专属性（变体文本雷同）' + fake + ' 处');
var keyList = Object.keys(keyCount).sort(function (a, b) { return keyCount[b] - keyCount[a]; });
console.log('  变体键 Top12：' + keyList.slice(0, 12).map(function (k) { return k + '×' + keyCount[k]; }).join('  '));
/* 同主题跨角色文本差异抽查 */
var demo = themes.filter(function (t) { return Object.keys(t.variants).length >= 3; })[0];
if (demo) {
  console.log('  抽查主题 ' + demo.id + '：');
  Object.keys(demo.variants).slice(0, 5).forEach(function (k) {
    console.log('    [' + k + '] ' + demo.variants[k].title);
  });
}

/* ---------- ③ 填充校验：越级/颠倒/中央部委词残留 ---------- */
console.log('\n===== ③ 填充校验：越级语料扫描（实例级，全池） =====');
var MINISTRY = /(财政部|教育部|公安部|司法部|民政部|农业农村部|人力资源和社会保障部|住房和城乡建设部|交通运输部|水利部|商务部|文化和旅游部|科学技术部|工业和信息化部|国家发展和改革委员会|国家卫生健康委员会|国家市场监督管理总局|审计署|自然资源部|生态环境部|应急管理部|中国人民银行)/;
var FORBID = {
  /* 乡镇：条线上级是县直部门；出现市级对口/省市两级/中央即越级 */
  town: /省委|省厅|省政府|省里|省级|省督查|市委|市政府|市里|市级|市督查|中央|部委|国家(?!级)|财政厅|市教育局|市公安局|市农业农村局|市卫生健康委员会|市发展和改革委员会/,
  /* 县：条线上级是市局（合法）；出现省级厅局/中央部委即越级。部门名须带省前缀，避免误伤县卫健/县发改等本级部门 */
  county: /省委|省厅|省政府|省里|省级|省督查|中央|部委|国家(?!级)|财政厅|省教育厅|省公安厅|省农业农村厅|省卫生健康委员会|省发展和改革委员会|省自然资源厅|省生态环境厅|省住房和城乡建设厅/,
  /* 市：条线上级是省厅（合法）；直接出现国家部委即越级 */
  city: /中央|部委|国家(?!级)|财政部|教育部|公安部|司法部|民政部|农业农村部|住房和城乡建设部|交通运输部|水利部|商务部|科学技术部|审计署/,
  /* 部委：不应再向下指挥具体县市政府 */
  national: /县委|市委|县里|市里|县政府|市政府|县级|市级|县财政局|县教育局|县公安局|市教育局|市发展和改革委员会/
};
PROFILES.forEach(function (p) {
  var band = p[1];
  var re = FORBID[band];
  if (!re) return;
  var s = states[p[0]];
  var pool = I.pickable(s);
  var hits = [], scanned = 0;
  pool.forEach(function (t, idx) {
    if (hits.length >= 6) return;
    var ins;
    try { ins = I.build(t, s, 'audit' + idx); } catch (e) { return; }
    scanned++;
    var txt = ins.title + '｜' + ins.body + '｜' + ins.opts.map(function (o) { return o.text; }).join('｜');
    var m = txt.match(re);
    if (m) hits.push('[' + t.id + '] …' + txt.slice(Math.max(0, txt.indexOf(m[0]) - 12), txt.indexOf(m[0]) + 18).replace(/\n/g, ' ') + '…');
  });
  console.log('  ' + p[0] + '：扫 ' + pool.length + ' 张，越级残留 ' + hits.length + (hits.length ? ' 例' : ''));
  hits.forEach(function (h) { console.log('      ' + h); });
});

/* ---------- ③b 金额与角色匹配 ---------- */
console.log('\n===== ③b 金额匹配：经办层不应「审批」巨额资金 =====');
function wanOf(txt) {
  var m = txt.match(/([\d,.]+)\s*亿元/);
  if (m) return parseFloat(m[1].replace(/,/g, '')) * 10000;
  m = txt.match(/([\d,.]+)\s*万元/);
  if (m) return parseFloat(m[1].replace(/,/g, ''));
  m = txt.match(/([\d,.]+)\s*元/);
  if (m) return parseFloat(m[1].replace(/,/g, '')) / 10000;
  return null;
}
PROFILES.forEach(function (p) {
  var s = states[p[0]];
  var pool = I.pickable(s);
  var vals = [], bad = [];
  pool.forEach(function (t, idx) {
    var ins;
    try { ins = I.build(t, s, 'money' + idx); } catch (e) { return; }
    /* 只看定位文本（标题+正文）：科员不该被写成巨额资金的决策者。
     * 选项里的「报批/审批手续」是经办流程词、poor 选项是反面教材，不计入。 */
    var txt = ins.title + '｜' + ins.body;
    var w = wanOf(txt);
    if (w != null) vals.push(w);
    /* 经办层（C 格：staff/inner）正文里出现「审批/审定/拍板」且金额 ≥1 亿 → 违和 */
    if ((p[2] === 'staff' || p[2] === 'inner') && w != null && w >= 10000 &&
        /审批|审定|批准|拍板/.test(txt)) {
      bad.push('[' + t.id + '] ' + ins.title.slice(0, 30));
    }
  });
  if (!vals.length) { console.log('  ' + p[0] + '：无金额槽事件'); return; }
  vals.sort(function (a, b) { return a - b; });
  console.log('  ' + p[0] + '：金额 P5=' + vals[Math.floor(vals.length * 0.05)] +
    '万 中位=' + vals[Math.floor(vals.length / 2)] + '万 P95=' + vals[Math.floor(vals.length * 0.95)] +
    '万 最大=' + vals[vals.length - 1] + '万' +
    (bad.length ? '  ⚠ 经办层审批巨额 ' + bad.length + ' 例: ' + bad.slice(0, 2).join(' ; ') : ''));
});
console.log('\n审计完成。');

/* ---------- ④ 同级不同位：同为科室经办（inner），县/市/省/部 同模板对比 ---------- */
console.log('\n===== ④ 同级不同位：同模板在 县直/市直/省厅/部委 经办岗的实例对比 =====');
var LADDER = ['股长@县教育局', '科长@市教育局', '处长@省教育厅', '处长@财政部'];
var pools = {};
LADDER.forEach(function (n) {
  pools[n] = {};
  I.pickable(states[n]).forEach(function (t) { pools[n][t.id] = t; });
});
var common = Object.keys(pools[LADDER[0]]).filter(function (id) {
  return LADDER.every(function (n) { return pools[n][id]; });
});
console.log('  四档共同可投模板：' + common.length + ' 张');
var show = ['xsys.B3.a', 'xsys.G1.a', 'xsys.R1.a', 'xsys.M3.a', 'xsys.L3.a'].filter(function (id) { return common.indexOf(id) >= 0; });
common.forEach(function (id) { if (show.indexOf(id) < 0 && show.length < 6) show.push(id); });
show.forEach(function (id) {
  console.log('  [' + id + ']');
  LADDER.forEach(function (n) {
    var ins;
    try { ins = I.build(pools[n][id], states[n], 'ladder:' + id); } catch (e) { console.log('    ' + n + '：构建失败 ' + e.message); return; }
    var txt = ins.title + '｜' + ins.body + '｜' + ins.opts.map(function (o) { return o.text; }).join('｜');
    var w = wanOf(txt);
    console.log('    ' + n + '：' + ins.title.slice(0, 34) + (w != null ? '  ［' + w + '万］' : ''));
  });
});
console.log('（同模板文本层级词经 bandFix 收敛、金额按本级盘子分档；部门名取自本级对口池）');
