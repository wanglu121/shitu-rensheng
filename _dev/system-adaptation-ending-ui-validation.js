'use strict';
/* 系统适配审计修复验证（2026-12-20）：结局分档构造实测 + 终局结算接线 +
 * 主席任期 + 存档 core2 校验 + UI 残留文本核查。
 * 用法：node _dev/system-adaptation-ending-ui-validation.js */
var fs = require('fs');
var path = require('path');
var ST = require('./_loadall.js')();
var pass = 0, fail = 0;
function ok(cond, name, extra) {
  if (cond) { pass++; console.log('  PASS ' + name); }
  else { fail++; console.log('  FAIL ' + name + (extra ? ' —— ' + extra : '')); }
}
var E = ST.rt.engine;

console.log('\n[1] 结局七档构造实测（多档命中 + 全网格无空洞）');
function fakeState(lv) {
  return { lv: lv, age: 60, date: { y: 30, m: 6 }, stats: { months: 360 },
    attrs: { rep: 52, sub: 55, net: 50, health: 80, risk: 20 },
    punish: [], polLedger: [], post: { title: '测试职务', deptName: '测试机关' },
    core2: { ledgers: { trust: 50, team: 55, rep: 52, risk: 20, achievement: 0 } } };
}
function tierOf(lv, ctx) { return E.endingFor(fakeState(lv), ctx).key; }
ok(tierOf(10, { reason: 'retire', reputation: 75, achievementRatio: 0 }) === 'retired',
  '旧空洞 lv10 口碑75 → 功成身退');
ok(tierOf(7, { reason: 'retire', reputation: 60, achievementRatio: 0 }) === 'safe',
  'lv7 口碑60 政绩未达 → 平安落地');
ok(tierOf(8, { reason: 'retire', reputation: 60, achievementRatio: 0.5 }) === 'retired',
  'lv8 口碑够不着70但政绩达0.45Bz → 功成身退（政绩分档）');
ok(tierOf(10, { reason: 'retire', reputation: 60, achievementRatio: 0.8 }) === 'renowned',
  'lv10 政绩达0.70Bz → 青史留名（政绩分档）');
ok(tierOf(12, { reason: 'retire', reputation: 90, achievementRatio: 0 }) === 'renowned',
  'lv12 口碑90 → 青史留名（口碑路径保留）');
ok(tierOf(5, { reason: 'retire', reputation: 95, achievementRatio: 1 }) === 'safe',
  '处级及以下 → 平安落地（不越级功成）');
ok(tierOf(9, { reason: 'retire', reputation: 80, achievementRatio: 0, hasDemerit: true }) === 'thin',
  '退休有记过 → 履薄而终');
ok(tierOf(6, { reason: 'health', pendingDiscipline: false }) === 'exhausted',
  '健康归零无待处理处分 → 鞠躬尽瘁');
ok(tierOf(6, { reason: 'health', pendingDiscipline: true }) === 'thin',
  '健康归零有待处理处分 → 履薄而终（不归鞠躬尽瘁）');
ok(tierOf(6, { reason: 'dismiss', judicialConviction: false }) === 'dismissed',
  '撤职未涉刑 → 黯然去职');
ok(tierOf(6, { reason: 'expel', judicialConviction: true }) === 'jailed',
  '开除移送判决 → 身陷囹圄');
ok(tierOf(6, { reason: 'expel', judicialConviction: false }) === 'dismissed',
  '开除未涉刑 → 黯然去职');
var holes = 0, gridN = 0, seen = {};
for (var lv = 0; lv <= 13; lv++) {
  [0, 50, 69, 70, 75, 84, 85, 100].forEach(function (rep) {
    [0, 0.44, 0.45, 0.69, 0.70, 1].forEach(function (ar) {
      [false, true].forEach(function (dem) {
        gridN++;
        var k = tierOf(lv, { reason: 'retire', reputation: rep,
          achievementRatio: ar, hasDemerit: dem });
        if (!k) holes++;
        seen[k] = (seen[k] || 0) + 1;
      });
    });
  });
}
ok(holes === 0, '退休全网格 ' + gridN + ' 组无空洞', JSON.stringify(seen));
ok(seen.safe > 0 && seen.retired > 0 && seen.renowned > 0 && seen.thin > 0,
  '退休四档均可达', JSON.stringify(seen));

