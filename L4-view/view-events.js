/* ============================================================================
 * L4-view / view-events.js —— 事件屏（6 选 3）
 * ----------------------------------------------------------------------------
 * 设计见 DESIGN-EVENTS.md。三条硬规则：
 *   ① 6 张卡必须同屏可见（不做一屏一大卡）
 *   ② 点开 → 全屏详情 → 选完回列表，该卡置灰
 *   ③ 名额满（3 件）后，剩余卡全部置灰
 * M2 起数据来源换成 3.5.5 生成引擎；此处读 ST.content.pitchEvents 的样例。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var V = ST.view = ST.view || {};
  var EV = V.events = {};

  var TIER_NAME = { poor: '差', pass: '合格', good: '良好', great: '优秀' };
  var TIER_CLS = { poor: 't-poor', pass: 't-pass', good: 't-good', great: 't-great' };

  function h(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }

  EV.SLOTS = 3;

  /* ---------------- 结算（M1 起换成 settle.js 的统一入口） ---------------- */
  /* 结算：属性 + 面板一起动。
   * 面板Δ：取 cfg.settle.panelDelta[tier]（3.4.5 方向 × 档位强度 × S），S=1 时即样例量级。 */
  function applyDelta(s, d, cap, tier) {
    if (ST.svc.apply) { ST.svc.apply.delta(s, d, { cap: cap || {}, tier: tier }); return; }
    var M = ST.model;
    ['rep', 'sub', 'net'].forEach(function (k) {
      if (typeof d[k] !== 'number') return;
      M.addAttr(s, k, Math.max(-5, Math.min(5, d[k])));
    });
    if (typeof d.health === 'number') M.addAttr(s, 'health', Math.max(-3, Math.min(0, d.health)));
    if (typeof d.pol === 'number') M.addPol(s, d.pol, '事件结算');
    if (typeof d.risk === 'number') M.addAttr(s, 'risk', Math.max(-12, Math.min(12, d.risk)));
    if (typeof d.review === 'number') s.reviewRisk = Math.max(0, Math.min(100, (s.reviewRisk || 0) + d.review));
    if (tier && ST.svc.perf && ST.svc.perf.addTier) ST.svc.perf.addTier(s, tier);
  }

  /* 结算 + 回执（2026-11-08）。
   * 用户口径：每个选项的结果要「最明显地」落在政府面板与个人面板上。
   * 落值是一层（apply.delta），让玩家看得见是另一层 —— 否则面板只有一个闪烁，
   * 玩家永远学不会「哪种做法动哪一格」。回执只报事实（增减多少），
   * 不评判好坏、不排序、不建议选哪一个。 */
  var ATTR_NAME = { rep: '口碑', sub: '僚属', net: '人脉', risk: '风险', health: '健康' };
  var PANEL_NAME = { gdp: 'GDP', budget: '财政', env: '环境', debt: '债务' };
  function snapOf(s) {
    var o = { attrs: {}, panels: {} };
    Object.keys(ATTR_NAME).forEach(function (k) { o.attrs[k] = (s.attrs && s.attrs[k]) || 0; });
    o.attrs.pol = (s.attrs && s.attrs.pol) || 0;
    Object.keys(PANEL_NAME).forEach(function (k) { o.panels[k] = (s.panels && s.panels[k]) || 0; });
    return o;
  }
  function report(s, before, tier) {
    if (!ST.view || !ST.view.toast) return;
    var parts = [];
    Object.keys(ATTR_NAME).forEach(function (k) {
      var dv = ((s.attrs[k] || 0) - before.attrs[k]);
      if (Math.abs(dv) < 0.05) return;
      parts.push(ATTR_NAME[k] + (dv > 0 ? '+' : '') + (Math.round(dv * 10) / 10));
    });
    var polv = (s.attrs.pol || 0) - before.attrs.pol;
    if (Math.abs(polv) > 0.05) parts.push('政绩' + (polv > 0 ? '+' : '') + (Math.round(polv * 10) / 10));
    Object.keys(PANEL_NAME).forEach(function (k) {
      var dv = (s.panels[k] || 0) - before.panels[k];
      if (Math.abs(dv) < 1e-6) return;
      var base = before.panels[k] || 0;
      if (k === 'env') {
        parts.push('环境' + (dv > 0 ? '+' : '') + (Math.round(dv * 100) / 100));
      } else if (base > 0) {
        var pct = dv / base * 100;
        if (Math.abs(pct) < 0.01) return;
        parts.push(PANEL_NAME[k] + (pct >= 0 ? '+' : '') + pct.toFixed(2) + '%');
      }
    });
    if (!parts.length) return;
    var head = tier ? (TIER_NAME[tier] || '') + '：' : '';
    ST.view.toast(head + parts.join(' · '));
  }
  function applyAndReport(s, d, tier) {
    var before = snapOf(s);
    applyDelta(s, d, null, tier);
    report(s, before, tier);
  }

  /* 每月固定办 3 件是硬规则，必办也照常占名额（用户 m06307 纠正）。
   * 必办未办完时把普通事件置灰，只是为了让必办优先，而不是让必办不占名额。
   * 例外：突发事件（3.5.1 第 2 类）不占日常事务名额 → noSlot 的那条不计入。 */
  function doneCount(s) {
    return ((s.monthEvents && s.monthEvents.done) || []).filter(function (r) {
      return !r.noSlot;
    }).length;
  }
  /* 请假一周会把当月名额减为 2（3.1.1 ④），故名额取整月设定 */
  function slotMax(s) {
    return (s.monthEvents && s.monthEvents.slotN) || EV.SLOTS;
  }
  function slotsLeft(s) { return Math.max(0, slotMax(s) - doneCount(s)); }
  /* 派生负面事件：强制办，但不占那 3 件自选名额 */
  function requiredLeft(s) {
    var me = s.monthEvents; if (!me || !me.items) return 0;
    var n = 0;
    me.items.forEach(function (it) { if (it.required && !isDone(s, it.uid)) n++; });
    return n;
  }
  function isDone(s, uid) {
    return !!(s.monthEvents && s.monthEvents.done || []).some(function (r) {
      return (r.uid || r.id) === uid;
    });
  }

  /* ---------------- 突发事件（3.5.1 第 2 类） ----------------
   * 用户 m07406④ 纠正：突发事件是「弹窗」性质，单独一条线，不出现在待办列表里；
   * 必办（required）专指日常事务长期搁置恶化后派生的衍生事件（3.5.12）。
   * 两者都必做、都不占当月 3 件名额，但触发来源与呈现方式不同：
   *   突发 → 每年最多 3 次独立通道触发 → 弹窗（本节）
   *   必办 → 池内搁置满 DERIVE_AT 个月 → 列表卡（排序最前 + 未办置灰其它卡） */
  function incidentList(s) {
    var me = s.monthEvents; if (!me) return [];
    var q = me.incidentQueue || [];
    var arr = ST.svc.gen.instances(s);
    var out = [];
    q.forEach(function (uid) {
      var ev = arr.filter(function (e) { return e.uid === uid; })[0];
      if (ev && !isDone(s, uid)) out.push(ev);
    });
    return out;
  }

  /* 来源标签：内容层只定义一次（template.SOURCE_META），视图这里取兜底 */
  function srcMeta(k) {
    var M = (ST.svc.template && ST.svc.template.SOURCE_META)
      || (ST.content && ST.content.eventSources) || {};
    return M[k] || { name: k, cls: '' };
  }

  /* ---------------- 名额指示 ---------------- */
  function slotsBar(s) {
    var bar = h('div', 'ev-slots');
    var left = h('div', 'ev-slots-txt');
    left.appendChild(h('b', null, '本月待办'));
    var n = doneCount(s);
    left.appendChild(h('span', 'muted', '　已办 ' + n + ' / ' + slotMax(s)));
    bar.appendChild(left);

    var dots = h('div', 'ev-dots');
    var mx = slotMax(s);
    for (var i = 0; i < mx; i++) {
      dots.appendChild(h('i', i < n ? 'on' : ''));
    }
    bar.appendChild(dots);
    return bar;
  }

  /* ---------------- 单张卡 ---------------- */
  /* 排序权重（用户 m05689 ⑦）：必办 > 紧急 > 易恶化 > 日常 */
  function sortRank(s, ev) {
    if (isDone(s, ev.uid)) return 90;                       /* 已办的沉到最后 */
    if (ev.incident) return 0;                              /* 突发事件最先（3.5.1） */
    if (ev.required || ev.source === 'key') return 0;
    if (ev.urgency >= 2) return 1;
    if (ev.decay) return 2;
    return 3;
  }
  function sortEvents(s, arr) {
    return arr.map(function (ev, i) { return { ev: ev, r: sortRank(s, ev), i: i }; })
      .sort(function (a, b) { return (a.r - b.r) || (a.i - b.i); })
      .map(function (x) { return x.ev; });
  }

  function eventCard(s, ev, onOpen) {
    var done = isDone(s, ev.uid);
    /* 硬必办＝派生/恶化事件（3.5.12）：必须先办，未办完时普通事件置灰；
     * 但必办照常占本月 3 件名额（用户 m06307 纠正）。重点事项（source==='key'）
     * 只是描金标签＋排序靠前，仍属普通事件，必办未清时一并置灰。 */
    var isHard = !!ev.required;
    var isInc = !!ev.incident;
    var isKey = !isHard && ev.source === 'key';
    var waitReq = !isHard && requiredLeft(s) > 0;
    var noSlot = !isHard && slotsLeft(s) <= 0;
    var locked = !done && (waitReq || noSlot);
    var src = srcMeta(ev.source);

    var card = h('div', 'evc ' + (done ? 'evc-done' : '') + (locked ? ' evc-locked' : '') +
      (isHard || isKey || isInc ? ' evc-key' : ''));

    var top = h('div', 'evc-top');
    var tag = h('span', 'evc-src ' + src.cls, src.name);
    top.appendChild(tag);
    if (ev.urgency >= 2) top.appendChild(h('span', 'evc-urg', '急'));
    if (isInc) top.appendChild(h('span', 'evc-urg key', '突发·必办'));
    /* 「必办」只给真正占名额、不办就过不去的（派生/突发）。
     * 重点事项（source==='key'）是可以拖的 —— 拖的代价在人脉上，不是不让你推月。
     * 原来这里把 key 也标成「必办」，但系统并不拦，标签就在替玩家做判断（2026-11-08 改）。 */
    else if (isHard) top.appendChild(h('span', 'evc-urg key', '必办'));
    else if (isKey) top.appendChild(h('span', 'evc-urg', '重点'));
    if (ev.decay) top.appendChild(h('span', 'evc-decay', '易恶化'));
    top.appendChild(h('span', 'evc-when', '本月内'));
    card.appendChild(top);

    card.appendChild(h('div', 'evc-title', ev.title));
    card.appendChild(h('div', 'evc-sum', ev.body));

    /* 重点项目（3.5.17）：链节点卡上给出阶段与进度，让玩家看见这一节走到了哪 */
    if (ev.chain) {
      var prBox = h('div', 'evc-prog');
      var prBar = h('div', 'evc-prog-bar');
      var prFill = h('i');
      prFill.style.width = Math.max(2, Math.min(100, ev.projPct || 0)) + '%';
      prBar.appendChild(prFill);
      prBox.appendChild(prBar);
      prBox.appendChild(h('div', 'evc-prog-t',
        '重点项目 · ' + (ev.stageName || '') + '　' + (ev.progText || '')));
      card.appendChild(prBox);
    }

    var ft = h('div', 'evc-ft');
    if (done) {
      var rec = (s.monthEvents.done || []).filter(function (r) { return (r.uid || r.id) === ev.uid; })[0] || {};
      ft.appendChild(h('span', 'evc-done-tag', '✓ 已办 · ' + (TIER_NAME[rec.tier] || '—')));
    } else if (waitReq) {
      ft.appendChild(h('span', 'evc-lock-tag', '先办必办事项'));
    } else if (noSlot) {
      ft.appendChild(h('span', 'evc-lock-tag', '本月名额已满'));
    } else {
      ft.appendChild(h('span', 'evc-go', '办理 ›'));
    }
    card.appendChild(ft);

    if (!done && !locked) {
      card.addEventListener('click', function () { onOpen(ev); });
    }
    return card;
  }

  /* ---------------- 详情层 ---------------- */
  /* 验收用：?open=N 直接展开第 N 张卡的选项（N 从 1 起，按当前排序；仅供自检截图） */
  EV.openByIndex = function (s, n, onChanged) {
    if (!s || !s.monthEvents || !s.monthEvents.items) return false;
    var arr = sortEvents(s, ST.svc.gen.instances(s).filter(function (ev) {
      return !ev.incident && !isDone(s, ev.uid);
    }));
    var ev = arr[(n || 1) - 1];
    if (!ev) return false;
    openDetail(s, ev, onChanged || function () {});
    return true;
  };

  function openDetail(s, ev, onChanged) {
    var src = srcMeta(ev.source);
    var mask = h('div', 'ev-detail');
    var sheet = h('div', 'ev-detail-sheet');

    var hd = h('div', 'ev-detail-hd');
    var back = h('button', 'ev-back', '← 返回');
    hd.appendChild(back);
    var tags = h('div', 'ev-detail-tags');
    tags.appendChild(h('span', 'evc-src ' + src.cls, src.name));
    if (ev.urgency >= 2) tags.appendChild(h('span', 'evc-urg', '急'));
    /* 联动环（3.5.16）：链名 + 协办机关徽章，让玩家看出这件事不是孤立的 */
    if (ev.linkName) tags.appendChild(h('span', 'evc-src src-cross', '联动·' + ev.linkName));
    if (ev.assists && ev.assists.length) {
      tags.appendChild(h('span', 'evc-urg', '协办：' + ev.assists.join('·')));
    }
    hd.appendChild(tags);
    sheet.appendChild(hd);

    sheet.appendChild(h('h2', 'ev-detail-title', ev.title));
    sheet.appendChild(h('div', 'ev-detail-body', ev.body));

    var opts = h('div', 'ev-detail-opts');
    ev.opts.forEach(function (o, i) {
      var b = h('button', 'opt-btn');
      var k = h('span', 'k', String.fromCharCode(65 + i));
      b.appendChild(k);
      b.appendChild(h('span', 't', o.text));
      b.addEventListener('click', function () {
        close();
        var rec = ST.svc.gen.markDone(s, ev.uid, i);
        if (!rec) { onChanged && onChanged(); return; }
        applyAndReport(s, o.d || {}, o.tier);
        onChanged && onChanged();
      });
      opts.appendChild(b);
    });
    sheet.appendChild(opts);

    var skip = h('button', 'ev-skip', '先放一放，去做别的 ›');
    skip.addEventListener('click', close);
    sheet.appendChild(skip);

    mask.appendChild(sheet);
    function close() { if (mask.parentNode) document.body.removeChild(mask); }
    back.addEventListener('click', close);
    mask.addEventListener('click', function (e2) { if (e2.target === mask) close(); });
    document.body.appendChild(mask);
  }

  /* ---------------- 对外：整块事件区 ---------------- */
  /* 验收用：按策略自动办完本月三件（good=总选最优档 / lazy=总选最差 / mix=随机） */
  EV.autoPlay = function (s, mode) {
    var TIER = { poor: 0, pass: 1, good: 2, great: 3 };
    var rng = ST.svc.rng.stream(s, 'auto');
    /* 先清突发事件（弹窗线，不占名额），再办本月 3 件日常事务 */
    var incs = incidentList(s);
    incs.forEach(function (ev) {
      var opts = ev.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; });
      var pick = mode === 'lazy' ? opts[opts.length - 1] : opts[0];
      var rec = ST.svc.gen.markDone(s, ev.uid, ev.opts.indexOf(pick));
      if (rec) applyDelta(s, rec.d, null, rec.tier);
    });
    var list = ST.svc.gen.instances(s);
    var n = 0;
    list.forEach(function (ev) {
      if (ev.incident || n >= ST.svc.gen.slotsLeft(s) || ev.done) return;
      var opts = ev.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; });
      var pick = mode === 'good' ? opts[0]
        : mode === 'lazy' ? opts[opts.length - 1]
        : opts[Math.floor(rng.next() * opts.length)];
      var rec = ST.svc.gen.markDone(s, ev.uid, ev.opts.indexOf(pick));
      if (!rec) return;
      applyDelta(s, rec.d, null, rec.tier);
      n++;
    });
    return n;
  };

  EV.card = function (s, onChange) {
    var wrap = h('div', 'ev-wrap');
    if (!s.monthEvents || !s.monthEvents.items) return wrap;

    wrap.appendChild(slotsBar(s));

    var list = h('div', 'ev-list ev-grid3');
    /* 突发事件不进待办列表（弹窗呈现，3.5.1 第 2 类；用户 m07406④） */
    sortEvents(s, ST.svc.gen.instances(s).filter(function (ev) { return !ev.incident; }))
      .forEach(function (ev) {
        list.appendChild(eventCard(s, ev, function (x) { openDetail(s, x, onChange); }));
      });
    wrap.appendChild(list);

    var incs = incidentList(s);
    if (incs.length) {
      var bar = h('div', 'inc-bar');
      bar.appendChild(h('span', 'inc-dot'));
      var txt = h('div', 'inc-bar-txt');
      txt.appendChild(h('b', null, '突发事件'));
      txt.appendChild(h('div', 'muted', '共 ' + incs.length + ' 件 · 弹窗处理，不占本月 ' + EV.SLOTS + ' 件名额，但必须办完'));
      bar.appendChild(txt);
      var go = h('button', 'btn warn sm', '立即处理 ›');
      go.addEventListener('click', function () {
        EV.openIncident(s, incs[0], function () { onChange && onChange(); });
      });
      bar.appendChild(go);
      wrap.appendChild(bar);
    }

    var reqN = requiredLeft(s);
    var incN = 0;
    (s.monthEvents.items || []).forEach(function (it) {
      if (it.incident && !isDone(s, it.uid)) incN++;
    });
    if (slotsLeft(s) <= 0) {
      var full = h('div', 'ev-full', reqN > 0
        ? '本月 ' + EV.SLOTS + ' 件名额已用尽，但还有 ' + reqN + ' 件必办事项未处理 —— 先办完再结束本月'
        : '本月名额已满 —— 点下面「结束本月」进入月结');
      wrap.appendChild(full);
    } else if (reqN > 0) {
      var hint0 = h('div', 'ev-hint warn',
        '本月还有 ' + reqN + ' 件已恶化的必办事项没办 —— 先办完它们，其余事项才会解锁。' +
        ' 必办占本月 ' + EV.SLOTS + ' 件名额，办满 ' + EV.SLOTS + ' 件即进入月结。' +
        (incN > 0 ? '（突发事件走弹窗，不计入这 ' + EV.SLOTS + ' 件名额，上方横幅可直接点「立即处理」。）' : ''));
      wrap.appendChild(hint0);
    } else if (ST.svc.gen.instances(s).some(function (ev) { return !isDone(s, ev.uid); })) {
      var hint = h('div', 'ev-hint', '本月还有 ' + slotsLeft(s) + ' 件事没办。办满 ' + EV.SLOTS + ' 件才能进入下个月。');
      wrap.appendChild(hint);
    }
    return wrap;
  };

  /* ---------------- 突发弹窗 ----------------
   * 全屏弹窗（不是列表卡）：一屏标题 + 正文 + 四选项，办完即销号。
   * 不提供「放一放」——突发事件必须当月处置（3.5.1 第 2 类）。 */
  EV.openIncident = function (s, ev, onChanged) {
    /* 兼容 openIncident(s, cb) 的旧调用：第二个参数传函数时，它是回调不是事件实例 */
    if (typeof ev === 'function') { onChanged = ev; ev = null; }
    if (!ev) { var incs = incidentList(s); if (incs.length) ev = incs[0]; }
    if (!ev) return;
    var src = srcMeta(ev.source);
    var mask = h('div', 'inc-modal');
    var sheet = h('div', 'inc-sheet');

    var hd = h('div', 'inc-hd');
    var tag = h('span', 'evc-src ' + src.cls, src.name);
    hd.appendChild(tag);
    hd.appendChild(h('span', 'inc-urg', '突发·必办'));
    sheet.appendChild(hd);

    sheet.appendChild(h('h2', 'inc-title', ev.title));
    sheet.appendChild(h('div', 'inc-body', ev.body));

    var note = h('div', 'inc-note',
      '突发事件不计入本月 ' + EV.SLOTS + ' 件日常名额；办完之前无法进入下个月。');
    sheet.appendChild(note);

    var opts = h('div', 'ev-detail-opts');
    ev.opts.forEach(function (o, i) {
      var b = h('button', 'opt-btn');
      var k = h('span', 'k', String.fromCharCode(65 + i));
      b.appendChild(k);
      b.appendChild(h('span', 't', o.text));
      b.addEventListener('click', function () {
        close();
        var rec = ST.svc.gen.markDone(s, ev.uid, i);
        if (!rec) { onChanged && onChanged(); return; }
        applyAndReport(s, o.d || {}, o.tier);
        onChanged && onChanged();
      });
      opts.appendChild(b);
    });
    sheet.appendChild(opts);

    var x = h('button', 'inc-close', '✕');
    x.addEventListener('click', close);
    sheet.appendChild(x);

    mask.appendChild(sheet);
    function close() { if (mask.parentNode) document.body.removeChild(mask); }
    mask.addEventListener('click', function (e2) { if (e2.target === mask) close(); });
    document.body.appendChild(mask);
  };

  /* ---------------- 验收辅助（?done=N / ?ev=id） ---------------- */
  EV.autoDone = function (s, n) {
    var got = 0;
    ST.svc.gen.instances(s).forEach(function (ev) {
      if (got >= n || slotsLeft(s) <= 0 || isDone(s, ev.uid)) return;
      var rec = ST.svc.gen.markDone(s, ev.uid, 0);
      if (!rec) return;
      applyDelta(s, rec.d || {}, null, rec.tier);
      got++;
    });
  };

  EV.openById = function (s, key, cb) {
    var arr = ST.svc.gen.instances(s);
    var ev = arr.filter(function (e) { return e.uid === key || e.tplId === key; })[0] || arr[0];
    if (ev) openDetail(s, ev, cb);
  };

  EV.slotsLeft = slotsLeft;
  EV.requiredLeft = requiredLeft;
  EV.doneCount = doneCount;

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
