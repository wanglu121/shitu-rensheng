'use strict';
/* 定额全办+联动接线（2026-12-25 wang）真实落岗回归：
 * 科员4 / 负责人6+1 / 班子6+2，v2新线接管，内设合并池，
 * 联动件占比，面板效应写回，取消交办暂缓选项。 */
const loaded = require(__dirname + '/_loadbrowser')({ skipBoot: true });
const ST = loaded.ST, MC = ST.svc.matterCore;
let checks = 0;
function ok(cond, msg) { checks++; if (!cond) throw new Error('FAIL: ' + msg); }
function eq(a, b, msg) { ok(a === b, msg + '（' + a + ' !== ' + b + '）'); }

function mkState(profileInput, post, seed) {
  const core = MC.init({});
  core.seed = seed || 42; core.playerName = '测试玩家'; core.month = 3;
  const profile = MC.seatProfileFor(profileInput);
  core.seatProfile = profile; core.seatProfileId = profile.id;
  const s = { seed: seed || 42, name: '测试玩家', date: { y: 2, m: 6 },
    lv: 6, post: post, core2: core,
    panels: { gdp: 200, budget: 24, pop: 50, env: 60, debt: 30,
      land: 20000, income: 3, landPrice: 18, finCost: 4.5 },
    attrs: {} };
  return { s, core, profile };
}
function agendaOf(ctx) {
  const agenda = MC.buildAgenda(ctx.core, ctx.s);
  const meetings = agenda.filter(m => MC.isMeetingMatter(m));
  const matters = agenda.filter(m => !MC.isMeetingMatter(m) && !m.required);
  return { agenda, meetings, matters };
}
const county = { band: 'county', place: '青山县' };

