'use strict';
/* ============================================================================
 * _dev/_probe_multimatter.js —— 多 Matter 共存探针（2026-12-08 批次3）
 * 守"一条链先跑通→再铺开"后，8 条链并存的正确性：
 *   A. 全链注册：8 条 Matter 都声明合法、ref 模板存在
 *   B. 卡数不破：8 链同时活跃时卡数仍恒 8（突发通道 9 除外）
 *   C. 单链可体验：每条链单独 begin 时，4 个 seed 内至少投出过切面
 *   D. 结算归属：Matter 卡 consequence 按自身关注方算、poor 全负
 *   E. 存档往返：活跃链 matterState 保留
 * 只读，不改存档。跑：node _dev/_probe_multimatter.js
 * ========================================================================== */
var ST = require('./_loadbrowser.js')().ST;
var E = ST.rt.engine, G = ST.svc.gen, M = ST.svc.matter, bad = 0;
function chk(c, m) { if (!c) { console.log('  FAIL ' + m); bad++; } else console.log('  OK   ' + m); }
var IDS = M.order.slice();

console.log('[A] 全链注册');
/* 断言改为动态：M1 #5 起新增 land/meeting 两条链（共 10 条），硬编码 8 会假失败。 */
chk(IDS.length >= 8, '注册表含 ' + IDS.length + ' 条 Matter（≥8）：' + IDS.join(','));
chk(M.check().length === 0, IDS.length + ' 条声明校验全绿');
var missingRef = [];
IDS.forEach(function (id) {
  var def = M.matters[id];
  Object.keys(def.slices).forEach(function (k) {
    var ref = def.slices[k].ref;
    if (!ST.content.templates.some(function (t) { return t.id === ref; })) missingRef.push(id + ':' + ref);
  });
});
chk(missingRef.length === 0, '所有切片 ref 模板存在' + (missingRef.length ? '（缺 ' + missingRef.join(',') + '）' : ''));

console.log('[B] 全链同时活跃不破卡数');
var badCard = 0;
var s = E.newRun(777, {});
IDS.forEach(function (id) { M.begin(s, id); });
for (var i = 0; i < 36; i++) {
  E.nextMonth(s);
  var n = G.instances(s).length;
  if (n !== 8 && n !== 9) badCard++;   /* 9 = 突发独立通道，既有设计 */
}
chk(badCard === 0, '36 月卡数始终 8/9（Matter 不破坏 G.SLOTS）');

console.log('[C] 每条链单独场景可体验');
var LINE_DEPT = {
  housing: '住建局', natres: '自然资源局', transport: '交通局', agri: '农业农村局',
  mca: '民政局', hrss: '人社局', edu: '教育局', health: '卫生健康局', medins: '医保局',
  mee: '生态环境局', mem: '应急管理局', miit: '工信局', commerce: '商务局', samr: '市场监管局',
  culture: '文旅局', tax: '税务局', audit: '审计局', justice: '司法局',
  org: '组织部', court: '法院', superv: '纪律检查委员会', npc: '民众代表大会',
  proc: '检察院', prop: '宣传部', polaff: '政法委员会'
};
function deptForLine(ln) {
  var DP = ST.cfg.deptprofiles, cand = [];
  if (LINE_DEPT[ln]) cand.push(LINE_DEPT[ln]);
  if (DP && DP._byId && DP._byId[ln] && DP._byId[ln].depts) cand = cand.concat(DP._byId[ln].depts);
  for (var i = 0; i < cand.length; i++) {
    if (DP && DP.byDept(cand[i]) === ln) return cand[i];
  }
  return cand[0] || null;
}
IDS.forEach(function (id) {
  var hit = 0;
  [777, 1234, 42, 9999].forEach(function (seed) {
    var sx = E.newRun(seed, {});
    /* M4 条线专属主题（声明了 def.line）：合理业务场景为本条线政府部门岗位。
     * 非本条线/非 gov 岗位不出片的硬闸由 _probe_m4_line_guard.js 专项守卫。 */
    var defM = M.matters[id] || {};
    if (defM.line) {
      sx.post.deptName = deptForLine(defM.line) || sx.post.deptName;
      sx.post.band = 'county';
      sx.post.kind = 'staff';
      sx.post.title = '科员';
      sx.post.sys = 'gov';
      delete sx.post.org;
      if (seed === 777) {
        chk(ST.svc.inst.lineOf(sx) === defM.line && ST.svc.inst.sysClsOf(sx) === (defM.sysCls || 'gov'),
            id + ' 单链测试岗位自检 line/sysCls 匹配（不空转）');
      }
    }
    M.begin(sx, id);
    for (var k = 0; k < 24; k++) {
      E.nextMonth(sx);
      if (sx.monthEvents.items.some(function (x) { return x.matter && x.matter.matterId === id; })) hit++;
      if (!sx.matterState[id]) break;
    }
  });
  chk(hit > 0, id + ' 单链场景 4 seed 内可投出（合计 ' + hit + ' 次）');
});

console.log('[D] 结算归属到各自关注方');
var s2 = E.newRun(777, {});
M.begin(s2, 'criminal-cycle');
var got = 0, badCq = 0;
for (var m = 0; m < 36; m++) {
  E.nextMonth(s2);
  var mt = s2.monthEvents.items.filter(function (x) { return x.matter; })[0];
  if (!mt) continue;
  var ins = G.byUid(s2, mt.uid), pi = 0;
  for (var j = 0; j < ins.opts.length; j++) if (ins.opts[j].tier === 'poor') { pi = j; break; }
  var rec = G.markDone(s2, mt.uid, pi);
  if (!rec.matterConsequence || !Object.keys(rec.matterConsequence).length) { badCq++; continue; }
  var vals = Object.keys(rec.matterConsequence).map(function (kk) { return rec.matterConsequence[kk]; });
  if (vals.some(function (v) { return v >= 0; })) badCq++;
  got++;
  if (got >= 2) break;
}
chk(got >= 2 && badCq === 0, '刑事链 poor 结算 consequence 为负且归属正确（' + got + ' 张）');

console.log('[E] 存档往返');
var s3 = E.newRun(4242, {});
IDS.forEach(function (id) { M.begin(s3, id); });
var snap = JSON.parse(JSON.stringify(s3));
chk(snap.matterState && Object.keys(snap.matterState).length === IDS.length,
  'matterState 往返保留 ' + IDS.length + ' 条活跃链');

console.log(bad ? 'MULTI-MATTER PROBE FAIL ' + bad : 'MULTI-MATTER PROBE PASS');
process.exit(bad ? 1 : 0);
