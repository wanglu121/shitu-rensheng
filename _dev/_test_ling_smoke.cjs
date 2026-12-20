'use strict';
/* 新环境自有测试（2026-12-19）：android-only-core 分支独立验收，不依赖老套件口径。
 * 分工原则：只写测试、只读代码、只报告；疑似缺陷写成「给 muse 的修复建议」。
 * 口径：断言以新设计意图为准；设计依据缺失的行为只记观察值，标注「缺设计依据」。 */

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

function run() {
  const out = [];
  const t = (name, ok, error) => out.push({ name, ok: !!ok, error: error || '' });
  let ST;
  try { ST = loadBrowser(); } catch (e) {
    return [{ name: '加载游戏运行时', ok: false, error: String(e.message || e) }];
  }
  const MC = ST.svc.matterCore;

  /* ── 一、状态机不变量（新核心自证） ───────────────────── */
  {
    const s = {}; MC.init(s); const core = s.core2; core.month = 1;
    const agenda = MC.buildAgenda(core);
    t('月度议程可构建且非空', agenda.length > 0);
    t('议程事项字段完整（座位/参与者/期限/历史）',
      agenda.every(m => m.id && m.seedId && m.source && m.seat && m.actors.length &&
        m.deadlineMonth && Array.isArray(m.history) && Array.isArray(m.consequences)));
    const again = MC.buildAgenda(core);
    t('同月重复构建议程幂等', again.map(x => x.id).join() === agenda.map(x => x.id).join());
    const illegal = MC.transition(core, agenda[0], 'inbox', '非法回退测试');
    t('非法状态迁移被拒绝', !illegal.ok && illegal.error === 'illegal-transition');
  }

  /* ── 二、同种子复现（同种子策略分叉验证） ─────────────── */
  {
    function firstAgendaIds() {
      const s = {}; MC.init(s); const core = s.core2; core.month = 1;
      return MC.buildAgenda(core).map(x => x.id).join(',');
    }
    const a = firstAgendaIds(), b = firstAgendaIds();
    t('同种子两次初始化议程一致（可复现）', a === b, a + ' vs ' + b);
  }

  /* ── 三、来源体系（观察：新口径，老断言不适用） ────────── */
  {
    const s = {}; MC.init(s); const core = s.core2; core.month = 1;
    const agenda = MC.buildAgenda(core);
    const sources = [...new Set(agenda.map(x => x.source))];
    t('来源字段非空且属新体系（观察值：' + sources.join('/') + '）',
      sources.every(x => typeof x === 'string' && x.length > 0));
  }

  /* ── 四、账本入口（设计：所有指标变化只经 applyLedger） ── */
  {
    const s = {}; MC.init(s); const core = s.core2; core.month = 1;
    const L = core.ledgers;
    t('五本账齐全（trust/team/rep/risk/achievement）',
      ['trust', 'team', 'rep', 'risk', 'achievement'].every(k => L && L[k] !== undefined));
    const before = JSON.stringify(L);
    const bad = MC.applyLedger(core, { trust: 1 }); // 缺 source/reason 必须被拒
    t('无来源账目被拒绝（ledger-source-reason-required）',
      !bad.ok && bad.error === 'ledger-source-reason-required' && JSON.stringify(L) === before);
  }

  /* ── 五、班子层不变量（0200db7 系列提交） ─────────────── */
  {
    const PP = ST.svc.postpath, P = ST.cfg.posts;
    t('岗位配置可读', !!P && typeof P === 'object');
    // 副国级（lv11+）无闲职：12-15 裁定，观察新分支是否保持
    let lv11Idle = 0, lv11Total = 0;
    (function walk(o) {
      if (!o || typeof o !== 'object') return;
      if (o.lv !== undefined) {
        if (o.lv >= 11) { lv11Total++; if (o.idle !== false && o.idle !== undefined) lv11Idle++; }
      }
      Object.values(o).forEach(v => { if (v && typeof v === 'object') walk(v); });
    })(P);
    t('lv11+ 岗位存在（观察：共' + lv11Total + '个，闲职标记' + lv11Idle + '个，缺设计依据仅记录）', lv11Total > 0);
  }

  /* ── 六、红线扫描（新分支内容） ───────────────────────── */
  {
    /* 2026-12-21 更新：mattertype.js 已随方案A旧引擎退役删除，改扫 legacy-shim.js（旧活面）。 */
    const files = ['L2-services/matter-core.js', 'L2-services/legacy-shim.js', 'L0-config/score.js'];
    /* 2026-12-19 用户裁定：注释不算，红线只管会进游戏的内容——扫描前剥掉注释。 */
    let hit = [];
    files.forEach(f => {
      const p = path.join(ROOT, f);
      if (!fs.existsSync(p)) { hit.push(f + ': 缺文件'); return; }
      const src = fs.readFileSync(p, 'utf8')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\/\/[^\n]*/g, '');
      if (/党|中共/.test(src)) hit.push(f);
    });
    t('新核心运行时内容无红线词（注释不计）', hit.length === 0, hit.join(', '));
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
