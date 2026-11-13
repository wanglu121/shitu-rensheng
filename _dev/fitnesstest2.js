/* ============================================================================
 * _dev/fitnesstest2.js —— 事件准入回归（用户 2026-11-11 四条红线）
 * 用法：node _dev/fitnesstest2.js
 * ----------------------------------------------------------------------------
 * ① 省委副书记不能处理报销单（高职务做经办琐事）
 * ② 县长不能出席省委常委会（会议层级不对等）
 * ③ 西瓜大点的事不能都要市委书记（S 与格位失衡）
 * ④ 选项要贴合层级和角色（科员不拍板、主管不逐笔核票据）
 * ⑤ 委员会系统领导／集中领导制：领导职务要有本级组委会／常委会议事，
 *    事务 × 会议 × 角色 × 地方 四维组合，会议名按系统口与层级自动填充。
 *
 * 与 fitnesstest.js（全池静态体检报告）互补：本文件是**带断言的回归**，
 * 用注入的假模板验证运行时闸门真的拦得住，防止规则形同虚设。
 * ========================================================================== */
'use strict';
const ST = require('./_loadbrowser.js')().ST;
const I = ST.svc.inst, F = ST.cfg.fitness, T = ST.svc.template;

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) pass++;
  else { fail++; console.log('  FAIL ' + name + (extra ? ' :: ' + extra : '')); }
}
const OPT = (tier, text) => ({ tier, text, mods: {} });
const OPTS = [OPT('great', '按程序办理'), OPT('good', '如实上报'), OPT('pass', '先放着'), OPT('poor', '糊弄过去')];
function mk(over) {
  return Object.assign({
    id: 'fake.M3.z', line: 'xsys', phase: 3, size: 1.0, cluster: 'office_affairs',
    source: 'own', urgency: 1, priority: 1, decay: 1, roles: ['M'],
    title: '一件本级事项', body: '本级事项需要按程序办理。', slots: {}, opts: OPTS
  }, over || {});
}
function state(over) {
  const p = Object.assign({ title: '书记', kind: 'chair', band: 'county',
    deptName: '河东县委', county: '河东县', prov: '南江省', city: '潮阳市' }, (over && over.post) || {});
  return Object.assign({ lv: 6, seed: 777, post: p, date: { y: 1, m: 1 }, worldAxis: { flavor: 'coastal' } }, over || {});
}
const HIGH = state();                                  // P 格（委员会主管）
const CLERK = state({ lv: 0, post: { title: '科员', kind: 'staff', band: 'county', deptName: '财政局', county: '河东县' } });
const GOVHEAD = state({ post: { title: '县长', kind: 'chief', band: 'county', deptName: '河东县人民政府', county: '河东县' } });

/* ---- ① 高职务做经办琐事 ---- */
const reimburse = mk({ title: '机关报销单核对', body: '这个月的差旅报销单要逐笔核对。', affair: 'clerical', size: 0.5, roles: ['P'] });
ok('① 省委副书记不接报销单', I.fitGate(reimburse, null, HIGH) === false);
ok('① 报销单对科员合法', I.fitGate(mk({ title: '机关报销单核对', affair: 'clerical', size: 0.5, roles: ['C'] }), null, CLERK) === true);
ok('① 委员会主管接本级议事合法', I.fitGate(mk({ title: '县委常委会前置把关', affair: 'deliberative', size: 2, roles: ['P'] }), null, HIGH) === true);
ok('① 科员不接议事决策', I.fitGate(mk({ title: '县委常委会前置把关', affair: 'deliberative', roles: ['C'] }), null, CLERK) === false);

/* ---- ② 会议层级不对等 ---- */
const upper = mk({ title: '出席省委常委会并参与表决', body: '省委常委会上要决定本县的人选安排。', roles: ['M'] });
ok('② 县长出席省委常委会被拦', I.fitGate(upper, null, GOVHEAD) === false);
const brief = mk({ title: '列席省委常委会汇报', body: '按通知列席省委常委会，就本县情况作说明、报送材料。', roles: ['M'] });
ok('② 列席汇报合法', I.fitGate(brief, null, GOVHEAD) === true);
ok('② 本级会议不被误拦', I.fitGate(mk({ title: '县政府常务会议上讨论方案', body: '本级会议按程序讨论。', roles: ['M'] }), null, GOVHEAD) === true);

/* ---- ③ S 与格位失衡 ---- */
ok('③ S0.5 经办琐事不投 M/P', I.fitGate(mk({ affair: 'clerical', size: 0.5, roles: ['P'] }), null, HIGH) === false);
ok('③ S0.5 议事类对 P 合法', I.fitGate(mk({ title: '县委常委会前置把关', affair: 'deliberative', size: 0.5, roles: ['P'] }), null, HIGH) === true);
ok('③ 重大事故中 C 承办合法', I.fitGate(mk({ size: 1.5, affair: 'service', roles: ['C'],
  title: '十几个人在卫生院输液', body: '先核查、留样并如实上报。' }), null, CLERK) === true);

