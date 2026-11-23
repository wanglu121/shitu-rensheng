/* ============================================================================
 * _dev/_probe_band_affair.js —— band 分档 × 事务性质准入探针（2026-11-23 用户口径）
 * 用户质疑：市长/书记/省长/省委书记不该天天办「报销单缺凭证」「低保公示写错」
 * 「系统瘫了大厅堵人」这类科级经办琐事；从乡长到中央不是一样的事，
 * 同级里乡镇科员与部委科员也不是一样的事。
 *
 * 验证：
 *  A. 标注层：全库无「强经办特征词 + 非 clerical + 非 M/P 原生」的误标
 *  B. 机制层 fitGate：省/中央 M/P 对基层经办琐事、基层现场词一律 false；
 *     乡镇/县 M 对同类事务仍 open（直面群众，不一刀切）
 *  C. 仿真：省级主官 24 个月不出经办琐事；乡镇长仍出民生现场事务
 *  D. 同级科员条线差异：乡镇科员 gov 条线、部委科员专业条线
 * 跑：node _dev/_probe_band_affair.js
 * ========================================================================== */
'use strict';
var LOADED = require('./_loadbrowser.js')();
var ST = LOADED.ST;
if (!ST || !ST.svc || !ST.svc.gen) { console.error('加载失败：', LOADED.bad); process.exit(2); }
var E = ST.rt.engine, I = ST.svc.inst;
var fails = 0;
function ok(c, m) { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) fails++; }

/* 强经办特征词（与 fitness.clericalTitleGate 同源） */
var CLER = /报销单|报销|凭证|票据|归档|盖章|装订|复印|签到表|办公用品|考勤|差旅|值班表|录入台账|摸底表|材料缺|台账入账|记录本|缺了三页|催到第三回|补开|发票|核销单|报账资料|月报和现场/;
/* 合理保留的例外（民生诉求/监督追责/主官决策/办案执行） */
var KEEP = { 'org.C1.a': 1, 'fin.C5.e': 1, 'lk.jsd2': 1, 'tax.C5.d': 1,
             'medins.M3.h': 1, 'medins.M6.i': 1, 'tax.C4.b': 1,
             'mca.C4.a': 1, 'medins.D5.j': 1, 'tax.D5.d': 1 };

function mkPost(band, title, dept, kind, lv, line) {
  return { band: band, prov: '海西省', city: '安平市', county: '河东县', town: '青坪镇',
    deptName: dept, title: title, kind: kind, lv: lv, sys: 'gov',
    org: { top: dept, mid: '', sec: '', sub: '' }, depth: 1, core: 0.7, circle: 0.5, line: line || '' };
}
function mkState(seed, band, title, dept, kind, lv) {
  var s = E.newRun(seed);
  s.lv = lv;
  s.post = mkPost(band, title, dept, kind, lv);
  return s;
}

/* ---------- A. 标注层 ---------- */
console.log('\n[A] 全库 affair 标注一致性');
var all = ST.content.all();
var mis = all.filter(function (t) {
  if (!t || !t.title || t.affair === 'clerical' || KEEP[t.id]) return false;
  if (!CLER.test(t.title)) return false;
  var roles = (t.roles || []).join('/');
  /* 含 E（执行层）的模板由 E 格原生使用，affair 保持 executive（matrix E×clerical='no'
   * 不能标 clerical）；M/P 跨级拿到时由机制层标题兜底闸 + band sceneWord 拦截。 */
  if (/E/.test(roles)) return false;
  return !/M|P/.test(roles);
});
ok(mis.length === 0, '强经办特征模板均已标 clerical 或属 E 格原生（误标 ' + mis.length + ' 张）' +
   (mis.length ? '：' + mis.slice(0, 5).map(function (t) { return t.id; }).join(', ') : ''));

/* ---------- B. 机制层 fitGate ---------- */
console.log('\n[B] fitGate band 分档');
var samples = all.filter(function (t) {
  if (!t || !CLER.test(t.title || '') || (t.roles || []).indexOf('C') < 0) return false;
  /* 监督追责类（票据丢失要登报+追责）是高层该管的，不算纯经办琐事 */
  if (t.affair === 'supervisory' || t.affair === 'deliberative') return false;
  return true;
}).slice(0, 30);
function passCount(s) { return samples.filter(function (t) { return I.fitGate(t, null, s); }).length; }
var govM   = mkState(7301, 'province', '省长', '省政府办公厅', 'chief', 8);
var natM   = mkState(7302, 'national', '部长', '国家发改委', 'chief', 9);
var townM  = mkState(7303, 'town', '镇长', '青坪镇政府', 'chief', 3);
var ctyM   = mkState(7304, 'county', '县长', '县政府办公室', 'chief', 5);
var pGov = passCount(govM), pNat = passCount(natM), pTown = passCount(townM), pCty = passCount(ctyM);
console.log('  样本 ' + samples.length + ' 张经办琐事模板：省M通过=' + pGov + ' 中央M通过=' + pNat +
            ' 乡镇M通过=' + pTown + ' 县M通过=' + pCty);
