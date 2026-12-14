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
  /* meeting：会议名，按「系统口 × 会议类型 × 本级辖区」自动组合（用户 2026-11-11）。
   * 只生成本级会议，写不出「省委常委会」给县长，从根上保证层级对等。 */
  T.SLOT_KINDS = ['word', 'dept', 'external', 'unit', 'subunit', 'org', 'person', 'cadre', 'place', 'refplace', 'juris', 'money', 'days', 'soon', 'count', 'project', 'meeting', 'projName'];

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
    follow:   { name: '办结后续', cls: 'src-derive' },
    key:      { name: '重点事项', cls: 'src-key' }
  };

  /* ---- 系统口（第二维）与座位（第三维）----
   * 用户 2026-11-10：「既要考虑等级还要考虑具体角色」。
   * 等级 = 角色位 C/D/E/M/P（职级与职权，决定能做哪一段）；
   * 角色 = 所在系统口（政府/委员会/民大/法检监），决定「以什么身份做」；
   * 座位 = 同系统口内的本级主官 head / 部门主官 dept（用户点名的
   *   「政府主官 vs 部门主官」「委员会主管 vs 专职副」「民大专职副」）。
   * 变体键 = 等级[@系统口[.座位]]，例如：
   *   'C'           所有科员通用
   *   'M@gov'       政府口正职通用
   *   'M@gov.head'  只给一级政府主官（县长／市长／省长／镇长／总理）
   *   'M@gov.dept'  只给政府部门正职（局长／厅长／主任）
   *   'M@legal'     法院院长／检察长／院长
   *   'P@party'     委员会主席／书记
   *   'D@party'     委员会专职副书记；'D@npc' 民大常委会专职副主任
   *   'D@gov.inner' 科室副科长；'C@gov.inner' 科长；'C@gov.staff' 科员
   * 取值顺序：最精确键优先，逐级退回；都没有则该玩家看不到这张卡。 */
  T.SYS_CLASSES = ['gov', 'party', 'legal', 'disc', 'npc'];
  T.SYS_CLASS_NAME = { gov: '政府部门', party: '委员会系统', npc: '民众代表大会', legal: '法检监' };
  T.SEATS = ['head', 'dept', 'inner', 'staff'];
  /* head  本级主官（县长／书记／主任／院长）
   * dept  部门本级（局长／副局长）
   * inner 内设机构负责人（科长／副科长／处长／股长／所长）
   * staff 科室经办（科员／主任科员）
   * 用户 2026-11-10：「部门预算，科员、副科长、科长做的事情都是不一样的」。 */

  /* 拆变体键 → {role, sys, seat}；sys/seat 为 null 表示该维不限定 */
  T.splitVariantKey = function (key) {
    var s = String(key || ''), at = s.indexOf('@'), role = at < 0 ? s : s.slice(0, at);
    var rest = at < 0 ? '' : s.slice(at + 1), dot = rest.indexOf('.');
    return {
      role: role,
      sys: at < 0 || !rest ? null : (dot < 0 ? rest : rest.slice(0, dot)),
      seat: dot < 0 ? null : (rest.slice(dot + 1) || null),
      key: s
    };
  };

  /* ---- 单个模板的归一化：补齐缺省字段，不改语义 ----
   * variants 主题族（用户 2026-11-10「纵横交叉」）：一条模板带多个格位变体
   *   variants: { C: {...}, D@gov: {...}, M@party: {...}, P: {...} }
   * 键 = 等级（必填）+ 系统口（可选，@ 后）。同一件事在各格位渲染不同决策文本。
   * 顶层 phase/size 是缺省值（变体可覆盖）；变体必有各自 title/body/opts。 */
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
    function normOpt(o) {
      /* attr：选项级属性修正（2026-11-16）。仅「得罪人」的具体情节声明，
       * 如 {sub:-2}——查处违纪、清退违规发放、问责经办等；普通较真不声明。 */
      var option = { tier: o.tier, text: o.text, mods: o.mods || {}, attr: o.attr || null };
      /* 决定标记随归一化保留，后续事件与即时结算使用同一份选择语义。 */
      if (Object.prototype.hasOwnProperty.call(o, 'decide')) option.decide = o.decide;
      if (Object.prototype.hasOwnProperty.call(o, 'advance')) option.advance = o.advance;
      if (o.startProject) option.startProject = Object.assign({}, o.startProject);
      if (Object.prototype.hasOwnProperty.call(o, 'policy')) option.policy = o.policy;
      return option;
    }
    t.opts = (tpl.opts || []).map(normOpt);
    /* variants 主题族：变体归一（opts/phase/scope/size 夹档），服务位清单 = 变体键 */
    if (tpl.variants && typeof tpl.variants === 'object') {
      t.variants = {};
      for (k in tpl.variants) if (Object.prototype.hasOwnProperty.call(tpl.variants, k)) {
        var v = tpl.variants[k];
        var kp = T.splitVariantKey(k);
        var nv = {}, vk;
        /* 先原样保留变体的全部字段（source/cluster/urgency/priority/flags 等
         * 都允许逐变体覆盖——同一件事在链条不同环节本来就是不同来源）。 */
        for (vk in v) if (Object.prototype.hasOwnProperty.call(v, vk)) nv[vk] = v[vk];
        nv.key = k;
        nv.role = kp.role;
        nv.sys = kp.sys;
        nv.seat = kp.seat;
        nv.phase = (typeof v.phase === 'number') ? v.phase : t.phase;
        nv.size = (typeof v.size === 'number') ? v.size : t.size;
        nv.scope = (v.scope === 'internal') ? 'internal' : (v.scope === 'external' ? 'external' : t.scope);
        nv.title = v.title; nv.body = v.body;
        nv.slots = v.slots || {};
        nv.opts = (v.opts || []).map(normOpt);
        if (v.bandViews) {
          nv.bandViews = {};
          Object.keys(v.bandViews).forEach(function (band) {
            var view = v.bandViews[band];
            nv.bandViews[band] = Object.assign({}, view, { opts:(view.opts || []).map(normOpt) });
          });
        }
        t.variants[k] = nv;
      }
      t.serving = Object.keys(t.variants);
      /* 兼容层：存量代码（generate.pushableOne / linkage / 各类探针）仍按 t.roles
       * 与 t.phase 做粗筛。这里给主题族填一份「服务格位并集」与代表 phase，
       * 保证它们不会把主题族误判为无角色模板；精确筛选用 T.variantFor。 */
      var seenR = {}, rs = [], vi;
      for (vi = 0; vi < t.serving.length; vi++) {
        var sr = t.variants[t.serving[vi]].role;
        if (!seenR[sr]) { seenR[sr] = 1; rs.push(sr); }
      }
      t.roles = rs;
      if (typeof t.phase !== 'number') t.phase = t.variants[t.serving[0]].phase;
    }
    return t;
  };

  /* ---- 变体查找：等级 × 系统口 × 座位 逐级退回 ----
   * 'M@gov.dept' → 'M@gov' → 'M'。都没有 → null（这张卡对该玩家不可见）。
   * 纯查表（模板与 bandViews 加载后静态），结果记忆化在模板对象上——
   * 投放循环逐模板调用，是剖析热点之一（性能）。 */
  T.variantFor = function (t, role, sysCls, seat, band) {
    if (!t || !t.variants) return null;
    var ck = role + '|' + sysCls + '|' + seat + '|' + band;
    /* 记忆化桶用不可枚举属性：不随 JSON 拷贝/存档序列化走——
     * 测试与存档对模板做深拷贝后，枚举缓存会把未失效的旧结果带进副本
     * （实测：套件 copy(crisis) 后改 variant，命中副本里的陈旧 memo）。 */
    if (!t._vFor) Object.defineProperty(t, '_vFor', { value: {}, enumerable: false });
    var memo = t._vFor;
    if (Object.prototype.hasOwnProperty.call(memo, ck)) return memo[ck];
    function view(v) { return v && v.bandViews ? v.bandViews[band] || null : v || null; }
    var out;
    if (sysCls) {
      if (seat && t.variants[role + '@' + sysCls + '.' + seat]) {
        out = view(t.variants[role + '@' + sysCls + '.' + seat]);
      } else if (t.variants[role + '@' + sysCls]) {
        out = view(t.variants[role + '@' + sysCls]);
      } else {
        out = view(t.variants[role]);
      }
      /* crossLine 卡（harvest 通用工程卡）只建了 gov 系统口的岗位席；
       * 机关综合/议事机构/司法/监督等系统口按 gov 席退回，保证任何系统口都有立项通道
       * （政绩唯一来源是项目链，DAILY_POL=0）。 */
      if (!out && t.crossLine && t.variants[role + '@gov']) {
        out = view(t.variants[role + '@gov']);
      }
    } else {
      out = view(t.variants[role]);
    }
    memo[ck] = out;
    return out;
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
    else if (/^[a-z][a-zA-Z0-9-]*\.F4\.\d{1,2}\.[0-5]$/.test(t.id)) { /* 分层业务题：题材 × 来件状态（2026-12-12 族号放宽，扩容后每线可达 15 族） */ }
    else if (/^[a-z][a-zA-Z0-9-]*\.FN\.[a-z][a-z0-9-]*$/.test(t.id) && t.factFill &&
        t.factFill.functionKey === t.id.replace('.FN.','.')) { /* 缺口职能：一职能一题 */ }
    else if (/^project\.[a-z][a-z-]*\.(county|city|province|central)$/.test(t.id) &&
        t.projectType && t.id.split('.')[1] === t.projectType) { /* 明确分层项目入口 */ }
    else if (/^case\.[a-z][a-z-]*$/.test(t.id) && t.caseKey === t.id.slice(5)) { /* 独立业务链 */ }
    else if (!/^[a-z][a-z0-9-]*\.[A-Z]\d\.[a-z][a-z0-9_]*$/.test(t.id)) {
      e.push(id + '：id 应形如 线.格.变体，如 gov.C4.a');
    }

    /* 2. 阶段与角色位 —— 必须是 3.5.14 的合法格
     * variants 主题族：逐变体校验（键 = 等级@系统口，phase 须在该角色位白名单内） */
    if (t.variants) {
      var seenVk = {};
      /* 覆盖度自检：同一等级若既有通用键又有某系统口专用键，别的系统口会被通用键兜住，
       * 这不算错；但若某等级只给了部分系统口而没给通用键，其余系统口的玩家就看不到
       * 这张卡——静默缺池，属真缺陷，必须报。 */
      for (i = 0; i < t.serving.length; i++) {
        var vr = t.serving[i], vv = t.variants[vr];
        if (seenVk[vr]) e.push(id + '：变体键重复 ' + vr);
        seenVk[vr] = true;
        if (M.roles.indexOf(vv.role) < 0) { e.push(id + '：变体角色位非法 ' + vr); continue; }
        if (vv.sys && T.SYS_CLASSES.indexOf(vv.sys) < 0) {
          e.push(id + '：变体 ' + vr + ' 的系统口非法（' + vv.sys + '）');
        }
        if (vv.seat && T.SEATS.indexOf(vv.seat) < 0) {
          e.push(id + '：变体 ' + vr + ' 的座位非法（' + vv.seat + '）');
        }
        if (vv.seat && !vv.sys) e.push(id + '：变体 ' + vr + ' 写了座位却没写系统口');
        var vlegal = M.legal[vv.role] || [];
        if (vlegal.indexOf(vv.phase) < 0) {
          e.push(id + '：变体 ' + vr + ' 的 phase ' + vv.phase + ' 不在该角色位白名单');
        }
        if (SC.S.indexOf(vv.size) < 0) e.push(id + '：变体 ' + vr + ' size 非法 ' + vv.size);
        if (vv.size >= 1.5 && vv.role === 'C') e.push(id + '：变体 C 的 size≥1.5（权限不够）');
      }
      /* 覆盖度只做「静默缺池」提示：有些格位天然只属于某个系统口
       * （P 委员会主席只在 party、D@npc 只在民大），硬要求四口全覆盖会误伤。
       * 真正的缺池由 _dev/variantcover.js 按真实岗位枚举统计。 */
      if (!t.serving.length) e.push(id + '：variants 不能为空');
    } else {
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
    }

    /* 3. 事件大小（variants 模板逐变体校验，见上；顶层仅单格位模板校验） */
    if (!t.variants && SC.S.indexOf(t.size) < 0) {
      e.push(id + '：size 必须是 ' + SC.S.join('/') + ' 之一，实为 ' + t.size);
    }

    /* 4. 领域簇 */
    if (t.achievement != null && ['office', 'business'].indexOf(t.achievement) < 0)
      e.push(id + '：achievement 必须是 office 或 business');
    if (!t.cluster) e.push(id + '：缺少 cluster');
    else {
      var hit = (SL.clusters || []).some(function (c) { return c.key === t.cluster; });
      if (!hit) e.push(id + '：未知领域簇 ' + t.cluster);
    }

    /* 5. 来源标签 */
    if (!t.source) e.push(id + '：缺少 source');
    else if (T.SOURCES.indexOf(t.source) < 0) e.push(id + '：source 必须是 ' + T.SOURCES.join('/'));

    /* 5½. 属性标签（用户 2026-11-11）：三档夹 0..2，方向性约束见注释。
     * 主题族的变体可覆盖 source / urgency / priority / decay，逐变体复核，
     * 保证「同一件事在链条不同环节换了来源」不会绕过强制档。 */
    if (!(t.urgency >= 0 && t.urgency <= 2)) e.push(id + '：urgency 必须是 0/1/2，实为 ' + t.urgency);
    if (!(t.priority >= 0 && t.priority <= 2)) e.push(id + '：priority 必须是 0/1/2，实为 ' + t.priority);
    if (!(t.decay >= 0 && t.decay <= 2)) e.push(id + '：decay 必须是 0/1/2，实为 ' + t.decay);
    var attrTargets = t.variants
      ? t.serving.map(function (k) { return { id: id + '@' + k, v: t.variants[k] }; })
      : [{ id: id, v: t }];
    for (var ai = 0; ai < attrTargets.length; ai++) {
      var at = attrTargets[ai], av = at.v;
      if (av.source && T.SOURCES.indexOf(av.source) < 0) {
        e.push(at.id + '：source 必须是 ' + T.SOURCES.join('/'));
      }
      if (typeof av.urgency === 'number' && (av.urgency < 0 || av.urgency > 2)) {
        e.push(at.id + '：urgency 必须是 0/1/2');
      }
      if (typeof av.priority === 'number' && (av.priority < 0 || av.priority > 2)) {
        e.push(at.id + '：priority 必须是 0/1/2');
      }
      if (typeof av.decay === 'number' && (av.decay < 0 || av.decay > 2)) {
        e.push(at.id + '：decay 必须是 0/1/2');
      }
      /* 突发事件天然紧急：urgency 缺档视为漏标。
       * 例外：trap 线（围猎中间态）是诱惑不是催办（2026-11-11）。 */
      if (av.source === 'incident' && t.line !== 'trap' &&
          (typeof av.urgency !== 'number' ? t.urgency : av.urgency) < 2) {
        e.push(at.id + '：incident 来源的 urgency 应为 2（突发必紧急；trap 围猎线除外）');
      }
      if (av.source === 'key' &&
          (typeof av.priority !== 'number' ? t.priority : av.priority) < 2) {
        e.push(at.id + '：key 来源的 priority 应为 2（重点必重要）');
      }
    }

    /* 6. 槽位：声明的必须合法；标题与正文用到的必须先声明（variants 逐变体） */
    var slotTargets = t.variants
      ? t.serving.map(function (k) { var v = t.variants[k]; return { id: id + '@' + k, slots: v.slots, title: v.title, body: v.body, opts: v.opts }; })
      : [{ id: id, slots: t.slots || {}, title: t.title, body: t.body, opts: t.opts || [] }];
    for (var si = 0; si < slotTargets.length; si++) {
      var st = slotTargets[si];
      var stSlots = st.slots || {};
      for (k in stSlots) if (Object.prototype.hasOwnProperty.call(stSlots, k)) {
        var sk = stSlots[k] && stSlots[k].kind;
        if (T.SLOT_KINDS.indexOf(sk) < 0) {
          e.push(st.id + '：槽位 ' + k + ' 的 kind 非法（' + sk + '）');
        }
      }
      var stUsed = T.placeholders(st.title).concat(T.placeholders(st.body));
      (st.opts || []).forEach(function (o) { stUsed = stUsed.concat(T.placeholders(o.text)); });
      for (i = 0; i < stUsed.length; i++) {
        if (!Object.prototype.hasOwnProperty.call(stSlots, stUsed[i])) {
          e.push(st.id + '：占位符 {' + stUsed[i] + '} 没有在 slots 里声明');
        }
      }
    }
    if (!t.variants && !t.title) e.push(id + '：缺少 title');

    /* 7. 选项：3 个、档位合法、有优劣落差（variants 逐变体） */
    var optTargets = t.variants
      ? t.serving.map(function (k) { return { id: id + '@' + k, opts: t.variants[k].opts }; })
      : [{ id: id, opts: t.opts }];
    for (var oi = 0; oi < optTargets.length; oi++) {
      var ot = optTargets[oi], oOpts = ot.opts || [];
      if (!oOpts.length) e.push(ot.id + '：缺少 opts');
      if (oOpts.length && oOpts.length < 3) e.push(ot.id + '：选项应至少 3 个（八选四的每张卡都是三选一）');
      var otiers = {};
      for (i = 0; i < oOpts.length; i++) {
        var oo = oOpts[i];
        if (SE.tiers.indexOf(oo.tier) < 0) {
          e.push(ot.id + '：选项 ' + (i + 1) + ' 的 tier 非法（' + oo.tier + '）');
        }
        if (!oo.text) e.push(ot.id + '：选项 ' + (i + 1) + ' 缺少文案');
        otiers[oo.tier] = true;
        if (oo.mods && oo.mods.overreach && !t.flags.overreach) {
          e.push(ot.id + '：选项 ' + (i + 1) + ' 标了越权，但 flags.overreach 未置真');
        }
        if (oo.mods && oo.mods.corrupt && !t.flags.corrupt) {
          e.push(ot.id + '：选项 ' + (i + 1) + ' 标了涉腐，但 flags.corrupt 未置真');
        }
      }
      if (oOpts.length) {
        if (!otiers.great && !otiers.good) e.push(ot.id + '：选项里没有 good/great，玩家无从做好');
        if (!otiers.poor && !otiers.pass) e.push(ot.id + '：选项里没有 poor/pass，玩家无从做差');
      }
    }

    /* 8. 量级与内容的自洽：大额/大项目不该出现在科员格
     * variants 主题族逐变体判（同一主题 C 版本 S0.5、M 版本 S2 是常态）。 */
    if (t.variants) {
      for (i = 0; i < t.serving.length; i++) {
        var cv = t.variants[t.serving[i]];
        if (cv.role === 'C' && cv.size >= 1.5 && !(opt && opt.allowBigForClerk)) {
          e.push(id + '：变体 ' + t.serving[i] + ' 的 S≥1.5 挂在科员格（权限不够）');
        }
        if (t.flags.corrupt && cv.role === 'C' && t.serving.length === 1) {
          e.push(id + '：涉腐事件不能只挂在科员格（科员无资源可寻租）');
        }
      }
    } else if (t.size >= 1.5) {
      var onlyClerk = t.roles.length === 1 && (t.roles[0] === 'C');
      if (onlyClerk && !(opt && opt.allowBigForClerk)) {
        e.push(id + '：S≥1.5 的事件不应只挂在科员角色位上（权限不够）');
      }
    }
    /* 涉腐只能出现在有资源处置权的格 */
    if (!t.variants && t.flags.corrupt) {
      var noPower = t.roles.every(function (x) { return x === 'C'; });
      if (noPower) e.push(id + '：涉腐事件不能只挂在科员格（科员无资源可寻租）');
    }

    return e.concat(T.checkOptions(t));
  };

  /* 决定语义专用校验；保留“档位”作表现与能力评价，但禁止只换认真程度。 */
  T.checkOptions = function (t) {
    var errors = [], DC = (ST.cfg.settle && ST.cfg.settle.decisions) || {};
    var PC = ST.cfg.decisionPlay;
    var targets = t.variants ? Object.keys(t.variants).map(function (key) {
      return { id: t.id + '@' + key, v: t.variants[key], roles: [T.splitVariantKey(key).role] };
    }) : [{ id: t.id, v: t, roles: t.roles || [] }];
    targets.forEach(function (target) {
      var options = target.v.opts || [], bland = 0;
      options.forEach(function (o, i) {
        var label = target.id + '：选项 ' + (i + 1);
        if (typeof o.text !== 'string' || !o.text.trim()) errors.push(label + ' 的文案须为非空字符串');
        if (typeof o.decide !== 'string' || !DC[o.decide] || ['accomplish', 'tradeoff', 'procedural', 'improper'].indexOf(o.decide) < 0)
          errors.push(label + ' 的 decide 必须显式声明合法决定');
        if (o.advance != null && typeof o.advance !== 'boolean') errors.push(label + ' 的 advance 必须为布尔值');
        if (o.advance && o.decide !== 'improper') errors.push(label + ' 的 advance 只允许不当实际推进');
        if (o.advance && !/开工|施工|建设|推进|落地|签|付|拨|放款|清退|迁|批|调走|挪|过会|发放|建|许诺|答应|占|砍|放行|担保|开业|开放|强推|判决|结案|复工|发证|换证|盖章|接入|选址|招标|补足函|兜底|通过|执行|实施|举债|借一笔|推开|立项|核销|拘|起诉|诉出去|豁免|停产|生产|漏项清单|减排例外|装置|装了|开台|报到|交付|挂展板|专项余额|转出|赊购|合并|复业|成交|继续卖|关入|把车提了|继续绕过程序办理|继续旧法|出车|谈定|核准|免查违法/.test(o.text || ''))
          errors.push(label + ' 标记 advance 却没有实际推进动作');
        if (o.startProject && (o.startProject.approved !== true || [1.5, 2].indexOf(o.startProject.size) < 0 ||
            target.roles.some(function (r) { return r !== 'M'; }) ||
            ['accomplish', 'tradeoff'].indexOf(o.decide) < 0 || (target.v.scope || t.scope) === 'internal'))
          errors.push(label + ' 的立项必须是有权主官明确批准的合法实施');
        if (target.roles.length === 1 && target.roles[0] === 'C' && o.decide !== 'improper' &&
            /拍板|自行批准|决定开工|签订投资|擅自授权/.test(o.text || '') &&
            !/拟|报|请|依.*授权/.test(o.text || ''))
          errors.push(label + ' 的经办选项超出拟办或明确授权范围');
        var policy = o.policy, keys = PC && PC.options[t.id];
        if (!policy && keys && keys[i] && keys[i] !== '-') policy = { plan: keys[i] };
        if (policy) {
          var p = PC && PC.plans[policy.plan];
          if (!p || Object.keys(policy).some(function (k) { return k !== 'plan'; }))
            errors.push(label + ' 的 policy 结构或计划名称非法');
          else if (o.decide === 'improper' || o.startProject) errors.push(label + ' 的合法资源计划与决定冲突');
          else if (o.decide === 'procedural' && p.kind !== 'deferred') errors.push(label + ' 的程序决定不得预先实施');
        }
        if (/^(?:你)?(?:认真|仔细|尽力|用心|正常|一般|简单|随便|敷衍|草草|全力|努力)(?:处理|办理|应付|去做|做一做|完成)?[。！]*$/.test(o.text || '')) bland++;
        if (o.decide === 'tradeoff' && /^(?:拟)?(?:认真|仔细|正常|一般|简单|随便|敷衍)/.test(o.text || ''))
          errors.push(label + ' 的取舍只有认真程度，没有办理边界');
      });
      if (bland >= 2) errors.push(target.id + '：选项退回认真程度分档，须声明具体不同决定');
    });
    return errors;
  };
  T.checkOptionInstance = function (ins, o) {
    var e = [], valid = ['accomplish', 'tradeoff', 'procedural', 'improper'];
    if (!o || valid.indexOf(o.decide) < 0) return ['实例缺少合法决定'];
    if (o.advance != null && typeof o.advance !== 'boolean') e.push('advance 类型非法');
    if (o.advance && o.decide !== 'improper') e.push('合法阶段推进须用 stageAdvance');
    if (o.stageAdvance != null && (!ins.chain || typeof o.stageAdvance !== 'boolean')) e.push('stageAdvance 仅用于项目阶段');
    if (o.startProject && (ins.role !== 'M' || ins.scope === 'internal' ||
        ['accomplish', 'tradeoff'].indexOf(o.decide) < 0 || o.startProject.approved !== true ||
        [1.5, 2].indexOf(o.startProject.size) < 0)) e.push('实例立项权限不足');
    if (o.policy) {
      var p = ST.cfg.decisionPlay && ST.cfg.decisionPlay.plans[o.policy.plan];
      if (!p || Object.keys(o.policy).some(function (k) { return k !== 'plan'; }) ||
          o.decide === 'improper' || (o.decide === 'procedural' && p.kind !== 'deferred')) e.push('实例资源计划与决定冲突');
    }
    return e;
  };
  T.checkDecisionConfig = function () {
    var e = [], C = ST.cfg.decisionPlay;
    if (!C) return e;
    Object.keys(C.plans).forEach(function (key) {
      var p = C.plans[key];
      if (['payment', 'funding', 'preparation', 'settlement', 'verification', 'deferred'].indexOf(p.kind) < 0)
        e.push(key + '：计划种类非法');
      if (!Number.isInteger(p.delay) || p.delay < 1 || p.delay > 12) e.push(key + '：兑现期须为1~12月');
      if (typeof p.load !== 'number' || p.load < 0 || p.load > 1) e.push(key + '：资源负荷非法');
      ['rep', 'health', 'debt'].forEach(function (k) {
        if (typeof p[k] !== 'number' || !isFinite(p[k])) e.push(key + '：资源数值非法 ' + k);
      });
      if (!p.pan || Object.keys(p.pan).some(function (k) {
        return ['gdp', 'fin', 'env'].indexOf(k) < 0 || typeof p.pan[k] !== 'number' || !isFinite(p.pan[k]);
      })) e.push(key + '：面板向量非法');
      if (p.support && ['funds', 'window', 'land'].indexOf(p.support) < 0) e.push(key + '：支持申请种类非法');
    });
    Object.keys(C.followPlans || {}).forEach(function (key) {
      var plans = C.followPlans[key];
      if (!Array.isArray(plans) || plans.length !== 2 || plans.some(function (p) { return !C.plans[p]; }))
        e.push(key + '：后续办理计划非法');
    });
    return e;
  };

  /* ---- 批量校验：返回 {errors:[], byId:{}} ---- */
  T.checkAll = function (list) {
    var errors = T.checkDecisionConfig(), seen = {}, i;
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
    var st = { total: list.length, byRole: {}, byPhase: {}, byTier: {}, bySize: {}, cells: {}, bySysCls: {} };
    list.forEach(function (t) {
      var x = T.norm(t);
      /* variants：按「变体实际服务的格位」计数（等级 × 系统口） */
      if (x.variants) {
        x.serving.forEach(function (k) {
          var v = x.variants[k];
          st.byRole[v.role] = (st.byRole[v.role] || 0) + 1;
          if (v.sys) st.bySysCls[v.sys] = (st.bySysCls[v.sys] || 0) + 1;
          st.cells[v.role + v.phase] = (st.cells[v.role + v.phase] || 0) + 1;
          (v.opts || []).forEach(function (o) { st.byTier[o.tier] = (st.byTier[o.tier] || 0) + 1; });
        });
        return;
      }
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
