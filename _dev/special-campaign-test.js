'use strict';
/* 部门专属专项状态机回归（2026-12-25 wang 批准按职能取材样本
 * 标准扩展）：巡视巡察/生态环保督察/扫黑除恶多轮多阶段、节点
 * 整段手写只填真状态槽、占状态件槽不挤定额、按座位权限出件、
 * 无专项状态按周期触发新一轮、拖延不推进阶段。真实落岗验证：
 * buildAgenda + handleInboxMonth + advanceMonth 全链路跑 40 月。 */
const assert = require('node:assert/strict');
const loaded = require('./_loadbrowser')({ skipBoot: true });
const ST = loaded.ST, MC = ST.svc.matterCore;
let checks = 0;
function ok(v, msg) { assert.ok(v, msg); checks++; }
function eq(a, b, msg) { assert.strictEqual(a, b, msg); checks++; }

ok(!loaded.bad.some(b => /campaign/.test(b)),
  '专项内容/服务脚本加载无误：' + loaded.bad.join(';'));
ok(typeof MC.ensureSpecialCampaignSupply === 'function', '专项供给入口存在');
ok(typeof MC.campaignKindForProfile === 'function', '专项座位判定入口存在');

/* ---- 内容盘点：3 专项 × 5 阶段 × 4 变体，整段手写 ---- */
const lib = ST.content.sceneCampaign;
ok(lib, '专项内容库已挂载');
const STAGES = {
  patrol: ['dispatch', 'station', 'feedback', 'rectify', 'revisit'],
  eco: ['dispatch', 'station', 'feedback', 'rectify', 'revisit'],
  antigang: ['deploy', 'triage', 'crackdown', 'umbrella', 'revisit']
};
const KNOWN_SLOTS = ['轮次', '阶段', '辖区', '对象', '对象乙', '对象数',
  '下级', '线索', '移交', '立案', '问题', '已整改', '整改率', '投诉',
  '人名', '人名乙', '组长', '巡视名', '督察名', '下级督察', '部门'];
const BANNED = /中国|中共|党|人大|国务院|香港|澳门|台湾|健全机制|加强统筹|相关人员/;
let totalPieces = 0;
const robustPositions = {};
Object.keys(STAGES).forEach(function (kind) {
  ok(lib[kind], kind + ' 内容存在');
  STAGES[kind].forEach(function (stage) {
    const pool = lib[kind].stages[stage];
    eq(pool.length, 4, kind + '/' + stage + ' 每阶段 4 件变体');
    pool.forEach(function (scene) {
      totalPieces++;
      const text = scene[0] + scene[1] +
        scene[2].map(o => o[0] + o[1]).join('') + scene[3] + scene[4];
      ok(!BANNED.test(text), kind + '/' + stage + '「' + scene[0] +
        '」玩家文本无禁用词/空话');
      eq(scene[2].length, 4, scene[0] + ' 四选项');
      const strategies = scene[2].map(o => o[2]);
      ok(strategies.indexOf('robust') >= 0 &&
        strategies.indexOf('delay') >= 0,
        scene[0] + ' 含稳健与拖延档');
      robustPositions[strategies.indexOf('robust')] =
        (robustPositions[strategies.indexOf('robust')] || 0) + 1;
      ok(scene[0].length <= 30, scene[0] + ' 标题一行');
      ok(scene[1].length >= 60 && scene[1].length <= 260,
        scene[0] + ' 正文两三句量级（' + scene[1].length + '字）');
      const slotsUsed = (text.match(/\{([^}]+)\}/g) || [])
        .map(s => s.slice(1, -1));
      ok(slotsUsed.length >= 2, scene[0] + ' 正文带真状态槽位');
      slotsUsed.forEach(function (s) {
        ok(KNOWN_SLOTS.indexOf(s) >= 0,
          scene[0] + ' 槽位 {' + s + '} 有真值来源');
      });
    });
  });
});
eq(totalPieces, 60, '专项节点共 60 件手写变体');
/* 最优位置打散在玩家面验证：服务层按轮次/阶段确定性打散选项
 * 顺序，见下方真实落岗 seen 的 robust 位置分布断言。 */

