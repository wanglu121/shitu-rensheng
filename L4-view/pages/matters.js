/* ============================================================================
 * L4-view / pages / matters.js —— M2 事项页（新壳第三页）
 * ----------------------------------------------------------------------------
 * 真源：REDESIGN 6.2 事项页（进行中事项看板 · 阶段红绿灯 · 历史事项归档）。
 * 2026-12-19 M2-5 落地。
 *
 * 口径守四句准则"游戏连续、不另起炉灶"：
 *   · 只做只读看板——不改事项推进，不提供"催办/干预"这类新玩法；
 *   · 阶段红绿灯由定义 stages × 实例当前 stage 投影，不改 matter 编排逻辑；
 *   · 关注方强度如实呈现（M1 结算学"后果从谁在盯算"的可见面），不合成新数值；
 *   · 历史归档：内核收束即删实例、state 不留档（_probe_mattersettle 明确断言），
 *     故本页不虚构归档条目，只如实说明缺口。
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

  /* 阶段红绿灯：一串小节点，done=实心墨、now=朱红、todo=空心 */
  function stageLights(m) {
    var box = el('div', 'sh-mt-lights');
    m.stagePath.forEach(function (p) {
      var d = el('i', 'sh-mt-light ' + p.state);
      d.title = p.name;                 /* 悬停看阶段名，不占版面 */
      box.appendChild(d);
    });
    return box;
  }

  /* 关注方：类型标签 + 强度条（强度如实，不换算成新分数） */
  function watcherList(m) {
    var box = el('div', 'sh-mt-watch');
    if (!m.watchers.length) {
      box.appendChild(el('div', 'sh-muted', '暂无关注方（事项处于低关注期）'));
      return box;
    }
    m.watchers.forEach(function (w) {
      var line = el('div', 'sh-mt-w');
      var head = el('div', 'sh-mt-w-head');
      head.appendChild(el('span', 'sh-mt-w-name' + (w.hot ? ' hot' : ''), w.label));
      head.appendChild(el('span', 'sh-mt-w-pct', w.pct + '%'));
      line.appendChild(head);
      line.appendChild(bar(w.strength, w.hot ? 'red' : 'blue'));
      box.appendChild(line);
    });
    return box;
  }

  /* 单张事项卡：标题 / 阶段线 / 来路条线 / 关注方 */
  function matterCard(m) {
    var c = el('article', 'sh-mt' + (m.background ? ' bg' : '') + (m.hotCount ? ' hot' : ''));
    var head = el('div', 'sh-mt-head');
    head.appendChild(el('b', 'sh-mt-title', m.title));
    head.appendChild(el('span', 'sh-mt-stage', m.stageText));
    c.appendChild(head);

    c.appendChild(stageLights(m));

    var meta = el('div', 'sh-mt-meta');
    meta.appendChild(el('span', 'sh-mt-tag', m.sourceLabel));
    m.domains.forEach(function (d) { meta.appendChild(el('span', 'sh-mt-tag', d.name)); });
    if (m.background) meta.appendChild(el('span', 'sh-mt-tag dim', '已退居背景'));
    c.appendChild(meta);

    var foot = el('div', 'sh-mt-foot');
    foot.appendChild(el('span', 'sh-muted',
      '起于 ' + m.since.y + '年' + m.since.m + '月 · 已历 ' + m.months + ' 月'));
    if (m.liability) foot.appendChild(el('span', 'sh-muted', '责任：' + m.liability));
    c.appendChild(foot);

    c.appendChild(watcherList(m));
    return c;
  }

  /* 左栏：事项总览 */
  function overviewCard(mm) {
    var c = card('事项总览');
    c.appendChild(row('在场事项', mm.active, mm.active ? '' : 'blue'));
    c.appendChild(row('退居背景', mm.background, mm.background ? 'gold' : ''));
    c.appendChild(row('高压事项', mm.hot, mm.hot ? 'red' : ''));
    if (mm.active === 0) {
      c.appendChild(el('div', 'sh-muted', '当前没有推进到你格位上的事项。'));
    }
    return c;
  }

  /* 左栏：来路分布（三源发生学：机制互动/状态越线/阶段推进） */
  function sourceCard(mm) {
    var c = card('来路分布');
    var keys = Object.keys(mm.bySource);
    if (!keys.length) { c.appendChild(el('div', 'sh-muted', '暂无事项')); return c; }
    keys.forEach(function (k) { c.appendChild(row(k, mm.bySource[k] + ' 项')); });
    return c;
  }

  /* 右栏：条线分布 */
  function domainCard(mm) {
    var c = card('涉及条线');
    var keys = Object.keys(mm.byDomain).sort(function (a, b) { return mm.byDomain[b] - mm.byDomain[a]; });
    if (!keys.length) { c.appendChild(el('div', 'sh-muted', '暂无事项')); return c; }
    keys.forEach(function (k) { c.appendChild(row(k, mm.byDomain[k] + ' 项')); });
    return c;
  }

  /* 右栏：口径说明（含归档缺口如实交代） */
  function noteCard() {
    var c = card('说明');
    c.appendChild(el('div', 'sh-muted',
      '事项是完整故事线，有自主生命：你不办它也会按月推进；调岗后同一事项以新格位继续，' +
      '或退居背景，已发生的事实不改写。'));
    c.appendChild(el('div', 'sh-muted',
      '关注方强度表示"谁在盯、盯多紧"，办得好会松、办砸会紧——后果从关注方算。'));
    c.appendChild(el('div', 'sh-muted',
      '事项办结后从看板收束，并在下方归档留一条案底（只记标题、止于哪一阶段、' +
      '历时与处置档位，不再参与结算）。'));
    return c;
  }

  /* 注册键与壳的页签 key 一致（shell.TABS 用单数 'matter'）——key 不一致会静默落到占位页。 */
  /* 历史归档（M2-5）：读 s.matterLog，倒序（最近收束在前）。
   * class 用 .sh-ar 前缀，与活跃卡片 .sh-mt 区分——探针统计活跃卡时不会被归档污染。 */
  function archiveCard(mm) {
    var c = card('历史事项归档（' + mm.archiveCount + '）');
    if (!mm.archiveCount) {
      c.appendChild(el('div', 'sh-muted',
        '暂无已办结的事项。事项走完生命周期后会在此留一条案底。'));
      return c;
    }
    var list = el('div', 'sh-ar-list');
    mm.archive.forEach(function (a) {
      var item = el('div', 'sh-ar');
      var head = el('div', 'sh-ar-head');
      head.appendChild(el('b', 'sh-ar-title', a.title));
      head.appendChild(el('span', 'sh-ar-when', a.endY + '年' + a.endM + '月'));
      item.appendChild(head);
      var meta = el('div', 'sh-ar-meta');
      meta.appendChild(el('span', 'sh-mt-tag', a.sourceLabel));
      a.domains.forEach(function (d) { meta.appendChild(el('span', 'sh-mt-tag', d.name)); });
      if (a.tier) {
        var cls = (a.tier === 'poor') ? ' bad' : (a.tier === 'great' ? ' good' : '');
        meta.appendChild(el('span', 'sh-ar-tier' + cls, a.tierLabel));
      }
      item.appendChild(meta);
      var foot = el('div', 'sh-ar-foot');
      foot.appendChild(el('span', 'sh-muted',
        '止于「' + a.stage + '」 · 历时 ' + a.months + ' 月'));
      if (a.liability) foot.appendChild(el('span', 'sh-muted', a.liability));
      item.appendChild(foot);
      list.appendChild(item);
    });
    c.appendChild(list);
    return c;
  }

  V.pages.matter = function (host, S, refresh) {
    var mm = V.vm.matters(S);
    if (!mm) { host.appendChild(el('div', 'sh-err', '事项页投影失败')); return; }

    var grid = el('div', 'sh-gov-grid');
    var colL = el('div', 'sh-col sh-col-l');
    var colC = el('div', 'sh-col sh-col-c');
    var colR = el('div', 'sh-col sh-col-r');

    colL.appendChild(overviewCard(mm));
    colL.appendChild(sourceCard(mm));

    var board = card('进行中事项（' + mm.count + '）');
    if (!mm.count) {
      board.appendChild(el('div', 'sh-muted',
        '暂无进行中的事项。随着办项目、考察干部、处置风险积累，事项会从世界状态里长出来。'));
    } else {
      var wrap = el('div', 'sh-mt-list');
      mm.list.forEach(function (m) { wrap.appendChild(matterCard(m)); });
      board.appendChild(wrap);
    }
    colC.appendChild(board);
    colC.appendChild(archiveCard(mm));

    colR.appendChild(domainCard(mm));
    colR.appendChild(noteCard());

    grid.appendChild(colL); grid.appendChild(colC); grid.appendChild(colR);
    host.appendChild(grid);
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
