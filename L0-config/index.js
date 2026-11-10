/* ============================================================================
 * L0-config / index.js —— 配置层注册表与自检
 * ----------------------------------------------------------------------------
 * 约定（所有 L0 配置模块必须遵守）：
 *   1. 每个模块只做两件事：
 *        ST.cfg.<key> = { ... 纯数据 ... };
 *        ST.cfg._check.<key> = function () { return [ '问题描述', ... ]; };  // 空数组＝通过
 *   2. 只许写数据，不许写逻辑（阈值判断也只写在 _check 里）。
 *   3. 每个数值必须能追到规格文档的某一节/某一表，写在模块头部 _src 注释里。
 *   4. 模块内不引用其他配置模块的值（跨表引用在用到的地方现取，避免加载顺序依赖）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.cfg = ST.cfg || {};
  ST.cfg._check = ST.cfg._check || {};

  /* 配置清单：key -> 中文名 + 规格来源（供自检与文档对照） */
  ST.cfg.MANIFEST = [
    { key: 'ranks',  name: '职级与年限',   src: '3.2 / T24 T25' },
    { key: 'panel',  name: '政府面板',     src: '3.4' },
    { key: 'settle', name: '结算四档',     src: '3.4 / 3.5.2 / 3.5.4' },
    { key: 'score',  name: '晋升评分',     src: '6.9 / 6.10 / T36 T37 T39 + 6.9 旁注' },
    { key: 'scale',  name: '数量级与经济档', src: '3.5.13 / 7 系数' },
    { key: 'slot',   name: '槽位与领域簇', src: '3.5.3.1 / 3.5.3.2 / 3.5.6' },
    { key: 'matrix', name: '七阶段×五角色位', src: '3.5.14' },
    { key: 'chain',  name: '项目链',       src: '3.5.17' },
    { key: 'posts',  name: '岗位与职务头衔', src: '3.3 / 3.3.7 / 3.3.8 / 6.5' },
    { key: 'move',   name: '调动与五路',   src: '6.1–6.3 / T37' },
    { key: 'powers', name: '处分五档',     src: '5.1–5.7' },
    { key: 'perf',   name: '绩效四档',     src: '4.1 / 4.2' },
    { key: 'salary', name: '薪酬',         src: '4.3 / 4.4' },
    { key: 'salaryTransfer', name: '薪酬·跨部门调动', src: '4.3.2 调动薪酬 60%~120%', base: 'salary' },
    { key: 'doc',    name: '任命文件',     src: '3.6 / T21' },
    { key: 'econ',   name: '经济基本面',   src: '3.4.5' },
    { key: 'ending', name: '结局七档',     src: '2.5' },
    { key: 'asset',  name: '资产与股票',   src: '3.1 / 3.5.2' },
    { key: 'effect', name: '效应层',       src: '用户口径 2026-11-08 / 3.1.2 / 3.4.5' },
    { key: 'fitness', name: '事件准入规则', src: '用户口径 2026-11-11 / 3.5.14 职权 / 3.5.2 量级 S' },
    { key: 'calendar', name: '真实日历',   src: '用户口径 2026-11-11 / 3.1 时间线 / 6.2 任期' }
  ];

  /* ---------------- 自检 ---------------- */
  ST.cfg.check = function () {
    var out = [], i, m, fn, errs;

    for (i = 0; i < ST.cfg.MANIFEST.length; i++) {
      m = ST.cfg.MANIFEST[i];
      if (!ST.cfg[m.key] && !ST.cfg[m.base]) {
        out.push({ key: m.key, name: m.name, ok: false, msg: '配置缺失（文件未加载）' });
        continue;
      }
      fn = ST.cfg._check[m.key];
      if (typeof fn !== 'function') {
        out.push({ key: m.key, name: m.name, ok: false, msg: '缺少自检函数 _check.' + m.key });
        continue;
      }
      try {
        errs = fn() || [];
      } catch (e) {
        out.push({ key: m.key, name: m.name, ok: false, msg: '自检抛异常：' + e.message });
        continue;
      }
      out.push({
        key: m.key, name: m.name, ok: errs.length === 0,
        msg: errs.length === 0 ? '通过' : errs.join('；'),
        errCount: errs.length
      });
    }
    return out;
  };

  ST.cfg.summary = function () {
    var r = ST.cfg.check(), pass = 0, i;
    for (i = 0; i < r.length; i++) if (r[i].ok) pass++;
    return { total: r.length, pass: pass, allOK: pass === r.length, rows: r };
  };

  /* ---------------- 自检小工具（供各配置模块的 _check 使用） ---------------- */
  ST.cfg.util = {
    /* 校验对象若干字段为数字且在区间内 */
    num: function (o, key, lo, hi, label) {
      var v = o ? o[key] : undefined, e = [];
      if (typeof v !== 'number' || !isFinite(v)) { e.push((label || key) + ' 不是有效数字'); return e; }
      if (lo !== undefined && v < lo) e.push((label || key) + ' = ' + v + ' < 下限 ' + lo);
      if (hi !== undefined && v > hi) e.push((label || key) + ' = ' + v + ' > 上限 ' + hi);
      return e;
    },
    /* 校验一组数字之和（容差 eps） */
    sum: function (arr, expect, eps, label) {
      var s = 0, i;
      for (i = 0; i < arr.length; i++) s += (+arr[i] || 0);
      if (Math.abs(s - expect) > (eps === undefined ? 1e-9 : eps)) {
        return [(label || '合计') + ' = ' + s.toFixed(4) + '，应为 ' + expect];
      }
      return [];
    },
    /* 校验数组长度 */
    len: function (arr, n, label) {
      if (!Array.isArray(arr)) return [(label || '') + ' 不是数组'];
      if (arr.length !== n) return [(label || '') + ' 长度为 ' + arr.length + '，应为 ' + n];
      return [];
    },
    /* 校验必填字段存在 */
    has: function (o, keys, label) {
      var e = [], i;
      for (i = 0; i < keys.length; i++) {
        if (!o || o[keys[i]] === undefined) e.push((label || '') + ' 缺少字段 ' + keys[i]);
      }
      return e;
    },
    cat: function () {
      var out = [], i, j, a;
      for (i = 0; i < arguments.length; i++) {
        a = arguments[i];
        for (j = 0; j < a.length; j++) out.push(a[j]);
      }
      return out;
    }
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
