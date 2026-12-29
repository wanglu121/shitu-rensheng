/* ============================================================================
 * L2-services / expense.js —— 生活支出结算
 * ----------------------------------------------------------------------------
 * 用户 m14808：「收入不能纯累加，也要有支出啊，日常生活，养孩子哪个不是成本」
 *
 * 每月发薪、还完月供之后，按 `ST.cfg.expense` 扣一笔刚性生活开支：
 *   ① 日常吃用     = 层级基数 × 地域系数 ×（1 + 已婚加成 + 孩子数×孩子加成）
 *   ② 住房         = 有房交物业取暖维修；没房交房租
 *   ③ 养车         = 按车型的油保停
 *   ④ 养孩子       = 每个孩子按年龄落到幼儿/幼儿园/小学/初中/高中/大学各档
 *   ⑤ 赡养老人     = 未婚给老家寄钱，婚后两边老人
 *   ⑥ 人情往来     = 随职级递增
 * 外加年度一次性：1 月过年人情（年终补贴刚到手就被分走一块）、
 *   孩子升学当年的入学花销、老人住院（每年 12%）。
 *
 * 钱不够时不是直接变负数，而是「省吃俭用」——欠的那部分转成
 * 健康/口碑/家庭好感的损失，并在月度日志里提示。这是刻意留的压力阀：
 * 家里越紧，围猎的钱越有吸引力。
 *
 * 记账：真实扣掉的钱进 `s.asset.spent`（累计支出），
 *   与 `s.asset.income`（累计合法收入）配对，资产面板上能看到「这些年赚多少、花多少」。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var P = ST.svc = ST.svc || {};
  var X = P.expense = {};

  function cfg() { return ST.cfg.expense; }
  function rngAt(s, key) { return ST.svc.rng.at(ST.svc.rng.hash(key), 'expense'); }
  function wan(v) { return (Math.round(v / 1000) / 10); }

  /* ---------------- 人口学：谁在这个家里 ---------------- */

  /* 入职单位层级（与 4.3 月薪基数同一把尺子）*/
  X.bandOf = function (s) {
    if (s.pay && s.pay.unitBand) return s.pay.unitBand;
    var b = (s.post && s.post.band) || 'county';
    if (b === 'town' || b === 'county' || b === 'city') return b;
    return b === 'province' ? 'province' : 'central';
  };

  /* 地域经济档（T1 发达 / T2 普通 / T3 欠发达）*/
  X.regionOf = function (s) {
    if (s.pay && s.pay.region) return s.pay.region;
    return 'T2';
  };

  /* 物价因子（用户 2026-11-25：生活成本要随年份上涨）。
   * s.date.y 是局内年序号（1 = 入职第 1 年），第 n 年因子 = min(cap, 1 + rate×(n−1))；
   * 首年为 1，之后每年 +rate，20 年 ×1.4、30 年 ×1.6，封顶 cap。纯函数不落盘。
   * 时间 × 地域联动（用户 2026-11-24「薪资，时间也是能和地域联动的哦」）：
   * 通胀速率按地区档分——发达地区物价涨得快、欠发达涨得慢
   * （inflation.regionRate：T1 1.2 / T2 1.0 / T3 0.8），与支出基数的地域系数
   *（regionCoef）叠加：欠发达地区「基数低 + 涨得慢」，发达地区「基数高 + 涨得快」。 */
  X.inflationOf = function (s) {
    var I = cfg().inflation || {};
    var rate = I.rate || 0, cap = I.cap || 2.0;
    if (!(rate > 0)) return 1;
    var yrs = Math.max(0, ((s.date && s.date.y) || 1) - 1);
    var rm = I.regionRate || {};
    var m = { T1: rm.T1 != null ? rm.T1 : 1.2, T2: rm.T2 != null ? rm.T2 : 1.0, T3: rm.T3 != null ? rm.T3 : 0.8 }[X.regionOf(s)];
    if (!(m > 0)) m = 1;
    return Math.min(cap, 1 + rate * m * yrs);
  };

  /* 孩子的出生月份表：老存档只有 childAt（最后一个），据此兜底重建 */
  function kidBirths(s) {
    var f = s.family || {};
    var n = f.kids || 0;
    if (!n) return [];
    if (Array.isArray(f.kidAt) && f.kidAt.length) {
      return f.kidAt.slice(0, n);
    }
    var out = [], base = f.childAt || { y: s.date.y, m: s.date.m };
    for (var i = 0; i < n; i++) out.push({ y: base.y, m: base.m });
    return out;
  }
  X.kidBirths = kidBirths;

  function ageMonths(birth, date) {
    return (date.y - birth.y) * 12 + (date.m - birth.m);
  }

  /* 某个孩子当前落在哪一档（0 岁起算）*/
  function stageOf(ageYear) {
    var L = cfg().kidStage;
    for (var i = 0; i < L.length; i++) if (ageYear <= L[i].ageMax) return L[i];
    return null;           /* 22 岁以上：已自立，不再计入 */
  }
  X.stageOf = stageOf;

  /* ---------------- 明细 ---------------- */

  /* 每月常规支出明细：[{key,name,amount,note}] */
  X.parts = function (s) {
    var C = cfg(), out = [];
    var band = X.bandOf(s), rc = C.regionCoef[X.regionOf(s)] || 1;
    var f = s.family || {}, married = !!f.married;
    var kids = Math.max(0, f.kids || 0);
    var a = ST.svc.asset;
    var d = a && a.detail ? a.detail(s) : null;
    var infl = X.inflationOf(s);          /* 物价因子：随局内年份上涨 */

    /* 22 岁以上算自立，不再计入吃用与教育 */
    var births = kids ? kidBirths(s) : [];
    var dep = births.filter(function (b) {
      var yrs = Math.floor(ageMonths(b, s.date) / 12);
      return yrs <= 22;
    });

    /* ① 日常吃用（职级体面：吃用随职级水涨船高；再乘物价因子） */
    var step = C.livingSteps[ST.cfg.ranks.careerLevel(s.lv)];
    var rankF = 1 + step * C.rankLiving;
    var living = C.base[band] * rc * rankF * (1 + (married ? C.spouseExtra : 0) + dep.length * C.kidLiving) * infl;
    out.push({
      key: 'living', name: '日常吃用',
      amount: Math.round(living),
      note: (band === 'town' ? '乡镇' : '柴米油盐')
        + (infl > 1.005 ? '·物价' + Math.round((infl - 1) * 100) + '%' : '')
    });

    /* ② 住房 */
    if (d && d.house) {
      var upkeep = Math.round(d.houseVal * C.upkeepRate / 12 * infl);
      out.push({ key: 'house', name: '住房养维', amount: upkeep, note: d.house.name });
    } else {
      out.push({ key: 'rent', name: '房租', amount: Math.round(C.rent[band] * rc * infl), note: '还没买房' });
    }

    /* ③ 养车 */
    if (d && d.car) {
      /* 未知新车型按最高档估，不回落最低档少算养车钱 */
      var cu = C.carUpkeep[d.car.key] || C.carUpkeep.car_d || C.carUpkeep.car_a;
      out.push({ key: 'car', name: '养车', amount: Math.round(cu * infl), note: d.car.name });
    }

    /* ④ 养孩子（每个孩子按年龄各计一档）*/
    if (dep.length) {
      var byStage = {};
      dep.forEach(function (b) {
        var yrs = Math.floor(ageMonths(b, s.date) / 12);
        var st = stageOf(yrs < 0 ? 0 : yrs);
        if (!st) return;
        byStage[st.key] = byStage[st.key] || { st: st, n: 0 };
        byStage[st.key].n++;
      });
      Object.keys(byStage).forEach(function (k) {
        var g = byStage[k];
        var amt = Math.round(g.st.cost * rc * infl) * g.n;
        out.push({
          key: 'kid-' + k, name: '孩子·' + g.st.name, amount: amt,
          note: g.n > 1 ? (g.n + ' 个') : g.st.note
        });
      });
    }

    /* ⑤ 赡养 */
    var par = married ? C.parents.married : C.parents.single;
    out.push({ key: 'parents', name: '赡养老人', amount: Math.round(par * rc * infl), note: married ? '两边老人' : '给老家寄' });

    /* ⑥ 人情往来 */
    var soc = C.social[Math.min(C.social.length - 1, Math.max(0, s.lv || 0))];
    out.push({ key: 'social', name: '人情往来', amount: Math.round(soc * rc * infl), note: '随礼请客' });

    return out;
  };

  /* 本月要扣的总额（不含年度一次性）*/
  X.monthly = function (s) {
    return X.parts(s).reduce(function (n, p) { return n + p.amount; }, 0);
  };

  /* 年度一次性：过年人情 / 孩子升学 / 老人住院
   * 只在该月返回，纯函数（随机走 at(seed) 子流，不落盘）；金额随物价因子上涨 */
  X.extra = function (s) {
    var C = cfg(), out = [];
    var band = X.bandOf(s), rc = C.regionCoef[X.regionOf(s)] || 1;
    var infl = X.inflationOf(s);
    var m = s.date.m, y = s.date.y;
    var f = s.family || {};

    /* 1 月：过年人情（按当月人情 ×3）*/
    if (m === 1) {
      var soc = C.social[Math.min(C.social.length - 1, Math.max(0, s.lv || 0))] * rc * infl;
      out.push({
        key: 'newyear', name: '过年人情',
        amount: Math.round(soc * C.yearly.newYearSocialMul),
        note: '走亲访友'
      });
      /* 老人住院：每年一次掷骰 */
      var r = rngAt(s, 'elder|' + s.seed + '|' + y);
      if (r.next() < C.yearly.elderSick.chance) {
        var amt = Math.round(r.range(C.yearly.elderSick.min, C.yearly.elderSick.max) * rc * infl / 100) * 100;
        out.push({ key: 'eldersick', name: '老人住院', amount: amt, note: '医药与陪护' });
      }
    }

    /* 升学：孩子恰好某年 9 月到 6/12/15/18 周岁 */
    if (m === 9 && (f.kids || 0)) {
      kidBirths(s).forEach(function (b) {
        var yrs = Math.floor(ageMonths(b, s.date) / 12);
        var key = yrs === 6 ? 'primary' : yrs === 12 ? 'junior'
          : yrs === 15 ? 'senior' : yrs === 18 ? 'college' : null;
        if (!key) return;
        out.push({
          key: 'entrance-' + key, name: '开学（' + (stageOf(yrs) ? stageOf(yrs).name : key) + '）',
          amount: Math.round(C.yearly.entrance[key] * rc * infl),
          note: '书本校服住校'
        });
      });
    }
    return out;
  };

  /* ---------------- 结算 ---------------- */

  X.init = function (s) {
    if (!s.expense || typeof s.expense !== 'object') {
      s.expense = { spent: 0, short: 0, streak: 0, lastTotal: 0, lastPaid: 0 };
    }
    var e = s.expense;
    if (typeof e.spent !== 'number') e.spent = 0;
    if (typeof e.short !== 'number') e.short = 0;
    if (typeof e.streak !== 'number') e.streak = 0;   /* 连续欠账月数 */
    return e;
  };

  /* 每月扣款。返回 {total, paid, short, parts, extras} */
  X.payMonth = function (s, log) {
    var E = X.init(s);
    var parts = X.parts(s), extras = X.extra(s);
    var total = parts.concat(extras).reduce(function (n, p) { return n + p.amount; }, 0);
    if (total <= 0) return { total: 0, paid: 0, short: 0, parts: parts, extras: extras };

    /* 与面板总现金同口径：干净钱不够动非法所得（进未申报池），
     * 不再账上有钱还欠生活费。asset 缺席时退回干净现金。 */
    var paid, short;
    if (ST.svc.asset && ST.svc.asset.payCash) {
      var pr = ST.svc.asset.payCash(s, total, true);
      paid = pr.paid; short = pr.short;
    } else {
      var have = Math.max(0, s.money || 0);
      paid = Math.min(have, total);
      s.money = have - paid;
      short = total - paid;
    }

    /* 记账：真实花掉的部分才算支出（欠着的那部分没花出去）*/
    if (paid > 0) {
      E.spent += paid;
      if (ST.svc.asset && ST.svc.asset.spend) ST.svc.asset.spend(s, paid);
      if (ST.svc.asset && ST.svc.asset.log)
        ST.svc.asset.log(s, 'living', -paid,
          '生活支出' + (short > 0 ? '（应付 ' + total + ' 元，实付 ' + paid + ' 元）' : ''));
    }
    E.lastTotal = total;
    E.lastPaid = paid;

    if (short > 0) {
      var C = cfg().short;
      E.short += short;
      E.streak = (E.streak || 0) + 1;
      /* 省吃俭用：身体、脸面、家里都不好过 */
      if (ST.model && ST.model.addAttr) {
        ST.model.addAttr(s, 'health', -C.health);
        ST.model.addAttr(s, 'rep', -C.rep);
      }
      var f = s.family;
      if (f && f.married) f.love = Math.max(0, Math.round((f.love || 0) - C.love));
      if (log && E.streak >= (C.logAfter || 1)) {
        log.push('【家事】这个月开销 ' + total + ' 元，手头只有 ' + paid + ' 元，差 '
          + short + ' 元——能省的都省了' + (E.streak > 1 ? '（已经连着 ' + E.streak + ' 个月）' : '') + '。');
      }
    } else {
      E.streak = 0;
    }
    return { total: total, paid: paid, short: short, parts: parts, extras: extras };
  };

  /* 给 UI：本月收支一览 */
  X.summary = function (s) {
    var E = X.init(s);
    var parts = X.parts(s), extras = X.extra(s);
    var income = (ST.svc.salary && ST.svc.salary.monthly) ? ST.svc.salary.monthly(s) : 0;
    var due = (ST.svc.asset && ST.svc.asset.monthlyDue) ? ST.svc.asset.monthlyDue(s) : 0;
    var total = parts.concat(extras).reduce(function (n, p) { return n + p.amount; }, 0);
    var extra = extras.reduce(function (n, p) { return n + p.amount; }, 0);
    return {
      income: income, due: due, expense: total,
      extra: extra,
      /* 结余按「常规月」算：一次性支出（年货/住院/升学）另列，免得每月结余忽正忽负 */
      net: income - due - (total - extra),
      netThisMonth: income - due - total,
      parts: parts, extras: extras,
      spent: E.spent, short: E.short, streak: E.streak
    };
  };

  X.wan = wan;

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
