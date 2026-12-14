'use strict';
/* 真实入职、真实内容和公开服务跑到终局；不改职级、评分、概率或岗位。
 * 可用 SHITU_CAREER_REPORT 指定 JSON 结果路径。DOM 启动器不在此 Node 测试范围。 */
const assert = require('assert'), fs = require('fs');
const loaded = require('./_loadbrowser')({ skipBoot: true });
assert.deepStrictEqual(loaded.bad, [], '每个实际业务脚本必须成功加载');
const ST = loaded.ST, E = ST.rt.engine;
const { gen: G, office: O, offers: OF, family: F, asset: A, rest: R, promote: PR, punish: PUN } = ST.svc;
const { createTracker } = require('./_event-exposure');
let checks = 1;
function ok(cond, msg) { assert.ok(cond, msg); checks++; }
function eq(a, b, msg) { assert.deepStrictEqual(a, b, msg); checks++; }
/* 使用真实存储桥的无 DOM 内存后端，存档仍走正常序列化和读档准备。 */
const cases = [
  [631201, 'good'], [631204, 'procedural'], [631206, 'lazy'],
  [631202, 'good'], [631203, 'mix'], [631210, 'lazy'],
  [631205, 'good'], [631207, 'mix'], [631208, 'lazy'],
  [631221, 'good'], [631244, 'mix'], [631211, 'procedural']
];
const requestedSeeds = new Set((process.env.SHITU_CAREER_SEEDS || '').split(',').map(Number).filter(Boolean));
const results = [];
const seenSystems = new Set();
for (const [seed, mode] of cases) {
  if (requestedSeeds.size && !requestedSeeds.has(seed)) continue;
  let s = E.newRun(seed);
  /* 一局完整方案策略主动承担建设业务，覆盖真实立项与项目链。
   * 仍从当批合法候选及当月实际事务中择取，不改评分、概率或岗位。 */
  const focusProject = seed === 631201;
  ST.svc.entry.accept(s);
  const row = { seed, mode, entry: { system: s.entry.cls, band: s.post.band, dept: s.post.deptName },
    focusProject, projectStarts: 0, projectStages: 0, completedProjects: 0,
    months: 0, events: 0, moves: 0, promotions: 0, reviews: 0, punishments: 0,
    projects: 0, followups: 0, purchases: 0, trades: 0, saves: 0, marriages: 0,
    children: 0, maxLv: s.lv, years: [], systems: [], minHealth: 100 };
  const visited = new Set(), projects = new Set();
  const exposure = createTracker();
  function audit() {
    const label = seed + '/' + mode + '/' + E.monthLabel(s);
    eq(s.stats.months, (s.date.y - 1) * 12 + s.date.m - 1, label + ' 日期和月数一致');
    ok(s.lv >= 0 && s.lv < ST.cfg.ranks.count, label + ' 十二级范围内');
    ok(s.lastPromoMonth <= s.stats.months && s.lastMoveMonth <= s.stats.months, label + ' 任职锚点合法');
    eq(E.getTenure(s, 'post'), Math.floor((s.stats.months - s.lastMoveMonth) / 12), label + ' 任期实际月数');
    for (const key of ['rep', 'sub', 'net', 'risk', 'health']) {
      ok(Number.isFinite(s.attrs[key]) && s.attrs[key] >= 0 && s.attrs[key] <= 100, label + ' 属性 ' + key);
    }
    ST.cfg.panel.panels.forEach(p => ok(Number.isFinite(s.panels[p.key]) &&
      s.panels[p.key] >= p.min && s.panels[p.key] <= p.max, label + ' 面板 ' + p.key));
    const a = A.init(s);
    for (const value of [s.money, a.income, a.spent, a.illegal, a.providentFund, a.annuity, A.debt(s)]) {
      ok(Number.isFinite(value) && value >= 0, label + ' 资产/收支有限非负');
    }
    ok(Number.isFinite(A.total(s)), label + ' 净资产有限');
    if (s.over) return;
    const id = O.describe(s); seenSystems.add(OF.poolKeyOf(id.sys)); visited.add(OF.poolKeyOf(id.sys));
    ok(!ST.svc.postpath.invalidGovOffice(s.post), label + ' 当前职务与实际任职机关一致');
    const grade = ST.cfg.posts.gradeOf(s.post);
    if (grade && ['chief', 'exec', 'deputy'].includes(id.kind))
      eq(grade.careerLv, s.lv, label + ' 当前领导身份与机关建制职级一致：' +
        JSON.stringify({ band:s.post.band, sys:s.post.sys, org:s.post.org, kind:s.post.kind, title:s.post.title, hats:s.post.hats }));
    const list = G.instances(s);
    exposure.observe(s, list);
    if (list.filter(x => !x.incident).length !== 8 && process.env.SHITU_CAREER_REPORT) {
      fs.writeFileSync('/workspace/shitu-system-audit/event-boundary.json', JSON.stringify(s, null, 2));
      console.log(JSON.stringify({ seed, date: s.date, source: s.post, events: s.monthEvents.items }));
    }
    eq(list.filter(x => !x.incident).length, 8, label + ' 每月八件正常事务 ' +
      s.post.deptName + '/' + s.post.title + '/' + list.map(x=>x.tplId+':'+x.source).join(','));
    eq(new Set(list.map(x => x.uid)).size, list.length, label + ' 事件实例不重复');
    const sources = {};
    s.monthEvents.items.filter(x => !x.incident && !x.follow && !x.derived && !x.chain && !x.link)
      .forEach(x => { const ins = list.find(i => i.uid === x.uid); sources[ins.source] = (sources[ins.source] || 0) + 1; });
    for (const [key, n] of Object.entries(sources)) {
      if (n > ST.svc.pool.srcCap(key, 8) && process.env.SHITU_CAREER_REPORT) {
        fs.writeFileSync('/workspace/shitu-system-audit/source-boundary.json', JSON.stringify(s, null, 2));
        console.log(JSON.stringify({ seed, date: s.date, sources, items: s.monthEvents.items }));
      }
      ok(n <= ST.svc.pool.srcCap(key, 8), label + ' 日常来源配额 ' + key + ':' + n);
    }
    ok(G.slotsLeft(s) >= 0 && G.slotsLeft(s) <= 4, label + ' 四个办理名额');
    const f = F.init(s);
    ok(f.love >= 0 && f.love <= 100 && f.kids <= 3, label + ' 家庭范围合法');
    if (f.married) ok(f.spouse && s.date.y - f.spouseBornY >= 22, label + ' 配偶年龄按年度增长');
    (s.projects || []).forEach(p => projects.add(p.id));
    row.minHealth = Math.min(row.minHealth, s.attrs.health);
  }
  function pending() {
    if (s.pendingReview && !s.over) {
      const rec = PUN.resolveReview(s, mode === 'lazy' ? 'shift' : 'full');
      ok(rec, '真实审查能够结算'); row.reviews++;
    }
    if (s.pendingOffer && !s.over) {
      const pend = s.pendingOffer, oldLv = s.lv;
      const cold = pend.type === 'promote' && pend.list.coldRevive;
      const senior = pend.seniorYear != null || oldLv >= 11 && ['rotate','reuse','marginal'].includes(pend.type);
      const expected = senior ? (pend.type === 'promote' && pend.targetLv < 11 ? 1 : ST.cfg.move.slots.senior) :
        pend.type === 'promote' && oldLv === 0 ? 1 :
        cold ? ST.cfg.move.coldRevive.slotsTo : OF.CAP[pend.type];
      if (pend.list.length !== expected && process.env.SHITU_CAREER_REPORT) {
        fs.writeFileSync('/workspace/shitu-system-audit/offer-boundary.json', JSON.stringify(s, null, 2));
        console.log(JSON.stringify({ seed, date: s.date, type: pend.type, source: s.post, size: pend.list.length }));
      }
      eq(pend.list.length, expected, seed + '/' + E.monthLabel(s) + '/' + pend.type + ' 择岗数符合配置');
      if (senior && expected === ST.cfg.move.slots.senior)
        eq(new Set(pend.list.map(c => c.seat)).size, expected, '国家级候选来自不同真实席位');
      const state = pend.targetLv === oldLv + 2 ? Object.assign({}, s, { _skipLevel: true }) : s;
      ok(pend.list.every(c => O.assess(state, c, pend.type).ok), '整批候选服从当前身份与资格');
      function constructionPost(c) {
        const id = O.describe(s, c);
        if (id.committee || id.kind !== 'chief' || id.sys !== 'gov') return 0;
        return /发展改革|住房|建设|交通|农业|商务/.test(id.dept) ? 2 : 1;
      }
      const index = mode === 'mix' ? ST.svc.rng.stream(s, 'careerPick').int(pend.list.length) :
        pend.list.reduce((best, c, i, list) => {
          const a = focusProject ? constructionPost(c) : 0, b = focusProject ? constructionPost(list[best]) : 0;
          return a > b || a === b && OF.pvOf(c).pv > OF.pvOf(list[best]).pv ? i : best;
        }, 0);
      const docStart = s.docs.length;
      const rec = OF.apply(s, index);
      ok(rec, '合法择岗实际落地：' + OF.lastError);
      eq(E.getTenure(s, 'post'), 0, '每次变岗重置真实岗位年限');
      const docs = s.docs.slice(docStart).filter(d => d.kind === '任免');
      ok(docs.some(d => d.org && d.no && d.body), '每次实际任命都有结构化文书');
      if (s.lv > oldLv) row.promotions++;
      row.moves++; row.maxLv = Math.max(row.maxLv, s.lv);
    }
  }
  for (let guard = 0; !s.over && guard < 660; guard++) {
    pending();
    if (s.over) break;
    audit();
    const f = F.init(s);
    if (F.canMeet(s)) {
      const candidates = F.offers(s, 4).sort((a, b) => a.risk - b.risk);
      F.startCourt(s, candidates[mode === 'lazy' ? candidates.length - 1 : 0]);
    }
    if ((f.married || f.courting) && F.actLeft(f, s)) {
      F.act(s, f.married ? (s.money >= 1000 && mode !== 'lazy' ? 'feast' : 'cold') :
        (s.money >= 800 ? 'date' : 'walk'));
    }
    if (F.canMarry(s)) { F.marry(s); row.marriages++; }
    if (F.canChild(s) && s.money > ST.svc.salary.monthly(s) * 5) { F.haveChild(s); row.children++; }
    if (mode !== 'lazy') {
      R.apply(s, 'sportFree');
      if (s.attrs.health < 65) R.apply(s, s.money >= 15000 ? 'sanatorium' : 'rest');
    }
    if (s.date.m === 6 && PR.canApply(s).ok) {
      const rec = PR.tryPromote(s); if (rec.ok) E.beginPromotion(s, rec);
      pending();
    }
    if (!A.houseDef(s) && s.stats.months > 36) {
      const q = A.quote(s, 'house', 'flat_old', A.loanYears('house').slice(-1)[0]);
      if (q && q.monthly < ST.svc.salary.monthly(s) * 0.25 &&
          s.money > ST.svc.salary.monthly(s) * 5 && A.canBuy(s, 'house', 'flat_old', q.years).ok) {
        ok(A.buy(s, 'house', 'flat_old', q.years).ok, '真实收入储蓄达到首付后购房'); row.purchases++;
      }
    }
    const stock = A.market(s)[0];
    if (s.date.m === 3 && s.money > ST.svc.salary.monthly(s) * 6 + stock.lotCost) {
      if (A.buyStock(s, stock.code, 1).ok) row.trades++;
    } else if (s.date.m === 9 && stock.qty > 0) {
      if (A.sellStock(s, stock.code, stock.qty / ST.cfg.asset.stock.lot).ok) row.trades++;
    }
    let resolved = 0;
    while (!s.over) {
      const list = G.instances(s).filter(x => !x.done && (x.noSlot || G.slotsLeft(s) > 0))
        .sort((a, b) => Number(!!b.required) - Number(!!a.required) ||
          (focusProject ? Number(b.opts.some(o => o.startProject && o.startProject.approved)) -
            Number(a.opts.some(o => o.startProject && o.startProject.approved)) : 0));
      if (!list.length) break;
      const ev = list[0], opts = ev.opts;
      const order = { poor: 0, pass: 1, good: 2, great: 3 };
      let index = mode === 'mix' ? ST.svc.rng.stream(s, 'careerEvent').int(opts.filter(o => o.tier !== 'poor').length) : 0;
      if (mode === 'mix') index = opts.indexOf(opts.filter(o => o.tier !== 'poor')[index] || opts[0]);
      else if (mode === 'procedural') index = Math.max(0, opts.findIndex(o => o.decide === 'procedural'));
      else index = opts.reduce((best, o, i) => (mode === 'lazy' ? order[o.tier] < order[opts[best].tier] :
        order[o.tier] > order[opts[best].tier]) ? i : best, 0);
      const rec = G.resolve(s, ev.uid, index);
      ok(rec, '真实选项可以办理：' + seed + '/' + ev.title);
      const beforeDuplicate = { money: s.money, done: s.stats.eventsDone, pol: ST.model.polTotal(s) };
      eq(G.resolve(s, ev.uid, index), null, '同一事件不能重复结算');
      eq({ money: s.money, done: s.stats.eventsDone, pol: ST.model.polTotal(s) }, beforeDuplicate,
        '重复办理不扣款或双算政绩');
      row.events++; if (ev.follow || ev.derived) row.followups++;
      if (rec.startProject) row.projectStarts++;
      if (rec.projectId) row.projectStages++;
      if (rec.projectDone) row.completedProjects++;
      ok(++resolved <= 12, '当月办理循环有界');
    }
    if (!s.over) eq(G.slotsLeft(s), 0, `每月能办满四件 ${seed}/${mode}/${s.date.y}.${s.date.m}/${s.post.deptName}/${s.post.title} ${G.instances(s).map(x=>x.tplId)}`);
    if (s.stats.months % 24 === 0) {
      ok(ST.rt.save.slotWrite(s, 0), '真实存档写入成功');
      const restored = ST.rt.save.slotRead(0);
      ok(restored, '存档可以读回');
      eq(restored.monthEvents, JSON.parse(JSON.stringify(s.monthEvents)), '存档原样重现当月事务（JSON中-0规范为0）');
      eq(restored.rng, s.rng, '存档不重抽随机流');
      eq(restored.asset, s.asset, '存档保持资产与福利账');
      eq(O.describe(restored).key, O.describe(s).key, '存档保持实际任职身份');
      s = restored; row.saves++;
    }
    if (s.date.m === 12) row.years.push({ year: s.date.y, lv: s.lv, health: s.attrs.health,
      cash: s.money, netAssets: A.total(s), projects: projects.size });
    const monthBefore = s.stats.months;
    E.nextMonth(s);
    eq(s.stats.months, monthBefore + 1, '每次推进恰好一个月');
    pending();
  }
  ok(s.over, '真实职业生涯必须自然到达终局');
  audit();
  const final = JSON.stringify(s); E.nextMonth(s);
  eq(JSON.stringify(s), final, '终局后推进不再改变状态');
  row.months = s.stats.months; row.projects = projects.size; row.punishments = s.punish.length;
  row.systems = [...visited]; row.ending = s.over.reason; row.age = s.age; row.lv = s.lv;
  row.netAssets = A.total(s); row.cash = s.money;
  row.exposure = exposure.report();
  results.push(row);
  console.log(JSON.stringify({ seed, mode, months: row.months, events: row.events, moves: row.moves,
    maxLv: row.maxLv, projects: row.projects, reviews: row.reviews, ending: row.ending }));
}
if (!requestedSeeds.size) {
eq([...seenSystems].sort(), ['disc', 'gov', 'legal', 'npc', 'party'], '完整生涯覆盖五个任职系统');
ok(results.some(r => r.projects > 0), '真实办理产生项目');
ok(results.some(r => r.projectStarts > 0 && r.projectStages > 0), '真实批准立项后推进项目链阶段');
ok(results.some(r => r.followups > 0), '真实办理产生后续');
ok(results.some(r => r.purchases > 0), '真实职业收入可用于购房');
ok(results.some(r => r.marriages > 0 && r.children > 0), '真实推进完成结婚及生育');
ok(results.some(r => r.ending === 'retire'), '包含实际到龄退休的完整生涯');
ok(results.some(r => r.ending !== 'retire'), '包含实际负面终局的完整生涯');
}
/* 健康归零出局（2.5 结局第 3 档「鞠躬尽瘁」触发口，2026-12-15 用户裁定加回）：
 * 健康被保护线夹在 healthMin(10) 且玩家不休整 → 下月开局结束本局。 */
{
  const hs = E.newRun(880001, {}); ST.svc.entry.accept(hs);
  hs.attrs.health = ST.cfg.settle.guard.healthMin;   // 病倒边缘（保护线兜底值）
  const h0 = hs.stats.months;
  E.nextMonth(hs);
  eq(hs.over && hs.over.reason, 'health', '健康在保护线且不休整 → 下月开局即健康归零出局');
  eq(hs.over && hs.over.ending && hs.over.ending.key, 'exhausted', '健康归零落「鞠躬尽瘁」档');
  ok(hs.over.ending && hs.over.ending.name && hs.over.ending.phrase, '结局档带 UI 文案');
  const final = JSON.stringify(hs); E.nextMonth(hs);
  eq(JSON.stringify(hs), final, '健康出局后推进不再改变状态');
  const hs2 = E.newRun(880001, {}); ST.svc.entry.accept(hs2);
  hs2.attrs.health = ST.cfg.settle.guard.healthMin + 1;
  E.nextMonth(hs2);
  eq(hs2.over, null, '健康高于保护线一月不触发（差一档不误判）');
}
const report = { checks, loadedScripts: loaded.count, cases: results,
  totalMonths: results.reduce((n, r) => n + r.months, 0), totalEvents: results.reduce((n, r) => n + r.events, 0) };
if (process.env.SHITU_CAREER_REPORT) fs.writeFileSync(process.env.SHITU_CAREER_REPORT, JSON.stringify(report, null, 2));
console.log(checks + '/' + checks + ' PASS：' + report.cases.length + '局真实完整职业生涯（' + report.totalMonths + '个月，' +
  report.totalEvents + '件实际办理）');
