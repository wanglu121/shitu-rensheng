/* ============================================================================
 * L0-config / matter-registry.js —— Matter 注册表（纯数据层，无服务依赖）
 * ----------------------------------------------------------------------------
 * 架构正位（2026-12-09）：注册表原本嵌在 L2-services/matter.js 编排器里，
 * 导致 L5 内容文件（matters/*.js）必须先加载编排器才能 define —— 内容层依赖服务层，
 * 破了 L0→L1→L2→L5 的分层。现把注册表拆到 L0：
 *   · ST.matter     = 注册表本体（matters/order/define/check/parseCast）——本文件；
 *   · ST.svc.matter = 编排器（begin/sliceFor/tick/advance/generation）——L2/matter.js，
 *     它引用 ST.matter 的同一份注册表对象（共享，不是拷贝）。
 * 内容文件调 ST.matter.define（L5 段，注册表已就位）；编排器调 ST.matter.matters。
 * 校验口径从 L2/matter.js 原样迁移，未改一条规则。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var R = ST.matter = ST.matter || {};
  R.matters = R.matters || {};
  R.order = R.order || [];

  /* 合法格位：role@sysCls.seat（sysCls/seat 可省，逐级退回，同 template.variantFor） */
  var ROLES = ['C', 'D', 'E', 'M', 'P'];
  var SYSCLS = ['gov', 'party', 'legal', 'disc', 'npc'];
  var SEATS = ['staff', 'inner', 'dept', 'head'];
  var SOURCES = ['mechanism', 'threshold', 'stage'];
  var WATCHERS = ['upper', 'mass', 'peer', 'sub', 'disc', 'self'];

  function isArr(x) { return Object.prototype.toString.call(x) === '[object Array]'; }

  /* 格位键解析：'M@gov.head' → {role:'M',sysCls:'gov',seat:'head'}；'C' → 仅 role */
  R.parseCast = function (key) {
    var k = String(key || ''), at = k.indexOf('@'), dot;
    var role = at < 0 ? k : k.slice(0, at);
    var rest = at < 0 ? '' : k.slice(at + 1);
    dot = rest.indexOf('.');
    return {
      role: role,
      sysCls: dot < 0 ? rest : rest.slice(0, dot),
      seat: dot < 0 ? '' : rest.slice(dot + 1)
    };
  };

  function validCast(key) {
    var c = R.parseCast(key);
    if (ROLES.indexOf(c.role) < 0) return false;
    if (c.sysCls && SYSCLS.indexOf(c.sysCls) < 0) return false;
    if (c.seat && SEATS.indexOf(c.seat) < 0) return false;
    return true;
  }

  /* 注册期校验闸：不合法直接 throw，进不了注册表（同 content.addTemplates 风格） */
  function validate(id, def) {
    var errs = [], i, k;
    if (!id || !/^[a-z0-9][a-z0-9-]*$/.test(id)) errs.push('id 应为小写下划线/连字符标识');
    if (!def || typeof def !== 'object') return ['缺少事项声明'];
    if (!def.title) errs.push('缺 title');
    if (!isArr(def.stages) || !def.stages.length) errs.push('stages 应是非空数组');
    if (!isArr(def.cast) || !def.cast.length) errs.push('cast 应是非空数组');
    else def.cast.forEach(function (c) { if (!validCast(c)) errs.push('cast 格位非法：' + c); });
    if (def.source && SOURCES.indexOf(def.source) < 0) errs.push('source 非三源之一：' + def.source);
    if (def.slices && typeof def.slices !== 'object') errs.push('slices 应为对象');
    if (def.transitions && typeof def.transitions !== 'object') errs.push('transitions 应为对象');
    if (def.slices) {
      var castRoles = def.cast.map(function (c) { return R.parseCast(c).role; });
      Object.keys(def.slices).forEach(function (sk) {
        var parts = sk.split('|');
        if (parts.length !== 2) { errs.push('slice 键应为 阶段|格位：' + sk); return; }
        if (def.stages.indexOf(parts[0]) < 0) errs.push('slice 阶段未声明：' + parts[0]);
        var slot = parts[1], base = slot.split('.')[0].split('@')[0];
        var exact = (def.cast.indexOf(slot) >= 0) ||
          def.cast.some(function (c) { return c.indexOf(base + '@') === 0 || c === base; });
        if (!exact || castRoles.indexOf(base) < 0) errs.push('slice 格位未在 cast 声明：' + slot);
      });
    }
    if (def.watchers) {
      if (!isArr(def.watchers)) errs.push('watchers 应为数组');
      else def.watchers.forEach(function (w) {
        if (WATCHERS.indexOf(w.type) < 0) errs.push('关注方类型非法：' + w.type);
        if (typeof w.strength !== 'number' || w.strength < 0 || w.strength > 1) {
          errs.push('关注方强度应为 0~1：' + w.type);
        }
      });
    }
    if (def.transitions) Object.keys(def.transitions).forEach(function (from) {
      if (def.stages.indexOf(from) < 0) errs.push('transition 起点阶段未声明：' + from);
    });
    return errs;
  }
  R.validate = validate;   /* 编排器/探针可复用 */

  /* 注册一个 Matter */
  R.define = function (id, def) {
    var errs = validate(id, def);
    if (errs.length) throw new Error('Matter ' + id + ' 校验失败：' + errs.join('；'));
    def.id = id;
    def.slices = def.slices || {};
    def.transitions = def.transitions || {};
    def.watchers = def.watchers || [];
    def.source = def.source || 'stage';
    R.matters[id] = def;
    if (R.order.indexOf(id) < 0) R.order.push(id);
    return def;
  };

  /* 全库注册期自检（lint 调用） */
  R.check = function () {
    var out = [];
    R.order.forEach(function (id) {
      validate(id, R.matters[id]).forEach(function (e) { out.push('matter ' + id + '：' + e); });
    });
    return out;
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
