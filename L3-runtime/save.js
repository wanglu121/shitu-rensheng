/* ============================================================================
 * L3-runtime / save.js —— 多槽位存档（localStorage）
 * ----------------------------------------------------------------------------
 * 槽位分布：
 *   st.save.v1.slot.0 ~ slot.8    手动存档（9 份，一档一格）
 *   st.save.v1.auto             自动存档（每次推进/关键节点写一行，存档页默认续玩）
 *   st.save.v1.legacy           旧版单槽存档（首次读档时自动迁入 slot.0）
 *
 * 存档落盘（Engineering §5.4）：只落 RunState，不落地事件池与月事件：
 *   - 全保留：人员/岗位/薪酬、资产/负债、等级/日期/种子、绩效/文书/处分、
 *           项目/链/临时线程、rng 状态（世界可由 seed 复算）
 *   - 不复用：s.monthEvents、s.pool（下月 G.monthly 自动补放）
 *   - 读档后：PP.refresh 重算岗位显示，s.monthEvents/s.pool 清空由引擎补放
 *
 * M4.5 上 exportText/importText 跨端迁移（§8.4），已留底座。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var N_SLOTS = 9;
  var KEY_PREFIX = 'st.save.v1';
  var AUTO = KEY_PREFIX + '.auto';
  var LEGACY = KEY_PREFIX;
  var SLOTS = [];
  for (var i = 0; i < N_SLOTS; i++) SLOTS.push(KEY_PREFIX + '.slot.' + i);

  function _get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function _set(key, value) { try { localStorage.setItem(key, value); return true; } catch (e) { return false; } }
  function _del(key) { try { localStorage.removeItem(key); return true; } catch (e) { return false; } }

  /* 格式检查：带 v 标记的状态体才算存档 */
  function _parse(raw) {
    if (!raw) return null;
    var s;
    try { s = JSON.parse(raw); } catch (e) { return null; }
    if (!s || typeof s !== 'object' || !s.v) return null;
    return s;
  }

  /* 存档瘦身：事件池/月事件每到月初由 generate.monthly 补放，不用落盘 */
  function compact(s) {
    if (!s || typeof s !== 'object') return s;
    var c = JSON.parse(JSON.stringify(s));
    c.monthEvents = null;
    c.pool = null;
    return c;
  }

  /* 读档后准备：清空月事件/事件池，重新算岗位显示 */
  function prepare(s) {
    if (!s || typeof s !== 'object') return null;
    s.monthEvents = null;
    s.pool = null;
    s.evSkip = {};
    /* 老档补齐（2026-11-08）：属性由「廉洁」（高＝干净）改为「风险」（高＝危险）。
     * 旧档里存的是 clean，语义相反，必须换算：risk = 100 − clean。
     * 直接给初值会让一个干了二十年的老档突然「一身干净」，那是白送。 */
    if (s.attrs && typeof s.attrs.risk !== 'number') {
      var RK0 = (ST.cfg.effect && ST.cfg.effect.risk) || { init: 12 };
      if (typeof s.attrs.clean === 'number') {
        s.attrs.risk = Math.max(0, Math.min(100, 100 - s.attrs.clean));
      } else {
        s.attrs.risk = RK0.init;
      }
    }
    if (s.attrs && s.attrs.clean !== undefined) delete s.attrs.clean;
    /* 绩效处置状态（4.4 培训/转岗/劝退阶梯）：老档没有，视为「不在培训期」 */
    if (s.perfPlan === undefined) s.perfPlan = null;
    if (typeof s.failStreak === 'number') delete s.failStreak;
    if (!s.skipLedger) s.skipLedger = {};
    if (!s.panelY0) s.panelY0 = null;
    if (ST.svc.postpath && ST.svc.postpath.refresh) ST.svc.postpath.refresh(s, false);
    /* 读档后必须当场重建当月事件与事件池。
     * 准备阶段故意清空 monthEvents/pool（不落盘、很轻），但此前只在下个月
     * 推进时才补放——于是客户端读档回来首页就是空列表、按钮点了没反应
     * （用户 m18812 截图重启必现）。engine 在本文件之后加载，故这里只直调
     * gen.monthly 自身钩子（null 池/slots 等已自校验），并兜底 try/catch。 */
    if (ST.svc.gen && ST.svc.gen.monthly) {
      try { ST.svc.gen.monthly(s); } catch (e) { /* 补放失败留空，由下月理论路径兜底 */ }
    }
    return s;
  }

  /* 用中文信息填一档 slot（UI 显示用） */
  function slotOf(s) {
    if (!s || typeof s !== 'object') return null;
    var lvName = '';
    try {
      if (s.lv != null && typeof ST.cfg.ranks.byLv === 'function') lvName = ST.cfg.ranks.byLv(s.lv).name;
    } catch (e) { lvName = ''; }
    var post = s.post || {};
    /* place 是现算串（prov·city·county），旧版 post.place 已不写；worldtree 不在时回退到字面。 */
    var place = post.place || '';
    if (!place && ST.svc.postpath && typeof ST.svc.postpath.placePath === 'function') {
      try { place = ST.svc.postpath.placePath(s) || ''; } catch (e) { place = ''; }
    }
    return {
      name: s.name || '—',
      age: s.age || 0,
      lv: s.lv || 0,
      lvName: lvName,
      postTitle: post.title || '—',
      postDept: post.deptName || '',
      place: place,
      date: s.date || {y: 0, m: 0},
      seed: s.seed,
      postBand: post.band || ''
    };
  }

  var R = ST.rt = ST.rt || {};
  R.save = {
    KEY_PREFIX: KEY_PREFIX,
    AUTO: AUTO,
    LEGACY: LEGACY,
    SLOTS: SLOTS,
    COUNT: N_SLOTS,

    /* 本地 key（slot.0 ~ slot.8，'auto' 两组） */
    keyFor: function (slot) {
      if (slot == null || slot === 'auto') return AUTO;
      return SLOTS[+slot % N_SLOTS];
    },

    /* ---- 自动存档（引擎每次推进后写一行，留一个“续玩”故事位） ---- */
    write: function (s) { return _set(AUTO, JSON.stringify(compact(s))); },

    /* 读档：读 auto 格，旧版单槽存档首次读档时迁入 slot.0 */
    read: function () {
      var s = _parse(_get(AUTO));
      if (!s && _get(LEGACY)) { R.save.migrate(); s = _parse(_get(AUTO)); }
      if (!s) s = _parse(_get(SLOTS[0]));   /* 给 slot.0 旧存档续命 */
      if (!s) return null;
      return prepare(s);
    },

    clear: function () { return _del(AUTO); },

    /* ---- 手动 slot：写/读/删 ---- */
    slotWrite: function (s, slot) {
      slot = (slot == null || slot === false) ? 0 : Math.abs(+slot % N_SLOTS);
      return _set(SLOTS[slot], JSON.stringify(compact(s)));
    },

    slotRead: function (slot) {
      var s = _parse(_get(SLOTS[+slot % N_SLOTS]));
      if (!s) return null;
      return prepare(s);
    },

    slotRemove: function (slot) { return _del(SLOTS[+slot % N_SLOTS]); },

    /* 读档：把指定槽位的内容作为当前进度（覆盖自动存档），供 mount 续玩 */
    loadSlot: function (slot) {
      var n = typeof slot === 'number' ? Math.abs(+slot) % N_SLOTS : 'auto';
      var key = n === 'auto' ? AUTO : SLOTS[n];
      var raw = _get(key);
      if (!raw) return null;
      var s = _parse(raw);
      if (!s) return null;
      s = prepare(s);
      if (typeof n === 'number') {          /* 仅手动槽位：落地成 auto 格，接上一局 */
        if (!_set(AUTO, JSON.stringify(compact(s)))) return null;
      }
      return s;
    },

    deleteSlot: function (slot) {
      if (slot == null || slot === 'auto') return false;
      slot = Math.abs(+slot % N_SLOTS);
      return _del(SLOTS[slot]);
    },

    /* 导出一格信息（UI 用） */
    slotInfo: function (slot) {
      var key = R.save.keyFor(slot);
      var raw = _get(key);
      if (!raw) return null;
      var s = _parse(raw);
      if (!s) return null;
      var info = slotOf(s);
      info.key = key;
      info.size = raw.length;
      info.slot = slot === 'auto' ? 'auto' : (+slot % N_SLOTS);
      info.dateStr = (info.date.y || info.date.m) ? '第 ' + info.date.y + ' 年 ' + info.date.m + ' 月' : '—';
      info.ageStr = (info.age || 0) + '岁';
      return info;
    },

    /* 全量 slot 信息（9 格 + auto） */
    slotList: function () {
      var slots = [];
      for (var i = 0; i < N_SLOTS; i++) {
        var info = R.save.slotInfo(i);
        if (info) slots.push(info);
      }
      var auto = R.save.slotInfo('auto');
      return { slots: slots, auto: auto, legacy: !!_get(LEGACY) };
    },

    /* 旧版单槽存档迁入 slot.0（只迁一次） */
    migrate: function () {
      var raw = _get(LEGACY);
      if (!raw) return false;
      var s = _parse(raw);
      if (!s) return false;
      var ok = R.save.slotWrite(s, 0);
      if (ok) {
        try { localStorage.removeItem(LEGACY); } catch (e) {}
      }
      return ok;
    },

    /* 导出：把当前进度转成一串 base64 文本（旧版 import/export） */
    exportText: function (s) {
      var json = JSON.stringify(compact(s));
      return btoa(unescape(encodeURIComponent(json)));
    },

    /* 导入：把 base64 文本写进指定槽位（默认 slot.0） */
    importText: function (txt, slot) {
      var s;
      try {
        var json = decodeURIComponent(escape(atob((txt || '').trim())));
        s = JSON.parse(json);
      } catch (e) {
        throw new Error('存档码格式不对');
      }
      if (!s || !s.v) throw new Error('存档格式不对');
      if (slot == null) slot = 'auto';
      return R.save.slotWrite(s, slot);
    }
  };
  return R.save;
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