ok(pGov === 0 && pNat === 0, '省/中央主官对经办琐事全部拦截');
/* 注意：matrix 的 M×clerical='no' 是全局闸——乡镇长也不亲自填报销单（应审批而非经办）。
 * 用户说的「乡镇直面群众」是 service 民生诉求类，不是 clerical。此处验证省/中央
 * 与乡镇/县在「基层现场服务事件」上的分档差异（见下段仿真）。 */
var serviceSamples = all.filter(function (t) {
  return t && t.affair === 'service' && (t.roles || []).indexOf('C') >= 0 &&
         /大厅|窗口|村里|乡镇|群众|投诉/.test(t.title || '');
}).slice(0, 30);
function passSvcCount(s) { return serviceSamples.filter(function (t) { return I.fitGate(t, null, s); }).length; }
console.log('  基层现场服务样本 ' + serviceSamples.length + ' 张：省M通过=' + passSvcCount(govM) +
            ' 乡镇M通过=' + passSvcCount(townM));
ok(passSvcCount(townM) >= passSvcCount(govM), '乡镇主官对基层现场服务事件的准入 ≥ 省级（band 分档生效）');

/* 标题兜底闸：即便 affair 错标 executive，省 M 也拦 */
var fake = { id: 'fake.clerical', affair: 'executive', phase: 5, roles: ['C'],
             size: 1.0, title: '低保公示名单写错了两个重名的人', body: '', source: 'own', opts: [] };
ok(I.fitGate(fake, null, govM) === false, '标题兜底闸：affair 误标 executive 的经办琐事仍被省级主官拦截');
/* 反向确认：监督/议事类即使标题含经办词也不拦（「资金台账对不上，报实数还是
 * 抹平差额得你拿主意」是省级该管的监督决策，不能一刀切误伤）。 */
var fake2 = { id: 'fake.supervise', affair: 'supervisory', phase: 5, roles: ['M'],
              size: 1.5, title: '营养改善计划资金台账对不上，报实数还是抹平差额得你拿主意',
              body: '', source: 'own', opts: [] };
ok(I.fitGate(fake2, null, govM) === true, '标题兜底闸不误伤高层监督/议事类（affair=supervisory）');
ok(I.fitGate(fake, null, townM) === true || I.fitGate(fake, null, ctyM) === true,
   '标题兜底闸不误伤乡镇/县（低层保留经办）');

/* ---------- C. 仿真 ---------- */
console.log('\n[C] 24 个月仿真：高层不出经办琐事');
var SUS = /报销|凭证|票据|归档|缺了三页|记录本不见了|材料缺两样|系统瘫了|大厅堵|台账入账|摸底表|催到第三回|值班.*没人接/;
function sim(s, months) {
  var hit = [], total = 0;
  for (var i = 0; i < months; i++) {
    E.nextMonth(s);
    var list = ST.svc.gen.instances ? ST.svc.gen.instances(s) : [];
    list.forEach(function (x) {
      if (!x || !x.title) return;
      total++;
      if (SUS.test(x.title + ' ' + (x.body || ''))) hit.push(s.date.y + '-' + s.date.m + ' ' + x.title);
    });
  }
  return { total: total, hit: hit };
}
var rGov = sim(mkState(7401, 'province', '省长', '省政府办公厅', 'chief', 8), 24);
console.log('  省级主官：实例 ' + rGov.total + '，经办琐事命中 ' + rGov.hit.length);
rGov.hit.slice(0, 5).forEach(function (x) { console.log('    ' + x.slice(0, 40)); });
ok(rGov.hit.length === 0, '省级主官 24 个月无经办琐事/基层现场事件');
var rNat = sim(mkState(7402, 'national', '国家发改委主任', '国家发改委', 'chief', 9), 24);
console.log('  部委主官：实例 ' + rNat.total + '，经办琐事命中 ' + rNat.hit.length);
ok(rNat.hit.length === 0, '中央部委主官 24 个月无经办琐事/基层现场事件');

/* ---------- D. 同级科员条线差异 ---------- */
console.log('\n[D] 同级科员：乡镇 vs 部委条线差异');
var townClerk = mkState(7501, 'town', '科员', '青坪镇政府', 'staff', 2);
var natClerk  = mkState(7502, 'national', '科员', '国家发改委', 'staff', 4);
var tLine = I.lineOf(townClerk), nLine = I.lineOf(natClerk);
console.log('  乡镇科员 line=' + tLine + '，部委科员 line=' + nLine);
ok(tLine !== nLine, '乡镇科员与部委科员分属不同条线（事务池不同）');

