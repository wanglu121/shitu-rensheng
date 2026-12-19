/* ============================================================================
 * _dev/_probe_vm_career.js —— M2 履历页 vm 投影探针（headless）
 * ----------------------------------------------------------------------------
 * 验 VM.vm.career(S)：任职文书流 + 考核评级史 + 奖惩记录。
 * 覆盖：空盘不炸 / 任职区间与现职标记 / 考核评级带中文档位名 /
 *       处分只出现一次（分区口径，防文书流与奖惩区重复）/ 倒序排序 /
 *       人事节点独立归类 / 边界 null。
 * ========================================================================== */
'use strict';
var ST = require('./_loadbrowser.js')().ST;
var VM = ST.view.vm;
var E = ST.rt.engine, R = ST.svc.record, PUN = ST.svc.punish, PERF = ST.svc.perf;

var bad = 0;
function chk(ok, msg) {
  console.log((ok ? '  PASS  ' : '  FAIL  ') + msg);
  if (!ok) bad++;
}

console.log('[A] 边界：空 state / null');
chk(VM.career(null) === null, 'career(null) 返回 null 不抛错');
var s0 = E.newRun(2026, {});
var c0 = VM.career(s0);
chk(!!c0, '开局投影不返回 null');
chk(c0.postCount === 1, '开局有一段任职（科员）：postCount=' + c0.postCount);
chk(c0.appraisalCount === 0 && c0.punishCount === 0 && c0.docCount === 0,
    '开局无考核/处分/文书记录');

console.log('[B] 任职区间：起止、现职标记、倒序');
var p0 = c0.posts[0];
chk(p0.current === true, '开局段标记为现职');
chk(p0.title === '科员' && p0.dept === '县委组织部', '岗位与部门如实：' + p0.title + '·' + p0.dept);
chk(p0.startY >= 1 && p0.startM >= 1 && p0.startM <= 12, '起始年月合法');
chk(typeof p0.years === 'number' && p0.years >= 0, '任职年数非负：' + p0.years);

/* 造两段历史任职：postHis 放两个**历史点**，当前岗位由 s.post 派生并合并成第三段。
 * 口径（record.career）：postHis 的点 + 当前 post 合并为连续区间，
 * 相邻同 title/dept/lv 合并；现职段带 current 标记。故现职恒为"科员"（开局岗位）。 */
var s1 = E.newRun(2026, {});
s1.postHis = [
  { y: 1, m: 1, lv: 0, band: 'county', kind: 'staff', title: '科员', dept: '县委组织部' },
  { y: 1, m: 3, lv: 0, band: 'county', kind: 'staff', title: '副主任科员', dept: '县政府办公室' }
];
var c1 = VM.career(s1);
chk(c1.postCount >= 2, '至少两段任职：' + c1.postCount);
chk(c1.posts[0].current === true, '第一段是现职（倒序后最前）');
chk(c1.posts[0].title === '科员', '现职沿用当前岗位：' + c1.posts[0].title);
chk(c1.posts.filter(function (p) { return p.current; }).length === 1,
    '只有一段标 current');
chk(c1.posts.some(function (p) { return p.title === '副主任科员'; }),
    '历史岗位保留在履历中');

console.log('[C] 考核评级史：band 中文档位名');
var s2 = E.newRun(2026, {});
R.annual(s2, { year: 1, kind: 'appraisal', score: 95, tier: 'excellent' });
R.annual(s2, { year: 2, kind: 'appraisal', score: 72, tier: 'good' });
R.annual(s2, { year: 3, kind: 'appraisal', score: 61, tier: 'pass' });
var c2 = VM.career(s2);
chk(c2.appraisalCount === 3, '三条年度考核：' + c2.appraisalCount);
chk(c2.appraisals[0].year === 3, '考核倒序（最近在前）：' + c2.appraisals[0].year);
chk(c2.appraisals[0].bandLabel === '合格', '档位中文名取自 perf.bandName：' + c2.appraisals[0].bandLabel);
chk(c2.appraisals[0].score === 61, '分数如实：' + c2.appraisals[0].score);
chk(c2.appraisals[1].bandLabel === '良好' && c2.appraisals[2].bandLabel === '优秀',
    '各年档位名正确');
chk(c2.appraisals.every(function (a) { return a.bandLabel !== 'excellent'; }),
    '英文键不外露为标签（bandLabel 必为中文或 —）');