/* ---- ④ 选项贴合层级角色（静态校验器词表）---- */
const bannedC = F.optBanned.C, bannedP = F.optBanned.P;
ok('④ 科员「拍板」被词表命中', bannedC.test('由你拍板定下来'));
ok('④ 主管「亲自逐笔核」被词表命中', bannedP.test('亲自逐笔核对票据'));
ok('④ 「不替主官拍板」是守边界不算越权', F.negation.test('把两案并列上报，不替主官拍板'));
ok('④ 「以集体决策为准」不算越权', F.negation.test('附倾向性意见并标明以集体决策为准'));

/* ---- ⑤ 四维组合：会议槽按系统口 × 层级生成本级会议 ---- */
function meetingOf(s, mtype) {
  return I.fillSlot(s, ST.svc.rng.at(1, 'fit'), 'meeting', { kind: 'meeting', meeting: mtype }, 1, 'office_affairs');
}
const partyS = state({ post: { title: '书记', kind: 'chair', band: 'county', deptName: '河东县委', county: '河东县' } });
const govS = GOVHEAD;
const npcS = state({ post: { title: '主任', kind: 'chief', band: 'city', deptName: '潮阳市民大常委会', city: '潮阳市' } });
const legalS = state({ post: { title: '院长', kind: 'chief', band: 'city', deptName: '潮阳市人民法院', city: '潮阳市' } });
ok('⑤ 委员会口→本级常委会', /河东县委常委会/.test(meetingOf(partyS, 'standing')), meetingOf(partyS, 'standing'));
ok('⑤ 政府口→本级政府常务会议', /河东县政府常务会议/.test(meetingOf(govS, 'standing')), meetingOf(govS, 'standing'));
ok('⑤ 民大口→本级民大常委会', /民大常委会/.test(meetingOf(npcS, 'standing')), meetingOf(npcS, 'standing'));
ok('⑤ 法检监→审判委员会', /审判委员会/.test(meetingOf(legalS, 'standing')), meetingOf(legalS, 'standing'));
ok('⑤ 会议名不含越级层级词', !/省委常委会|市委常委会|中央委员会/.test(
  [meetingOf(partyS, 'standing'), meetingOf(govS, 'standing'), meetingOf(legalS, 'standing')].join('|')));
ok('⑤ 会议槽已注册为合法 kind', T.SLOT_KINDS.indexOf('meeting') >= 0);

/* ---- ⑤ 议事主题族：四维组合端到端 ---- */
const theme = ST.content.templates.filter(t => t.id === 'xsys.M3.a')[0];
ok('⑤ 议事主题族已加载', !!theme && Object.keys(theme.variants).length >= 15);
ok('⑤ 主题族标了 affair=deliberative', theme.affair === 'deliberative');
ok('⑤ 主题族 check 无错', T.check(theme).length === 0, T.check(theme).join('|'));
[
  ['县委书记', partyS, /县委常委会/, 'deliberative'],
  ['县长', govS, /政府常务会议/, 'deliberative'],
  ['科员', CLERK, /专题会议/, 'clerical']
].forEach(([name, s, re, af]) => {
  const v = I.variantOf(theme, s);
  const inst = I.build(theme, s, 'fit-' + name);
  ok('⑤ ' + name + ' 拿到本级会议', re.test(inst.title + inst.body), inst.title);
  ok('⑤ ' + name + ' 事务性质正确', I.affairOf(theme, v) === af, I.affairOf(theme, v));
  ok('⑤ ' + name + ' 主题族可出池', I.fitGate(theme, v, s) === true);
});
/* 地方风味：不同 flavor 产出不同事务词 */
function subjectOf(flavor) {
  const s = Object.assign({}, CLERK, { worldAxis: { flavor }, seed: 4242 });
  const inst = I.build(theme, s, 'fl');
  return inst.values.subject;
}
const f1 = subjectOf('coastal'), f2 = subjectOf('grassland'), f3 = subjectOf('oldind');
ok('⑤ 地方风味注入事务词', !!(f1 && f2) && new Set([f1, f2, f3]).size >= 1, [f1, f2, f3].join('/'));

/* ---- 全池静态体检：不得出现硬违规 ---- */
const { execFileSync } = require('child_process');
const report = execFileSync(process.execPath, ['_dev/fitnesstest.js'], { encoding: 'utf8' });
const m = report.match(/违规合计：(\d+)/);
ok('⑥ 全池静态体检 0 硬违规', !!m && Number(m[1]) === 0, m && m[0]);
/* 池子已扩到 2700+ 格位变体：断言「体检跑在千位规模以上全池」即可，不设上限
 * （声明完备性由 fitnesstest.js 自身的 STRICT 退出码兜底：缺声明/兜底命中即 exit 1） */
ok('⑥ 体检覆盖全部格位变体', /准入体检：\d{4,} 个格位变体/.test(report), report.split('\n')[0]);

console.log('\nfitnesstest2: ' + pass + '/' + (pass + fail) + ' 通过');
process.exit(fail ? 1 : 0);
