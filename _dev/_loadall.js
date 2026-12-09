/* 全量加载器：Node 侧跑批/诊断统一入口。
 * 顺序有依赖：L0 → L1 → L2 → L5(lines/index 必须先于各条线文件) → L3。 */
var path = require('path'), fs = require('fs');
var ROOT = path.join(__dirname, '..');

module.exports = function load() {
  var seq = [
    'L0-config/index', 'L0-config/calendar', 'L0-config/ranks', 'L0-config/deptprofiles',
    'L0-config/panel', 'L0-config/settle', 'L0-config/effect',
    'L0-config/score', 'L0-config/scale', 'L0-config/slot', 'L0-config/matrix',
    'L0-config/chain', 'L0-config/posts', 'L0-config/move', 'L0-config/powers',
    'L0-config/perf', 'L0-config/salary', 'L0-config/doc', 'L0-config/econ',
    'L0-config/ending', 'L0-config/asset', 'L0-config/expense', 'L0-config/fitness',
    'L0-config/matter-registry',
    'L1-model/state', 'L2-services/rng', 'L5-content/names',
    'L2-services/template', 'L2-services/matter', 'L2-services/instantiate', 'L2-services/pool',
    'L2-services/generate', 'L2-services/linkage', 'L2-services/project',
    'L2-services/record', 'L2-services/apply',
    'L2-services/panel', 'L2-services/perf', 'L2-services/promote',
    'L2-services/punish', 'L2-services/rest', 'L2-services/salary', 'L2-services/offers',
    'L2-services/entry', 'L2-services/asset', 'L2-services/family',
    'L2-services/people', 'L2-services/postpath', 'L2-services/appoint',
    'L5-content/orgs',
    'L5-content/linewords', 'L5-content/flavorwords',
    'L5-content/lines/index',
    'L3-runtime/engine'
  ];
  seq.forEach(function (f) {
    try { require(path.join(ROOT, f + '.js')); } catch (e) { /* 可选模块缺失不致命 */ }
  });
  fs.readdirSync(path.join(ROOT, 'L5-content', 'lines')).forEach(function (f) {
    if (!/\.js$/.test(f) || f === 'index.js') return;
    try { require(path.join(ROOT, 'L5-content', 'lines', f)); } catch (e) { }
  });
  /* Matter 事项声明（架构正位后置于 L5 段末）：注册表在 L0 已就位，
   * ref 模板由上面 lines 注册，按文件名排序保证 order 稳定。 */
  fs.readdirSync(path.join(ROOT, 'L5-content', 'matters')).sort().forEach(function (f) {
    if (!/\.js$/.test(f)) return;
    try { require(path.join(ROOT, 'L5-content', 'matters', f)); } catch (e) { }
  });
  return global.ST || (typeof window !== 'undefined' ? window.ST : null);
};
