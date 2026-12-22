'use strict';
/* ============================================================================
 * _dev/matter-core-test.js —— 新事务核心（matter-core）契约测试
 * ----------------------------------------------------------------------------
 * 2026-12-23 引擎重写后新增。旧引擎退役后，月度供给、办理结算、五本账
 * （trust/team/rep/risk/achievement）、事项状态机全部由 L2-services/matter-core.js
 * 承担，但此前没有一条回归专门盯它的契约——本文件补上这一层。
 *
 * 覆盖：
 *   M1 新架构就位与配置自检
 *   M2 账本契约：source/reason 必填、before+delta=after、五本账恒在 [0,100]、
 *      绩效与政绩分离（achievement 白名单 + 长期核验闸）
 *   M3 事项状态机：创建有合法状态、无选项不得办理
 *   M4 长期项目字段边界
 *   M5 月度循环：uid 唯一、必办堵门必可解（不得硬锁死）
 *   M6 存档：schema 3 往返一致；旧档 schema 2 迁移成 closed 历史而非丢弃
 *   M7 长跑不崩、终局结构合法
 *   M8 处置回执伏笔句：滞后后果才埋、无滞后不加、按类型选句
 * ========================================================================== */
const assert = require('node:assert/strict');
const loaded = require('./_loadbrowser')({ skipBoot: true });
const ST = loaded.ST;
const MC = ST.svc.matterCore;
const E = ST.rt.engine;
const save = ST.rt.save;

let checks = 0;
function ok(v, msg) { assert.ok(v, msg); checks++; }
function eq(a, b, msg) { assert.deepStrictEqual(a, b, msg); checks++; }

function newGame(seed) {
  const s = E.newRun(seed);
  if (ST.svc.entry && ST.svc.entry.accept) ST.svc.entry.accept(s);
  return s;
}

/* ---------- M1 新架构就位 ---------- */
ok(ST && ST.cfg && ST.svc && ST.content && ST.rt, '五层结构齐备');
ok(!!MC, 'matterCore 服务已建立');
const cfgSum = ST.cfg.summary();
ok(cfgSum.allOK, 'L0 配置自检全绿：' + cfgSum.pass + '/' + cfgSum.total);
eq(loaded.bad, [], '按 index.html 顺序加载无错误');

/* ---------- M2 账本契约 ---------- */
{
  const core = MC.init({});
  const missingSource = MC.applyLedger(core, { effects: { rep: 5 } });
  ok(!missingSource.ok, '缺 source 的写入必须被拒');
  const missingReason = MC.applyLedger(core, { source: 'x' });
  ok(!missingReason.ok, '缺 reason 的写入必须被拒');
}
{
  const core = MC.init({});
  const before = Object.assign({}, core.ledgers);
  const r = MC.applyLedger(core, { source: 'test', reason: '契约测试', effects: { rep: 5, trust: -3 } });
  ok(r.ok, '合法写入应成功');
  eq(core.ledgerEntries.length, 1, '应产生 1 条账目');
  const e = core.ledgerEntries[0];
  eq(e.source, 'test', '账目带 source');
  eq(e.reason, '契约测试', '账目带 reason');
  eq(e.before.rep, before.rep, 'before 记录写入前的账');
  ok(Math.abs(e.after.rep - e.before.rep - e.delta.rep) < 1e-9, 'after = before + delta（rep）');
  ok(Math.abs(e.after.trust - e.before.trust - e.delta.trust) < 1e-9, 'after = before + delta（trust）');
  eq(core.ledgers.rep, e.after.rep, '账本余额与账目 after 一致');
}
{
  const core = MC.init({});
  MC.applyLedger(core, { source: 'p', reason: 'r', effects: { trust: 9999, team: -9999, rep: 9999, risk: -9999 } });
  ['trust', 'team', 'rep', 'risk'].forEach(function (k) {
    ok(core.ledgers[k] >= 0 && core.ledgers[k] <= 100, k + ' 账恒在 [0,100]，实际 ' + core.ledgers[k]);
  });
}
{
  /* 绩效与政绩分离：perf 进 perfYear，achievement 走白名单单独记账。 */
  const core = MC.init({});
  const rejected = MC.applyLedger(core, { source: 'p', reason: 'r', achievement: { kind: 'proj', amount: 30 } });
  eq(core.achievementLedger.length, 0, '白名单外的政绩 kind 不入政绩账');
  ok(rejected.ok, '白名单外的 kind 只是不记政绩，不应让整笔写入失败');
  MC.applyLedger(core, { source: 'p', reason: 'r',
    perf: { score: 90, weight: 2 }, achievement: { kind: 'project-completed', amount: 30 } });
  eq(core.perfYear.items.length, 1, '绩效进 perfYear');
  eq(core.perfYear.weight, 2, '绩效权重正确');
  eq(core.perfYear.weighted, 180, '绩效加权分正确');
  eq(core.achievementLedger.length, 1, '合规政绩单独入政绩账');
  ok(typeof core.ledgers.achievement === 'number', '政绩在五本账里单列');
}

