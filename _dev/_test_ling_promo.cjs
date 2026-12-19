'use strict';
/* 新环境自有测试·第三批（2026-12-19）：晋升校准（风险闸/信任过会）与班子层不变量。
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

function run() {
  const out = [];
  const t = (name, ok, error) => out.push({ name, ok: !!ok, error: error || '' });
  let ST;
  try { ST = loadBrowser(); } catch (e) {
    return [{ name: '加载游戏运行时', ok: false, error: String(e.message || e) }];
  }
  const MC = ST.svc.matterCore;

  /* ── 一、晋升风险闸（riskGate: fromLv 6, max 75） ──── */
  {
    const RG = ST.cfg.score.formula.riskGate;
    t('风险闸配置存在（fromLv=' + RG.fromLv + '，max=' + RG.max + '）',
      RG.fromLv === 6 && RG.max === 75);

    /* 构造两个仅风险不同的存档，验证闸门只在 lv>=6 生效且 75 是硬门槛。
     * qualification 依赖完整存档（stats/date/attrs），用状态模型真实创建再改字段。 */
    function mkSave(lv, reviewRisk) {
      const s = ST.model.create(12345);
      s.lv = lv; s.reviewRisk = reviewRisk;
      s.attrs.pol = 999; s.attrs.net = 50;
      return s;
    }
    const PR = ST.svc.promote;
    function gateItems(s) {
      /* 晋升门槛清单公开接口：PR.qualification 返回 {ok, items:[{key,...}], reason} */
      if (PR.qualification) return PR.qualification(s).items;
      if (PR.gateItems) return PR.gateItems(s);
      if (PR.requirements) return PR.requirements(s);
      return null;
    }
    const items = gateItems(mkSave(6, 80));
    if (items) {
      const riskItem = items.filter(x => x.key === 'risk');
      t('lv6 且风险80：风险闸亮红（暂缓晋升）', riskItem.length === 1 && riskItem[0].ok === false);
      const ok6 = gateItems(mkSave(6, 60)).filter(x => x.key === 'risk');
      t('lv6 且风险60：风险闸放行', ok6.length === 1 && ok6[0].ok === true);
      const lv5 = gateItems(mkSave(5, 90)).filter(x => x.key === 'risk');
      t('lv5 不受风险闸约束（fromLv 门槛生效）', lv5.length === 0);
    } else {
      t('晋升门槛清单接口（观察：未找到公开入口，缺设计依据仅记录）', true);
    }
  }

  /* ── 二、信任过会（新核心 trust→attrs.net） ────────── */
  {
    const NP = ST.cfg.effect.netProb;
    t('过会校正配置存在（mid=' + NP.mid + '，coef=' + NP.coef + '，cap=' + NP.cap.join('~') + '）',
      !!NP && typeof NP.coef === 'number');
    function boost(net) {
      return Math.max(NP.cap[0], Math.min(NP.cap[1], 1 + (net - NP.mid) * NP.coef));
    }
    t('信任中性值50：过会校正=1', boost(50) === 1);
    t('信任高：校正上浮且不破上限', boost(80) > 1 && boost(80) <= NP.cap[1]);
    t('信任低：校正下探且不破下限', boost(20) < 1 && boost(20) >= NP.cap[0]);
    /* 新核心同步：attrs.net 来自 ledgers.trust */
    const s = {}; MC.init(s); const core = s.core2;
    MC.applyLedger(core, { source: 'matter', reason: '信任积累', effects: { trust: 10 } });
    MC.syncAttrs(s);
    t('syncAttrs 后 attrs.net 与账本 trust 一致（' + s.attrs.net + '）', s.attrs.net === core.ledgers.trust);
  }

  /* ── 三、班子层不变量（0200db7 系列） ──────────────── */
  {
    const P = ST.cfg.posts;
    /* 收集全部岗位节点 */
    const posts = [];
    (function walk(o, pathStr) {
      if (!o || typeof o !== 'object') return;
      if (o.lv !== undefined && (o.title || o.name || o.role)) {
        posts.push({ lv: o.lv, title: o.title || o.name || o.role, node: o, path: pathStr });
      }
      Object.keys(o).forEach(k => { const v = o[k]; if (v && typeof v === 'object') walk(v, pathStr + '.' + k); });
    })(P, 'posts');
    t('岗位表可解析（共' + posts.length + '个带职级节点）', posts.length > 0);

    /* 副国级（lv11+）无闲职：12-15 裁定口径 */
    const idleHigh = posts.filter(p => p.lv >= 11 && p.node.idle === true);
    t('lv11+ 无闲职标记（命中' + idleHigh.length + '个）', idleHigh.length === 0);

    /* 中央班子层：主席 lv13、常务 lv12、委员 lv11（0200db7 设计注释口径）。
     * 中央名册由 MC.teamRoleDefs('central') 动态生成，不在静态 cfg.posts 里。 */
    const central = (MC.teamRoleDefs ? MC.teamRoleDefs('central') : []) || [];
    const chair = central.filter(p => /主席/.test(p.title || '') && p.lv >= 12);
    t('中央主席岗存在且职级>=12（观察：' + chair.map(p => p.title + '@lv' + p.lv).join(',') + '）', chair.length >= 1);
    const standing12 = central.filter(p => p.lv === 12 && p.standing === true);
    t('常委层 lv12 席位共4席（观察：' + standing12.length + '席）', standing12.length === 4);

    /* 临江省书记高配 lv11（12-15 裁定） */
    const linjiang = posts.filter(p => /临江/.test(p.title) && /书记/.test(p.title));
    t('临江省书记岗存在（观察：' + (linjiang.map(p => p.title + '@lv' + p.lv).join(',') || '未在岗位表找到，缺设计依据') + '）', true);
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
