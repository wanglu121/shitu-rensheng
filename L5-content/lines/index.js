/* ============================================================================
 * L5-content/lines/index.js —— 条线注册表（M2-6 的挂载点）
 * ----------------------------------------------------------------------------
 * 一个条线文件这样写：
 *
 *   ST.content.defineLine({
 *     key: 'gov', name: '政府综合', tier: '核心',
 *     depts: ['县人民政府办公室', '市人民政府办公室'],
 *     clusters: ['agri_water', 'transport', ...]      // 本线可用的 W 池簇
 *   });
 * 模板注册器（addTemplates/byLine/byCell/all 与 content.templates 空壳）
 * 已随旧供给引擎退役删除；此处只剩条线注册表与来源标签别名。
 *
 * tier 取 3.5.7 的四档：核心 / 重要 / 一般 / 二线（决定面板系数与生成禁区）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var C = ST.content = ST.content || {};
  C.lines = C.lines || {};
  C.lineOrder = C.lineOrder || [];

  /* ---- 注册一条线 ---- */
  C.defineLine = function (def) {
    if (!def || !def.key) throw new Error('defineLine 缺少 key');
    C.lines[def.key] = {
      key: def.key,
      name: def.name || def.key,
      tier: def.tier || '一般',
      depts: def.depts || [],
      clusters: def.clusters || [],
      note: def.note || ''
    };
    if (C.lineOrder.indexOf(def.key) < 0) C.lineOrder.push(def.key);
    return C.lines[def.key];
  };

  /* ---- 来源标签别名：老视图仍读 C.eventSources ----
   * 注意加载顺序：index.html 里 template.js 在内容层之后，直接读
   * ST.svc.template.SOURCE_META 会在文件装载时就抛 TypeError（整块内容层
   * 因此半途中断）。改用惰性取值，谁读谁算，顺序无关。 */
  Object.defineProperty(C, 'eventSources', {
    configurable: true,
    get: function () { return ST.svc.template && ST.svc.template.SOURCE_META; }
  });

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