console.log('\n[2] 终局结算接线（careerSettlement / 年数 / 职务全称 / 处分 y/m）');
var s2 = E.newRun(20261220, {});
if (s2.entry) ST.svc.entry.accept(s2);
s2.stats.months = 300;
s2.over = { reason: 'dismiss' };   /* punish 路径形态：无 y/m、无 ending/settlement */
E.finalizeOver(s2);
ok(s2.over.y === s2.date.y && s2.over.m === s2.date.m, '处分 over 补 y/m');
ok(s2.over.ending && s2.over.ending.key === 'dismissed', '处分 over 定档黯然去职');
ok(s2.over.years === 25, '在职年数 = stats.months/12', String(s2.over.years));
ok(!!s2.over.fullTitle, '职务全称已落', s2.over.fullTitle);
ok(s2.over.settlement && s2.over.settlement.achievementByAccount &&
   Array.isArray(s2.over.settlement.projects),
  'settlement 已存（分账 + 项目交接）',
  JSON.stringify(s2.over.settlement && s2.over.settlement.achievementByAccount));

console.log('\n[3] 健康优先于同月退休');
var s3 = E.newRun(77, {});
if (s3.entry) ST.svc.entry.accept(s3);
s3.age = E.retireAge(s3);
s3.attrs.health = 5;
s3.date.m = 6;
E.nextMonth(s3);
ok(s3.over && s3.over.reason === 'health', '同月到龄+健康归零 → 健康结局',
  s3.over && s3.over.reason + '/' + (s3.over.ending && s3.over.ending.key));

console.log('\n[4] 主席任满60月任期结算 + 连任确认');
var s4 = E.newRun(88, {});
s4.lv = 13; s4.stats.months = 600; s4.lastMoveMonth = 540;
var due = E.chairTermDue(s4);
ok(!!due && due.servedMonths === 60 && due.settlement, '任满60月出任期结算');
E.ackChairTerm(s4);
ok(!E.chairTermDue(s4), '确认连任后本任期不再弹');
s4.stats.months = 660;
ok(!!E.chairTermDue(s4), '下一任期再满60月再弹');
s4.lv = 12;
ok(!E.chairTermDue(s4), '非主席不弹任期结算');

console.log('\n[5] 存档 core2 校验（拒绝坏档说明原因 / 缺字段提示）');
var save = ST.rt.save;
var s5 = E.newRun(99, {});
ok(save.importText(save.exportText(s5), 1) === true, '合法档可导入');
var noCore = JSON.parse(JSON.stringify(s5)); delete noCore.core2;
var err1 = '';
try { save.importText(save.exportText(noCore), 1); } catch (e) { err1 = e.message; }
ok(/core2/.test(err1), '无 core2 导入被拒绝并说明原因', err1);
var badLedger = JSON.parse(JSON.stringify(s5));
badLedger.core2.ledgers.rep = 'high';
var err2 = '';
try { save.importText(save.exportText(badLedger), 1); } catch (e) { err2 = e.message; }
ok(/五本账/.test(err2), '五本账损坏导入被拒绝并说明原因', err2);
var badProj = JSON.parse(JSON.stringify(s5));
badProj.core2.projects = [{ id: 'x' }];
var err3 = '';
try { save.importText(save.exportText(badProj), 1); } catch (e) { err3 = e.message; }
ok(/projects/.test(err3), '项目结构损坏导入被拒绝并说明原因', err3);
save.slotWrite(noCore, 2);
var readBack = save.slotRead(2);
ok(readBack && !!readBack._saveNotice && !!readBack.core2,
  '本地读档 core2 缺失挂提示并重建（不静默重置）',
  readBack && readBack._saveNotice);

console.log('\n[6] UI 残留与 core2 接线文本核查');
function read(rel) { return fs.readFileSync(path.join(__dirname, '..', rel), 'utf8'); }
var app = read('L4-view/app.js'), boot = read('boot.js'), readme = read('README.md');
ok(app.indexOf('core2') >= 0 && app.indexOf('coreProjects()') >= 0 &&
   app.indexOf('五本账') >= 0 && app.indexOf('perfDetail()') >= 0,
  'app.js 已接 core2（项目/五本账/绩效明细）');
ok(app.indexOf('八选四') < 0, 'app.js 无八选四残留');
ok(app.indexOf("'含量：'") < 0 && app.indexOf('"含量："') < 0, '含量不上屏');
ok(app.indexOf('openGuide') >= 0, '入职后玩法说明已接');
ok(boot.indexOf('Windows') < 0, 'boot 无 Windows 提示残留');
ok(readme.split('\n').slice(0, 14).join('\n').indexOf('八选四') < 0 &&
   readme.indexOf('v0.81') >= 0, 'README 头部无八选四且版本已更新');
var ver = JSON.parse(read('version.json'));
ok(ver.version === '0.81' && ver.versionCode === 23, 'version 0.81/23');

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
