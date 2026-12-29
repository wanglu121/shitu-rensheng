/* ============================================================================
 * L2-services / family.js —— 3.1 家庭关系
 * ----------------------------------------------------------------------------
 * 规格原文（P0063）：
 *   「家庭关系：随机生成四位人物供选择，不同背景会对发展带来增益或减损；
 *     家庭不睦、离婚等会影响晋升考量。也须管好家人——家人受贿同样会增加
 *     自身风险，可能触发审查。」
 * 实现口径：
 *   · 开局生成 4 位可婚对象（背景不同 → 人脉/口碑/健康/风险 的增减不同）
 *   · 结不结、什么时候结，由玩家决定；24 岁起每两年给一次相亲机会
 *   · 婚后有「感情」值（0~100）：逐年自然漂移，事件选择可加减；
 *     感情 < 40 记「家庭不睦」→ 晋升概率打折；< 20 有离婚风险
 *   · 对象的人脉/口碑/健康婚后持续计入晋升考量（homeBonus/promoBonus）；
 *     孩子 3 个封顶（canChild）
 *   · 维护家庭关系每月只有一次（2026-11-16 用户定稿）：接触期散步/吃饭
 *     看电影/旅游三选一；婚后聚餐/花钱全家出去玩/冷淡全家三选一。
 *     不选的关系也会缓慢下降（yearEnd 漂移）。
 *   · 家人受贿：每年小概率触发，配偶风险档越高概率越大 → 审查风险上升
 * ========================================================================== */