/* ---- 座位权限矩阵 ---- */
function kindOf(input) {
  return MC.campaignKindForProfile(MC.seatProfileFor(input));
}
[['county', 'disc'], ['city', 'disc'], ['province', 'disc'],
 ['central', 'disc']].forEach(function ([band, sys]) {
  eq(kindOf({ line: 'superv', band: band, kind: 'chief',
    scope: 'department', sys: sys, title: '纪委书记', standing: true }),
    'patrol', band + '纪委书记出巡视巡察');
});
eq(kindOf({ line: 'mee', band: 'central', kind: 'chief',
  scope: 'department', sys: 'gov', title: '部长' }), 'eco',
  '生态环境部长出中央督察');
eq(kindOf({ line: 'mee', band: 'province', kind: 'chief',
  scope: 'department', sys: 'gov', title: '厅长' }), 'eco',
  '省生态环境厅长出省级督察');
['county', 'city', 'province', 'central'].forEach(function (band) {
  eq(kindOf({ line: 'polaff', band: band, kind: 'chief',
    scope: 'department', sys: 'party', title: '书记', standing: true }),
    'antigang', band + '专职副书记兼政法委书记出扫黑除恶');
});
eq(kindOf({ line: 'superv', band: 'county', kind: 'deputy',
  scope: 'department', sys: 'disc', title: '纪委副书记' }), null,
  '纪委副书记不出专项件');
eq(kindOf({ line: 'superv', band: 'city', kind: 'inner',
  scope: 'department', sys: 'disc', title: '监察室主任' }), null,
  '纪检监察内设不出专项件');
eq(kindOf({ line: 'superv', band: 'town', kind: 'chief',
  scope: 'department', sys: 'disc', title: '镇纪委书记' }), null,
  '镇纪委书记不出巡察专项');
eq(kindOf({ line: 'mee', band: 'city', kind: 'chief',
  scope: 'department', sys: 'gov', title: '局长' }), null,
  '市生态环境局长不出督察专项');
eq(kindOf({ line: 'mee', band: 'province', kind: 'deputy',
  scope: 'department', sys: 'gov', title: '副厅长' }), null,
  '省生态环境副厅长不出督察专项');
eq(kindOf({ line: 'polaff', band: 'city', kind: 'deputy',
  scope: 'department', sys: 'party', title: '副书记' }), null,
  '政法委副书记不出扫黑专项');
eq(kindOf({ line: 'fin', band: 'city', kind: 'chief',
  scope: 'department', sys: 'gov', title: '局长' }), null,
  '其他条线主官不出专项件');

