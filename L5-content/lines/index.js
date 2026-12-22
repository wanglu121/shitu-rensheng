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
 *   ST.content.addTemplates([ ... ]);                 // 紧跟其后放模板
 *
 * tier 取 3.5.7 的四档：核心 / 重要 / 一般 / 二线（决定面板系数与生成禁区）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var C = ST.content = ST.content || {};
  C.lines = C.lines || {};
  C.lineOrder = C.lineOrder || [];
  C.templates = C.templates || [];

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

  /* ---- 追加模板（自动补 line 字段）----
   * 2026-12-23 说明：模板注册器随旧供给引擎退役——配套的模板静态校验探针
   * （旧 _dev/lint.js）一并删除，本函数当前已无调用方；条线注册表
   * （C.defineLine）仍在用。若日后恢复模板供给，需同时补回静态校验探针。
   * 2026-11-11 起增加一条**注册期硬闸**：affair（事务性质）必须显式声明。
   * 用户口径「把红线焊死」——准入规则（fitness.matrix）只有拿到可靠的事务
   * 性质才能判「省委副书记不接报销单」「科员不拍板」，靠标题词表猜会漏。
   * 存量 1532 条模板 / 1582 个声明单元已全部补齐；新增模板不写 affair
   * 会直接在这里 throw，进不了池，也不会等到玩家抽到才暴露。 */
  C.addTemplates = function (list, lineKey) {
    var line = lineKey || (list[0] && list[0].line);
    if (!line) throw new Error('addTemplates 无法确定所属条线');
    /* 合法取值取自 fitness.matrix 的键（单一真源）；配置未加载时兜底常量 */
    var M = ST.cfg && ST.cfg.fitness && ST.cfg.fitness.matrix;
    var AFFAIRS = M ? Object.keys(M.C)
      : ['clerical', 'executive', 'deliberative', 'supervisory', 'service'];
    for (var i = 0; i < list.length; i++) {
      var t = list[i];
      if (AFFAIRS.indexOf(t.affair) < 0) {
        throw new Error('模板 ' + (t.id || '#' + i) + ' 缺少合法 affair 声明' +
          '（应为 ' + AFFAIRS.join('/') + ' 之一；见 L0-config/fitness.js）');
      }
      /* 目录期按需组装的模板带 vkeys：变体 affair 由 buildVariants 按角色派生
       * （C=executive，其余 supervisory，均合法），不在登记期触发组装校验。 */
      if (!t.vkeys && t.variants) {
        var vk = Object.keys(t.variants);
        for (var q = 0; q < vk.length; q++) {
          if (AFFAIRS.indexOf(t.variants[vk[q]].affair) < 0) {
            throw new Error('模板 ' + t.id + ' 的变体 ' + vk[q] +
              ' 缺少合法 affair 声明（同一主题不同格位要做不同的事）');
          }
        }
      }
      t.line = t.line || line;
      /* 3.5.11 模板版本号入档：缺省 1，改写内容时手工 +1（G 项） */
      if (typeof t.version !== 'number') t.version = 1;
      /* 主题族（variants）兼容登记：运行时模板对象是原始对象，未经 T.norm，
       * 而 generate.pushableOne / C.byCell 等老代码按 t.roles / t.phase 粗筛。
       * 这里把「服务格位并集」与「代表 phase / opts」补上，避免主题族被判成
       * 无角色模板（抽进池却推不上桌）。变体键支持 'M' / 'M@gov' 两维。 */
      if (t.vkeys) {
        /* 按需组装模板：roles 由 vkeys 派生（与变体键同序同集），不触发组装；
         * phase/opts/size 目录期已在模板上（pack 原字段），无需读首变体。 */
        var seen2 = {}, rs2 = [];
        for (var j2 = 0; j2 < t.vkeys.length; j2++) {
          var k2 = t.vkeys[j2], at2 = k2.indexOf('@'), r2 = at2 < 0 ? k2 : k2.slice(0, at2);
          if (!seen2[r2]) { seen2[r2] = 1; rs2.push(r2); }
        }
        t.roles = rs2;
      } else if (t.variants) {
        var keys = Object.keys(t.variants), seen = {}, rs = [];
        for (var j = 0; j < keys.length; j++) {
          var k = keys[j], at = k.indexOf('@'), r = at < 0 ? k : k.slice(0, at);
          if (!seen[r]) { seen[r] = 1; rs.push(r); }
        }
        t.roles = rs;
        if (typeof t.phase !== 'number') t.phase = t.variants[keys[0]].phase;
        if (!t.opts || !t.opts.length) t.opts = t.variants[keys[0]].opts || [];
        if (!t.size && typeof t.variants[keys[0]].size === 'number') t.size = t.variants[keys[0]].size;
      }
      C.templates.push(t);
    }
    return list.length;
  };

  /* ---- 取某条线的模板 ---- */
  C.byLine = function (lineKey) {
    return C.templates.filter(function (t) { return t.line === lineKey; });
  };

  /* ---- 取某条线某格（role+phase）的模板 ---- */
  C.byCell = function (lineKey, role, phase) {
    return C.templates.filter(function (t) {
      return t.line === lineKey && t.phase === phase &&
             (t.roles || []).indexOf(role) >= 0;
    });
  };

  /* ---- 全量（供 lint / pool 用）---- */
  C.all = function () { return C.templates; };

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
