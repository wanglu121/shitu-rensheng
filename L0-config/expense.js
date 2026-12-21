/* ============================================================================
 * L0-config / expense.js —— 生活支出：日常吃用 / 住房 / 养车 / 养孩子 / 赡养 / 人情
 * ----------------------------------------------------------------------------
 * _src: 用户 m14808「收入不能纯累加，也要有支出啊，日常生活，养孩子哪个不是成本」
 *       —— 规格 4.3 只写收入侧（月薪 + 年终补贴），支出侧没有条文，
 *          本表单按「收入量级÷现实占比」标定，并把每一项的占比写在 note 里。
 * ----------------------------------------------------------------------------
 * 口径：
 *   · 支出是**月度刚性消耗**，不是事件选项的代价；发薪后自动扣。
 *   · 只从现金扣（`s.money`），不碰非法所得；扣不够就「省吃俭用」（见 service）。
 *   · 地域系数与薪酬同档（T1 发达 / T2 普通 / T3 欠发达），
 *     但**不乘薪酬加成**——职务涨了，饭钱不会跟着涨。
 *   · 层级基数取入职时的单位层级（与 4.3「月薪基数按入职层级锚定」一致）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.cfg.expense = {
    _src: '用户 m14808（规格 4.3 只有收入侧，支出侧按现实占比标定）',

    /* ---- 单人基本生活费（吃穿用行），元/月，T2 普通地区基准 ---- */
    base: {
      town: 1200,        /* 乡镇：生活成本虽低但杂项多 */
      county: 1500,      /* 县直（区直）*/
      city: 2000,        /* 市直 */
      province: 2500,    /* 省直 */
      central: 3500      /* 中央（原 ministry，北京物价极高）*/
    },
    /* 地域系数：与 4.3 的 salaryCoef 同档但**独立标定**（物价涨幅没工资那么陡）*/
    regionCoef: { T1: 1.30, T2: 1.0, T3: 0.75 },

    /* ---- 配偶与孩子并进来吃用的加成（按 base 的百分比）---- */
    spouseExtra: 0.35,   /* 已婚：另一个人在家吃饭 */
    kidLiving: 0.22,     /* 每个孩子：吃穿用，教育另计 */

    /* ---- 住房 ---- */
    rent: {              /* 名下没房时租房，元/月 */
      town: 250, county: 350, city: 600, province: 800, central: 1200
    },
    upkeepRate: 0.005,   /* 有房：物业/取暖/维修 = 房价 × 0.5%/年，折算到月 */

    /* ---- 养车：油、保险、停车、保养，元/月（按车型）---- */
    carUpkeep: { car_a: 600, car_b: 950, car_c: 1500, car_d: 2400 },

    /* ---- 赡养老人：未婚给老家寄钱，婚后两边老人都要管 ---- */
    parents: { single: 200, married: 400 },

    /* ---- 人情往来：随职级递增（请客、随礼、下级的红白事），元/月 ----
     * M0 1c 新 14 级：旧「主任科员 150」拆为 lv1 四主 125 / lv2 二主 150（过渡档），
     * 其后各职级数值原样后移；lv13 主席与正国 lv12 同档（同级只分工）。 */
    social: [100, 125, 150, 200, 250, 300, 400, 500, 650, 800, 1000, 1200, 1500, 1500],

    /* ---- 物价上涨（用户 2026-11-25：「不能 20 年前支出是这个数，20 年后还是这个数」）----
     * 第 n 年物价因子 = min(cap, 1 + rate×regionRate[地区档]×(n−1))；n 是局内年序号（1=入职首年，因子为 1）。
     * 月度常规支出与年度一次性（年货/住院/升学）统一乘该因子。
     * regionRate（用户 2026-11-24「时间也要和地域联动」）：通胀速率按地区档分——
     * 发达地区涨得快、欠发达涨得慢，与支出基数的地域系数（regionCoef）叠加。 */
    inflation: { rate: 0.02, cap: 2.0, regionRate: { T1: 1.2, T2: 1.0, T3: 0.8 } },

    /* 日常开支按同名职级对齐旧倍率；四级主任科员取新增过渡档，正国级分工同档。 */
    rankLiving: 0.03,
    livingSteps: [0, 0.5, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 11],

    /* ---- 孩子教育（元/月，T2 基准，再乘地域系数）---- */
    kidStage: [
      { key: 'baby',       name: '婴幼儿',   ageMax: 2,  cost: 500,  note: '奶粉尿布' },
      { key: 'kindergarten', name: '幼儿园',  ageMax: 5,  cost: 1100, note: '保教费＋伙食' },
      { key: 'primary',    name: '小学',     ageMax: 11, cost: 900,  note: '课后班＋教辅' },
      { key: 'junior',     name: '初中',     ageMax: 14, cost: 1300, note: '补课是大头' },
      { key: 'senior',     name: '高中',     ageMax: 17, cost: 1700, note: '择校＋补课' },
      { key: 'college',    name: '大学',     ageMax: 22, cost: 2100, note: '学费生活费' }
    ],

    /* ---- 年度一次性支出 ---- */
    yearly: {
      /** 过年前的人情：按当月人情 × 3 一次性（年终补贴刚发，正好被分走一块）*/
      newYearSocialMul: 3,
      /** 孩子升学的当年一次性（元，T2 基准，再乘地域系数）*/
      entrance: { primary: 2000, junior: 3000, senior: 4500, college: 9000 },
      /** 老人住院：每年 12% 概率，5000~20000 元 */
      elderSick: { chance: 0.12, min: 3000, max: 12000 }
    },

    /* ---- 手头紧时的代价（连续欠账 → 身体、脸面、家里都不好过）---- */
    short: {
      health: 1,        /* 健康 -1/月 */
      rep: 1,           /* 口碑 -1/月 */
      love: 2,          /* 家庭好感 -2/月 */
      logAfter: 1       /* 欠账当月就提示 */
    },

    _check: function () {
      var e = [], E = ST.cfg.expense;
      if (!E) return ['expense 配置缺失'];
      ['town', 'county', 'city', 'province', 'central'].forEach(function (k) {
        if (!(E.base[k] > 0)) e.push('base.' + k + ' 应为正数');
        if (!(E.rent[k] >= 0)) e.push('rent.' + k + ' 不应为负');
      });
      if (!(E.spouseExtra > 0 && E.spouseExtra < 1)) e.push('spouseExtra 应在 (0,1)');
      if (!(E.kidLiving > 0 && E.kidLiving < 1)) e.push('kidLiving 应在 (0,1)');
      if (!(E.upkeepRate > 0 && E.upkeepRate < 0.05)) e.push('upkeepRate 应在 (0,0.05)');
      var carKeys = ['car_a', 'car_b', 'car_c', 'car_d'], carLast = 0;
      carKeys.forEach(function (k) {
        var v = E.carUpkeep && E.carUpkeep[k];
        if (!(v > carLast)) e.push('carUpkeep.' + k + ' 应为正数且随车型递增');
        if (v > 0) carLast = v;
      });
      if (!(E.parents.married >= E.parents.single)) e.push('parents.married 不应低于 single');
      var NL0 = (ST.cfg.ranks && ST.cfg.ranks.count) || 14;
      if (!E.social || E.social.length !== NL0) e.push('social 应覆盖 lv0~lv' + (NL0 - 1) + ' 共 ' + NL0 + ' 档');
      var last = 0;
      (E.social || []).forEach(function (v) {
        if (!(v >= last)) e.push('social 应随职级递增');
        last = v;
      });
      if (!E.kidStage || !E.kidStage.length) e.push('kidStage 为空');
      if (!(E.inflation && E.inflation.rate > 0 && E.inflation.rate < 0.1)) e.push('inflation.rate 应在 (0,0.1)');
      if (!(E.inflation && E.inflation.cap >= 1)) e.push('inflation.cap 应不小于 1');
      if (E.inflation && E.inflation.regionRate) {
        ['T1', 'T2', 'T3'].forEach(function (k) {
          var v = E.inflation.regionRate[k];
          if (!(v > 0 && v <= 3)) e.push('inflation.regionRate.' + k + ' 应在 (0,3]');
        });
      }
      if (!(E.rankLiving >= 0 && E.rankLiving < 0.2)) e.push('rankLiving 应在 [0,0.2)');
      last = 0;
      (E.kidStage || []).forEach(function (k) {
        if (!(k.ageMax > last)) e.push('kidStage.ageMax 应递增');
        last = k.ageMax;
        if (!(k.cost > 0)) e.push('kidStage.' + k.key + '.cost 应为正数');
      });
      var Y = E.yearly || {};
      if (!(Y.newYearSocialMul >= 1)) e.push('yearly.newYearSocialMul 应不小于 1');
      if (!(Y.elderSick.chance > 0 && Y.elderSick.chance < 1)) e.push('elderSick.chance 应在 (0,1)');
      if (!(Y.elderSick.max >= Y.elderSick.min)) e.push('elderSick 金额区间反了');
      return e;
    }
  };

  /* 注册进清单（自检会遍历 MANIFEST）*/
  if (ST.cfg.MANIFEST) {
    ST.cfg.MANIFEST.push({ key: 'expense', name: '生活支出', src: '用户 m14808（规格 4.3 只有收入侧）' });
  }
  ST.cfg._check.expense = ST.cfg.expense._check;

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