/* ---- 真实落岗：三座位各跑 40 月 ---- */
function runSeat(input, months, seed) {
  const prof = MC.seatProfileFor(input);
  const core = MC.init({}); core.seed = seed || 42;
  core.playerName = '测试玩家';
  const seen = [];
  let maxInbox = 0, maxStateSlot = 0, maxCampaignPerMonth = 0;
  for (let m = 1; m <= months; m++) {
    core.month = m; core.agenda = null;
    const agenda = MC.buildAgenda(core, prof);
    maxInbox = Math.max(maxInbox, agenda.length);
    maxStateSlot = Math.max(maxStateSlot,
      agenda.filter(x => x.channel === 'state-slot').length);
    const camp = agenda.filter(x => x.stateSlot &&
      x.stateSlot.kind === 'campaign');
    maxCampaignPerMonth = Math.max(maxCampaignPerMonth, camp.length);
    camp.forEach(x => seen.push({ month: m, matter: x }));
    MC.handleInboxMonth(core, 'robust');
    MC.advanceMonth(core, seed || 42);
  }
  return { core, prof, seen, maxInbox, maxStateSlot, maxCampaignPerMonth };
}
const playerRobustPositions = {};
function assertCampaignRun(name, input, kind) {
  const r = runSeat(input, 40, 42);
  ok(r.seen.length >= 10, name + ' 40月专项节点出件≥10，实际 ' +
    r.seen.length);
  ok(r.maxInbox <= r.prof.inboxSize,
    name + ' 专项占槽不超箱 ' + r.maxInbox + '/' + r.prof.inboxSize);
  ok(r.maxStateSlot <= MC.stateSlotTarget(r.prof),
    name + ' 状态件占槽不超目标 ' + r.maxStateSlot);
  eq(r.maxCampaignPerMonth, 1, name + ' 每月至多 1 件专项节点');
  /* 阶段顺序：每轮严格按五阶段推进，不跳段不倒退 */
  const byRound = {};
  r.seen.forEach(function (s) {
    const ss = s.matter.stateSlot;
    eq(ss.campaignKind, kind, name + ' 专项种类正确');
    (byRound[ss.round] = byRound[ss.round] || []).push(ss.stageIdx);
    const text = s.matter.title + s.matter.body +
      s.matter.options.map(o => o.label + o.receipt).join('');
    ok(!/\{[^}]+\}/.test(text), name + '「' + s.matter.title +
      '」槽位全部填真值');
    ok(!BANNED.test(text), name + '「' + s.matter.title + '」无禁用词');
    eq(s.matter.channel, 'state-slot', name + ' 专项件占状态件槽');
    const rp = s.matter.options.map(o => o.strategy).indexOf('robust');
    playerRobustPositions[rp] = (playerRobustPositions[rp] || 0) + 1;
  });
  Object.keys(byRound).forEach(function (round) {
    const seq = byRound[round];
    seq.forEach(function (stageIdx, i) {
      eq(stageIdx, i, name + ' 第' + round + '轮阶段顺序第' + i + '步');
    });
  });
  const st = r.core.specialCampaigns;
  ok(st && st.rounds[kind] >= 2,
    name + ' 40月完成≥2轮（周期触发新一轮），实际 ' +
    (st && st.rounds[kind]));
  const done = st.history.filter(h => h.kind === kind &&
    h.outcome === 'completed');
  ok(done.length >= 2, name + ' 完成轮次入历史账');
  done.forEach(function (h) {
    ok(h.ledger.issues > 0, name + ' 第' + h.round +
      '轮反馈定档问题数入账 ' + h.ledger.issues);
    ok(h.ledger.rectifyRate >= 50, name + ' 第' + h.round +
      '轮稳健处置整改率≥50，实际 ' + h.ledger.rectifyRate);
    ok(h.ledger.transferred + h.ledger.filed > 0,
      name + ' 第' + h.round + '轮移交/立案入账');
  });
  return r;
}
assertCampaignRun('市纪委书记',
  { line: 'superv', band: 'city', kind: 'chief', scope: 'department',
    sys: 'disc', title: '纪委书记', standing: true }, 'patrol');
assertCampaignRun('生态环境部长',
  { line: 'mee', band: 'central', kind: 'chief', scope: 'department',
    sys: 'gov', title: '部长' }, 'eco');
assertCampaignRun('省生态环境厅长',
  { line: 'mee', band: 'province', kind: 'chief', scope: 'department',
    sys: 'gov', title: '厅长' }, 'eco');
assertCampaignRun('市政法委书记',
  { line: 'polaff', band: 'city', kind: 'chief', scope: 'department',
    sys: 'party', title: '书记', standing: true,
    hats: ['市委副书记'] }, 'antigang');
ok(Object.keys(playerRobustPositions).length >= 3,
  '玩家面最优选项位置打散：' + JSON.stringify(playerRobustPositions));

/* 层级称谓：县级巡察不称巡视，省级督察不称中央督察 */
{
  const county = runSeat({ line: 'superv', band: 'county', kind: 'chief',
    scope: 'department', sys: 'disc', title: '纪委书记',
    standing: true }, 14, 7);
  ok(county.seen.length >= 3, '县纪委书记巡察节点出件');
  county.seen.forEach(function (s) {
    ok(!/巡视/.test(s.matter.title + s.matter.body),
      '县级巡察件不称巡视：' + s.matter.title);
  });
  const prov = runSeat({ line: 'mee', band: 'province', kind: 'chief',
    scope: 'department', sys: 'gov', title: '厅长' }, 14, 7);
  ok(prov.seen.length >= 3, '省生态环境厅长督察节点出件');
  prov.seen.forEach(function (s) {
    ok(!/中央生态环保督察/.test(s.matter.title + s.matter.body),
      '省级督察件不称中央督察：' + s.matter.title);
  });
}