console.log('[D] 人事节点独立归类（不进考核评级史）');
var s3 = E.newRun(2026, {});
R.annual(s3, { year: 4, kind: 'appraisal', score: 80, tier: 'good' });
R.annual(s3, { year: 4, kind: 'personnel', called: true, ok: true, tier: 'excellent' });
var c3 = VM.career(s3);
chk(c3.personnelCount === 1, '人事节点 1 条：' + c3.personnelCount);
chk(c3.appraisalCount === 1, '考核评级史仍只 1 条（人事节点未混入）：' + c3.appraisalCount);
chk(c3.personnel[0].called === true && c3.personnel[0].ok === true, '人事节点含 called/ok');
chk(c3.personnel[0].tierLabel === '优秀', '人事节点评级中文名：' + c3.personnel[0].tierLabel);

console.log('[E] 奖惩记录：结构化字段 + 处分期');
var s4 = E.newRun(2026, {});
s4.punish = [
  { key: 'warn', name: '警告', i: 1, y: 1, m: 3, periodYears: 1, endY: 2,
    released: false, demoted: false, fromReview: false, note: '第一次警告' },
  { key: 'major', name: '记大过', i: 3, y: 2, m: 5, periodYears: 3, endY: 5,
    released: true, demoted: true, fromReview: true, note: '审查期间记大过' }
];
var c4 = VM.career(s4);
chk(c4.punishCount === 2, '两条处分：' + c4.punishCount);
chk(c4.punishments[0].name === '记大过', '处分倒序（最近在前）：' + c4.punishments[0].name);
chk(c4.punishments[0].demoted === true, '降级标记如实');
chk(c4.punishments[0].fromReview === true, '审查引发标记如实');
chk(c4.punishments[0].released === true, '解除标记如实');
chk(c4.punishments[0].active === false, '已解除 → 非处分期内');
chk(c4.punishments[1].active === true, '未解除且未到期 → 处分期内');
chk(c4.punishActive === 1, '处分期内计数=1：' + c4.punishActive);
chk(c4.punishments[1].note === '第一次警告', '备注如实');

console.log('[F] 分区口径：处分不在文书流重复出现');
/* 模拟 punish.js 的落档行为：写 punish 的同时 push 一条 kind='处分' 的文书 */
var s5 = E.newRun(2026, {});
s5.punish = [{ key: 'demerit', name: '记过', i: 2, y: 1, m: 6, periodYears: 2,
  endY: 3, released: false, demoted: false, fromReview: false, note: '' }];
s5.docs = [
  { y: 1, m: 6, kind: '处分', title: '记过', summary: '' },
  { y: 1, m: 2, kind: '任免', title: '关于王二同志任职的通知', no: '组发〔1〕2号',
    org: '县委组织部', body: '任命王二为副主任科员' }
];
var c5 = VM.career(s5);
chk(c5.docCount === 1, '文书流只取任免类（处分文书被排除）：' + c5.docCount);
chk(c5.docs[0].kind === '任免', '文书流仅含任免：' + c5.docs[0].kind);
chk(c5.punishCount === 1, '处分只出现在奖惩区一次：' + c5.punishCount);
/* 交叉断言：同一条处分的名称既不在文书流、也不重复 */
var inDocs = c5.docs.filter(function (d) { return d.kind === '处分'; }).length;
chk(inDocs === 0, '文书流中处分条目数=0（无重复）');

console.log('[G] 排序：文书按年月倒序（非依赖 push 顺序）');
var s6 = E.newRun(2026, {});
s6.docs = [
  { y: 1, m: 1, kind: '任免', title: '甲' },
  { y: 3, m: 2, kind: '任免', title: '丙' },
  { y: 2, m: 5, kind: '任免', title: '乙' }
];
var c6 = VM.career(s6);
chk(c6.docs[0].title === '丙' && c6.docs[1].title === '乙' && c6.docs[2].title === '甲',
    '文书按年月倒序：' + c6.docs.map(function (d) { return d.title; }).join(','));
/* 处分同样按年月倒序 */
var s6b = E.newRun(2026, {});
s6b.punish = [
  { key: 'warn', name: '警告', i: 1, y: 1, m: 1, periodYears: 1, endY: 2, released: true },
  { key: 'demerit', name: '记过', i: 2, y: 3, m: 4, periodYears: 2, endY: 5, released: true }
];
var c6b = VM.career(s6b);
chk(c6b.punishments[0].name === '记过', '处分按年月倒序：' + c6b.punishments[0].name);

console.log('[H] 纯读：投影不破坏 state');
var s7 = E.newRun(2026, {});
R.annual(s7, { year: 1, kind: 'appraisal', score: 90, tier: 'excellent' });
var snap = JSON.stringify(s7.record);
VM.career(s7);
chk(!!s7.record, 'record 结构仍完整');
chk(JSON.stringify(s7.record.annual) === JSON.stringify(snap ? JSON.parse(snap).annual : []),
    '年度节点内容未被投影改动');

console.log('');
console.log(bad ? ('FAILED ' + bad) : 'ALL PASS');
process.exit(bad ? 1 : 0);
