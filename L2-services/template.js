/* ============================================================================
 * L2-services/template.js —— 事件模板的结构契约与校验器（M2-1）
 * ----------------------------------------------------------------------------
 * 设计口径（DEV-PLAN §10）：**模板里不写数值**，只声明语义。
 * 数值（政绩/面板Δ/金额）全部由结算层按「档位 × S × 面板系数」现算。
 *
 * 一张模板长这样：
 *   {
 *     id:    'gov.C4.a',            // 线.格.变体
 *     line:  'gov',                 // 条线（L5-content/lines 注册）
 *     phase: 4,                     // 3.5.14 纵轴，1..7
 *     roles: ['C'],                 // 3.5.14 横轴：C/D/E/M/P（谁能出这张）
 *     size:  1.0,                   // 事件大小 S ∈ [0.5,1,1.5,2]
 *     cluster: 'livelihood',        // 3.5.3.2 W 池簇（决定主题词）
 *     source: 'bureau',             // 来源标签：bureau/own/incident/people/cross/key
 *     decay:  1,                    // 易恶化 0 不易 / 1 会恶化 / 2 易恶化（旧布尔 true 归 1）
 *     urgency: 0,                   // 紧急度 0 常规 / 1 催办 / 2 紧急 —— 管「拖的代价」
 *     priority: 0,                  // 重要度 0 常规 / 1 重点 / 2 头等 —— 管「办的收益/砸的疼」
 *     key:    false,                // 是否重点事项（占名额、不可跳过）
 *     flags:  { overreach:false, corrupt:false, frontline:false },
 *     title:  '{subject}专项的{checkpoint}到了',
 *     body:   '……{dept}……{amount}……',
 *     slots:  { subject:{kind:'word'}, dept:{kind:'dept'}, amount:{kind:'money'} },
 *     opts: [ {tier:'great', mods:{}, text:'…'},
 *             {tier:'pass',  mods:{frontline:1}, text:'…'},
 *             {tier:'poor',  mods:{overreach:1}, text:'…'} ]
 *   }
 *
 * 槽位 kind（实例化时的取数口径）：
 *   word    W 池主题词（按 cluster 取）
 *   dept    本机关或相关单位名
 *   org     企业/事业单位名
 *   person  普通人名
 *   cadre   关键人物（3.1.3，全局 3~5 人）
 *   place   地名
 *   money   金额（按 S 与地区档换算）
 *   days    时限（按 S 换算）
 *   project 项目名（项目链用）
 * ========================================================================== */
