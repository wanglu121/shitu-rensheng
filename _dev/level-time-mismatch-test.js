'use strict';
/* 级别/时间错配回归（2026-12-30 wang 截图）：
 * 1. 中央池县级处置口径件（沿线县/逐县汇总）被地方词过滤拦截，
 *    中央件正当提及下级执行层不误伤；
 * 2. 人名槽机构名（县人力资源和社会保障局等）被拦截，真人名放行；
 * 3. 写死「本年已过8个月」的场景件五月不抽、九月可抽，
 *    无时间断言/未来指涉词模板不受影响，无日历信息放行。 */
const loaded = require(__dirname + '/_loadbrowser')({ skipBoot: true });
const ST = loaded.ST, MC = ST.svc.matterCore;
let checks = 0;
function ok(cond, msg) { checks++; if (!cond) throw new Error('FAIL: ' + msg); }
function eq(a, b, msg) { ok(a === b, msg + '（' + a + ' !== ' + b + '）'); }

eq(typeof MC.centralLocalScene, 'function', 'centralLocalScene 已导出');
eq(typeof MC.isInstitutionName, 'function', 'isInstitutionName 已导出');
eq(typeof MC.sceneTimeAssertionPasses, 'function',
  'sceneTimeAssertionPasses 已导出');

/* ---- Bug1：中央池县级处置口径 ---- */
const centralProject = ST.content.sceneState.project.central;
const countyScene = centralProject.staff.filter(
  sc => sc[0] === '沿线县地块申报加总超出总量')[0];
ok(countyScene, '中央科员池存在沿线县模板（截图原作）');
eq(MC.centralLocalScene(countyScene), true,
  '沿线县/逐县汇总模板被中央池过滤拦截');
/* 同类县级处置件一并拦截，剩池供给不塌。 */
['staff', 'leader', 'team'].forEach(t => {
  const remain = centralProject[t].filter(
    sc => !MC.centralLocalScene(sc));
  ok(remain.length >= 9,
    '中央 project/' + t + ' 过滤后剩池≥9 实得' + remain.length);
});
/* 正当提及下级执行层的中央件不误伤（裸县/市不在词表）。 */
eq(MC.centralLocalScene([
  '下达各省年度目标',
  '{项目}年度目标下达各省，县市执行情况由省里汇总报部，' +
    '市县两级进度逐月对照。',
  [['按省汇总进度通报', '通报发出'], ['逐省核对', '核对完成'],
   ['约谈滞后省份', '约谈完成'], ['暂缓通报', '下月再报']],
  '年度目标下达时触发', '进度写回项目账']), false,
  '中央件正当提及县市执行层不误伤');

/* ---- Bug1：人名槽机构名拦截 ---- */
['县人力资源和社会保障局', '县民政局', '县委组织部',
 '部委相关司局与各省', '县人民政府办公室', '项目承办单位',
 '街道办事处与各社区', '最高人民法院审判管理部门'].forEach(name =>
  eq(MC.isInstitutionName(name), true, '机构名被拦截：' + name));
['王秀英', '李建国', '张敏'].forEach(name =>
  eq(MC.isInstitutionName(name), false, '真人名放行：' + name));
eq(MC.isInstitutionName(''), true, '空名按机构名处理（退回生成人名）');
eq(MC.isInstitutionName(null), true, 'null 按机构名处理');

/* ---- Bug2：绝对时间断言 ---- */
const hrssLib = ST.content.sceneHrss;
let timeScene = null;
(hrssLib.prototypes || []).forEach(p =>
  (p.scenes || []).forEach(sc => {
    if (sc[0] === '失业保险参保扩面进度分省参差') timeScene = sc;
  }));
ok(timeScene, '人社池存在参保扩面模板（截图原作）');
ok(/本年已过8个月/.test(timeScene[1]), '模板正文写死已过8个月');
eq(MC.sceneTimeAssertionPasses(timeScene, { m: 5 }), false,
  '五月不抽已过8个月件');
eq(MC.sceneTimeAssertionPasses(timeScene, { m: 8 }), false,
  '八月（已过7个整月）不抽已过8个月件');
eq(MC.sceneTimeAssertionPasses(timeScene, { m: 9 }), true,
  '九月（已过8个整月、剩余含当月4个月）可抽');
eq(MC.sceneTimeAssertionPasses(timeScene, { m: 12 }), false,
  '十二月不抽已过8个月件');
eq(MC.sceneTimeAssertionPasses(timeScene, null), true,
  '无日历信息放行不误杀');
eq(MC.sceneTimeAssertionPasses(timeScene, {}), true,
  'date 无月份放行不误杀');
/* 同类断言：今年还剩Y个月（含当月）。 */
const remainScene = ['进度调度', '今年还剩4个月，缺口逐省排月份。',
  [], '', ''];
eq(MC.sceneTimeAssertionPasses(remainScene, { m: 9 }), true,
  '今年还剩4个月九月可抽');
eq(MC.sceneTimeAssertionPasses(remainScene, { m: 5 }), false,
  '今年还剩4个月五月不抽');
/* 无断言与未来指涉词不受影响。 */
const plainScene = ['日常汇总', '汇总表报上来了，逐项核对后归档。',
  [], '', ''];
[1, 5, 9, 12].forEach(m =>
  eq(MC.sceneTimeAssertionPasses(plainScene, { m }), true,
    '无时间断言模板' + m + '月不受影响'));
const futureScene = ['年度安排', '上半年先试点，下半年扩面，年底考核，' +
  '一季度报送材料。', [], '', ''];
[1, 5, 9, 12].forEach(m =>
  eq(MC.sceneTimeAssertionPasses(futureScene, { m }), true,
    '未来指涉词模板' + m + '月不误滤'));

/* ---- Bug2 集成：五月议程不出现该件 ---- */
function mkCentralHrssStaff(seed, dateM) {
  const core = MC.init({});
  core.seed = seed; core.playerName = '测试玩家'; core.month = 17;
  const profile = MC.seatProfileFor(
    { line: 'hrss', band: 'central', kind: 'staff', scope: 'department',
      sys: 'gov', title: '二级主任科员',
      deptName: '人力资源和社会保障部' });
  core.seatProfile = profile; core.seatProfileId = profile.id;
  const s = { seed, name: '测试玩家', date: { y: 2, m: dateM }, lv: 6,
    post: { band: 'central', place: '中央',
      deptName: '人力资源和社会保障部', title: '二级主任科员',
      kind: 'staff' },
    core2: core,
    panels: { gdp: 200, budget: 24, pop: 50, env: 60, debt: 30,
      land: 20000, income: 3, landPrice: 18, finCost: 4.5 }, attrs: {} };
  return { s, core };
}
for (let seed = 1; seed <= 8; seed++) {
  const ctx = mkCentralHrssStaff(seed * 101, 5);
  const agenda = MC.buildAgenda(ctx.core, ctx.s);
  ok(agenda.length > 0, '五月中央人社科员议程非空 seed=' + seed);
  ok(!agenda.some(m => /失业保险参保扩面进度分省参差/.test(m.title)),
    '五月议程不出现已过8个月件 seed=' + seed);
  ok(!agenda.some(m => /本年已过8个月/.test(m.body || '')),
    '五月议程正文无已过8个月断言 seed=' + seed);
}

console.log('level-time-mismatch-test PASS ' + checks + ' 项断言');
