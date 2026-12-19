/* ============================================================================
 * L4-view / pages / career.js —— M2 履历页（新壳第四页）
 * ----------------------------------------------------------------------------
 * 真源：REDESIGN 6.2 履历页（任职文书流 · 考核评级史 · 奖惩记录）。
 * 2026-12-19 M2-6 落地。
 *
 * 口径守四句准则"游戏连续、不另起炉灶"：
 *   · 只读既有真源：R.career（任职区间）、R.annualOf（考核评级/人事节点）、
 *     s.docs（任职文书）、s.punish（奖惩记录），不新建第二套履历账本；
 *   · 分区防重复：处分会同时落 s.punish 与 s.docs，故文书流只取任免类，
 *     处分一律走奖惩记录区，同一件事不在两区出现两次；
 *   · 不虚构：年度考核只显示 record.annual 实际写入的节点，没写过就不显示。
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
  function ymText(y, m) { return y + '年' + m + '月'; }

  /* 左栏：任职区间（现职段高亮） */
  function postsCard(c) {
    var card0 = card('任职区间（' + c.postCount + ' 段）');
    if (!c.postCount) {
      card0.appendChild(el('div', 'sh-muted', '暂无任职记录'));
      return card0;
    }
    var list = el('div', 'sh-cv-posts');
    c.posts.forEach(function (p) {
      var item = el('div', 'sh-cv-post' + (p.current ? ' cur' : ''));
      var head = el('div', 'sh-cv-post-head');
      head.appendChild(el('b', null, p.title));
      head.appendChild(el('span', 'sh-cv-span',
        ymText(p.startY, p.startM) + ' — ' + (p.current ? '至今' : ymText(p.endY, p.endM))));
      item.appendChild(head);
      var sub = el('div', 'sh-cv-post-sub');
      sub.appendChild(el('span', null, p.dept || '—'));
      sub.appendChild(el('span', null, p.years > 0 ? (p.years + ' 年') : '不满一年'));
      item.appendChild(sub);
      if (p.current) item.appendChild(el('span', 'sh-cv-cur-tag', '现职'));
      list.appendChild(item);
    });
    card0.appendChild(list);
    return card0;
  }

  /* 左栏：考核评级史（年度考核定级） */
  function appraisalCard(c) {
    var card0 = card('考核评级史（' + c.appraisalCount + ' 年）');
    if (!c.appraisalCount) {
      card0.appendChild(el('div', 'sh-muted',
        '尚无年度考核记录。年度考核在每年结算时写入，不设固定周期。'));
      return card0;
    }
    var list = el('div', 'sh-cv-rates');
    c.appraisals.forEach(function (a) {
      var item = el('div', 'sh-cv-rate');
      item.appendChild(el('span', 'sh-cv-year', a.year + ' 年'));
      item.appendChild(el('b', 'sh-cv-band b-' + (a.band || 'none'), a.bandLabel));
      if (a.score != null) item.appendChild(el('span', 'sh-cv-score', a.score + ' 分'));
      list.appendChild(item);
    });
    card0.appendChild(list);
    return card0;
  }

  /* 中栏：任职文书流 */
  function docsCard(c) {
    var card0 = card('任职文书流（' + c.docCount + ' 件）');
    if (!c.docCount) {
      card0.appendChild(el('div', 'sh-muted',
        '暂无任免文书。每次落岗都会生成任职（免职）通知并入档。'));
      return card0;
    }
    var list = el('div', 'sh-cv-docs');
    c.docs.forEach(function (d) {
      var item = el('div', 'sh-cv-doc');
      var head = el('div', 'sh-cv-doc-head');
      head.appendChild(el('span', 'sh-cv-when', ymText(d.y, d.m)));
      head.appendChild(el('b', null, d.title));
      item.appendChild(head);
      if (d.org) item.appendChild(el('div', 'sh-cv-doc-org', d.org + (d.no ? '　' + d.no : '')));
      if (d.body) item.appendChild(el('div', 'sh-muted', d.body));
      list.appendChild(item);
    });
    card0.appendChild(list);
    return card0;
  }

  /* 中栏：奖惩记录 */
  function punishCard(c) {
    var card0 = card('奖惩记录（' + c.punishCount + ' 次）');
    if (!c.punishCount) {
      card0.appendChild(el('div', 'sh-muted', '无处分记录。'));
      return card0;
    }
    var list = el('div', 'sh-cv-puns');
    c.punishments.forEach(function (p) {
      var item = el('div', 'sh-cv-pun' + (p.active ? ' on' : ''));
      var head = el('div', 'sh-cv-pun-head');
      head.appendChild(el('span', 'sh-cv-when', ymText(p.y, p.m)));
      head.appendChild(el('b', null, p.name));
      item.appendChild(head);
      var tags = el('div', 'sh-cv-pun-tags');
      if (p.active) tags.appendChild(el('span', 'sh-cv-tag warn', '处分期内'));
      else if (p.released) tags.appendChild(el('span', 'sh-cv-tag', '已解除'));
      if (p.demoted) tags.appendChild(el('span', 'sh-cv-tag bad', '同时降级'));
      if (p.fromReview) tags.appendChild(el('span', 'sh-cv-tag', '审查引发'));
      if (p.periodYears != null) {
        tags.appendChild(el('span', 'sh-cv-tag', '处分 ' + p.periodYears + ' 年'));
      }
      if (tags.childNodes.length) item.appendChild(tags);
      if (p.note) item.appendChild(el('div', 'sh-muted', p.note));
      list.appendChild(item);
    });
    card0.appendChild(list);
    return card0;
  }

  /* 右栏：人事节点（上级考核/班子调整窗口） */
  function personnelCard(c) {
    var card0 = card('人事节点（' + c.personnelCount + ' 次）');
    if (!c.personnelCount) {
      card0.appendChild(el('div', 'sh-muted',
        '暂无人事节点。上级考核或班子调整实际发起时才会记录。'));
      return card0;
    }
    var list = el('div', 'sh-cv-pers');
    c.personnel.forEach(function (p) {
      var item = el('div', 'sh-cv-per');
      item.appendChild(el('span', 'sh-cv-year', p.year + ' 年'));
      item.appendChild(el('b', null,
        p.called ? '上级考核' : '人事事项'));
      if (p.tierLabel) item.appendChild(el('span', 'sh-cv-band', p.tierLabel));
      item.appendChild(el('span', 'sh-cv-per-res',
        p.ok ? '· 顺利通过' : (p.called ? '· 未通过' : '')));
      list.appendChild(item);
    });
    card0.appendChild(list);
    return card0;
  }

  /* 右栏：口径说明 */
  function noteCard(c) {
    var card0 = card('说明');
    card0.appendChild(el('div', 'sh-muted',
      '履历只记任职区间与已发生的考核、奖惩事实，不记事件流水。'));
    card0.appendChild(el('div', 'sh-muted',
      '年度考核不设固定周期——实际结算才写入节点，所以这里可能隔年才有一档。'));
    if (c.punishActive) {
      card0.appendChild(el('div', 'sh-alert',
        '当前处于处分期内：不得晋升、不得获评优秀。'));
    }
    return card0;
  }

  /* 注册键与壳的页签 key 一致（shell.TABS 用单数 'archive'） */
  V.pages.archive = function (host, S, refresh) {
    var c = V.vm.career(S);
    if (!c) { host.appendChild(el('div', 'sh-err', '履历页投影失败')); return; }

    var grid = el('div', 'sh-gov-grid');
    var colL = el('div', 'sh-col sh-col-l');
    var colC = el('div', 'sh-col sh-col-c');
    var colR = el('div', 'sh-col sh-col-r');

    colL.appendChild(postsCard(c));
    colL.appendChild(appraisalCard(c));

    colC.appendChild(docsCard(c));
    colC.appendChild(punishCard(c));

    colR.appendChild(personnelCard(c));
    colR.appendChild(noteCard(c));

    grid.appendChild(colL); grid.appendChild(colC); grid.appendChild(colR);
    host.appendChild(grid);
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
