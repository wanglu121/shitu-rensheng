/* ============================================================================
 * L3-runtime / save.js —— 多槽位存档（localStorage）
 * ----------------------------------------------------------------------------
 * 槽位分布：
 *   st.save.v1.slot.0 ~ slot.8    手动存档（9 份，一档一格）
 *   st.save.v1.auto             自动存档（每次推进/关键节点写一行，存档页默认续玩）
 *   st.save.v1                  旧版单槽存档（首次读档时自动迁入 slot.0）
 *
 * 存档落盘（Engineering §5.4，2026-11-09 修订）：只落 RunState。
 *   - 全保留：人员/岗位/薪酬、资产/负债、等级/日期/种子、绩效/文书/处分、
 *           项目/链/临时线程、rng 状态（世界可由 seed 复算）
 *   - 2026-11-09 起 monthEvents / pool 一并落盘原样回放。原设计「不落盘、
 *     读档后由 G.monthly 补放」不可复现：补放走的 'draw' 是持久推进流，
 *     且池内冷却/恶化/让位史全部丢失，结果就是「刷新一次换一次事件」
 *     （用户 2026-11-09 实测报告）。事件与池体量小（池上限几百条小对象），
 *     落盘代价可忽略。
 *   - 读档后：PP.refresh 重算岗位显示；只有老档（无当月事件）才走补放兜底。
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

  /* 所有入口使用同一槽位规则；无效参数不能落到 undefined 键或覆盖别的档。
   * 浏览器 Storage 成功返回 undefined，原生宿主桥接成功返回 true。 */
  function slotOfArg(slot, fallback) {
    if (slot == null) return fallback;
    if (slot === 'auto') return 'auto';
    if (typeof slot !== 'number' && typeof slot !== 'string') return null;
    if (typeof slot === 'string' && !slot.trim()) return null;
    var n = +slot;
    return isFinite(n) && Math.floor(n) === n && n >= 0 && n < N_SLOTS ? n : null;
  }
  function keyOf(slot, fallback) {
    var n = slotOfArg(slot, fallback);
    return n === 'auto' ? AUTO : (n === null ? null : SLOTS[n]);
  }
  function _get(key) { if (!key) return null; try { return localStorage.getItem(key); } catch (e) { return null; } }
  function _set(key, value) { if (!key) return false; try { return localStorage.setItem(key, value) !== false; } catch (e) { return false; } }
  function _del(key) { if (!key) return false; try { return localStorage.removeItem(key) !== false; } catch (e) { return false; } }
  function writeState(key, s) {
    try { return _set(key, JSON.stringify(compact(s))); } catch (e) { return false; }
  }

  /* 格式检查：带 v 标记的状态体才算存档 */
  function _parse(raw) {
    if (!raw) return null;
    var s;
    try { s = JSON.parse(raw); } catch (e) { return null; }
    if (!s || typeof s !== 'object' || !s.v) return null;
    return s;
  }

  function validImport(s) {
    function obj(v) { return v && typeof v === 'object' && !Array.isArray(v); }
    function num(v) { return typeof v === 'number' && isFinite(v); }
    function optional(v, test) { return v == null || test(v); }
    function objects(v) { return Array.isArray(v) && v.every(obj); }
    function strings(v) { return Array.isArray(v) && v.every(function (x) { return typeof x === 'string'; }); }
    function textFields(v, keys) {
      return keys.every(function (k) { return optional(v[k], function (x) { return typeof x === 'string'; }); });
    }
    function objectArrays(v, keys) { return keys.every(function (k) { return optional(v[k], objects); }); }
    function objectFields(v, keys) { return keys.every(function (k) { return optional(v[k], obj); }); }
    /* JSON 仍可能含溢出的数值和改变 Object.assign 原型的键。只校验输入，
     * 不推进游戏、不重抽事件，也不改写现有槽位。 */
    function safeTree(v, depth) {
      if (depth > 64) return false;
      if (typeof v === 'number') return num(v);
      if (!v || typeof v !== 'object') return true;
      return Object.keys(v).every(function (k) {
        return k !== '__proto__' && k !== 'constructor' && k !== 'prototype' && safeTree(v[k], depth + 1);
      });
    }
    var core = obj(s) && s.v && obj(s.post) && obj(s.attrs) && obj(s.panels) &&
      obj(s.stats) && obj(s.perf) && Array.isArray(s.polLedger) &&
      obj(s.date) && num(s.date.y) && s.date.y >= 0 && Math.floor(s.date.y) === s.date.y &&
      num(s.date.m) && s.date.m >= 1 && s.date.m <= 12 && Math.floor(s.date.m) === s.date.m &&
      num(s.lv) && s.lv >= 0 && s.lv < (ST.cfg.ranks.count || 14) && Math.floor(s.lv) === s.lv &&
      num(s.age) && num(s.stats.months) && s.stats.months >= 0 &&
      ['rep', 'sub', 'net', 'health'].every(function (k) { return num(s.attrs[k]); });
    if (!core || !safeTree(s, 0) || !optional(s.name, function (x) { return typeof x === 'string'; })) return false;
    if (!objectArrays(s, ['polLedger', 'projects', 'chains', 'punish', 'docs', 'cvLog', 'perfLog',
        'postHis', 'careerPosts', 'dutyLedger', 'reviewLog', 'followQueue', 'followBacklog',
        'followHandover', 'people', 'pool', 'assetLog', 'loans', 'trapLedger', '_deferredIncidents',
        'decisionCases', 'annualReports', 'disciplineEvidence', 'seniorRounds']) ||
        !objectFields(s, ['rng', 'pay', 'acc', 'entry', 'asset', 'family', 'skipLedger', 'evSkip',
          'evShow', 'fpShow', 'sceneShow', 'linkState', '_monthSrcUsed', 'panelBase', 'panelY0',
          'worldAxis', 'pendingReview', 'pendingOffer', 'perfPlan', 'over', 'stocks', 'careerDiag', 'riskLedger']) ||
        !textFields(s.post, ['band', 'kind', 'title', 'deptName', 'lineOrg', 'sys', 'line',
          'prov', 'city', 'county', 'town', 'place']) ||
        !objectFields(s.post, ['org']) || !optional(s.post.clusters, strings)) return false;
    if (s.post.org && !textFields(s.post.org, ['top', 'mid', 'sec', 'sub'])) return false;
    if (s.acc && !objectFields(s.acc, ['byTier'])) return false;
    if (s.asset && (!objectArrays(s.asset, ['loans', 'illicitProps', 'illicitStocks']) ||
        !objectFields(s.asset, ['stocks', 'propertyBasis']))) return false;
    if (s.family && (!objectArrays(s.family, ['kidAt']) ||
        !objectFields(s.family, ['spouse', 'courting', 'courtSince', 'since', 'childAt', 'acts']))) return false;
    function date(v) { return obj(v) && Number.isInteger(v.y) && v.y >= 1 &&
      Number.isInteger(v.m) && v.m >= 1 && v.m <= 12; }
    function numbers(v, keys) { return obj(v) && keys.every(function (k) { return num(v[k]); }); }
    var roundLevels = {};
    if (!(s.seniorRounds || []).every(function (r) {
      if (!Number.isInteger(r.lv) || !ST.svc.promote.requiresVacancy(r.lv) || roundLevels[r.lv] ||
          !Number.isInteger(r.y) || r.y < 1 || r.y > s.date.y || typeof r.won !== 'boolean') return false;
      roundLevels[r.lv] = true;
      return true;
    })) return false;
    if (s.pendingOffer && s.pendingOffer.seniorYear != null &&
        (s.pendingOffer.seniorYear !== s.date.y || s.pendingOffer.type !== 'promote' ||
          !ST.svc.promote.requiresVacancy(s.lv) || s.pendingOffer.targetLv !== s.lv + 1 ||
          !(s.seniorRounds || []).some(function (r) { return r.lv === s.lv && r.y === s.date.y && r.won; }) ||
          !Array.isArray(s.pendingOffer.list) || s.pendingOffer.list.length !== 1)) return false;
    function judgment(v) {
      return obj(v) && ['amount', 'baseMonths', 'months', 'returnedPrincipal', 'outstanding'].every(function (k) {
        return num(v[k]) && Number.isInteger(v[k]) && v[k] >= 0;
      }) && v.months > 0 && v.months <= v.baseMonths &&
        typeof v.confession === 'boolean' && typeof v.fullRestitution === 'boolean' &&
        typeof v.model === 'string';
    }
    function consequence(v) {
      return obj(v) && ['publicity', 'accident'].indexOf(v.kind) >= 0 &&
        ['loss', 'deaths', 'injuries'].every(function (k) {
          return num(v[k]) && Number.isInteger(v[k]) && v[k] >= 0;
        }) && typeof v.description === 'string';
    }
    if (s.over && !optional(s.over.judgment, judgment) ||
        !(s.punish || []).every(function (p) { return optional(p.judgment, judgment); }) ||
        !(s.reviewLog || []).every(function (r) { return optional(r.judgment, judgment); }) ||
        s.asset && !optional(s.asset.recoveredPrincipal, function (v) {
          return num(v) && Number.isInteger(v) && v >= 0;
        })) return false;
    if (!optional(s.attrs.risk, function (x) { return num(x) && x >= 0 && x <= 100; }) ||
        !optional(s.reviewRisk, function (x) { return num(x) && x >= 0 && x <= 100; }) ||
        s.riskLedger && !Object.keys(s.riskLedger).every(function (n) {
          return ['integrity', 'style', 'duty', 'loyalty', 'oversight'].indexOf(n) >= 0 &&
            num(s.riskLedger[n]) && s.riskLedger[n] >= 0;
        })) return false;
    var factIds = {};
    if (!(s.disciplineEvidence || []).every(function (e) {
      if (typeof e.uid !== 'string' || !e.uid || factIds[e.uid]) return false;
      factIds[e.uid] = true;
      return date(e) && ['integrity', 'style', 'duty', 'loyalty', 'oversight'].indexOf(e.nature) >= 0 &&
        num(e.points) && e.points > 0 && e.points <= 100 &&
        typeof e.proven === 'boolean' && typeof e.mitigable === 'boolean' &&
        optional(e.amount, function (v) { return num(v) && v >= 0 && Number.isInteger(v); }) &&
        optional(e.criminal, function (v) { return typeof v === 'boolean'; }) &&
        optional(e.judicialHandled, function (v) { return typeof v === 'boolean'; }) &&
        optional(e.consequence, consequence) &&
        ['pending', 'handled', 'exempt'].indexOf(e.status) >= 0 &&
        typeof e.note === 'string' && optional(e.closedAt, date) &&
        (e.status === 'pending' || date(e.closedAt));
    }) || s.pendingReview && !optional(s.pendingReview.evidenceIds, strings)) return false;
    function diag(v) {
      return numbers(v, ['year', 'months', 'eligibleMonths', 'orgAttempts', 'ownAttempts',
        'passed', 'crossMonth', 'projectOffers']) && obj(v.blockers) &&
        Object.keys(v.blockers).every(function (k) { return num(v.blockers[k]); }) &&
        typeof v.current === 'string' && optional(v.since, date) &&
        optional(v.last, function (a) { return date(a) && num(a.p) && typeof a.ok === 'boolean'; });
    }
    if (s.careerDiag && (!date(s.careerDiag.since) || !objects(s.careerDiag.months) ||
        !objects(s.careerDiag.attempts) || !s.careerDiag.months.every(function (m) {
          return date(m) && typeof m.observed === 'boolean' && typeof m.eligible === 'boolean' &&
            strings(m.blockers) && numbers(m, ['crossMonth', 'projectOffers']);
        }) || !s.careerDiag.attempts.every(function (a) {
          return date(a) && num(a.p) && typeof a.org === 'boolean' && typeof a.called === 'boolean' &&
            typeof a.ok === 'boolean' && typeof a.reason === 'string';
        }))) return false;
    if (!(s.annualReports || []).every(function (r) {
      return Number.isInteger(r.year) && r.year >= 1 &&
        numbers(r, ['pol', 'cash', 'subsidy']) && objects(r.posts) &&
        r.posts.every(function (p) { return date(p) && optional(p.end, date) && typeof p.title === 'string'; }) &&
        objects(r.keyItems) && r.keyItems.every(function (it) {
          return date(it) && textFields(it, ['title', 'body', 'outcome', 'ownerPlace']);
        }) && objects(r.responsibilities) && r.responsibilities.every(function (it) {
          return date(it) && textFields(it, ['title', 'outcome']);
        }) && objects(r.punishments) && r.punishments.every(function (p) {
          return textFields(p, ['name', 'note']);
        }) && objects(r.projects) && r.projects.every(function (p) {
          return numbers(p, ['stage', 'total']) && textFields(p, ['name', 'ownerPlace', 'dept']) &&
            typeof p.own === 'boolean' && typeof p.done === 'boolean' && typeof p.scheduled === 'boolean';
        }) && numbers(r.perf, ['score', 'rawScore']) && typeof r.perf.band === 'string' &&
        numbers(r.duties, ['count']) && obj(r.duties.byTier) && obj(r.panels) && diag(r.diagnosis) &&
        optional(r.governance, function (g) { return numbers(g, ['pol']); });
    })) return false;
    if (s.monthEvents != null) {
      var me = s.monthEvents;
      if (!obj(me) || !objects(me.items) || !objects(me.done) ||
          !optional(me.incidentQueue, strings) || !me.items.every(function (it) {
            return typeof it.uid === 'string' && typeof it.tplId === 'string' &&
              objectFields(it, ['fw', 'link']);
          })) return false;
    }
    if (s.pendingOffer && (!Array.isArray(s.pendingOffer.list) || !s.pendingOffer.list.length ||
        ['promote', 'reuse', 'rotate', 'idle', 'demote'].indexOf(s.pendingOffer.type) < 0 ||
        !s.pendingOffer.list.every(function (p) {
          return obj(p) && num(p.lv) && typeof p.title === 'string' && obj(p.org);
        }))) return false;
    if (!(s.projects || []).every(function (p) {
      return typeof p.id === 'string' && strings(p.stages) && p.stages.length > 0 &&
        Number.isInteger(p.n) && p.n === p.stages.length &&
        Number.isInteger(p.stageIdx) && p.stageIdx >= 0 && p.stageIdx <= p.n &&
        num(p.size) && p.size > 0 && objectArrays(p, ['settled', 'former']) &&
        optional(p.approvalPolCredited, function (x) { return typeof x === 'boolean'; });
    })) return false;
    return (s.decisionCases || []).every(function (c) {
      return typeof c.id === 'string' && typeof c.uid === 'string' && num(c.size) && num(c.dueAt) &&
        objects(c.history) && objectFields(c, ['resourceAtChoice', 'originalPan']) &&
        optional(c.businessResult, function (x) { return typeof x === 'boolean'; }) &&
        (c.status !== 'irregular' || c.resourceAtChoice && num(c.resourceAtChoice.pressure));
    });
  }
  function ready(s) {
    try { return prepare(s); } catch (e) { return null; }
  }

  /* 存档序列化。2026-11-09 起 monthEvents / pool 一并保留（见文件头修订说明）：
   * 读档必须原样回放当月事件，不能重抽。 */
  function compact(s) {
    if (!s || typeof s !== 'object') return s;
    return JSON.parse(JSON.stringify(s));
  }

  /* 读档后准备：重算岗位显示；只有老档（无当月事件）才补放兜底。
   * 正常档的 monthEvents / pool 已随存档保留，绝不清空、绝不重抽。 */
  function prepare(s) {
    if (!s || typeof s !== 'object') return null;
    if (!s.evSkip || typeof s.evSkip !== 'object' || Array.isArray(s.evSkip)) s.evSkip = {};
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
    if (ST.svc.punish) ST.svc.punish.ensureEvidence(s);
    /* 绩效处置状态（4.4 培训/转岗/劝退阶梯）：老档没有，视为「不在培训期」 */
    if (s.perfPlan === undefined) s.perfPlan = null;
    if (typeof s.failStreak === 'number') delete s.failStreak;
    if (!s.skipLedger) s.skipLedger = {};
    if (!s.panelY0) s.panelY0 = null;
    if (ST.svc.postpath && ST.svc.postpath.refresh) ST.svc.postpath.refresh(s, false);
    /* 读档补放：仅老档（存档里没有当月事件）才走这里。正常档的月事件
     * 已随存档原样保留，绝不能重抽——'draw' 是持久流，重放必换一套
     * （用户 2026-11-09 报告「刷新一次换一次事件」的根因，已改为落盘回放）。 */
    if (!(s.monthEvents && Array.isArray(s.monthEvents.items)) &&
        ST.svc.gen && ST.svc.gen.monthly) {
      try { ST.svc.gen.monthly(s); } catch (e) { /* 补放失败留空，由下月理论路径兜底 */ }
    }
    if (ST.svc.office && ST.svc.gen && ST.svc.gen.reconcileOffice) ST.svc.gen.reconcileOffice(s);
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
      return keyOf(slot, 'auto');
    },

    /* ---- 自动存档（引擎每次推进后写一行，留一个“续玩”故事位） ---- */
    write: function (s) { return writeState(AUTO, s); },

    /* 读档：读 auto 格，旧版单槽存档首次读档时迁入 slot.0 */
    read: function () {
      var s = ready(_parse(_get(AUTO)));
      if (!s && _get(LEGACY)) { R.save.migrate(); s = ready(_parse(_get(AUTO))); }
      if (!s) s = ready(_parse(_get(SLOTS[0])));   /* 给 slot.0 旧存档续命 */
      return s;
    },

    clear: function () { return _del(AUTO); },

    /* ---- 手动 slot：写/读/删 ---- */
    slotWrite: function (s, slot) {
      return writeState(keyOf(slot === false ? 0 : slot, 0), s);
    },

    slotRead: function (slot) {
      var s = _parse(_get(keyOf(slot, 0)));
      if (!s) return null;
      return ready(s);
    },

    slotRemove: function (slot) { return _del(keyOf(slot, 0)); },

    /* 读档：把指定槽位的内容作为当前进度（覆盖自动存档），供 mount 续玩 */
    loadSlot: function (slot) {
      var n = slotOfArg(slot, 'auto');
      var key = keyOf(slot, 'auto');
      var raw = _get(key);
      if (!raw) return null;
      var s = _parse(raw);
      if (!s) return null;
      s = ready(s);
      if (!s) return null;
      if (typeof n === 'number') {          /* 仅手动槽位：落地成 auto 格，接上一局 */
        if (!writeState(AUTO, s)) return null;
      }
      return s;
    },

    deleteSlot: function (slot) {
      var n = slotOfArg(slot, null);
      if (n === null || n === 'auto') return false;
      return _del(SLOTS[n]);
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
      info.slot = slotOfArg(slot, 'auto');
      /* 存档里 date.y 是局内年序号，列表要显示真实年月（用户 2026-11-11）。
       * baseOf(s) 让老档（无 baseYear）与新档各自按自己的起点翻译，不串味。 */
      var CAL = ST.cfg && ST.cfg.calendar;
      info.dateStr = (info.date && (info.date.y || info.date.m))
        ? (CAL ? CAL.fmtObj(info.date, CAL.baseOf(s))
               : (info.date.y + '年' + info.date.m + '月'))
        : '—';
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
        return _del(LEGACY);
      }
      return ok;
    },

    /* 导出：把当前进度转成一串 base64 文本（旧版 import/export） */
    exportText: function (s) {
      var json = JSON.stringify(compact(s));
      return btoa(unescape(encodeURIComponent(json)));
    },

    /* 导入：把 base64 文本写进指定槽位（默认 auto，UI 可显式指定 slot.0） */
    importText: function (txt, slot) {
      var s;
      try {
        var json = decodeURIComponent(escape(atob((txt || '').trim())));
        s = JSON.parse(json);
      } catch (e) {
        throw new Error('存档码格式不对');
      }
      if (!s || !s.v) throw new Error('存档格式不对');
      if (!validImport(s)) throw new Error('存档缺少必要的游戏状态或数值无效');
      if (slot == null) slot = 'auto';
      return R.save.slotWrite(s, slot);
    }
  };
  return R.save;
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
