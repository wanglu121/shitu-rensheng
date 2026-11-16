/* 主题族真实曝光仿真：多月 monthly() 抽卡，统计 theme 族被抽到的频率 */
'use strict';
const ST = require('./_loadbrowser.js')().ST;
const E = ST.rt.engine, G = ST.svc.gen, I = ST.svc.inst;
const BUDGET = { town: 1, county: 40, city: 400, province: 20000, national: 200000 };
function mk(name, band, kind, title, dept, lv) {
  const s = E.newRun(20261116, {});
  s.lv = lv; s.date = { y: 1, m: 1 };
  s.post = { band, kind, title, deptName: dept, sys: 'gov', core: 0.7, base: title,
             org: { band, top: dept } };
  s.panels = s.panels || {}; s.panels.budget = BUDGET[band];
  s.pay = s.pay || {}; s.pay.region = 'T2';
  return s;
}
const PROF = [
  mk('科员', 'county', 'staff', '科员', '随云县教育局', 1),
  mk('局长', 'county', 'chief', '局长', '随云县教育局', 5),
  mk('副省长', 'province', 'deputy', '副省长', '岳湾省人民政府', 8)
];
const THEME_IDS = new Set(['xsys.L3.a', 'xsys.B3.a', 'xsys.M3.a', 'xsys.G1.a', 'xsys.R1.a']);
const MONTHS = 60;
PROF.forEach((s, pi) => {
  let total = 0, theme = 0, themeByMonth = 0;
  const seen = {};
  for (let m = 0; m < MONTHS; m++) {
    s.date = { y: Math.floor(m / 12) + 1, m: (m % 12) + 1 };
    let me;
    try { me = G.monthly(s); } catch (e) { console.log('  monthly 异常', e.message); break; }
    if (!me || !me.items) continue;
    me.items.forEach(it => {
      const tid = it.tplId || (it.tpl && it.tpl.id);
      total++;
      seen[tid] = (seen[tid] || 0) + 1;
      if (THEME_IDS.has(tid)) theme++;
    });
  }
  const pct = total ? (theme / total * 100).toFixed(2) : '0';
  console.log(`  ${['科员','局长','副省长'][pi]}：${MONTHS}月 共 ${total} 件事，主题族 ${theme} 件 (${pct}%)，主题族露面月份约 ${theme} 次`);
  const themeSeen = Object.keys(seen).filter(id => THEME_IDS.has(id));
  console.log(`      露面主题族：${themeSeen.length ? themeSeen.map(id=>id+'×'+seen[id]).join(', ') : '无'}`);
});
