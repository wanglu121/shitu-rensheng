// ============================================================
// 3.5.5 事件生成引擎 —— 按原文公式实现 + 对照实验（性能优化版）
//   优化点：按 rankGate 分桶、蓄水池抽样取 6 件、避免全量排序
// ============================================================
const P = 6;
const C = 3;
const R = 1.6;
const THETA = P * 2;
const TARGET = Math.round(P * 3 * R);

const RANKS = [
  { i: 0,  name: '科员',      Lmin: 1, p: 0.50, retire: 60 },
  { i: 1,  name: '主任科员',  Lmin: 2, p: 0.40, retire: 60 },
  { i: 2,  name: '副科长',    Lmin: 3, p: 0.30, retire: 60 },
  { i: 3,  name: '科长',      Lmin: 4, p: 0.30, retire: 60 },
  { i: 4,  name: '副处长',    Lmin: 4, p: 0.20, retire: 60 },
  { i: 5,  name: '处长',      Lmin: 6, p: 0.20, retire: 60 },
  { i: 6,  name: '副厅长',    Lmin: 4, p: 0.12, retire: 60 },
  { i: 7,  name: '厅长',      Lmin: 3, p: 0.12, retire: 60 },
  { i: 8,  name: '副省长',    Lmin: 3, p: 0.08, retire: 63 },
  { i: 9,  name: '省长',      Lmin: 3, p: 0.08, retire: 65 },
  { i: 10, name: '副国家级',  Lmin: 5, p: 0.02, retire: 70 },
  { i: 11, name: '正国家级',  Lmin: 99, p: 0.00, retire: 75 },
];

function stageMonths(rank, ageYears) {
  const Lmin = rank.Lmin * 12;
  const expect = Lmin + ((1 - rank.p) / rank.p) * 12;
  const cap = Math.max(0, (rank.retire - ageYears) * 12);
  return Math.max(0, Math.min(expect, cap));
}
function needCount(rank, ageYears, basis) {
  // basis = 'P'（文档字面：按每月推送6件）| 'C'（按每月实际消耗3件）
  const rate = basis === 'C' ? C : P;
  return Math.ceil(stageMonths(rank, ageYears) * rate * R);
}

function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

