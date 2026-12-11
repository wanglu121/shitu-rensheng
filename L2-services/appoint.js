/* ============================================================================
 * L2-services/appoint.js —— 兼容外壳
 * ----------------------------------------------------------------------------
 * 第二阶段拆线第三块（2026-12-11）：任命与调动文件体系整体属于
 * 「发文主体 + 拼装规则 + 字段模板」的文书语料，已原样迁入
 * L5-content/appoint-docs.js。本文件只负责把内容层模块按原路径
 * ST.svc.appoint 暴露给引擎/视图/测试，行为逐字不变。
 * ========================================================================== */
'use strict';

(function () {
  var ST = (typeof window !== 'undefined') ? window.ST : global.ST;
  var AP = (typeof module !== 'undefined' && module.exports)
    ? require('../L5-content/appoint-docs.js')
    : (ST && ST.content && ST.content.appointDocs);
  if (ST) {
    ST.svc = ST.svc || {};
    ST.svc.appoint = AP;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = AP;
})();
