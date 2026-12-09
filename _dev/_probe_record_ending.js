'use strict';
/* ============================================================================
 * _dev/_probe_record_ending.js —— 结局读档案探针（2026-12-09 M1-2）
 * 守真源 REDESIGN「ending.js 输入切换为档案读数」+ DESIGN-PERSON「档案就是结局」：
 *   A. 开局锚点：newRun 记 repBase（出身覆盖后），档案口碑锚点正确
 *   B. 同量纲：reputation = repBase + lifetime(rep)，与 attrs.rep 同量纲、阈值可达
 *   C. 档案驱动：同开局、不同账本 → 不同结局（一生写下的东西说话）
 *   D. 出身/老档：老档无 repBase 回退 attrs.rep，行为不变
 * 只读，不改存档。跑：node _dev/_probe_record_ending.js
 * ========================================================================== */
var ST = require('./_loadbrowser.js')().ST;
var E = ST.rt.engine, R = ST.svc.record, AP = ST.svc.apply, bad = 0;
function chk(c, m) { if (!c) { console.log('  FAIL ' + m); bad++; } else console.log('  OK   ' + m); }

console.log('[A] 开局锚点');
var s = E.newRun(777, {});
chk(typeof s.record.repBase === 'number', '新档记 repBase=' + s.record.repBase);
chk(s.record.repBase === s.attrs.rep, '锚点取出身覆盖后的 attrs.rep');
chk(R.reputation(s) === s.record.repBase, '开局账本为空 → 档案口碑==锚点');

console.log('[B] 同量纲与阈值可达');
var b = E.newRun(777, {});
AP.delta(b, { rep: 3 }, { source: 'bureau', tier: 'good' });
chk(R.reputation(b) > b.record.repBase, '账本加分 → 档案口碑上升');
chk(R.reputation(b) >= 0 && R.reputation(b) <= 100, '档案口碑夹在 0~100 同量纲');
/* 终身累计足够高时，省部级可达"青史留名"(≥85) */
var hi = E.newRun(777, {}); hi.lv = 10;
hi.record.ledger.push({ at: 1, lens: 'local', attr: 'rep', delta: 40, y: 1, m: 1, source: '测试' });
chk(R.reputation(hi) >= 85, '高口碑档案可达 reputatio≥85（阈值未被量纲破坏）');

console.log('[C] 结局由档案驱动');
var a = E.newRun(777, {}); a.lv = 10;
var before = E.endingFor(a).key;
a.record.ledger.push({ at: 1, lens: 'local', attr: 'rep', delta: 30, y: 1, m: 1, source: '测试' });
var after = E.endingFor(a).key;
chk(before !== after, '同为省部级：账本加分改变结局（' + before + '→' + after + '）');
chk(after === 'renowned', '档案口碑≥85 → 青史留名');
/* 处分仍优先于口碑（真源七档自上而下） */
var d = E.newRun(777, {}); d.lv = 10;
d.punish = [{ key: 'demerit' }];
d.record.ledger.push({ at: 1, lens: 'local', attr: 'rep', delta: 40, y: 1, m: 1, source: '测试' });
chk(E.endingFor(d).key === 'thin', '记过处分仍压过高口碑 → 履薄而终（档位顺序未破）');

console.log('[D] 老档兼容');
var old = E.newRun(777, {});
delete old.record.repBase;
chk(R.reputation(old) === old.attrs.rep, '老档无 repBase → 回退 attrs.rep（行为不变）');
var snap = JSON.parse(JSON.stringify(s));
chk(typeof snap.record.repBase === 'number', '存档往返保留 repBase 锚点');

console.log(bad ? 'RECORD ENDING PROBE FAIL ' + bad : 'RECORD ENDING PROBE PASS');
process.exit(bad ? 1 : 0);
