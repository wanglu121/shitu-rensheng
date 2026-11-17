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
      return (['gov', 'party', 'npc', 'legal'].indexOf(c) >= 0) ? c : 'gov';
    } catch (e) { return 'gov'; }
  };

  /* ---- 座位（第三维）：本级主官 vs 部门主官 ----
   * 用户点名「政府主官 / 部门主官」不能同卡：县长与县教育局长都是 M@gov，
   * 但卖地这件事上，县长是拍板总责、局长是提出用地需求的部门口径。
   * 单一真源 = L0-config/posts.js 的 GOV_CHIEF / GOV_DEPUTY（任命体系同一套）。 */
  I.seatOf = function (s) {
    var P = ST.cfg && ST.cfg.posts, post = (s && s.post) || {};
    var t = String(post.title || ''), d = String(post.deptName || '');
    var kind = String(post.kind || '');
    /* ① 经办层：科员／主任科员 → staff；科长等内设负责人 → inner */
    if (kind === 'staff' || /^(?:科员|办事员|主任科员)$/.test(t)) return 'staff';
    var INNER_TITLE = /(?:科长|处长|股长|所长|队长|主任科员|警长)$/;
    if (kind === 'inner' || kind === 'clerk' || INNER_TITLE.test(t)) return 'inner';
    /* ② 本级主官／副职：一级政府、委员会、民大、法检监 */
    if (P && (P.GOV_CHIEF.test(t) || P.GOV_DEPUTY.test(t))) return 'head';
    if (/(?:人民政府|政务院)$/.test(d)) return 'head';
    if (/^(?:主席|书记|主任|院长|检察长|监察长|副主席|副书记|副主任|副院长|副检察长|副监察长|常委|常务委员会委员)$/.test(t)) return 'head';
    /* ③ 其余（局长／副局长等）＝部门本级 */
    return 'dept';
  };

  /* ---- 变体解析：等级 × 系统口 × 座位，精确键优先、逐级退回 ---- */
  I.variantOf = function (tpl, s) {
    if (!tpl || !tpl.variants) return null;
    var role = I.roleOf(s), sysCls = I.sysClsOf(s), seat = I.seatOf(s);
    var T = ST.svc && ST.svc.template;
    if (T && typeof T.variantFor === 'function') return T.variantFor(tpl, role, sysCls, seat);
    return tpl.variants[role + '@' + sysCls + '.' + seat] ||
           tpl.variants[role + '@' + sysCls] || tpl.variants[role] || null;
  };

  /* ---- 职级处置姿态（升官差异机制层保底，2026-11-16；四档改造 2026-11-17）----
   * 同一件事务，各职级在上/良/中/差四档上看到的处置句都不同——角色判断
   * **内化在动作里**（「你签批纪要」「你把口子把住」「你分派科室」），
   * 不再外贴【中层】【主官】标签（用户 2026-11-17：判断外化不能接受）。
   *
   * 硬性约束：
   *   ① 姿态句是自足完整句 + 「——」承接模板原文；原文一个字不动，
   *      原文退为「具体抓手」，不再与姿态句并列成两句。
   *   ② 四档全覆盖（great/good/pass/poor）——此前只改 great 一档，
   *      其余三档仍是科员口吻（用户：改造不彻底）。
   *   ③ 短语全部取自 ST.cfg.fitness.leadership[role]（与准入/任命同一真源），
   *      用 {词} 标记在选句时映射回真源；四档都 retain 真源词，
   *      档位差异靠态度词（担责/照章/走过场/甩手）。
   *   ④ 每档 3 条语义同档、措辞不同的句式，由独立子流 'stance:'+uid+':'+tier
   *      选一条——防套话；不落盘、不碰 s.rng、与 fill:/optorder: 互不相同。 */
  var st = function (text) {
    return function (p) {
      return text.replace(/\{([^}]+)\}/g, function (m, w) { return p(w); });
    };
  };
  var STANCE_SETS = {
    C: {
      great: [
        st('你亲手把{拟办与核查}做扎实，{报材料}如实报，{台账与回写}一项不落——'),
        st('你把{拟办与核查}逐件办到位，{台账与回写}当场记，{报材料}按时交——'),
        st('你照实做{拟办与核查}，{报材料}不添油加醋，{台账与回写}留痕备查——')
      ],
      good: [
        st('你按章把{拟办与核查}办了，{报材料}按时送——'),
        st('你照着流程做{拟办与核查}，{台账与回写}记清楚——'),
        st('你把手里这件{拟办与核查}做完，{报材料}照实上报——')
      ],
      pass: [
        st('{拟办与核查}你照旧样子填了，{报材料}按时送了事——'),
        st('你按老套路做{拟办与核查}，{台账与回写}补一笔就算——'),
        st('{拟办与核查}你走个过场，{报材料}照转不误——')
      ],
      poor: [
        st('{拟办与核查}你敷衍过去，{台账与回写}干脆没记——'),
        st('你把{拟办与核查}撂一边，{报材料}拖到催——'),
        st('{拟办与核查}你胡乱填了，{报材料}错漏也不管——')
      ]
    },
    /* C 档按座位细分：staff＝科员亲手经办；inner＝科长/处处分派复核。 */
    'C.inner': {
      great: [
        st('你把{拟办与核查}分派到科室、逐项复核，{报材料}由你汇总把关——'),
        st('你排好{拟办与核查}的分工、盯住节点，{台账与回写}你过目后{报材料}——'),
        st('你让科室先做{拟办与核查}，自己把第一道关，{报材料}你来定稿——')
      ],
      good: [
        st('你让科室做{拟办与核查}，自己核一遍，{报材料}按时报——'),
        st('你把{拟办与核查}分下去、抽查几件，{台账与回写}月底对账——'),
        st('你安排人办{拟办与核查}，{报材料}你签字上报——')
      ],
      pass: [
        st('{拟办与核查}你交给科室就没再问，{报材料}照转——'),
        st('你把{拟办与核查}一分了之，{台账与回写}让下面自己记——'),
        st('{拟办与核查}你只布置没盯，{报材料}到点才催——')
      ],
      poor: [
        st('{拟办与核查}你压根没排，{台账与回写}也空着，{报材料}拖过期——'),
        st('你把{拟办与核查}全推给科室、自己不过问，{报材料}错漏照报——'),
        st('{拟办与核查}你随手一分就不管，{报材料}拖到上面来问——')
      ]
    },
    D: {
      great: [
        st('你把{分管口子准入与配套}这一关把住，该{附条件通过或退回}的当场定，越权的报上去——'),
        st('你按{分管口子准入与配套}逐项审，{附条件通过或退回}有依据，拿不准的上报——'),
        st('你把{分管口子准入与配套}守牢，{附条件通过或退回}不徇情，边界外的一律上呈——')
      ],
      good: [
        st('你按{分管口子准入与配套}审了一遍，{附条件通过或退回}按规矩办——'),
        st('你把{分管口子准入与配套}把住，{附条件通过或退回}照章来，没出差错——'),
        st('你过了一遍{分管口子准入与配套}，{附条件通过或退回}按惯例定——')
      ],
      pass: [
        st('{分管口子准入与配套}你没细看，{附条件通过或退回}照旧例画圈——'),
        st('你把{分管口子准入与配套}走个形式，{附条件通过或退回}别人报什么你签什么——'),
        st('{分管口子准入与配套}你只听汇报不核材料，{附条件通过或退回}随大流——')
      ],
      poor: [
        st('{分管口子准入与配套}你根本没把，{附条件通过或退回}全推给下面——'),
        st('你把{分管口子准入与配套}当儿戏，{附条件通过或退回}看着办，出了岔子才过问——'),
        st('{分管口子准入与配套}你睁一只眼闭一只眼，{附条件通过或退回}全凭下面报——')
      ]
    },
    E: {
      great: [
        st('你做{跨口子调度}、把{要素资金配置}排齐，{进度督办}抓到底——'),
        st('你跨口子把各方拢起来，{要素资金配置}一步到位，{进度督办}盯住节点——'),
        st('你牵头{跨口子调度}，{要素资金配置}该给的给，{进度督办}周周过——')
      ],
      good: [
        st('你按{跨口子调度}协调了一圈，{要素资金配置}照计划给，{进度督办}按周看——'),
        st('你把{跨口子调度}理顺，{要素资金配置}排齐，{进度督办}按期汇总——'),
        st('你出面协调各方，{要素资金配置}跟上，{进度督办}月月盯——')
      ],
      pass: [
        st('{跨口子调度}你只在会上说了一句，{要素资金配置}让下面自己对，{进度督办}没跟——'),
        st('你把{跨口子调度}批给办公室，{要素资金配置}照旧例，{进度督办}等汇报——'),
        st('{跨口子调度}你协调了一半，{要素资金配置}卡着没动，{进度督办}放一边——')
      ],
      poor: [
        st('{跨口子调度}你没张罗，{要素资金配置}卡着，{进度督办}也没人管——'),
        st('你把{跨口子调度}推给分管，{要素资金配置}各顾各，{进度督办}成了空话——'),
        st('{跨口子调度}你嫌麻烦没牵头，{要素资金配置}拖着，{进度督办}没人问——')
      ]
    },
    M: {
      great: [
        st('你把方案带上{政府常务会／组委会}定盘子、{签批纪要}，本级按{总责与问责}担起来——'),
        st('你主持{出方案上会}，{签批纪要}后亲自督办，{总责与问责}由本级扛——'),
        st('你把{出方案上会}定了调，{签批纪要}当场签，{总责与问责}不往下推——')
      ],
      good: [
        st('你让分管先{出方案上会}过一遍，自己{签批纪要}把关——'),
        st('你把方案定了、{签批纪要}，{总责与问责}本级担着，细节让下面落实——'),
        st('你听汇报后定了调，{签批纪要}按程序走，{总责与问责}你兜底——')
      ],
      pass: [
        st('{签批纪要}你照例签了，{出方案上会}交给分管，{总责与问责}没往自己身上揽——'),
        st('你按老办法批转下去，{签批纪要}签个字就算，{总责与问责}没提——'),
        st('{出方案上会}你让办公室张罗，{签批纪要}照签，{总责与问责}一句没说——')
      ],
      poor: [
        st('{出方案上会}你没组织，{签批纪要}也省了，{总责与问责}更没人提——'),
        st('你甩手让下面自己定，{签批纪要}随手一签，{总责与问责}出了事才问——'),
        st('{总责与问责}你根本不认，{出方案上会}推给别人，{签批纪要}胡乱批——')
      ]
    },
    P: {
      great: [
        st('你把{议方向}和{前置把关}抓在前头，{常委会／全会议题}按程序上，{监督落实}不插手个案——'),
        st('你先{前置把关}再{议方向}，{协调各方}按分工走，{监督落实}跟到底——'),
        st('你把{议方向}定了调，{前置把关}没松手，{监督落实}不替部门办案子——')
      ],
      good: [
        st('你在会上{议方向}定了调，{协调各方}按分工走，{监督落实}听汇报——'),
        st('你按程序把{常委会／全会议题}议了，{前置把关}做了，{监督落实}交纪检跟——'),
        st('你{议方向}、{协调各方}，{监督落实}按季度听汇报——')
      ],
      pass: [
        st('{议方向}你泛泛说了几句，{前置把关}走了形式，{监督落实}没再问——'),
        st('你列席听了个汇报，{常委会／全会议题}没上，{监督落实}交给部门自己——'),
        st('{议方向}你随大流表了个态，{前置把关}没细看，{监督落实}放一边——')
      ],
      poor: [
        st('{议方向}你根本没议，{前置把关}也省了，{监督落实}全交给下面——'),
        st('你把{常委会／全会议题}当形式，{协调各方}没张罗，{监督落实}成了空话——'),
        st('{前置把关}你撒手不管，{议方向}没影，{监督落实}谁爱管谁管——')
      ]
    }
  };
  /* 科员座位（staff）与 C 基档同句库：科员＝亲手经办。 */
  STANCE_SETS['C.staff'] = STANCE_SETS.C;
  var TIERS = ['great', 'good', 'pass', 'poor'];
  /* 该 key 该档的全部候选姿态句（纯函数，供红线自检与测试用）。
   * 短语只从 leadership 真源取；回退值仍取自候选参数（同一份真源短语表），不造词。
   * 键支持座位细分：'C.staff' / 'C.inner'，真源一律取 leadership.C。 */
  I.stanceSetForKey = function (key, tier) {
    var baseRole = String(key || 'C').charAt(0);
    var set = STANCE_SETS[key] || STANCE_SETS[baseRole];
    if (!set) return [];
    var lines = set[tier || 'great'] || set.great || [];
    var F = ST.cfg && ST.cfg.fitness;
    var L = (F && F.leadership && F.leadership[baseRole]) || [];
    var p = function () {
      var cands = Array.prototype.slice.call(arguments);
      for (var i = 0; i < cands.length; i++) if (L.indexOf(cands[i]) >= 0) return cands[i];
      return cands[cands.length - 1];
    };
    return lines.map(function (f) { return f(p); });
  };
  I.roleStanceSet = function (role, tier) {
    return I.stanceSetForKey(role, tier);
  };
  /* 选一句：无 uid 时返回首条（兼容旧调用）；有 uid 时用独立子流
   * 'stance:'+uid+':'+tier 选，不同档位各掷各的（同档同 uid 稳定、跨档不同句）。
   * 不落盘、不碰 s.rng、不扰动 fill:/optorder: 主随机流。
   * C 档按座位细分：科员（staff）与科长/处长（inner）姿态不同。 */
  I.roleStance = function (s, uid, tier) {
    var role = I.roleOf(s);
    var key = role;
    if (role === 'C') key = 'C.' + (I.seatOf(s) === 'staff' ? 'staff' : 'inner');
    var lines = I.stanceSetForKey(key, tier);
    if (!lines.length) return '';
    if (uid == null) return lines[0];
    var t = tier || 'great';
    var r = ST.svc.rng.at(s.seed, 'stance:' + uid + ':' + t);
    return lines[r.int(lines.length)] || lines[0];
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

  I.fitGate = function (tpl, vv, s) {
    var F = ST.cfg && ST.cfg.fitness;
    if (!F) return true;
    var role = I.roleOf(s);
    var af = I.affairOf(tpl, vv);
    var tier = (F.matrix[role] || {})[af];
    var sz = (vv && typeof vv.size === 'number') ? vv.size : (tpl.size || 1);
    if (tier === 'no') return false;
    var hint = F.sizeHint[role] || { min: 0.5, max: 2 };
    /* 小而琐：S<=0.5 的经办/民生琐事不投给 M/P（议事类 S0.5 合法，见矩阵） */
    if (sz <= 0.5 && (af === 'clerical' || af === 'service') && (role === 'M' || role === 'P')) return false;
    if (!I.meetingFits(tpl, vv, s)) return false;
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
    if (!tpl || tpl.variants) return 'native';   /* 变体族天然全格位供池 */
    var role = I.roleOf(s);
    if ((tpl.roles || []).indexOf(role) >= 0) return 'native';
    var F = ST.cfg && ST.cfg.fitness;
    var m = F && F.matrix && F.matrix[role];
    var af = I.affairOf(tpl, null);
    return (m && m[af] && m[af] !== 'no') ? 'derived' : null;
  };

  I.pickable = function (s, list) {
    var role = I.roleOf(s), gate = I.gateOf(s.lv || 0);
    var pool = list || (ST.content && ST.content.templates) || [];
    var line = I.lineOf(s);
    var band = I.bandOf(s);
    /* 基层视角词：bandFix 只收敛机关层级词（省里/市里/县里），收敛不了辖区词——
     * 含这些词的模板视角钉死在乡镇层，硬投给中央玩家会出现
     * 「乡级排查变省级排查」的放大语感（用户 2026-11-10：越级观感）。 */
    var GRASS = /乡镇|各乡|各村|村里|村委会|村医|村口|田埂|乡里|村干部|驻村干部|乡镇政府|镇里/;
    var base = pool.filter(function (t) {
      /* variants 主题族（用户 2026-11-10 纵横交叉）：按「等级 × 系统口」解析，
       * 闸门用变体自己的 phase——一个主题天然给全格位供池。 */
      if (t.variants) {
        var vr = I.variantOf(t, s);
        if (!vr) return false;
        if (gate.indexOf((typeof vr.phase === 'number') ? vr.phase : t.phase) < 0) return false;
        if (band === 'national' &&
            GRASS.test(String(vr.title || '') + String(vr.body || ''))) return false;
        return I.fitGate(t, vr, s);
      }
      /* 角色开放（2026-11-16）：native 直通；derived（matrix!=no）也入池，
       * 由 pool.draw 的 DERIVED_W 降权控制构成；matrix=no 在 fitGate 再拦一道。 */
      if (!I.roleAllows(s, t)) return false;
      if (gate.indexOf(t.phase) < 0) return false;
      if (band === 'national' &&
          GRASS.test(String(t.title || '') + String(t.body || ''))) return false;
      return I.fitGate(t, null, s);
    });
    /* 联动链专属卡（link 线）永不进日常池：只由 L2-services/linkage.js
     * 按链投放（3.5.16）。G.instances 按 tplId 直建，不走这里。
     * 衍生后果（derive）与选择驱动后续（follow）同理：只由 generate.js 的
     * 派生/后续通道投放，日常池/突发池一律抽不到。 */
    pool = pool.filter(function (t) {
      var ln = t.line || '';
      return ln !== 'link' && ln !== 'derive' && ln !== 'follow';
    });
    var mine = base.filter(function (t) { return (t.line || 'gov') === line; });
    /* 用户 2026-11-10：**取消冷门条线退通用模板的降级逻辑**——
     * 各部门的事件均由自己条线的模板生成（本线薄就扩容内容，不靠借别线的
     * 「收文/会务」撑数）；本线为空就空，绝不再把 dept/gov 通用事务塞给
     * 专业部门。唯一例外是 xsys 跨系统线（白名单）：跨系统协作事件
     * （委员会↔政府、民大↔政府、民大↔法检监、政府↔法检监、委员会↔法检监）
     * 对所有条线玩家开放——这件事本来就跨系统，不算「穿错制服」。 */
    var xs = base.filter(function (t) { return (t.line || '') === 'xsys'; });
    if (xs.length) {
      var seenX = {};
      mine.forEach(function (t) { seenX[t.id] = 1; });
      /* 系统专属闸（用户 2026-11-13）：xsys 本意为「跨系统协作、对各条线开放」，
       * 但其中一部分其实是某系统口的内部业务（监委线索、法检量刑、政法协调、
       * 民大选举差票等）——玩家必须是该口 operative，而非任意部门。这类事件
       * 打 sysGate（允许的系统口数组），只有 sysClsOf 命中的玩家才投放，
       * 避免「文旅局财务科撞上纪检监察」这类职位-事件错配。无 sysGate 的
       * 仍按原意图对所有条线开放（玩家部门作为接收/协办方是常态）。 */
      var sysCls = I.sysClsOf(s);
      xs = xs.filter(function (t) {
        if (!t.sysGate) return true;
        return t.sysGate.indexOf(sysCls) >= 0;
      });
      mine = mine.concat(xs.filter(function (t) { return !seenX[t.id]; }));
    }
    return mine;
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
    return all.filter(function (t) {
      if (t.source !== 'incident') return false;
      var l = t.line || 'gov';
      if (l !== 'trap' && l !== 'crisis') return false;
      if (typeof t.lvMin === 'number' && lv < t.lvMin) return false;
      if (typeof t.lvMax === 'number' && lv > t.lvMax) return false;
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
    var bf = { town: 0.6, county: 1, city: 1.5, province: 2, national: 2.5 }[band] || 1;
    base = Math.max(2, Math.round(base * bf));
    return String(base);
  };

  /* ---- 工作日 ---- */
  I.days = function (s, rng, size) {
    var SC = ST.cfg.scale;
    var band = (s.post && s.post.band) || 'county';
    var r = (SC.levelBase.days || {})[band] || [5, 20];
    var v = Math.round(r[0] + rng.next() * (r[1] - r[0]));
    return Math.max(3, Math.round(v * Math.max(0.6, size)));
  };

  /* ---- 人名：关键人物优先，其次普通命名池 ---- */
  I.person = function (s, rng) {
    var ks = (s.people || []).filter(function (p) { return p && p.alive !== false; });
    if (ks.length && rng.chance(0.55)) return rng.pick(ks).name;
    return ST.content.personName(rng);
  };

  /* ---- 填一个槽位 ---- */
  I.fillSlot = function (s, rng, kind, meta, size, cluster) {
    var SL = ST.cfg.slot;
    switch (kind) {
      case 'word': {
        var cl = null, arr = SL.clusters || [];
        for (var i = 0; i < arr.length; i++) if (arr[i].key === (meta && meta.cluster)) cl = arr[i];
        if (!cl) cl = arr[Math.floor(rng.next() * arr.length)];
        /* 地方风味语料（用户 2026-11-10）：word 槽生成时结合地区风味取词——
         * flavorWords[flavor][cluster] 命中才启用（契合条线的事件天然说地方话），
         * 未命中走原簇词表。不新增条线、不改出池权重。 */
        var fw = (ST.content.flavorWords && s.worldAxis && s.worldAxis.flavor)
          ? ST.content.flavorWords[s.worldAxis.flavor] : null;
        var fwl = (fw && meta && meta.cluster) ? fw[meta.cluster] : null;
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
        var row = F.meetingBySys[sysc] || F.meetingBySys.gov;
        var mname = row[mtype] || row.standing;
        var bd = I.bandOf(s);
        var pp = s.post || {};
        var place = bd === 'national' ? '中央'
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
        if (bd === 'national') return '中央' + mname;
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
          : (pb2 === 'province' || pb2 === 'national') ? (p.prov || '岳湾省')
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
          : pbj === 'national' ? '部里'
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
        return I.days(s, rng, size) + '个工作日';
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
  I.optDelta = function (s, tier, size, mods, tpl, oattr) {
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
      if (mods && mods.corrupt && EFc && EFc.risk) dc.risk += EFc.risk.corruptHit;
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
      if (ST.svc.asset && ST.svc.asset.corruptWan) d.illegal = ST.svc.asset.corruptWan(s, size);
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
    /* 内务事件：不产生政绩，面板也只在 apply 里按 15% 计 */
    if (tpl && tpl.scope === 'internal') { d.pol = 0; d.internal = true; }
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
      national: [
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
  I.bandOf = function (s) { return (s && s.post && s.post.band) || 'county'; };

  /* ---- 生效模板：把当前格位变体的字段覆盖到顶层 ----
   * 主题族的同一件事在链条不同环节有不同来源、领域簇、属性档（用户 2026-11-10：
   * 「内部事务／上级下发／民生诉求／跨部门在不同职位上不是完全一样」）。
   * 结算（optDelta 的 srcAttr / priority / cluster）、槽位填充、指纹都必须读
   * 同一份生效模板，否则会出现「显示是民生诉求、结算按上级交办」的错位。 */
  I.effectiveTpl = function (tpl, s) {
    if (!tpl || !tpl.variants) return tpl;
    var vv = I.variantOf(tpl, s);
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
    var rng = ST.svc.rng.at(s.seed, 'fill:' + uid);
    var vv = I.variantOf(tpl, s);
    var size = (vv && typeof vv.size === 'number') ? vv.size : (tpl.size || 1.0);
    var slots = vv ? vv.slots : (tpl.slots || {});
    var vals = {}, k;
    var band = I.bandOf(s);

    for (k in slots) if (Object.prototype.hasOwnProperty.call(slots, k)) {
      var meta = slots[k] || {};
      if (meta.kind === 'word' && !meta.cluster) meta = { kind: 'word', cluster: tpl.cluster };
      vals[k] = I.fillSlot(s, rng, meta.kind, meta, size, tpl.cluster);
    }
    if (over) for (k in over) if (Object.prototype.hasOwnProperty.call(over, k)) vals[k] = over[k];

    /* ---- 职级处置姿态注入（升官差异保底；2026-11-17 四档全覆盖）----------
     * 同一件事务，各职级在上/良/中/差四档各看到一句本级处置姿态——角色
     * 判断内化在动作里，不外贴标签。姿态句用「——」承接原文，原文一字不动。
     * 只改显示文本：不动 tier/mods/d，不碰任何 rng 流（姿态只依赖 role+seat+tier，
     * 每档独立子流 'stance:'+uid+':'+tier）。
     * 跳过：有变体 / optBanned 命中（逐档判定）/ affair=clerical 且 role∈{M,P}
     *       / 特殊线 trap/crisis/derive/link/follow。 */
    var stances = {};
    if (!tpl.variants) {
      var F2 = ST.cfg && ST.cfg.fitness;
      var role2 = I.roleOf(s);
      var af2 = I.affairOf(tpl, null);
      var SKIP2 = { trap: 1, crisis: 1, derive: 1, link: 1, follow: 1 };
      if (!(af2 === 'clerical' && (role2 === 'M' || role2 === 'P')) && !SKIP2[tpl.line || '']) {
        var banned2 = F2 && F2.optBanned && F2.optBanned[role2];
        var srcOpts = ((vv && vv.opts) || tpl.opts || []);
        /* 逐档取姿态句 + 逐档红线自检：某档命中越权正则就只跳过该档，
         * 不再因 great 一档命中而整题不注入。 */
        TIERS.forEach(function (tier) {
          var s0 = I.roleStance(s, uid, tier);
          if (!s0) return;
          var o0 = srcOpts.filter(function (o) { return o.tier === tier; })[0];
          var text0 = o0 ? I.render(I.bandFix(o0.text, band), vals) : '';
          if (!banned2 || !banned2.test(s0 + text0)) stances[tier] = s0;
        });
      }
    }

    /* 选项先按模板原序实例化，再做确定性洗牌（见下）。
     * 四档各自前置本级姿态句；同档同 uid 稳定、跨档不同句。 */
    var rawOpts = ((vv && vv.opts) || tpl.opts || []).map(function (o) {
      var text = I.render(I.bandFix(o.text, band), vals);
      var stance = stances[o.tier];
      if (stance && text.indexOf(stance) !== 0) text = stance + text;
      return {
        tier: o.tier,
        text: text,
        mods: o.mods || {},
        attr: o.attr || null,
        d: I.optDelta(s, o.tier, size, o.mods, tpl, o.attr)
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
      line: tpl.line,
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
      title: I.render(I.bandFix(vv ? vv.title : tpl.title, band), vals),
      body: I.render(I.bandFix(vv ? vv.body : tpl.body, band), vals),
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
      if (meta.kind === 'word' && !meta.cluster) meta = { kind: 'word', cluster: tpl.cluster };
      vals[k] = I.fillSlot(s, rng, meta.kind, meta, size, tpl.cluster);
    }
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
