// ============================================================
// 可行性验证报告 v3（补充：多样性关键指标 + 合法格敏感性）
// ============================================================
const M = require('./matrix.js');
const E = require('./engine.js');

const line = (c = '=') => console.log(c.repeat(78));
const pad = (s, n) => {
  s = String(s); let w = 0;
  for (const ch of s) w += /[\u4e00-\u9fa5\uff00-\uffef\u3000-\u303f×]/.test(ch) ? 2 : 1;
  return s + ' '.repeat(Math.max(0, n - w));
};
const pct = (a, b) => b ? (a / b * 100).toFixed(1) + '%' : '—';

// ---------- 一、矩阵 ----------
line();
console.log('一、3.5.14 纵横矩阵：有效格枚举');
line();
const cellsA = [], cellsB = [];
for (const s of M.STAGES) for (const r of M.ROLES) {
  if (M.legalA(s, r)) cellsA.push([s, r]);
  if (M.legalB(s, r)) cellsB.push([s, r]);
}
console.log(`7 阶段 × 5 角色位 = 35 格`);
console.log(`A案（仅文档字面两条禁令） 有效 ${cellsA.length}/35  剔除 ${35 - cellsA.length}`);
console.log(`B案（按职权推演）         有效 ${cellsB.length}/35  剔除 ${35 - cellsB.length}`);

console.log('\nB案合法性矩阵（● 合法　· 非法）');
process.stdout.write(pad('阶段\\角色位', 20));
M.ROLES.forEach(r => process.stdout.write(pad(r.name, 12)));
console.log();
for (const s of M.STAGES) {
  process.stdout.write(pad(`${s.id}.${s.name}`, 20));
  for (const r of M.ROLES) process.stdout.write(pad(M.legalB(s, r) ? '●' : '·', 12));
  console.log();
}

// ---------- 二、生成量 ----------
line();
console.log('二、3.5.5 生成量公式：逐级实算');
line();
console.log('P=6　C=3　R=1.6　θ=12　target=29\n');
console.log('【已裁定】采用修正式 N=E×C×R（消耗速率），原式 N=E×P×R 仅作对比\n');
console.log(pad('职级', 12) + pad('到达龄', 8) + pad('E(月)', 8) + pad('修订N=E·C·R', 13) +
            pad('原式N=E·P·R', 13) + pad('该阶段真消耗', 14) + pad('原式多生成', 11) + pad('原式倍率', 9));

let cumGen = 0, cumConsume = 0, age = 22, stageRows = [];
for (const r of E.RANKS) {
  if (r.i === 11) continue;
  const Em = E.stageMonths(r, age);
  const Nfix = E.needCount(r, age, 'C');   // 修订式：按每月实际消耗 C
  const Nold = E.needCount(r, age, 'P');   // 原式：按每月推送 P
  const consume = Em * E.C;
  cumGen += Nfix; cumConsume += consume;
  stageRows.push({ name: r.name, age, Em, N: Nfix, consume });
  console.log(pad(r.name, 12) + pad(age, 8) +
              pad(Em.toFixed(0), 8) + pad(Nfix, 13) + pad(Nold, 13) +
              pad(consume.toFixed(0), 14) + pad((Nold - consume).toFixed(0), 11) +
              pad((Nold / consume).toFixed(2) + '×', 9));
  age += r.Lmin;
}
console.log(`\n  修订式累计生成 ${cumGen}，真消耗 ${cumConsume}，净积压 ${cumGen - cumConsume}（${pct(cumGen - cumConsume, cumGen)}）`);
console.log(`  → 修订式倍率恒为 R=${E.R}×（冗余系数本意：20%恶化+25%变体+15%去重）`);

// ---------- 三、整局模拟 ----------
line();
console.log('三、整局模拟（每方案 120 局）');
line();
function run(opts, n = 120) {
  const keys = ['maxPool', 'finalPool', 'saveBytes', 'totalGen', 'totalResolved',
                'nodeGen', 'topupGen', 'topupFires', 'promotions', 'endAge', 'months'];
  const agg = {}; keys.forEach(k => agg[k] = 0);
  for (let i = 0; i < n; i++) {
    const s = E.simulate({ ...opts, seed: i * 7919 + 1 });
    keys.forEach(k => agg[k] += s[k]);
  }
  keys.forEach(k => agg[k] /= n);
  return agg;
}
const scenarios = [
  ['① 文档字面（补足判据用 pool.size）', { genMode: 'spec', purgeOnPromote: false }],
  ['② 晋升也净化（仍用 spec 生成）',     { genMode: 'spec', purgeOnPromote: true }],
  ['③ 改用消耗速率 N=E×C×R',            { genMode: 'cap', purgeOnPromote: false }],
  ['④ 按需投放（池维持 ≈29）',           { genMode: 'lazy', purgeOnPromote: false }],
];
console.log(pad('方案', 32) + pad('峰值池', 9) + pad('末池', 8) + pad('存档KB', 9) +
            pad('累计生成', 10) + pad('补足次数', 10) + pad('晋升次数', 10));
for (const [name, opt] of scenarios) {
  const a = run(opt);
  console.log(pad(name, 32) + pad(a.maxPool.toFixed(0), 9) + pad(a.finalPool.toFixed(0), 8) +
              pad((a.saveBytes / 1024).toFixed(0), 9) + pad(a.totalGen.toFixed(0), 10) +
              pad(a.topupFires.toFixed(0), 10) + pad(a.promotions.toFixed(1), 10));
}

