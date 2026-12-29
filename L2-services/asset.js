/* ============================================================================
 * L2-services / asset.js —— 资产操作：买房、买车、股票、非法所得、财产来源说明
 * _src: 3.1（资产三部分：现金/房产汽车/非法所得；可用于购买房产、汽车、疗养治病；
 *       来源不明收入与非法所得增长会抬高审查风险）
 *       3.5.2 决策表（受贿/越权：非法所得↑·资产↑·审查风险↑↑）
 * ----------------------------------------------------------------------------
 * 口径：
 *   · 现金沿用 s.money（salary/rest/family 都写它），本模块不另立现金字段。
 *   · 非法所得单列 s.asset.illegal；花钱先花干净的钱，不够才动它。
 *   · 动过的黑钱进「未申报」池（s.asset.laundered），年终按 10 万元一档加审查风险；
 *     买股票时黑钱换成了票，卖掉就变成干净现金 —— 这就是洗，所以卖多少记多少。
 *   · 股价是时间的确定性函数（sin 叠加），不消耗 RNG 状态，读档重绘不会漂。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var A = ST.svc.asset = {};
  var RP = ST.content.report;

  function cfg() { return (ST.cfg && ST.cfg.asset) || {}; }
  function wan(yuan) { return Math.round((yuan || 0) / 100) / 100; }        /* 元 → 万元，两位小数 */
  function yuan(w) { return Math.round((w || 0) * 10000); }

  /* ---------------------------------------------------------------- 状态 */

  A.init = function (s) {
    var a = s.asset = s.asset || {};
    if (typeof a.income !== 'number') a.income = 0;        /* 累计合法收入（元） */
    if (typeof a.illegal !== 'number') a.illegal = 0;      /* 非法所得（元） */
    if (typeof a.laundered !== 'number') a.laundered = 0;  /* 已洗白、未申报（元） */
    if (typeof a.spent !== 'number') a.spent = 0;          /* 累计生活支出（元，与 income 配对） */
    if (!Number.isFinite(a.providentFund)) a.providentFund = 0;
    if (!Number.isFinite(a.annuity)) a.annuity = 0;
    if (typeof a.favors !== 'number') a.favors = 0;        /* 欠下的人情（笔） */
    if (typeof a.favorY !== 'number') a.favorY = 0;        /* 最近一次「递话」的年份 */
    if (typeof a.line !== 'number') a.line = 0;            /* 上年度财产来源线（元） */
    if (a.house === undefined) a.house = null;
    if (a.car === undefined) a.car = null;
    if (!Array.isArray(a.loans)) a.loans = [];             /* 未还清的贷款（月供从这里扣） */
    if (typeof s.money !== 'number') s.money = 0;
    if (!a.stocks || typeof a.stocks !== 'object') a.stocks = {};
    if (typeof a.offY !== 'number') a.offY = 0;
    /* 违法所得送来的实物资产：和正常资产记在**同一本账**里（用户 2026-11-12）。
     * 现金那部分本来就在 a.illegal，能直接支用；房/车/股票在这里按真实条目入账，
     * 计入 A.value()/A.total()，年终财产来源说明才核得到，也会随行情增值。 */
    if (!Array.isArray(a.illicitProps)) a.illicitProps = [];   /* {kind,key,name,base,y,m} */
    if (typeof a.illicitStock !== 'number') a.illicitStock = 0; /* 违法股票的取得成本（元） */
    if (!Array.isArray(s.assetLog)) s.assetLog = [];       /* 资产往来流水（面板/年终读） */
    return a;
  };

  /* 合法收入入账（salary 发钱时调） */
  A.income = function (s, v) {
    var a = A.init(s);
    if (!(v > 0)) return a.income;
    a.income += Math.round(v);
    return a.income;
  };

  /* 资产流水统一入口：{y,m,kind,amount,note}，amount 带符号（入正出负；
   * 旧条目多为正数幅度，kind/note 标明方向）。工资/生活/休整/股票走这里，
   * 其余存量 push 点保持原样。 */
  A.log = function (s, kind, amount, note) {
    A.init(s);
    s.assetLog.push({ y: s.date ? s.date.y : 0, m: s.date ? s.date.m : 0,
      kind: kind, amount: Math.round(amount || 0), note: note || '' });
  };

  /* 生活支出累计（expense.payMonth 扣款时调）：累计与流水分开，
   * 流水由调用方按具体名目用 A.log 记（生活/休整各一条）。 */
  A.spend = function (s, v) {
    var a = A.init(s);
    if (!(v > 0)) return a.spent;
    a.spent += Math.round(v);
    return a.spent;
  };

  /* 非法所得入账（受贿/寻租事件结算时调） */
  A.addIllegal = function (s, v, note) {
    var a = A.init(s);
    v = Math.round(v || 0);
    if (!v) return a.illegal;
    a.illegal += v;
    if (s.assetLog) s.assetLog.push({ y: s.date.y, m: s.date.m, kind: 'illegal', amount: v, note: note || '' });
    return a.illegal;
  };

  /* 涉案/非法所得金额（元）——3.5.13（四）bribeByRank 接线（用户 m02086：
   * 金额要按职级分档，之前只有一张按 lv 递增的八档表， econ.bribeByRank 配了没人用）。
   * 四职级档：lv0-3 科员至科级 / lv4-5 处级 / lv6-7 厅级 / lv8+ 更高层级；
   * 档内按地区档 T1/T2/T3 取区间 [lo,hi]，在同一随机点 g 上取 lo+(hi-lo)*g
   * ——同一局面重绘不漂移，且 lo、hi 都随职级档严格递增，金额必随职级升；
   * 事件大小再乘 1.0 / 1.5 / 2.0。econ 缺席时退回旧八档表。 */
  A.corruptWan = function (s, size) {
    var f = (size >= 2 ? 2.0 : (size >= 1.5 ? 1.5 : 1.0));
    var lv = Math.max(0, s.lv || 0);
    var B = (ST.cfg.econ && ST.cfg.econ.amounts && ST.cfg.econ.amounts.bribeByRank) || null;
    if (B) {
      var key = lv <= 3 ? 'clerkToSection' : (lv <= 5 ? 'division' : (lv <= 7 ? 'bureau' : 'higher'));
      var region = (s.pay && s.pay.region) || 'T2';
      var rg = B[key] && (B[key][region] || B[key].T2);
      if (rg && rg.length === 2) {
        var idx = ((s.date && s.date.y) || 1) * 12 + ((s.date && s.date.m) || 1);
        var g = ST.svc.rng.at(ST.svc.rng.hash('cw|' + (s.seed != null ? s.seed : 1) + '|' + idx + '|' + region), 'cw').next();
        return yuan((rg[0] + (rg[1] - rg[0]) * g) * f);
      }
    }
    var L = cfg().corruptWan || [1];
    var i = Math.min(L.length - 1, lv);
    return yuan(L[i] * f);
  };

  /* ---------------------------------------------------------------- 盘点 */

  A.cash = function (s) { return Math.max(0, s.money || 0); };
  /* 玩家眼里的「现金」＝干净现金 + 违法所得的现金部分：后者直接计入、能花。
   * 引擎原本 canBuy / buyStock 就是 cash + illegal 口径，这里收成单一真源。 */
  A.totalCash = function (s) { return A.cash(s) + Math.max(0, A.init(s).illegal || 0); };

  /* 局种子相位：行情只随年月走时每局同月同价、涨跌节奏全同；
   * 相位由种子派生（0 是合法种子，!= null 判断），同局恒定、
   * 读档重绘不漂。缺种子回落 1。 */
  function seedPhase(s) {
    var seed = (s && s.seed != null ? s.seed : 1) >>> 0;
    return ((Math.imul(seed, 2654435761) >>> 0) / 4294967296) * 6.283185307;
  }

  /* 违法资产的行情因子：随年月确定性波动，不消耗 RNG、读档重绘不漂。
   * 房/车/股票统一按它估值 → 收来的东西会增值，身家与审查口径同步变动。 */
  A.illicitFactor = function (s) {
    var t = s.date ? ((s.date.y || 1) * 12 + (s.date.m || 1)) : 12;
    var ph = seedPhase(s);
    return 1 + 0.16 * Math.sin(t * 0.19 + ph) +
      0.05 * Math.sin(t * 0.07 + 1.3 + ph * 1.7);
  };
  A.illicitStockValue = function (s) {
    return Math.round((A.init(s).illicitStock || 0) * A.illicitFactor(s));
  };
  A.illicitPropValue = function (s) {
    var v = 0, f = A.illicitFactor(s);
    (A.init(s).illicitProps || []).forEach(function (p) { v += (p.base || 0) * f; });
    return Math.round(v);
  };
  A.illicitList = function (s) {
    var f = A.illicitFactor(s);
    return (A.init(s).illicitProps || []).map(function (p) {
      return { kind: p.kind, name: p.name, base: p.base, value: Math.round((p.base || 0) * f), y: p.y, m: p.m };
    });
  };

  /* 受贿 / 寻租「直接送资产」的入账口：送什么就真记什么，进同一本账。
   * 事件层以后把「送房 / 送车 / 送股票」调这里即可，不需要另建隔离账本。 */
  A.addIllicitProp = function (s, kind, key) {
    var def = defOf(kind, key);
    if (!def) return null;
    var rec = {
      kind: kind, key: key, name: def.name,
      base: yuan(A.priceWanOf(s, kind, def)),
      y: s.date ? s.date.y : 0, m: s.date ? s.date.m : 0
    };
    A.init(s).illicitProps.push(rec);
    if (s.assetLog) s.assetLog.push({
      y: rec.y, m: rec.m, kind: 'illicit-prop', amount: rec.base,
      note: '有人送了' + def.name + '（折价 ' + wan(rec.base) + ' 万元）'
    });
    return rec;
  };
  A.addIllicitStock = function (s, amount) {
    var a = A.init(s);
    var v = Math.max(0, Math.round(amount || 0));
    a.illicitStock = (a.illicitStock || 0) + v;
    if (s.assetLog) s.assetLog.push({
      y: s.date ? s.date.y : 0, m: s.date ? s.date.m : 0,
      kind: 'illicit-stock', amount: v,
      note: '有人代持了 ' + wan(v) + ' 万元的股票'
    });
    return a.illicitStock;
  };

  /* 涉腐事件结算：把一笔贿款按「现金 / 房 / 车 / 代持股票」真实入账（用户 2026-11-13 要求）。
   * 关键约束：**总价值≈原金额**，送的实物按配置标价从贿款里扣，不凭空放大身家，
   * 否则年终财产来源说明的审查平衡会被冲垮。按 seed + 年月做确定性分流，
   * 用独立 rng 流（不消耗主序列），读档重绘不漂。 */
  A.grantBribe = function (s, amount, note) {
    var v = Math.max(0, Math.round(amount || 0));
    if (!v) return null;
    var t = (s.date ? (s.date.y || 1) * 12 + (s.date.m || 1) : 12);
    var g = (ST.svc.rng && ST.svc.rng.at && ST.svc.rng.hash)
      ? ST.svc.rng.at(ST.svc.rng.hash('bribe|' + (s.seed != null ? s.seed : 1) + '|' + t + '|' + v), 'bribe').next()
      : 0.5;
    var out = { cash: 0, props: [], stock: 0, note: note || '事件结算' };
    var tag = note || '事件结算';

    /* 现金留 25%~45%，其余买成实物：先房后车，只送预算买得起的档，剩下折成代持股票 */
    out.cash = Math.round(v * (0.25 + 0.20 * g));
    var rest = v - out.cash;
    if (out.cash > 0) A.addIllegal(s, out.cash, tag + '·现金');

    function affordable(kind, budget) {
      var list = cfg()[kind] || [], best = null, bestP = 0;
      list.forEach(function (def) {
        var p = yuan(A.priceWanOf(s, kind, def));
        if (p <= budget && p > bestP) { best = def; bestP = p; }
      });
      return best ? { def: best, price: bestP } : null;
    }
    ['house', 'car'].forEach(function (kind) {
      var pick = affordable(kind, rest);
      if (!pick) return;
      var rec = A.addIllicitProp(s, kind, pick.def.key);
      if (rec) { out.props.push(rec); rest -= pick.price; }
    });
    if (rest > 0) { out.stock = rest; A.addIllicitStock(s, rest); }

    if (s.assetLog) s.assetLog.push({
      y: s.date ? s.date.y : 0, m: s.date ? s.date.m : 0, kind: 'bribe', amount: v,
      note: '收下好处：现金 ' + wan(out.cash) + ' 万' +
        (out.props.length ? '，' + out.props.map(function (p) { return p.name; }).join('、') : '') +
        (out.stock ? '，代持股票 ' + wan(out.stock) + ' 万' : '')
    });
    return out;
  };

  /* ---- 变现：收来的东西能换成钱。换钱就进未申报池(markDirty)，年终审查要说明 ---- */
  A.sellIllicitStock = function (s) {
    if (s.over) return { ok: false, msg: '本局已结束。' };
    var a = A.init(s);
    var gross = A.illicitStockValue(s);
    if (!(gross > 0)) return { ok: false, msg: '没有代持的股票可变现。' };
    a.illicitStock = 0;
    s.money = A.cash(s) + gross;
    markDirty(s, gross);
    if (s.assetLog) s.assetLog.push({
      y: s.date.y, m: s.date.m, kind: 'illicit-stock-sell', amount: gross,
      note: '代持股票变现 ' + wan(gross) + ' 万，来路要说明'
    });
    return { ok: true, gross: gross, msg: '代持股票变现 ' + wan(gross) + ' 万，钱进了现金，来路待说明。' };
  };

  A.sellIllicitProp = function (s, index) {
    if (s.over) return { ok: false, msg: '本局已结束。' };
    var a = A.init(s);
    var list = A.illicitList(s);
    if (!(index >= 0) || index >= list.length) return { ok: false, msg: '没有这件违规资产。' };
    var p = list[index];
    a.illicitProps.splice(index, 1);
    s.money = A.cash(s) + p.value;
    markDirty(s, p.value);
    if (s.assetLog) s.assetLog.push({
      y: s.date.y, m: s.date.m, kind: 'illicit-prop-sell', amount: p.value,
      note: p.name + '变现 ' + wan(p.value) + ' 万，来路要说明'
    });
    return { ok: true, gross: p.value, msg: p.name + '变现 ' + wan(p.value) + ' 万，来路待说明。' };
  };

  /* 正常房/车出售：按当前配置价原价变现（不赚不亏，堵住买卖套利）；有贷款未清不许卖 */
  A.sellProp = function (s, kind) {
    if (s.over) return { ok: false, msg: '本局已结束。' };
    var a = A.init(s);
    var key = kind === 'house' ? a.house : (kind === 'car' ? a.car : null);
    var def = key ? defOf(kind, key) : null;
    if (!def) return { ok: false, msg: '名下没有这件资产。' };
    var loan = (a.loans || []).filter(function (l) { return l.kind === kind && l.owed > 0; })[0];
    if (loan) return { ok: false, msg: '贷款还没还清，先还完再卖。' };
    var gross = A.propertyValue(s, kind);
    if (kind === 'house') a.house = null; else a.car = null;
    if (a.propertyBasis) delete a.propertyBasis[kind];
    s.money = A.cash(s) + gross;
    if (s.assetLog) s.assetLog.push({
      y: s.date.y, m: s.date.m, kind: 'prop-sell', amount: gross,
      note: '卖掉' + def.name + '，得款 ' + wan(gross) + ' 万'
    });
    return { ok: true, gross: gross, msg: '卖掉' + def.name + '，得款 ' + wan(gross) + ' 万。' };
  };

  function defOf(kind, key) {
    var L = cfg()[kind] || [];
    for (var i = 0; i < L.length; i++) if (L[i].key === key) return L[i];
    return null;
  }
  A.defOf = defOf;

  A.houseDef = function (s) { var a = A.init(s); return a.house ? defOf('house', a.house) : null; };
  A.carDef = function (s) { var a = A.init(s); return a.car ? defOf('car', a.car) : null; };
  /* 已购房产留在购买地区；换工作地点不会自动换房或凭空改变房价。 */
  A.propertyValue = function (s, kind) {
    var a = A.init(s), def = kind === 'house' ? A.houseDef(s) : A.carDef(s);
    if (!def) return 0;
    var basis = a.propertyBasis && a.propertyBasis[kind];
    return basis && basis.key === def.key ? basis.price : yuan(A.priceWanOf(s, kind, def));
  };

  /* 退赃按取得本金抵扣，实物按当前估值实际收缴。强制追缴仅取明确非法资产；
   * 主动退赃可用现有现金补还已花掉/转换的本金，不负造现金或重复追缴。 */
  A.restitute = function (s, principal, voluntary) {
    var a = A.init(s);
    a.recoveredPrincipal = Math.max(0, a.recoveredPrincipal || 0);
    var left = Math.max(0, Math.round(principal) - a.recoveredPrincipal);
    var credited = 0, value = 0;
    function take(n, actual) { left -= n; credited += n; value += actual; }
    var cash = Math.min(left, Math.max(0, a.illegal));
    a.illegal -= cash; take(cash, cash);
    a.illicitProps = a.illicitProps.filter(function (p) {
      if (!(p.base > 0) || p.base > left) return true;
      take(p.base, Math.round(p.base * A.illicitFactor(s)));
      return false;
    });
    var stock = Math.min(left, a.illicitStock);
    a.illicitStock -= stock; take(stock, Math.round(stock * A.illicitFactor(s)));
    if (voluntary && left > 0) {
      var repayment = Math.min(left, A.cash(s));
      s.money -= repayment; take(repayment, repayment);
    }
    a.recoveredPrincipal += credited;
    if (credited) s.assetLog.push({ y: s.date.y, m: s.date.m, kind: 'restitution',
      amount: value, principal: credited, note: voluntary ? '主动退赃及补还本金' : '依法追缴明确非法资产' });
    return { voluntary: !!voluntary, principal: credited, value: value,
      totalPrincipal: a.recoveredPrincipal, outstanding: left };
  };

  /* 股价：基准价 × 两段正弦叠加，按「开局至今第几个月」推，确定性 */
  A.priceOf = function (s, code) {
    var C = cfg().stock || {};
    var base = (C.base && C.base[code]) || 10;
    var idx = ((s.date.y || 1) - 1) * 12 + ((s.date.m || 1) - 1);
    var ph = ((code.charCodeAt(0) * 7 + (code.charCodeAt(code.length - 1) || 0) * 13) % 6.283) +
      seedPhase(s);
    var amp = C.amp || 0.4;
    var v = 1 + amp * Math.sin(idx * 0.9 + ph) + amp * 0.45 * Math.sin(idx * 0.31 + ph * 1.7);
    if (v < 0.35) v = 0.35;
    return Math.round(base * v * 100) / 100;
  };

  /* 这套房／这辆车在「你现在这个地方」值多少钱（万元，一位小数）
   * 用户 m15064：标价是县直 T2 的口径，换到省会或乡镇不能还是那个数。
   * 车价不乘地区系数（车是行价），房子按 层级 × 经济档 缩放。 */
  A.priceWanOf = function (s, kind, def) {
    if (!def) return 0;
    var C = cfg();
    var pc = C.priceCoef || {};
    if (kind === 'car') return Math.round(def.priceWan * 10) / 10;
    var band = (s.post && s.post.band) || 'county';
    /* 中央薪不乘地区经济系数（salary.centralNoRegionCoef），房价同样不乘——
     * 中央单位多在北京、不存在「欠发达地区中央机关」这种组合，
     * 否则最贵房会突破「当地月薪×2.5×120」的锚（中央月薪 8000 → 封顶 240 万）。
     * M0 1c：band 已 national→central，此判断现真正命中（1a 遗留 bug 收口）。 */
    var tier = (band === 'central') ? 'T2' : ((s.pay && s.pay.region) || 'T2');
    var k = ((pc.band && pc.band[band]) || 1) * ((pc.tier && pc.tier[tier]) || 1);
    return Math.round(def.priceWan * k * 10) / 10;
  };

  /* 上月价（算涨跌用） */
  A.prevPriceOf = function (s, code) {
    var m = (s.date.m || 1) - 1, y = s.date.y || 1;
    if (m < 1) { m = 12; y -= 1; }
    /* 种子必须透传：上月价与本月价同相位，涨跌才只反映月份差。 */
    return A.priceOf({ date: { y: y, m: m }, seed: s.seed }, code);
  };

  /* 行情表：每只票的现价、涨跌、持有股数、市值 */
  A.market = function (s) {
    var a = A.init(s), C = cfg().stock || {}, out = [];
    var lot = C.lot || 1000;
    (C.list || []).forEach(function (x) {
      var price = A.priceOf(s, x.code);
      var prev = A.prevPriceOf(s, x.code);
      var h = a.stocks[x.code] || { qty: 0, cost: 0, dirty: 0 };
      out.push({
        code: x.code, name: x.name,
        price: price, prev: prev,
        chg: prev > 0 ? Math.round((price / prev - 1) * 1000) / 10 : 0,
        qty: h.qty || 0,
        /* 市值不取整：qty×price 原始乘积（取整在 A.value/detail
         * 聚合处），否则 5000×10.87 这类浮点尘埃让市值与
         * qty×price 对不上账。成交 gross/cost 仍各自取整。 */
        value: (h.qty || 0) * price,
        cost: h.cost || 0,
        dirty: h.dirty || 0,
        lotCost: Math.round(price * lot)
      });
    });
    return out;
  };

  /* 房产/汽车/股票 的市值合计（不算现金与非法所得的现金部分）。
   * 违规送来的房/车/股票也在这里按行情估值 → 计入身家 → 年终审查核得到。 */
  A.value = function (s) {
    var a = A.init(s), v = 0, hd = A.houseDef(s), cd = A.carDef(s);
    if (hd) v += A.propertyValue(s, 'house');
    if (cd) v += A.propertyValue(s, 'car');
    A.market(s).forEach(function (m) { v += m.value; });
    v += A.illicitPropValue(s) + A.illicitStockValue(s);
    return Math.round(v);
  };

  /* 全部身家（现金含违法所得 + 市值 + 专项账户 － 贷款余额）*/
  A.total = function (s) {
    var a = A.init(s);
    return A.totalCash(s) + A.value(s) + a.providentFund + a.annuity - A.debt(s);
  };

  A.detail = function (s) {
    var a = A.init(s), hd = A.houseDef(s), cd = A.carDef(s);
    var stockVal = 0;
    A.market(s).forEach(function (m) { stockVal += m.value; });
    var debt = A.debt(s);
    return {
      cash: A.cash(s),                 /* 干净现金（支付时先花它） */
      totalCash: A.totalCash(s),       /* 玩家看到的总现金：干净现金 + 违法所得 */
      illegal: a.illegal,              /* 其中：违法所得（已计入 totalCash） */
      house: hd, car: cd,
      houseVal: hd ? A.propertyValue(s, 'house') : 0,
      carVal: cd ? A.propertyValue(s, 'car') : 0,
      providentFund: a.providentFund, annuity: a.annuity,
      stockVal: Math.round(stockVal),
      illicitProps: A.illicitList(s),
      illicitPropVal: A.illicitPropValue(s),
      illicitStock: A.illicitStockValue(s),
      debt: debt,
      loans: (a.loans || []).slice(),
      monthlyDue: A.monthlyDue(s),
      total: A.total(s),
      income: a.income,
      spent: a.spent,
      line: a.line || A.lineOf(s)
    };
  };

  /* 财产来源线（上年度核过就用核过的，没核过按累计收入先估一条） */
  A.lineOf = function (s) {
    var a = A.init(s), C = cfg().incomeLine || {};
    var ratio = C.ratio || 1.6, baseWan = C.baseWan || 5;
    return a.line > 0 ? a.line : Math.round((a.income || 0) * ratio + yuan(baseWan));
  };

  /* 提取公积金 (m01890)：允许在购买房产时优先使用公积金账户资金 */
  A.extractProvidentFund = function (s, amount) {
    var a = A.init(s);
    if (!Number.isFinite(amount) || amount <= 0 || s.over) return 0;
    var extracted = Math.min(a.providentFund, Math.round(amount));
    a.providentFund -= extracted;
    return extracted;
  };

  /* ---------------------------------------------------------------- 付款 */

  /* 先干净钱、后黑钱；不够返回 null */
  function pay(s, amount) {
    var a = A.init(s);
    var left = Math.round(amount || 0);
    var out = { cash: 0, illegal: 0, total: left };
    var c = A.cash(s);
    var fromCash = Math.min(c, left);
    s.money = c - fromCash;
    left -= fromCash;
    out.cash = fromCash;
    if (left > 0) {
      var fromBad = Math.min(a.illegal, left);
      a.illegal -= fromBad;
      left -= fromBad;
      out.illegal = fromBad;
    }
    if (left > 0) {                       /* 钱不够：把钱退回去 */
      s.money = c;
      a.illegal += out.illegal;
      return null;
    }
    return out;
  }

  /* 花了黑钱 → 进未申报池 */
  function markDirty(s, amount) {
    var a = A.init(s);
    if (!(amount > 0)) return;
    a.laundered += Math.round(amount);
  }

  /* 家业统一付款口（2026-12-29 双向联动审计）：面板总现金＝干净
   * 现金+非法所得且可直接支用，生活支出/月供/家庭维护/休整此前
   * 只认 s.money，账上有黑钱也判欠账/逾期/手头不够，与面板打架。
   * 先干净后黑钱，动黑钱进未申报池；partial 时能付多少付多少
   * （生活支出/月供的欠账语义），否则不够全额退回返回 null。
   * 返回 {paid,cash,illegal,short}；流水/累计支出由调用方按名目记，
   * 避免与既有 spend/log 双记。 */
  A.payCash = function (s, amount, partial) {
    var a = A.init(s);
    var want = Math.max(0, Math.round(amount || 0));
    if (!want) return { paid: 0, cash: 0, illegal: 0, short: 0 };
    var have = A.totalCash(s);
    if (!partial && have < want) return null;
    var paid = Math.min(have, want);
    var fromCash = Math.min(A.cash(s), paid);
    var fromBad = paid - fromCash;
    s.money = A.cash(s) - fromCash;
    if (fromBad > 0) { a.illegal -= fromBad; markDirty(s, fromBad); }
    return { paid: paid, cash: fromCash, illegal: fromBad,
      short: want - paid };
  };
  /* 干净现金入账（事件家业收入/变现等）：进 s.money 与流水，
   * 不冒充合法工资收入累计（a.income 只记 salary 口径）。 */
  A.addCash = function (s, amount, note) {
    A.init(s);
    var v = Math.round(amount || 0);
    if (!v) return A.cash(s);
    s.money = A.cash(s) + v;
    if (s.assetLog) s.assetLog.push({ y: s.date ? s.date.y : 0,
      m: s.date ? s.date.m : 0, kind: 'cash', amount: v,
      note: note || '' });
    return s.money;
  };

  /* ---------------------------------------------------------------- 贷款 */
  /* 口径（用户 m13901）：买房买车不必全款，首付三成、房最长十年、车最长三年。
   * 等额本息；月供在每月发薪后自动扣（engine 调 A.payMonth）；
   * 扣不出来记一次逾期，连逾期 overdueLimit 次东西被收走。 */

  function loanCfg(kind) {
    var C = cfg().loan || {};
    return C[kind] || null;
  }

  /* 可选的贷款年限（面板上直接列成按钮） */
  A.loanYears = function (kind) {
    var C = loanCfg(kind);
    return (C && C.years) ? C.years.slice() : [];
  };

  /* 试算：首付、贷款额、月供、总利息 */
  A.quote = function (s, kind, key, years) {
    var def = defOf(kind, key);
    var C = loanCfg(kind);
    var nYears = Math.round(years || 0);
    if (!def || !C || !(nYears > 0)) return null;
    if (C.years && C.years.indexOf(nYears) < 0) return null;
    var n = nYears * 12;
    var price = yuan(A.priceWanOf(s, kind, def));
    var down = Math.round(price * (C.down || 0.3));
    var principal = price - down;
    var i = (C.rate || 0) / 12;
    var monthly = i > 0
      ? Math.round(principal * i / (1 - Math.pow(1 + i, -n)))
      : Math.round(principal / n);
    return {
      kind: kind, key: key, def: def, years: nYears, months: n,
      price: price, down: down, principal: principal, rate: C.rate || 0,
      monthly: monthly, payTotal: monthly * n,
      interest: monthly * n - principal,
      totalPay: monthly * n + down
    };
  };

  /* 未还清的贷款余额合计 / 每月要还多少 */
  A.debt = function (s) {
    var a = A.init(s), v = 0;
    (a.loans || []).forEach(function (l) { if (l && l.owed > 0) v += l.owed; });
    return v;
  };

  A.monthlyDue = function (s) {
    var a = A.init(s), v = 0;
    (a.loans || []).forEach(function (l) { if (l && l.owed > 0) v += (l.pay || 0); });
    return v;
  };

  /* 每月还款（在发薪之后调，扣的是刚发的钱）。
   * 返回 { due, paid, overdue, cleared, repossessed }，日志只在异常时写。 */
  A.payMonth = function (s, log) {
    var a = A.init(s), C = cfg().loan || {};
    var out = { due: 0, paid: 0, overdue: 0, cleared: 0, repossessed: 0 };
    if (!a.loans || !a.loans.length) return out;
    var push = function (t) { if (log && log.push) log.push(t); };
    var keep = [];

    a.loans.forEach(function (l) {
      if (!l || !(l.owed > 0)) return;
      var iRate = (l.rate || 0) / 12;
      var interest = Math.round(l.owed * iRate);
      var due = Math.min(l.pay || 0, l.owed + interest);
      out.due += due;
      /* 月供与面板总现金同口径：干净钱不够时动非法所得（进未申报池），
       * 不再账上有钱还判逾期。 */
      var cash = A.totalCash(s);

      if (cash >= due) {
        A.payCash(s, due);
        l.owed = l.owed + interest - due;         /* 先息后本 */
        l.paidSum = (l.paidSum || 0) + due;
        l.interestSum = (l.interestSum || 0) + interest;
        l.overdue = 0;
        out.paid += due;
        A.spend(s, interest);                    /* 本金转成资产净值，利息才是支出 */
        if (l.owed <= 0) {
          l.owed = 0;
          out.cleared++;
          push(RP.loanCleared(l.kind, l.name, wan(l.interestSum || 0)));
          if (s.assetLog) s.assetLog.push({ y: s.date.y, m: s.date.m, kind: 'loan-done', amount: 0, note: l.name + ' 的贷款还清' });
        } else {
          keep.push(l);
        }
      } else {
        /* 逾期：账上的钱先被划走（算利息和罚息），本金不动 */
        A.payCash(s, cash, true);
        A.spend(s, cash);
        l.overdue = (l.overdue || 0) + 1;
        out.overdue++;
        /* 催收上门，单位会听见：口碑掉、审查风险涨 */
        if (C.overdueRep && ST.model && ST.model.addAttr) ST.model.addAttr(s, 'rep', -C.overdueRep);
        if (C.overdueRisk) {
          /* 贷款逾期被催收＝作风类（m17568 性质记账） */
          if (ST.svc.punish && ST.svc.punish.tagRisk) ST.svc.punish.tagRisk(s, C.overdueRisk, 'style');
          else s.reviewRisk = Math.min(100, (s.reviewRisk || 0) + C.overdueRisk);
        }
        if (s.assetLog) s.assetLog.push({ y: s.date.y, m: s.date.m, kind: 'loan-overdue', amount: cash, note: l.name + ' 月供逾期（第 ' + l.overdue + ' 次）' });
        if (l.overdue >= (C.overdueLimit || 3)) {
          /* 收走 */
          if (l.kind === 'house') { if (a.house === l.key) a.house = null; }
          else { if (a.car === l.key) a.car = null; }
          if (a.propertyBasis) delete a.propertyBasis[l.kind];
          out.repossessed++;
          push(RP.loanRepossessed(l.name, l.overdue, l.kind));
          if (s.assetLog) s.assetLog.push({ y: s.date.y, m: s.date.m, kind: 'loan-seize', amount: 0, note: l.name + ' 被收走' });
          return;                                   /* 不再 keep，贷款注销 */
        }
        push(RP.loanOverdue(l.name, l.overdue,
          (C.overdueLimit || 3) - l.overdue > 0 ? '，再拖 ' + ((C.overdueLimit || 3) - l.overdue) + ' 次东西就保不住了' : ''));
        keep.push(l);
      }
    });

    a.loans = keep;
    return out;
  };

  /* ---------------------------------------------------------------- 买房买车 */

  A.canBuy = function (s, kind, key, years) {
    var a = A.init(s);
    if (s.over) return { ok: false, msg: '本局已结束。' };
    var def = defOf(kind, key);
    if (!def) return { ok: false, msg: '没有这件东西。' };
    if (kind === 'house' && a.house) return { ok: false, msg: '已经有房了。' };
    if (kind === 'car' && a.car) return { ok: false, msg: '已经有车了。' };

    var fund = kind === 'house' ? a.providentFund : 0;
    var have = A.totalCash(s) + fund;
    var q = years ? A.quote(s, kind, key, years) : null;

    /* 贷款：只看首付够不够 */
    if (years) {
      if (!q) return { ok: false, msg: '这个贷款年限不合适。' };
      if (have < q.down) {
        return { ok: false, msg: '首付不够：' + def.name + '首付要 ' + wan(q.down) + ' 万元，账上只有 ' + wan(have) + ' 万元。' };
      }
      return { ok: true, def: def, need: q.down, mode: 'loan', quote: q, fromFund: Math.min(fund, q.down) };
    }

    var pw = A.priceWanOf(s, kind, def);
    var need = yuan(pw);
    if (have < need) {
      /* 全款不够时，顺带报出首付门槛（月供压力由界面另一行说明，避免两处口径打架）*/
      var hint = '';
      var q5 = A.quote(s, kind, key, (A.loanYears(kind)[0] || 0));
      if (q5) {
        hint = have >= q5.down
          ? '；三成首付 ' + wan(q5.down) + ' 万元就行。'
          : '；三成首付要 ' + wan(q5.down) + ' 万元，还差 ' + wan(q5.down - have) + ' 万元。';
      }
      return { ok: false, msg: '全款不够：' + def.name + '要 ' + pw + ' 万元，账上只有 ' + wan(have) + ' 万元' + hint };
    }
    return { ok: true, def: def, need: need, mode: 'cash', fromFund: Math.min(fund, need) };
  };

  A.buy = function (s, kind, key, years) {
    var a = A.init(s);
    var chk = A.canBuy(s, kind, key, years);
    if (!chk.ok) return chk;
    var def = chk.def, need = chk.need, q = chk.quote || null;
    var fromFund = chk.fromFund || 0;
    var use = pay(s, need - fromFund);
    if (!use) return { ok: false, msg: years ? '首付不够。' : '钱不够。' };
    A.extractProvidentFund(s, fromFund);
    if (use.illegal > 0) markDirty(s, use.illegal);

    if (kind === 'house') a.house = def.key; else a.car = def.key;
    a.propertyBasis = a.propertyBasis || {};
    a.propertyBasis[kind] = { key: def.key, price: q ? q.price : need, band: s.post.band,
      region: s.pay && s.pay.region, y: s.date.y, m: s.date.m };

    /* 贷款入账 */
    if (q) {
      a.loans.push({
        id: kind + '-' + def.key + '-' + (s.date ? s.date.y + '' + s.date.m : '0'),
        kind: kind, key: def.key, name: def.name,
        principal: q.principal, owed: q.principal,
        rate: q.rate, pay: q.monthly, months: q.months,
        paidSum: 0, interestSum: 0, overdue: 0,
        fromY: s.date ? s.date.y : 0, fromM: s.date ? s.date.m : 0
      });
      if (s.assetLog) s.assetLog.push({
        y: s.date.y, m: s.date.m, kind: 'loan',
        amount: q.principal,
        note: def.name + '：首付 ' + wan(q.down) + ' 万，贷 ' + wan(q.principal) + ' 万，月供 ' + q.monthly + ' 元'
      });
    }

    /* 口径联动：口碑、审查风险、家属感情 */
    if (def.rep && ST.model && ST.model.addAttr) ST.model.addAttr(s, 'rep', def.rep);
    if (def.risk) {
      /* 豪宅好车＝作风类（m17568 性质记账） */
      if (ST.svc.punish && ST.svc.punish.tagRisk) ST.svc.punish.tagRisk(s, def.risk, 'style');
      else s.reviewRisk = Math.min(100, (s.reviewRisk || 0) + def.risk);
    }
    var fam = ST.svc.family;
    if (fam && fam.init && def.love) {
      var f = fam.init(s);
      if (f.married) {
        f.love = Math.min(100, (f.love || 0) + def.love);
        if (s.familyLog) s.familyLog.push(RP.giftBought(def.name, def.love));
      }
    }
    return {
      ok: true, def: def, cost: need, price: q ? q.price : need,
      fromCash: use.cash, fromIllegal: use.illegal, fromFund: fromFund,
      loan: q, monthly: q ? q.monthly : 0,
      msg: q
        ? ('置办了' + def.name + '（首付 ' + wan(q.down) + ' 万元，贷款 ' + wan(q.principal) +
           ' 万元，月供 ' + q.monthly + ' 元，' + q.years + ' 年）')
        : ('置办了' + def.name + '（' + A.priceWanOf(s, kind, def) + ' 万元）')
    };
  };

  /* ---------------------------------------------------------------- 股票 */

  A.canTrade = function (s, code) {
    if (s.over) return { ok: false, msg: '本局已结束。' };
    var C = cfg().stock || {};
    var found = null;
    (C.list || []).forEach(function (x) { if (x.code === code) found = x; });
    if (!found) return { ok: false, msg: '没有这只票。' };
    return { ok: true, item: found, lot: C.lot || 1000 };
  };

  A.buyStock = function (s, code, lots) {
    var a = A.init(s);
    if (lots == null) lots = 1;
    if (!Number.isFinite(lots) || !Number.isInteger(lots) || lots <= 0)
      return { ok: false, msg: '请输入正整数手数。' };
    var chk = A.canTrade(s, code);
    if (!chk.ok) return chk;
    var price = A.priceOf(s, code);
    var qty = lots * chk.lot;
    var cost = Math.round(price * qty);
    if (A.totalCash(s) < cost) {
      return { ok: false, msg: '钱不够：' + lots + ' 手要 ' + wan(cost) + ' 万元。' };
    }
    var use = pay(s, cost);
    if (!use) return { ok: false, msg: '钱不够。' };
    if (use.illegal > 0) markDirty(s, use.illegal);

    var h = a.stocks[code] || { qty: 0, cost: 0, dirty: 0 };
    h.qty = (h.qty || 0) + qty;
    h.cost = (h.cost || 0) + cost;
    h.dirty = (h.dirty || 0) + use.illegal;          /* 这笔持仓里有多少是黑钱买的 */
    a.stocks[code] = h;
    A.log(s, 'stock-buy', -cost, '买入' + chk.item.name + ' ' + qty + ' 股');
    return { ok: true, code: code, qty: qty, cost: cost, price: price, fromIllegal: use.illegal,
      msg: '买入' + chk.item.name + ' ' + qty + ' 股' };
  };

  A.sellStock = function (s, code, lots) {
    var a = A.init(s);
    if (!Number.isFinite(lots) || !Number.isInteger(lots) || lots <= 0)
      return { ok: false, msg: '请输入正整数手数。' };
    var chk = A.canTrade(s, code);
    if (!chk.ok) return chk;
    var h = a.stocks[code];
    if (!h || !h.qty) return { ok: false, msg: '手上没有这只票。' };
    var all = (chk.lot <= 0) ? h.qty : Math.min(h.qty, (lots || 0) * chk.lot);
    var qty = Math.max(0, Math.round(all));
    if (!qty) return { ok: false, msg: '至少卖一手。' };
    var price = A.priceOf(s, code);
    var gross = Math.round(price * qty);
    var dirtyOut = Math.round((h.dirty || 0) * (qty / h.qty));
    var costOut = Math.round((h.cost || 0) * (qty / h.qty));

    h.qty -= qty;
    h.dirty = Math.max(0, (h.dirty || 0) - dirtyOut);
    h.cost = Math.max(0, (h.cost || 0) - costOut);
    if (!h.qty) { delete a.stocks[code]; }

    s.money = A.cash(s) + gross;                      /* 卖票的钱是干净现金 */
    if (dirtyOut > 0) markDirty(s, dirtyOut);         /* 黑钱换过票，仍然要说明来路 */
    A.log(s, 'stock-sell', gross, '卖出' + chk.item.name + ' ' + qty + ' 股（' +
      (gross - costOut >= 0 ? '赚 ' : '亏 ') + Math.abs(gross - costOut) + ' 元）');
    return {
      ok: true, code: code, qty: qty, price: price, gross: gross,
      profit: gross - costOut, dirty: dirtyOut,
      msg: '卖出' + chk.item.name + ' ' + qty + ' 股，得款 ' + wan(gross) + ' 万元'
    };
  };

  /* ---- 「递话」的票：市价八折、五手，只能动黑钱，一年最多一次 ---- */
  A.offer = function (s) {
    if (s.over) return null;
    var a = A.init(s), C = cfg().stock || {};
    if (!(a.illegal > 0)) return null;
    if (a.offY === s.date.y) return null;             /* 一年只递一次话 */
    var lot = C.lot || 1000, lots = C.favorLots || 5;
    var list = C.list || [];
    if (!list.length) return null;
    var i = (s.date.y + s.date.m) % list.length;
    var code = list[i].code;
    var price = Math.round(A.priceOf(s, code) * (C.favorPrice || 0.8) * 100) / 100;
    var cost = Math.round(price * lots * lot);
    if (a.illegal < cost) return null;
    return {
      code: code, name: list[i].name, price: price, lots: lots, qty: lots * lot, cost: cost,
      text: '有人递话：' + list[i].name + '这只票，可以按市价的八折转给你 ' + lots + ' 手，钱你自己想办法。'
    };
  };

  A.takeOffer = function (s) {
    var a = A.init(s), off = A.offer(s);
    if (!off) return { ok: false, msg: '没有这样的事。' };
    a.illegal -= off.cost;
    var h = a.stocks[off.code] || { qty: 0, cost: 0, dirty: 0 };
    h.qty = (h.qty || 0) + off.qty;
    h.cost = (h.cost || 0) + off.cost;
    h.dirty = (h.dirty || 0) + off.cost;               /* 全是黑钱 */
    a.stocks[off.code] = h;
    A.log(s, 'stock-buy', -off.cost, '低价接股 ' + off.name + ' ' + off.qty + ' 股');
    a.favors += 1;
    a.offY = s.date.y;
    /* 低价接股（人情）＝廉政类（m17568 性质记账） */
    ST.model.addAttr(s, 'risk', 12);
    if (ST.svc.punish && ST.svc.punish.tagRisk) ST.svc.punish.tagRisk(s, 12, 'integrity', {
      uid: 'stock-favor:' + s.date.y + ':' + s.date.m + ':' + a.favors,
      amount: Math.max(0, Math.round(A.priceOf(s, off.code) * off.qty) - off.cost),
      points: 12, proven: true, mitigable: false, note: '接受利益相关人的低价股票'
    });
    else s.reviewRisk = Math.min(100, (s.reviewRisk || 0) + 12);
    return { ok: true, offer: off, msg: '接了 ' + off.qty + ' 股' + off.name + '，市价八折。这个人情记下了。' };
  };

  /* ---------------------------------------------------------------- 年终 */

  /* 财产来源说明：超线要写说明，动过黑钱要解释（3.1） */
  A.yearEnd = function (s, log) {
    var a = A.init(s), C = cfg(), out = { risk: 0, notes: [] };
    var push = function (t) { out.notes.push(t); if (log && log.push) log.push(t); };

    /* ① 洗白的部分：每 10 万元一档 */
    var launderWan = Math.floor((a.laundered || 0) / yuan(10));
    if (launderWan > 0) {
      var r1 = launderWan * (C.stock.launderRisk || 6);
      r1 = Math.min(30, r1);
      /* 洗白黑钱＝廉政类（m17568 性质记账） */
      ST.model.addAttr(s, 'risk', 12);
      if (ST.svc.punish && ST.svc.punish.tagRisk) ST.svc.punish.tagRisk(s, r1, 'integrity', {
        uid: 'launder:' + s.date.y, points: Math.max(12, r1), proven: true,
        mitigable: false, note: '把非法资金伪装成投资所得'
      });
      else s.reviewRisk = Math.min(100, (s.reviewRisk || 0) + r1);
      out.risk += r1;
      push(RP.launderNoted(r1));
      a.laundered = 0;
    }

    /* ② 财产来源说明：身家超过「累计合法收入×倍数 + 基数」 */
    var line = Math.round((a.income || 0) * (C.incomeLine.ratio || 1.6) + yuan(C.incomeLine.baseWan || 5));
    a.line = line;
    var tot = A.total(s);
    out.total = tot;
    out.line = line;
    if (tot > line) {
      var over = tot - line;
      var add = Math.round(over / yuan(20) * (C.incomeLine.perWan || 3));
      add = Math.max(C.incomeLine.riskMin || 3, Math.min(C.incomeLine.riskMax || 15, add));
      /* 财产来源说明＝廉政类（m17568 性质记账） */
      if (ST.svc.punish && ST.svc.punish.tagRisk) ST.svc.punish.tagRisk(s, add, 'integrity');
      else s.reviewRisk = Math.min(100, (s.reviewRisk || 0) + add);
      out.risk += add;
      out.over = over;
      push(RP.incomeLineExceeded(wan(tot), wan(line), add));
    }

    /* ③ 家里有人问起那笔钱 */
    if (a.illegal > 0 && !out.illegalNoted) {
      out.illegalNoted = true;
      if (log && log.push) log.push(RP.illegalPressed());
    }
    return out;
  };

  /* ---------------------------------------------------------------- 文案 */

  A.summary = function (s) {
    var d = A.detail(s), parts = [];
    parts.push('现金 ' + wan(d.cash) + ' 万');
    if (d.illegal > 0) parts.push('来路不明 ' + wan(d.illegal) + ' 万');
    if (d.house) parts.push(d.house.name);
    if (d.car) parts.push(d.car.name);
    if (d.stockVal > 0) parts.push('股票 ' + wan(d.stockVal) + ' 万');
    if (d.debt > 0) parts.push('贷款 ' + wan(d.debt) + ' 万（月供 ' + d.monthlyDue + ' 元）');
    return parts.join(' · ');
  };

  A.wan = wan;
  A.yuan = yuan;

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