(function (ST) {
  'use strict';

  var F = {};
  var RP = ST.content.report;

  /* 配偶背景：net 人脉加成 / rep 口碑加成 / risk 家人出事概率倍率 /
   * health 健康加成（2026-11-14 用户需求：对象的条件要进个人面板、影响晋升） */
  F.BACKGROUNDS = [
    { key: 'teacher', name: '中学教师', desc: '作息规律，顾家，社会关系干净。', net: +4, rep: +2, risk: 0.6, health: +3 },
    { key: 'doctor', name: '三甲医院医生', desc: '家里有个懂医的，长辈的事能照应。', net: +6, rep: +1, risk: 0.8, health: +5 },
    { key: 'civil', name: '同系统公务员', desc: '聊得来，门路也通，但两边都在体制内，风声传得快。', net: +9, rep: 0, risk: 1.3, health: +1 },
    { key: 'biz', name: '民营企业主', desc: '手面宽，人脉广，来往的人杂。', net: +12, rep: -1, risk: 2.0, health: -2 },
    { key: 'media', name: '媒体记者', desc: '笔杆子硬，关键时候能帮你说话，也可能写你。', net: +7, rep: +3, risk: 1.5, health: 0 },
    { key: 'army', name: '军人', desc: '聚少离多，但家风正、口碑好。', net: +3, rep: +4, risk: 0.5, health: +2 },
    { key: 'farmer', name: '老家务农', desc: '知根知底，日子过得实。', net: +1, rep: +3, risk: 0.4, health: +2 },
    { key: 'artist', name: '文艺工作者', desc: '性子自由，认识的人三教九流。', net: +5, rep: +1, risk: 1.1, health: -1 }
  ];
  F.TRAITS = [
    { key: 'gentle', name: '温和', loveDrift: +1, riskMul: 0.9 },
    { key: 'strong', name: '强势', loveDrift: -1, netBonus: +2, riskMul: 1.0 },
    { key: 'career', name: '事业型', loveDrift: -1, repBonus: +1, riskMul: 1.2, healthBonus: -1 },
    { key: 'homely', name: '顾家', loveDrift: +2, netBonus: -1, riskMul: 0.8, healthBonus: +2 }
  ];
  F.FAMILY_BG = [
    { key: 'plain', name: '普通人家' },
    { key: 'cadre', name: '干部子弟', net: +6, note: '岳家在市里有人' },
    { key: 'rich', name: '经商家庭', net: +4, risk: 1.2, note: '亲家做生意' },
    { key: 'rural', name: '农村家庭', rep: +2 }
  ];

  /* ---------------- 接触期与婚后日常（m08530⑪ / 2026-11-16 重构） ----------------
   * 原来「见面即结婚」，跳过了处对象这一段。改成三段：
   *   ① 相亲 → 选定一位进入「接触期」，此时只是认识，没成家；
   *   ② 接触期里一个月挑一件：散步 / 吃饭看电影 / 旅游，把好感处上来；
   *      好感 ≥ 60 且处满 3 个月，才能去登记（F.canMarry）；
   *      处满 24 个月还没结果，这桩事就淡了（F.yearEnd 里判）。
   *   ③ 婚后感情同样要经营：家庭聚餐 / 花钱全家出去玩 / 冷淡全家（负向）。
   * 2026-11-16 用户定稿：维护家庭关系一个月只能选一次——不是每样各一次；
   * 「走动亲属」整套删除（不是新增一个月度走动）。什么都不做，感情也会
   * 缓慢下降（F.yearEnd 漂移）。 */
  F.COURT = { marryLove: 60, minMonths: 3, giveUpMonths: 24, start: 26 };
  /* 维护选项（2026-11-16 用户定稿：每月一次三选一，具体选项由设计定）：
   * 接触期=便宜处感情；婚后=花钱经营家；「冷淡」是唯一的负向兜底。
   * key 参与 rng 流（'famact:'+key），定稿后勿再改 key。 */
  F.ACTS = [
    { key: 'walk', name: '一起散步谈心', cost: 0, love: [3, 6],
      desc: '不花钱。晚饭后沿河堤走一圈，话不用多，人在一起就行。' },
    { key: 'date', name: '吃饭看电影', cost: 800, love: [6, 10],
      desc: '一顿不赶时间的饭，一场两个人都喜欢的电影。' },
    { key: 'trip', name: '短途旅游', cost: 3000, love: [10, 15],
      desc: '凑个周末去邻市，看山看水，也看清彼此。' }
  ];
  F.HOME = [
    { key: 'feast', name: '家庭聚餐', cost: 1000, love: [4, 8],
      desc: '不铺张，一桌热菜，老人孩子都在，比什么都强。' },
    { key: 'outing', name: '全家出去玩一趟', cost: 5000, love: [9, 14],
      desc: '公园、湖边或者邻市，孩子能记一年的那种。' },
    { key: 'cold', name: '冷淡全家', cost: 0, love: [-6, -3],
      desc: '谁也不理谁，家像旅馆——感情实实在在往下掉。' }
  ];

  function rng(s, stream) { return ST.svc.rng.stream(s, stream || 'family'); }

  /* 家业付款与面板总现金同口径（干净+非法所得可支用，动黑钱进
   * 未申报池）；此前只认 s.money，面板有钱家庭维护却判手头不够。
   * 流水与累计支出在此一并记，家业面板能对上账。 */
  function haveCash(s) {
    return ST.svc.asset && ST.svc.asset.totalCash
      ? ST.svc.asset.totalCash(s) : Math.max(0, s.money || 0);
  }
  function payFamily(s, cost, note) {
    if (!(cost > 0)) return true;
    if (ST.svc.asset && ST.svc.asset.payCash) {
      if (!ST.svc.asset.payCash(s, cost)) return false;
    } else {
      if ((s.money || 0) < cost) return false;
      s.money = (s.money || 0) - cost;
    }
    if (ST.svc.asset && ST.svc.asset.spend) ST.svc.asset.spend(s, cost);
    if (ST.svc.asset && ST.svc.asset.log)
      ST.svc.asset.log(s, 'family', -cost, note || '家庭支出');
    return true;
  }

  /* 每月只有一次维护（2026-11-16）：单槽记档，换月自动作废。
   * 要孩子（child）是独立的家庭决定，另记一格、不占这个槽。 */
  function monthTag(s) { return s.date.y + '-' + s.date.m; }
  function ensureActs(f, s) {
    if (!f.acts || f.acts.tag !== monthTag(s)) { f.acts = { tag: monthTag(s), used: {} }; }
    return f.acts;
  }
  function maintLeft(f, s) { return !ensureActs(f, s).used.maint; }
  function maintUse(f, s) {
    ensureActs(f, s).used.maint = 1;
    /* 记下「最后一次维护发生在哪个月」：月度结算用（跨年/换月后 acts 会被重置，
     * 单靠 used.maint 判断不到上个月做没做）。 */
    f.lastMaint = { y: s.date.y, m: s.date.m };
  }
  /* UI 用：本月是否还能维护（第三参仅为兼容旧调用签名，忽略） */
  F.actLeft = function (f, s) { return maintLeft(f, s); };

  /* 每月结算（2026-11-16 用户指出：婚后感情只增不减，「要孩子要感情到位」
   * 的门槛永远拦不住人）。口径：刚结束的这个月一次维护都没做 → 感情 -1。
   * 由 engine.nextMonth 在月份翻转后调用（此时 s.date 已是新月份，
   * 故与「上个月」比较）；冷淡全家算「做过选择」，不再叠加。 */
  F.monthEnd = function (s) {
    var f = F.init(s);
    if (s.over) return;
    if (!f.married && !f.courting) return;   /* 没成家也没在处对象，不结算 */
    var py = s.date.m === 1 ? s.date.y - 1 : s.date.y;
    var pm = s.date.m === 1 ? 12 : s.date.m - 1;
    var lm = f.lastMaint;
    if (lm && lm.y === py && lm.m === pm) return;  /* 上个月维护过 */
    f.love = Math.max(0, Math.round((f.love || 0) - 1));
  };

  function monthsBetween(a, b) {
    return (b.y - a.y) * 12 + (b.m - a.m);
  }

  /* 娘家 × 职业的互斥表：干部/经商家庭不会出现「老家务农」这类自相矛盾的搭配。
   * （用户 m08530⑪：截图里「干部子弟，在家务农」不合理） */
  F.CONFLICT = {
    cadre: ['farmer'],
    rich: ['farmer', 'teacher', 'doctor'],
    rural: ['biz', 'artist']
  };

  /* 生成四位候选：先定娘家，再按互斥表抽职业 */
  F.offers = function (s, n) {
    var r = rng(s, 'match:' + (s.family ? s.family.meetCount : 0));
    var used = {}, out = [];
    var famPool = F.FAMILY_BG.slice();
    for (var i = 0; i < (n || 4); i++) {
      var fb = r.pick(famPool);
      var banned = F.CONFLICT[fb.key] || [];
      var bgPool = F.BACKGROUNDS.filter(function (x) { return banned.indexOf(x.key) < 0 && !used[x.key]; });
      if (!bgPool.length) bgPool = F.BACKGROUNDS.filter(function (x) { return !used[x.key]; });
      var bg = r.pick(bgPool);
      var tr = r.pick(F.TRAITS);
      var c = {
        id: 'sp' + i,
        /* 玩家默认男性（用户 2026-11-20）：相亲对象固定女性，名字用女名库 */
        sex: 'f',
        name: (ST.content.femaleName ? ST.content.femaleName(r) : ST.content.personName(r)),
        /* 配偶年龄：与玩家相仿或略小（婚礼/家庭卡要显示），确定性取。 */
        age: Math.max(22, (s.age || 30) - r.int(6)),
        metY: s.date.y,
        bg: bg, trait: tr, fam: fb,
        net: (bg.net || 0) + (tr.netBonus || 0) + (fb.net || 0),
        rep: (bg.rep || 0) + (tr.repBonus || 0) + (fb.rep || 0),
        health: (bg.health || 0) + (tr.healthBonus || 0),
        risk: +(bg.risk * (tr.riskMul || 1) * (fb.risk || 1)).toFixed(2)
      };
      c.desc = bg.desc + (fb.note ? '（' + fb.note + '）' : '');
      out.push(c);
      used[bg.key] = 1;
      famPool = famPool.filter(function (x) { return x.key !== fb.key; });
    }
    return out;
  };

  F.init = function (s) {
    s.family = s.family || {
      married: false, spouse: null, love: 0, kids: 0,
      meetCount: 0, since: null, quarrel: 0,
      courting: null, courtSince: null, childAt: null
    };
    var f = s.family;
    if (f.courting === undefined) f.courting = null;
    return f;
  };

  /* ---------------- 接触期 ---------------- */
  F.startCourt = function (s, cand) {
    var f = F.init(s);
    if (!F.canMeet(s) || !cand || !cand.trait) return f;
    f.courting = cand;
    f.courtSince = { y: s.date.y, m: s.date.m };
    f.love = F.COURT.start + (cand.net > 6 ? 4 : 0) + (cand.trait.key === 'gentle' ? 4 : 0);
    return f;
  };

  F.courtMonths = function (s) {
    var f = F.init(s);
    if (!f.courting || !f.courtSince) return 0;
    return Math.max(0, monthsBetween(f.courtSince, s.date));
  };

  F.act = function (s, key) {
    var f = F.init(s);
    if (s.over) return { ok: false, msg: '本局已结束。' };
    var list = f.married ? F.HOME : F.ACTS;
    var def = null;
    for (var i = 0; i < list.length; i++) if (list[i].key === key) def = list[i];
    if (!def) return { ok: false, msg: '没有这件事。' };
    if (!f.married && !f.courting) return { ok: false, msg: '还没有在接触的人。' };
    if (!maintLeft(f, s)) return { ok: false, msg: '这个月已经维护过一次家庭关系了，下月再选。' };
    if (haveCash(s) < def.cost) return { ok: false, msg: '手头不够（要 ' + (def.cost / 10000).toFixed(2) + ' 万元）。' };
    var r = rng(s, 'famact:' + key);
    var add = def.love[0] + Math.floor(r.next() * (def.love[1] - def.love[0] + 1));
    /* 性格只缓和正向的维护；「冷淡全家」是负向选择，不吃性格加成 */
    if (f.married && add > 0) {
      var tr = f.spouse && f.spouse.trait;
      if (tr && tr.loveDrift > 0) add += 1;
      if (tr && tr.loveDrift < 0) add = Math.max(1, add - 1);
    }
    if (!payFamily(s, def.cost, '家庭维护·' + def.name))
      return { ok: false, msg: '手头不够（要 ' + (def.cost / 10000).toFixed(2) + ' 万元）。' };
    f.love = Math.max(0, Math.min(100, Math.round((f.love || 0) + add)));
    maintUse(f, s);
    return { ok: true, add: add, love: f.love, cost: def.cost, name: def.name };
  };

  F.canMarry = function (s) {
    var f = F.init(s);
    if (s.over || f.married || !f.courting) return false;
    return f.love >= F.COURT.marryLove && F.courtMonths(s) >= F.COURT.minMonths;
  };

  /* 什么时候可以相亲：24 岁起、未婚、每两年一次 */
  F.canMeet = function (s) {
    var f = F.init(s);
    if (s.over || f.married) return false;
    if (f.courting) return false;          // 正在接触中，不再另见
    if (s.age < 24) return false;
    if (f.nextMeetY && s.date.y < f.nextMeetY) return false;
    return true;
  };

  F.marry = function (s, cand) {
    var f = F.init(s);
    if (!F.canMarry(s)) return f;
    var c = f.courting;
    f.married = true;
    f.spouse = c;
    /* 年龄记录于见面时；跨年接触不会把配偶的出生年向后挪。旧候选用接触开始年。 */
    var metY = c.metY != null ? c.metY : f.courtSince.y;
    f.spouseBornY = metY - (c.age != null ? c.age : Math.max(22, (s.age || 30) - 3));
    f.since = { y: s.date.y, m: s.date.m };
    f.meetCount = (f.meetCount || 0) + 1;
    f.courting = null;
    f.courtSince = null;
    delete f.nextMeetY;
    /* 对象带来的即时增益（一次性） */
    ST.model.addAttr(s, 'circle', Math.max(-5, Math.min(5, c.net / 2))); /* D 工程：婚亲背景=圈子人脉 */
    ST.model.addAttr(s, 'rep', Math.max(-5, Math.min(5, c.rep / 2)));
    return f;
  };

  /* 接触期没结果（相处久了淡掉 / 玩家主动散）：与结束接触的确认文案一致，
   * 感情清零；无论哪种散法都进一年冷却，防反复结束接触重抽候选人绕过间隔。 */
  F.dropCourt = function (s, why) {
    var f = F.init(s);
    if (!f.courting) return f;
    f.courting = null;
    f.courtSince = null;
    f.love = 0;
    f.nextMeetY = Math.max(f.nextMeetY || 0, s.date.y + 1);
    return f;
  };

  /* ---------------- 生育 ---------------- */
  /* 要孩子也要感情到位（2026-11-16 用户要求）：亲密度 ≥60 才会谈要孩子，
   * 与结婚门槛同标；不足时 UI 明确提示还差多少。 */
  F.CHILD_LOVE = 60;
  F.CHILD_GAP_MONTHS = 12;
  F.CHILD_MAX_AGE = 46;   /* 超过此岁不再添孩子；提示文案见 childBlock，视图直接读 msg */
  /* 费用与新生儿信息按本次决定确定，预览和资金不足的尝试不消耗推进随机流。 */
  F.childPreview = function (s) {
    var f = F.init(s), kidNo = (f.kidAt || []).length;
    var r = ST.svc.rng.at(s.seed, 'child:' + kidNo + ':' + s.date.y + ':' + s.date.m);
    var female = r.chance(0.5), sn = String(s.name || '').charAt(0) || '';
    var birth = {
      y: s.date.y, m: s.date.m, sex: female ? 'f' : 'm',
      name: (ST.content.childName ? ST.content.childName(r, sn, female)
        : (ST.content.personName ? ST.content.personName(r) : '')) || ('孩子' + (kidNo + 1))
    };
    return { birth: birth, cost: 4000 + Math.round(r.next() * 6000) };
  };
  /* 不能要孩子的原因（null＝可以）：判定与提示文案同源，视图只需渲染 msg，
   * 不再自己拼条件——此前年龄 >46 时各分支都不命中，入口静默消失无提示。 */
  F.childBlock = function (s) {
    var f = F.init(s);
    if (s.over) return { key: 'over', msg: '本局已结束。' };
    if (!f.married) return { key: 'unmarried', msg: '还没成家。' };
    if ((f.kids || 0) >= 3) return { key: 'max', msg: '孩子已经有 3 个了，家里就不再添了。' };
    if (s.age > F.CHILD_MAX_AGE)
      return { key: 'age', msg: '已经 ' + s.age + ' 岁了，家里就不再添孩子了。' };
    if (f.love < F.CHILD_LOVE)
      return { key: 'love', msg: '要孩子也要感情到位：亲密度到 ' + F.CHILD_LOVE +
        ' 以上才会谈这件事（现在 ' + Math.round(f.love) + '，还差 ' +
        Math.max(0, F.CHILD_LOVE - Math.round(f.love)) + '）。这个月多陪陪家里。' };
    if (f.childAt && monthsBetween(f.childAt, s.date) < F.CHILD_GAP_MONTHS)
      return { key: 'gap', msg: '上次添丁后至少间隔一年再考虑下一个孩子，还需 ' +
        (F.CHILD_GAP_MONTHS - monthsBetween(f.childAt, s.date)) + ' 个月。' };
    var cost = F.childPreview(s).cost;
    if (haveCash(s) < cost)
      return { key: 'money', msg: '先准备好添丁的一次性开支（' + cost + ' 元），再一起商量。' };
    return null;
  };
  F.canChild = function (s) { return !F.childBlock(s); };

  F.haveChild = function (s) {
    var f = F.init(s);
    if (!F.canChild(s)) return null;
    var preview = F.childPreview(s), birth = preview.birth;
    /* 养育是一笔长期开销：这里只记一次性，年度再有零星支出 */
    var cost = preview.cost;
    if (haveCash(s) < cost) return null;
    if (!payFamily(s, cost, '添丁一次性开支')) return null;
    f.kids = (f.kids || 0) + 1;
    f.childAt = { y: s.date.y, m: s.date.m };
    if (!Array.isArray(f.kidAt)) f.kidAt = [];
    f.kidAt.push(birth);
    f.love = Math.min(100, f.love + 6);
    ensureActs(f, s).used.child = 1;   /* 孩子的事单独记一次，不占每月维护槽 */
    return { kids: f.kids, cost: cost };
  };

  F.skip = function (s) {
    var f = F.init(s);
    if (!F.canMeet(s)) return f;
    f.meetCount = (f.meetCount || 0) + 1;
    f.nextMeetY = s.date.y + 2;    // 两年后再给机会
    return f;
  };

  /* 每年一次：感情漂移、家人受贿、离婚 */
  F.yearEnd = function (s, log) {
    var f = F.init(s);
    /* 接触期：不经营就慢慢冷掉；处太久没结果，这桩事就淡了 */
    if (!f.married && f.courting) {
      var rc = rng(s, 'court');
      var months = F.courtMonths(s);
      if (months >= F.COURT.giveUpMonths) {
        log && log.push(RP.courtshipFaded(f.courting.name));
        F.dropCourt(s, 1);
        return;
      }
      f.love = Math.max(0, Math.min(100, Math.round(f.love - (rc.chance(0.5) ? 2 : 0))));
      return;
    }
    if (!f.married) return;
    var r = rng(s, 'famyr');
    /* 不维护就缓慢下滑（2026-11-16）：随机项期望改为 -0.3，再叠性格 loveDrift——
     * 温和/顾家能勉强打平，强势/事业型稳降。正向维护（每月一次）才是主要的回血手段。 */
    var drift = (f.spouse.trait.loveDrift || 0) + (r.next() * 3 - 1.8);
    f.love = Math.max(0, Math.min(100, Math.round(f.love + drift)));

    /* 家人受贿：配偶风险档越高越可能 */
    var p = 0.02 * (f.spouse.risk || 1);
    if (r.chance(p)) {
      var amt = Math.round(2 + r.next() * 18);   // 万元
      ST.model.addAttr(s, 'risk', 12);  /* 家庭风险与责任待核线索，不能自动认定玩家受贿 */
      /* 配偶收「心意」＝廉政类（m17568 定档算式性质记账） */
      if (ST.svc.punish && ST.svc.punish.tagRisk) ST.svc.punish.tagRisk(s, 12, 'integrity');
      else s.reviewRisk = Math.min(100, (s.reviewRisk || 0) + 12);
      if (ST.svc.asset && ST.svc.asset.addIllegal) {
        ST.svc.asset.addIllegal(s, amt * 10000, '家人收受心意·' + f.spouse.name);
      } else s.money = (s.money || 0) + amt * 10000;
      log && log.push(RP.spouseGift(f.spouse.name, amt));
      f.quarrel = (f.quarrel || 0) + 1;
    }

    if (f.love < 20 && r.chance(0.35)) {
      f.married = false;
      f.divorced = (f.divorced || 0) + 1;
      ST.model.addAttr(s, 'rep', -4);
      log && log.push(RP.divorced(f.spouse.name));
      f.spouse = null; f.love = 0;
    }
  };

  /* 家庭不睦对晋升的折减（6.9 的「退休截断」同级小修正） */
  F.promoPenalty = function (s) {
    var f = F.init(s);
    if (!f.married) return 1;
    if (f.love >= 60) return 1;
    if (f.love >= 40) return 0.96;
    return 0.88;                 // 家庭不睦
  };

  /* 配偶条件的持续助力（2026-11-14 用户需求）：择偶时标的人脉/口碑/健康，
   * 结婚后持续计入晋升考量。旧档配偶没有 health 字段，按 0 记。
   * mult = 1 + (net+rep+health)/150，夹在 [0.95, 1.10]——好对象是顺风的帆，
   * 但家庭不是升官器，封顶不超过一成。与 promoPenalty（感情不睦）各算各的。 */
  F.homeBonus = function (s) {
    var f = F.init(s);
    if (!f.married || !f.spouse) {
      return { net: 0, rep: 0, health: 0, sum: 0, mult: 1, married: false };
    }
    var c = f.spouse;
    var net = c.net || 0, rep = c.rep || 0, health = c.health || 0;
    var sum = net + rep + health;
    var mult = Math.max(0.95, Math.min(1.10, 1 + sum / 150));
    return { net: net, rep: rep, health: health, sum: sum, mult: +mult.toFixed(3), married: true };
  };
  F.promoBonus = function (s) { return F.homeBonus(s).mult; };

  F.summary = function (s) {
    var f = F.init(s);
    if (!f.married && f.courting) return '接触中：' + f.courting.name + '（感情 ' + Math.round(f.love) + '）';
    if (!f.married) return f.divorced ? '离异' : '未婚';
    return f.spouse.name + '（' + f.spouse.bg.name + '·' + f.spouse.trait.name + '）感情 ' + f.love;
  };

  ST.svc.family = F;
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
