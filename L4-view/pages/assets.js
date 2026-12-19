/* ============================================================================
 * L4-view / pages / assets.js —— M2 资产页（新壳第五页）
 * ----------------------------------------------------------------------------
 * 真源：REDESIGN 6.2 资产页（房产/车辆 · 收支台账 · 月度结余 · 资产净值）。
 * 2026-12-19 M2-7 落地。
 *
 * 口径守四句准则"游戏连续、不另起炉灶"：
 *   · 只读既有真源：A.detail（净值/持仓/贷款）+ X.summary（月度收支）+ s.assetLog（流水）；
 *   · 金额口径与旧 UI fmtMoney 一致（≥1万 显示"X 万"，否则"X 元"），
 *     两处显示一致，玩家不会看到两个版本的数字；
 *   · 违法所得与违规实物资产如实呈现、不隐藏——资产页的作用是让玩家看清
 *     身家构成与来路风险（年末财产来源说明要核这笔账），不是替玩家遮掩；
 *   · 月度结余用常规月口径（一次性支出另列），不让结余忽正忽负。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var V = ST.view = ST.view || {};
  V.pages = V.pages || {};

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = String(text);
    return n;
  }
  function card(title) {
    var c = el('section', 'sh-card');
    c.appendChild(el('h3', 'sh-card-h', title));
    return c;
  }
  function row(k, v, cls) {
    var r = el('div', 'sh-row');
    r.appendChild(el('span', 'sh-k', k));
    r.appendChild(el('b', 'sh-v' + (cls ? ' ' + cls : ''), v));
    return r;
  }
  /* 金额格式化：与旧 UI fmtMoney 同口径（≥1万 → 万，否则元） */
  function money(v) {
    var n = Math.round(v || 0);
    if (n >= 10000) return (Math.round(n / 1000) / 10) + ' 万';
    return n + ' 元';
  }
  function ymText(y, m) { return y + '年' + m + '月'; }

  /* 左栏：资产净值总览 */
  function netCard(a) {
    var c = card('资产净值');
    c.appendChild(row('合计身家', money(a.total), 'gold'));
    c.appendChild(row('现金', money(a.cash)));
    c.appendChild(row('房产', a.house ? money(a.houseVal) : '无'));
    c.appendChild(row('车辆', a.car ? money(a.carVal) : '无'));
    if (a.stockVal > 0) c.appendChild(row('股票', money(a.stockVal)));
    if (a.illicitVal > 0) c.appendChild(row('违规资产估值', money(a.illicitVal), 'red'));
    if (a.debt > 0) c.appendChild(row('贷款余额', '-' + money(a.debt), 'red'));
    c.appendChild(row('财产来源线', money(a.line)));
    return c;
  }

  /* 左栏：房产/车辆 */
  function propCard(a) {
    var c = card('房产与车辆');
    var item = el('div', 'sh-as-prop');
    item.appendChild(el('span', 'sh-k', '房产'));
    item.appendChild(el('b', null, a.house ? (a.house.name + '（' + money(a.houseVal) + '）') : '名下无房'));
    c.appendChild(item);
    var item2 = el('div', 'sh-as-prop');
    item2.appendChild(el('span', 'sh-k', '车辆'));
    item2.appendChild(el('b', null, a.car ? (a.car.name + '（' + money(a.carVal) + '）') : '名下无车'));
    c.appendChild(item2);
    if (a.loans.length) {
      a.loans.forEach(function (l) {
        var lo = el('div', 'sh-as-prop');
        lo.appendChild(el('span', 'sh-k', '贷款'));
        lo.appendChild(el('b', null,
          l.name + ' 余 ' + money(l.owed) + ' · 月供 ' + money(l.pay)));
        if (l.overdue > 0) lo.appendChild(el('span', 'sh-as-overdue', '逾期 ' + l.overdue + ' 次'));
        c.appendChild(lo);
      });
    }
    return c;
  }

  /* 中栏：收支台账（常规项 + 一次性支出） */
  function ledgerCard(a) {
    var c = card('收支台账（' + (a.date.y) + '年' + (a.date.m) + '月）');
    c.appendChild(row('月收入', money(a.monthly.income), 'blue'));
    if (a.monthly.due > 0) c.appendChild(row('月供', '-' + money(a.monthly.due), 'red'));
    c.appendChild(row('常规支出', '-' + money(a.monthly.expense - a.monthly.extra)));
    a.parts.forEach(function (p) {
      var r = el('div', 'sh-row sh-as-sub');
      r.appendChild(el('span', 'sh-k', p.name + (p.note ? '（' + p.note + '）' : '')));
      r.appendChild(el('span', 'sh-v', money(p.amount)));
      c.appendChild(r);
    });
    if (a.extras.length) {
      c.appendChild(el('div', 'sh-as-sub-h', '一次性支出（不计入常规结余）'));
      a.extras.forEach(function (p) {
        var r = el('div', 'sh-row sh-as-sub');
        r.appendChild(el('span', 'sh-k', p.name + (p.note ? '（' + p.note + '）' : '')));
        r.appendChild(el('span', 'sh-v', money(p.amount)));
        c.appendChild(r);
      });
    }
    return c;
  }

  /* 中栏：月度结余 */
  function netMonthCard(a) {
    var c = card('月度结余');
    var net = a.monthly.net;
    c.appendChild(row('常规月结余', money(net), net >= 0 ? 'blue' : 'red'));
    c.appendChild(row('本月实际净额', money(a.monthly.netThisMonth),
      a.monthly.netThisMonth >= 0 ? '' : 'red'));
    c.appendChild(el('div', 'sh-muted',
      '常规月结余不含年货、住院、升学这类一次性支出，所以不会忽正忽负；' +
      '本月实际净额才是这个月真正落袋的钱。'));
    if (a.monthly.short > 0) {
      c.appendChild(el('div', 'sh-alert', '本月支出有 ' + money(a.monthly.short) + ' 缺口未填平。'));
    }
    return c;
  }

  /* 右栏：股票持仓 */
  function stockCard(a) {
    var c = card('股票持仓（' + a.stocks.length + '）');
    if (!a.stocks.length) {
      c.appendChild(el('div', 'sh-muted', '暂无持仓。'));
      return c;
    }
    var list = el('div', 'sh-as-stocks');
    a.stocks.forEach(function (m) {
      var item = el('div', 'sh-as-stock');
      var head = el('div', 'sh-as-stock-head');
      head.appendChild(el('b', null, m.name));
      head.appendChild(el('span', 'sh-as-chg' + (m.chg > 0 ? ' up' : (m.chg < 0 ? ' dn' : '')),
        (m.chg > 0 ? '+' : '') + m.chg + '%'));
      item.appendChild(head);
      var sub = el('div', 'sh-as-stock-sub');
      sub.appendChild(el('span', null, m.qty + ' 股 · 现价 ' + money(m.price)));
      sub.appendChild(el('span', null, '市值 ' + money(m.value)));
      item.appendChild(sub);
      list.appendChild(item);
    });
    c.appendChild(list);
    return c;
  }

  /* 右栏：资产往来流水 */
  function logCard(a) {
    var c = card('资产往来（' + a.logCount + ' 条）');
    if (!a.logCount) {
      c.appendChild(el('div', 'sh-muted',
        '暂无资产往来。买卖房产车辆、贷款、收受违规财物的记录都会在这里留痕。'));
      return c;
    }
    var list = el('div', 'sh-as-logs');
    a.logs.forEach(function (l) {
      var item = el('div', 'sh-as-log');
      var head = el('div', 'sh-as-log-head');
      head.appendChild(el('span', 'sh-cv-when', ymText(l.y, l.m)));
      head.appendChild(el('b', null, l.kindLabel));
      if (l.amount) head.appendChild(el('span', 'sh-as-log-amt', money(l.amount)));
      item.appendChild(head);
      if (l.note) item.appendChild(el('div', 'sh-muted', l.note));
      list.appendChild(item);
    });
    c.appendChild(list);
    return c;
  }

  /* 右栏：说明 */
  function noteCard(a) {
    var c = card('说明');
    c.appendChild(el('div', 'sh-muted',
      '房产车辆股票按当前行情估值，涨落都会改变身家；贷款按月供从工资里扣，' +
      '连续逾期东西会被收走。'));
    if (a.illegal > 0) {
      c.appendChild(el('div', 'sh-alert',
        '账上有一笔来路不明的钱（' + money(a.illegal) + '），花出去对不上账面，' +
        '年终财产来源说明也要核这一笔。'));
    }
    return c;
  }

  /* 注册键与壳的页签 key 一致（shell.TABS 用单数 'asset'） */
  V.pages.asset = function (host, S, refresh) {
    var a = V.vm.assets(S);
    if (!a) { host.appendChild(el('div', 'sh-err', '资产页投影失败')); return; }

    var grid = el('div', 'sh-gov-grid');
    var colL = el('div', 'sh-col sh-col-l');
    var colC = el('div', 'sh-col sh-col-c');
    var colR = el('div', 'sh-col sh-col-r');

    colL.appendChild(netCard(a));
    colL.appendChild(propCard(a));

    colC.appendChild(ledgerCard(a));
    colC.appendChild(netMonthCard(a));

    colR.appendChild(stockCard(a));
    colR.appendChild(logCard(a));
    colR.appendChild(noteCard(a));

    grid.appendChild(colL); grid.appendChild(colC); grid.appendChild(colR);
    host.appendChild(grid);
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