/* 无专项座位 24 月零出件 */
{
  const r = runSeat({ line: 'superv', band: 'county', kind: 'deputy',
    scope: 'department', sys: 'disc', title: '纪委副书记' }, 24, 42);
  eq(r.seen.length, 0, '纪委副书记 24 月无专项件');
}

/* ---- 拖延不推进阶段，回箱定案后才推进 ---- */
{
  const prof = MC.seatProfileFor({ line: 'polaff', band: 'city',
    kind: 'chief', scope: 'department', sys: 'party', title: '书记',
    standing: true, hats: ['市委副书记'] });
  const core = MC.init({}); core.seed = 42; core.playerName = '测试玩家';
  let campMatter = null;
  for (let m = 1; m <= 8 && !campMatter; m++) {
    core.month = m; core.agenda = null;
    const agenda = MC.buildAgenda(core, prof);
    campMatter = agenda.filter(x => x.stateSlot &&
      x.stateSlot.kind === 'campaign')[0] || null;
    if (!campMatter) {
      MC.handleInboxMonth(core, 'robust'); MC.advanceMonth(core, 42);
    }
  }
  ok(campMatter, '扫黑专项首节点出件');
  const st = core.specialCampaigns;
  const stageBefore = st.active.antigang.stageIdx;
  const complaintsBefore = st.active.antigang.ledger.complaints;
  if (campMatter.status === 'inbox')
    MC.transition(core, campMatter, 'active', '测试激活');
  const delayOpt = campMatter.options.filter(
    o => o.strategy === 'delay')[0];
  const r = MC.resolveMatter(core, campMatter, delayOpt);
  ok(r.ok, '拖延选项可结算');
  eq(st.active.antigang.stageIdx, stageBefore, '拖延不推进阶段');
  eq(st.active.antigang.ledger.stalls, 1, '拖延记停滞账');
  ok(st.active.antigang.ledger.complaints > complaintsBefore,
    '拖延投诉账上升');
  let advanced = false;
  for (let m = 0; m < 8 && !advanced; m++) {
    MC.handleInboxMonth(core, 'robust');
    MC.advanceMonth(core, 42);
    core.agenda = null;
    MC.buildAgenda(core, prof);
    advanced = !st.active.antigang ||
      st.active.antigang.stageIdx > stageBefore;
  }
  ok(advanced, '回箱定案后阶段推进');
}

/* ---- 任职变动：旧座位专项移交，新座位另起一轮 ---- */
{
  const cityProf = MC.seatProfileFor({ line: 'superv', band: 'city',
    kind: 'chief', scope: 'department', sys: 'disc', title: '纪委书记',
    standing: true });
  const core = MC.init({}); core.seed = 42; core.playerName = '测试玩家';
  for (let m = 1; m <= 6; m++) {
    core.month = m; core.agenda = null;
    MC.buildAgenda(core, cityProf);
    MC.handleInboxMonth(core, 'robust'); MC.advanceMonth(core, 42);
  }
  ok(core.specialCampaigns.active.patrol, '市纪委书记巡视进行中');
  const provProf = MC.seatProfileFor({ line: 'superv', band: 'province',
    kind: 'chief', scope: 'department', sys: 'disc', title: '纪委书记',
    standing: true });
  core.agenda = null;
  MC.buildAgenda(core, provProf);
  ok(core.specialCampaigns.history.some(h => h.kind === 'patrol' &&
    h.outcome === 'transferred'), '任职变动旧专项移交入账');
  ok(!core.specialCampaigns.active.patrol ||
    core.specialCampaigns.active.patrol.seatProfileId === provProf.id,
    '新座位专项不串旧辖区账本');
}

console.log('special-campaign-test OK (' + checks + ' checks)');