(function (ST) {
  'use strict';

  var T = {};

  /* ---- 允许的槽位取数口径 ---- */
  T.SLOT_KINDS = ['word', 'dept', 'external', 'unit', 'subunit', 'org', 'person', 'cadre', 'place', 'refplace', 'money', 'days', 'project'];

  /* ---- 事务范围（本条线内部 vs 跨部门大事）----
   * internal：部门自己的事（文件、会、报表、公章、接待、值班、档案、分工、作风）
   * external：跨部门的大事（土地指标、几亿元项目、问责名单）—— 一个科员一年碰不上几回
   * 3.5.10 的示例全写成了 external，但玩家 80% 的时间其实花在 internal 上。 */
  T.SCOPES = ['internal', 'external'];

  /* ---- 来源标签（与 view-events 的 evc-src 一一对应）----
   * own（本线事务）为 2026-11-10 新增第四类（用户裁定：科室会签/部门自查
   * 不算上级交办），check 与 SOURCE_META 同步收录。 */
  T.SOURCES = ['bureau', 'own', 'incident', 'people', 'cross', 'key'];

  /* 五类来源的中文名与配色（L4 直接用；放这里是为了「来源」只在内容层定义一次）
   * derive 是 3.5.12 的「在办事件状态升级」——不是突发事件，单独一类标签，
   * 免得玩家把久拖恶化当成突发通道在刷必办（用户 m13510）。 */
  T.SOURCE_META = {
    bureau:   { name: '上级交办', cls: 'src-bureau' },
    own:      { name: '本线事务', cls: 'src-own' },
    people:   { name: '民生诉求', cls: 'src-people' },
    cross:    { name: '跨部门转交', cls: 'src-cross' },
    incident: { name: '突发事件', cls: 'src-incident' },
    derive:   { name: '久拖恶化', cls: 'src-derive' },
    key:      { name: '重点事项', cls: 'src-key' }
  };

  /* ---- 单个模板的归一化：补齐缺省字段，不改语义 ---- */
  T.norm = function (tpl) {
    var t = {}, k;
    for (k in tpl) if (Object.prototype.hasOwnProperty.call(tpl, k)) t[k] = tpl[k];
    t.roles = (t.roles || []).slice();
    t.flags = { overreach: false, corrupt: false, frontline: false, chainStarter: false };
    for (k in (tpl.flags || {})) if (Object.prototype.hasOwnProperty.call(tpl.flags, k)) {
      t.flags[k] = !!tpl.flags[k];
    }
    t.decay = (typeof t.decay === 'number')
      ? Math.max(0, Math.min(2, Math.round(t.decay)))   /* 0 不易 / 1 会恶化 / 2 易恶化（布尔 true 归 1） */
      : (t.decay ? 1 : 0);
    /* 属性标签（用户 2026-11-11）：缺省 0 档，越界夹到 0..2 */
    t.urgency = Math.max(0, Math.min(2, Math.round(tpl.urgency || 0)));
    t.priority = Math.max(0, Math.min(2, Math.round(tpl.priority || 0)));
    t.scope = (tpl.scope === 'internal') ? 'internal' : 'external';
    t.key = tpl.key === true || t.source === 'key';
    if (!t.size && t.size !== 0) t.size = 1.0;
    t.opts = (tpl.opts || []).map(function (o) {
      return { tier: o.tier, text: o.text, mods: o.mods || {} };
    });
    return t;
  };

  /* ---- 取字符串里的全部占位符：{subject} / {amount} ---- */
  T.placeholders = function (str) {
    var out = [], re = /\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g, m;
    while ((m = re.exec(String(str || '')))) {
      if (out.indexOf(m[1]) < 0) out.push(m[1]);
    }
    return out;
  };

  /* ---- 校验一张模板，返回问题字符串数组（空数组＝通过）----
   * 依赖：ST.cfg.matrix / ST.cfg.slot / ST.cfg.scale / ST.cfg.settle
   *      （不依赖 L5 内容层，条线是否注册由 lint 另行检查） */
  T.check = function (tpl, opt) {
    var e = [], i, j, k;
    var M = ST.cfg.matrix, SL = ST.cfg.slot, SC = ST.cfg.scale, SE = ST.cfg.settle;
    var t = T.norm(tpl);
    var id = t.id || '(无 id)';

    /* 1. id —— 联动链专属卡（lk.*，linkage.js 强制前缀）走单独格式，其余 线.格.变体 */
    if (!t.id) e.push(id + '：缺少 id');
    else if (/^lk\.[a-z]+\d+$/.test(t.id)) { /* 联动环节：bud1/pet3… 合法 */ }
    else if (!/^[a-z][a-z0-9]*\.[A-Z]\d\.[a-z]$/.test(t.id)) {
      e.push(id + '：id 应形如 线.格.变体，如 gov.C4.a');
    }

    /* 2. 阶段与角色位 —— 必须是 3.5.14 的合法格 */
    if (!(t.phase >= 1 && t.phase <= 7) || t.phase % 1 !== 0) {
      e.push(id + '：phase 必须是 1~7，实为 ' + t.phase);
    }
    if (!t.roles.length) e.push(id + '：roles 不能为空');
    for (i = 0; i < t.roles.length; i++) {
      var r = t.roles[i];
      if (M.roles.indexOf(r) < 0) { e.push(id + '：未知角色位 ' + r); continue; }
      if (t.phase >= 1 && t.phase <= 7) {
        var legal = M.legal[r] || [];
        if (legal.indexOf(t.phase) < 0) {
          e.push(id + '：角色位 ' + r + ' 在阶段 ' + t.phase + ' 不合法（3.5.14 白名单外）');
        }
      }
    }

    /* 3. 事件大小 */
    if (SC.S.indexOf(t.size) < 0) {
      e.push(id + '：size 必须是 ' + SC.S.join('/') + ' 之一，实为 ' + t.size);
    }

    /* 4. 领域簇 */
    if (!t.cluster) e.push(id + '：缺少 cluster');
    else {
      var hit = (SL.clusters || []).some(function (c) { return c.key === t.cluster; });
      if (!hit) e.push(id + '：未知领域簇 ' + t.cluster);
    }

    /* 5. 来源标签 */
    if (!t.source) e.push(id + '：缺少 source');
    else if (T.SOURCES.indexOf(t.source) < 0) e.push(id + '：source 必须是 ' + T.SOURCES.join('/'));

    /* 5½. 属性标签（用户 2026-11-11）：三档夹 0..2，方向性约束见注释 */
    if (!(t.urgency >= 0 && t.urgency <= 2)) e.push(id + '：urgency 必须是 0/1/2，实为 ' + t.urgency);
    if (!(t.priority >= 0 && t.priority <= 2)) e.push(id + '：priority 必须是 0/1/2，实为 ' + t.priority);
    if (!(t.decay >= 0 && t.decay <= 2)) e.push(id + '：decay 必须是 0/1/2，实为 ' + t.decay);
    /* 突发事件天然紧急：urgency 缺档视为漏标。
     * 例外：trap 线（围猎中间态）是诱惑不是催办，「留信封/吃便饭」不紧急——
     * 强制 u2 会把搁置权重 ×2 反向放大，围猎事本该冷处理（2026-11-11）。 */
    if (t.source === 'incident' && t.line !== 'trap' && t.urgency < 2) {
      e.push(id + '：incident 来源的 urgency 应为 2（突发必紧急；trap 围猎线除外）');
    }
    /* 重点事项天然重要：priority 缺档视为漏标 */
    if (t.source === 'key' && t.priority < 2) e.push(id + '：key 来源的 priority 应为 2（重点必重要）');

    /* 6. 槽位：声明的必须合法；标题与正文用到的必须先声明 */
    var slots = t.slots || {};
    for (k in slots) if (Object.prototype.hasOwnProperty.call(slots, k)) {
      var kind = slots[k] && slots[k].kind;
      if (T.SLOT_KINDS.indexOf(kind) < 0) {
        e.push(id + '：槽位 ' + k + ' 的 kind 非法（' + kind + '）');
      }
    }
    var used = T.placeholders(t.title).concat(T.placeholders(t.body));
    (t.opts || []).forEach(function (o) { used = used.concat(T.placeholders(o.text)); });
    for (i = 0; i < used.length; i++) {
      if (!Object.prototype.hasOwnProperty.call(slots, used[i])) {
        e.push(id + '：占位符 {' + used[i] + '} 没有在 slots 里声明');
      }
    }
    if (!t.title) e.push(id + '：缺少 title');

    /* 7. 选项：3 个、档位合法、有优劣落差 */
    if (!t.opts.length) e.push(id + '：缺少 opts');
    if (t.opts.length && t.opts.length < 3) e.push(id + '：选项应至少 3 个（六选三的每张卡都是三选一）');
    var tiers = {};
    for (i = 0; i < t.opts.length; i++) {
      var o = t.opts[i];
      if (SE.tiers.indexOf(o.tier) < 0) {
        e.push(id + '：选项 ' + (i + 1) + ' 的 tier 非法（' + o.tier + '）');
      }
      if (!o.text) e.push(id + '：选项 ' + (i + 1) + ' 缺少文案');
      tiers[o.tier] = true;
      /* flags 与 mods 必须一致（声明了越权就得在 flags 里标出来） */
      if (o.mods && o.mods.overreach && !t.flags.overreach) {
        e.push(id + '：选项 ' + (i + 1) + ' 标了越权，但 flags.overreach 未置真');
      }
      if (o.mods && o.mods.corrupt && !t.flags.corrupt) {
        e.push(id + '：选项 ' + (i + 1) + ' 标了涉腐，但 flags.corrupt 未置真');
      }
    }
    if (t.opts.length) {
      if (!tiers.great && !tiers.good) e.push(id + '：选项里没有 good/great，玩家无从做好');
      if (!tiers.poor && !tiers.pass) e.push(id + '：选项里没有 poor/pass，玩家无从做差');
    }

    /* 8. 量级与内容的自洽：大额/大项目不该出现在科员格 */
    if (t.size >= 1.5) {
      var onlyClerk = t.roles.length === 1 && (t.roles[0] === 'C');
      if (onlyClerk && !(opt && opt.allowBigForClerk)) {
        e.push(id + '：S≥1.5 的事件不应只挂在科员角色位上（权限不够）');
      }
    }
    /* 涉腐只能出现在有资源处置权的格 */
    if (t.flags.corrupt) {
      var noPower = t.roles.every(function (x) { return x === 'C'; });
      if (noPower) e.push(id + '：涉腐事件不能只挂在科员格（科员无资源可寻租）');
    }

    return e;
  };

  /* ---- 批量校验：返回 {errors:[], byId:{}} ---- */
  T.checkAll = function (list) {
    var errors = [], seen = {}, i;
    for (i = 0; i < list.length; i++) {
      var t = list[i];
      if (t && t.id) {
        if (seen[t.id]) errors.push(t.id + '：id 重复');
        seen[t.id] = true;
      }
      /* 联动链卡（lk.*）由 linkage.js 按链投放、链等玩家升上来：
       * S≥1.5 挂科员是定稿设计（为常委会/民大准备材料的经办人），放行 */
      var errs = T.check(t, (t && t.line === 'link') ? { allowBigForClerk: true } : null);
      for (var j = 0; j < errs.length; j++) errors.push(errs[j]);
    }
    return { errors: errors, count: list.length, ids: Object.keys(seen).length };
  };

  /* ---- 统计：按 线/角色位/阶段/档位 分布（供 lint 打印与 M2-6 覆盖度检查）---- */
  T.stats = function (list) {
    var st = { total: list.length, byRole: {}, byPhase: {}, byTier: {}, bySize: {}, cells: {} };
    list.forEach(function (t) {
      var x = T.norm(t);
      (x.roles || []).forEach(function (r) { st.byRole[r] = (st.byRole[r] || 0) + 1; });
      st.byPhase[x.phase] = (st.byPhase[x.phase] || 0) + 1;
      st.bySize[x.size] = (st.bySize[x.size] || 0) + 1;
      (x.opts || []).forEach(function (o) { st.byTier[o.tier] = (st.byTier[o.tier] || 0) + 1; });
      ((x.roles || []).forEach(function (r) {
        var k = r + x.phase;
        st.cells[k] = (st.cells[k] || 0) + 1;
      }));
    });
    return st;
  };

  ST.svc = ST.svc || {};
  ST.svc.template = T;
  T.T = T;

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