/* ---------- M3 事项状态机 ---------- */
{
  const s = newGame(20260712);
  const core = MC.ensure(s);
  const m = MC.createMatter(core, {
    id: 'core-test-m1', title: '契约测试事项', body: '契约测试正文。', source: 'core-test', kind: 'matter',
    options: [{ label: '选项甲', strategy: 'robust' }, { label: '选项乙', strategy: 'harmonious' }]
  });
  ok(m && m.id, '应创建出事项');
  ok(typeof m.status === 'string' && m.status.length > 0, '事项应有合法状态，实际 ' + m.status);
  const r = MC.resolveMatter(core, m.id, null);
  ok(!r.ok, '无选项不得办理成功');
}

/* ---------- M4 长期项目字段边界 ---------- */
{
  const p = MC.newProject('core-test-p', '契约测试项目', 40, 'mca', 'county');
  ['quality', 'support', 'political', 'demand', 'risk', 'legitimacy', 'momentum'].forEach(function (k) {
    ok(typeof p[k] === 'number', k + ' 应是数字');
    ok(p[k] >= 0 && p[k] <= 100, k + ' 应在 [0,100]，实际 ' + p[k]);
  });
  eq(p.progress, 0, '项目初始进度为 0');
  eq(p.status, 'active', '项目初始状态为 active');
}

/* ---------- M5 月度循环：uid 唯一 + 必办堵门可解 ---------- */
{
  const s = newGame(20260712);
  let months = 0, matters = 0, blocked = 0, resolved = 0;
  for (let i = 0; i < 24 && !s.over; i++) {
    const core = MC.ensure(s);
    const list = core.matters || [];
    const ids = list.map(function (m) { return m.id; });
    const dup = ids.filter(function (id, k) { return ids.indexOf(id) !== k; });
    eq(dup.length, 0, '第 ' + (i + 1) + ' 月事项 id 不得重复');
    matters += list.length;
    /* 必办堵门：恶化派生件必须亲自定案，否则不进月。模拟玩家把它办掉——
     * 若办完仍不动，就是硬锁死。 */
    let guard = 0;
    while (guard++ < 5) {
      const blocking = MC.requiredBlocking(core);
      if (!blocking.length) break;
      blocked++;
      const target = blocking[0];
      const opts = MC.optionsForMatter(target) || [];
      ok(opts.length > 0, '必办事项 ' + target.id + ' 必须有可用选项（否则玩家卡死）');
      const r = MC.resolveMatter(core, target.id, opts[0]);
      ok(r.ok, '必办事项应能办理');
      resolved++;
    }
    months++;
    const before = s.date.y * 100 + s.date.m;
    E.nextMonth(s);
    if (s.date.y * 100 + s.date.m === before) {
      const still = MC.requiredBlocking(MC.ensure(s));
      ok(still.length === 0, '处理完必办事项后月份仍不推进＝硬锁死');
      break;
    }
  }
  ok(months >= 12, '至少推进 12 个月，实际 ' + months);
  ok(matters > 0, '期间应产生事项');
  eq(blocked, resolved, '必办堵门次数与脱困次数一致（每次触发都能办掉）');
}

