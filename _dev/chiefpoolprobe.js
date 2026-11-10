/* 局长（chief→M 格）任期抽卡观感模拟：以 tax/tobacco/mca 三条最薄线为例 */
const ST = require('./_loadbrowser.js')().ST;
const P = ST.svc.pool;
for (const L of ['tax', 'tobacco', 'medins', 'edu']) {
  const s = { post: { band: 'county', deptName: L + '局', core: 0.7, line: L, kind: 'chief' }, worldAxis: { flavor: 'plains', cause: 'policy' }, pay: { region: 'T2' }, lv: 9, pool: {}, played: {}, lastSeen: {} };
  const pool = I0(s);
  function I0(st) { return P.pushable(st, undefined).length; }
  // 24 个月抽卡：记录 3 月窗口同模板最大出现与每月件数
  const hist = []; let dupMax = 0, short = 0;
  for (let m = 0; m < 24; m++) {
    const picks = P.draw(s, 6, undefined);
    short += picks.length < 6 ? 1 : 0;
    hist.push(picks.map(t => t.id));
    const win = hist.slice(-3).flat();
    const cnt = {}; win.forEach(x => cnt[x] = (cnt[x] || 0) + 1);
    dupMax = Math.max(dupMax, ...Object.values(cnt));
  }
  console.log(L + '局长: 可推池 ' + pool + ' 条, 24月中<6件的月份 ' + short + ', 3月窗口同模板最大 ' + dupMax);
}
