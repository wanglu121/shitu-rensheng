'use strict';
/* 新环境自有测试·第二批（2026-12-19）：账本入账、风险浮动、政绩核验、晋升同步。
 * 分工原则：只写测试、只读代码、只报告；疑似缺陷写成「给 muse 的修复建议」。 */

const path = require('path');
const fs = require('fs');
const ROOT = path.join(__dirname, '..');

function loadBrowser() {
  global.window = global;
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const re = /<script\s+src="([^"]+)"><\/script>/g;
  let m; const seq = [];
  while ((m = re.exec(html))) seq.push(m[1]);
  const bad = [];
  seq.forEach(rel => {
    if (rel === 'boot.js') return;
    if (!fs.existsSync(path.join(ROOT, rel))) { bad.push('MISSING ' + rel); return; }
    try { require(path.join(ROOT, rel)); } catch (e) { bad.push(rel + ': ' + e.message); }
  });
  if (bad.length) throw new Error(bad.join('\n'));
  return global.ST;
}

function freshCore(MC) {
  const s = {}; MC.init(s); const core = s.core2; core.month = 3;
  return { s, core };
}

function run() {
  const out = [];
  const t = (name, ok, error) => out.push({ name, ok: !!ok, error: error || '' });
  let ST;
  try { ST = loadBrowser(); } catch (e) {
    return [{ name: '加载游戏运行时', ok: false, error: String(e.message || e) }];
  }
  const MC = ST.svc.matterCore;

  /* ── 一、账本入账链路 ─────────────────────────────── */
  {
    const { core } = freshCore(MC);
    const before = JSON.parse(JSON.stringify(core.ledgers));
    const r = MC.applyLedger(core, {
      source: 'matter', reason: '测试正向', matterId: 'm-1',
      effects: { trust: 2, rep: 1 }, perf: { score: 80, label: '实绩' },
      achievement: { amount: 2, kind: 'long-term-verified', projectId: 'p1' }
    });
    t('入账成功且带完整审计字段', r.ok && r.entry.before && r.entry.delta && r.entry.after);
    t('trust/rep 按面值入账', r.entry.delta.trust === 2 && r.entry.delta.rep === 1);
    t('政绩入账并进核验账本', r.entry.delta.achievement === 2 &&
      core.achievementLedger.length === 1 && core.achievementLedger[0].kind === 'long-term-verified');
    t('绩效进年度累计', core.perfYear.weighted === 80 && core.perfYear.weight === 1);
    t('账目留痕（month/source/reason/matterId）',
      r.entry.month === 3 && r.entry.source === 'matter' && r.entry.reason === '测试正向' && r.entry.matterId === 'm-1');
    t('before/after 与实际值一致',
      r.entry.before.trust === before.trust && r.entry.after.trust === before.trust + 2);

    /* 年度归档：perfClose 把加权平均存进 perfHistory 并清零 */
    MC.applyLedger(core, { source: 'matter', reason: '归档触发', perfClose: true });
    t('年度归档写入历史并清零', core.perfHistory.length === 1 && core.perfHistory[0] === 80 &&
      core.perfYear.weighted === 0 && core.perfYear.weight === 0);

    /* 非法政绩种类被拒 */
    const r2 = MC.applyLedger(core, { source: 'matter', reason: '伪政绩', achievement: { amount: 3, kind: 'instant-win' } });
    t('不在核验种类的政绩被拒（rejectedAchievement）',
      r2.ok && !!r2.entry.rejectedAchievement && r2.entry.delta.achievement === undefined);
  }

  /* ── 二、风险浮动（option 档缩放） ─────────────────── */
  {
    const { core } = freshCore(MC);
    const r0 = core.ledgers.risk;
    const r1 = MC.applyLedger(core, { source: 'matter', reason: '风险事项', effects: { risk: 6 }, scale: 'option', riskEntry: '某风险事项' });
    const d1 = r1.entry.delta.risk;
    t('风险按 option 档缩放入账（' + r0 + '→' + r1.entry.after.risk + '，Δ' + d1.toFixed(2) + '）',
      d1 > 0 && d1 < 6);
    t('风险账本留痕（显式 riskEntry 才记，设计如此）',
      core.riskLedger.length === 1 && core.riskLedger[0].amount === d1 && core.riskLedger[0].text === '某风险事项');
    /* 连续正向风险推进应递减（因子随现值升高而收窄），不顶格钉死 */
    for (let i = 0; i < 10; i++) MC.applyLedger(core, { source: 'matter', reason: '连续风险' + i, effects: { risk: 6 }, scale: 'option' });
    t('连续风险入账后仍低于100（不钉死，现值' + core.ledgers.risk + '）', core.ledgers.risk < 100);
    /* 负向风险（化解）在低现值时收窄 */
    const { core: c2 } = freshCore(MC);
    const r2 = MC.applyLedger(c2, { source: 'matter', reason: '化解风险', effects: { risk: -6 }, scale: 'option' });
    t('负向风险入账且不破0', r2.entry.delta.risk < 0 && c2.ledgers.risk >= 0);
  }

  /* ── 三、晋升账本同步（syncAttrs 幂等） ────────────── */
  {
    const { s, core } = freshCore(MC);
    MC.applyLedger(core, { source: 'matter', reason: '核验政绩', achievement: { amount: 2, kind: 'project-completed', projectId: 'p1' } });
    MC.syncAttrs(s);
    const n1 = s.polLedger.length;
    const pol1 = s.attrs.pol;
    MC.syncAttrs(s);
    t('晋升账本同步一次入账', n1 === 1 && pol1 === 2);
    t('重复同步幂等（不重复记账）', s.polLedger.length === n1 && s.attrs.pol === pol1);
  }

  /* ── 四、来源轮换（观察：多月推进的来源多样性） ────── */
  {
    const s = {}; MC.init(s); const core = s.core2; core.month = 1;
    const seen = {};
    for (let m = 1; m <= 12; m++) {
      core.month = m;
      MC.buildAgenda(core).forEach(x => { seen[x.source] = (seen[x.source] || 0) + 1; });
    }
    const kinds = Object.keys(seen);
    t('12个月来源种类（观察：' + kinds.join('/') + '，缺设计依据仅记录）', kinds.length >= 1);
  }

  return out;
}

if (require.main === module) {
  const res = run();
  let pass = 0;
  res.forEach(r => { console.log((r.ok ? 'PASS' : 'FAIL') + ' ' + r.name + (r.error ? '  ← ' + r.error : '')); if (r.ok) pass++; });
  console.log('\n' + pass + '/' + res.length + ' passed');
  process.exit(pass === res.length ? 0 : 1);
}
module.exports = { run };
