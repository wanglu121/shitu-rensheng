/* ============================================================================
 * L5-content/event-catalog.js —— 活跃事件目录组装（第二波收割产物）
 * ----------------------------------------------------------------------------
 * 设计稿第十节：事件目录不再由构建期脚本派生，改为「语料包 + 类型注册」组装。
 * 本文件只做四件事：
 *   1. 按 event-type-map.order（原始注册顺序，随机流依赖）把语料包重建成
 *      运行时模板：档位/判决由 act 按位派生，岗位视图由 corpus.buildVariants 重建；
 *   2. 恢复跨月跟进档案增量（follow-profiles.js）；
 *   3. 合并旧条线词库、清理不再注册的条线键（与原事件目录构建期副作用一致）；
 *   4. 计算 foundationAudit（目录规模与条线分布，供对账）。
 * 正文、选项文案、槽位、场景均已在收割时定格，这里不做任何内容改写。
 * 红线：本文件不出现运行时禁词表中的任何词。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var C = ST.content, G = ST.svc.gen;
  var packs = C.harvest, map = C.eventTypeMap, fpDelta = C.followProfilesDelta;
  if (!packs || !map || !map.order) {
    throw new Error('事件目录缺少收割产物（harvest / event-type-map）');
  }

  /* ---- 从 pack 还原运行时模板：tier/decide 由 act 按位派生 ----
   * 标准阶梯 great→accomplish / good→tradeoff / pass→procedural / poor→improper；
   * 非标准阶梯的模板在收割时逐项记入 legacy，原样还原（对账清单列有边界）。 */
  var LADDER = [
    { tier: 'great', decide: 'accomplish' }, { tier: 'good', decide: 'tradeoff' },
    { tier: 'pass', decide: 'procedural' }, { tier: 'poor', decide: 'improper' }
  ];
  function deriveOpts(opts) {
    return opts.map(function (o, i) {
      var out = Object.assign({}, o);
      if (out.legacy) { out.tier = out.legacy.tier; out.decide = out.legacy.decide; delete out.legacy; }
      else { out.tier = LADDER[i].tier; out.decide = LADDER[i].decide; }
      return out;
    });
  }
  /* 按需组装（2026-12-20 性能第二轮）：bandScenes / variants 全量预组装实测
   * 约 1.6s（Node）且产物 JSON 约 206MiB，构建期预组装成文件不可行；
   * 目录期只组装索引字段（body/opts/roles/phase），场景与岗位视图改为
   * 首次访问时组装并缓存为普通属性，组装结果与全量预组装逐字一致。 */
  function lazyProp(t, key, build) {
    Object.defineProperty(t, key, {
      enumerable: true, configurable: true,
      get: function () {
        var v = build();
        Object.defineProperty(t, key, { value: v, enumerable: true, configurable: true, writable: true });
        return v;
      },
      set: function (v) {
        Object.defineProperty(t, key, { value: v, enumerable: true, configurable: true, writable: true });
      }
    });
  }
  function packToTemplate(pack) {
    var t = {};
    for (var k of Object.keys(pack)) if (k !== 'vbuild') t[k] = pack[k];
    t.opts = deriveOpts(pack.opts);
    /* 正文由语料层按文种渲染（2026-12-12 呈现机制接线）：包只存骨架（facts），
     * 正文在此组合（扫描/指纹期即用，保持目录期组装）；档位场景按需组装。 */
    t.body = ST.styleRender.body(pack);
    lazyProp(t, 'bandScenes', function () {
      var scenes = ST.styleRender.bandScenes(pack) || undefined;
      /* special 线（follow/derive/trap/crisis/link）的变体重建必须读首档场景，
       * 查表意外不命中时用顶层正文兜底，避免组装期炸掉。 */
      if (!scenes && pack.vbuild === 'special' && pack.bandGate && pack.bandGate.length) {
        scenes = {};
        scenes[pack.bandGate[0]] = {
          band: pack.bandGate[0], sceneScale: 'local',
          targetBands: [{ town: 'county', county: 'town', city: 'county', province: 'city', central: 'province' }[pack.bandGate[0]]],
          title: t.title, body: t.body,
          actions: t.opts.map(function (o) { return o.text; })
        };
      }
      return scenes;
    });
    /* 框句人名槽：追加在声明末位——既有槽位的取值序列与指纹原文不变（m08530②：
     * 姓名不计入指纹），调度侧不动。 */
    if (/\{person\}/.test(t.body) && !(pack.slots && pack.slots.person)) {
      t.slots = Object.assign({}, pack.slots);
      t.slots.person = { kind: 'person' };
    }
    if (pack.vkeys) {
      /* 岗位视图按需重建（corpus.buildVariants，与收割器共用同一份实现）。
       * vkeys 保留在模板上供 addTemplates 派生 roles/phase，不触发组装。 */
      lazyProp(t, 'variants', function () {
        var probe = { vkeys: pack.vkeys, vbuild: pack.vbuild, bandScenes: t.bandScenes,
          bandGate: t.bandGate, title: t.title, body: t.body, source: t.source, slots: t.slots,
          flags: t.flags, opts: t.opts, line: t.line, ownerScope: t.ownerScope, size: t.size };
        return C.corpus.buildVariants(probe);
      });
    }
    return t;
  }

  /* ---- 组装：顺序即 order，多收、漏收都算装配失败 ---- */
  var byId = Object.create(null);
  Object.keys(packs).forEach(function (type) {
    packs[type].forEach(function (pack) {
      if (!pack || !pack.id) throw new Error('语料包缺少模板编号（' + type + '）');
      if (byId[pack.id]) throw new Error('语料包重复收录：' + pack.id);
      byId[pack.id] = pack;
    });
  });
  var active = Object.create(null);
  var list = map.order.map(function (id) {
    var pack = byId[id];
    if (!pack) throw new Error('语料包缺模板：' + id);
    active[id] = true;
    return packToTemplate(pack);
  });
  var orphan = Object.keys(byId).filter(function (id) { return !active[id]; });
  if (orphan.length) {
    throw new Error('语料包存在目录外模板：' + orphan.slice(0, 5).join(', ') +
      (orphan.length > 5 ? ' 等 ' + orphan.length + ' 张' : ''));
  }
  C.templates = [];
  C.addTemplates(list);

  /* ---- 跨月跟进档案增量：generate.js 静态表之外、原构建期随 crossMonthRoot 注册的 ---- */
  if (fpDelta) {
    Object.keys(fpDelta).forEach(function (id) { G.FOLLOW_PROFILES[id] = fpDelta[id]; });
  }
  Object.keys(G.FOLLOW_PROFILES).forEach(function (id) {
    if (!active[id]) throw new Error('跨月业务不在新目录：' + id);
  });

  /* ---- 合并后的词库只由新机构使用，旧条线键不再注册 ---- */
  var merged = { commerce: 'dev', samr: 'dev', medins: 'health', miit: 'tech', disc: 'superv' };
  Object.keys(merged).forEach(function (key) {
    var tab = C.lineWords && C.lineWords[key];
    if (tab) {
      var out = C.lineWords[merged[key]] || (C.lineWords[merged[key]] = {});
      Object.keys(tab).forEach(function (cluster) {
        out[cluster] = Array.from(new Set((out[cluster] || []).concat(tab[cluster])));
      });
      delete C.lineWords[key];
    }
    delete C.lines[key];
    C.lineOrder = C.lineOrder.filter(function (l) { return l !== key; });
  });
  ['dept', 'xsys'].forEach(function (l) {
    delete C.lines[l];
    C.lineOrder = C.lineOrder.filter(function (k) { return k !== l; });
  });

  /* ---- 目录规模与条线分布（对账口） ---- */
  var counts = {};
  C.templates.forEach(function (t) { counts[t.ownerLine] = (counts[t.ownerLine] || 0) + 1; });
  C.foundationAudit = { total: C.templates.length, owners: counts };

  /* ---- 模板编号 → 归类类型反查（第三波：会议路由按类型声明取默认） ----
   * 从 eventTypeMap 的类型分组构建 id→type 映射；order 里的编号必须全部有归属，
   * 缺归属视为收割对账失败（与 orphan 检查同一口径）。 */
  var typeOf = Object.create(null);
  Object.keys(map).forEach(function (key) {
    if (key === 'order') return;
    (map[key] || []).forEach(function (id) {
      if (typeOf[id]) throw new Error('模板重复归类：' + id);
      typeOf[id] = key;
    });
  });
  map.order.forEach(function (id) {
    if (!typeOf[id]) throw new Error('模板缺少归类类型：' + id);
  });
  C.eventTypeOf = function (tplId) { return typeOf[tplId] || ''; };
})(typeof window !== 'undefined' ? window.ST : global.ST);