/* ---------- M6 存档：schema 3 往返 + 旧档迁移 ---------- */
{
  const s = newGame(4242);
  for (let i = 0; i < 6; i++) E.nextMonth(s);
  const core = MC.ensure(s);
  eq(core.schema, 3, '新档 schema 为 3');
  ok(save.write(s), '存档写入成功');
  const back = save.read();
  ok(back && back.core2, '读回含 core2');
  eq(back.core2.schema, 3, '读回 schema 仍为 3');
  eq(back.core2.ledgers.rep, core.ledgers.rep, '读回账本余额与写入前一致');
  eq((back.core2.ledgerEntries || []).length, (core.ledgerEntries || []).length, '账目条数往返一致');
}
{
  const s = newGame(31337);
  const stale = JSON.parse(JSON.stringify(MC.ensure(s)));
  stale.schema = 2;
  stale.matters = [{ id: 'old-1', status: 'inbox' }];
  stale.ledgerEntries = [{ id: 'old-ledger', source: 'old' }];
  const after = MC.ensure({ core2: stale });
  eq(after.schema, 3, '旧档迁移后 schema 为 3');
  const kept = (after.matters || []).filter(function (m) { return m.source === 'legacy-history'; });
  eq(kept.length, 1, '旧事项应迁成历史记录而不是丢弃');
  eq(kept[0].status, 'closed', '迁入的历史事项应为 closed');
  eq((after.ledgerEntries || []).length, 1, '旧账目应保留');
}

/* ---------- M7 长跑不崩 ---------- */
{
  const s = newGame(2024);
  let months = 0;
  for (let i = 0; i < 400 && !s.over; i++) { E.nextMonth(s); months++; }
  ok(months > 0, '长跑应推进月份');
  if (s.over) {
    ok(!!(s.over.reason || s.over.ending || s.over.settlement), '终局结构完整');
  }
}

/* ---------- M8 处置回执伏笔句：滞后后果才埋，无滞后不加 ---------- */
{
  Object.keys(MC.FORESHADOW_LINES).forEach(function (k) {
    ok(!/中国|中共|党委|党组|党/.test(MC.FORESHADOW_LINES[k]),
      '伏笔句不含框架词：' + k);
  });
  function mkMatter(core, id, impact) {
    const m = MC.createMatter(core, {
      id: id, title: '伏笔测试事项' + id, body: '伏笔测试正文。', source: 'core-test',
      kind: 'matter', weight: 1, impact: impact == null ? 50 : impact,
      options: [{ label: '稳妥定案', strategy: 'robust' },
        { label: '先放一放', strategy: 'delay' },
        { label: '强力推进', strategy: 'aggressive' }]
    });
    MC.transition(core, m, 'active', '伏笔测试激活');
    return m;
  }
  /* 普通定案只排例行办结（verification-close）→ 无伏笔 */
  const coreA = MC.init({});
  const rA = MC.resolveMatter(coreA, mkMatter(coreA, 'fore-a'), { label: '稳妥定案', strategy: 'robust' });
  ok(rA.ok && !rA.foreshadow, '无滞后后果不加伏笔句');
  /* 拖延排 deferred-followup（下月回箱）→ 伏笔句 */
  const coreB = MC.init({});
  const rB = MC.resolveMatter(coreB, mkMatter(coreB, 'fore-b'), { label: '先放一放', strategy: 'delay' });
  ok(rB.ok && rB.foreshadow === MC.FORESHADOW_LINES['deferred-followup'],
    '拖延处置回执埋伏笔：' + rB.foreshadow);
  ok(coreB.consequences.some(function (c) {
    return c.kind === 'deferred-followup' && c.dueMonth > coreB.month;
  }), '拖延后果仍滞后显形（dueMonth 在下月之后）');
  /* 强推排 implementation-close → 反弹伏笔（与拖延句不同，按类型选句） */
  const coreC = MC.init({});
  const rC = MC.resolveMatter(coreC, mkMatter(coreC, 'fore-c'), { label: '强力推进', strategy: 'aggressive' });
  ok(rC.ok && rC.foreshadow === MC.FORESHADOW_LINES['implementation-close'],
    '强推处置回执埋反弹伏笔：' + rC.foreshadow);
  ok(rB.foreshadow !== rC.foreshadow, '伏笔句按后果类型区分');
  eq(MC.foreshadowLine('verification-close'), null, '例行办结无伏笔句');
  eq(MC.foreshadowLine('disposition-return'), MC.FORESHADOW_LINES['disposition-return'],
    '交办回报有伏笔句');
  /* P2-2：decisionObject 拼接串与后果枚举不得英文/半角冒号上屏 */
  eq(MC.cleanObjectText('救助名单:appeal怎么定'), '救助名单怎么定',
    'decisionObject 的 :appeal 后跟中文也要剥');
  eq(MC.cleanObjectText('张三救助grab:auth怎么定'), '张三救助抢盘子怎么定',
    'action+form 拼接串换中文并剥 form');
  eq(MC.cleanObjectText('省份考核:定方向怎么定'), '省份考核：定方向怎么定',
    '半角冒号拼接串统一全角');
  eq(MC.consequenceLabel('implementation-close'), '强推落地转监测',
    '后果 kind 上屏走中文名');
  ok(!/[A-Za-z]/.test(MC.consequenceLabel('unknown-kind')),
    '未知后果 kind 兜底不露英文');
}

