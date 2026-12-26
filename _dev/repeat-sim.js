'use strict';
/* 3-5年重复率模拟（2026-12-25 wang 改+扩）：真实落岗 buildAgenda
 * 逐月抽件，每月事项全结案，统计场景件 seedId 重复率。
 * 口径：重复率 = 1 - 唯一件数/总抽件数；首复月 = 第一次抽到
 * 已抽过件的月份。机制件（项目/必办等）占格会减少新鲜抽件，
 * 本模拟如实包含。用法：node _dev/repeat-sim.js [月数] */
const loaded = require(__dirname + '/_loadbrowser')({ skipBoot: true });
const ST = loaded.ST, MC = ST.svc.matterCore;
const MONTHS = Number(process.argv[2]) || 60;

const SEATS = [
  ['旧16线县科员(财政)', { line: 'fin', band: 'county', kind: 'staff', scope: 'staff', sys: 'gov', title: '科员', deptName: '青山县财政局' }, '科员'],
  ['旧16线县局长(财政)', { line: 'fin', band: 'county', kind: 'chief', scope: 'department', sys: 'gov', title: '局长', deptName: '青山县财政局' }, '局长'],
  ['旧16线市内设(财政科长)', { line: 'fin', band: 'city', kind: 'inner', scope: 'inner', sys: 'gov', title: '科长', deptName: '临湖市财政局' }, '科长'],
  ['v2政府线县科员(审计)', { line: 'audit', band: 'county', kind: 'staff', scope: 'staff', sys: 'gov', title: '科员', deptName: '青山县审计局' }, '科员'],
  ['v2政府线县副局长(审计)', { line: 'audit', band: 'county', kind: 'deputy', scope: 'department', sys: 'gov', title: '副局长', deptName: '青山县审计局' }, '副局长'],
  ['v2政府线县局长(审计)', { line: 'audit', band: 'county', kind: 'chief', scope: 'department', sys: 'gov', title: '局长', deptName: '青山县审计局' }, '局长'],
  ['v2党委线县科员(组织)', { line: 'org', band: 'county', kind: 'staff', scope: 'staff', sys: 'party', title: '科员', deptName: '青山县委组织部' }, '科员'],
  ['县委书记', 'county-party-secretary', '县委书记'],
];

function simSeat(name, profileInput, title, months) {
  const core = MC.init({});
  core.seed = 42; core.playerName = '测试玩家'; core.month = 1;
  const profile = MC.seatProfileFor(profileInput);
  core.seatProfile = profile; core.seatProfileId = profile.id;
  const band = profile.band || 'county';
  const s = { seed: 42, name: '测试玩家', date: { y: 1, m: 1 }, lv: 6,
    post: { band, place: '青山县', deptName: profile.deptName || '青山县委',
      title, kind: profile.kind },
    core2: core,
    panels: { gdp: 200, budget: 24, pop: 50, env: 60, debt: 30,
      land: 20000, income: 3, landPrice: 18, finCost: 4.5 }, attrs: {} };
  if (MC.ensureTeam) { try { MC.ensureTeam(core, profile); } catch (e) {} }
  const proto = MC.scenePrototypeFor(profile);
  const poolSize = proto ? proto.scenes.length : 0;
  const seen = new Map(); let total = 0, firstRepeatMonth = null;
  const seenAll = new Map(); let totalAll = 0, stateTotal = 0;
  const stateEntities = new Set();
  const byYear = [];
  for (let m = 1; m <= months; m++) {
    core.month = m;
    s.date = { y: 1 + Math.floor((m - 1) / 12), m: ((m - 1) % 12) + 1 };
    core.supplyKey = null;
    let agenda = [];
    try { agenda = MC.buildAgenda(core, s) || []; } catch (e) {
      console.log(name, 'month', m, 'ERR', e.message); break;
    }
    let fresh = 0, rep = 0;
    agenda.forEach(matter => {
      if (!MC.isMeetingMatter(matter) && !matter.required &&
          matter.createdMonth === m && matter.seedId) {
        totalAll++;
        seenAll.set(matter.seedId, (seenAll.get(matter.seedId) || 0) + 1);
        if (matter.channel === 'state-slot') {
          stateTotal++;
          stateEntities.add(matter.seedId + '|' +
            (matter.stateSlot && matter.stateSlot.entityId));
        }
      }
      if (matter.channel === 'scene-lib' && matter.createdMonth === m) {
        total++; fresh++;
        if (seen.has(matter.seedId)) {
          rep++;
          if (firstRepeatMonth === null) firstRepeatMonth = m;
        }
        seen.set(matter.seedId, (seen.get(matter.seedId) || 0) + 1);
      }
      if (!matter.choice) matter.choice = {
        label: (MC.optionsForMatter(matter)[0] || {}).label || '按定案办理',
        month: m };
      /* 关件口径与此前基线一致；组织件关件时推进到期账（真定案
       * resolveOrgMatter 同样 +9 月），否则空缺月月生成失真。 */
      if (matter.org && core.org)
        core.org.nextDueMonth = Math.max(core.org.nextDueMonth || 0, m + 9);
      matter.status = 'closed';
    });
    const y = Math.floor((m - 1) / 12);
    byYear[y] = byYear[y] || { fresh: 0, rep: 0 };
    byYear[y].fresh += fresh; byYear[y].rep += rep;
  }
  const uniq = seen.size;
  return { name, poolSize, total, uniq,
    repeatRate: total ? (1 - uniq / total) : 0,
    totalAll, uniqAll: seenAll.size,
    repeatAll: totalAll ? (1 - seenAll.size / totalAll) : 0,
    stateTotal, stateEntities: stateEntities.size,
    firstRepeatMonth,
    byYear: byYear.map((y, i) => 'Y' + (i + 1) + ':' + y.rep + '/' + y.fresh).join(' ') };
}

console.log('重复率模拟 ' + MONTHS + ' 个月（真实 buildAgenda 抽件）');
for (const [name, input, title] of SEATS) {
  const r = simSeat(name, input, title, MONTHS);
  console.log([r.name, '池' + r.poolSize, '场景抽' + r.total, '唯一' + r.uniq,
    '场景重复率' + (r.repeatRate * 100).toFixed(1) + '%',
    '定额全抽' + r.totalAll, '全唯一' + r.uniqAll,
    '全重复率' + (r.repeatAll * 100).toFixed(1) + '%',
    '状态件' + r.stateTotal + '(实体区分' + r.stateEntities + ')',
    '首复月' + (r.firstRepeatMonth || '无'), r.byYear].join(' | '));
}