/* ---------- E. 突发池按角色 + 条线适配 ---------- */
console.log('\n[E] 突发事件按身份适配（用户：财政厅长不去一线救灾）');
function mkInc(seed, band, title, dept, kind, lv, line) {
  var s = E.newRun(seed);
  s.lv = lv;
  s.post = mkPost(band, title, dept, kind, lv, line);
  s.post.org = { top: dept, mid: '', sec: '', sub: '' };
  return s;
}
var finExec = mkInc(7601, 'province', '财政厅厅长', '省财政厅', 'exec', 6, 'fin');
var housExec = mkInc(7602, 'province', '住建厅厅长', '省住建厅', 'exec', 6, 'housing');
var govChief = mkInc(7603, 'province', '省长', '省政府办公厅', 'chief', 8, 'gov');
function incIds(s) { return I.incidentPool(s).map(function (t) { return t.id; }); }
var finInc = incIds(finExec), housInc = incIds(housExec), govInc = incIds(govChief);
/* ① roles 过滤：突发池不含角色不匹配的模板 */
function roleMismatch(s) {
  var role = I.roleOf(s);
  return incIds(s).filter(function (id) {
    var t = all.filter(function (x) { return x.id === id; })[0];
    return t && (t.roles || []).length && (t.roles || []).indexOf(role) < 0;
  });
}
ok(roleMismatch(finExec).length === 0, '财政厅长(E)突发池无角色不匹配模板');
/* ② 条线分派：财政厅长不接塔吊/冻雨（housing/power），住建厅长不接纳税大户(fin) */
ok(finInc.indexOf('crisis.E2.a') < 0, '财政厅长突发池不含「塔吊砸工地」(housing 专属)');
ok(finInc.indexOf('crisis.E3.a') < 0, '财政厅长突发池不含「冻雨压垮线路」(power 专属)');
ok(finInc.indexOf('crisis.D5.a') >= 0, '财政厅长突发池含「纳税大户关门」(fin 适配)');
ok(housInc.indexOf('crisis.E2.a') >= 0, '住建厅长突发池含「塔吊砸工地」(housing 适配)');
console.log('  财政厅长突发池=' + finInc.length + '（crisis=' + finInc.filter(function(i){return /^crisis/.test(i);}).length +
            '），住建厅长=' + housInc.length + '，省长=' + govInc.length);

/* ---------- F. 突发处置视角按身份改写 ---------- */
console.log('\n[F] 突发处置视角改写（省长统筹 vs 科员亲办）');
var crisisTpl = all.filter(function (t) { return t.id === 'crisis.M3.a'; })[0];
function renderLead(s, tpl) {
  var ins = I.build(tpl, s, 'probe:' + s.seed);
  return (ins.opts[0] || {}).text || '';
}
var chiefTxt = renderLead(govChief, crisisTpl);
var clerkTxt = renderLead(mkInc(7604, 'county', '科员', '县政府办', 'staff', 3, 'gov'), crisisTpl);
console.log('  省长选项: ' + chiefTxt.slice(0, 30));
console.log('  科员选项: ' + clerkTxt.slice(0, 30));
ok(/你定盘子让人|你把方向让人/.test(chiefTxt), '省长突发选项为统筹视角（你定盘子让人…）');
ok(/你亲手|你亲自/.test(clerkTxt), '科员突发选项为亲办视角（你亲手/你亲自…）');
/* 下级视角选项（报请市里拍板）不对省/中央展示 */
ok(chiefTxt.indexOf('请市里') < 0, '省长突发选项已过滤「请市里拍板」下级视角');

/* ---------- G. 问责对象层级对等 ---------- */
console.log('\n[G] 问责对象层级对等（省长不问责乡镇）');
var accTpl = all.filter(function (t) { return t.id === 'mca.D2.a'; })[0];
var accTown = mkInc(7701, 'town', '镇长', '青坪镇政府', 'chief', 3, 'gov');
var accCty  = mkInc(7702, 'county', '县长', '县政府办公室', 'chief', 5, 'gov');
var accCity = mkInc(7703, 'city', '市长', '市政府办公室', 'chief', 6, 'gov');
var accProv = mkInc(7704, 'province', '省长', '省政府办公厅', 'chief', 8, 'gov');
var aTown = I.fitGate(accTpl, null, accTown), aCty = I.fitGate(accTpl, null, accCty);
var aCity = I.fitGate(accTpl, null, accCity), aProv = I.fitGate(accTpl, null, accProv);
console.log('  乡镇=' + aTown + ' 县=' + aCty + ' 市=' + aCity + ' 省=' + aProv);
ok(aTown && aCty, '乡镇/县长可接乡镇问责（本级或下一级）');
ok(!aCity && !aProv, '市长/省长不接乡镇问责（隔级）');

console.log('\n--- 汇总 ---');
console.log(fails === 0 ? '\n探针断言全过' : '\n断言失败：' + fails + ' 项');
process.exit(fails ? 1 : 0);
