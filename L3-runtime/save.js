/* ============================================================================
 * L3-runtime / save.js —— 多槽位存档（localStorage）
 * ----------------------------------------------------------------------------
 * 槽位分布：
 *   st.save.v2.slot.0 ~ slot.8    手动存档（9 份，一档一格）
 *   st.save.v2.auto             自动存档（每次推进/关键节点写一行，存档页默认续玩）
 *   Android 单端新核心使用 v2 命名空间；v1 旧档不迁移、不读取。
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
  /* 导入存档码长度上限（字符）：生涯后期存档 JSON 为 MB 级、base64 后
   * 数百万字符，16Mi 字符留足余量；无上限时粘贴超大文本会在 atob/JSON.parse
   * 前就把内存顶满（外部分析 R7）。超限在解码前拒绝，不动现有槽位。 */
  var MAX_IMPORT_CHARS = 16 * 1024 * 1024;
  var KEY_PREFIX = 'st.save.v2';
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
    /* 落盘前剪状态层日志（cvLog 定长、polLedger 按年汇总）：存量大档
     * 首次保存即瘦身，不必等进月。剪枝失败不阻断存档本身。 */
    try {
      if (ST.svc.matterCore && ST.svc.matterCore.pruneStateLogs)
        ST.svc.matterCore.pruneStateLogs(s);
    } catch (e) { /* 剪枝异常不丢档 */ }
    try { return _set(key, JSON.stringify(s)); } catch (e) { return false; }
  }

  /* 格式检查：带 v 标记的状态体才算存档 */
  function _parse(raw) {
    if (!raw) return null;
    var s;
    try { s = JSON.parse(raw); } catch (e) { return null; }
    if (!s || typeof s !== 'object' || !s.v) return null;
    return s;
  }

  /* core2（新事务核心）结构校验：导入砖档的根源是此前完全不查 core2，
   * 坏档导入后 ensure() 静默重置五本账/项目/班子。现导入前逐项查，
   * 返回中文原因（null=合格），importText 把原因抛给 UI 提示玩家。 */
  function core2Problem(s) {
    function obj(v) { return v && typeof v === 'object' && !Array.isArray(v); }
    function num(v) { return typeof v === 'number' && isFinite(v); }
    function objs(v) { return Array.isArray(v) && v.every(obj); }
    if (!obj(s) || !obj(s.core2))
      return '缺少新核心数据 core2（旧版存档或存档码不完整），请用当前版本重新导出后再导入';
    var c = s.core2;
    if (c.schema !== 3 && c.schema !== 2)
      return 'core2 版本不受支持（schema=' + c.schema + '），请用当前版本重新导出';
    if (!num(c.month) || c.month < 0) return 'core2.month 无效';
    if (!obj(c.ledgers)) return 'core2 缺少五本账 ledgers';
    var badLedger = ['trust', 'team', 'rep', 'risk'].filter(function (k) {
      return !num(c.ledgers[k]) || c.ledgers[k] < 0 || c.ledgers[k] > 100;
    });
    if (badLedger.length) return 'core2 五本账数值无效：' + badLedger.join('、');
    if (!num(c.ledgers.achievement)) return 'core2 政绩账 achievement 无效';
    if (!objs(c.matters)) return 'core2.matters 不是事项数组';
    if (!c.matters.every(function (m) {
      return typeof m.id === 'string' && typeof m.status === 'string';
    })) return 'core2.matters 有事项缺 id/status';
    if (!objs(c.projects)) return 'core2.projects 不是项目数组';
    if (!c.projects.every(function (pr) {
      return typeof pr.id === 'string' && typeof pr.name === 'string' &&
        num(pr.progress) && typeof pr.status === 'string';
    })) return 'core2.projects 有项目缺 id/name/progress/status';
    if (!obj(c.perfYear) || !num(c.perfYear.weighted) || !num(c.perfYear.weight) ||
        !objs(c.perfYear.items)) return 'core2.perfYear 绩效年账结构无效';
    var arrFields = ['ledgerEntries', 'achievementLedger', 'riskLedger',
      'resultLog', 'perfHistory', 'consequences'];
    for (var i = 0; i < arrFields.length; i++) {
      var k = arrFields[i];
      if (c[k] != null && !Array.isArray(c[k])) return 'core2.' + k + ' 不是数组';
    }
    if (c.team != null && (!obj(c.team) || !objs(c.team.members)))
      return 'core2.team 班子结构无效';
    if (c.grassrootsCadres != null &&
        (!obj(c.grassrootsCadres) || !objs(c.grassrootsCadres.cadres)))
      return 'core2.grassrootsCadres 基层干部结构无效';
    return null;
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
    if (!core || !safeTree(s, 0) || core2Problem(s) || !optional(s.name, function (x) { return typeof x === 'string'; })) return false;
    if (!objectArrays(s, ['polLedger', 'projects', 'chains', 'punish', 'docs', 'cvLog', 'perfLog',
        'postHis', 'careerPosts', 'dutyLedger', 'reviewLog', 'followQueue', 'followBacklog',
        'followHandover', 'people', 'pool', 'assetLog', 'loans', 'trapLedger', '_deferredIncidents',
        'decisionCases', 'annualReports', 'disciplineEvidence', 'seniorRounds', 'seniorVacancyChecks', 'businessFlows']) ||
        !objectFields(s, ['rng', 'pay', 'acc', 'entry', 'asset', 'family', 'skipLedger', 'evSkip',
          'evShow', 'fpShow', 'sceneShow', 'linkState', '_monthSrcUsed', 'panelBase', 'panelY0',
          'worldAxis', 'pendingReview', 'pendingOffer', 'perfPlan', 'over', 'stocks', 'careerDiag', 'riskLedger',
          'caseFactShown', 'canon', 'lastInspection']) ||
        !textFields(s.post, ['band', 'kind', 'title', 'deptName', 'lineOrg', 'sys', 'line',
          'prov', 'city', 'county', 'town', 'place']) ||
        !objectFields(s.post, ['org']) || !optional(s.post.clusters, strings) || !optional(s.post.hats,strings)) return false;
    if (s.post.org && !textFields(s.post.org, ['top', 'mid', 'sec', 'sub'])) return false;
    if (s.acc && !objectFields(s.acc, ['byTier'])) return false;
    if (s.asset && (!objectArrays(s.asset, ['loans', 'illicitProps', 'illicitStocks']) ||
        !objectFields(s.asset, ['stocks', 'propertyBasis']))) return false;
    if (s.family && (!objectArrays(s.family, ['kidAt']) ||
        !objectFields(s.family, ['spouse', 'courting', 'courtSince', 'since', 'childAt', 'acts']))) return false;
    function date(v) { return obj(v) && Number.isInteger(v.y) && v.y >= 1 &&
      Number.isInteger(v.m) && v.m >= 1 && v.m <= 12; }
    function numbers(v, keys) { return obj(v) && keys.every(function (k) { return num(v[k]); }); }
    function facts(v) {
      /* 方案A：scenario-fill 语料已删，旧档 caseFacts 只验结构不验轴值。 */
      return obj(v);
    }
    function factResult(v) {
      return obj(v) && ['verified','pending','improper'].indexOf(v.status) >= 0 &&
        facts(v.caseFacts) && strings(v.pending);
    }
    function scene(v) { return obj(v) && typeof v.body === 'string' && strings(v.targetBands); }
    function episode(v) {
      /* 方案A：business-cases 语料已删，旧档 businessFlow 只验结构。 */
      return obj(v) && typeof v.key === 'string' &&
        Number.isInteger(v.step) && v.step >= 0;
    }
    function follow(v) {
      return obj(v) && optional(v.businessFlow, episode) && ['root','parent'].every(function (k) {
        return optional(v[k], function (ref) {
          return obj(ref) && optional(ref.scene, scene) &&
            optional(ref.choice, function (choice) {
              return obj(choice) && optional(choice.factResult, factResult);
            });
        });
      });
    }
    if (!(s.pool || []).every(function (it) {
      return typeof it.uid === 'string' && typeof it.tplId === 'string' && optional(it.caseFacts, facts);
    }) || !(s.followQueue || []).concat(s.followBacklog || []).every(follow) ||
        !(s.businessFlows || []).every(function (f) {
          return episode(f) && typeof f.id === 'string' && objects(f.history) && Array.isArray(f.residual) &&
            f.residual.every(function (n) { return Number.isInteger(n) && n >= 0; });
        }) || s.caseFactShown && !Object.values(s.caseFactShown).every(Number.isInteger)) return false;
    var roundLevels = {};
    var checkYears = {}, checkProgress = {};
    if (!(s.seniorVacancyChecks || []).every(function (r) {
      var grade = s.rankSystem === 'foundation' ? r.lv : legacyLv(r.lv);
      var key = r.lv + '|' + r.y, period = r.lv + '|' + r.rankMonth;
      if (!Number.isInteger(r.lv) || !ST.svc.promote.requiresVacancy(grade) ||
          !Number.isInteger(r.y) || r.y < 1 || r.y > s.date.y || checkYears[key] ||
          !Number.isInteger(r.rankMonth) || r.rankMonth < 0 || r.rankMonth > s.stats.months ||
          !Number.isInteger(r.attempt) || r.attempt < 1 ||
          !num(r.opening) || r.opening < 0 || r.opening > 1 ||
          ['none', 'unavailable', 'open'].indexOf(r.status) < 0) return false;
      var previous = checkProgress[period];
      if (previous ? r.y <= previous.y || r.attempt !== previous.attempt + 1 : r.attempt > 2) return false;
      checkYears[key] = r;
      checkProgress[period] = r;
      return true;
    })) return false;
    /* 履职画像轮次保留作出决定时的分数。只校验快照结构与排序一致性，
     * 不用新版配置重算，避免调平后取消旧版已经获准的任命。 */
    function candidateSnapshot(r, lv) {
      var p = r.profile;
      return typeof r.id === 'string' && /^candidate-[1-9]\d*$/.test(r.id) &&
        typeof r.label === 'string' && num(r.score) && r.score >= 0 &&
        num(r.baseS) && num(r.bonus) && num(r.eduBoost) && r.eduBoost > 0 &&
        Number.isInteger(r.tie) && r.tie >= 0 && r.tie <= 4294967295 &&
        obj(r.f) && obj(r.w) && obj(p) && p.lv === lv && num(p.age) &&
        ['bachelor', 'master', 'doctor'].indexOf(p.education) >= 0 &&
        obj(p.date) && num(p.date.y) && obj(p.stats) && num(p.stats.months) &&
        num(p.lastPromoMonth) && num(p.lastMoveMonth) && obj(p.post) && p.post.lv === lv &&
        typeof p.post.title === 'string' && typeof p.post.deptName === 'string' &&
        obj(p.attrs) && ['net', 'sub', 'rep', 'health'].every(function (k) { return num(p.attrs[k]); }) &&
        num(p.reviewRisk) && obj(p.perf) && num(p.perf.score) &&
        ['good', 'excellent'].indexOf(p.perf.band) >= 0 && objects(p.perfLog) &&
        objects(p.polLedger) && p.polLedger.every(function (e) { return num(e.y) && num(e.amount); }) &&
        objects(p.punish) && p.synthetic === true &&
        ['f1', 'f2', 'f3', 'f4', 'f5', 'f7'].every(function (k) { return num(r.f[k]); }) &&
        ['perf', 'pol', 'net', 'sub', 'rep', 'clean'].every(function (k) { return num(r.w[k]); });
    }
    if (!(s.seniorRounds || []).every(function (r) {
      var grade = s.rankSystem === 'foundation' ? r.lv : legacyLv(r.lv);
      if (!Number.isInteger(r.lv) || !ST.svc.promote.requiresVacancy(grade) || roundLevels[r.lv] ||
          !Number.isInteger(r.y) || r.y < 1 || r.y > s.date.y || typeof r.won !== 'boolean') return false;
      roundLevels[r.lv] = true;
      var supplyCheck = checkYears[r.lv + '|' + r.y];
      if (supplyCheck && supplyCheck.status !== 'open') return false;
      if (r.model != null) {
        if (['profile-v1', 'profile-v2'].indexOf(r.model) < 0 || !num(r.playerScore) || r.playerScore < 0 ||
            !Number.isInteger(r.playerRank) || !objects(r.candidates) ||
            !r.candidates.length || r.candidates.length > 256) return false;
        var slots = r.model === 'profile-v2' ? r.slots : 1;
        if (!Number.isInteger(slots) || slots < 1 || slots >= r.candidates.length + 1) return false;
        if (r.model === 'profile-v2') {
          var seatIds = {};
          if (!objects(r.seats) || r.seats.length !== slots || !r.seats.every(function (c) {
            if (typeof c.seat !== 'string' || !c.seat || seatIds[c.seat] || c.lv !== r.lv + 1 ||
                typeof c.title !== 'string' || typeof c.deptName !== 'string' || !obj(c.org) ||
                typeof c.org.top !== 'string' || ['promote', 'idle'].indexOf(c.type) < 0) return false;
            seatIds[c.seat] = true;
            return true;
          })) return false;
        }
        var ids = {}, playerTie = ST.svc.rng.at(s.seed, 'senior-tie-player|' + r.y + '|' + grade).s;
        var ahead = 0;
        if (!r.candidates.every(function (c) {
          if (!candidateSnapshot(c, r.lv) || ids[c.id]) return false;
          ids[c.id] = true;
          var tie = ST.svc.rng.at(s.seed, 'senior-tie-' + c.id + '|' + r.y + '|' + grade).s;
          if (c.tie !== tie) return false;
          if (c.score > r.playerScore || c.score === r.playerScore &&
              (c.tie < playerTie || c.tie === playerTie && c.id < 'player')) ahead++;
          return true;
        }) || r.playerRank !== ahead + 1 || r.won !== (r.playerRank <= slots)) return false;
      }
      return true;
    })) return false;
    if (s.pendingOffer && s.pendingOffer.seniorYear != null &&
        (s.pendingOffer.seniorYear !== s.date.y || s.pendingOffer.type !== 'promote' ||
          !ST.svc.promote.requiresVacancy(s.rankSystem === 'foundation' ? s.lv : legacyLv(s.lv)) ||
          s.pendingOffer.targetLv !== s.lv + 1 ||
          !(s.seniorRounds || []).some(function (r) { return r.lv === s.lv && r.y === s.date.y && r.won; }) ||
          !Array.isArray(s.pendingOffer.list) || !s.pendingOffer.list.length ||
          (s.pendingOffer.placement != null && ['idle','active'].indexOf(s.pendingOffer.placement) < 0) ||
          !s.pendingOffer.list.every(function (c) {
            return c.lv === s.pendingOffer.targetLv &&
              (!s.pendingOffer.placement || (c.type === 'idle') === (s.pendingOffer.placement === 'idle'));
          }) ||
          s.pendingOffer.list.length > (s.rankSystem === 'foundation' && s.lv >= 10 ? ST.cfg.move.slots.senior : 2))) return false;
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
        optional(v.vacancyChecks, num) &&
        optional(v.last, function (a) { return date(a) && (a.p === null || num(a.p)) && typeof a.ok === 'boolean'; });
    }
    if (s.careerDiag && (!date(s.careerDiag.since) || !objects(s.careerDiag.months) ||
        !objects(s.careerDiag.attempts) || !s.careerDiag.months.every(function (m) {
          return date(m) && typeof m.observed === 'boolean' && typeof m.eligible === 'boolean' &&
            strings(m.blockers) && numbers(m, ['crossMonth', 'projectOffers']);
        }) || !s.careerDiag.attempts.every(function (a) {
          return date(a) && (a.p === null || num(a.p)) && typeof a.org === 'boolean' && typeof a.called === 'boolean' &&
            typeof a.ok === 'boolean' && typeof a.reason === 'string' &&
            optional(a.S, num) && optional(a.rank, function (n) { return Number.isInteger(n) && n > 0; }) &&
            optional(a.vacancyChecked, function (v) { return typeof v === 'boolean'; }) &&
            optional(a.opening, function (n) { return num(n) && n >= 0 && n <= 1; }) &&
            optional(a.vacancyAttempt, function (n) { return Number.isInteger(n) && n > 0; }) &&
            optional(a.total, function (n) { return Number.isInteger(n) && n > 0; });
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
        numbers(r.duties, ['count']) && obj(r.duties.byTier) &&
        ['total', 'personal', 'delegated', 'deferred', 'returned', 'meetingAbsent']
          .every(function (k) { return optional(r.duties[k], num); }) &&
        optional(r.duties.byAction, obj) && optional(r.duties.source, function (x) {
          return typeof x === 'string'; }) &&
        optional(r.cashBeforeSubsidy, num) && optional(r.cashAfterSubsidy, num) &&
        optional(r.cashBasis, function (x) { return typeof x === 'string'; }) &&
        optional(r.cashNote, function (x) { return typeof x === 'string'; }) &&
        obj(r.panels) && diag(r.diagnosis) &&
        optional(r.governance, function (g) { return numbers(g, ['pol']); });
    })) return false;
    if (s.lastInspection && !(date(s.lastInspection) &&
        typeof s.lastInspection.ok === 'boolean' &&
        optional(s.lastInspection.senior, function (x) { return typeof x === 'boolean'; }) &&
        optional(s.lastInspection.seat, function (x) { return typeof x === 'string'; }) &&
        ['rank', 'total', 'slots'].every(function (k) {
          return optional(s.lastInspection[k], function (n) {
            return Number.isInteger(n) && n > 0; });
        }) &&
        optional(s.lastInspection.strong, strings) &&
        optional(s.lastInspection.weak, strings) &&
        optional(s.lastInspection.reason, function (x) { return typeof x === 'string'; }) &&
        optional(s.lastInspection.candidates, function (cs) {
          return objects(cs) && cs.every(function (c) {
            return typeof c.name === 'string' &&
              optional(c.title, function (x) { return typeof x === 'string'; }) &&
              optional(c.player, function (x) { return typeof x === 'boolean'; }) &&
              c.score === undefined;
          });
        }))) return false;
    if (s.monthEvents != null) {
      var me = s.monthEvents;
      if (!obj(me) || !objects(me.items) || !objects(me.done) ||
          !optional(me.incidentQueue, strings) || !me.items.every(function (it) {
            return typeof it.uid === 'string' && typeof it.tplId === 'string' &&
              optional(it.fw, follow) && objectFields(it, ['link']) && optional(it.caseFacts, facts) &&
              optional(it.originFacts, facts) && optional(it.originScene, function (v) {
                return scene(v) && objects(v.opts);
              });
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
    function meeting(m,c) {
      var results = ['adopted','modified','deferred','rejected'];
      return obj(m) && m.v === 1 && typeof m.id === 'string' && typeof m.jurisdiction === 'string' &&
        ['town','county','city','province','central'].indexOf(m.band) >= 0 &&
        ['party','gov','both'].indexOf(m.route) >= 0 && results.indexOf(m.result) >= 0 &&
        num(m.createdAt) && num(m.factor) && m.factor > 0 && m.factor <= 1 &&
        obj(m.action) && ['original','phased','coordinate'].indexOf(m.action.approach) >= 0 &&
        ['support','modify','defer','reject'].indexOf(m.action.position) >= 0 &&
        objects(m.sessions) && m.sessions.length > 0 && m.sessions.every(function (v) {
          return typeof v.id === 'string' && typeof v.name === 'string' && ['party','gov'].indexOf(v.type) >= 0 &&
            results.indexOf(v.result) >= 0 && obj(v.access) &&
            ['chair','member','observer','none'].indexOf(v.access.role) >= 0 &&
            typeof v.access.vote === 'boolean' && typeof v.access.chair === 'boolean' &&
            objects(v.members) && v.members.every(function (r) {
              return typeof r.name === 'string' && typeof r.title === 'string' && typeof r.reason === 'string' &&
                typeof r.member === 'boolean' && typeof r.me === 'boolean' &&
                ['support','modify','defer','reject'].indexOf(r.position) >= 0;
            });
        }) && obj(m.responsibility) && Object.keys(m.responsibility).every(function (k) { return num(m.responsibility[k]); }) &&
        obj(m.proposal) && obj(m.proposal.ins) && m.proposal.ins.uid === c.uid &&
        objects(m.proposal.ins.opts) && m.proposal.ins.opts.length > 0 && obj(m.proposal.opt) &&
        objects(m.rounds) && optional(m.tasks,objects) &&
        optional(m.supplements,function (v) { return objects(v) && v.every(function (r) {
          return numbers(r,['at','dueAt','quality']) && ['waiting','received','returned'].indexOf(r.status) >= 0 &&
            facts(r.original) && optional(r.verified,facts);
        }); }) &&
        optional(m.credited,function (v) { return typeof v === 'boolean'; }) &&
        optional(m.credit,function (v) { return obj(v) && numbers(v,['at','pol']) && obj(v.responsibility); });
    }
    return (s.decisionCases || []).every(function (c) {
      return typeof c.id === 'string' && typeof c.uid === 'string' && num(c.size) && num(c.dueAt) &&
        objects(c.history) && objectFields(c, ['resourceAtChoice', 'originalPan']) && optional(c.factResult, factResult) &&
        optional(c.businessResult, function (x) { return typeof x === 'boolean'; }) &&
        optional(c.meeting,function (m) { return meeting(m,c); }) &&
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
  /* M0 1c：band 标识 national→central。老档（存档 v1）里仍存旧值 'national'，
   * 读档时统一映射到新值，避免老档打不开/岗位显示错乱（存档兼容 DoD）。
   * 只改 band 字段且仅当值恰为 'national'；递归覆盖 post / pending / 候选等嵌套对象。 */
  function migrateBand(v) {
    if (!v || typeof v !== 'object') return;
    if (Array.isArray(v)) { v.forEach(migrateBand); return; }
    ['band','poolBand','postBand','ownerBand'].forEach(function (k) {
      if (v[k] === 'national' || v[k] === 'ministry') v[k] = 'central';
    });
    Object.keys(v).forEach(function (k) {
      if (k === 'band') return;
      var child = v[k];
      if (child && typeof child === 'object') migrateBand(child);
    });
  }

  function legacyLv(n, post) {
    if (!Number.isInteger(n) || n < 2 || n > 13) return n;
    if (n >= 11) return post && /国家元首|委员会中央主席|中央委员会主席|^主席$/.test(post.title || '') ? 13 : 12;
    return n + 1;
  }
  function migrateRanks(s) {
    if (s.rankSystem === 'foundation') return false;
    // Pre-foundation saves had a single director-clerk grade. Migrate named
    // grade fields only; times, evidence scores and event IDs keep their meaning.
    function rank(row, field, post) {
      if (row && typeof row[field] === 'number') row[field] = legacyLv(row[field], post);
    }
    function job(p) {
      if (!p) return;
      rank(p, 'lv', p);
      ['title','base'].forEach(function (k) {
        if (p[k] === '主任科员') p[k] = '四级主任科员';
        else if (p[k] === '委员会中央主席') p[k] = '中央委员会主席';
      });
      ['deptName','lineOrg','dept'].forEach(function (k) {
        if (typeof p[k] === 'string') p[k] = p[k].replace(/委员会中央/g, '中央委员会');
      });
      if (p.org && p.org.top === '委员会中央') p.org.top = '中央委员会';
      if (p.requires) rank(p.requires, 'lv');
    }
    rank(s, 'lv', s.post);
    job(s.post);
    (s.postHis || []).forEach(job);
    (s.seniorRounds || []).forEach(function (r) { rank(r, 'lv'); });
    (s.seniorVacancyChecks || []).forEach(function (r) { rank(r, 'lv'); });
    (s.punish || []).forEach(function (r) {
      ['lv','fromLv','toLv'].forEach(function (k) { rank(r, k); });
    });
    (s.docs || []).forEach(function (r) { if (r.kind === '任免') rank(r, 'from'); });
    if (s.pendingOffer) {
      (s.pendingOffer.list || []).forEach(job);
      rank(s.pendingOffer, 'targetLv');
    }
    s.rankSystem = 'foundation';
    return true;
  }

  function migrateOffice(s) {
    var I = ST.cfg.institutions, PP = ST.svc.postpath;
    var p = s.post;
    if (!I || !PP || !p || !p.org) return;
    var line = I.lineOf(p.org.top || p.deptName);
    var name = I.nameOf(line, p.band);
    if (name && p.org.top && !/人民政府$|^政务院$/.test(p.org.top)) {
      p.org.top = p.lineOrg = name;
      p.deptName = PP.deptFull(s, name, p.band);
    }
    if (line) p.line = line;
    if (ST.cfg.posts.isGovCommitteeOrg(p.org.top) && (p.kind === 'chief' || p.kind === 'deputy'))
      p.title = p.base = ST.cfg.posts.govCommitteeTitle(p.title);
    if (p.band === 'central' && s.lv >= 11 && !p.seat) {
      var seats = ST.cfg.posts.centralSeats(s.lv).filter(function (row) {
        return row.dept === p.org.top && (row.title === p.title ||
          row.lv === 13 && p.title === '中央委员会主席');
      });
      if (seats.length) {
        var row = ST.svc.rng.at(s.seed, 'foundation-seat-migration').pick(seats);
        p.title = p.base = row.title; p.sys = row.sys; p.kind = row.kind;
        p.seat = row.seat; p.seatNo = row.seatNo; p.hats = row.hats.slice(); p.standing = row.standing;
      }
    }
    /* 电网/烟草负责人＋副手两档均不设内设（F6.4）：assignUnits 对其
     * pickPath 恒空，正副职都跑一遍清掉旧档可能残留的 mid/sec/sub。 */
    if (!I.leaderOnly(p.org.top) || p.kind === 'chief' || p.kind === 'deputy')
      PP.assignUnits(p, s.lv, ST.svc.rng.at(s.seed, 'foundation-office-migration'), p.org);
    if (s.monthEvents) delete s.monthEvents.officeVersion;
  }

  function migrateScope(s, oldPost) {
    var P = ST.svc.project;
    if (!P || !s.post || !oldPost) return;
    var normalized = Object.assign({}, oldPost, {
      band: oldPost.band === 'national' || oldPost.band === 'ministry' ? 'central' : oldPost.band
    });
    var scopes = [P.scopeOf(normalized)];
    if (normalized.band === 'central') scopes.push(JSON.stringify([
      JSON.stringify([oldPost.band, oldPost.place || '']), oldPost.sys || 'gov', oldPost.deptName || ''
    ]));
    var scope = P.scopeOf(s.post);
    function visit(o) {
      if (!o || typeof o !== 'object') return;
      if (scopes.indexOf(o.ownerScope) >= 0) {
        o.ownerScope = scope;
        if (o.deptName === oldPost.deptName) o.deptName = s.post.deptName;
        if (o.ownerPlace === '全国') o.ownerPlace = '中央';
      }
      Object.keys(o).forEach(function (k) { if (typeof o[k] === 'object') visit(o[k]); });
    }
    visit(s);
  }

  function prepare(s) {
    if (!s || typeof s !== 'object') return null;
    /* 立名标记推断（外部报告 P3-5）：导入/导出整档 JSON 本不丢 _named，
     * 但旧档、引擎直建档或标记缺失的档已有生涯进度时，重弹立名屏会
     * 让玩家被迫改名。已入职/已推进月份/核心已走过首月即视为已立名；
     * 真新档（未入职、0 月）仍正常弹立名。 */
    if (!s._named && ((s.entry && s.entry.accepted) ||
        (s.stats && s.stats.months > 0) ||
        (s.core2 && s.core2.month > 1))) s._named = true;
    /* 本地读档遇 core2 缺失/损坏：不再静默重置——挂 _saveNotice 由 UI 明示，
     * 事务账按当前岗位重建，人事/资产/履历保留。导入路径则直接拒绝（见 importText）。 */
    var c2p = core2Problem(s);
    if (c2p) {
      s._saveNotice = '存档的新核心数据有问题（' + c2p + '）。事务账已按当前岗位重建，' +
        '人事、资产与履历保留；如有当前版本导出的存档码，建议重新导入。';
      if (ST.svc.matterCore && ST.svc.matterCore.init) {
        try { ST.svc.matterCore.init(s); } catch (e) { /* 留给 ensure 兜底，提示已挂 */ }
      }
    }
    if (ST.svc.terms) ST.svc.terms.migrate(s);
    var oldPost = s.rankSystem !== 'foundation' && s.post && Object.assign({}, s.post);
    migrateBand(s);
    var legacy = migrateRanks(s);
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
    /* 老档补齐（2026-12-15 D 工程）：属性拆分——原「人脉」net 改名「声望」，
     * 新增「圈子」circle 承接原人脉语义（风险基线、过会加成、婚亲增益都读它）。
     * 老档没有 circle，按 net 原值继承，避免老玩家一夜「没了圈子」。 */
    if (s.attrs && typeof s.attrs.circle !== 'number') {
      s.attrs.circle = (typeof s.attrs.net === 'number') ? s.attrs.net : 12;
    }
    if (ST.svc.punish) ST.svc.punish.ensureEvidence(s);
    /* 绩效处置状态（4.4 培训/转岗/劝退阶梯）：老档没有，视为「不在培训期」 */
    if (s.perfPlan === undefined) s.perfPlan = null;
    if (typeof s.failStreak === 'number') delete s.failStreak;
    if (!s.skipLedger) s.skipLedger = {};
    if (!s.panelY0) s.panelY0 = null;
    if (legacy) {
      migrateOffice(s);
      migrateScope(s, oldPost);
      if (s.pendingOffer && s.pendingOffer.seniorYear == null) {
        s.pendingOffer.list.forEach(function (p) { migrateOffice({ post:p, lv:p.lv, seed:s.seed }); });
      }
    }
    if (ST.svc.postpath && ST.svc.postpath.refresh) ST.svc.postpath.refresh(s, false);
    if (legacy && s.pendingOffer && s.pendingOffer.seniorYear != null) {
      var seats = ST.svc.promote.seniorAppointments(s);
      if (seats.length) s.pendingOffer.list = seats;
      else s.pendingOffer = null;
    }
    /* 读档补放：仅老档（存档里没有当月事件）才走这里。正常档的月事件
     * 已随存档原样保留，绝不能重抽——'draw' 是持久流，重放必换一套
     * （用户 2026-11-09 报告「刷新一次换一次事件」的根因，已改为落盘回放）。 */
    if (!(s.monthEvents && Array.isArray(s.monthEvents.items)) &&
        ST.svc.gen && ST.svc.gen.monthly) {
      try { ST.svc.gen.monthly(s); } catch (e) { /* 补放失败留空，由下月理论路径兜底 */ }
    }
    /* 孤儿突发修复（2026-12-14 点击无效 bug）：旧版审查顺延只清队列、不撤条目，
     * 突发留在 items 里把普通卡全部静默挡死，而弹窗横幅都看队列——无处可解。
     * 读档时把这种「不在队列、也没办过」的突发重新入队，弹窗通道恢复，
     * 玩家处置后即解锁。修复后顺延连条目一起撤，不会再产生新的孤儿。 */
    if (s.monthEvents && Array.isArray(s.monthEvents.items)) {
      var me0 = s.monthEvents, q0 = me0.incidentQueue || [], repaired = false;
      var done0 = {};
      (me0.done || []).forEach(function (d) { done0[d.uid || d.id] = true; });
      me0.items.forEach(function (it) {
        if (it.incident && !done0[it.uid] && q0.indexOf(it.uid) < 0) {
          q0.unshift(it.uid);
          repaired = true;
        }
      });
      if (repaired) me0.incidentQueue = q0;
    }
    /* 读档对账：按当前岗位重投当月议程壳并 syncAttrs（议程本体走
     * core.agenda 缓存，不重抽事项；旧 reconcileOffice 别名即此）。 */
    if (ST.svc.office && ST.svc.gen && ST.svc.gen.monthly) ST.svc.gen.monthly(s);
    return s;
  }

  /* 用中文信息填一档 slot（UI 显示用） */
  function slotOf(s) {
    if (!s || typeof s !== 'object') return null;
    var lvName = '';
    try {
      if (s.lv != null && typeof ST.cfg.ranks.byLv === 'function')
        lvName = ST.cfg.ranks.byLv(s.rankSystem === 'foundation' ? s.lv : legacyLv(s.lv, s.post)).name;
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
    MAX_IMPORT_CHARS: MAX_IMPORT_CHARS,

    /* 本地 key（slot.0 ~ slot.8，'auto' 两组） */
    keyFor: function (slot) {
      return keyOf(slot, 'auto');
    },

    /* ---- 自动存档（引擎每次推进后写一行，留一个“续玩”故事位） ---- */
    write: function (s) { return writeState(AUTO, s); },

    /* 落盘回执（外部分析 R8）：write 的 true 在 Android 只表示已入队，
     * 真正落盘成败要等宿主 flush。flushWrite = 写 auto + 等队列排空，
     * 返回 {written, flushed, ok}；日常自动存档不走这里（同步等 fsync
     * 是点击迟滞主因），只供设置页校验等玩家主动确认的场合。 */
    flushWrite: function (s) {
      var written = writeState(AUTO, s);
      var info = (typeof window !== 'undefined' && window.ST_STORAGE_INFO) ||
        (typeof global !== 'undefined' && global.ST_STORAGE_INFO) || null;
      var flushed = !!(info && typeof info.flush === 'function' && info.flush());
      return { written: written, flushed: flushed, ok: written && flushed,
        mode: info ? info.mode : 'unknown' };
    },

    /* 存档校验（设置页入口）：先等落盘队列排空，再读回指定槽位验
     * 结构——flush 未排空时读回的是 pending 内存值，验了也白验，
     * 故 flushed=false 直接判失败并说明，不冒充校验通过。 */
    verify: function (slot) {
      var info = (typeof window !== 'undefined' && window.ST_STORAGE_INFO) ||
        (typeof global !== 'undefined' && global.ST_STORAGE_INFO) || null;
      var flushed = !!(info && typeof info.flush === 'function' && info.flush());
      var key = keyOf(slot, 'auto');
      if (!key) return { ok: false, flushed: flushed, reason: '槽位无效' };
      if (!flushed) return { ok: false, flushed: false,
        reason: info && info.mode === 'memory'
          ? '当前为内存模式，存档不落盘（刷新即丢）'
          : '落盘队列未能排空，存档可能尚未写入磁盘' };
      var raw = _get(key);
      if (!raw) return { ok: false, flushed: true, reason: '该槽位没有存档' };
      var s = _parse(raw);
      if (!s) return { ok: false, flushed: true, size: raw.length, reason: '存档已损坏（无法解析）' };
      var c2 = core2Problem(s);
      if (c2) return { ok: false, flushed: true, size: raw.length, reason: c2 };
      var slotInfo = R.save.slotInfo(slot == null ? 'auto' : slot);
      return { ok: true, flushed: true, size: raw.length,
        name: s.name || '', dateStr: slotInfo ? slotInfo.dateStr : '',
        lvName: slotInfo ? slotInfo.lvName : '' };
    },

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
      if (!s) return { corrupted: true, slot: slotOfArg(slot, 'auto'),
        name: '存档已损坏', ageStr: '—', lvName: '—', dateStr: '无法读取',
        place: '可删除后重新保存', postTitle: '', postDept: '' };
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

    core2Problem: core2Problem,

    /* 导出：把当前进度转成一串 base64 文本（旧版 import/export） */
    exportText: function (s) {
      try {
        if (ST.svc.matterCore && ST.svc.matterCore.pruneStateLogs)
          ST.svc.matterCore.pruneStateLogs(s);
      } catch (e) { /* 同 writeState：剪枝失败不阻断导出 */ }
      var json = JSON.stringify(s);
      return btoa(unescape(encodeURIComponent(json)));
    },

    /* 导入：把 base64 文本写进指定槽位（默认 auto，UI 可显式指定 slot.0） */
    importText: function (txt, slot) {
      var s;
      var code = (typeof txt === 'string' ? txt : '').trim();
      if (code.length > MAX_IMPORT_CHARS)
        throw new Error('存档码过长（超过 ' + Math.round(MAX_IMPORT_CHARS / 1024 / 1024) +
          'MB 上限），请确认粘贴的是完整存档码而非其他文本');
      try {
        var json = decodeURIComponent(escape(atob(code)));
        s = JSON.parse(json);
      } catch (e) {
        throw new Error('存档码格式不对');
      }
      if (!s || !s.v) throw new Error('存档格式不对：缺少版本标记 v');
      var c2prob = core2Problem(s);
      if (c2prob) throw new Error('存档导入被拒绝：' + c2prob);
      if (!validImport(s)) throw new Error('存档缺少必要的游戏状态或数值无效（请确认存档码完整、由当前版本导出）');
      if (slot == null) slot = 'auto';
      return R.save.slotWrite(s, slot);
    }
  };
  return R.save;
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
