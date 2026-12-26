/* ============================================================================
 * L4-view / pages / govern.js —— M2 施政页（新壳第一页，完整交互）
 * ----------------------------------------------------------------------------
 * 真源：REDESIGN 6.2 施政页（月度待办6卡 / 名额 / 地方基本面 / 自身状态）。
 * 2026-12-19 M2-2 落地。
 *
 * 玩法不重写：6 卡办理/择岗/突发/审查入口全部复用 ST.view.events.card（自带结算），
 * 数值来自 vm 投影（与旧 UI 同一真源），进月拦截链走引擎 + view-events 公共 API。
 * 桌面三栏：左=身份/档案速览，中=事件卡，右=基本面/自身状态（窄屏摊平为竖流）。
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
  function bar(pct, cls) {
    var b = el('div', 'sh-bar');
    var f = el('i', 'sh-bar-f' + (cls ? ' ' + cls : ''));
    f.style.width = Math.round(Math.max(0, Math.min(1, pct)) * 100) + '%';
    b.appendChild(f);
    return b;
  }

  /* 身份卡：姓名/年龄/职级/职务/岗位/任期 */
  function identityCard(g) {
    var c = card('本人');
    var id = g.identity;
    var top = el('div', 'sh-id');
    top.appendChild(el('b', 'sh-id-name', id.name));
    top.appendChild(el('span', 'sh-id-age', id.age != null ? (id.age + ' 岁') : '—'));
    top.appendChild(el('span', 'sh-rank', id.rank));
    c.appendChild(top);
    c.appendChild(el('div', 'sh-id-title', id.title));
    c.appendChild(el('div', 'sh-id-post', id.post));
    if (id.tenure) c.appendChild(row('任期', id.tenure));
    return c;
  }

  /* 名额指示：●●○ */
  function slotsCard(g) {
    var c = card('本月名额');
    var sl = el('div', 'sh-slots');
    var dots = el('span', 'sh-dots');
    var total = g.slots.total || 8, used = g.slots.used || 0;
    for (var i = 0; i < total; i++) {
      dots.appendChild(el('i', 'sh-dot' + (i < used ? ' on' : '')));
    }
    sl.appendChild(dots);
    sl.appendChild(el('span', 'sh-slots-txt', '已办 ' + used + ' / ' + total));
    c.appendChild(sl);
    return c;
  }

  /* 地方基本面 */
  function panelsCard(g) {
    var c = card('地方基本面');
    if (!g.panels.length) {
      c.appendChild(el('div', 'sh-muted', '科员/主任科员阶段不显示地方基本面（副科起）'));
      return c;
    }
    g.panels.forEach(function (p) {
      c.appendChild(row(p.name, p.value + (p.unit ? ' ' + p.unit : '')));
      c.appendChild(bar(p.pct));
    });
    return c;
  }

  /* 自身状态：绩效 + 属性 */
  function statusCard(g) {
    var c = card('自身状态');
    var st = g.status;
    c.appendChild(row('本年绩效', st.perf.score + ' 分'));
    c.appendChild(row('政绩（累计）', st.pol));
    st.attrs.forEach(function (a) {
      var cls = a.key === 'health' ? 'red' : a.key === 'risk' ? 'gold' : 'blue';
      c.appendChild(row(a.name, a.value, cls));
      c.appendChild(bar(a.pct, cls));
    });
    c.appendChild(row('存款', st.money));
    c.appendChild(row('每月结余', st.net, st.net < 0 ? 'red' : ''));
    if (st.pendingReview) c.appendChild(el('div', 'sh-alert', '待审查：进入下月时须先处置'));
    return c;
  }

  /* 档案速览：上级信任（口碑档案读数）/ 风险 / 近期年度节点 */
  /* 档案速览：移动端折叠为可展开条（真源 6.4「避免竖屏塞满」），
   * 桌面端默认展开。一份 DOM 两版共用，靠 .sh-fold + CSS 断点控制。 */
  function archiveCard(g) {
    var c = el('section', 'sh-card sh-fold');
    var toggle = el('button', 'sh-cv-toggle sh-card-h');
    toggle.setAttribute('type', 'button');
    toggle.appendChild(el('span', null, '档案速览'));
    var arrow = el('span', 'sh-fold-arrow', '▾');
    toggle.appendChild(arrow);
    c.appendChild(toggle);

    var body = el('div', 'sh-card-body');
    var a = g.archiveBrief;
    body.appendChild(row('口碑（档案）', a.reputation != null ? a.reputation : '—'));
    body.appendChild(row('风险暴露', a.risk));
    if (a.recentAnnual.length) {
      var list = el('ul', 'sh-annual');
      a.recentAnnual.forEach(function (n) {
        list.appendChild(el('li', null, n.year + ' · ' + (n.kind === 'appraisal' ? '考核' : '人事') +
          (n.tier ? ' · ' + n.tier : '')));
      });
      body.appendChild(list);
    }
    c.appendChild(body);
    toggle.addEventListener('click', function () {
      var open = c.classList.toggle('open');
      arrow.textContent = open ? '▴' : '▾';
    });
    return c;
  }

  /* 进月按钮 + 拦截链（与旧 step() 同口径，玩法不改）：
   * 择岗 → 审查 → 突发 → 办满 → nextMonth。弹窗复用公共模块。 */
  function bindNext(btn, S, refresh) {
    btn.addEventListener('click', function () {
      if (!S || S.over) return;
      if (S.pendingOffer) {
        /* 择岗：view-events.card 已给入口；这里提示并刷新让入口可见。 */
        if (V.toast) V.toast('请先在当前页面完成择岗（「待择岗」入口）');
        refresh();
        return;
      }
      if (S.pendingReview && V.events && V.events.openReview) {
        V.events.openReview(S, function () { refresh(); });
        return;
      }
      if (V.events && V.events.incidentPending && V.events.incidentPending(S)) {
        V.events.openIncident(S, null, function () { refresh(); });
        return;
      }
      var left = V.events ? V.events.slotsLeft(S) : 0;
      var req = V.events && V.events.requiredLeft ? V.events.requiredLeft(S) : 0;
      if (left > 0 || req > 0) {
        if (V.toast) V.toast(left > 0 ? ('还有 ' + left + ' 件事没办，办满才能进入下月') : ('还有 ' + req + ' 件恶化事务必须处理'));
        refresh();
        return;
      }
      var r = ST.rt.engine.nextMonth(S);
      if (V.toast && r && r.log && r.log.length) V.toast(r.log[r.log.length - 1]);
      ST.rt.save.write(S);
      refresh();
    });
  }

  /* 页面入口：host/S/refresh 由 shell 传入 */
  V.pages.govern = function (host, S, refresh) {
    var g = V.vm.govern(S);
    if (!g) { host.appendChild(el('div', 'sh-err', '投影失败')); return; }

    var grid = el('div', 'sh-gov-grid');
    var colL = el('div', 'sh-col sh-col-l');
    var colC = el('div', 'sh-col sh-col-c');
    var colR = el('div', 'sh-col sh-col-r');

    colL.appendChild(identityCard(g));
    colL.appendChild(archiveCard(g));

    colC.appendChild(el('div', 'sh-date', g.date.y + ' 年 ' + g.date.m + ' 月'));
    /* 名额指示放入中栏顶部（日期之后）：桌面端与真源 6.3「施政 · 本月待办 ●●○」同栏；
     * 移动端 colC 置顶后自然成为「顶部名额指示」（6.4），一份 DOM 两版共用、无需 JS 分支。 */
    colC.appendChild(slotsCard(g));
    /* 6 卡办理：复用事件模块（自带结算/择岗/突发/审查入口） */
    if (V.events && V.events.card) {
      colC.appendChild(V.events.card(S, function () {
        ST.rt.save.write(S);
        refresh();
      }));
    } else {
      colC.appendChild(el('div', 'sh-err', '事件模块未加载'));
    }
    var next = el('button', 'sh-next', '进入下月 ›');
    next.setAttribute('type', 'button');
    bindNext(next, S, refresh);
    colC.appendChild(next);

    /* 结局叙述（DESIGN-AI §3 三段式）：旧 UI 的结局卡有，新壳也要有——
     * 否则切到新壳的玩家看不到本局评语。叙述层只读档案，失败静默回落。 */
    if (g.over) {
      colC.appendChild(el('div', 'sh-alert', '本局已结束'));
      var nar = null;
      try {
        nar = (V.narrative && V.narrative.endingNarrative) ? V.narrative.endingNarrative(S) : null;
      } catch (e) { nar = null; }
      if (nar && nar.lines && nar.lines.length) {
        var nb = el('div', 'sh-narrative');
        var curSeg = '';
        nar.lines.forEach(function (ln) {
          if (!ln || !ln.text) return;
          if (ln.seg !== curSeg) {
            curSeg = ln.seg;
            nb.appendChild(el('div', 'sh-nr-seg',
              ln.seg === 'tone' ? '定调' : (ln.seg === 'echo' ? '履历回响' : '关系落点')));
          }
          nb.appendChild(el('p', 'sh-nr-line', ln.text));
        });
        colC.appendChild(nb);
      }
    }

    colR.appendChild(panelsCard(g));
    colR.appendChild(statusCard(g));

    grid.appendChild(colL);
    grid.appendChild(colC);
    grid.appendChild(colR);
    host.appendChild(grid);
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
