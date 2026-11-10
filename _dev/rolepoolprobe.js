/* 角色位×条线 池厚探测：各线各角色位的 pickable 池大小（P 格是怀疑对象） */
const ST = require('./_loadbrowser.js')().ST;
const I = ST.svc.inst;
const lines = [...new Set(ST.content.templates.map(t => t.line))].sort();
let worst = [];
for (const L of lines) {
  for (const role of ['C', 'D', 'E', 'M', 'P']) {
    const s = { post: { band: 'county', deptName: L + '局', core: 0.7, line: L }, worldAxis: { flavor: 'plains', cause: 'policy' }, pay: { region: 'T2' }, lv: role === 'P' ? 11 : role === 'M' ? 9 : role === 'E' ? 8 : role === 'D' ? 5 : 2 };
    // 直接数模板（不经 gate，gate 依赖真实 lv 结构，这里看角色位覆盖）
    const n = ST.content.templates.filter(t => (t.line === L || t.line === 'xsys') && (t.roles || []).indexOf(role) >= 0).length;
    if (n < 6) worst.push(L + '.' + role + '=' + n);
  }
}
console.log('池<6 的 线.角色位（含xsys白名单）：');
console.log(worst.join(' ') || '无');