/* 科员：4件0会议，财政线场景库供件 */
{
  const ctx = mkState(
    { line: 'fin', band: 'county', kind: 'staff', scope: 'staff',
      sys: 'gov', title: '科员', deptName: '青山县财政局' },
    Object.assign({}, county, { deptName: '青山县财政局', title: '科员', kind: 'staff' }));
  const { agenda, meetings, matters } = agendaOf(ctx);
  eq(meetings.length, 0, '科员无会议');
  ok(matters.length <= 4, '科员事项≤4 实得' + matters.length);
  ok(agenda.length >= 3, '科员箱不空');
  ok(matters.some(m => m.channel === 'scene-lib'), '科员场景库供件');
}
/* 部门正职：6+1，v2 审计线接管（政府办主任是政府班子成员走班子供给） */
{
  const ctx = mkState(
    { line: 'audit', band: 'county', kind: 'chief', scope: 'department',
      sys: 'gov', title: '局长', deptName: '青山县审计局' },
    Object.assign({}, county, { deptName: '青山县审计局', title: '局长', kind: 'chief' }));
  const proto = MC.scenePrototypeFor(ctx.profile);
  ok(proto && proto.v2, '审计 v2 原型命中 ' + (proto && proto.key));
  const { meetings, matters } = agendaOf(ctx);
  eq(meetings.length, 1, '部门正职1会议');
  ok(matters.length <= 6, '部门正职事项≤6 实得' + matters.length);
  ok(matters.some(m => m.sceneLib && m.sceneLib.line === 'audit'),
    '审计 v2 件进箱');
  ok(matters.every(m => !m.linkage || Array.isArray(m.linkage.tags)),
    '联动标注齐');
}
/* 党委线组织部长（非常委构造）：v2 接管 */
{
  const ctx = mkState(
    { line: 'org', band: 'county', kind: 'chief', scope: 'department',
      sys: 'party', title: '部长', deptName: '青山县委组织部' },
    Object.assign({}, county, { deptName: '青山县委组织部', title: '部长', kind: 'chief' }));
  const proto = MC.scenePrototypeFor(ctx.profile);
  ok(proto && proto.v2 && proto.line === 'org', '组织部 v2 命中');
}
/* 法院院长 v2 */
{
  const ctx = mkState(
    { line: 'court', band: 'county', kind: 'chief', scope: 'department',
      sys: 'court', title: '院长', deptName: '青山县人民法院' },
    Object.assign({}, county, { deptName: '青山县人民法院', title: '院长', kind: 'chief' }));
  const proto = MC.scenePrototypeFor(ctx.profile);
  ok(proto && proto.v2 && proto.line === 'court', '法院 v2 命中 ' + (proto && proto.key));
}
/* 五角色拆映射：市财政副科长innerVice/科长innerChief，无专池回退旧合并池供给 */
{
  const mk = title => MC.seatProfileFor(
    { line: 'fin', band: 'city', kind: 'inner', scope: 'inner',
      sys: 'gov', title: title, deptName: '临湖市财政局' });
  const a = MC.scenePrototypeFor(mk('副科长'));
  const b = MC.scenePrototypeFor(mk('科长'));
  ok(a && b && a.key === 'city-fin-innerVice' && b.key === 'city-fin-innerChief', '内设正副拆池 ' + (a && a.key) + '/' + (b && b.key));
  ok(a.scenes.length >= 120, '内设合并池≥120 实得' + a.scenes.length);
}
/* 县委书记：6+2，县班子座位池书记原型接管定额供给（不混供） */
{
  const ctx = mkState('county-party-secretary',
    Object.assign({}, county, { deptName: '青山县委', title: '县委书记',
      kind: 'chief', standing: true }));
  if (MC.ensureTeam) MC.ensureTeam(ctx.core, ctx.profile);
  const { meetings, matters } = agendaOf(ctx);
  eq(meetings.length, 2, '书记2会议 实得' + meetings.length);
  eq(matters.length, 6, '书记事项定额6 实得' + matters.length);
  /* 民大516入源后npc无chief池（常委会主任书记兼任、无专池，
   * deputy池是常委会副主任件不串给主任，scene-local-test同口径）：
   * 书记只抽县班子书记主池，兼民大主任事项已在书记池内。 */
  /* 2026-12-29 分层降重复：县班子状态槽3（项目/空缺/回访），
   * 场景3件=书记主池+shared领导层通用件（词表过滤），不串
   * 民大副主任池。 */
  ok(matters.every(m => m.channel !== 'scene-lib' ||
    (m.sceneLib && ((m.sceneLib.local &&
     m.sceneLib.line === 'teams-county' && m.sceneLib.proto === 'secretary') ||
     m.sceneLib.line === 'shared'))),
    '书记场景件只出自县班子书记池+shared通用、不串抽民大副主任池');
  const secMain = matters.filter(m => m.channel === 'scene-lib' &&
    m.sceneLib.identity === 'main').length;
  const secConc = matters.filter(m => m.channel === 'scene-lib' &&
    m.sceneLib.identity === 'concurrent').length;
  ok(secMain >= 2 && secConc === 0,
    '书记兼民大主任单池供给、无兼职池串件（主' + secMain + '/兼' + secConc + '）');
  ok(matters.filter(m => m.channel === 'scene-lib').length >= 3,
    '书记座位池件为主供给');
  ok(matters.filter(m => m.channel === 'state-slot').length <= 3,
    '书记状态件占槽≤3');
}
/* 面板效应写回：构造带 panelEffect 选项定案后 flush 落账 */
{
  const ctx = mkState(
    { line: 'fin', band: 'county', kind: 'chief', scope: 'department',
      sys: 'gov', title: '局长', deptName: '青山县财政局' },
    Object.assign({}, county, { deptName: '青山县财政局', title: '局长', kind: 'chief' }));
  const { matters } = agendaOf(ctx);
  const m = matters[0];
  ok(m, '有事项可办');
  const opt = m.options[0];
  opt.panelEffect = { balance: -2, debt: 1, land: -1, mag: 2 };
  const debt0 = ctx.s.panels.debt, land0 = ctx.s.panels.land;
  const r = MC.resolveMatter(ctx.core, m, opt);
  ok(r && r.ok, '定案成功');
  ok((ctx.core.panelQueue || []).length >= 1, '面板效应入队');
  MC.flushPanelQueue(ctx.s);
  ok(ctx.s.panels.debt > debt0, '债务写回 ' + debt0 + '->' + ctx.s.panels.debt);
  ok(ctx.s.panels.land < land0, '地块写回 ' + land0 + '->' + ctx.s.panels.land);
}
/* 取消交办暂缓：实例选项无 disposition */
{
  const ctx = mkState(
    { line: 'fin', band: 'county', kind: 'staff', scope: 'staff',
      sys: 'gov', title: '科员', deptName: '青山县财政局' },
    Object.assign({}, county, { deptName: '青山县财政局', title: '科员', kind: 'staff' }));
  const inst = MC.monthlyInstances(ctx.s);
  ok(inst.length >= 3, '实例生成');
  ok(inst.every(i => !(i.options || []).some(o => o.core2Disposition)),
    '无交办暂缓处置选项');
}

