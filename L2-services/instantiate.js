/* ============================================================================
 * L2-services/instantiate.js —— 模板 → 事件实例（M2-2）
 * ----------------------------------------------------------------------------
 * 一张模板（语义）＋ 当前局面（state）＝ 一个具体事件实例。
 *
 * 三条硬规矩：
 *   1. **确定性**：同一 (seed, uid, 模板) 必得同一实例，不落盘也能重建。
 *      随机全部来自 ST.svc.rng.at(state.seed, 'fill:' + uid) 这一条派生流。
 *   2. **不落盘**：调用方只存 {uid, tplId}，实例现算（DEV-PLAN §5）。
 *   3. **数值由这里算**：模板只给档位，Δ 按「档位基线 × S × 部门核心度」合成，
 *      再套 3.5.4 硬上限（settle.attrCap）与保护线（settle.guard）。
 *
 * 角色位怎么定（m01401 裁定）：role 由 **岗位类型 postKind** 唯一决定；
 *   职级 lv 只决定「能开哪些阶段」（slot.stageGate）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var I = {};

  /* ---- 岗位类型 → 角色位 ---- */
  /* inner（科长／处长／股长等内设机构正职）仍是经办层 → C 格；
   * 与科员的差别靠下面的 seat 维（inner vs staff）区分，不再混为一张卡。 */
  var KIND2ROLE = { staff: 'C', clerk: 'C', inner: 'C', deputy: 'D', exec: 'E', chief: 'M', chair: 'P' };
  I.KIND2ROLE = KIND2ROLE;

  I.roleOf = function (s) {
    if (ST.svc.office) return ST.svc.office.describe(s).role;
    var kind = (s && s.post && s.post.kind) || 'staff';
    return KIND2ROLE[kind] || 'C';
  };

  /* ---- 具体角色（第二维）：所在系统口 ----
   * 用户 2026-11-10「既要考虑等级还要考虑具体角色」：
   * roleOf 只回答「他做到哪一级」，这里回答「他坐在哪个系统口」。
   * 单一真源 = L0-config/posts.js 的 sysOf + poolClassOf（任命文书体系同一套），
   * 四口：gov 政府 / party 委员会（含纪委、监察院）/ npc 民大 / legal 法检。
   * 与 variants 的 'M@gov' 这类键对应。 */
  I.sysClsOf = function (s) {
    var P = ST.cfg && ST.cfg.posts;
    if (!P || typeof P.poolClassOf !== 'function') return 'gov';
    var post = (s && s.post) || {};
    try {
      var c = P.poolClassOf({
        title: post.title, deptName: post.deptName, sys: post.sys, org: post.org
      });
      return (['gov', 'party', 'legal', 'disc', 'npc'].indexOf(c) >= 0) ? c : 'gov';
    } catch (e) { return 'gov'; }
  };

  /* ---- 座位（第三维）：本级主官 vs 部门主官 ----
   * 用户点名「政府主官 / 部门主官」不能同卡：县长与县教育局长都是 M@gov，
   * 但卖地这件事上，县长是拍板总责、局长是提出用地需求的部门口径。
   * 单一真源 = L0-config/posts.js 的 GOV_CHIEF / GOV_DEPUTY（任命体系同一套）。 */
  I.seatOf = function (s) {
    var post = (s && s.post) || {};
    var t = String(post.title || ''), d = String(post.deptName || '');
    var kind = String(post.kind || '');
    /* ① 经办层：科员／主任科员 → staff；科长等内设负责人 → inner */
    if (kind === 'staff' || /^(?:科员|办事员|主任科员)$/.test(t)) return 'staff';
    var INNER_TITLE = /(?:科长|处长|股长|所长|队长|主任科员|警长)$/;
    if (kind === 'inner' || kind === 'clerk' || INNER_TITLE.test(t)) return 'inner';
    /* ② 本级主官／副职：一级政府、委员会、民大、法检监 */
    var id = ST.svc.office && ST.svc.office.describe(s);
    if (id && (id.govHead || id.committee) || /(?:人民政府|政务院)$/.test(d)) return 'head';
    if (['npc','legal','disc'].indexOf(I.sysClsOf(s)) >= 0 &&
        /^(?:主任|院长|检察长|副主任|副院长|副检察长|书记|副书记|常委|常务委员会委员)$/.test(t)) return 'head';
    /* ③ 其余（局长／副局长等）＝部门本级 */
    return 'dept';
  };

  /* ---- 变体解析：等级 × 系统口 × 座位，精确键优先、逐级退回 ---- */
  I.variantOf = function (tpl, s) {
    if (!tpl || !tpl.variants) return null;
    var role = I.roleOf(s), sysCls = I.sysClsOf(s), seat = I.seatOf(s);
    var T = ST.svc && ST.svc.template;
    if (T && typeof T.variantFor === 'function') return T.variantFor(tpl, role, sysCls, seat, I.bandOf(s));
    return tpl.variants[role + '@' + sysCls + '.' + seat] ||
           tpl.variants[role + '@' + sysCls] || tpl.variants[role] || null;
  };

  /* ---- 职级施事改写（2026-11-17 用户第三轮定稿）--------------------------
   * 选项不再「姿态句：原文」两段拼接，而是把**施事短语直接接到原文动词上**，
   * 一句话说清「谁、怎么做」：科员「你亲自到窗口安抚，把积压号逐个过」、
   * 中层「你安排人到窗口安抚…」、主官「你拍板让人到窗口安抚…」。
   * 严格按 affair 分三类框架（dispatch 执行 / decide 决策 / review 监督），
   * 不同性质的事用不同处置方式，不能完全照搬（用户口径）。
   * 短语取自 ST.cfg.fitness.stanceMode.leads（affair×role×3变体），
   * 独立子流 'stance:'+uid 选变体防套话，不碰 s.rng、不落盘。 */
  var TIERS = ['great', 'good', 'pass', 'poor'];
  I.roleKey = function (s) {
    var role = I.roleOf(s);
    return role === 'C' ? ('C.' + (I.seatOf(s) === 'staff' ? 'staff' : 'inner')) : role;
  };
  /* 取该 state 在该事件类型下的施事短语（一条）；affair 可传字符串或从 tpl 推。 */
  I.stanceLead = function (s, uid, affair) {
    var SM = ST.cfg && ST.cfg.fitness && ST.cfg.fitness.stanceMode;
    if (!SM) return '';
    var mode = (SM.modeOf && SM.modeOf[affair]) || 'dispatch';
    var set = (SM.leads && SM.leads[mode] && (SM.leads[mode][I.roleKey(s)] || SM.leads[mode][I.roleOf(s)])) || [];
    if (!set.length) return '';
    if (uid == null) return set[0];
    var r = ST.svc.rng.at(s.seed, 'stance:' + uid);
    return set[r.int(set.length)] || set[0];
  };
  /* 兼容旧调用：roleStance/stanceSetForKey/roleStanceSet 返回施事短语集合，
   * 供测试红线自检与防套话断言用（不再是独立姿态句）。 */
  I.stanceSetForKey = function (key, tier) {
    var SM = ST.cfg && ST.cfg.fitness && ST.cfg.fitness.stanceMode;
    if (!SM) return [];
    var out = [];
    Object.keys(SM.leads || {}).forEach(function (m) {
      var set = SM.leads[m][key] || SM.leads[m][String(key || 'C').charAt(0)] || [];
      out = out.concat(set);
    });
    return out;
  };
  I.roleStanceSet = function (role, tier) { return I.stanceSetForKey(I.roleKey({ post: { kind: ({ C: 'staff', D: 'deputy', E: 'exec', M: 'chief', P: 'chair' })[role] } }), tier); };
  I.roleStance = function (s, uid, tier) { return I.stanceLead(s, uid, null); };
  /* 把施事短语接到原文动词上：去开头「先」；施事短语本身已含「让人/让下面/
   * 让科室」时，原文再以「让」开头会叠字（「你让下面让保安维持秩序」），
   * 去掉原文那个「让」→「你让下面保安维持秩序」。 */
  I.rewriteText = function (lead, text) {
    if (!lead) return text;
    var body = String(text || '').replace(/^先/, '');
    if (/让人$|让(下面|科室|分管|各方)$|安排人$|派专人去$/.test(lead) && body.indexOf('让') === 0) body = body.slice(1);
    return lead + body;
  };


  /* ---- 职级 → 可触及阶段（slot.stageGate）---- */
  I.gateOf = function (lv) {
    var g = ST.cfg.slot.stageGate || [];
    for (var i = 0; i < g.length; i++) {
      if (lv >= g[i].lvMin && lv <= g[i].lvMax) return g[i].stages.slice();
    }
    return [4];
  };

  /* ---- 当前局面能出哪些模板（角色位 ∩ 阶段闸门）---- */
  /* 玩家所在条线：模板只推「本部门口」的事（用户 m06307 + P0325）。
   *   gov → 地方主官/政府办公室/办公厅/政研室/乡镇一级的综合运转
   *   edu/dev/fin/pub → 已铺内容的具名条线
   *   dept → 具名但未铺内容的条线，以及未具名/冷门部门（通用部门事务，
   *          部门内业务居多、跨部门次之，不含明确条线业务） */
  I.LINE_ID = { '教育': 'edu', '发展改革': 'dev', '财政': 'fin', '公安': 'pub' };
  /* 只依赖 deptName+band（纯字符串），缓存 —— 每月 pushable/draw 会对整池重复调用 */
  var lineOfCache = {};
  I.lineOf = function (s) {
    if (ST.svc.office) {
      var identity = ST.svc.office.describe(s);
      if (identity.committee) return 'party-lead';
      if (identity.unitSupport) return 'duty-' + identity.unitSupport;
      return identity.line;
    }
    var post = (s && s.post) || {};
    var d = post.deptName || (post.org && post.org.top) || '';
    var band = post.band || (post.org && post.org.band) || '';
    var ck = band + '|' + d;
    if (Object.prototype.hasOwnProperty.call(lineOfCache, ck)) return lineOfCache[ck];
    var r = (function () {
    /* 乡镇一级不区分具体业务 → 综合（用户原话） */
    if (band === 'town') return 'gov';
    var P = ST.cfg && ST.cfg.panel;
    if (P && P.lineKeyOfDept) return P.lineKeyOfDept(d);
    var canon = (P && P.lineOfDept) ? P.lineOfDept(d) : null;
    if (canon) return I.LINE_ID[canon] || 'dept';
    if (/发展改革|发改/.test(d)) return 'dev';
    if (/财政/.test(d)) return 'fin';
    if (/公安/.test(d)) return 'pub';
    return 'dept';
    })();
    lineOfCache[ck] = r;
    return r;
  };

  /* ---- 事件准入（用户 2026-11-11）：事务 × 会议 × 角色 × 地方 四维过闸 ----
   * 委员会系统领导／集中领导制下，领导职务的事件应含组委会／常委会议事，
   * 但不能出现「省委副书记处理报销单」「县长出席省委常委会」「西瓜大的事
   * 都要市委书记处理」。规则与词表在 L0-config/fitness.js（单一事实来源）。
   *
   * 三层：
   *   · 事务性质 × 格位硬闸（matrix：M/P 不做经办琐事、C 不做议事决策）；
   *   · 量级软约束（S<=0.5 的经办/民生琐事不投给 M/P）；
   *   · 会议层级对等（上级会议只能列席／汇报，不得出席主持表决）。
   * S 大不等于经办层不能碰——重大事故中 C 格承办／核查／上报合法，
   * 故不按 S 上限硬拦 C；只拦「把琐事塞给高层」与「越级出席」。 */
  /* 2026-11-11：全池模板已显式声明 affair（注册期 addTemplates 硬校验），
   * 下面词表仅用于外部注入/老数据的兜底，正常出池不会走到。 */
  I.affairOf = function (tpl, vv) {
    var F = ST.cfg && ST.cfg.fitness;
    if (!F) return 'executive';
    if (vv && vv.affair) return vv.affair;
    if (tpl && tpl.affair) return tpl.affair;
    /* 只扫 title：body 是背景，拿来判会把「台账上写着…」误判成经办动作 */
    var txt = String((vv && vv.title) || (tpl && tpl.title) || '');
    for (var i = 0; i < F.affairOrder.length; i++) {
      if (F.affairWords[F.affairOrder[i]].test(txt)) return F.affairOrder[i];
    }
    return 'executive';
  };

  /* 会议主体层级是否与玩家对等：
   * 文本里出现明确的上级会议（省委常委会／市委全会／中央委员会等），
   * 且用了「出席／主持／表决／决定」这类决策动词，又不是列席汇报 → 不对等。
   * 本级会议由 bandFix 收敛机关层级词后天然对等，无需拦。 */
  I.meetingFits = function (tpl, vv, s) {
    var F = ST.cfg && ST.cfg.fitness;
    if (!F || !F.upperMeetingWords) return true;
    var txt = String((vv && vv.title) || (tpl && tpl.title) || '') + ' ' +
              String((vv && vv.body) || (tpl && tpl.body) || '');
    if (!F.upperMeetingWords.test(txt)) return true;
    if (F.allowedUpper.test(txt)) return true;
    return !F.attendDecision.test(txt);
  };

  /* 二线档的部门核心度上界（deptprofiles.TIER_W.second），取不到时按 0.25 */
  I.secondCore = function () {
    var DP = ST.cfg && ST.cfg.deptprofiles;
    return (DP && DP.TIER_W && typeof DP.TIER_W.second === 'number') ? DP.TIER_W.second : 0.25;
  };

  I.fitGate = function (tpl, vv, s) {
    var F = ST.cfg && ST.cfg.fitness;
    if (!F) return true;
    /* 视角闸（用户 2026-11-18）：少数模板自带明确的层级/座位立场，
     * 不能靠 matrix 降权放给所有角色——「夜里抽查八个乡镇」是县以上政府办
     * 视角，乡镇长本人就在被查的那一档，投给他就成了「查到自己」。
     * bandGate/seatGate 只写在确实需要钉视角的模板上，无声明的不受影响。 */
    if (tpl.bandGate && tpl.bandGate.indexOf(I.bandOf(s)) < 0) return false;
    vv = vv || tpl;
    var declaredScene = !!(tpl.authoredScenarios && vv.band === I.bandOf(s));
    if (tpl.authoredScenarios) {
      if (!declaredScene) return false;
      var sceneBand = I.bandOf(s), scale = vv.sceneScale;
      if (scale !== 'unit' && scale !== ({central:'national',province:'regional'}[sceneBand] || 'local')) return false;
      var adjacent = {town:'county',county:'town',city:'county',province:'city',central:'province'}[sceneBand];
      if (!vv.targetBands || vv.targetBands.some(function (b) { return b !== (scale === 'unit' ? sceneBand : adjacent); })) return false;
      // 标准、专项与机关内部事务可查原始凭证；基层窗口、个案现场不能伪装成高层事务。
      if (sceneBand === 'province' || sceneBand === 'central') {
        var sceneText = String(vv.title || '') + ' ' + String(vv.body || '');
        if (/12315|村口|田埂|镇里|村民堵|大厅排队|窗口取号|亲自逐户|拿着锄头/.test(sceneText)) return false;
      }
    }
    if (tpl.seatGate && tpl.seatGate.indexOf(I.seatOf(s)) < 0) return false;
    /* 二线档不生成须亲赴一线的处置类事件（3.5.3.1 生成禁区第三条、3.5.6）：
     * 模板声明 flags.frontline（须到场）的，不投给部门核心度在二线档及以下的岗位——
     * 政策研究室、文史参事类岗位不会被叫去塌方现场。此前 flags.frontline 只有声明、
     * 没有读取方。 */
    if (s && s.post && (s.post.core || 1) <= I.secondCore()) {
      var fl = (vv && vv.flags) || (tpl && tpl.flags);
      if (fl && fl.frontline) return false;
    }
    /* 系统口闸（2026-11-25 #298②）：sysGate 原先只在 xsys 线旁路生效；
     * 现提升为通用闸——中央主席（party）/国家元首（同一人党务身份）与政务院总理
     * （gov）分别投放自己的视角模板。存量声明 sysGate 的 12 张均为 xsys，
     * 在旁路已判过一次，这里再判同值无副作用；非 xsys 新增声明才真正受益。 */
    if (tpl.sysGate && tpl.sysGate.indexOf(I.sysClsOf(s)) < 0) return false;
    var role = I.roleOf(s);
    var af = I.affairOf(tpl, vv);
    var tier = (F.matrix[role] || {})[af];
    var sz = (vv && typeof vv.size === 'number') ? vv.size : (tpl.size || 1);
    if (tier === 'no') return false;
    var hint = F.sizeHint[role] || { min: 0.5, max: 2 };
    /* 小而琐：S<=0.5 的经办/民生琐事不投给 M/P（议事类 S0.5 合法，见矩阵） */
    if (sz <= 0.5 && (af === 'clerical' || af === 'service') && (role === 'M' || role === 'P')) return false;

    /* ---- band 分档闸（2026-11-23 用户口径：乡长→县长→市长→省长→中央的事不一样）----
     * 高层主官/书记不再接基层经办琐事与现场应急；town/county 不收窄（直面群众）。 */
    if (role === 'M' || role === 'P') {
      var band = I.bandOf(s);
      var BA = F.bandAffair && F.bandAffair[band] && F.bandAffair[band][role];
      if (BA) {
        if (BA.denyAf && BA.denyAf.indexOf(af) >= 0) return false;
        if (BA.minSize && sz < BA.minSize && (af === 'service' || af === 'executive')) return false;
        if (BA.sceneWord && !declaredScene) {
          /* 省/中央主官不接基层现场词（大厅/乡镇/值班/台账…）。
           * 例外：affair=supervisory/deliberative 且选项含高层决策动词
           * （「报实数还是抹平差额得你拿主意」）是高层该拍板的监督大事，放行。
           * 纯执行性的「乡镇值班没人接电话」虽标 supervisory 也拦。 */
          var sceneTxt = String((vv && vv.title) || tpl.title || '') + ' ' +
                         String((vv && vv.body) || tpl.body || '');
          if (BA.sceneWord.test(sceneTxt)) {
            var highDecision = /拿主意|拍板|定调|决定要不要|如何处置|怎么定|追责|问责|立案|约谈/;
            var optTxt = ((vv && vv.opts) || tpl.opts || []).map(function (o) { return o.text || ''; }).join(' ');
            if (!(af === 'supervisory' || af === 'deliberative') ||
                !highDecision.test(optTxt + sceneTxt)) return false;
          }
        }
      }
      /* 标题级经办特征兜底：affair 标 executive/service 但标题是经办琐事的
       * （误标绕闸）一律拦 M/P。affair=supervisory/deliberative 的不拦——
       * 「资金台账对不上，报实数还是抹平差额得你拿主意」是高层该管的监督
       * 决策，只看标题词会误伤。 clerical 已由 matrix denyAf 拦。 */
      var ct = F.clericalTitleGate;
      if (ct && (af === 'executive' || af === 'service') &&
          ct.test(String((vv && vv.title) || tpl.title || ''))) return false;
    }
    if (!I.meetingFits(tpl, vv, s)) return false;

    /* ---- 问责对象层级对等（2026-11-24 用户口径：省长不该问责乡镇）----------
     * 文本含明确问责动词 + 明确层级对象时，玩家 band 与对象层级差 >1 则拦。
     * 只拦隔级问责；本级、下一级都合法（县长问责乡镇、省长问责市局）。 */
    if (role === 'M' || role === 'P') {
      var AL = F.accountLevel, AV = F.accountVerb, AOBJ = F.accountObj;
      if (AL && AV && AOBJ) {
        var aTxt = String((vv && vv.title) || tpl.title || '') + ' ' +
                   String((vv && vv.body) || tpl.body || '');
        if (AV.test(aTxt)) {
          var myLv = AL[I.bandOf(s)];
          if (typeof myLv === 'number') {
            /* 取文本中出现的最高层级对象（避免「县里报乡镇」被误判为问责乡镇） */
            var objLv = null;
            AOBJ.forEach(function (o) { if (o.re.test(aTxt)) objLv = Math.max(objLv == null ? -1 : objLv, o.lv); });
            if (objLv != null && myLv - objLv > 1) return false;
          }
        }
      }
    }

    /* 派生档文本红线（2026-11-16 通用性开放配套）：跨级开放的模板，若其 great
     * 选项含该角色的越权动词（如 C 档看到「拍板…」），该 (模板×角色) 组合不投放
     * ——原文不改写（病句规避），只是不对该角色开放。原生档不拦
     * （语料对其原生角色已自洽，全库原生档红线命中实测为 0）。
     * 静态查 bandFix 后的原文：越权动词是固定词，槽位渲染不影响命中。 */
    if (I.roleAllows(s, tpl) === 'derived') {
      var F3 = ST.cfg && ST.cfg.fitness;
      var g3 = ((vv && vv.opts) || tpl.opts || []).filter(function (o) { return o.tier === 'great'; })[0];
      var re3 = F3 && F3.optBanned && F3.optBanned[role];
      if (g3 && re3 && re3.test(I.bandFix(String(g3.text || ''), I.bandOf(s)))) return false;
    }
    return true;
  };

  /* ---- 角色可用性（2026-11-16 通用性开放）--------------------------------
   * 用户原话：「同一个事务，不同级别都能做，科员能做，科长能做，处长能做，
   * 厅长也能做甚至部长也可以做。」
   * 旧实现 pickable 按 t.roles 硬锁：2375 张单 role 模板对其他角色永不可见
   * （审计：各岗位可推仅 13~62 张，科员池与县长池零重叠）。
   * 新口径分两档：
   *   'native'   模板声明角色含当前角色 → 原生档（权重 1）
   *   'derived'  模板虽为别Role所写，但 fitness.matrix[role][affair] !== 'no'
   *              → 跨级开放档（pool.draw 里乘 DERIVED_W 降权，构成仍以原生为主）
   *   null       matrix 判 no（科员不议事、领导不经办琐事）→ 硬不可用
   * fitGate 仍会按 matrix/sizeHint/会议对等再拦一道，两处口径一致。 */
  I.roleAllows = function (s, tpl) {
    if (!tpl) return null;
    if (tpl.variants) return I.variantOf(tpl, s) ? 'native' : null;
    var role = I.roleOf(s);
    if ((tpl.roles || []).indexOf(role) >= 0) return 'native';
    /* 跨角色投放必须有真实版本；事务性质相同并不意味着处置权限相同。 */
    return null;
  };

  I.authorized = function (s, tpl, channel) {
    if (!tpl) return false;
    if (tpl.caseKey && tpl.line !== 'follow' && (s.businessFlows || []).some(function (flow) {
      return flow.key === tpl.caseKey && !flow.closed && !flow.handedOver &&
        flow.ownerScope === ST.svc.project.scopeOf(s.post);
    })) return false;
    var O = ST.svc.office, id = O && O.describe(s);
    var vv = I.variantOf(tpl, s);
    // 随人移交的是个人说明义务；适配副本没有原单位的办事权限。
    if (channel === 'personal') return tpl.ownerScope === 'personal' || tpl.line === 'follow';
    if (channel === 'incident' && (tpl.lvMin != null && s.lv < tpl.lvMin ||
        tpl.lvMax != null && s.lv > tpl.lvMax)) return false;
    if (!I.roleAllows(s, tpl)) return false;
    var line = I.lineOf(s), tl = tpl.line, owner = tpl.ownerLine, r = tpl.responsibility;
    if (!owner) return false;
    var area = tpl.portfolio && ST.cfg.institutions.fieldOf(owner);
    var coordinatorView = tpl.variants && tpl.variants[I.roleOf(s) + '@gov.head'];
    if (coordinatorView && coordinatorView.bandViews)
      coordinatorView = coordinatorView.bandViews[I.bandOf(s)];
    var coordination = !!(id && id.govHead && ['D','E'].indexOf(id.role) >= 0 &&
      area && id.areas.indexOf(area) >= 0 && vv &&
      coordinatorView === vv);
    if (r && (r.line && r.line !== line && !coordination || r.committeeOnly && !(id && id.committee))) return false;
    if (tpl.bandGate && tpl.bandGate.indexOf(I.bandOf(s)) < 0) return false;
    if (tpl.sysGate && tpl.sysGate.indexOf(I.sysClsOf(s)) < 0) return false;
    if (tl === 'link') {
      if (channel !== 'link' || !ST.svc.linkage.officeAllows(s, tpl.id)) return false;
    } else if (tl === 'derive' || tl === 'follow') {
      if (tl !== channel || (owner !== line && !(tpl.ownerScope === 'case' && r && r.line === line))) return false;
    } else if (tl === 'trap' || tl === 'crisis') {
      if (channel !== 'incident') return false;
      if (owner !== line && !(tpl.ownerScope === 'personal' ||
          tl === 'trap' && tpl.ownerScope === 'unit' ||
          !id.unitSupport && id.govHead && (tpl.ownerScope === 'case' ||
            tl === 'crisis' && id.areas.indexOf(ST.cfg.institutions.fieldOf(owner)) >= 0))) return false;
    } else if (tl !== line && !coordination) return false;
    if (tpl.functionOnly && !(id && id.unitSupport && tl === 'duty-' + id.unitSupport)) return false;
    if (tl !== 'trap' && I.gateOf(s.lv || 0).indexOf(vv && typeof vv.phase === 'number' ? vv.phase : tpl.phase) < 0) return false;
    if ((tpl.authoredScenarios || channel !== 'incident' && channel !== 'pool') &&
        !I.fitGate(tpl, vv, s)) return false;
    var raw = (vv && vv.opts) || tpl.opts || [];
    var banned = ST.cfg.fitness && ST.cfg.fitness.optBanned && ST.cfg.fitness.optBanned[I.roleOf(s)];
    if (!tpl.variants && tl !== 'trap' && banned && raw.some(function (o) {
      return I.decisionKey(o.tier, o) !== 'improper' && banned.test(String(o.text || ''));
    })) return false;
    return true;
  };

  I.pickable = function (s, list) {
    var pool = list || (ST.content && ST.content.templates) || [];
    var band = I.bandOf(s);
    /* 基层视角词：bandFix 只收敛机关层级词（省里/市里/县里），收敛不了辖区词——
     * 含这些词的模板视角钉死在乡镇层，硬投给中央玩家会出现
     * 「乡级排查变省级排查」的放大语感（用户 2026-11-10：越级观感）。 */
    var GRASS = /乡镇|各乡|各村|村里|村委会|村医|村口|田埂|乡里|村干部|驻村干部|乡镇政府|镇里/;
    return pool.filter(function (t) {
      if (!I.authorized(s, t, 'pool')) return false;
      var v = I.variantOf(t, s), view = v || t;
      if (band === 'central' && GRASS.test(view.title + ' ' + view.body) &&
          !(view.sceneScale === 'unit' && t.scope === 'internal')) return false;
      return I.fitGate(t, v, s);
    });
  };

  /* ---- 突发事件池（3.5.1 第 2 类，与日常事务池分开）----
   * 用户 m14452 + m02079 口径：**突发通道双轨**——
   * ① trap 线（围猎）：考验底线，让人违纪甚至违法；
   * ② crisis 线（危机处置）：考验应变，自然灾害/社会热点/责任事故，
   *    必须保持「突然 + 大压力」的独特性（用户 m02079），不得回退成日常事务。
   * 原来散在各条线里、被写成 source:'incident' 的正常业务（拨款卡手续、汛情、事故问责）
   * 已全部改回 source:'bureau' 回归日常池。
   *
   * 突发不分条线（局长和科员都会遇上），但按职级分档：
   * 科员收的是烟酒红包，厅级收的是干股代持——用 lvMin / lvMax 卡住。
   * 角色位不参与过滤（行贿的人不看你是 C 还是 M）。 */
  I.incidentPool = function (s) {
    var all = (ST.content && ST.content.templates) || [];
    var lv = s.lv || 0;
    var role = I.roleOf(s);
    var band = I.bandOf(s);
    var F = ST.cfg && ST.cfg.fitness;
    return all.filter(function (t) {
      if (t.source !== 'incident') return false;
      var l = t.line || 'gov';
      if (l !== 'trap' && l !== 'crisis') return false;
      if (!I.authorized(s, t, 'incident')) return false;
      if (typeof t.lvMin === 'number' && lv < t.lvMin) return false;
      if (typeof t.lvMax === 'number' && lv > t.lvMax) return false;
      /* 角色位适配（2026-11-24 用户口径：财政厅长不该去一线救灾）：
       * 突发模板已按 roles 声明适配角色（C/D/E/M/P），旧实现无视该字段导致
       * 财政厅长(E)抽到 roles=C/D 的「护坡塌了」「枢纽站起火」一线场景。
       * 61 张突发模板 100% 有 roles 声明，过滤后每角色仍有 17~41 张。 */
      if ((t.roles || []).length && (t.roles || []).indexOf(role) < 0) return false;
      /* band 场景适配：高层（province/national）的一线处置词（村口/手电/到现场）
       * 不在其职责视角——该层突发只保留统筹/问责/资金保障语义。
       * 用 fitness 的 incSceneWord 配置，未声明的不拦。 */
      var ISW = F && F.incSceneWord && F.incSceneWord[band];
      if (ISW && (role === 'M' || role === 'P')) {
        var txt = String(t.title || '') + ' ' + String(t.body || '');
        if (ISW.test(txt)) return false;
      }
      return true;
    });
  };

  /* 突发事件池里的本线优先项：双轨突发不绑条线，统一返回空，
   * 让 G.dueIncident 直接走全池（保留这个函数是为了不破坏既有调用方）。 */
  I.incidentMine = function () { return []; };

  /* ---- 部门核心度系数（3.5.4：核心1.00/重要0.70/一般0.45/二线0.20）---- */
  I.coreCoef = function (s) {
    var c = (s && s.post && typeof s.post.core === 'number') ? s.post.core : 0.70;
    return c > 1 ? 1 : (c < 0.2 ? 0.2 : c);
  };

  /* ---- 金额：levelBase × panelCoef × S，再按量级取整并格式化为中文量级 ---- */
  I.money = function (s, rng, size, kindKey) {
    var SC = ST.cfg.scale;
    if (typeof size !== 'number' || !isFinite(size)) size = 1;   // 模板没写 size 时按「中」处理
    var band = (s.post && s.post.band) || 'county';
    /* m15063：中央档不再降为省档，量级走 levelBase.national */
    /* 小事件（办公、装备、差旅）用零星支出档，别拿项目投资量级套。
     * 判据：size≤0.5，或主题落在机关事务簇（采购/办公/接待都是小额）。 */
    var petty = size <= 0.5 || (kindKey === 'petty');
    var key = petty ? 'petty' : 'govInvest';
    var range = (SC.levelBase[key] || SC.levelBase.govInvest)[band] || [1000, 30000];
    var base = Math.round(range[0] + rng.next() * (range[1] - range[0]));
    var coef = (SC.panelCoef && SC.panelCoef[s.pay && s.pay.region]) || SC.panelCoef.T2 || 1;
    /* 部门口的事件不按「辖区政府投资」量级走：一个市教育局的事，钱是局里的钱，
     * 不是全市基建盘子。政府综合线（gov）保持原量级，其余条线压到 18%。
     * 用户 m05689 ⑥：市级单位动辄几十亿明显不合理。 */
    var line = I.lineOf(s);
    var deptF = (line !== 'gov' && !petty) ? 0.12 : 1;
    var v = base * coef * size * deptF;              // 万元
    /* 兜底封顶：政府综合线不超辖区当年财力的 1.2%；部门口不超本部门能支配的量级。
     * 部门口按 0.4% 卡（市教育局一年预算约辖区财力 18%，单件事不该吃掉一大块）。 */
    var budgetYi = (s.panels && typeof s.panels.budget === 'number') ? s.panels.budget : 0;
    var capWan = budgetYi * 10000 * (line !== 'gov' ? 0.004 : 0.030);
    if (capWan > 0 && v > capWan) v = capWan;
    /* 小额按千元取整，大额按十万元取整——都避免 1237 万这种假精确 */
    var unit = petty ? 0.1 : 10;
    v = Math.round(v / unit) * unit;
    if (!isFinite(v) || v <= 0) v = petty ? 0.05 : 100;         // 兜底：小额至少 500 元
    return { wan: v, text: I.fmtWan(v) };
  };

  I.fmtWan = function (wan) {
    var v = Math.abs(wan), sign = wan < 0 ? '−' : '';
    if (v >= 10000) {
      var yi = v / 10000;
      var t = yi >= 100 ? Math.round(yi) : Math.round(yi * 10) / 10;
      return sign + t + '亿元';
    }
    if (v >= 1000) return sign + Math.round(v / 100) * 100 + '万元';
    if (v >= 100) return sign + Math.round(v) + '万元';
    if (v >= 1) return sign + (Math.round(v * 10) / 10) + '万元';
    return sign + Math.round(v * 10000) + '元';
  };

  /* ---- 计数：纯整数（条/件/个/起），用于「线索N条」「投诉N条」等数量语义，
   * 不再用 money 槽位顶替（否则生成「6万元条」病句，见 2026-11-13 排查）。 ---- */
  I.count = function (s, rng, size) {
    if (typeof size !== 'number' || !isFinite(size)) size = 1;
    /* rng.int 为单参 int(n) → [0,n)，故用 int(26)+2 得 2..27，避免 0/1 这类不通顺的量 */
    var base = rng.int ? (rng.int(26) + 2) : (2 + Math.floor(rng.next() * 26));
    if (size > 1.2) base = Math.round(base * (1 + (size - 1) * 0.5));   // 大事件数量略多
    /* 层级含量（2026-11-16 用户原话「不同位置做的含量也不同」）：
     * 同一类对象的量随辖区层级放大（县级 12 家 → 部委级 30 家），
     * 温和放大避免失真（「中毒 3 人」到中央档也只是「8 人」量级）。 */
    var band = (s.post && s.post.band) || 'county';
    var bf = { town: 0.6, county: 1, city: 1.5, province: 2, central: 2.5 }[band] || 1;
    base = Math.max(2, Math.round(base * bf));
    return String(base);
  };

  /* ---- 工作日 ---- */
  I.days = function (s, rng, size, affair) {
    /* 办理时限按事项性质分档（2026-11-24 用户口径）：时限由「什么事」决定，
     * 不由「多大的官」决定。旧实现按 band 放大（省级[15,60]、中央[15,90]再乘
     * size），得出 68~72 工作日甚至 180 天——那是懒政不是「给足时间」。
     * 现实基准：一般经办/民生 3~10 工作日，执行审批 5~20，监督整改 10~30，
     * 议事决策 15~30（法定长周期如信访60日属特例，另行声明）。 */
    var RANGE = {
      clerical: [3, 10], service: [3, 10],
      executive: [5, 20], supervisory: [10, 30], deliberative: [15, 30]
    };
    var r = (affair && RANGE[affair]) || [5, 20];
    var v = Math.round(r[0] + rng.next() * (r[1] - r[0]));
    return Math.max(3, Math.min(30, v));
  };

  /* ---- 人名：关键人物优先，其次普通命名池 ---- */
  I.person = function (s, rng) {
    var ks = (s.people || []).filter(function (p) { return p && p.alive !== false; });
    if (ks.length && rng.chance(0.55)) return rng.pick(ks).name;
    return ST.content.personName(rng);
  };

  /* ---- 填一个槽位 ---- */
  I.fillSlot = function (s, rng, kind, meta, size, cluster, affair) {
    var SL = ST.cfg.slot;
    switch (kind) {
      case 'word': {
        /* 模板自带专属词表（2026-11-18 用户语料纠偏）：语义敏感的框架
         * （征补定档、补贴名单）由框架直接给定 subject 词表，不再从簇池/
         * 风味池抽词——「粮食烘干仓储设施的补偿标准」这类错配从根上断掉。 */
        if (meta && meta.words && meta.words.length) return rng.pick(meta.words);
        var cl = null, arr = SL.clusters || [];
        for (var i = 0; i < arr.length; i++) if (arr[i].key === (meta && meta.cluster)) cl = arr[i];
        if (!cl) cl = arr[Math.floor(rng.next() * arr.length)];
        /* 条线专属词表（2026-11-25 治本，用户裁定「所有部门都应该对齐」）：
         * gen 框架的 {subject} 先查 lineWords[条线][簇]——组织部的「两个方案」
         * 说的是干部档案，不是机关事务，更不是草原防火。 */
        var lwTab = (ST.content.lineWords) ? ST.content.lineWords[I.lineOf(s)] : null;
        var lw = (lwTab && meta && meta.cluster) ? lwTab[meta.cluster] : null;
        if (lw && lw.length) return rng.pick(lw);
        /* 地方风味语料（用户 2026-11-10）：word 槽生成时结合地区风味取词。
         * 2026-11-25 补 flavorFit 闸门，兑现 flavorwords.js 注释的原设计——
         * 词表只对风味契合条线（flavorFit）启用，其余条线保持中性：
         * 组织部不在 grassland 契合名单里，本就不该吃到「草原防火值班物资」。 */
        var fw = (ST.content.flavorWords && s.worldAxis && s.worldAxis.flavor)
          ? ST.content.flavorWords[s.worldAxis.flavor] : null;
        var fwl = null;
        if (fw && meta && meta.cluster) {
          var CO = ST.cfg && ST.cfg.econ && ST.cfg.econ.coupling;
          var fit = CO && CO.flavorFit && CO.flavorFit[s.worldAxis.flavor];
          if (!fit || fit.indexOf(I.lineOf(s)) >= 0) fwl = fw[meta.cluster];
        }
        if (fwl && fwl.length) return rng.pick(fwl);
        return rng.pick(cl.words || ['专项事务']);
      }
      case 'external': {
        /* 外部协作部门：真实部门名，按玩家所在层级取（同级 80% / 上级对口 20%），
         * 排除本机关，避免「县财政局找县财政局」。
         * ④ 用户 m08530：跨部门必须合理——事件带 cluster 时，从 PEERS 里按领域簇
         * 筛同口部门（工程→住建/发改/交通/自然资源），抽不到才回退全池。 */
        var pb = (s.post && s.post.band) || 'county';
        var me = (s.post && s.post.deptName) || '';
        if (ST.content.pickExternal) return ST.content.pickExternal(rng, pb, me, cluster).name;
        return '上级对口部门';
      }
      case 'dept':
        /* 模板自带专属部门词表（2026-11-20 用户语料纠偏）：教育等线「报数/
         * 摸底/整改初稿」语境的对口方是本系统下属单位，不是同级委办局——
         * 「县民政局报来的数」这类错配在槽位层断掉。 */
        if (meta && meta.words && meta.words.length) return rng.pick(meta.words);
        /* {dept} 在模板里语义是「协作/对口方」，不是本机关自己。
         * 改为真实同级/上级部门名（排除本机关）→ 同一模板 × 16 个部门 = 16 种事务（用户 m03320 的核心）
         * ④ 同样带 cluster 过滤（用户 m08530）。 */
        if (ST.content.pickExternal) return ST.content.pickExternal(rng, (s.post && s.post.band) || 'county', (s.post && s.post.deptName) || '', cluster).name;
        return ST.content.pickDept(rng, (s.post && s.post.band) || 'county');
      case 'subunit': {
        /* 下属企事业单位（用户 m15062）：城投、自来水、公交这类。
         * 「下属单位来人盖章」原来只能写死「下属单位一名同志」，现在能落到具体一家。 */
        return rng.pick(ST.content.names.subunit || ['城投公司', '自来水公司', '公交集团']);
      }
      case 'unit': {
        if (meta && meta.ownOffice && ST.svc.office) {
          var office = ST.svc.office.describe(s);
          return [office.dept, office.inner].filter(Boolean).join('·');
        }
        /* 本机关内部单位（科室/中心/下属事业单位）。
         * 用户 m12979：机关事务类事项的对象是自己单位的科室，不是外部委办局
         * —— 「内部资产管理摸底盘」原来配出「到镇司法所实地走一趟」。 */
        return rng.pick(ST.content.names.unit || ['办公室', '财务科', '资产管理科', '后勤服务中心',
          '人事科', '信息中心', '督查科', '下属事业单位']);
      }
      case 'meeting': {
        /* 会议 = 系统口 × 会议类型 × 本级辖区（用户 2026-11-11 四维组合）。
         * 只产出**本级**会议，上级会议永远不会由这里生成；确需上级语境的
         * 只能是「列席／汇报／报送材料」，由 fitness.meetingFits 静态把关。 */
        var F = ST.cfg && ST.cfg.fitness;
        var P = ST.cfg && ST.cfg.posts;
        if (!F || !F.meetingBySys) return '本级会议';
        var mtype = (meta && meta.meeting) || 'standing';
        var sysc = I.sysClsOf(s);
        if (ST.svc.meeting && (sysc === 'party' || sysc === 'gov'))
          return ST.svc.meeting.name(s,sysc);
        var row = F.meetingBySys[sysc] || F.meetingBySys.gov;
        var mname = row[mtype] || row.standing;
        var bd = I.bandOf(s);
        var pp = s.post || {};
        var place = bd === 'central' ? '中央'
          : bd === 'town' ? (pp.town || '本级')
          : bd === 'province' ? (pp.prov || '本省')
          : bd === 'city' ? (pp.city || '本市') : (pp.county || '本县');
        var bare = String(place).replace(/(省|市|县|区|镇|乡)$/, '');
        /* 机关名按系统口区分（本作架空命名沿用 posts.js 的委员会/政府称谓）：
         *   委员会口 → 河东县委常委会 / 河东县委全会 / 河东县委组委会
         *   政府口   → 河东县政府常务会议 / 河东县政府全体会议
         *   民大口   → 河东县民大常委会 / 河东县民众代表大会
         *   法检监   → 河东县人民法院审判委员会
         * 「谁参加什么会」由系统口决定，不能混。 */
        var cmt = (P && P.cmtLabel) ? P.cmtLabel(bd) : '';
        if (bd === 'central') return sysc === 'party' ? '政议局会议' : sysc === 'gov' ? '政务院常务会' : '中央' + mname;
        if (sysc === 'party') {
          if (mtype === 'plenary') return bare + cmt + '全体会议';
          return bare + cmt + mname;
        }
        if (sysc === 'gov') {
          if (mtype === 'bureau') return bare + cmt.replace(/委$/, '') + '政府组委会';
          return place + '政府' + mname;
        }
        if (sysc === 'npc') {
          if (mtype === 'plenary') return place + '民众代表大会';
          return place + '民大' + mname;
        }
        if (sysc === 'legal') {
          var organ = (P && P.sysOrganLabel) ? P.sysOrganLabel(sysc === 'legal' ? 'court' : 'court', bd) : '人民法院';
          return place + organ + (mtype === 'standing' ? '审判委员会' : mname);
        }
        return place + mname;
      }
      case 'org':
        return rng.pick(ST.content.names.corp) || '宏远实业';
      case 'person':
        return I.person(s, rng);
      case 'cadre':
        return I.person(s, rng);
      case 'place': {
        /* 地名一律是玩家自己的辖区（用户 m12812：「邻县的作用是警示自己自查自纠的，
         * 不是用来给邻县办事的」）。玩家手上的活只能落在自己管的地方。
         * 事件里出现别的地名只有一种合法情形：当警示参照 —— 用 refplace 槽。 */
        var pb2 = (s.post && s.post.band) || 'county';
        var p = s.post || {};
        var own = pb2 === 'town' ? (p.town || '澄江镇')
          : pb2 === 'city' ? (p.city || '临水市')
          : (pb2 === 'province' || pb2 === 'central') ? (p.prov || '岳湾省')
          : (p.county || '随云县');
        if (pb2 === 'town' && rng.chance(0.45)) return own + '某村';
        return own;
      }
      case 'juris': {
        /* 本级辖区通名（镇里／县里／市里／省里／部里）：模板要表达「来到玩家
         * 所在的这一级」时用，不能把乡镇语境的「镇里」硬套给县直机关
         * （用户 2026-11-14：人在县委办，事件却写「要来镇里看」。 */
        var pbj = (s.post && s.post.band) || 'county';
        return pbj === 'town' ? '镇里'
          : pbj === 'city' ? '市里'
          : pbj === 'province' ? '省里'
          : pbj === 'central' ? '部里'
          : '县里';
      }
      case 'refplace': {
        /* 只作参照：邻县××被通报了、邻市××出了事，我们据此自查自纠。
         * 永不等于本辖区，也永远不该出现在「你去把这个事办了」的位置上。 */
        var pb3 = (s.post && s.post.band) || 'county';
        var p3 = s.post || {};
        var ownNames = [p3.town, p3.county, p3.city, p3.prov].filter(function (x) { return !!x; });
        var pool3, prefix3;
        if (pb3 === 'town' || pb3 === 'county') {
          pool3 = (ST.content.names.county || []).slice();
          prefix3 = '邻县';
        } else if (pb3 === 'city') {
          pool3 = (ST.content.names.city || []).slice();
          prefix3 = '邻市';
        } else {
          pool3 = (ST.content.names.prov || []).slice();
          prefix3 = '邻省';
        }
        pool3 = pool3.filter(function (n) { return ownNames.indexOf(n) < 0; });
        return prefix3 + (pool3.length ? rng.pick(pool3) : '河东');
      }
      case 'money': {
        /* 机关事务簇（采购/办公/接待/装备）一律按小额算 */
        var base = (meta && meta.base) || (cluster === 'office_affairs' ? 'petty' : null);
        return I.money(s, rng, size, base).text;
      }
      case 'count':
        return I.count(s, rng, size);
      case 'days':
        /* 办理时限按事项性质分档；affair 从当前模板取（不按 band 放大） */
        return I.days(s, rng, size, affair) + '个工作日';
      case 'soon':
        /* 未来时点专用（2026-11-24）：「听证会N天后开」「验收N天后开始」用短周期。
         * 与 kind:'days'（办理时限，省级可到60工作日）分开——同一 I.days 基准
         * 套到「{days}后开」会得出 39 个工作日（约两个月）才开听证会的荒谬文本。
         * 固定 3~12 工作日：既留出准备时间，又不至于未卜先知提前半年。 */
        return (3 + (rng.int ? rng.int(0, 9) : Math.floor(rng.next() * 10))) + '个工作日';
      case 'date': {
        /* 3.5.11 date 槽：落在当月或下月的某个自然日（突发与节点都要有日期感） */
        var dm = (s.date && s.date.m) || 6;
        var dd = rng.int ? rng.int(1, 28) : (1 + Math.floor(rng.next() * 28));
        var md = dm + (rng.next() < 0.5 ? 0 : 1);
        if (md > 12) md -= 12;
        return md + '月' + dd + '日';
      }
      case 'project': {
        /* 项目名要贴本部门口：教育局不能出现「装备制造项目」（用户 m05689 ②） */
        var PRJ = {
          edu: ['新建学校', '学校改扩建', '义务教育薄弱环节改造', '学前教育扩容',
                '智慧校园', '校园安全提升', '产教融合实训基地'],
          fin: ['财政专项资金', '预算绩效评价', '政府投资项目'],
          dev: ['重点建设', '基础设施补短板', '产业园区配套'],
          pub: ['平安建设', '智慧警务', '基层派出所建设', '道路交通安全']
        };
        var pl = PRJ[I.lineOf(s)];
        if (pl) return rng.pick(pl) + '项目';
        return (s.chains && s.chains[0] && s.chains[0].name) ||
               (rng.pick(ST.content.names.sector) || '产业') + '项目';
      }
      default:
        return '';
    }
  };

  /* ---- 把 {key} 替换成具体值 ---- */
  I.render = function (str, vals) {
    return String(str || '').replace(/\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g, function (m0, k) {
      return vals[k] != null ? vals[k] : m0;
    });
  };

  /* 日常事件的政绩折算系数。
   * 口径（用户 m01593）：日常事件主要产生「绩效」，不产生多少「政绩」；
   * 政绩的主体来自 3.5.17 项目链的阶段性结算（tpl.polFull = true 的模板不折）。
   * ⚠ 0.004 是 M2 阶段的调平起点（使「一直做好事」到正厅时政绩≈60，对上 Bz 厅级 100），M2-7 接上项目链后按 Bz 重标定。 */
  /* 日常事件不再给政绩：政绩只来自 3.5.17 项目链阶段结算（用户 m01593/m04928 口径） */
  I.DAILY_POL = 0;

  /* ---- 合成一个选项的结算 Δ ----
   * 档位基线（S=1.0）× S × 部门核心度，再套 3.5.4 单次硬上限。
   * health 在配置里是「耗损量（正数＝扣）」，这里转成 UI 口径的负数。 */
  /* 选项的决定类型：选项显式声明 decide 时用声明的，否则按档位对应默认决定类型
   * （优秀→办成、良好→取舍、合格→程序、差→不当）。 */
  I.decisionKey = function (tier, odec) {
    var DC = (ST.cfg.settle && ST.cfg.settle.decisions) || {};
    var k = odec && odec.decide;
    if (typeof k === 'string' && DC[k]) return k;
    return ({ great: 'accomplish', good: 'tradeoff', pass: 'procedural', poor: 'improper' })[tier] || 'procedural';
  };

  /* 风险线索与实际违规分开：只有所选行为会留下待审结事实。
   * 程序瑕疵仅在内容明确声明 mitigating 时允许说明后免处分。 */
  function discipline(d, tier, mods, odec) {
    mods = mods || {};
    if (mods.noViolation) return;
    if (I.decisionKey(tier, odec) !== 'improper' && !mods.corrupt && !mods.overreach &&
        !mods.proceduralFault && !mods.consequence && !mods.criminal) return;
    var R = (ST.cfg.effect && ST.cfg.effect.risk) || {};
    var hit = mods.corrupt ? (R.corruptHit || 12) :
      mods.overreach ? (R.overreachHit || 10) : (R.improperHit || 8);
    var P = ST.svc.punish, ck = P && P.consequenceKey(mods.consequence);
    var points = ck ? ST.cfg.powers.consequences.points[ck] : hit;
    d.risk = Math.max(d.risk || 0, Math.min(12, points));
    d.review = Math.max(d.review || 0, points);
    if (mods.consequence && !mods.corrupt) d.nature = 'duty';
    d.discipline = { nature: d.nature || 'duty', points: Math.max(hit, d.review || 0),
      amount: Math.max(0, Math.round(d.illegal || 0)),
      criminal: mods.criminal === true,
      consequence: mods.consequence ? Object.assign({}, mods.consequence) : undefined,
      proven: true, mitigable: mods.proceduralFault === true && mods.mitigating === true && !mods.corrupt };
  }

  I.optDelta = function (s, tier, size, mods, tpl, oattr, odec) {
    /* 主题族：结算口径（srcAttr / priority / cluster）必须跟随生效变体——
     * 外部调用方（generate 的「放一放」重算）也传原始模板，这里统一归一。 */
    tpl = I.effectiveTpl(tpl, s);
    /* 联动链专属四档Δ（3.5.17 表逐格给出的数值）：有 chainDelta 就整体取代
     * 通用基准（数值仍按 ×S 缩放，health 只向下，面板走 d.pan 千分比）。 */
    var cd = tpl && tpl.chainDelta && tpl.chainDelta[tier];
    if (cd) {
      var kk = size;
      var SEc = ST.cfg.settle, Ac = SEc.attrDelta[tier] || SEc.attrDelta.pass;
      var dc = {
        rep: (cd.rep || 0) * kk, sub: (cd.sub || 0) * kk, net: (cd.net || 0) * kk,
        /* 链环一样要记廉政风险：项目上的「签字放行」比日常公文重得多。
         * 风险按 size 累积（不乘 coreCoef）——它是账，不是能力。 */
        risk: (typeof Ac.risk === 'number' ? Ac.risk : 0) * kk,
        health: -Math.abs((cd.health || 0) * kk),
        pol: (cd.pol || 0) * size,          /* 链环是正事，不乘日常折算 */
        review: cd.risk || 0                /* 链环自带的即时审查风险（3.5.17 表） */
      };
      if (cd.pan) dc.pan = cd.pan;
      /* 链环若没写专属面板Δ，仍按条线取向走通用档位面板 */
      var EFc = ST.cfg.effect;
      if (!cd.pan && EFc && EFc.clusterPanel) {
        dc.panW = EFc.clusterPanel[(tpl && tpl.cluster) || ''] || (EFc.clusterDefault || null);
        dc.panSize = size;
      }
      /* 行为性质（m17568）：链环事件同样标 nature */
      if (mods && mods.corrupt) dc.nature = 'integrity';
      else if (mods && mods.overreach) dc.nature = 'style';
      else dc.nature = 'duty';
      if (mods && mods.overreach) { dc.review += 5; if (dc.pol > -1) dc.pol = -1; }
      if (mods && mods.corrupt) {
        dc.review += 12;
        if (EFc && EFc.risk) dc.risk += EFc.risk.corruptHit;
        if (!mods.noBenefit && ST.svc.asset) dc.illegal = ST.svc.asset.corruptWan(s, size);
      }
      discipline(dc, tier, mods, odec);
      dc.size = size;
      var Gc = (ST.cfg.settle && ST.cfg.settle.guard) || {};
      var atc = s.attrs || {};
      if (atc.health + dc.health < (Gc.healthMin || 10)) dc.health = (Gc.healthMin || 10) - atc.health;
      ['rep', 'sub', 'net'].forEach(function (k2) {
        if (atc[k2] + dc[k2] < (Gc.attrMin || 5)) dc[k2] = (Gc.attrMin || 5) - atc[k2];
        dc[k2] = Math.round(dc[k2] * 10) / 10;
      });
      dc.pol = Math.round(dc.pol * 100) / 100;
      dc.risk = Math.round(dc.risk * 10) / 10;
      dc.review = Math.round(dc.review * 10) / 10;
      return dc;
    }
    var SE = ST.cfg.settle, A = SE.attrDelta[tier] || SE.attrDelta.pass;
    var k = size * I.coreCoef(s), CAP = SE.attrCap || {}, d = {};
    d.rep = A.rep * k;
    d.sub = A.sub * k;
    d.net = A.net * k;
    /* 廉政风险（2026-11-08）：累积型，按 size 记账、不乘 coreCoef。
     * coreCoef 是「部门核心度」（约 0.17），乘上去一件杂事只记 0.08 分，
     * 一年 36 件也涨不到 3 点 —— 风险就成了摆设。它是账，不是能力。 */
    d.risk = (typeof A.risk === 'number' ? A.risk : 0) * size;
    d.health = -Math.abs(A.health * k);

    /* ---- 来源加成（2026-11-08）：同样的档位，办不同来源的事代价不同 ----
     * 「上级交办办漂亮了涨人脉、本线较真先得罪下属、民生办实了涨口碑」，
     * 这一层让卡片上的来源标签不只是装饰，而是玩家可以据以判断的量。 */
    var EF = ST.cfg.effect;
    var SB = EF && EF.srcAttr && tpl && EF.srcAttr[tpl.source];
    if (SB && SB[tier]) {
      /* 重要度分侧乘（用户 2026-11-11）：头等重要的事办漂亮收益放大、办砸更疼。
       * 只乘 sub/net/rep 这三根「办事方式」轴；risk/health 是底线账，
       * 不随重要度缩放（重点事也不能少记风险）。 */
      var TG = EF.tag;
      var pri = (tpl && typeof tpl.priority === 'number') ? tpl.priority : 0;
      var mGain = (TG && TG.priGain) ? TG.priGain[pri] : 1;
      var mLoss = (TG && TG.priLoss) ? TG.priLoss[pri] : 1;
      Object.keys(SB[tier]).forEach(function (kk) {
        if (typeof d[kk] !== 'number') d[kk] = 0;
        var v = SB[tier][kk] * k;
        if (kk === 'sub' || kk === 'net' || kk === 'rep') v *= (v > 0 ? mGain : mLoss);
        d[kk] += v;
      });
    }

    /* ---- 选项级属性修正（2026-11-16 用户裁定）：僚属/人脉摩擦由「事件性质」
     * 决定，不由「较真档位」一刀切——查处违纪、清退违规发放、问责经办这类
     * 得罪人的具体事，由模板在选项上声明 attr（如 {sub:-2}）；攻坚克难、
     * 为民办事的较真不倒扣（初心使命的价值导向）。只乘 size 不乘 coreCoef：
     * 得罪人是具体情节，杂事上的查处一样得罪人。 */
    if (oattr) {
      ['rep', 'sub', 'net'].forEach(function (kk) {
        if (typeof oattr[kk] === 'number') {
          if (typeof d[kk] !== 'number') d[kk] = 0;
          d[kk] += oattr[kk] * size;
        }
      });
    }

    /* ---- 条线面板取向（2026-11-08）：不同条线推不同的指标 ----
     * 招商推 GDP 与财政、农水改环境、交通抬债务；办得越实，方向越明显。
     * apply.delta 会用 d.panW 乘 panelDelta，乘 size 放大/缩小。 */
    var CP = EF && EF.clusterPanel;
    if (CP) {
      d.panW = CP[(tpl && tpl.cluster) || ''] || (EF.clusterDefault || null);
      d.panSize = size;
    }

    /* 政绩不乘 panelCoef（见 b25）；日常事件再乘折算系数 */
    d.pol = A.pol * size * (tpl && tpl.polFull ? 1 : I.DAILY_POL);
    d.review = A.review * Math.max(0.6, size);
    /* 事件规模随 Δ 一起下传：绩效记账要按规模加权（办要事 ≠ 办杂事），
     * 否则「6 件挑 3 件」在数值上毫无差别。apply.delta 会读 d.size。 */
    d.size = size;

    /* 行为性质标记（m17568 定档算式）：涉腐→廉政类、越权→作风类、常规事件风险→勤职类 */
    if (mods && mods.corrupt) d.nature = 'integrity';
    else if (mods && mods.overreach) d.nature = 'style';
    else d.nature = 'duty';

    /* 直接恢复量（2026-11-12）：heal 透传给 apply.delta，使突发事件可令玩家回血 */
    if (mods && typeof mods.heal === 'number') d.heal = mods.heal;

    /* 规则位覆盖（3.5.14 结算四步的第四步） */
    if (mods && mods.overreach) { d.review += 5; if (d.pol > -1) d.pol = -1; }
    if (mods && mods.corrupt) {
      d.net += 2;
      d.review += 12;
      /* 收下就是收下：廉政风险直接跳一大截，不乘 k（这一档与「办事方式」无关，是底线问题） */
      if (EF && EF.risk) d.risk += EF.risk.corruptHit;
      /* 3.1 / 3.5.2：接了这一档，钱就留在手里（金额按职级与事件大小给） */
      if (!mods.noBenefit && ST.svc.asset && ST.svc.asset.corruptWan) d.illegal = ST.svc.asset.corruptWan(s, size);
    }
    /* m15065 围猎中间态（先收后退/小额多次/代收挂靠/违规请托/热点拖延）：
     * 当时不爆——当场只留低风险，挂进 s.trapLedger，由引擎逐年扫描翻旧账。 */
    if (mods && mods.ledger) {
      var lg = mods.ledger;
      if (mods.corrupt) d.review -= 12 - (typeof lg.riskNow === 'number' ? lg.riskNow : 3);
      else d.review += (typeof lg.riskNow === 'number' ? lg.riskNow : 2);
      if (EF && EF.risk) d.risk += EF.risk.ledgerHit;
      d.ledger = { kind: lg.kind || 'hidden', coef: typeof lg.coef === 'number' ? lg.coef : 1, note: lg.note || '' };
    }
    discipline(d, tier, mods, odec);

    /* ---- 决定类型 → 绩效分与政绩（2026-12-08 用户裁定，cfg.settle.decisions）----
     * 绩效与政绩按「决定」给，不再只看档位。未声明 decide 的选项按档位对应默认决定类型。
     * 绩效分经 d.perfScore 交给 perf.addTier 记账；政绩只给推进了事项的决定：
     * 系数 × 规模² ×（1 + 重要度加成）；专业业务按机关层级折算。
     * 选项标 advance（违规推进让事项快速落地）时短期政绩高于合规办成。 */
    var DC = SE.decisions;
    if (DC && !(tpl && tpl.chainDelta)) {
      var dk = I.decisionKey(tier, odec);
      var dc = DC[dk];
      if (dc) {
        var pri3 = (tpl && typeof tpl.priority === 'number') ? tpl.priority : 0;
        var key3 = pri3 >= (DC.keyPriority != null ? DC.keyPriority : 2);
        d.perfScore = key3 && typeof dc.perfKey === 'number' ? dc.perfKey : dc.perf;
        var coef3 = dc.polCoef;
        if (odec && odec.advance && typeof dc.advancePolCoef === 'number') coef3 = dc.advancePolCoef;
        if (coef3 > 0) {
          var business3 = tpl && tpl.achievement === 'business';
          var byBand3 = SE.businessPolByBand || {};
          var factor3 = business3 ? byBand3[(s.post && s.post.band) || 'county'] || 1 : 1;
          d.pol = Math.round(coef3 * size * size * (1 + (DC.priBonus || 0) * pri3) * factor3 * 100) / 100;
        }
      }
    }

    /* 3.5.4 单次硬上限 + 保护线 */
    var capOf = function (key, v) {
      var lim = CAP[key];
      if (typeof lim === 'number') v = Math.max(-lim, Math.min(lim, v));
      return v;
    };
    d.rep = capOf('rep', d.rep);
    d.sub = capOf('sub', d.sub);
    d.net = capOf('net', d.net);
    /* 风险单次上限 12；下限只截到「不把已有的账抹掉」的程度（负值＝较真把事摆平） */
    d.risk = capOf('risk', d.risk);
    d.health = Math.max(-(typeof CAP.health === 'number' ? CAP.health : 3), Math.min(0, d.health));
    var G = SE.guard || {};
    var attrs = s.attrs || {};
    if (attrs.health + d.health < (G.healthMin || 10)) d.health = (G.healthMin || 10) - attrs.health;
    ['rep', 'sub', 'net'].forEach(function (kk) {
      if (attrs[kk] + d[kk] < (G.attrMin || 5)) d[kk] = (G.attrMin || 5) - attrs[kk];
    });
    /* 收敛小数，避免 1.7999999 这种 */
    ['rep', 'sub', 'net', 'risk', 'health'].forEach(function (kk) {
      d[kk] = Math.round(d[kk] * 10) / 10;
    });
    /* 专业履职按所选决定给业务政绩；机关内务仍为零。两者都不借地方面板记功。 */
    if (tpl && tpl.achievement === 'business') d.businessResult = true;
    if (tpl && tpl.achievement === 'office') { d.pol = 0; d.internal = true; }
    if (d.businessResult) {
      var job3 = ST.svc.office && ST.svc.office.describe(s);
      var plans3 = ST.cfg.decisionPlay && ST.cfg.decisionPlay.options;
      // 专业核验不借全辖区增长记功；已单独建模的资金/实施方案仍按实际兑现改变面板。
      if (job3 && !job3.govHead && !job3.committee && !(plans3 && plans3[tpl.id])) d.internal = true;
    }
    if (tpl && tpl.scope === 'internal') {
      if (!d.businessResult) d.pol = 0;
      d.internal = true;
    }
    d.panelPending = I.decisionKey(tier, odec) === 'procedural';
    d.pol = Math.round(d.pol * 100) / 100;
    d.review = Math.round(d.review * 10) / 10;
    return d;
  };

  /* ---- 维度收敛：把模板里写的上级层级词改成本级的上级（用户 m07406②）----
   * 乡镇的直接上级是县，不是市；模板写「市里」是模板作者按县/市级写的，
   * 实例化时按本级改掉，避免「镇政府科员收到市里下达的事务」这种越级语料。
   * 方向铁律（用户 2026-11-10）：上级对我＝下发、我对上级＝上报、同级＝转交；
   * 每一档（乡镇/县区/市/省/中央）都要过这一关：
   *   · 省／直辖：模板的「省里（上级机关）」落成中央——「上报中央」「中央下发」方向自洽；
   *   · 中央：本级之上没有机关，模板的「省里（上级）」落成部里（本部门领导层），
   *     原来的下级词整体上移（乡/县→省、市→部、辖区→全国），方向词（上报/下发）原样保留，
     *     方向自然严谨，绝不出现「中央财政部还上报省里」这种倒挂。 */
  I.bandFix = function (text, band) {
    if (!text) return text;
    var rules = {
      town: [['省里', '县里'], ['省级', '县级'], ['省政府', '县政府'], ['省督查', '县督查'],
             ['省厅', '县局'], ['省局', '县局'], ['部委', '县里'], ['部里', '县里'], ['中央', '县里'],
             ['省委', '县委'],
             ['市里', '县里'], ['市级', '县级'], ['全市', '全县'], ['各县', '各乡'], ['市督查', '县督查'], ['市政府', '县政府'], ['市里要', '县里要']],
      county: [['省里', '市里'], ['省级', '市级'], ['全省', '全市'], ['各省', '各县'], ['省政府', '市政府'], ['省里要', '市里要'],
               ['省厅', '市局'], ['省局', '市局'], ['省委', '市委'],
               ['部委', '市里'], ['部里', '市里'], ['中央', '市里'], ['国家', '市里']],
      city: [['部委', '省里'], ['部里', '省里'], ['国家', '省里'], ['中央', '省里']],
      province: [['省里', '中央'], ['省级', '中央级'], ['省政府', '政务院'], ['省督查', '政务院督查']],
      central: [
        /* 上级词：中央部委的上级是政务院（架构正式名，posts.js GOV_NAME.national）——
         * 「上报部里」= 向自身/部内上报，越位；正确去向是政务院（用户 2026-11-10 纠正）。 */
        ['省里', '政务院'], ['省级', '国家级'], ['省政府', '政务院'], ['省督查', '政务院督查'],
        /* 省级部门词：部委玩家的下级是省厅，但模板原文的「省厅」是作者本级自称
         * （省厅要数据/省厅部署督导），给部委玩家读须坍缩为「部里」。 */
        ['省厅', '部里'], ['省局', '部里'],
        ['市里', '政务院'], ['市级', '国家级'], ['市政府', '政务院'], ['市督查', '政务院督查'],
        /* 下级词：角色坍缩到直接下级（省）；辖区词坍缩到全国。
         * 「各乡镇填表、县里汇总」→「各省填表、省里汇总」——执行层与汇总层同步升一级。 */
        ['各县', '各省'], ['各乡镇', '各省'], ['各乡', '各省'], ['各市', '各省'],
        ['县里', '省里'], ['县级', '省级'], ['县政府', '省政府'], ['县督查', '省督查'], ['全县', '全国']
      ]
    }[band];
    if (!rules) return text;
    var out = String(text);
    rules.forEach(function (r) { if (out.indexOf(r[0]) >= 0) out = out.split(r[0]).join(r[1]); });
    return out;
  };

  /* 内设层级词适配（2026-11-20 用户实测：厅长事件里出现「科里」）——
   * 模板正文与 {unit} 类槽位词表里写死的「科里/处里/股里/科室」是作者按
   * 某一层级写的，玩家所在层级的内设机构称谓不同：部委设司、省厅设处、
   * 市局设科、县局设股、乡镇是站所。**在 render 之后**做纯文本替换——
   * 这样槽位值里的层级词（如「内设科室」「本科室」）也一并收敛；
   * 只改称谓词，不动方向词、不动辖区词（那是 bandFix 的职责，在 render 前）。 */
  var UNIT_RULES = {
    central: [['科里','司里'],['处里','司里'],['股里','处里'],['科室','司局'],['处室','司局'],
               /* 中层人称（2026-11-20 用户实测：镇长收到「科长」）——
                * 部委无科长，最近的对应中层是处长；下同，逐级坍缩。 */
               ['科长','处长']],
    province: [['科里','处里'],['股里','处里'],['科室','处室'],['科长','处长']],
    city: [['处里','科里'],['处室','科室'],['处长','科长']],
    county: [['科里','股里'],['处里','股里'],['科室','股室'],['科长','股长'],['处长','股长']],
    town: [['科里','所里'],['处里','所里'],['股里','所里'],['科室','所里'],
           /* 乡镇无科/处/股建制，中层是站所长与办公室主任 */
           ['科长','所长'],['处长','所长'],['股长','所长']]
  };
  I.unitFix = function (text, band) {
    if (!text) return text;
    var rules = UNIT_RULES[band];
    if (!rules) return text;
    var out = String(text);
    rules.forEach(function (r) { if (out.indexOf(r[0]) >= 0) out = out.split(r[0]).join(r[1]); });
    return out;
  };
  I.bandOf = function (s) { return (s && s.post && s.post.band) || 'county'; };

  /* ---- 生效模板：把当前格位变体的字段覆盖到顶层 ----
   * 主题族的同一件事在链条不同环节有不同来源、领域簇、属性档（用户 2026-11-10：
   * 「内部事务／上级下发／民生诉求／跨部门在不同职位上不是完全一样」）。
   * 结算（optDelta 的 srcAttr / priority / cluster）、槽位填充、指纹都必须读
   * 同一份生效模板，否则会出现「显示是民生诉求、结算按上级交办」的错位。 */
  I.effectiveTpl = function (tpl, s) {
    if (!tpl || !tpl.variants) return tpl;
    var vv = I.variantOf(tpl, s);
    // 接续服务会另设本轮角色；先选择同层的原始流程事实，再由 consequence 限定本轮权限。
    if (!vv && tpl.flowRewrite && tpl.bandScenes && tpl.bandScenes[I.bandOf(s)]) {
      var scene=tpl.bandScenes[I.bandOf(s)];
      vv=Object.assign({},scene,{opts:tpl.opts.map(function(o,n) {
        return Object.assign({},o,{text:scene.actions[n]});
      })});
    }
    if (!vv) return tpl;
    var eff = {}, k;
    for (k in tpl) if (Object.prototype.hasOwnProperty.call(tpl, k)) eff[k] = tpl[k];
    for (k in vv) if (Object.prototype.hasOwnProperty.call(vv, k)) eff[k] = vv[k];
    return eff;
  };

  /* ---- 主函数：模板 + 局面 + uid → 事件实例 ----
   * uid 由调用方给（形如 't7'），同 uid 必得同实例。
   * over（可选）：槽位值覆盖——后续事件（follow）要把原事件的当事人/事项
   * 注入 {subject}，保证「上情」与「下文」说的是同一件事；覆盖发生在
   * render 之前，正文/标题/选项统一生效，不动 rng 流（先填后盖）。 */
  I.build = function (tpl, s, uid, over) {
    tpl = I.effectiveTpl(tpl, s);
    if (tpl.factFill) tpl = ST.content.scenarioFill.fill(tpl,s,uid,over && over.caseFacts);
    var rng = ST.svc.rng.at(s.seed, 'fill:' + uid);
    var vv = I.variantOf(tpl, s);
    var size = (vv && typeof vv.size === 'number') ? vv.size : (tpl.size || 1.0);
    var slots = vv ? vv.slots : (tpl.slots || {});
    var vals = {}, k;
    var band = I.bandOf(s);
    function renderText(text) {
      // 已按层级创作的事实和司—处—科称谓不得再被全局替换改变。
      return tpl.version >= 4 ? I.render(text, vals) : I.unitFix(I.render(I.bandFix(text, band), vals), band);
    }

    for (k in slots) if (Object.prototype.hasOwnProperty.call(slots, k)) {
      var meta = slots[k] || {};
      if (meta.kind === 'word' && !meta.cluster && !(meta.words && meta.words.length)) meta = { kind: 'word', cluster: tpl.cluster };
      vals[k] = I.fillSlot(s, rng, meta.kind, meta, size, tpl.cluster, I.affairOf(tpl, vv));
    }
    if (over) for (k in over) if (Object.prototype.hasOwnProperty.call(over, k)) vals[k] = over[k];
    if (tpl.caseFacts) vals.caseFacts = Object.assign({},tpl.caseFacts);

    /* ---- 职级施事改写（2026-11-17 第三轮定稿）----------------------------
     * 把施事短语直接接到原文动词上，一句话说清「谁、怎么做」——
     * 科员「你亲自到窗口安抚…」、中层「你安排人到窗口安抚…」、
     * 主官「你拍板让人到窗口安抚…」。严格按 affair 分三类框架，不照搬。
     * 只改显示文本：不动 tier/mods/d，不碰 s.rng（施事只依赖 seed+uid+affair）。
     * 跳过：有变体 / optBanned 命中 / affair=clerical 且 role∈{M,P}
     *       / derive/link/follow / trap（围猎不涉及处置视角）。
     * 2026-11-24 起 crisis 不再跳过：突发事件也要按身份改写处置视角——
     * 省长看到「你定盘子让人多线并调」，科员看到「你亲手…」（用户口径：
     * 不同职位出现的事件不一样，财政厅长不去一线救灾）。 */
    var lead = '', role2 = I.roleOf(s), F2 = ST.cfg && ST.cfg.fitness;
    if (!tpl.variants && I.roleAllows(s, tpl) === 'derived') {
      var F2 = ST.cfg && ST.cfg.fitness;
      var role2 = I.roleOf(s);
      var af2 = I.affairOf(tpl, null);
      var SKIP2 = { trap: 1, derive: 1, link: 1, follow: 1 };
      if (!(af2 === 'clerical' && (role2 === 'M' || role2 === 'P')) && !SKIP2[tpl.line || '']) {
        var banned2 = F2 && F2.optBanned && F2.optBanned[role2];
        var lead0 = I.stanceLead(s, uid, af2);
        if (lead0) {
          /* 红线自检：改写后的整句（每档原文）都不过 optBanned 才采用。 */
          var clean = ((vv && vv.opts) || tpl.opts || []).every(function (o) {
            var t0 = I.unitFix(I.render(I.bandFix(o.text, band), vals), band);
            return !banned2 || !banned2.test(I.rewriteText(lead0, t0));
          });
          if (clean) lead = lead0;
        }
      }
    }

    /* 选项先按模板原序实例化，再做确定性洗牌（见下）。
     * 施事短语接到原文动词上（去「先」、叠「让」去重）；四档原文动作本身
     * 已按质量递减（安抚分流 / 保安维持 / 拉卷帘门），档位差异不丢。 */
    /* 高 band 视角过滤（2026-11-24）：省/中央主官不该看到「报上去请市里拍板」
     * 这类下级视角选项——层级倒挂。过滤后不足两档时保留原样（避免无可选）。 */
    var SUBORDINATE = /报上去|请市里|请县里|等上级|等市里|本地先做|向.{0,4}汇报后|等指挥部/;
    var rawAll = ((vv && vv.opts) || tpl.opts || []);
    var viewOpts = rawAll;
    if (tpl.version < 3 && (band === 'province' || band === 'central') && (role2 === 'M' || role2 === 'P')) {
      var filtered = rawAll.filter(function (o) { return !SUBORDINATE.test(String(o.text || '')); });
      if (filtered.length >= 2) viewOpts = filtered;
    }
    var isDerivedChief = (role2 === 'M' || role2 === 'P') &&
                         I.roleAllows(s, tpl) === 'derived';
    var rawOpts = viewOpts.map(function (o) {
      var text = renderText(o.text);
      /* 向上汇报动作 → 主官视角（2026-11-24）：derived 给 M/P 的模板，
       * 原文「报分管/送主任/提请主要领导定」是 C/D/E 视角，直接给主官会
       * 层级倒挂（市长向自己的分管汇报）。只替换本级上级动作，政府间
       * 「报上级/报省里」保留（那是真实报备关系）。 */
      if (isDerivedChief && F2 && F2.upwardToChief) {
        F2.upwardToChief.forEach(function (pair) { text = text.replace(pair[0], pair[1]); });
      }
      if (lead) text = I.rewriteText(lead, text);
      var delta = I.optDelta(s, o.tier, size, o.mods, tpl, o.attr, { decide: o.decide, advance: o.advance });
      if (o.factResult && o.factResult.status === 'pending') {
        delta.pol = 0; delta.panelPending = true;
      }
      return {
        tier: o.tier,
        text: text,
        decide: Object.prototype.hasOwnProperty.call(o, 'decide') ? o.decide : I.decisionKey(o.tier, o),
        advance: o.advance == null ? false : o.advance,
        startProject: o.startProject || null,
        mods: o.mods || {},
        attr: o.attr || null,
        factResult: o.factResult || null,
        policy: ST.svc.decision ? ST.svc.decision.policyFor(tpl, o, rawAll.indexOf(o)) : o.policy || null,
        d: delta
      };
    });
    /* 选项位置随机（用户 2026-11-14）：不要总按 优→良→合→差 从上到下排，
     * 不然位置本身就是答案。用独立子流 'optorder:'+uid 做确定性 Fisher–Yates：
     * 同局同一事件顺序稳定（读档/重绘不变）、不同事件/不同局各洗各的；
     * 不动 'fill:'+uid 主流（slotVals 复放仍一致）；auto 与跑批决策都是
     * 先按 tier 排序再选，不受显示顺序影响。 */
    if (rawOpts.length > 1) ST.svc.rng.at(s.seed, 'optorder:' + uid).shuffle(rawOpts);

    var inst = {
      uid: uid,
      tplId: tpl.id,
      coreKey: tpl.coreKey || '',
      caseKey: tpl.caseKey || '',
      projectType: tpl.projectType || '',
      line: tpl.line,
      ownerLine: tpl.ownerScope === 'unit' && ST.svc.office ? ST.svc.office.describe(s).line : tpl.ownerLine,
      scope: tpl.scope || 'external',
      affair: I.affairOf(tpl, vv),
      role: I.roleOf(s),
      phase: (vv && typeof vv.phase === 'number') ? vv.phase : tpl.phase,
      size: size,
      cluster: tpl.cluster,
      source: tpl.source || 'bureau',
      decay: !!tpl.decay,
      /* 属性标签三件套（用户 2026-11-11）：视图徽章与搁置/办理机制都从实例读。
       * decay 布尔字段保留兼容（= decayLvl≥1），数值档在 decayLvl。 */
      decayLvl: (typeof tpl.decay === 'number') ? tpl.decay : (tpl.decay ? 1 : 0),
      urgency: (typeof tpl.urgency === 'number') ? tpl.urgency : 0,
      priority: (typeof tpl.priority === 'number') ? tpl.priority : 0,
      key: !!tpl.key,
      flags: tpl.flags || {},
      /* bandFix 先于 render：收敛的是**模板文本**里写死的层级词（模板作者按
       * 县/市级视角写「省里」），槽位值是按玩家层级现算的（如 juris=本级辖区），
       * 不得再被盲替换改写——否则省级玩家 {juris}=省里 会被错改成「中央」
       * （用户 2026-11-14：人在县委办，事件却写「要来镇里看」的同源问题）。 */
      title: renderText(vv ? vv.title : tpl.title),
      body: renderText(vv ? vv.body : tpl.body),
      tags: [tpl.cluster],
      values: vals,
      opts: rawOpts
    };
    inst.bodyFull = inst.title + '｜' + inst.body;
    return inst;
  };

  /* ---- 只填槽、不渲染文本：补池算指纹用（性能）----
   * 与 build 同一 rng 流（'fill:'+uid）、同一 fillSlot 序列，
   * 故返回的 vals 与 build 里 inst.values 完全一致——指纹不能有任何歧义。 */
  I.slotVals = function (tpl, s, uid) {
    tpl = I.effectiveTpl(tpl, s);
    var rng = ST.svc.rng.at(s.seed, 'fill:' + uid);
    var vv = I.variantOf(tpl, s);
    var size = (vv && typeof vv.size === 'number') ? vv.size : (tpl.size || 1.0);
    var slots = vv ? vv.slots : (tpl.slots || {});
    var vals = {}, k;
    for (k in slots) if (Object.prototype.hasOwnProperty.call(slots, k)) {
      var meta = slots[k] || {};
      if (meta.kind === 'word' && !meta.cluster && !(meta.words && meta.words.length)) meta = { kind: 'word', cluster: tpl.cluster };
      vals[k] = I.fillSlot(s, rng, meta.kind, meta, size, tpl.cluster, I.affairOf(tpl, vv));
    }
    if (tpl.factFill) vals.caseFacts = ST.content.scenarioFill.select(tpl,s,uid);
    return vals;
  };

  /* ---- 批量：给一批模板分配 uid 并实例化 ---- */
  I.buildMany = function (tpls, s, uidPrefix) {
    return tpls.map(function (t, i) {
      return I.build(t, s, (uidPrefix || 'i') + i);
    });
  };

  ST.svc = ST.svc || {};
  ST.svc.inst = I;

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