/* M9 属地层级闸（wang 2026-12-22 真机：部委出松湾县民大会议议案） */
{
  const core = MC.init({});
  const m = MC.createMatter(core, {
    title: '松湾县民大会议议案与代表建议办理',
    body: '松湾县民大会议本月召开，代表建议要当面答复。',
    source: 'test', kind: 'matter',
    seat: { line: 'hrss', band: 'central', kind: 'chief', scope: 'department' },
    options: [{ label: '逐件核办理实绩', strategy: 'robust' },
      { label: '先出答复函', strategy: 'delay' }]
  });
  ok(m.title.indexOf('松湾县') < 0 && m.body.indexOf('松湾县') < 0,
    '中央座位不得供给县名事项：' + m.title);
  ok(m.title.indexOf('全国') === 0, '县名改全国口径：' + m.title);
  eq(MC.jurisdictionHits('central', '松湾县民大会议议案').length, 1,
    '中央-县属地命中');
  eq(MC.jurisdictionHits('central', '石湾省考核排序').length, 0,
    '中央点名某省是正常下级督查不拦');
  eq(MC.jurisdictionHits('province', '松湾县民大会议议案').length, 1,
    '省-县属地命中');
  eq(MC.jurisdictionHits('province', '北洲市考核排序').length, 0,
    '省点名某市不拦');
  eq(MC.jurisdictionHits('city', '樟田镇集镇整治').length, 1, '市-镇属地命中');
  eq(MC.placeProfileFor({ band: 'central', place: '松湾县' }).place, '全国',
    '中央座位残留旧县名回落全国');
  eq(MC.placeProfileFor({ band: 'central', place: '临江省' }).place, '临江省',
    '临江高配属地保留');
  eq(MC.placeProfileFor({ band: 'province', place: '松湾县' }).place, '临湖省',
    '省座位残留县名回落本级默认');
  ok(MC.shortOptionLabel('核派遣协议后查处违规收费，得罪派遣公司')
    .indexOf('得罪') < 0, '选项得罪句式兜底清零');
}

console.log(checks + '/' + checks + ' PASS：新事务核心契约（账本/状态机/项目/堵门/存档/长跑/回执伏笔）');