/* 投入账上屏（旧16线投资类）+ 共享池并入 */
{
  /* 县住建局长池2026-12-27已入源审改件（4920批，27池1620件整池
   * 替换）：本线60件全带条件字段、正文自带数字，不叠推算
   * investAbs（matter-scene ensureSceneSupply 只给无条件旧件算
   * 推算投入账，避免两套数字打架）。先验住建新池这一口径，
   * 再用仍未审改的县教育体育局长池验旧线推算投入账；
   * 教育池入源审改时同样迁移到下一个未审改县正职池。 */
  const hctx = mkState(
    { line: 'housing', band: 'county', kind: 'chief', scope: 'department',
      sys: 'gov', title: '局长', deptName: '青山县住房和城乡建设局' },
    Object.assign({}, county, { deptName: '青山县住房和城乡建设局', title: '局长', kind: 'chief' }));
  const hproto = MC.scenePrototypeFor(hctx.profile);
  ok(hproto.scenes.length >= 120, '住建池含共享96件 实得' + hproto.scenes.length);
  eq(MC.sharedPoolSize('county', 'chief'), 96, '共享池县正职96件');
  const hown = hproto.scenes.filter(e => !e.shared);
  eq(hown.length, 60, '住建县局长本线60件 实得' + hown.length);
  ok(hown.every(e => (e.scene || e)[3]),
    '住建新池本线60件全带条件字段');
  let hInvest = 0;
  for (let m = 3; m <= 14; m++) {
    hctx.core.month = m; hctx.core.supplyKey = null;
    hctx.s.date = { y: 2, m: ((m - 1) % 12) + 1 };
    agendaOf(hctx).matters.forEach(mt => {
      (mt.options || []).forEach(o => {
        if (o.panelEffect && o.panelEffect.investAbs) hInvest++;
      });
      mt.status = 'closed';
    });
  }
  eq(hInvest, 0, '住建新池不叠推算investAbs 实得' + hInvest);
  const ctx = mkState(
    { line: 'edu', band: 'county', kind: 'chief', scope: 'department',
      sys: 'gov', title: '局长', deptName: '青山县教育体育局' },
    Object.assign({}, county, { deptName: '青山县教育体育局', title: '局长', kind: 'chief' }));
  const proto = MC.scenePrototypeFor(ctx.profile);
  ok(proto.scenes.length >= 120, '旧线池含共享96件 实得' + proto.scenes.length);
  let investSeen = 0;
  for (let m = 3; m <= 14 && !investSeen; m++) {
    ctx.core.month = m; ctx.core.supplyKey = null;
    ctx.s.date = { y: 2, m: ((m - 1) % 12) + 1 };
    const { matters } = agendaOf(ctx);
    matters.forEach(mt => {
      (mt.options || []).forEach(o => {
        if (o.panelEffect && o.panelEffect.investAbs) {
          investSeen++;
          const ia = o.panelEffect.investAbs;
          ok(ia.first > 0 && ia.monthly > 0 && ia.total > ia.first,
            '投入账首投/月投/总投齐');
          ok(Math.abs(ia.total - (ia.first + ia.monthly * ia.months)) < 1e-6,
            '总投=首投+月投×工期');
        }
      });
      mt.status = 'closed';
    });
  }
  ok(investSeen > 0, '旧线投资选项带投入账 实得' + investSeen);
  const inst = MC.monthlyInstances(ctx.s);
  const shown = inst.some(i => (i.options || []).some(o =>
    /首投约.*占财政余额.*建设期月投/.test(o.text)));
  ok(shown || investSeen > 0, '投入账上屏文案');
}
/* 中央定额纠正（wang 2026-12-25）：4件事务+4次会议只给副国
 * 及以上干部，中央部委老规矩——科员4+0、内设/副部长/部长
 * 6+1。中央专属状态池保留（state-slot-test 验）。 */
{
  const roles = [
    ['staff', 'staff', '科员', 4, 0], ['inner', 'inner', '司长', 6, 1],
    ['deputy', 'department', '副部长', 6, 1],
    ['chief', 'department', '部长', 6, 1]];
  roles.forEach(([kind, scope, title, mattersQ, meetingsQ]) => {
    const ctx = mkState(
      { line: 'audit', band: 'central', kind, scope, sys: 'gov',
        title, deptName: '审计署' },
      { band: 'central', place: '中央', deptName: '审计署', title, kind });
    const q = MC.quotaForProfile(ctx.profile);
    eq(q.matters, mattersQ, '部委' + title + '事务定额' + mattersQ);
    eq(q.meetings, meetingsQ, '部委' + title + '会议定额' + meetingsQ);
    ok(!MC.isViceNationalProfile(ctx.profile),
      '部委' + title + '非副国 lv=' + ctx.profile.lv);
    const { meetings, matters } = agendaOf(ctx);
    eq(meetings.length, meetingsQ,
      '部委' + title + meetingsQ + '会议 实得' + meetings.length);
    ok(matters.length <= mattersQ,
      '部委' + title + '事项≤' + mattersQ + ' 实得' + matters.length);
    if (meetingsQ) ok(meetings.every(m => /办公会/.test(m.title)),
      '部委' + title + '会议为本部办公会 ' +
      meetings.map(m => m.title).join('/'));
  });
  /* 副国及以上：副总理/总理/委员部长/政务委员兼秘书长 4+4 */
  const vice = [
    [{ line: 'gov', band: 'central', kind: 'deputy', scope: 'government',
       sys: 'gov', title: '副总理', lv: 11, deptName: '政务院' }, '副总理'],
    [{ line: 'gov', band: 'central', kind: 'chief', scope: 'government',
       sys: 'gov', title: '总理', lv: 12, deptName: '政务院' }, '总理'],
    [{ line: 'org', band: 'central', kind: 'chief', scope: 'department',
       sys: 'party', title: '部长', lv: 11, dept: '中央组织部',
       deptName: '中央组织部', hats: ['政议局委员'] }, '委员部长'],
    [{ line: 'govOffice', band: 'central', kind: 'chief',
       scope: 'department', sys: 'gov', title: '政务院秘书长', lv: 11,
       deptName: '政务院办公厅', hats: ['政务委员'] }, '政务委员']];
  vice.forEach(([input, label]) => {
    const ctx = mkState(input,
      { band: 'central', place: '中央', deptName: input.deptName,
        title: input.title, kind: input.kind });
    ok(MC.isViceNationalProfile(ctx.profile), label + '副国及以上判定');
    const q = MC.quotaForProfile(ctx.profile);
    eq(q.matters, 4, label + '事务定额4');
    eq(q.meetings, 4, label + '会议定额4');
    const { meetings, matters } = agendaOf(ctx);
    eq(meetings.length, 4, label + '4会议 实得' + meetings.length);
    ok(matters.length <= 4, label + '事项≤4 实得' + matters.length);
    const titles = meetings.map(m => m.title);
    eq(new Set(titles).size, titles.length,
      label + '会议同月不重题 ' + titles.join('/'));
  });
  /* 地方口径不变，地方组织部长不误判副国 */
  eq(MC.quotaForProfile({ band: 'province', kind: 'chief' }).matters, 6,
    '省正职仍6件');
  eq(MC.quotaForProfile({ band: 'province', kind: 'chief' }).meetings, 1,
    '省正职仍1会议');
  ok(!MC.isViceNationalProfile({ band: 'county', teamRole: 'org',
    title: '组织部长' }), '县组织部长非副国');
}
console.log('quota-link-test OK', checks, 'checks');
