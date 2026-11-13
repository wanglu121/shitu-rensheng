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
 *   · 亲属走动每月一次（kinVisit）：小钱维持关系，换人脉、养感情
 *   · 家人受贿：每年小概率触发，配偶风险档越高概率越大 → 审查风险上升
 * ========================================================================== */
(function (ST) {
  'use strict';

  var F = {};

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

  /* ---------------- 接触期与婚后日常（m08530⑪） ----------------
   * 原来「见面即结婚」，跳过了处对象这一段。改成三段：
   *   ① 相亲 → 选定一位进入「接触期」，此时只是认识，没成家；
   *   ② 接触期里看电影 / 吃饭 / 出去玩，一次一次把好感处上来；
   *      好感 ≥ 60 且处满 3 个月，才能去登记（F.canMarry）；
   *      处满 24 个月还没结果，这桩事就淡了（F.yearEnd 里判）。
   *   ③ 婚后感情同样要经营：分担家务（不花钱）、张罗家庭聚会（花钱）、
   *      商量要孩子。每月每样各一次，跟休整一样按方式计次。 */
  F.COURT = { marryLove: 60, minMonths: 3, giveUpMonths: 24, start: 26 };
  F.ACTS = [
    { key: 'movie', name: '看场电影', cost: 200, love: [5, 9],
      desc: '下班早一点，两个人看场电影再走回家。' },
    { key: 'meal', name: '一起吃顿饭', cost: 800, love: [7, 11],
      desc: '找家不吵的馆子，把手机扣在桌上。' },
    { key: 'trip', name: '出去旅游一趟', cost: 6000, love: [13, 18],
      desc: '请两天假，走远一点，回来话会多些。' }
  ];
  F.HOME = [
    { key: 'chore', name: '分担家务', cost: 0, love: [3, 6],
      desc: '周末不加班，把家里的事接过来一半。' },
    { key: 'party', name: '张罗一次家庭聚会', cost: 5000, love: [7, 12],
      desc: '把两边老人和小辈叫到一起吃顿饭。' }
  ];
  /* 亲属走动（2026-11-14 用户需求）：维持关系每月只能做一次。
   * 与看影/吃饭/旅游、家务/聚会一样按 key 独立计次，互不挤占。 */
  F.KIN = { cost: 800, net: [1, 2], love: 2 };

  function rng(s, stream) { return ST.svc.rng.stream(s, stream || 'family'); }

  /* 每月每样各一次：用 'y-m' 记档，换月自动作废 */
  function actLeft(f, s, key) {
    var tag = s.date.y + '-' + s.date.m;
    if (!f.acts || f.acts.tag !== tag) { f.acts = { tag: tag, used: {} }; }
    return !f.acts.used[key];
  }
  function actUse(f, s, key) {
    if (!f.acts || f.acts.tag !== s.date.y + '-' + s.date.m) {
      f.acts = { tag: s.date.y + '-' + s.date.m, used: {} };
    }
    f.acts.used[key] = 1;
  }
  F.actLeft = actLeft;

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
        name: ST.content.personName(r),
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
    f.courting = cand;
    f.courtSince = { y: s.date.y, m: s.date.m };
    f.love = Math.max(f.love || 0, F.COURT.start + (cand.net > 6 ? 4 : 0) + (cand.trait.key === 'gentle' ? 4 : 0));
    return f;
  };

  F.courtMonths = function (s) {
    var f = F.init(s);
    if (!f.courting || !f.courtSince) return 0;
    return Math.max(0, monthsBetween(f.courtSince, s.date));
  };

  F.act = function (s, key) {
    var f = F.init(s);
    var list = f.married ? F.HOME : F.ACTS;
    var def = null;
    for (var i = 0; i < list.length; i++) if (list[i].key === key) def = list[i];
    if (!def) return { ok: false, msg: '没有这件事。' };
    if (!f.married && !f.courting) return { ok: false, msg: '还没有在接触的人。' };
    if (!actLeft(f, s, key)) return { ok: false, msg: '这一样本月已经做过一次了，下月再说。' };
    if ((s.money || 0) < def.cost) return { ok: false, msg: '手头不够（要 ' + (def.cost / 10000).toFixed(2) + ' 万元）。' };
    var r = rng(s, 'famact:' + key);
    var add = def.love[0] + Math.floor(r.next() * (def.love[1] - def.love[0] + 1));
    if (f.married) {
      var tr = f.spouse && f.spouse.trait;
      if (tr && tr.loveDrift > 0) add += 1;
      if (tr && tr.loveDrift < 0) add = Math.max(1, add - 1);
    }
    s.money = (s.money || 0) - def.cost;
    f.love = Math.max(0, Math.min(100, Math.round((f.love || 0) + add)));
    actUse(f, s, key);
    return { ok: true, add: add, love: f.love, cost: def.cost, name: def.name };
  };

  /* 走动亲属：每月一次，小钱换人情（人脉 +1~2），已婚顺带养感情。
   * 未婚也可走动——亲属是自家的关系，不跟着婚姻状态走。 */
  F.kinVisit = function (s) {
    var f = F.init(s);
    if (!actLeft(f, s, 'kin')) return { ok: false, msg: '这个月已经走过动了，下月再去。' };
    if ((s.money || 0) < F.KIN.cost) {
      return { ok: false, msg: '手头不够（要 ' + (F.KIN.cost / 10000).toFixed(2) + ' 万元）。' };
    }
    var r = rng(s, 'kinvisit');
    var add = F.KIN.net[0] + Math.floor(r.next() * (F.KIN.net[1] - F.KIN.net[0] + 1));
    s.money = (s.money || 0) - F.KIN.cost;
    ST.model.addAttr(s, 'net', add);
    if (f.married) f.love = Math.min(100, Math.round((f.love || 0) + F.KIN.love));
    actUse(f, s, 'kin');
    return { ok: true, net: add, love: f.love, cost: F.KIN.cost };
  };
  /* 本月是否还能走动（UI 用） */
  F.kinLeft = function (s) {
    var f = F.init(s);
    return actLeft(f, s, 'kin');
  };

  F.canMarry = function (s) {
    var f = F.init(s);
    if (f.married || !f.courting) return false;
    return f.love >= F.COURT.marryLove && F.courtMonths(s) >= F.COURT.minMonths;
  };

  /* 什么时候可以相亲：24 岁起、未婚、每两年一次 */
  F.canMeet = function (s) {
    var f = F.init(s);
    if (f.married) return false;
    if (f.courting) return false;          // 正在接触中，不再另见
    if (s.age < 24) return false;
    if (f.nextMeetY && s.date.y < f.nextMeetY) return false;
    return true;
  };

  F.marry = function (s, cand) {
    var f = F.init(s);
    if (!f.courting && cand) F.startCourt(s, cand);
    var c = f.courting || cand;
    if (!c) return f;
    f.married = true;
    f.spouse = c;
    /* 感情延续接触期处出来的那个数；直接结婚（调试/旧档）才给默认值 */
    if (!f.love) f.love = 64 + Math.round((c.net + c.rep) / 6);
    f.since = { y: s.date.y, m: s.date.m };
    f.meetCount = (f.meetCount || 0) + 1;
    f.courting = null;
    f.courtSince = null;
    delete f.nextMeetY;
    /* 对象带来的即时增益（一次性） */
    ST.model.addAttr(s, 'net', Math.max(-5, Math.min(5, c.net / 2)));
    ST.model.addAttr(s, 'rep', Math.max(-5, Math.min(5, c.rep / 2)));
    return f;
  };

  /* 接触期没结果（相处久了淡掉 / 玩家主动散） */
  F.dropCourt = function (s, why) {
    var f = F.init(s);
    if (!f.courting) return f;
    f.courting = null;
    f.courtSince = null;
    f.love = Math.max(0, Math.round((f.love || 0) / 2));
    if (!why) f.nextMeetY = s.date.y + 1;
    return f;
  };

  /* ---------------- 生育 ---------------- */
  F.canChild = function (s) {
    var f = F.init(s);
    if (!f.married) return false;
    if ((f.kids || 0) >= 3) return false;
    if (s.age > 46) return false;
    if (f.love < 50) return false;
    return true;
  };

  F.haveChild = function (s) {
    var f = F.init(s);
    if (!F.canChild(s)) return null;
    var r = rng(s, 'child:' + (f.kids || 0) + ':' + s.date.y);
    f.kids = (f.kids || 0) + 1;
    f.childAt = { y: s.date.y, m: s.date.m };
    /* 每个孩子各自的出生月份：支出要按年龄分档（用户 m14808）*/
    if (!Array.isArray(f.kidAt)) f.kidAt = [];
    f.kidAt.push({ y: s.date.y, m: s.date.m });
    /* 养育是一笔长期开销：这里只记一次性，年度再有零星支出 */
    var cost = 4000 + Math.round(r.next() * 6000);
    s.money = (s.money || 0) - cost;
    f.love = Math.min(100, f.love + 6);
    actUse(f, s, 'child');
    return { kids: f.kids, cost: cost };
  };

  F.skip = function (s) {
    var f = F.init(s);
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
        log && log.push('【家事】与' + f.courting.name + '处了一段，终究没谈到婚嫁，这桩事就淡了。');
        F.dropCourt(s, 1);
        return;
      }
      f.love = Math.max(0, Math.min(100, Math.round(f.love - (rc.chance(0.5) ? 2 : 0))));
      return;
    }
    if (!f.married) return;
    var r = rng(s, 'famyr');
    var drift = (f.spouse.trait.loveDrift || 0) + (r.next() * 4 - 1.6);  // 常态小幅下滑
    f.love = Math.max(0, Math.min(100, Math.round(f.love + drift)));

    /* 家人受贿：配偶风险档越高越可能 */
    var p = 0.02 * (f.spouse.risk || 1);
    if (r.chance(p)) {
      var amt = Math.round(2 + r.next() * 18);   // 万元
      /* 配偶收「心意」＝廉政类（m17568 定档算式性质记账） */
      if (ST.svc.punish && ST.svc.punish.tagRisk) ST.svc.punish.tagRisk(s, 12, 'integrity');
      else s.reviewRisk = Math.min(100, (s.reviewRisk || 0) + 12);
      s.money = (s.money || 0) + amt * 10000;
      log && log.push('【家事】' + f.spouse.name + '收了朋友 ' + amt + ' 万元的“心意”，审查风险上涨。');
      f.quarrel = (f.quarrel || 0) + 1;
    }

    if (f.love < 20 && r.chance(0.35)) {
      f.married = false;
      f.divorced = (f.divorced || 0) + 1;
      ST.model.addAttr(s, 'rep', -4);
      log && log.push('【家事】与' + f.spouse.name + '办了离婚。');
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
