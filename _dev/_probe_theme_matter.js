'use strict';
/* ============================================================================
 * _dev/_probe_theme_matter.js —— M1 #5：theme-chain 三示范迁 Matter 探针
 * ----------------------------------------------------------------------------
 * 守四件事：
 *   A. 注册与 ref：land/meeting 合法、所有 slices.ref 指向真实模板
 *   B. 全阶段 × 全格位：每条新链每个阶段、五 role 位都能 sliceFor 取到切面（用户验收判据）
 *   C. 变体内容零重写：ref 指向的是带 variants 的 theme 模板，inst.build 能按格位解析
 *   D. 预算主题并入：budget-cycle 既有 lk.bud* 切面保留 + theme-chain-budget 切面增补
 * 只读，不改存档。跑：node _dev/_probe_theme_matter.js
 * ========================================================================== */
var ST = require('./_loadbrowser.js')().ST;
var M = ST.svc.matter, bad = 0;
function chk(c, m) { if (!c) { console.log('  FAIL ' + m); bad++; } else console.log('  OK   ' + m); }

var ROLES = ['C', 'D', 'E', 'M', 'P'];
var NEW = ['land-cycle', 'meeting-cycle'];

console.log('[A] 注册与 ref 完整性');
chk(M.matters['land-cycle'] && M.matters['meeting-cycle'], 'land/meeting 两条新 Matter 已注册');
chk(M.check().length === 0, '全注册表校验绿（含新链）');
var missing = [];
NEW.forEach(function (id) {
  Object.keys(M.matters[id].slices).forEach(function (k) {
    var ref = M.matters[id].slices[k].ref;
    if (!ST.content.templates.some(function (t) { return t.id === ref; })) missing.push(id + ':' + ref);
  });
});
chk(missing.length === 0, '新链所有 slice ref 模板真实存在' + (missing.length ? '（缺 ' + missing.join(',') + '）' : ''));

console.log('[B] 每阶段每格位可体验（×5 role × 全 stages）');
NEW.forEach(function (id) {
  var def = M.matters[id];
  var s = { seed: 1, date: { y: 1, m: 1 }, matterState: {}, post: {} };
  M.begin(s, id);
  var stageMiss = [];
  def.stages.forEach(function (stage) {
    s.matterState[id].stage = stage;
    var covered = ROLES.filter(function (r) {
      return !!M.sliceFor(s, id, { role: r, sysCls: 'gov', seat: 'head' });
    });
    if (!covered.length) stageMiss.push(stage);
  });
  chk(stageMiss.length === 0, id + ' 全 ' + def.stages.length + ' 阶段均有格位切面' + (stageMiss.length ? '（缺 ' + stageMiss.join('/') + '）' : ''));
});

console.log('[C] 变体内容零重写（ref 指向带 variants 的 theme 模板）');
[['land-cycle', 'xsys.L3.a'], ['meeting-cycle', 'xsys.M3.a']].forEach(function (pair) {
  var tpl = ST.content.templates.filter(function (t) { return t.id === pair[1]; })[0];
  chk(tpl && tpl.variants && Object.keys(tpl.variants).length > 5,
    pair[0] + ' 的 ref ' + pair[1] + ' 是带 ' + (tpl && tpl.variants ? Object.keys(tpl.variants).length : 0) + ' 个格位变体的 theme 模板');
  /* 实测按完整格位能取到不同变体文案（不是千人一面）。
   * 注意 roleOf 读 s.post.kind（KIND2ROLE 映射）、sysClsOf 读 title/deptName，
   * 不是 s.post.role——手拼探针 state 时须按真实字段构造，否则退化成同一兜底变体。 */
  var v1 = ST.svc.inst.variantOf(tpl, { post: { kind: 'staff', title: '科员', deptName: '县财政局' }, lv: 0, band: 'county' });
  var v2 = ST.svc.inst.variantOf(tpl, { post: { kind: 'chief', title: '县长', deptName: '县人民政府' }, lv: 5, band: 'county' });
  chk(v1 && v2 && v1.title !== v2.title, pair[0] + ' 同模板不同格位取到不同变体（' + (v1 && v1.title) + ' / ' + (v2 && v2.title) + '）');
});

console.log('[D] 预算主题并入（既有切面保留 + theme 增补）');
var bs = M.matters['budget-cycle'].slices;
chk(bs['编制草案|C'] && bs['编制草案|C'].ref === 'lk.bud1', 'budget-cycle 既有 lk.bud1 切面保留');
chk(bs['政府定调|M'] && bs['政府定调|M'].ref === 'lk.bud2', 'budget-cycle 既有 lk.bud2 切面保留');
var themeKeys = Object.keys(bs).filter(function (k) { return bs[k].ref === 'xsys.B3.a'; });
chk(themeKeys.length >= 6, 'budget-cycle 增补 theme-chain-budget 切面 ' + themeKeys.length + ' 个（科员/副科长/科长/局长分化）');

console.log('[E] 两源生成规则指向新链');
var gr = M.generation.rules.filter(function (r) { return NEW.indexOf(r.matterId) >= 0; });
chk(gr.length === 2, 'land/meeting 各有一条机制生成规则（共 ' + gr.length + ' 条）');
chk(M.generation.check().length === 0, '生成规则校验绿');

console.log(bad ? 'THEME-MATTER PROBE FAIL ' + bad : 'THEME-MATTER PROBE PASS');
process.exit(bad ? 1 : 0);
