/* ============================================================================
 * L2-services / leader.js —— 领导端完整玩法：识人档案 + 政治资源（威望）+ 派/签
 * ----------------------------------------------------------------------------
 * 设计稿《事务系统重构设计稿》第四节：
 *   · 识人档案：对下属靠谱度的了解，靠共事校准，看走眼=用人失察；
 *   · 政治资源：威望人情，花在「推」上，慢慢攒；
 *   · 压的传导链已在第四波落地（project.press / decision.press）。
 *
 * 三条线怎么接：
 *   派（交办）—— instantiate 在卡面末尾为每位僚属追加一个交办选项；僚属按
 *     真实靠谱度自己挑动作（可靠→按程序办、平平→赶进度、不靠谱→抢推甚至
 *     瞒报），实情按 (靠谱度−0.5)×SHIFT_FULL 修正——靠谱的人办得细。
 *   签（签进结算）—— 交办事项以玩家名义办结：政绩归玩家（×DELEGATE_POL，
 *     交办折算），办砸记领导责任（审查风险 +2）并判用人失察。
 *   识人档案（s.reports）—— 每次交办产生一次观测（结果档+噪声），印象按
 *     移动平均校准；档案只写印象不写真值，玩家照档案用人，看走眼算失察。
 *   政治资源（s.prestige，0..CAP）—— 每月在任领导按决策范围档积累（主官
 *     0.4、班子 0.3、部门 0.2、内设 0.1），要事/项目链办出良好以上 +1、
 *     交办办成按档加成；项目链抢推可「动用威望」：花 1 点，
 *     暴露减半、不触发冒进改道（project.makeInstance / settle 接线）。
 *
 * 真实靠谱度由 (seed, 档案键) 确定性派生，同局可复现、读档不重掷；
 * 档案键 = 姓名|职务串（僚属派生式，同岗位稳定、换岗自动换血）。
 * 红线：本文件不出现运行时禁词表中的任何词。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var LD = ST.svc.leader = {};

  /* ---- 参数（集中放头部，调参不改逻辑） ---- */
  LD.CAP = 10;              /* 威望上限：攒着不用也就十件人情的分量 */
  /* 决策范围四档（2026-12 用户口径：领导不按职级数字一刀切，按决策身份分档）：
   * 主官（书记/政府正职）→ 班子（入常副职/政府副职/法检正职/秘书长）→
   * 部门正副职 → 内设（科室负责人）。月积累与交办加成同档差。 */
  LD.TICKS = [0.1, 0.2, 0.3, 0.4];           /* 内设、部门、班子、主官的月积累 */
  LD.DELEGATE_GRANT = [0.15, 0.3, 0.4, 0.5]; /* 交办办成的威望加成，随档走 */
  LD.DELEGATE_POL = 0.8;    /* 交办政绩折算：签的是你的字，功是你的，但打折 */
  LD.SHIFT_FULL = 0.16;     /* 靠谱度对实情的修正幅度：(r−0.5)×SHIFT_FULL */
  LD.TRUST_AT = 0.6;        /* 档案印象达到此档以上仍办砸 → 用人失察 */
  LD.MAX_CANDIDATES = 3;    /* 卡面最多挂三个交办选项，僚属多时不撑爆卡面 */

  /* ---------------- 威望（政治资源） ---------------- */
  LD.prestige = function (s) {
    return Math.max(0, Math.min(LD.CAP, Math.round((s.prestige || 0) * 100) / 100));
  };
  LD.grant = function (s, n) {
    if (typeof n !== 'number' || !n) return LD.prestige(s);
    s.prestige = Math.max(0, Math.min(LD.CAP, (s.prestige || 0) + n));
    return LD.prestige(s);
  };
  /* 花威望：不够花返回 false（调用方按普通推处理，不炸） */
  LD.spend = function (s, n) {
    if (LD.prestige(s) < n) return false;
    s.prestige = Math.round(((s.prestige || 0) - n) * 100) / 100;
    return true;
  };

  /* 决策范围档：0 内设、1 部门、2 班子、3 主官；非领导返回 -1。
   * 口径复用 postpath.circleOf（决策身份单一真源），不按职级数字切——
   * 同为正科，镇长是主官档、部委科长是内设档，攒威望的速度天然不同。 */
  LD.scopeTier = function (s) {
    var O = ST.svc.office, PP = ST.svc.postpath;
    var id = O && O.describe ? O.describe(s) : null;
    if (!id || !id.leader) return -1;
    var c = PP && PP.circleOf ? PP.circleOf(s.post || {}) : 0;
    return c >= 0.95 ? 3 : c >= 0.65 ? 2 : c >= 0.45 ? 1 : 0;
  };

  /* 每月自然积累（engine.nextMonth 调用）：在任领导才有威望这回事，
   * 攒多攒快看决策范围档——主官的一个人情顶内设科长的四倍。 */
  LD.tick = function (s) {
    if (!s || s.over) return;
    var tier = LD.scopeTier(s);
    if (tier < 0) return;
    LD.grant(s, LD.TICKS[tier]);
  };

  /* ---------------- 僚属与识人档案 ---------------- */
  /* 档案键：姓名|职务串。僚属名单是派生式（people.peers），同岗位稳定，
   * 换岗自动换血——档案随名单自然失效，不另做清理。 */
  LD.keyOf = function (peer) { return peer.name + '|' + peer.post; };

  /* 真实靠谱度（隐藏值）：由 (seed, 档案键) 确定性派生，玩家永远看不到 */
  LD.trueRel = function (s, key) {
    return ST.svc.rng.at(s.seed || 1, 'rel|' + key).next();
  };

  /* 档案：n=共事次数，est=印象靠谱度（观测均值），blown=看走眼次数 */
  LD.file = function (s, key) {
    s.reports = s.reports || {};
    if (!s.reports[key]) s.reports[key] = { n: 0, est: 0.5, blown: 0 };
    return s.reports[key];
  };

  /* 档案印象的玩家口径：只说印象，不给数值精度——识人本来就不是读数 */
  LD.estLabel = function (file) {
    if (!file.n) return '还没共过事，没底';
    if (file.blown >= 2) return '看走过眼' + file.blown + '回，得留个心眼';
    if (file.est >= 0.78) return '共事' + file.n + '次，办事扎实';
    if (file.est >= 0.6) return '共事' + file.n + '次，印象靠谱';
    if (file.est >= 0.42) return '共事' + file.n + '次，平平常常';
    return '共事' + file.n + '次，办事不牢';
  };

  /* 交办候选：僚属名单（同僚+直管），带档案印象。供 instantiate 挂选项。 */
  LD.candidates = function (s) {
    var PE = ST.svc.people;
    if (!PE || !PE.peers) return [];
    return PE.peers(s).filter(function (p) { return p && p.alive !== false; })
      .slice(0, LD.MAX_CANDIDATES)
      .map(function (p) {
        var key = LD.keyOf(p);
        return { key: key, name: p.name, post: p.post, file: LD.file(s, key) };
      });
  };

  /* ---------------- 派：僚属怎么办这件事 ----------------
   * 动作由僚属自己挑，玩家管不着——这正是识人的意义：
   *   靠谱（r≥0.72）：按程序办，实情差会先核（排雷），不瞒不抢；
   *   平平（0.42≤r<0.72）：实情好按程序办，成色平平就赶进度硬推；
   *   不靠谱（r<0.42）：一律抢推，实情差还瞒报（重考卡口径的侥幸推进）。
   * 瞒报只对会瞒的卡开放（与玩家动作集同口径：conceal 仅重考卡可出）。 */
  LD.subAct = function (r, band, concealable) {
    if (r >= 0.72) return band === 'bad' ? 'verify' : 'condition';
    if (r >= 0.42) return band === 'good' ? 'condition' : 'push';
    return concealable && band === 'bad' ? 'conceal' : 'push';
  };

  /* 交办预案：算清这位僚属办这件事的动作、实情修正与结算档。
   * 真值掷点与 oneOffOf 同源同种子（typeKey×uid），卡面预演与结算一致。 */
  LD.plan = function (s, tpl, uid, size, cand) {
    var MT = ST.svc.mattertype;
    var typeKey = (ST.content.eventTypeOf && ST.content.eventTypeOf(tpl.id)) || '';
    var def = MT.get(typeKey);
    var truth = MT.rollTruth(typeKey, uid, { band: ST.svc.inst.bandOf(s), size: size });
    var band = MT.truthBandAt(def, 'handle', truth);
    var r = LD.trueRel(s, cand.key);
    /* 瞒报口径与玩家一致：仅重考卡（blocked）可出；一次性事件不给 */
    var act = LD.subAct(r, band, false);
    var shift = Math.round((r - 0.5) * LD.SHIFT_FULL * 100) / 100;
    var oo = MT.oneOffOf(typeKey, uid, act, { band: ST.svc.inst.bandOf(s), size: size, shift: shift });
    return { key: cand.key, name: cand.name, post: cand.post,
      act: act, shift: shift, band: band, tier: oo.tier, oneOff: oo,
      concealable: false, rel: r };
  };

  /* ---------------- 交办选项（instantiate 调用） ----------------
   * 追加在卡面选项末尾，每位候选一个；选项自带结算 Δ（卡面即结算投影）。
   * 不可交办返回空数组：非领导、审议类（走会议）、围猎与突发、链上节点。 */
  LD.delegateOpts = function (s, tpl, uid, size) {
    var O = ST.svc.office, I = ST.svc.inst;
    if (!O || !I || !O.describe(s).leader) return [];
    if (!tpl || tpl.chainDelta) return [];
    var line = tpl.line || '';
    if (line === 'trap' || line === 'incident') return [];
    /* 审议类事务进会议程序，交办绕不开集体议事——不给选项 */
    var routes = (ST.cfg.meetings && ST.cfg.meetings.routes) || {};
    if (routes[tpl.id]) return [];
    var cands = LD.candidates(s);
    if (!cands.length) return [];
    var out = [];
    cands.forEach(function (cand) {
      var plan = LD.plan(s, tpl, uid, size, cand);
      var d = I.optDelta(s, plan.tier, size, {}, tpl, null,
        { act: plan.act, shift: plan.shift, uid: uid,
          decide: plan.oneOff.collapse ? 'improper' : 'procedural' });
      /* 签进结算：政绩归玩家但交办折算；交办本身让下属有获得感（僚属 +） */
      if (d.pol) d.pol = Math.round(d.pol * LD.DELEGATE_POL * 100) / 100;
      d.sub = Math.round(((d.sub || 0) + 0.8 * size) * 100) / 100;
      d.delegate = { key: plan.key, name: plan.name, post: plan.post,
        act: plan.act, shift: plan.shift };
      out.push({
        tier: plan.tier,
        text: '交办：交给' + plan.name + '（' + plan.post + '）办理 · ' + LD.estLabel(cand.file),
        act: 'delegate',
        decide: plan.oneOff.collapse ? 'improper' : 'procedural',
        advance: plan.oneOff.advance === true,
        startProject: null, mods: {}, attr: null, factResult: null, policy: null,
        d: d
      });
    });
    return out;
  };

  /* ---------------- 签进结算 + 识人校准（generate.resolve 调用） ----------------
   * 在 apply.delta 之前改 rec.d（失察的口碑与审查责任一并入账），
   * 在 cvLog 落账之前改 rec.outcome（回执写明是谁办的）。
   * 顺带记威望：要事/项目链办出良好以上 +1，交办办成按决策范围档加成。 */
  LD.beforeApply = function (s, item, ins, rec) {
    var d = rec.d || {};
    /* 要事（priority≥2）与项目链阶段办出良好以上：威望 +1 */
    if ((rec.tier === 'good' || rec.tier === 'great') &&
        (item.chain || (ins && ins.priority >= 2))) LD.grant(s, 1);
    if (!d.delegate) return;
    var info = d.delegate, file = LD.file(s, info.key);
    var estBefore = file.est;
    /* 观测：结果档换观测值，加 ±0.15 噪声（识人不是读表，一次看不准） */
    var obs = { great: 0.9, good: 0.9, pass: 0.55, poor: 0.15 }[rec.tier] || 0.55;
    var noise = (ST.svc.rng.at(s.seed || 1, 'report|' + rec.uid).next() - 0.5) * 0.3;
    obs = Math.max(0, Math.min(1, obs + noise));
    file.est = Math.round(((file.est * file.n + obs) / (file.n + 1)) * 100) / 100;
    file.n += 1;
    /* 用人失察：档案里觉得靠谱（est≥TRUST_AT）却办砸（poor 或烂尾） */
    var blew = rec.tier === 'poor' || (d.oneOff && d.oneOff.collapse);
    if (blew && estBefore >= LD.TRUST_AT) {
      file.blown = (file.blown || 0) + 1;
      d.rep = Math.round(((d.rep || 0) - 1.5) * 100) / 100;
      d.review = Math.round(((d.review || 0) + 2) * 100) / 100;
      d.misjudge = true;
    }
    /* 交办办成一件，威望按决策范围档加成：县长交办全县要事和科长交办
     * 科内杂事，攒下的人情分量不该一样。 */
    if (rec.tier === 'good' || rec.tier === 'great') {
      var dTier = LD.scopeTier(s);
      LD.grant(s, LD.DELEGATE_GRANT[Math.max(0, dTier)]);
    }
    rec.outcome = '已交办' + info.name + '（' + info.post + '）办理：' + (rec.outcome || '');
  };

})(typeof window !== 'undefined' ? window.ST : global.ST);