// ============================================================
// genMode: 'spec'（文档字面）| 'push'（修正补足判据）| 'lazy'（按需投放）
// ============================================================
function simulate(opts = {}) {
  const {
    genMode = 'spec',
    purgeOnPromote = false,
    tplCount = 20,
    seed = 1,
    deptChangeMonths = 0,   // >0 时按此周期触发「任期届满强制调动→调部门净化」
  } = opts;
  const rng = mulberry32(seed);

  let rankIdx = 0;
  let ageMonths = 22 * 12;
  let monthsInRank = 0;
  let monthsInDept = 0;

  // 事件池按 rankGate 分桶：buckets[g] = 事件数组
  const buckets = Array.from({ length: 12 }, () => []);
  let poolSize = 0;

  const st = {
    totalGen: 0, totalResolved: 0, maxPool: 0,
    nodeGen: 0, topupGen: 0, topupFires: 0,
    promotions: 0, months: 0, deptChanges: 0,
    perTplUse: new Array(tplCount).fill(0),
    collisions: 0, drawMonths: 0,
  };
  let uid = 0;

  function addEvents(n, rankGate) {
    const b = buckets[rankGate];
    for (let k = 0; k < n; k++) {
      const tpl = (rng() * tplCount) | 0;
      b.push({ id: ++uid, tpl });
      st.perTplUse[tpl]++;
    }
    poolSize += n;
    st.totalGen += n;
  }

  function pushableCount() {
    let s = 0;
    for (let g = 0; g <= rankIdx; g++) s += buckets[g].length;
    return s;
  }

  // 从 g<=rankIdx 桶中蓄水池抽 P 件，尽量不同模板
  function drawP() {
    const picked = [];
    const usedTpl = new Set();
    let seen = 0;
    for (let g = 0; g <= rankIdx; g++) {
      const b = buckets[g];
      for (let j = 0; j < b.length; j++) {
        seen++;
        const e = b[j];
        if (usedTpl.has(e.tpl)) continue;
        if (picked.length < P) {
          picked.push(e); usedTpl.add(e.tpl);
        } else {
          // 蓄水池替换
          const r = (rng() * seen) | 0;
          if (r < P) {
            const old = picked[r];
            picked[r] = e;
            usedTpl.delete(old.tpl);
            usedTpl.add(e.tpl);
          }
        }
      }
    }
    return picked;
  }

  function removeIds(idSet) {
    for (let g = 0; g <= 11; g++) {
      const b = buckets[g];
      if (!b.length) continue;
      const keep = b.filter(e => !idSet.has(e.id));
      poolSize -= (b.length - keep.length);
      buckets[g] = keep;
    }
  }

  // 节点①
  const N0 = needCount(RANKS[0], 22, genMode === 'cap' ? 'C' : 'P');
  const first = genMode === 'lazy' ? Math.min(N0, TARGET) : N0;
  addEvents(first, 0); st.nodeGen += first;

  const MAX_MONTHS = 12 * 60;
  for (let m = 0; m < MAX_MONTHS; m++) {
    const rank = RANKS[rankIdx];
    if (ageMonths / 12 >= rank.retire) break;
    st.months++;

    // 月初补足
    const pushable = pushableCount();
    if (pushable < THETA) {
      const basis = (genMode === 'spec') ? poolSize : pushable;
      const need = Math.max(0, TARGET - basis);
      if (need > 0) { addEvents(need, rank.i); st.topupGen += need; st.topupFires++; }
    }

    // 抽 6 件 → 处理 3 件
    const drawn = drawP();
    if (drawn.length >= 2) {
      st.drawMonths++;
      if (new Set(drawn.map(e => e.tpl)).size < drawn.length) st.collisions++;
    }
    const ids = new Set(drawn.slice(0, C).map(e => e.id));
    removeIds(ids);
    st.totalResolved += Math.min(C, drawn.length);

    if (poolSize > st.maxPool) st.maxPool = poolSize;

    ageMonths++; monthsInRank++; monthsInDept++;

    // 任期届满强制调动：调部门 → 净化事件池（3.5.5③ / 6.2）
    if (deptChangeMonths > 0 && monthsInDept >= deptChangeMonths) {
      monthsInDept = 0;
      st.deptChanges++;
      // 净化：旧部门事件一律清除、不再回填
      for (let g = 0; g <= 11; g++) { poolSize -= buckets[g].length; buckets[g] = []; }
      addEvents(TARGET, rankIdx);   // 按新部门补满
    }

    if (ageMonths % 12 === 0 && monthsInRank >= rank.Lmin * 12 && rank.i < 11) {
      if (rng() < rank.p) {
        rankIdx++; monthsInRank = 0; st.promotions++;
        const nr = RANKS[rankIdx];
        if (genMode !== 'lazy') {
          const N = needCount(nr, ageMonths / 12, genMode === 'cap' ? 'C' : 'P');
          addEvents(N, nr.i); st.nodeGen += N;
        } else {
          const need = Math.max(0, TARGET - poolSize);
          if (need > 0) { addEvents(need, nr.i); st.nodeGen += need; }
        }
        if (purgeOnPromote) {
          for (let g = 0; g <= 11; g++) {
            if (g < rankIdx - 1) { poolSize -= buckets[g].length; buckets[g] = []; }
          }
        }
      }
    }
  }

  st.endAge = Math.floor(ageMonths / 12);
  st.finalPool = poolSize;
  st.saveBytes = 2048 + poolSize * 180;
  st.collisionRate = st.drawMonths ? st.collisions / st.drawMonths : 0;
  st.avgInstancesPerTpl = st.totalGen / tplCount;
  return st;
}

module.exports = {
  P, C, R, THETA, TARGET, RANKS,
  stageMonths, needCount, simulate, mulberry32,
};