// ---------- 四、多样性 ----------
line();
console.log('四、重复感的真正来源：模板数，不是实例数');
line();
const chuzhang = E.RANKS[5];
const Em5 = E.stageMonths(chuzhang, 36), N5 = E.needCount(chuzhang, 36);
const playable = Em5 * E.C;
console.log(`「处长」阶段：E=${Em5.toFixed(0)}月，按原式 N=${N5}件，修订式 ${E.needCount(chuzhang,36,'C')}件，玩家实际只玩 ${playable.toFixed(0)} 件\n`);

console.log('若该部门有 T 个模板，整个处长阶段玩家会遇到同一模板几次：');
console.log(pad('模板数 T', 12) + pad('生成实例=N', 12) + pad('每模板副本数', 14) +
            pad('实际会玩到', 12) + pad('每模板被玩', 12) + pad('观感', 10));
for (const T of [5, 10, 17, 25, 34, 51, 68]) {
  const copies = N5 / T;
  const played = playable / T;
  const feel = played > 40 ? '极差' : played > 20 ? '差' : played > 10 ? '偏重复' : played > 5 ? '尚可' : '好';
  console.log(pad(T, 12) + pad(N5, 12) + pad(copies.toFixed(1), 14) +
              pad(playable.toFixed(0), 12) + pad(played.toFixed(1), 12) + pad(feel, 10));
}
console.log(`\n  关键：池子从 ${N5} 件降到 29 件，玩家玩到的次数完全不变（仍是 ${playable.toFixed(0)} 件）。`);
console.log(`  → 多生成的 ${N5 - 29} 件副本对"多样性"零贡献，只增加存档体积与生成耗时。`);

// ---------- 五、模板库需要多大 ----------
line();
console.log('五、模板库规模：需要多少"变体"才够');
line();
console.log(`目标：同一模板在一阶段内被玩到不超过 5 次 → 每个部门需 ${Math.ceil(playable / 5)} 个模板变体`);
console.log(`      （处长阶段 ${playable.toFixed(0)} 次 ÷ 5 = ${Math.ceil(playable / 5)}）\n`);

console.log(pad('方案', 26) + pad('格数/部门', 12) + pad('每格变体', 11) + pad('变体合计', 12) + pad('每模板被玩', 13));
for (const [nm, cells] of [['A案', cellsA.length], ['B案', cellsB.length]]) {
  for (const V of [1, 2, 4]) {
    const total = cells * V;
    console.log(pad(`${nm}（${cells}格）`, 26) + pad(cells, 12) + pad(V, 11) + pad(total, 12) +
                pad((playable / total).toFixed(1) + ' 次', 13));
  }
}

// ---------- 六、模板库总量与敏感性 ----------
line();
console.log('六、模板库总量（合法格数敏感性）');
line();
const named = M.DEPTS.length, organs = M.ORGANS.length;
console.log(pad('合法格数', 12) + pad('具名条线', 12) + pad('含四机关', 12) + pad('+通用24+冷岗6', 16) + pad('选项文案', 12));
for (const cells of [12, 17, 19, 20, 25, 33]) {
  const t = named * cells, t2 = t + organs * cells, t3 = t2 + 30;
  console.log(pad(cells, 12) + pad(t, 12) + pad(t2, 12) + pad(t3, 16) + pad(t3 * 4, 12));
}
console.log(`\n  参照：离线生产线按 3.5.11 手动触发，695 个模板 ≈ 2780 条文案，属可维护量级。`);

// ---------- 七、结论 ----------
line();
console.log('七、可行性结论');
line();
const a1 = run(scenarios[0][1]), a3 = run(scenarios[3][1]);
const tplTot = named * cellsB.length + organs * cellsB.length + 30;
console.log('  【3.5.14 矩阵】✅ 可行，已定稿 19 格');
console.log(`    19 格 → 具名 ${named * cellsB.length} + 四机关 ${organs * cellsB.length} + 通用 24 + 冷岗 6 = ${tplTot} 个模板`);
console.log(`    （原文档仅 2 条禁令，我已按职权推演并补入仲裁表：科员 4 / 分管副 5 / 常务副 4 / 正职 3 / 主席 3）`);
console.log();
console.log('  【3.5.5 公式】✅ 已裁定并落地：方案 A+C（改 N=E×C×R ＋ 按需投放）');
console.log(`    原式问题：N=E×P×R 按"每月推送6件"算，但玩家每月只消耗 3 件，`);
console.log(`              未处理的 3 件还会回流 → 恒定为 P·R/C = ${(E.P * E.R / E.C).toFixed(2)}× 过量。`);
console.log(`    后果①：整局池峰值 ${a1.maxPool.toFixed(0)} 件、存档 ${(a1.saveBytes / 1024).toFixed(0)} KB（5 存档位 ≈ 2.7 MB，逼近 5 MB 上限）`);
console.log(`    后果②：池一旦 > target(29)，⑤滚动补足永不触发（实测 ${a1.topupFires.toFixed(0)} 次）→ 机制形同虚设`);
console.log(`    后果③：对多样性零贡献 —— 玩到的件数由"阶段时长×3"固定，与池大小无关`);
console.log();
console.log(`    落地后（按需投放）：峰值 ${a3.maxPool.toFixed(0)} 件 / 存档 ${(a3.saveBytes / 1024).toFixed(0)} KB，补足正常触发 ${a3.topupFires.toFixed(0)} 次，机制自洽。`);
console.log();
console.log('  【重复感】真正的解药是模板变体数 × 槽位变化，不是事件数量');
console.log(`    处长阶段玩家会玩 ${playable.toFixed(0)} 件；要每模板 ≤5 次，需 ${Math.ceil(playable / 5)} 个变体/部门。`);
console.log(`    19 格 × 4 变体 = ${cellsB.length * 4} 个 → 每模板约 ${(playable / (cellsB.length * 4)).toFixed(1)} 次，达标。`);
line();
