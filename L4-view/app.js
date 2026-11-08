/* ============================================================================
 * L4-view / app.js —— 主视图（M0）
 * ----------------------------------------------------------------------------
 * 职责：把 RunState 渲染成界面；所有交互都转成对 L3 的一次调用，视图不自己改数值。
 * M0 只有一屏：身份条 + 功能胶囊（占位）+ 四面板 + 五属性 + 事件区 + 推进按钮。
 * M2 起事件区接真数据，M4 再拆成四页签。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var V = ST.view = ST.view || {};

  var S = null;          // 当前 RunState
  var toast = [];        // 最近几条提示
  var root = null;

  /* ---------------- DOM 小工具 ---------------- */
  function h(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }
  function clear(e) { while (e.firstChild) e.removeChild(e.firstChild); }
  function $(sel) { return document.querySelector(sel); }

  function pushLog(txt) {
    toast.unshift(txt);
    if (toast.length > 3) toast.pop();
  }
  /* 对外暴露：事件层办完一件事后要把「这一下到底动了什么」回执给玩家，
   * 否则面板涨跌只体现为一次闪烁，玩家学不会「哪种做法伤哪一项」。 */
  V.toast = pushLog;

  /* ---------------- 数据小工具 ---------------- */
  function rankName(lv) {
    var r = ST.cfg.ranks && ST.cfg.ranks.byLv(lv);
    return r ? r.name : '科员';
  }
  function cfgPanels() {
    var p = ST.cfg.panel;
    if (p && p.panels && p.panels.length) return p.panels;
    return [
      { key: 'gdp', name: 'GDP', init: 46, min: 0, max: 100 },
      { key: 'fin', name: '财政', init: 50, min: 0, max: 100 },
      { key: 'env', name: '环境', init: 50, min: 0, max: 100 },
      { key: 'debt', name: '债务', init: 30, min: 0, max: 100 }
    ];
  }
  function panelColor(key) {
    return key === 'gdp' ? 'c-green' : key === 'fin' ? 'c-gold' : key === 'env' ? 'c-green' : 'c-red';
  }

  /* ---------------- 组件 ---------------- */
  function progressBar(pct, cls) {
    var p = h('div', 'progress' + (cls ? ' ' + cls : ''));
    var i = h('i');
    i.style.width = Math.max(0, Math.min(100, pct * 100)) + '%';
    p.appendChild(i);
    return p;
  }

  function statRow(name, valueText, pct, colorCls, unit, flash) {
    var wrap = h('div', 'stat ' + (colorCls || 'c-gold'));
    if (flash) wrap.className += flash > 0 ? ' flash-up' : ' flash-down';
    var hd = h('div', 'stat-hd');
    hd.appendChild(h('span', 'nm', name));
    var vl = h('span', 'vl', valueText);
    if (unit) {
      var u = h('em', 'unit', unit);
      u.style.cssText = 'font-style:normal;font-weight:400;font-size:10.5px;color:var(--ink-3);margin-left:3px;';
      vl.appendChild(u);
    }
    hd.appendChild(vl);
    wrap.appendChild(hd);
    wrap.appendChild(progressBar(pct));
    return wrap;
  }

  function hero() {
    var E = ST.rt.engine;
    var pg = E.progress(S);
    var card = h('div', 'hero');

    var top = h('div', 'hero-top');
    top.appendChild(h('div', 'hero-name', S.name || '—'));
    top.appendChild(h('span', 'badge rank', rankName(S.lv)));

    card.appendChild(top);

    /* 位置显示（用户 m02615）：辖区 + 机构 + 职务，三段都要有
     *   部委：财政部预算司综合处综合科 · 科长
     *   地方：岳湾省·随云市·随云县 财政局综合股 · 科员 */
    var post = h('div', 'hero-post');
    var pp = ST.svc.postpath;
    if (pp) {
      var placePath = pp.placePath(S), orgPath = pp.orgPath(S), ttl = S.post.title || '';
      var chief = ST.cfg.posts.CHIEF.test(ttl);
      /* 两行分开写：上面是「职务」（他到底当什么官），下面是「岗位」（在哪个机关的哪个部门）
       * 常务副职按 3.3.7 串成完整头衔：例「青坪县常委，青坪县人民政府组委会副主任、常务副县长」；
       * 副职带分管领域（用户 m19446）：用 shortTitle 而不是裸 title。 */
      var full = '';
      if (pp.fullTitle) {
        var rk2 = (S.post && S.post.kind) || 'inner';
        full = (rk2 === 'exec' || rk2 === 'chief') ? pp.fullTitle(S) : (pp.shortTitle ? pp.shortTitle(S) : '');
      }
      /* 不挂「退居二线／闲职」徽标（用户 2026-11-09）：闲职是玩家自己触发的调动结果，
       * 任命文书里的 tag 已经说明过来龙去脉，主页再贴一枚标签既冗余又像判决书。
       * 健康跌破履职线这件事，属性面板本来就会把健康数值标红，不需要重复提示。 */
      post.innerHTML = '<span class="hero-ttl">职务　<b>' + (full || ttl) + '</b></span>';
      var post2 = h('div', 'hero-post2');
      post2.textContent = '岗位　' + placePath + (chief || !orgPath ? '' : '　' + orgPath);
      post.appendChild(post2);
      /* 地方风土（用户 m18907 / m19666）：经济与地域特色一句话，主页也要看得到。
       * 中央岗位不写风土（用户 m20325）→ placeFlavor 返回空串，这里就不再挂空行。 */
      if (pp.placeFlavor) {
        var flTxt = pp.placeFlavor(S);
        if (flTxt) {
          var foli = h('div', 'hero-post2 muted');
          foli.style.cssText = 'font-size:11.5px;color:var(--ink-3);margin-top:2px;';
          foli.textContent = '风土　' + flTxt;
          post.appendChild(foli);
        }
      }
    } else {
      post.innerHTML = '<b>' + S.post.title + '</b> · ' + (pp ? pp.orgPath(S) : S.post.deptName);
    }
    card.appendChild(post);

    var meta = h('div', 'hero-post muted');
    meta.textContent = S.age + ' 岁 · ' + E.monthLabel(S);
    card.appendChild(meta);

    var tenure = h('div', 'tenure');
    var labels = h('div', 'tenure-labels');
    
    /* 年限读数（用户 m02945）：层级年限 = 当前层级已任月数；岗位年限 = 当前岗位
     * 已任月数。之前把 stats.months % 12（全生涯余月）当成本级余月，读数错乱。 */
    var rankY = ST.rt.engine.getTenure(S, 'rank');
    var rankM = ST.rt.engine.tenureMonths ? ST.rt.engine.tenureMonths(S, 'rank') : 0;
    var postY = ST.rt.engine.getTenure(S, 'post');
    var postM = ST.rt.engine.tenureMonths ? ST.rt.engine.tenureMonths(S, 'post') : 0;
    labels.appendChild(h('span', null, '层级 ' + rankY + ' 年 ' + rankM + ' 月'));
    labels.appendChild(h('span', null, '岗位 ' + postY + ' 年 ' + postM + ' 月'));
    labels.appendChild(h('span', null, '距本级退休 ' + pg.yearsLeft + ' 年'));
    tenure.appendChild(labels);
    tenure.appendChild(progressBar(pg.pct));
    card.appendChild(tenure);

    var tip = h('div', 'tip-line');
    tip.textContent = '本级退休年龄 ' + pg.endAge + ' 岁；到达仍未晋升则本局结束。';
    card.appendChild(tip);

    return card;
  }

  /* ---------------- 功能入口（两套范式共用的同一份清单） ----------------
   * 用户 2026-11-08：文书和履历其实是一个页面，不该给两个按钮；该合并的合并。
   * 桌面渲染成右栏竖排菜单（navList），移动端渲染成底部 tab（tabBar）+「更多」页。
   * 十个入口里有两个（同僚/考核）尚未接入，两处都标「待接」，不装成可用。 */
  var NAV = [
    { key: 'archive',  ico: '📚', label: '档案', desc: '履历 · 文书 · 关键人物' },
    { key: 'save',     ico: '💾', label: '存档', desc: '存读档 · 槽位管理', on: openSave },
    { key: 'rest',     ico: '🩺', label: '休整', desc: '请假调养 · 恢复健康', on: openRest },
    { key: 'family',   ico: '🏠', label: '家属', desc: '婚姻 · 子女 · 家庭', on: openFamily },
    { key: 'assets',   ico: '💰', label: '资产', desc: '收入 · 房产 · 投资', on: openAssets },
    { key: 'projects', ico: '🏛', label: '项目', desc: '在手项目与推进', on: openProjects },
    { key: 'amb',      ico: '🎐', label: '环境音', desc: '合成五声琶音 · 随季节换调', on: toggleAmb },
    { key: 'cfg',      ico: '🔍', label: '自检', desc: 'L0 配置自检', on: openCfg },
    { key: 'peers',    ico: '👥', label: '同僚', desc: '关系网 · 未接入', off: true },
    { key: 'perf',     ico: '⚖', label: '考核', desc: '年度考核 · 未接入', off: true }
  ];

  /* 环境音开关（用户 2026-11-09：背景要定期轮换，声音也一样）。
   * 无配乐素材，用 WebAudio 合成五声琶音占位；调式随游戏内季节换。 */
  function toggleAmb() {
    var AMB = ST.view.amb;
    if (!AMB) return;
    var onv = AMB.toggle();
    render();
    if (ST.view.toast) {
      ST.view.toast(onv ? ('环境音已开：' + AMB.name() + '（音量很低，可在菜单里再关）')
                        : '环境音已关。');
    }
  }

  /* 游戏内季节：1-3 月春、4-6 夏、7-9 秋、10-12 冬。
   * 38 年 456 个月里画面底色跟着季节换 —— 固定一种底色必然看腻（用户 2026-11-09）。
   * 只动纸色不动卡色与字色，任何季节下正文对比度都不变。 */
  function applySeason() {
    var m = (S.date && S.date.m) || 1;
    var idx = Math.min(3, Math.floor((m - 1) / 3));
    var key = ['spring', 'summer', 'autumn', 'winter'][idx];
    document.body.setAttribute('data-season', key);
    if (ST.view.amb) ST.view.amb.setSeason(idx);
  }

  function navGo(it) {
    if (it.off) return;
    /* 档案在两套范式里落点不同：桌面开弹层，移动端切到「其他」页 */
    if (it.key === 'archive') {
      if (isNarrow()) setTab('more');
      else openArchive(curArc);
      return;
    }
    if (it.on) it.on();
  }

  /* 一个入口行（桌面右栏、移动端「更多」页共用） */
  function navItem(it) {
    var b = h('button', 'menu-item' + (it.off ? ' off' : ''));
    b.appendChild(h('span', 'mi-ico', it.ico));
    var mid = h('div', 'mi-mid');
    mid.appendChild(h('b', null, it.label));
    mid.appendChild(h('span', null, it.desc));
    b.appendChild(mid);
    if (it.off) b.appendChild(h('span', 'badge', '待接'));
    else b.appendChild(h('span', 'mi-go', '›'));
    b.addEventListener('click', function () { navGo(it); });
    return b;
  }

  /* 桌面右栏：竖排菜单。比横滑胶囊好在「一共几项」一眼看得见。
   * 家属/资产两项不再列入 —— 家业已经是常驻模块（桌面在中栏、移动端在第三个页签），
   * 菜单里再放一次会出现「同一件事两个入口、其中一个还是浮层」的分叉。 */
  function navList() {
    var nav = h('nav', 'menu card');
    nav.appendChild(h('div', 'menu-hd', '功能'));
    NAV.forEach(function (it) {
      if (it.key === 'family' || it.key === 'assets') return;
      nav.appendChild(navItem(it));
    });
    return nav;
  }

  /* 折叠卡：默认收起，只留一行摘要。主屏要让「本月待办」一屏放完。 */
  function foldCard(title, summaryText) {
    var d = document.createElement('details');
    d.className = 'card fold';
    var sm = document.createElement('summary');
    var hd = h('div', 'card-hd');
    hd.style.cssText = 'border:none;padding:0;margin:0;';
    hd.appendChild(h('h2', null, title));
    /* 摘要按「 · 」切成不可断的短段：窄屏（≤320px）折行时不会把分隔符孤立到行首 */
    var aside = h('span', 'aside');
    var txt = summaryText || '';
    if (txt.indexOf(' · ') >= 0) {
      txt.split(' · ').forEach(function (part, k, arr) {
        aside.appendChild(h('span', 'seg', part + (k < arr.length - 1 ? ' ·' : '')));
      });
    } else {
      aside.textContent = txt;
    }
    hd.appendChild(aside);
    sm.appendChild(hd);
    d.appendChild(sm);
    return d;
  }

  /* ---------------- 仕途进度（6.2 三时限 + 6.4 自主申请） ----------------
   * 用户反馈：整个过程不知道自己有没有晋升。这里把「还差什么」直接摊在主页。 */
  function promoBar() {
    var PR = ST.svc.promote;
    if (!PR || !PR.canApply) return h('div');
    var ca = PR.canApply(S);
    if (ca.max) return h('div');

    var bar = h('button', 'promobar' + (ca.ok ? ' ready' : ''));
    var l = h('div', 'pm-l');
    l.appendChild(h('b', null, ca.ok ? '可以申请晋升' : '晋升进度'));
    var short = ca.items.filter(function (x) { return !x.ok; }).map(function (x) {
      return x.label + ' ' + (x.curText || (x.cur + (x.unit || ''))) + '/' + x.need + (x.unit || '');
    });
    l.appendChild(h('span', 'pm-s', short.length ? short.join(' · ') : '条件已满足，按「申请晋升」试试'));
    bar.appendChild(l);
    bar.appendChild(h('span', 'pm-r', '›'));
    bar.addEventListener('click', openPromo);
    return bar;
  }

  function openPromo() {
    var PR = ST.svc.promote;
    var ca = PR.canApply(S);
    var sh = sheet('仕途进度 · ' + rankName(S.lv));
    var tip = h('div', 'muted');
    tip.style.cssText = 'font-size:12.5px;line-height:1.8;margin:4px 0 10px;';
    tip.textContent = ca.max ? '已经到最高职级。'
      : '晋升要同时满足层级年限与岗位年限（6.2）。满足后可自行申请（6.4）；上级也会在年度评定里提拔。';
    sh.body.appendChild(tip);

    ca.items.forEach(function (x) {
      var row = h('div', 'pm-row' + (x.ok ? ' ok' : ''));
      row.appendChild(h('span', 'k', x.ok ? '✓' : '·'));
      row.appendChild(h('span', 'n', x.label));
      row.appendChild(h('span', 'v', (x.curText || (x.cur + (x.unit || ''))) + ' / ' + x.need + (x.unit || '')));
      sh.body.appendChild(row);
    });

    if (!ca.max) {
      var extra = h('div', 'muted');
      extra.style.cssText = 'font-size:12px;line-height:1.8;margin-top:10px;color:var(--ink-3);';
      extra.textContent = '当前评估分 S=' + (ca.S || 0).toFixed(2) + '　岗位匹配 pv=' + (ca.pv || 0).toFixed(2) +
        '　本次晋升机会 ' + Math.round((ca.p || 0) * 100) + '%　（同岗多人竞争，S 越高越占优）' +
        (ca.fame ? '\n本年「风评清廉」在册：组织评价好，评估与过会都略有加分。' : '');
      sh.body.appendChild(extra);
    }

    /* 用户 m08530⑧：自主申请一年只能申请一次，申请后按钮即置灰（次年恢复）。
     * 另一条通道是「上级发起考核」，不受此限——见 yearlyReview()。 */
    var asked = (S.promoAskY === S.date.y);
    var canAsk = ca.ok && !asked;

    var btn = h('button', 'btn primary');
    btn.style.cssText = 'width:100%;margin-top:14px;';
    btn.textContent = asked ? '本年度已申请过，次年可再申请'
      : (ca.ok ? '申请晋升' : '条件未满足，暂不能申请');
    btn.disabled = !canAsk;
    if (!canAsk) btn.style.opacity = '.45';
    btn.addEventListener('click', function () {
      if (!canAsk) return;
      S.promoAskY = S.date.y;          // 申请即占用本年名额
      var r = PR.tryPromote(S);
      if (!r.called) {
        S.promoAskY = null;              // 压根没提交成功，不占用本年名额
        sh.close(); alertBox(r.reason || '本次不能申请'); return;
      }
      if (r.ok) {
        /* 6.5：晋升成功不是直接上任，先推 6 个岗位让玩家挑 */
        if (ST.svc.offers) ST.svc.offers.makePending(S, 'promote');
        ST.rt.save.write(S);
        sh.close();
        render();
        openOffer();
      } else {
        /* 没通过：给出明确的反馈，并累计停留修正 */
        PR.bumpStay(S, false);
        /* tryPromote 返回 { called, roll, ok, info }，概率在 info.p 里；
         * 早先直接读 r.p 得到 undefined → 界面出现「本次机会 NaN%」（用户 m08530⑧） */
        var rp = (r.info && typeof r.info.p === 'number') ? r.info.p : (ca.p || 0);
        S.lastEval = { y: S.date.y, m: S.date.m, result: 'apply-fail', p: rp };
        ST.rt.save.write(S);
        sh.close();
        render();
        alertBox('本次申请未通过（本次机会 ' + Math.round(rp * 100) + '%）。停留时间会累积为下次的优势。');
      }
    });
    sh.body.appendChild(btn);
    return sh;
  }

  function alertBox(msg) {
    var sh = sheet('提示');
    var d = h('div');
    d.style.cssText = 'font-size:13.5px;line-height:1.9;padding:6px 0 14px;';
    d.textContent = msg;
    sh.body.appendChild(d);
    var b = h('button', 'btn primary');
    b.style.cssText = 'width:100%;';
    b.textContent = '知道了';
    b.addEventListener('click', sh.close);
    sh.body.appendChild(b);
  }

  function rankName(lv) {
    var R = ST.cfg.ranks;
    var r = (R.byLv ? R.byLv(lv) : null) || (R.levels && R.levels[lv]);
    return (r && r.name) || ('lv' + lv);
  }

  /* 面板数值精度：小额单位（万元/年、万元/亩、%/年）保留 1 位小数，
   * 其余按整数，避免「居民收入 2.4 万」被四舍五入成「2 万」。 */
  function panelDec(p) {
    return (p.unit === '万元/年' || p.unit === '万元/亩' || p.unit === '%/年') ? 1 : 0;
  }
  function panelShow(p, v) {
    if (typeof v !== 'number') return '-';
    return panelDec(p) ? v.toFixed(1) : String(Math.round(v));
  }

  /* ---------------- 3.4.2 条线（部门）面板 ----------------
   * 用户 m05689 ③⑤：市直部门看到的是「部门那套」，不是辖区政府那套。
   * 3.4.2：环境/债务/地块 三格替换为 部门预算 / 年度重大项目·专项 / 条线专项指标；
   * GDP、财政收入、人口、收入、地价、融资成本 沿用辖区口径作背景。 */
  function deptLineName() {
    var P = ST.cfg.panel;
    if (!P || !P.lineKeyOfDept) return null;
    /* 主口径必须是 lineKeyOfDept（3.5.7 总册），不是 lineOfDept（旧的粗别名表）：
     * 「县人民政府」里跨词边界出现了「民政」二字，走粗表会被判成民政条线并
     * 错出一张民政的部门面板（用户 m07406③）。 */
    var ln = P.lineKeyOfDept(S.post && S.post.deptName);
    if (!ln || ln === 'gov') return null;      // 政府综合口看「地方基本面」，不另出部门面板
    if (ln === '__dept') return null;
    return ln;
  }
  /* 局部确定性哈希（FNV-1a）：同一局面每次渲染得到同一个数 */
  function h32(str) {
    var h = 2166136261 >>> 0;
    str = String(str);
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h >>> 0;
  }

  function deptPanelCard() {
    var P = ST.cfg.panel, LO = P.lineOverride;
    /* 用户 m08530⑤：科员/主任科员没有任何审批权、对部门影响也小 → 部门面板也不显示 */
    if ((S.lv || 0) < 2) return null;
    var line = deptLineName();
    if (!line || !LO) return null;
    var generic = (line === '__dept');
    var share = (!generic && LO.lineShare) ? LO.lineShare[line] : null;
    var metrics = (!generic && LO.lineMetric && LO.lineMetric[line]) ||
      (generic ? ['职责事项办理量', '时限达标率', '群众投诉办结率'] : []);

    /* 部门预算 = 辖区财力 × 条线常规占比（P0163 口径） */
    var budget = S.panels && typeof S.panels.budget === 'number' ? S.panels.budget : 0;
    var sharePct, budgetTxt;
    if (share && share.length === 2) {
      sharePct = (share[0] + share[1]) / 2;
      budgetTxt = (budget * sharePct / 100).toFixed(2) + ' 亿元';
    } else if (share === 'fund') {
      budgetTxt = '走政府性基金口径';
    } else if (share === 'vertical') {
      budgetTxt = '垂直管理·不占地方财力';
    } else if (share === 'monopoly') {
      budgetTxt = '专营税利另计';
    } else {
      budgetTxt = '无固定占比（按项目审批）';
    }

    /* 年度重大项目·专项数：本部门当年在手事项量级（确定性派生） */
    var lineLabel = generic ? ((S.post && S.post.deptName) || '本部门') : line;
    var nProj = 4 + Math.floor(h32([S.seed, S.date.y, lineLabel, 'proj'].join('|')) % 11);

    var summary = '部门预算 ' + (sharePct ? sharePct.toFixed(0) + '%' : '—') +
      ' · 年度专项 ' + nProj + ' 项';
    var card = foldCard('部门 · ' + lineLabel, summary);

    var grid = h('div', 'grid2');
    grid.appendChild(statRow('部门预算（年度可支配）', budgetTxt,
      sharePct ? Math.min(1, sharePct / 25) : 0.3, 'c-blue', null, 0));
    grid.appendChild(statRow('年度重大项目·专项', String(nProj) + ' 项',
      Math.min(1, nProj / 16), 'c-gold', null, 0));
    card.appendChild(grid);

    /* 条线专项指标：名称 + 本年达成度（按绩效折算，逐条错开避免全一样） */
    if (metrics.length) {
      var pf = ST.svc.perf ? ST.svc.perf.yearScore(S) : { score: 60 };
      var base = Math.max(0, Math.min(100, pf.score));
      metrics.forEach(function (m, i) {
        var v = Math.round(Math.max(5, Math.min(99, base + ((i * 7) % 13) - 6)));
        card.appendChild(statRow(m, v + '%', v / 100,
          v >= 80 ? 'c-green' : (v >= 60 ? 'c-gold' : 'c-red'), null, 0));
      });
    }
    return card;
  }

  function panelCard() {
    /* 用户 m05689⑤ + m08530⑤：科员/主任科员没有审批权、对地方影响小 → 两项面板都不显示；
     * 副科级（lv≥2）起才展示地方基本面；中央部委（band='national'）不属地方辖区，
     * 跳过地方面板、只出部门面板（用户 m08530⑤「中央部委除外」）。 */
    if ((S.lv || 0) < 2) return null;
    if (S.post && S.post.band === 'national') return null;
    var keys = cfgPanels().slice(0, 3).map(function (p) {
      return p.short + ' ' + panelShow(p, S.panels[p.key]);
    }).join(' · ');
    var card = foldCard('地方基本面', keys);

    var grid = h('div', 'grid2');
    var band = (S.post && S.post.band) || 'county';
    cfgPanels().forEach(function (p) {
      var v = S.panels[p.key];
      if (typeof v !== 'number') v = (typeof p.init === 'number' ? p.init : 50);
      /* 进度条刻度：优先用本级区间的上沿，避免「可用地块 5 万亩 vs 上限 90 万亩」这种几乎为空的条 */
      var lv = p.initByLevel && p.initByLevel[band];
      var max = p.max || 100, min = p.min || 0;
      if (lv && lv.length === 2) { max = Math.max(lv[1], v * 1.2); min = 0; }
      var pct = (v - min) / Math.max(1e-6, max - min);
      var fl = (S._flash && S._flash.panel && S._flash.panel[p.key]) || 0;
      grid.appendChild(statRow(p.name, panelShow(p, v), pct, panelColor(p.key), p.unit, fl));
    });
    card.appendChild(grid);
    return card;
  }

  function attrCard() {
    var pf0 = ST.svc.perf ? ST.svc.perf.yearScore(S) : { score: 0, band: 'pass' };
    var summary = '绩效 ' + pf0.score + ' · 健康 ' + Math.round(S.attrs.health) +
      ' · 口碑 ' + Math.round(S.attrs.rep) + ' · 风险 ' + Math.round(S.attrs.risk) +
      ' · 政绩 ' + Math.round(ST.model.polTotal(S));
    var card = foldCard('自身状态', summary);

    /* 当年绩效（4.1 用户口径 m01617）：办一件事记一次档位分，年度取平均 */
    if (ST.svc.perf) {
      var pf = ST.svc.perf.yearScore(S);
      var bn = ST.svc.perf.bandName[pf.band] || pf.band;
      card.appendChild(statRow('本年绩效（' + bn + '）', String(pf.score),
        pf.score / 100, pf.band === 'fail' ? 'c-red' : 'c-green', '分', 0));
      var pn = h('div', 'muted');
      pn.style.cssText = 'font-size:11.5px;margin:-2px 0 6px;';
      pn.textContent = '已办 ' + pf.parts.count + ' 件：优秀 ' + pf.parts.byTier.great +
        ' · 良好 ' + pf.parts.byTier.good + ' · 合格 ' + pf.parts.byTier.pass +
        ' · 不合格 ' + pf.parts.byTier.poor + '（年度取平均，年底结算晋升）';
      card.appendChild(pn);
    }

    ST.model.ATTRS.forEach(function (a) {
      var v = S.attrs[a.key] || 0;
      var denom = a.max >= 1000 ? 200 : 100;      // 政绩是累计值，进度条按 200 做刻度
      var fl2 = (S._flash && S._flash.attr && S._flash.attr[a.key]) || 0;
      /* 风险是「越大越危险」的反向指标：低绿、中金、高红；
       * 其余属性越高越好（健康专门用红条，因为它是资源不是评价）。 */
      var cls = a.key === 'health' ? 'c-red' : a.key === 'pol' ? 'c-gold'
        : a.key === 'risk' ? (v >= 55 ? 'c-red' : (v >= 35 ? 'c-gold' : 'c-green')) : 'c-blue';
      card.appendChild(statRow(a.name, String(Math.round(v)), v / denom, cls, null, fl2));
    });

    /* 薪酬与处分状态（4.3 / 5.1）*/
    if (ST.svc.salary && S.pay) {
      var row = h('div', 'payrow');
      row.appendChild(h('span', 'k', '存款'));
      row.appendChild(h('b', null, ST.svc.salary.format(S.money)));
      row.appendChild(h('span', 'k', '月薪'));
      row.appendChild(h('b', null, String(ST.svc.salary.monthly(S))));
      row.appendChild(h('span', 'k', '年终补贴'));
      row.appendChild(h('b', null, ST.svc.salary.format(ST.svc.salary.yearEndSubsidy(S))));
      card.appendChild(row);

      /* 每月开销（用户 m14808）：工资不是白拿的，日子要花钱 */
      if (ST.svc.expense && ST.svc.expense.monthly) {
        var xm = ST.svc.expense.monthly(S);
        var due = (ST.svc.asset && ST.svc.asset.monthlyDue) ? ST.svc.asset.monthlyDue(S) : 0;
        var row2 = h('div', 'payrow');
        row2.appendChild(h('span', 'k', '月支出'));
        row2.appendChild(h('b', null, String(xm + due)));
        row2.appendChild(h('span', 'k', '每月结余'));
        var net = ST.svc.salary.monthly(S) - xm - due;
        var nb = h('b', null, (net < 0 ? '− ' : '') + Math.abs(net));
        if (net < 0) nb.style.color = 'var(--red,#8C1F28)';
        row2.appendChild(nb);
        card.appendChild(row2);
      }
    }
    if (ST.svc.punish && ST.svc.punish.frozen(S)) {
      var act = ST.svc.punish.active(S);
      var pn2 = h('div', 'punishrow');
      pn2.appendChild(h('span', 'tag', '处分期内'));
      pn2.appendChild(h('span', null, act.map(function (p) {
        return p.name + '（还剩 ' + Math.max(0, p.endY - S.date.y) + ' 年）';
      }).join('、') + '　期间不得晋升、不得评优'));
      card.appendChild(pn2);
    }

    var note = h('div', 'muted');
    note.style.cssText = 'font-size:11.5px;margin-top:6px;';
    note.textContent = '政绩为跨年累计值，不清零；其余四项 0~100。';
    card.appendChild(note);
    return card;
  }

  function eventCard() {
    if (!ST.view.events) return h('div', 'card', '事件屏未加载');
    return ST.view.events.card(S, render);
  }

  function endingCard() {
    var e = S.over && S.over.ending;
    var card = h('div', 'card ending');
    card.appendChild(h('div', 'tier', e ? e.name : '本局结束'));
    card.appendChild(h('div', 'phrase', (e && e.phrase) || '到点下车。'));
    var lines = [
      '终局职级：' + rankName(S.lv),
      '在职 ' + S.date.y + ' 年 · ' + S.age + ' 岁',
      '政绩累计：' + ST.model.polTotal(S),
      '口碑 ' + Math.round(S.attrs.rep) + ' · 僚属 ' + Math.round(S.attrs.sub) +
        ' · 人脉 ' + Math.round(S.attrs.net) + ' · 风险 ' + Math.round(S.attrs.risk) +
        ' · 健康 ' + Math.round(S.attrs.health)
    ];
    lines.forEach(function (t) {
      card.appendChild(h('div', 'muted', t));
    });
    var again = h('button', 'btn primary');
    again.textContent = '重新开局';
    again.style.marginTop = '16px';
    again.addEventListener('click', function () {
      ST.rt.save.clear();
      location.reload();
    });
    card.appendChild(again);
    return card;
  }

  function logBox() {
    var b = h('div', 'log');
    if (!toast.length) {
      b.appendChild(h('span', 'muted', '这个月还没发生什么——办完事、结束本月，结果都会记在这里。'));
      return b;
    }
    toast.forEach(function (t) {
      var row = h('div', 'row');
      row.appendChild(h('span', 'dot', '·'));
      row.appendChild(h('span', null, t));
      b.appendChild(row);
    });
    return b;
  }

  /* 主操作：结束本月 / 还差几件。桌面放底部操作条，移动端放底部 tab 中格。 */
  function nextButton(compact) {
    var next = h('button', 'btn primary');
    var left = ST.view.events ? ST.view.events.slotsLeft(S) : 0;
    var reqN = ST.view.events && ST.view.events.requiredLeft ? ST.view.events.requiredLeft(S) : 0;
    /* 移动端底栏一格要放下四个页签，文案用短版（用户 2026-11-08：底部固定、该合的合） */
    next.textContent = S.over ? (compact ? '已结束' : '本局已结束')
      : (reqN > 0 ? (compact ? '必办 ' + reqN : '先办 ' + reqN + ' 件必办事项')
      : (left > 0 ? (compact ? '待办 ' + left : '还有 ' + left + ' 件待办') : '结束本月 ›'));
    if (S.over) next.disabled = true;
    if (!S.over && (left > 0 || reqN > 0)) next.classList.add('waiting');
    next.addEventListener('click', step);
    return next;
  }

  /* 重开：清档 + 重新立名入职。桌面在底部条，移动端在「更多」页。 */
  function doReset() {
    if (!confirm('重开一局？当前进度会丢失。')) return;
    /* 用户 m10955①：原来这里传 newRun(0)，而 E.newRun 的种子逻辑是
     * `if (!seed && seed !== 0) seed = Date.now()` —— 传 0 会被当成「明确指定 0」，
     * 于是每次重开都是同一个世界、同一批事件，看起来像「点了没反应，
     * 非得刷新页面才换一局」。这里不传参，让它按时间取种子。 */
    ST.rt.save.clear();
    S = ST.rt.engine.newRun();
    ST.rt.save.write(S);
    toast = [];
    famNotice = '';
    /* 浮层（入职通知/择岗/面板）都要摘掉，否则重开后还压在旧内容上 */
    var masks = document.querySelectorAll('.cfg-panel');
    for (var i = 0; i < masks.length; i++) {
      if (masks[i].parentNode) masks[i].parentNode.removeChild(masks[i]);
    }
    window.scrollTo(0, 0);
    setTab('home');
    render();
    /* 重开=重新立名、重新入职，不刷新页面也要走完整流程 */
    openStart(function () {
      if (S.entry && !S.entry.accepted && !S.over) openEntry();
    });
  }

  function actions() {
    var bar = h('div', 'actions');
    var inner = h('div', 'actions-inner');
    inner.appendChild(nextButton());
    var reset = h('button', 'btn ghost', '重开');
    reset.addEventListener('click', doReset);
    inner.appendChild(reset);
    bar.appendChild(inner);
    return bar;
  }

  /* ---------------- 交互 ---------------- */
  function step() {
    if (!S || S.over) return;
    /* 上级决定的调动/晋升优先级最高（用户 m02947）：待择岗未定就不放行下个月，
     * 直接把择岗浮层弹出来——否则玩家可以一直点下月，任命永远不落地。 */
    if (S.pendingOffer && ST.svc.offers) { openOffer(); return; }
    /* 2.3 + 3.5.1：3 件既是上限也是下限，没办满不能进下个月 */
    var left = ST.view.events ? ST.view.events.slotsLeft(S) : 0;
    var req = ST.view.events && ST.view.events.requiredLeft ? ST.view.events.requiredLeft(S) : 0;
    if (left > 0 || req > 0) {
      pushLog(left > 0 ? ('还有 ' + left + ' 件事没办，办满 3 件才能进入下个月。')
                       : ('还有 ' + req + ' 件已恶化的事务必须处理。'));
      render();
      return;
    }
    var r = ST.rt.engine.nextMonth(S);
    if (r.log && r.log.length) r.log.forEach(pushLog);
    else if (S.date.m === 1) pushLog('第 ' + S.date.y + ' 年开始了。');
    if (S.over) pushLog('本局结束：' + (S.over.ending ? S.over.ending.name : ''));
    /* 突发事件弹窗（3.5.1 第 2 类）：每月最多弹一次，办完之前不进下月 */
    var incShown = maybePopIncident();
    /* 晋升/重用产生的待择岗必须当场弹窗（用户 m02917：只进日志不弹，玩家永远
     * 不知道要择岗，人事窗口从此卡死）。之前 openOffer 只在 mount 时弹一次。 */
    var pendNow = S.pendingOffer && !S.over;
    ST.rt.save.write(S);
    render();
    if (incShown) {
      setTimeout(function () {
        ST.view.events.openIncident(S, null, function () {
          render();
          if (pendNow && S.pendingOffer && !S.over) openOffer();
        });
      }, 400);
    } else if (pendNow) {
      setTimeout(openOffer, 300);
    }
  }

  /* 本月有未处理的突发事件且本月尚未弹过 → 返回 true（弹窗稍后由调用方开） */
  function maybePopIncident() {
    if (!S || S.over || !ST.view.events || !ST.view.events.openIncident || !S.monthEvents) return false;
    var q = S.monthEvents.incidentQueue || [];
    if (!q.length || S.monthEvents.incidentShown) return false;
    S.monthEvents.incidentShown = true;
    return true;
  }

  /* ---------------- 通用浮层 ---------------- */
  function sheet(title) {
    var mask = h('div', 'cfg-panel');
    var body = h('div', 'cfg-sheet');
    var hd = h('div', 'row-between');
    hd.appendChild(h('h3', null, title));
    var x = h('button', 'btn ghost sm', '✕');
    hd.appendChild(x);
    body.appendChild(hd);
    mask.appendChild(body);
    function close() { if (mask.parentNode) document.body.removeChild(mask); }
    x.addEventListener('click', close);
    mask.addEventListener('click', function (ev) { if (ev.target === mask) close(); });
    document.body.appendChild(mask);
    return { mask: mask, body: body, close: close };
  }

  function kv(k, v) {
    var row = h('div', 'kv-row');
    row.appendChild(h('span', 'k', k));
    row.appendChild(h('span', 'v', String(v)));
    row.style.cssText = 'display:flex;justify-content:space-between;gap:12px;padding:5px 0;' +
      'border-bottom:1px dashed var(--line);font-size:12.5px;';
    return row;
  }

  /* ---------------- 3.1 家庭关系（相亲 / 婚后） ---------------- */
  var famNotice = '';

  /* 好感条 */
  function loveBar(v) {
    var wrap = h('div');
    wrap.style.cssText = 'margin:8px 0 6px;';
    var bar = h('div', 'progress');
    var fill = h('i');
    fill.style.width = Math.max(0, Math.min(100, v)) + '%';
    bar.appendChild(fill);
    wrap.appendChild(bar);
    var t = h('div', 'muted');
    t.style.cssText = 'font-size:11px;margin-top:4px;color:var(--ink-3);';
    t.textContent = '感情 ' + v + ' / 100';
    wrap.appendChild(t);
    return wrap;
  }

  /* 处对象 / 过日子：每月每样各一次，做过就灰 */
  function actButtons(sh, F, f, list, after) {
    list.forEach(function (def) {
      var left = F.actLeft(f, S, def.key);
      var b = h('button', 'opt-btn');
      b.style.cssText = 'margin-top:6px;';
      if (!left) { b.disabled = true; b.className = 'opt-btn ghost'; }
      var price = def.cost ? (def.cost / 10000).toFixed(2) + ' 万元' : '不花钱';
      b.textContent = def.name + '（' + price + '，感情 +' + def.love[0] + '~' + def.love[1] + '）' +
        (left ? '' : '　本月已做');
      b.addEventListener('click', function () {
        var r = F.act(S, def.key);
        if (!r.ok) { famNotice = r.msg; }
        else { famNotice = r.name + '：感情 +' + r.add + '，现在 ' + r.love + ' / 100。'; }
        ST.rt.save.write(S);
        after();
      });
      sh.body.appendChild(b);
      var d = h('div', 'muted');
      d.style.cssText = 'font-size:11px;line-height:1.6;margin-top:3px;color:var(--ink-3);';
      d.textContent = def.desc;
      sh.body.appendChild(d);
    });
  }

  /* 家庭内容构建。host 为空＝弹层（桌面右栏菜单进入）；host 为容器＝内联进「家业」页。
   * 两种落点共用同一份构建逻辑，操作后的收尾统一走 refresh()，免得改一处忘一处。 */
  function openFamily(host) {
    var F = ST.svc.family;
    if (!F) return;
    var f = F.init(S);
    var sh = host || sheet('家庭');
    function refresh() {
      if (host) { render(); return; }        /* 页面模式：整页重绘，本段重新构建 */
      sh.close(); render(); openFamily();
    }

    if (famNotice) {
      var nt = h('div', 'muted');
      nt.style.cssText = 'font-size:12px;line-height:1.7;margin:0 0 10px;color:var(--red);';
      nt.textContent = famNotice;
      sh.body.appendChild(nt);
      famNotice = '';
    }

    /* 接触期：还没成家，正在处 */
    if (!f.married && f.courting) {
      var inlove = f.courting;
      var cc = h('div', 'card');
      cc.style.cssText = 'margin:0;';
      var chd = h('div', 'card-hd');
      chd.appendChild(h('h2', null, inlove.name));
      chd.appendChild(h('span', 'aside', '接触中'));
      cc.appendChild(chd);
      var crows = [
        ['条件', inlove.bg.name + ' · ' + inlove.trait.name],
        ['娘家', inlove.fam.name],
        ['认识', F.courtMonths(S) + ' 个月（' + f.courtSince.y + ' 年 ' + f.courtSince.m + ' 月起）'],
        ['带来', '人脉 ' + (inlove.net > 0 ? '+' : '') + inlove.net + '　口碑 ' + (inlove.rep > 0 ? '+' : '') + inlove.rep + '　家人出事概率 ×' + inlove.risk]
      ];
      crows.forEach(function (r) {
        var d = h('div', 'muted');
        d.style.cssText = 'font-size:12.5px;line-height:1.9;';
        d.textContent = r[0] + '　' + r[1];
        cc.appendChild(d);
      });
      cc.appendChild(loveBar(f.love));
      sh.body.appendChild(cc);

      var ctip = h('div', 'muted');
      ctip.style.cssText = 'font-size:12px;line-height:1.8;margin:10px 0 2px;';
      ctip.textContent = '接触期：多相处几次，感情到 60 以上、并且认识满 3 个月，才能去登记。' +
        '处满 ' + F.COURT.giveUpMonths + ' 个月还没结果，这桩事就淡了。每一项每月只能做一次。';
      sh.body.appendChild(ctip);

      actButtons(sh, F, f, F.ACTS, refresh);

      if (F.canMarry(S)) {
        var mb = h('button', 'btn primary');
        mb.style.cssText = 'margin-top:14px;width:100%;';
        mb.textContent = '去登记结婚';
        mb.addEventListener('click', function () {
          var sp = f.courting;
          F.marry(S);
          famNotice = '与' + sp.name + '登记结婚。感情 ' + Math.round(f.love) + ' / 100。';
          ST.rt.save.write(S);
          refresh();
        });
        sh.body.appendChild(mb);
      } else {
        var gap = h('div', 'muted');
        gap.style.cssText = 'font-size:12px;margin-top:12px;color:var(--ink-3);line-height:1.7;';
        var need = [];
        if (f.love < F.COURT.marryLove) need.push('感情还差 ' + (F.COURT.marryLove - f.love) + ' 点');
        if (F.courtMonths(S) < F.COURT.minMonths) need.push('认识满 3 个月再说');
        gap.textContent = '还不能登记：' + need.join('，') + '。';
        sh.body.appendChild(gap);
      }

      var drop = h('button', 'ev-skip', '相处下来不合适，就到这里 ›');
      drop.addEventListener('click', function () {
        F.dropCourt(S, 1);
        famNotice = '这桩事散了。';
        ST.rt.save.write(S);
        refresh();
      });
      sh.body.appendChild(drop);
      return sh;
    }

    if (!f.married) {
      var tip = h('div', 'muted');
      tip.style.cssText = 'font-size:12.5px;line-height:1.8;margin:4px 0 10px;';
      tip.textContent = f.divorced ? '目前离异。再成立家庭，感情要从头处。' : '尚未成家。成了家，人脉与口碑会有变化；家里的事也要管。';
      sh.body.appendChild(tip);
      if (F.canMeet(S)) {
        var b = h('button', 'offer-row');
        b.appendChild(h('b', null, '安排一次见面'));
        var d2 = h('div', 'muted');
        d2.style.cssText = 'font-size:11.5px;margin-top:4px;';
        d2.textContent = '会给你 4 位条件不同的人。选定一位先进接触期处一处，处得好再谈婚嫁；也可以都不选（两年后再给机会）。';
        b.appendChild(d2);
        b.addEventListener('click', function () {
          openMatch(host ? refresh : null);
        });
        sh.body.appendChild(b);
      } else {
        var no = h('div', 'muted');
        no.style.cssText = 'font-size:12px;margin-top:8px;';
        no.textContent = S.age < 24 ? '年纪还轻（24 岁起可安排见面）。' : '上次见过之后，隔两年再安排。';
        sh.body.appendChild(no);
      }
      return sh;
    }

    var c = f.spouse;
    var card = h('div', 'card');
    card.style.cssText = 'margin:0;';
    var hd = h('div', 'card-hd');
    hd.appendChild(h('h2', null, c.name));
    hd.appendChild(h('span', 'aside', c.bg.name + ' · ' + c.trait.name));
    card.appendChild(hd);
    var rows = [
      ['娘家', c.fam.name],
      ['感情', f.love + ' / 100' + (f.love < 40 ? '（不睦，影响晋升）' : f.love < 60 ? '（有点淡）' : '（和睦）')],
      ['成婚', f.since ? (f.since.y + ' 年 ' + f.since.m + ' 月') : '—'],
      ['带来', '人脉 ' + (c.net > 0 ? '+' : '') + c.net + '　口碑 ' + (c.rep > 0 ? '+' : '') + c.rep + '　家人出事概率 ×' + c.risk],
      ['子女', (f.kids || 0) + ' 个']
    ];
    rows.forEach(function (r) {
      var d = h('div', 'muted');
      d.style.cssText = 'font-size:12.5px;line-height:1.9;';
      d.textContent = r[0] + '　' + r[1];
      card.appendChild(d);
    });
    card.appendChild(loveBar(f.love));
    sh.body.appendChild(card);

    /* 婚后日常：日子也要经营 */
    var htip = h('div', 'muted');
    htip.style.cssText = 'font-size:12px;line-height:1.8;margin:10px 0 2px;';
    htip.textContent = '婚后感情同样会自然淡下去。下面这些每月各能做一次，做一次补一点。';
    sh.body.appendChild(htip);
    actButtons(sh, F, f, F.HOME, refresh);

    if (F.canChild(S)) {
      var kb = h('button', 'btn primary');
      kb.style.cssText = 'margin-top:12px;width:100%;';
      kb.textContent = '商量要个孩子';
      kb.addEventListener('click', function () {
        var r = F.haveChild(S);
        famNotice = r ? ('添了一个孩子，现在 ' + r.kids + ' 个，花费 ' + (r.cost / 10000).toFixed(2) + ' 万元。')
          : '眼下还不合适。';
        ST.rt.save.write(S);
        refresh();
      });
      sh.body.appendChild(kb);
    } else if ((f.kids || 0) < 3 && S.age <= 46 && f.love < 50) {
      var kn = h('div', 'muted');
      kn.style.cssText = 'font-size:11.5px;margin-top:10px;color:var(--ink-3);';
      kn.textContent = '感情低于 50，暂时没心思谈孩子的事。';
      sh.body.appendChild(kn);
    }

    var note = h('div', 'muted');
    note.style.cssText = 'font-size:11.5px;margin-top:10px;line-height:1.7;color:var(--ink-3);';
    note.textContent = '感情每年会自然变化，事件里对家人的态度也会影响它。感情低于 40 会影响晋升评定；低于 20 有离婚风险。家人收礼会推高审查风险。';
    sh.body.appendChild(note);
    return sh;
  }

  function openMatch(after) {
    var F = ST.svc.family;
    var cands = F.offers(S, 4);
    var sh = sheet('相亲 · 见 4 位');
    function fin() {
      if (after) { sh.close(); after(); return; }
      sh.close(); render(); openFamily();
    }
    var tip = h('div', 'muted');
    tip.style.cssText = 'font-size:12.5px;line-height:1.8;margin:4px 0 10px;';
    tip.textContent = '选定一位先进接触期，处得好再谈婚嫁；不选也可以。婚姻改变人脉与口碑，也带来家里的风险。';
    sh.body.appendChild(tip);

    cands.forEach(function (c) {
      var row = h('button', 'offer-row');
      var t = h('div');
      var head = h('div');
      head.appendChild(h('b', null, c.name));
      head.appendChild(h('span', 'badge', '　' + c.bg.name));
      t.appendChild(head);
      var d = h('div', 'muted');
      d.style.cssText = 'font-size:11.5px;margin-top:4px;line-height:1.6;';
      d.textContent = c.desc + '　' + c.trait.name + '　' + c.fam.name;
      t.appendChild(d);
      var m = h('div');
      m.style.cssText = 'font-size:11.5px;margin-top:6px;display:flex;gap:10px;color:var(--ink-2);';
      m.appendChild(h('span', null, '人脉 ' + (c.net > 0 ? '+' : '') + c.net));
      m.appendChild(h('span', null, '口碑 ' + (c.rep > 0 ? '+' : '') + c.rep));
      m.appendChild(h('span', null, '家人风险 ×' + c.risk));
      t.appendChild(m);
      row.appendChild(t);
      row.addEventListener('click', function () {
        F.startCourt(S, c);
        famNotice = '与' + c.name + '开始接触。往后每个月可以看场电影、吃顿饭或者出去走走，把感情处上来。';
        ST.rt.save.write(S);
        fin();
      });
      sh.body.appendChild(row);
    });

    var skip = h('button', 'ev-skip', '这次都不合适，两年后再说 ›');
    skip.addEventListener('click', function () {
      F.skip(S);
      ST.rt.save.write(S);
      fin();
    });
    sh.body.appendChild(skip);
    return sh;
  }

  /* ---------------- 3.1.1 健康恢复（玩家主动入口） ---------------- */
  function openRest() {
    var R = ST.svc.rest;
    if (!R) return;
    var sh = sheet('休整');
    var tip = h('div', 'muted');
    tip.style.cssText = 'font-size:12.5px;line-height:1.8;margin:4px 0 12px;color:var(--ink-3);';
    tip.textContent = '健康是月度账：每月三件事办下来要耗 15~18 点（较真更费，按惯例最省），' +
      '免费运动 +3、修养 +8、疗养 +20、请假一周 +15，所以想持平每月至少得动一次。' +
      '健康跌破 60 就认定为无法履职：够格提拔的升职级、但只能去闲职等退休；不够格的任期届满平调闲职。' +
      '当前健康 ' + Math.round(S.attrs.health) + '／100，存款 ' + fmtMoney(S.money || 0) + '。';
    sh.body.appendChild(tip);

    R.LIST.forEach(function (it) {
      var info = R.info(it.key);
      var chk = R.can(S, it.key);
      var row = h('button', 'offer-row');
      row.style.opacity = chk.ok ? '1' : '.45';
      var t = h('div');
      t.appendChild(h('b', null, it.name));
      var d = h('div', 'muted');
      d.style.cssText = 'font-size:11.5px;margin-top:3px;line-height:1.55;';
      d.textContent = it.desc;
      t.appendChild(d);
      row.appendChild(t);
      var meta = h('div');
      meta.style.cssText = 'font-size:11.5px;margin-top:6px;display:flex;gap:10px;color:var(--ink-2);';
      meta.appendChild(h('span', null, info.cost ? ('花费 ' + fmtMoney(info.cost)) : '不花钱'));
      meta.appendChild(h('span', null, '健康 +' + info.health));
      if (info.slots < 3) meta.appendChild(h('span', null, '当月只能办 ' + info.slots + ' 件'));
      if (info.perfPenalty) meta.appendChild(h('span', null, '当年绩效 ' + info.perfPenalty));
      row.appendChild(meta);
      if (!chk.ok) {
        var no = h('div', 'muted');
        no.style.cssText = 'font-size:11.5px;margin-top:4px;color:var(--c-red,#8C1F28);';
        no.textContent = chk.reason;
        row.appendChild(no);
      }
      row.addEventListener('click', function () {
        if (!chk.ok) return;
        var r = R.apply(S, it.key);
        if (!r.ok) return;
        ST.rt.save.write(S);
        sh.close();
        render();
        openRest();
      });
      sh.body.appendChild(row);
    });
    return sh;
  }

  function fmtMoney(v) {
    if (v >= 10000) return (Math.round(v / 1000) / 10) + ' 万';
    return Math.round(v) + ' 元';
  }

  /* ---------------- 3.5.17 重点项目（在建 / 已建成） ---------------- */
  function openProjects() {
    var PJ = ST.svc.project;
    if (!PJ) return;
    var sh = sheet('重点项目');
    var tip = h('div', 'muted');
    tip.style.cssText = 'font-size:12px;line-height:1.8;margin:2px 0 8px;';
    tip.textContent = '重点项目是跨年的长链：立项 → 开工 → 建成 → 达产，每推完一个阶段结算一次政绩。建设期每月往外掏钱、债务往上走，建成之后才有回流。';
    sh.body.appendChild(tip);

    var list = (S.projects || []).slice().sort(function (a, b) {
      return (a.done ? 1 : 0) - (b.done ? 1 : 0) || (b.k || 0) - (a.k || 0);
    });
    if (!list.length) {
      var none = h('div', 'muted');
      none.style.cssText = 'font-size:12.5px;line-height:1.8;margin:6px 0;';
      none.textContent = '还没有立起来的项目。等手上有了审批权，项目会从日常工作里冒出来。';
      sh.body.appendChild(none);
      return sh;
    }
    list.forEach(function (p) {
      var pr = PJ.progress(S, p);
      var fin = PJ.finOf(p);
      var card = h('div', 'card');
      card.style.cssText = 'margin:10px 0;padding:11px 12px;';
      var hd = h('div', 'card-hd');
      hd.appendChild(h('h2', null, p.name));
      hd.appendChild(h('span', 'aside', p.done ? '已建成' : '在建 ' + pr.pct + '%'));
      card.appendChild(hd);

      var bar = h('div', 'progress');
      bar.style.margin = '8px 0 6px';
      var fill = h('i');
      fill.style.width = (p.done ? 100 : pr.pct) + '%';
      bar.appendChild(fill);
      card.appendChild(bar);

      var sub = h('div', 'muted');
      sub.style.cssText = 'font-size:11.5px;line-height:1.7;margin-bottom:6px;';
      sub.textContent = (p.done ? '全程已走完' : pr.label) +
        '｜启动于 ' + p.startY + ' 年 ' + p.startM + ' 月';
      card.appendChild(sub);

      card.appendChild(kv('已结算阶段', (p.k || 0) + ' / ' + p.n));
      var sum = (p.settled || []).reduce(function (a, x) { return a + (x.pol || 0); }, 0);
      sum = Math.round(sum * 10) / 10;
      card.appendChild(kv('累计政绩', (sum > 0 ? '+' : '') + sum));
      card.appendChild(kv('财务口径', fin.label));
      var coef = [];
      if (fin.budget) coef.push('财政 ' + (fin.budget > 0 ? '+' : '') + fin.budget + '‰/月');
      if (fin.gdp) coef.push('GDP +' + fin.gdp + '‰/月');
      if (fin.debt) coef.push('债务 +' + fin.debt + '‰/月');
      if (coef.length) card.appendChild(kv('当前每月', coef.join(' · ')));
      if (p.done && p.starterBonus) card.appendChild(kv('启动者贡献分', '+' + p.starterBonus));
      sh.body.appendChild(card);
    });
    return sh;
  }

  /* ---------------- 资产浮层（3.1：现金 / 房产汽车 / 非法所得）---------------- */
  /* 资产内容构建。host 为空＝弹层，host 为容器＝内联进「家业」页（用户 2026-11-09：
   * 家庭成员、资产、资产操作要在同一个页签里直接做，不该再点一层浮层）。 */
  function openAssets(host) {
    var A = ST.svc.asset;
    if (!A) return;
    var sh = host || sheet('资产');
    sh.body.dataset.assets = '1';
    var d = A.detail(S);
    var a = A.init(S);

    /* 规则说明收进折叠（用户 2026-11-09：家业页要的是账目和操作，
     * 一大段规则文字每次进页都要读一遍，太占屏）。 */
    var tipWrap = h('details', 'fold-note');
    tipWrap.appendChild(h('summary', null, '这笔账怎么算的？'));
    var tip = h('div', 'muted');
    tip.style.cssText = 'font-size:12px;line-height:1.8;';
    tip.textContent = '现金是能动的钱，来路不明那一栏不能见光——真要花出去，账上就对不上了。房子和车是花掉的钱，可以全款，也可以首付三成、按月还贷（房最长十年、车最长三年）：月供每月发薪后自动扣，扣不上就算逾期，连拖三次东西会被收走。股票是能涨能跌的钱。每年年终会照身家和这些年的工资核一次财产来源说明。';
    tipWrap.appendChild(tip);
    sh.body.appendChild(tipWrap);

    /* 当月月薪（判断月供吃不吃得消）*/
    var mIncome = (ST.svc.salary && ST.svc.salary.monthly) ? ST.svc.salary.monthly(S) : 0;

    /* --- UI 升级：三维资产视图 --- */
    
    // 1. 现金流与专项账户 (Liquid & Special)
    var topRow = h('div', 'asset-row');
    
    var liquidCard = h('div', 'card');
    liquidCard.style.cssText = 'flex:1;padding:11px 12px;';
    liquidCard.appendChild(h('h2', null, '💰 现金流'));
    liquidCard.appendChild(kv('可用现金', fmtMoney(d.cash), 'c-gold'));
    if (d.illegal > 0) liquidCard.appendChild(kv('来路不明', fmtMoney(d.illegal), 'c-red'));
    topRow.appendChild(liquidCard);

    var specialCard = h('div', 'card');
    specialCard.style.cssText = 'flex:1;padding:11px 12px;';
    specialCard.appendChild(h('h2', null, '🏦 专项账户'));
    specialCard.appendChild(kv('公积金', fmtMoney(a.providentFund || 0), 'c-blue'));
    specialCard.appendChild(kv('年金储备', fmtMoney(a.annuity || 0), 'c-blue'));
    topRow.appendChild(specialCard);
    sh.body.appendChild(topRow);

    // 2. 实物资产与风险负债 (Fixed & Risk)
    var midRow = h('div', 'asset-row');

    var fixedCard = h('div', 'card');
    fixedCard.style.cssText = 'flex:1;padding:11px 12px;';
    fixedCard.appendChild(h('h2', null, '🏠 实物资产'));
    fixedCard.appendChild(kv('房产', d.house ? (d.house.name + '（' + fmtMoney(d.houseVal) + '）') : '还没有'));
    fixedCard.appendChild(kv('汽车', d.car ? (d.car.name + '（' + fmtMoney(d.carVal) + '）') : '还没有'));
    midRow.appendChild(fixedCard);

    var riskCard = h('div', 'card');
    riskCard.style.cssText = 'flex:1;padding:11px 12px;';
    riskCard.appendChild(h('h2', null, '📉 风险负债'));
    riskCard.appendChild(kv('股票市值', fmtMoney(d.stockVal)));
    if (d.debt > 0) riskCard.appendChild(kv('贷款余额', '− ' + fmtMoney(d.debt) + '（月供 ' + d.monthlyDue + ' 元）', 'c-red'));
    midRow.appendChild(riskCard);
    sh.body.appendChild(midRow);

    // 3. 综合汇总
    var sumBox = h('div', 'card');
    sumBox.style.cssText = 'margin:0 0 10px;padding:11px 12px;background:var(--gold-bg, #FFFBF0);border:1px solid var(--gold);';
    sumBox.appendChild(kv('合计身家', fmtMoney(d.total), 'c-gold'));
    sumBox.appendChild(kv('累计合法收入', fmtMoney(d.income)));
    if (d.spent > 0) sumBox.appendChild(kv('累计生活支出', fmtMoney(d.spent)));
    var over = d.total - d.line;
    sumBox.appendChild(kv('财产来源线', fmtMoney(d.line) + (over > 0 ? '　超出 ' + fmtMoney(over) : '　（尚在线内）')));
    sh.body.appendChild(sumBox);

    /* 每月收支：赚多少、还多少、过日子花多少（用户 m14808）*/
    if (ST.svc.expense && ST.svc.expense.summary) {
      var xs = ST.svc.expense.summary(S);
      var xbox = h('div', 'card');
      xbox.style.cssText = 'margin:0 0 10px;padding:11px 12px;';
      var xh = h('h2', null, '每月收支');
      xh.style.cssText = 'font-size:13px;color:var(--gold,#A9852C);margin-bottom:4px;';
      xbox.appendChild(xh);
      xbox.appendChild(kv('月薪', fmtMoney(xs.income)));
      if (xs.due > 0) xbox.appendChild(kv('月供', '− ' + fmtMoney(xs.due)));
      xbox.appendChild(kv('生活开支', '− ' + fmtMoney(xs.expense - xs.extra) + '（常规）'));
      if (xs.extra) xbox.appendChild(kv('本月另有一次性', '− ' + fmtMoney(xs.extra)));
      xbox.appendChild(kv('每月结余', (xs.net >= 0 ? '' : '− ') + fmtMoney(Math.abs(xs.net)) +
        (xs.net < 0 ? '（吃老本）' : '')));
      var list = h('div');
      list.style.cssText = 'margin-top:6px;border-top:1px dashed var(--line,#E4DAC8);padding-top:6px;';
      xs.parts.forEach(function (p) {
        list.appendChild(kv(p.name + (p.note ? '（' + p.note + '）' : ''), p.amount + ' 元'));
      });
      xs.extras.forEach(function (p) {
        list.appendChild(kv(p.name + (p.note ? '（' + p.note + '）' : ''), p.amount + ' 元（本月一次性）'));
      });
      xbox.appendChild(list);
      if (xs.streak > 0) {
        var warn = h('div', 'muted');
        warn.style.cssText = 'font-size:11.5px;line-height:1.7;margin-top:6px;color:var(--red,#8C1F28);';
        warn.textContent = '已经连着 ' + xs.streak + ' 个月入不敷出，欠下 ' + xs.short + ' 元——省吃俭用是要拿身体和家里的和气去换的。';
        xbox.appendChild(warn);
      }
      sh.body.appendChild(xbox);
    }

    /* 按揭明细：还剩多少、每月多少、逾期几次 */
    if (d.loans && d.loans.length) {
      var lbox = h('div', 'card');
      lbox.style.cssText = 'margin:0 0 10px;padding:11px 12px;';
      var lh = h('h2', null, '按揭在还');
      lh.style.cssText = 'font-size:13px;color:var(--gold,#A9852C);margin-bottom:4px;';
      lbox.appendChild(lh);
      d.loans.forEach(function (l) {
        if (!(l.owed > 0)) return;
        lbox.appendChild(kv((l.kind === 'house' ? '房贷' : '车贷') + '·' + l.name,
          '余 ' + fmtMoney(l.owed) + '，月供 ' + l.pay + ' 元' +
          (mIncome ? '（占月薪 ' + Math.round(l.pay / mIncome * 100) + '%）' : '') +
          (l.overdue ? '，已逾期 ' + l.overdue + ' 次' : '')));
      });
      sh.body.appendChild(lbox);
    }

    var notice = h('div', 'muted');
    notice.style.cssText = 'font-size:11.5px;line-height:1.7;margin:0 0 8px;color:var(--red,#8C1F28);';
    notice.textContent = '';
    sh.body.appendChild(notice);

    function done(msg) {
      if (msg) notice.textContent = msg;
      ST.rt.save.write(S);
      if (host) {
        /* 页面模式：整页重绘会把 notice 一起冲掉，所以结果直接走 toast */
        render();
        if (msg && ST.view && ST.view.toast) ST.view.toast(msg);
        return;
      }
      sh.close();
      render();
      openAssets();
      if (msg && ST.view && ST.view.toast) ST.view.toast(msg);
    }

    /* ---- 买房 / 买车：全款，或首付＋月供（用户 m13901）---- */
    function doBuy(kind, def, years) {
      var r = A.buy(S, kind, def.key, years);
      if (!r.ok) { notice.textContent = r.msg || '没买成。'; return; }
      done(r.msg + (r.fromIllegal ? '其中 ' + fmtMoney(r.fromIllegal) + ' 是来路不明的钱。' : ''));
    }

    function buySection(kind, title) {
      var hd = h('div', 'sec-t');
      hd.style.cssText = 'margin:12px 0 6px;font-size:13px;font-weight:600;color:var(--gold,#A9852C);';
      hd.textContent = title;
      sh.body.appendChild(hd);

      (ST.cfg.asset[kind] || []).forEach(function (def) {
        var chkCash = A.canBuy(S, kind, def.key);
        var card = h('div', 'card');
        card.style.cssText = 'margin:0 0 8px;padding:10px 12px;';
        var t = h('div');
        t.appendChild(h('b', null, def.name));
        t.appendChild(h('span', 'aside', '　' + A.priceWanOf(S, kind, def) + ' 万元'));
        card.appendChild(t);

        var dd = h('div', 'muted');
        dd.style.cssText = 'font-size:11.5px;line-height:1.6;margin-top:3px;';
        dd.textContent = (def.desc || '') +
          (def.love ? '｜家里感情 +' + def.love : '') +
          (def.rep ? '｜口碑 +' + def.rep : '') +
          (def.risk ? '｜审查风险 +' + def.risk : '');
        card.appendChild(dd);

        var wrong = (kind === 'house' ? A.init(S).house : A.init(S).car);
        if (wrong) {
          var mine = h('div', 'muted');
          mine.style.cssText = 'font-size:11.5px;margin-top:4px;color:var(--ink-3);';
          mine.textContent = kind === 'house' ? '名下已经有房了。' : '名下已经有车了。';
          card.appendChild(mine);
          card.style.opacity = '.6';
          sh.body.appendChild(card);
          return;
        }

        var btns = h('div');
        btns.style.cssText = 'display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;';

        /* 全款 */
        var b1 = document.createElement('button');
        b1.className = 'opt-btn';
        b1.textContent = '全款 ' + A.priceWanOf(S, kind, def) + ' 万';
        b1.style.opacity = chkCash.ok ? '1' : '.45';
        b1.addEventListener('click', function () {
          if (!chkCash.ok) { notice.textContent = chkCash.msg; return; }
          doBuy(kind, def, 0);
        });
        btns.appendChild(b1);

        /* 首付 + 月供：每个可选年限一个按钮 */
        var minPay = 0;
        A.loanYears(kind).forEach(function (y) {
          var q = A.quote(S, kind, def.key, y);
          if (!q) return;
          if (!minPay || q.monthly < minPay) minPay = q.monthly;
          var chk = A.canBuy(S, kind, def.key, y);
          var b = document.createElement('button');
          b.className = 'opt-btn ghost';
          b.textContent = '首付 ' + A.wan(q.down) + ' 万 · 月供 ' + q.monthly + ' 元 × ' + y + ' 年';
          b.style.opacity = chk.ok ? '1' : '.45';
          b.addEventListener('click', function () {
            if (!chk.ok) { notice.textContent = chk.msg; return; }
            doBuy(kind, def, y);
          });
          btns.appendChild(b);
        });

        card.appendChild(btns);
        /* 还得起吗：月供跟当月月薪比一比 */
        if (mIncome && minPay) {
          var af = h('div', 'muted');
          var tight = minPay > mIncome;
          af.style.cssText = 'font-size:11.5px;margin-top:6px;color:' +
            (tight ? 'var(--red,#8C1F28)' : 'var(--ink-3,#8C857A)') + ';';
          af.textContent = '月供压力：' + (tight
            ? '最低 ' + minPay + ' 元，比你的月薪（' + mIncome + ' 元）还高 ' +
              (minPay - mIncome) + ' 元，差额得靠积蓄一直垫着。'
            : '最低 ' + minPay + ' 元，占月薪 ' + Math.round(minPay / mIncome * 100) + '%。');
          card.appendChild(af);
        }
        if (!chkCash.ok) {
          var no = h('div', 'muted');
          no.style.cssText = 'font-size:11.5px;margin-top:4px;color:var(--red,#8C1F28);';
          no.textContent = chkCash.msg;
          card.appendChild(no);
        }
        sh.body.appendChild(card);
      });
    }

    buySection('house', '买房');

    buySection('car', '买车');

    /* ---- 股票 ---- */
    var hd3 = h('div', 'sec-t');
    hd3.style.cssText = 'margin:14px 0 6px;font-size:13px;font-weight:600;color:var(--gold,#A9852C);';
    hd3.textContent = '股票';
    sh.body.appendChild(hd3);

    var mkt = A.market(S);
    mkt.forEach(function (m) {
      var row = h('div', 'card');
      row.style.cssText = 'margin:0 0 8px;padding:10px 12px;';
      var t = h('div');
      t.style.cssText = 'display:flex;align-items:baseline;gap:8px;';
      t.appendChild(h('b', null, m.name));
      t.appendChild(h('span', 'aside', m.code));
      var chg = h('span', 'aside', '');
      chg.style.color = m.chg > 0 ? 'var(--red,#8C1F28)' : (m.chg < 0 ? 'var(--gold,#A9852C)' : 'var(--ink-3)');
      chg.textContent = (m.chg > 0 ? '▲' : (m.chg < 0 ? '▼' : '·')) + ' ' + m.price.toFixed(2) + ' 元';
      t.appendChild(chg);
      row.appendChild(t);

      var sub = h('div', 'muted');
      sub.style.cssText = 'font-size:11.5px;line-height:1.65;margin-top:4px;';
      sub.textContent = '一手 1000 股，' + (m.lotCost ? fmtMoney(m.lotCost) + '／手' : '') +
        (m.qty ? '｜持有 ' + (m.qty / 1000) + ' 手，成本 ' + fmtMoney(m.cost) + '，现值 ' + fmtMoney(m.value) : '');
      row.appendChild(sub);

      var btns = h('div');
      btns.style.cssText = 'display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;';
      var chk = A.canTrade(S, m.code);
      var bb = document.createElement('button');
      bb.className = 'opt-btn';
      bb.textContent = '买一手（' + fmtMoney(m.lotCost * 5) + '／五手起买）';
      bb.style.opacity = chk.ok ? '1' : '.45';
      bb.addEventListener('click', function () {
        var r = A.buyStock(S, m.code, 5);
        if (!r.ok) { notice.textContent = r.msg || '没买成。'; return; }
        done('买进' + m.name + '五手，花 ' + fmtMoney(r.cost) + '。');
      });
      btns.appendChild(bb);
      if (m.qty) {
        var sb = document.createElement('button');
        sb.className = 'opt-btn ghost';
        sb.textContent = '全部卖出（' + fmtMoney(m.value) + '）';
        sb.addEventListener('click', function () {
          var r = A.sellStock(S, m.code, m.qty / 1000);
          if (!r.ok) { notice.textContent = r.msg || '没卖成。'; return; }
          done('卖出' + m.name + '，得款 ' + fmtMoney(r.gross || 0) +
            '（' + ((r.profit || 0) >= 0 ? '赚' : '亏') + fmtMoney(Math.abs(r.profit || 0)) + '）。');
        });
        btns.appendChild(sb);
      }
      row.appendChild(btns);
      sh.body.appendChild(row);
    });

    /* ---- 递话的票 ---- */
    var off = A.offer(S);
    if (off) {
      var oc = h('div', 'card');
      oc.style.cssText = 'margin:12px 0 0;padding:11px 12px;border-left:3px solid var(--red,#8C1F28);';
      oc.appendChild(h('h2', null, '递过来的一句话'));
      var ot = h('div', 'muted');
      ot.style.cssText = 'font-size:12px;line-height:1.8;margin-top:4px;';
      ot.textContent = '有人递话：「' + off.name + '这几手，市价八折给你留了五手，走你的户头。」' +
        '——要动用 ' + fmtMoney(off.cost) + '，得从来路不明那笔里出。价格是 ' + off.price.toFixed(2) + ' 元／股。';
      oc.appendChild(ot);
      var ob = document.createElement('button');
      ob.className = 'btn primary';
      ob.style.marginTop = '8px';
      ob.textContent = '收下（审查风险 +2，记一份人情）';
      ob.addEventListener('click', function () {
        var r = A.takeOffer(S);
        if (!r.ok) { notice.textContent = r.msg || '没成。'; return; }
        done('收下了。票在账户里，这笔人情迟早要还。');
      });
      oc.appendChild(ob);
      sh.body.appendChild(oc);
    }

    /* ---- 最近往来 ---- */
    var logs = (S.assetLog || []).slice(-5).reverse();
    if (logs.length) {
      var hd4 = h('div', 'sec-t');
      hd4.style.cssText = 'margin:14px 0 6px;font-size:13px;font-weight:600;color:var(--gold,#A9852C);';
      hd4.textContent = '往来';
      sh.body.appendChild(hd4);
      logs.forEach(function (x) {
        var l = h('div', 'muted');
        l.style.cssText = 'font-size:11.5px;line-height:1.7;';
        l.textContent = '· ' + (x.note || '') + '（' + fmtMoney(x.amount || 0) + '）';
        sh.body.appendChild(l);
      });
    }

    return sh;
  }

  /* ---------------- 存档浮层 ---------------- */

  /* 每份 slot 的摘要块 */
  function saveSlotCard(info, idx) {
    var d = h('div', 'card');
    d.style.cssText = 'padding:12px 14px;';
    var top = h('div');
    top.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;';
    var title = h('span', null);
    title.textContent = (info.name || '—') + ' · ' + (info.ageStr || '—') + ' · ' + (info.lvName || '—');
    top.appendChild(title);
    var dd = h('button', 'btn ghost sm');
    dd.textContent = '删除';
    dd.style.cssText = 'font-size:12px;padding:4px 10px;color:var(--red);';
    dd.addEventListener('click', function () {
      if (!confirm('删除选中的存档格？该格进度不可恢复。')) return;
      ST.rt.save.deleteSlot(idx);
      d.parentNode.removeChild(d);
    });
    top.appendChild(dd);
    d.appendChild(top);
    var sub = h('div', 'muted');
    sub.style.cssText = 'font-size:11.5px;line-height:1.8;';
    sub.textContent = '第 ' + info.dateStr + ' · ' +
      (info.place || '—') + ' · ' + info.postTitle + ' · ' + (info.postDept || '');
    d.appendChild(sub);
    var load = h('button', 'btn primary sm');
    load.textContent = '继续';
    load.style.cssText = 'width:100%;margin-top:10px;';
    load.addEventListener('click', function () {
      var s2 = ST.rt.save.loadSlot(idx);
      if (!s2) { alert('读档失败'); return; }
      S = s2;
      sh.close();
      render();
    });
    d.appendChild(load);
    return d;
  }

  var sh;      /* 存档浮层 */

  function openSave() {
    if (sh && sh.body && sh.body.parentNode) return;   /* 已在显示 */
    sh = sheet('存档');
    var b = sh.body;
    var note = h('div');
    note.style.cssText = 'font-size:12.5px;line-height:1.8;color:var(--ink-3);margin-bottom:10px;';
    note.textContent = '自动存档留一份在当前进度。底部 9 格是手动存档，可任选一个继续。';
    b.appendChild(note);

    var grid = h('div');
    grid.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;';
    var so = ST.rt.save.slotList();
    var carry = [];
    if (so.auto) carry.push(so.auto);
    (so.slots || []).forEach(function (info) { carry.push(info); });
    if (carry.length) {
      carry.forEach(function (info) {
        var idx = info.slot || 0;
        grid.appendChild(saveSlotCard(info, idx));
      });
    } else {
      var empty = h('div');
      empty.style.cssText = 'grid-column:1/-1;padding:26px 0;text-align:center;color:var(--ink-3);font-size:13.5px;';
      empty.textContent = '暂无存档';
      grid.appendChild(empty);
    }
    b.appendChild(grid);

    var row = h('div');
    row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;';

    var copy = h('button', 'btn primary sm', '导出当前存档码');
    copy.addEventListener('click', function () {
      var txt = ST.rt.save.exportText(S);
      var ok = false;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try { navigator.clipboard.writeText(txt); ok = true; } catch (e) {}
      }
      if (!ok) {
        var ta = h('textarea');
        ta.value = txt;
        ta.readOnly = true;
        b.appendChild(ta);
      } else {
        copy.textContent = '已复制';
        setTimeout(function () { copy.textContent = '导出当前存档码'; }, 1600);
      }
    });
    row.appendChild(copy);

    var imp = h('button', 'btn ghost sm', '导入存档');
    imp.addEventListener('click', function () {
      var txt = prompt('把导出的存档码粘贴到这里');
      if (!txt) return;
      try {
        ST.rt.save.importText(txt, 0);
        if (!confirm('导入第一格后，确认要覆盖第一格？')) return;
        location.reload();
      } catch (e) {
        alert('导入失败：' + e.message);
      }
    });
    row.appendChild(imp);

    var del = h('button', 'btn ghost sm', '删除所有手动档');
    del.addEventListener('click', function () {
      if (!confirm('确定删除 9 格手动档？自动存档不删。')) return;
      for (var i = 0; i < ST.rt.save.COUNT; i++) ST.rt.save.deleteSlot(i);
      grid.innerHTML = '';
      var empty = h('div');
      empty.style.cssText = 'grid-column:1/-1;padding:26px 0;text-align:center;color:var(--ink-3);font-size:13.5px;';
      empty.textContent = '暂无存档';
      grid.appendChild(empty);
    });
    row.appendChild(del);

    b.appendChild(row);
  }

  /* ---------------- 档案浮层（履历 / 文书） ---------------- */
  function archiveEntries() {
    var list = [];
    list.push({
      y: 1, m: 1, kind: '入职',
      title: '参加工作',
      /* place 在立名入职前还没有值（开局即看档案的场景），拼前滤掉空段防 undefined */
      body: [S.post.place, S.post.deptName, S.post.title].filter(Boolean).join(' · ')
    });
    (S.docs || []).forEach(function (d) {
      list.push({
        y: d.y || 1, m: d.m || 1, kind: d.kind || '任免',
        title: d.title || d.name || '任免',
        body: d.summary || (d.no ? '文号 ' + d.no : '')
      });
    });
    (S.punish || []).forEach(function (p) {
      list.push({
        y: p.y || 1, m: p.m || 1, kind: '处分',
        title: p.name || '处分',
        body: p.note || ''
      });
    });
    list.sort(function (a, b) { return (a.y * 12 + a.m) - (b.y * 12 + b.m); });
    return list;
  }

  /* 档案内容构建：履历 / 文书 / 关键人物。
   * 抽出来是因为两套范式用法不同——桌面点右栏菜单开弹窗（openArchive），
   * 移动端是底部 tab 的独立页（archivePane）。共用同一份逻辑，免得改一处忘一处。 */
  function buildArchive(b, tab, onSwitch) {
    var tabs = h('div', 'arch-tabs');
    var cur = tab || 'cv';
    [['cv', '履历'], ['docs', '文书'], ['people', '关键人物']].forEach(function (t) {
      var btn = h('button', 'chip' + (cur === t[0] ? ' on' : ''), t[1]);
      btn.addEventListener('click', function () { onSwitch(t[0]); });
      tabs.appendChild(btn);
    });
    b.appendChild(tabs);

    if (cur === 'cv') {
      archiveEntries().forEach(function (e) {
        var row = h('div');
        row.style.cssText = 'display:flex;gap:10px;padding:9px 0;border-bottom:1px dashed var(--line);';
        var when = h('div');
        when.style.cssText = 'flex:0 0 62px;font-size:11.5px;color:var(--ink-3);font-variant-numeric:tabular-nums;';
        when.textContent = e.y + '年' + e.m + '月';
        var mid = h('div');
        mid.style.cssText = 'flex:1;min-width:0;';
        var t1 = h('div');
        t1.style.cssText = 'font-size:13px;color:var(--ink);';
        t1.textContent = e.title;
        var t2 = h('div', 'muted');
        t2.style.cssText = 'font-size:11.5px;margin-top:2px;';
        t2.textContent = e.body;
        mid.appendChild(t1);
        mid.appendChild(t2);
        row.appendChild(when);
        row.appendChild(mid);
        var tag = h('span', 'badge' + (e.kind === '处分' ? ' red' : e.kind === '任免' ? ' blue' : ''), e.kind);
        row.appendChild(tag);
        b.appendChild(row);
      });
      var n = h('div', 'muted');
      n.style.cssText = 'font-size:11.5px;margin-top:10px;';
      n.textContent = '履历按年月累积：入职、每一次任免、每一次处分都会自动进档。';
      b.appendChild(n);
    } else if (cur === 'docs') {
      var docs = S.docs || [];
      if (!docs.length) {
        var empty = h('div');
        empty.style.cssText = 'padding:26px 10px;text-align:center;font-size:12.5px;color:var(--ink-3);' +
          'border:1px dashed var(--line-2);border-radius:10px;margin-top:10px;line-height:1.8;';
        empty.textContent = '尚无任免文书。晋升、重用、调动后，红头文件会自动归档到这里。';
        b.appendChild(empty);
      } else {
        docs.forEach(function (d) {
          /* 缩略卡只给标题与文号；点「查看原件」按红头文件版式整幅打开（用户 2026-11-09：
           * 档案里的文书要能像翻扫描件一样看，而不是一段纯文本）。 */
          var card = h('button', 'doc-thumb');
          var hd = h('div', 'row-between');
          hd.appendChild(h('div', null, (d.title || d.name || '任免')));
          if (d.no) hd.appendChild(h('span', 'badge', d.no));
          card.appendChild(hd);
          var sub = h('div', 'muted');
          sub.style.cssText = 'font-size:11.5px;margin-top:4px;';
          sub.textContent = (d.org || '') + (d.dateText ? ' · ' + d.dateText : '') +
            ' · ' + (d.y || 1) + '年' + (d.m || 1) + '月';
          card.appendChild(sub);
          var go = h('span', 'doc-thumb-go', '查看原件 ›');
          card.appendChild(go);
          card.addEventListener('click', function () { docViewer(d); });
          b.appendChild(card);
        });
      }
      var n2 = h('div', 'muted');
      n2.style.cssText = 'font-size:11.5px;margin-top:10px;';
      n2.textContent = '文书编号与发文机关按 3.6 决策表生成，入档后不随存档清理。点开可看原件版式。';
      b.appendChild(n2);
    } else if (cur === 'people') {
      var ppl = (ST.svc.people && ST.svc.people.describe(S)) || [];
      if (!ppl.length) {
        var pe = h('div');
        pe.style.cssText = 'padding:26px 10px;text-align:center;font-size:12.5px;color:var(--ink-3);' +
          'border:1px dashed var(--line-2);border-radius:10px;margin-top:10px;line-height:1.8;';
        pe.textContent = '关键人物随开局种子生成，每年会按职务自然变动。';
        b.appendChild(pe);
      } else {
        var tbl = h('div');
        tbl.style.cssText = 'border:1px solid var(--line);border-radius:10px;overflow:hidden;margin-top:10px;background:#fff;';
        var hd = h('div');
        hd.style.cssText = 'display:grid;grid-template-columns:88px 1fr 52px 56px;padding:9px 12px;background:#f7f3ec;' +
          'font-size:11.5px;color:var(--ink-3);border-bottom:1px solid var(--line);';
        ['姓名', '机关职务', '关系', '在位'].forEach(function (c) {
          var cell = h('span', null, c);
          cell.style.cssText = 'min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
          hd.appendChild(cell);
        });
        tbl.appendChild(hd);
        ppl.forEach(function (p) {
          var row = h('div');
          row.style.cssText = 'display:grid;grid-template-columns:88px 1fr 52px 56px;padding:9px 12px;' +
            'border-bottom:1px dashed var(--line);font-size:12.5px;' + (p.alive ? '' : 'opacity:.55;');
          row.appendChild(h('span', null, p.name));
          var post = h('span', null, p.post || '—');
          post.style.cssText = 'min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
          row.appendChild(post);
          row.appendChild(h('span', null, p.rel));
          var st = h('span', p.alive ? '' : 'badge red', p.alive ? '在位' : ('落马' + (p.fallen ? '·' + p.fallen : '')));
          if (p.alive) st.style.cssText = 'color:var(--green);';
          row.appendChild(st);
          tbl.appendChild(row);
        });
        b.appendChild(tbl);
        var n3 = h('div', 'muted');
        n3.style.cssText = 'font-size:11.5px;margin-top:10px;line-height:1.7;';
        n3.textContent = '关键人物随你的晋升与调动自然变动：原上级可能变同级或下级，原同僚可能先行晋升；个别落马后相关事项会等你表态。';
        b.appendChild(n3);
      }
    }
  }

  /* 桌面范式：档案是一个居中的弹层（有遮罩、可点外部关闭） */
  function openArchive(tab) {
    var sh = sheet('档案');
    buildArchive(sh.body, tab, function (t) { sh.close(); openArchive(t); });
  }

  /* ---------------- 文书原件查看 ----------------
   * 档案页的文书点开按红头文件版式整幅呈现（用户 2026-11-09：要像翻扫描件）。
   * 新档存了结构化字段（org/no/body/dateText）就按原件版式渲染；旧档只有
   * text 一串，退化为纯文本展示 —— 不重排、不补造字段。 */
  function docViewer(d) {
    var sh = sheet('文书原件');
    var card = h('div', 'doc-card');
    card.appendChild(h('div', 'doc-label', (d.kind || '任免') + ' · 归档件'));

    if (d.org) {
      card.appendChild(h('div', 'doc-org', d.org));
      card.appendChild(h('div', 'doc-redline'));
      card.appendChild(h('div', 'doc-no', d.no || ''));
      card.appendChild(h('div', 'doc-title', d.title || ''));
      var bodyEl = h('div', 'doc-body', d.body || '');
      bodyEl.style.whiteSpace = 'pre-wrap';
      card.appendChild(bodyEl);

      /* 印章口径与任命时一致：取机关全称的尾段 */
      var main = String(d.org).replace(/^.*?(委员会|人民政府|代表大会.*|组委会|民大常委会)$/, '$1');
      if (main.length > 8) main = main.slice(-8);
      var seal = h('div', 'doc-seal');
      seal.appendChild(h('div', 's-main', main));
      seal.appendChild(h('div', 's-sub', '印章'));
      card.appendChild(seal);

      var foot = h('div', 'doc-foot');
      foot.appendChild(h('div', null, d.org));
      foot.appendChild(h('div', null, d.dateText || ((d.y || 1) + ' 年 ' + (d.m || 1) + ' 月')));
      card.appendChild(foot);
    } else {
      card.appendChild(h('div', 'doc-title', d.title || '任免'));
      var txt = h('div', 'doc-body', d.text || d.summary || '');
      txt.style.whiteSpace = 'pre-wrap';
      card.appendChild(txt);
      /* 这类文书没有红头字段（年度考核等在岗任命只记事实），给个落款撑住版式 */
      var foot2 = h('div', 'doc-foot');
      foot2.appendChild(h('div', null, d.dateText || ((d.y || 1) + ' 年 ' + (d.m || 1) + ' 月')));
      card.appendChild(foot2);
    }
    sh.body.appendChild(card);

    var tip = h('div', 'muted');
    tip.style.cssText = 'font-size:11.5px;color:var(--ink-3);margin-top:6px;';
    tip.textContent = '归档件按生成时的原样呈现，不随时间改写。';
    sh.body.appendChild(tip);
  }

  /* ---------------- 配置自检浮层 ---------------- */
  function openCfg() {
    var mask = h('div', 'cfg-panel');
    var sheet = h('div', 'cfg-sheet');

    var sum = ST.cfg.summary();
    sheet.appendChild(h('h3', null, 'L0 配置自检'));
    var s1 = h('div', 'cfg-sum');
    s1.textContent = sum.pass + ' / ' + sum.total + ' 项通过' + (sum.allOK ? '，配置全绿' : '，存在失败项');
    s1.style.color = sum.allOK ? 'var(--green)' : 'var(--red)';
    sheet.appendChild(s1);

    sum.rows.forEach(function (r) {
      var row = h('div', 'cfg-row' + (r.ok ? '' : ' bad'));
      row.appendChild(h('span', 'st', r.ok ? '✅' : '❌'));
      row.appendChild(h('span', 'nm', r.name));
      row.appendChild(h('span', 'ms', r.msg));
      sheet.appendChild(row);
    });

    var close = h('button', 'btn ghost sm');
    close.textContent = '关闭';
    close.style.marginTop = '14px';
    close.addEventListener('click', function () { document.body.removeChild(mask); });
    sheet.appendChild(close);

    mask.appendChild(sheet);
    mask.addEventListener('click', function (ev) {
      if (ev.target === mask) document.body.removeChild(mask);
    });
    document.body.appendChild(mask);
  }

  /* ---------------- 两套范式的骨架 ----------------
   * 移动端：一屏一页，底部 tab 切页（用户 2026-11-08：不要一屏滑到底）。
   * 桌面端：三栏铺满，右栏常驻功能菜单，档案/存档等仍走弹层。
   * 两套共用同一批数据、同一批构建函数，只有排布与落点不同。 */

  var curArc = 'cv';           /* 档案子 tab：桌面弹层与移动端页面共用 */

  /* 四页签（用户 2026-11-09）：
   *   个人 = 我是谁、还剩多少年、带得动多少人、离下一级还差什么
   *   事件 = 本月要办的事（一行两个、三行放完）
   *   家业 = 家里人和钱（可直接操作，不是入口）
   *   其他 = 档案、地方看板、存档休整
   * 结束本月不再占页签位，改为右下悬浮主按钮 —— 四个页签要等分，插一格会打乱顺序。 */
  var TABS = [
    { t: 'home',   label: '个人' },
    { t: 'events', label: '事件' },
    { t: 'estate', label: '家业' },
    { t: 'more',   label: '其他' }
  ];

  /* 页签图标：内联 SVG，跟着 currentColor 走主题色，不用位图（38 个月一换色也不发虚）。
   * 线宽统一 1.6，圆角端点，和纸墨朱红的调子一致。 */
  var ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" ' +
      'stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.6" r="3.5"/>' +
      '<path d="M5.4 20c.5-3.7 3.1-5.8 6.6-5.8s6.1 2.1 6.6 5.8"/></svg>',
    events: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" ' +
      'stroke-linecap="round" stroke-linejoin="round"><path d="M6.6 3.6h7.8L18 7.4v13H6.6z"/>' +
      '<path d="M14.4 3.6v3.8H18"/><path d="M9.2 11.2h6M9.2 14.2h6M9.2 17.2h3.8"/></svg>',
    estate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" ' +
      'stroke-linecap="round" stroke-linejoin="round"><path d="M3.4 11.4 12 4.8l8.6 6.6"/>' +
      '<path d="M5.9 10.5V19.2h12.2V10.5"/><path d="M10 19.2v-4.6h4v4.6"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" ' +
      'stroke-linecap="round"><circle cx="6.2" cy="12" r="1.1" fill="currentColor" stroke="none"/>' +
      '<circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none"/>' +
      '<circle cx="17.8" cy="12" r="1.1" fill="currentColor" stroke="none"/></svg>'
  };

  function isNarrow() {
    return window.matchMedia
      ? window.matchMedia('(max-width: 899px)').matches
      : window.innerWidth < 900;
  }
  function curTab() { return document.body.getAttribute('data-tab') || 'home'; }
  function setTab(t) {
    document.body.setAttribute('data-tab', t);
    var bs = document.querySelectorAll('.tabbar .tab');
    for (var i = 0; i < bs.length; i++) {
      bs[i].classList.toggle('on', bs[i].getAttribute('data-tab') === t);
    }
    /* 切页时让新的一页重新播入场动画：class 摘掉再强制回流加回去 */
    var pg = document.querySelector('.col-c .blk[data-page="' + t + '"]');
    if (pg) {
      pg.classList.remove('page-in');
      void pg.offsetWidth;
      pg.classList.add('page-in');
    }
    window.scrollTo(0, 0);
  }

  /* 首屏指标条：把家底压成一行，让身份 + 任期 + 本月事件 + 六项属性能同屏看全。
   * 桌面不显示（左栏有完整面板）。
   * 2026-11-08：加入「人脉」「廉洁」——用户口径是首屏必须把核心要素展示清楚，
   * 而人脉与廉洁恰恰是这一版新增了后果的两项，藏起来等于没做。 */
  function statStrip() {
    var b = h('div', 'strip');
    var rk = Math.round(S.attrs.risk);
    var cells = [
      { k: '政绩', v: ST.model.polTotal(S), c: 'gold' },
      { k: '口碑', v: Math.round(S.attrs.rep), c: 'red' },
      { k: '僚属', v: Math.round(S.attrs.sub), c: 'blue' },
      { k: '人脉', v: Math.round(S.attrs.net), c: 'blue' },
      { k: '风险', v: rk, c: (rk >= 55 ? 'red' : (rk >= 35 ? 'gold' : 'green')) },
      /* 健康 60 是履职线（用户 2026-11-09）：跌破即无法履职，所以 60 以下一律标红，
       * 而不是等到掉到 40 才提醒——那时人早已在闲职上了。 */
      { k: '健康', v: Math.round(S.attrs.health), c: (S.attrs.health < 60 ? 'red' : 'green') }
    ];
    cells.forEach(function (c) {
      var cell = h('div', 'st-cell c-' + c.c);
      cell.appendChild(h('span', 'st-k', c.k));
      cell.appendChild(h('b', 'st-v', String(c.v)));
      /* 风险是反向指标：数值越大越危险，必须写清楚，否则容易被当成「安全余量」 */
      if (c.k === '风险') cell.title = '廉政风险 ' + c.v + '：数值越大越危险，' +
        '越高越容易进审查视线、立案时定档更重';
      if (c.k === '人脉') cell.title = '人脉 ' + c.v + '：影响过会概率，也会抬高长期风险';
      b.appendChild(cell);
    });
    return b;
  }

  function pageHead(title, sub) {
    var hd = h('div', 'page-hd');
    hd.appendChild(h('h1', null, title));
    if (sub) hd.appendChild(h('span', 'page-sub', sub));
    return hd;
  }

  /* ---------------- 个人页：僚属与人脉 ----------------
   * 用户 2026-11-09：个人面板要有僚属、人脉，而且不能只有数字。
   * 指标条上已经有数了，这里补的是「这个数意味着什么」＋ 关键人物名单。 */
  function subVerdict(v) {
    if (v >= 75) return '一呼百应，交办的事能落地';
    if (v >= 55) return '基本使唤得动，要紧事还得自己盯';
    if (v >= 35) return '面上过得去，私下各有盘算';
    return '底下人不太听，交办容易打折扣';
  }
  function netVerdict(v) {
    if (v >= 75) return '门路很通，递话、过会都有人接';
    if (v >= 55) return '往来正常，关键时候找得到人';
    if (v >= 35) return '点头之交居多，真办事得托几层';
    return '几乎没门路，遇事只能按程序走';
  }
  function verdictRow(name, v, text) {
    var r = h('div', 'vd');
    r.appendChild(h('span', 'vd-k', name));
    var b = h('b', 'vd-v', String(v));
    b.className = 'vd-v ' + (v >= 55 ? 'c-green' : (v >= 35 ? 'c-gold' : 'c-red'));
    r.appendChild(b);
    r.appendChild(h('span', 'vd-t', text));
    return r;
  }

  function peopleCard() {
    var ppl = (ST.svc.people && ST.svc.people.describe(S)) || [];
    var sub = Math.round(S.attrs.sub || 0);
    var net = Math.round(S.attrs.net || 0);
    var card = foldCard('僚属与人脉',
      '僚属 ' + sub + ' · 人脉 ' + net + (ppl.length ? ' · 关系人 ' + ppl.length : ''));
    card.open = true;

    var g = h('div', 'vd-box');
    g.appendChild(verdictRow('僚属', sub, subVerdict(sub)));
    g.appendChild(verdictRow('人脉', net, netVerdict(net)));
    card.appendChild(g);

    if (ppl.length) {
      var list = h('div', 'ppl-list');
      ppl.forEach(function (p) {
        var row = h('div', 'ppl' + (p.alive ? '' : ' dead'));
        row.appendChild(h('span', 'ppl-dot'));
        var mid = h('div', 'ppl-mid');
        mid.appendChild(h('b', null, p.name));
        mid.appendChild(h('span', null, p.post || '—'));
        row.appendChild(mid);
        row.appendChild(h('span', 'ppl-rel', p.rel));
        row.appendChild(h('span', 'ppl-st', p.alive ? '在位' : ('落马' + (p.fallen ? '·' + p.fallen : ''))));
        list.appendChild(row);
      });
      card.appendChild(list);
    } else {
      var empty = h('div', 'muted');
      empty.style.cssText = 'font-size:12px;line-height:1.8;padding:6px 0 2px;color:var(--ink-3);';
      empty.textContent = '关系人随开局种子生成，每年按职务自然变动。';
      card.appendChild(empty);
    }

    var note = h('div', 'muted');
    note.style.cssText = 'font-size:11.5px;line-height:1.75;margin-top:8px;color:var(--ink-3);';
    note.textContent = '僚属决定交办的事办不办得成；人脉抬升过会概率，也让人更容易被牵扯——两笔账要一起算。';
    card.appendChild(note);
    return card;
  }

  /* ---------------- 地方看板（风味 + 基本面 + 部门） ----------------
   * 用户 2026-11-09：Windows 三栏留白要填实；地方面板不能只有数字，
   * 要把风味种子接进来，给出能读的分析。
   * 层级门槛沿用原口径：科员/主任科员没有审批权，对一地没有影响力（lv<2 锁）。 */
  function lockedBoard() {
    var box = h('div', 'page board-page');
    box.appendChild(pageHead('地方看板', '到副科级解锁'));
    var lock = h('div', 'card board-lock');
    lock.textContent = '眼下的岗位还调不动一地的资源——到副科级（副局长、副乡镇长这一档）才看得见这盘账。';
    box.appendChild(lock);
    return box;
  }

  function boardPane() {
    if ((S.lv || 0) < 2) return lockedBoard();
    var band = (S.post && S.post.band) || 'county';
    var nm = (ST.cfg.panel && ST.cfg.panel.levelName && ST.cfg.panel.levelName[band]) || '';
    var box = h('div', 'page board-page');
    box.appendChild(pageHead('地方看板', nm + (S.post && S.post.place ? ' · ' + S.post.place : '')));

    var fc = flavorCard();
    if (fc) box.appendChild(fc);
    var pc = panelCard();
    if (pc) box.appendChild(pc);
    var dp = deptPanelCard();
    if (dp) box.appendChild(dp);

    if (!fc && !pc && !dp) {          /* 中央部委：没有地方口径可看 */
      var ni = h('div', 'card board-lock');
      ni.textContent = '在部委办的是全国的事，不归某个地方辖区管——这盘账在这儿是空的，看「部门」那一格。';
      box.appendChild(ni);
    }
    return box;
  }

  /* 风味画像：把种子长出来的地方性格，和手上这几个数对起来读。
   * 只报关系与风险，不给「应该怎么做」的指令——那是玩家的判断。 */
  function flavorCard() {
    var PP = ST.svc.postpath;
    if (!PP || !PP.placeFlavor) return null;
    var line = PP.placeFlavor(S);
    if (!line) return null;

    var P = S.panels || {};
    var gdp = +P.gdp || 0, bud = +P.budget || 0, debt = +P.debt || 0;
    var inc = +P.income || 0, env = +P.env || 0;
    var finPct = gdp > 0 ? bud / gdp * 100 : 0;
    var debtX = bud > 0 ? debt / bud : 0;

    var card = foldCard('风土与底子',
      '财政占 GDP ' + finPct.toFixed(1) + '% · 债务 ' + debtX.toFixed(1) + ' 倍于财政收入');
    card.open = true;

    var q = h('div', 'flavor-q');
    q.textContent = line;
    card.appendChild(q);

    var rows = [];

    /* 财政自给：地方财政占 GDP 的比例，是这个辖区自己有没有钱办事的粗尺 */
    var finTxt = finPct >= 10 ? '财力厚，自己能办成事'
      : finPct >= 6 ? '财政与体量基本相称'
        : '造血偏弱，办大事要向上要钱';
    rows.push(['财政', finPct.toFixed(1) + '%', finTxt,
      finPct >= 6 ? 'c-green' : 'c-gold']);

    /* 债务：余额是财政收入的几倍。1 倍以内算轻，3 倍以上动一下就要掂量 */
    var debtTxt = debtX >= 3 ? '包袱很重，新增举债容易被盯上'
      : debtX >= 1.5 ? '在可控区间，还能腾挪'
        : '包袱不重，手里有空间';
    rows.push(['债务', debtX.toFixed(1) + ' 倍', debtTxt,
      debtX >= 3 ? 'c-red' : (debtX >= 1.5 ? 'c-gold' : 'c-green')]);

    /* 居民收入：按本级县区的经验区间给个位置感，不做跨级比较 */
    var lvR = (ST.cfg.panel.panels.filter(function (p) { return p.key === 'income'; })[0] || {}).initByLevel;
    var rng = lvR && lvR[(S.post && S.post.band) || 'county'];
    var incTxt = '居民口袋的一般水平';
    if (rng && rng.length === 2) {
      incTxt = inc <= rng[0] ? '在本级偏低，民生欠账显眼'
        : inc >= rng[1] ? '在本级靠前，日子好过'
          : '在本级属中等';
    }
    rows.push(['居民收入', inc.toFixed(1) + ' 万', incTxt,
      (rng && inc <= rng[0]) ? 'c-gold' : 'c-blue']);

    if (band()) {
      var envTxt = env >= 80 ? '生态底子好，是可以拿出去说的政绩'
        : env >= 65 ? '环境尚可，别在这上面翻车'
          : '生态欠账已经显出来，动工业要格外小心';
      rows.push(['环境', Math.round(env), envTxt,
        env >= 65 ? 'c-green' : 'c-red']);
    }

    var box = h('div', 'vd-box');
    rows.forEach(function (r) {
      var row = h('div', 'vd');
      row.appendChild(h('span', 'vd-k', r[0]));
      var v = h('b', 'vd-v ' + r[3], r[1]);
      row.appendChild(v);
      row.appendChild(h('span', 'vd-t', r[2]));
      box.appendChild(row);
    });
    card.appendChild(box);

    function band() { return (S.post && S.post.band) !== 'national'; }

    var foot = h('div', 'muted');
    foot.style.cssText = 'font-size:11.5px;line-height:1.75;margin-top:8px;color:var(--ink-3);';
    foot.textContent = '数是从本辖区的账上读的；风土是从这局种子里长出来的，同一局不会变。';
    card.appendChild(foot);
    return card;
  }

  /* ---------------- 家业页：家庭 + 资产 ----------------
   * 两个模块都复用原有构建函数（openFamily / openAssets），只是把落点从浮层
   * 换成页面里的容器 —— 内容与操作完全一致，不会出现「页面里能看、浮层里能做」的分叉。 */
  function inlinePanel(title, sub) {
    var wrap = h('section', 'inline-panel');
    if (title) {
      var hd = h('div', 'ip-hd');
      hd.appendChild(h('h2', null, title));
      if (sub) hd.appendChild(h('span', 'ip-sub', sub));
      wrap.appendChild(hd);
    }
    var body = h('div', 'ip-body');
    wrap.appendChild(body);
    return { body: body, close: function () {}, root: wrap };
  }

  function estatePane() {
    var box = h('div', 'page estate-page');
    box.appendChild(pageHead('家业', '家人 · 资产 · 进出'));
    var fam = inlinePanel('家庭', '');
    openFamily(fam);
    box.appendChild(fam.root);
    var ast = inlinePanel('资产账目', '');
    openAssets(ast);
    box.appendChild(ast.root);
    return box;
  }

  /* ---------------- 其他页：档案 + 入口 ---------------- */
  function archivePane() {
    var box = h('div', 'page archive-page');
    box.appendChild(pageHead('档案', '履历 · 文书 · 关键人物'));
    var card = h('div', 'card page-card');
    box.appendChild(card);
    buildArchive(card, curArc, function (t) {
      curArc = t;
      render();
      setTab('more');
    });
    return box;
  }

  /* 「其他」页：档案之外剩下的入口。家庭与资产已经是独立页签，这里不再重复。 */
  function morePane() {
    var box = h('div', 'page more-page');
    box.appendChild(pageHead('其他', '存档 · 休整 · 项目 · 重开'));
    var card = h('div', 'card menu');
    NAV.forEach(function (it) {
      if (it.key === 'archive' || it.key === 'family' || it.key === 'assets') return;
      card.appendChild(navItem(it));
    });
    box.appendChild(card);
    var reset = h('button', 'btn ghost wide', '重开一局');
    reset.addEventListener('click', doReset);
    box.appendChild(reset);
    return box;
  }

  function tabBtn(t, label) {
    var b = h('button', 'tab' + (curTab() === t ? ' on' : ''));
    b.setAttribute('data-tab', t);
    var ti = h('span', 'ti');
    ti.innerHTML = ICONS[t] || ICONS.more;
    b.appendChild(ti);
    b.appendChild(h('span', 'tl', label));
    b.addEventListener('click', function () { setTab(t); });
    return b;
  }

  /* 移动端底栏：四个页签等分。结束本月做悬浮主按钮（见 floatMain），
   * 不插进页签里 —— 插一格会让「第二个是事件、第三个是家业」的预期错位。 */
  function tabBar() {
    var bar = h('div', 'tabbar');
    TABS.forEach(function (x) { bar.appendChild(tabBtn(x.t, x.label)); });
    return bar;
  }

  /* 悬浮主操作：本月还没办完时角标显示剩余件数（CSS 用 data-left 画角标）。 */
  function floatMain() {
    var left = 0;
    try { left = ST.view.events ? ST.view.events.slotsLeft(S) : 0; } catch (e) { left = 0; }
    var btn = nextButton(true);
    btn.classList.add('fab-main');
    if (!S.over && left > 0) {
      btn.classList.add('pending');
      btn.setAttribute('data-left', String(left));
    }
    return btn;
  }

  /* ---------------- 渲染 ---------------- */
  function render() {
    if (!root) return;
    clear(root);
    applySeason();

    /* 三列容器：桌面是左/中/右三栏，移动端用 display:contents 摊平后按
     * data-page + order 切成四页。结构统一，两套范式只是 CSS 不同。 */
    var colL = h('div', 'col col-l');
    var colC = h('div', 'col col-c');
    var colR = h('div', 'col col-r');
    root.appendChild(colL);
    root.appendChild(colC);
    root.appendChild(colR);

    function put(node, blk, page, col) {
      node.classList.add('blk');
      node.setAttribute('data-blk', blk);
      node.setAttribute('data-page', page);
      col.appendChild(node);
      return node;
    }

    /* 个人页：我是谁 · 还剩多少年 · 家底 · 带得动多少人 · 自身详细状态 */
    put(hero(), 'hero', 'home', colL);
    put(promoBar(), 'promo', 'home', colL);
    put(statStrip(), 'strip', 'home', colL);
    put(peopleCard(), 'people', 'home', colL);
    put(attrCard(), 'attr', 'home', colL);

    /* 事件页：本月要办的事 + 结束本月的后果日志 */
    put(eventCard(), 'events', 'events', colC);
    if (S.over) put(endingCard(), 'ending', 'events', colC);
    put(logBox(), 'log', 'events', colC);

    /* 家业页：家庭与资产内联，可直接操作 */
    put(estatePane(), 'estate', 'estate', colC);

    /* 其他页：地方看板（按职级解锁）+ 档案 + 其余入口 */
    put(boardPane(), 'board', 'more', colR);
    put(archivePane(), 'archive', 'more', colC);
    put(morePane(), 'more', 'more', colC);

    /* 桌面右栏常驻功能菜单 */
    put(navList(), 'menu', 'menu', colR);

    var old = $('.actions');
    if (old) old.parentNode.removeChild(old);
    document.body.appendChild(actions());

    var oldTab = $('.tabbar');
    if (oldTab) oldTab.parentNode.removeChild(oldTab);
    document.body.appendChild(tabBar());

    var oldFab = $('.fab-main');
    if (oldFab) oldFab.parentNode.removeChild(oldFab);
    document.body.appendChild(floatMain());

    if (!document.body.getAttribute('data-tab')) document.body.setAttribute('data-tab', 'home');

    /* 闪标只用一次，渲染完清掉 */
    if (S._flash) S._flash = null;
  }

  /* ---------------- 6.5 择岗浮层 ---------------- */
  /* ---------------- 开局：选姓 + 自填名（可留空随机） ----------------
   * 用户 m05689 ⑧：「名字应该也是可以选的，选择姓+名，名字可以手动输入，
   * 不输入则随机」。姓氏从命名池挑（也可直接填），名留空则由本局种子随机。 */
  function openStart(onDone) {
    var N = ST.content.names || {};
    var surnames = (N.surnames || []).slice(0, 24);
    var cur = String(S.name || '');
    var curSur = cur.slice(0, 1);
    var curGiven = cur.slice(1);
    var pick = surnames.indexOf(curSur) >= 0 ? curSur : (surnames[0] || '张');

    var sh = sheet('开局 · 立名');
    var tip = h('div', 'muted');
    tip.style.cssText = 'font-size:12.5px;line-height:1.8;margin:2px 0 10px;';
    tip.textContent = '先定姓，再写名。名可以自己填（一或两个字），留空就按本局种子随机取一个。';
    sh.body.appendChild(tip);

    var lab1 = h('div', 'namelab', '姓氏');
    sh.body.appendChild(lab1);
    var chips = h('div', 'name-chips');
    surnames.forEach(function (sn) {
      var c = h('button', 'name-chip' + (sn === pick ? ' on' : ''), sn);
      c.addEventListener('click', function () {
        pick = sn;
        Array.prototype.forEach.call(chips.children, function (x) { x.classList.remove('on'); });
        c.classList.add('on');
      });
      chips.appendChild(c);
    });
    sh.body.appendChild(chips);

    var lab2 = h('div', 'namelab', '名字');
    sh.body.appendChild(lab2);
    var wrap = h('div', 'name-row');
    var sur = h('span', 'name-sur', pick);
    var inp = h('input', 'name-input');
    inp.type = 'text';
    inp.maxLength = 2;
    inp.placeholder = '留空随机';
    /* 名不预填随机值：留空即随机，玩家看得见「这是我自己输入的」与「随机给的」的区别。
     * 之前把 newRun 里的随机名直接塞进输入框，玩家看到的永远是随机名 → 「目前只有随机」。 */
    inp.value = '';
    wrap.appendChild(sur);
    wrap.appendChild(inp);
    var dice = h('button', 'name-dice', '随机');
    wrap.appendChild(dice);
    sh.body.appendChild(wrap);

    /* 改姓时同步左侧预览 */
    Array.prototype.forEach.call(chips.children, function (c) {
      c.addEventListener('click', function () { sur.textContent = pick; });
    });
    dice.addEventListener('click', function () {
      var r = ST.svc.rng.stream(S, 'namepick');
      inp.value = r.pick(N.given1 || ['明']) +
        (r.chance(0.45) ? r.pick(N.given2 || ['华']) : '');
    });

    var go = h('button', 'btn primary');
    go.textContent = '以此名入仕';
    go.addEventListener('click', function () {
      var giv = String(inp.value || '').replace(/\s/g, '');
      if (!giv) {
        var r = ST.svc.rng.stream(S, 'namepick');
        giv = r.pick(N.given1 || ['明']) +
          (r.chance(0.45) ? r.pick(N.given2 || ['华']) : '');
      }
      S.name = pick + giv;
      S._named = true;
      ST.rt.save.write(S);
      sh.close();
      render();
      /* m20265：此时岗位还能被「重新分配」重摇，当差行必须等就位（accept）后再打，
       * 否则日志写的是旧岗、卡片显示新岗，薪资也跟着错位。 */
      if (onDone) onDone();
    });
    var foot = h('div', 'sheet-foot');
    foot.appendChild(go);
    sh.body.appendChild(foot);
  }

  /* ---------------- 2.2 入职分配（任命通知 + 重摇） ---------------- */
  function openEntry() {
    var EN = ST.svc.entry, PP = ST.svc.postpath;
    if (!EN || !PP) return;
    var sh = sheet('入职分配');
    var notice = h('div', 'doc-notice');
    notice.style.cssText = 'font-size:13.5px;line-height:2;padding:6px 0 14px;';
    notice.textContent = EN.noticeText(S);
    sh.body.appendChild(notice);

    var box = h('div', 'card-soft');
    box.style.cssText = 'padding:12px 14px;border:1px solid var(--line);border-radius:12px;' +
      'background:#FCFAF3;line-height:1.95;font-size:13px;';
    /* 身份三段（3.3.8）：年以后常在大多方才知道还有「常委」「组委会成员」这类身份
     * 必须在选职位这屏就一次讲清（用户 m18906①）。 */
    var IDEN = PP.identities ? PP.identities(S) : {};
    /* 官僚含量：副职≠常委副，内设≠领导（用户 m18906①）*/
    var QUAL = '含量：' + (IDEN.qualifier || '—');
    box.appendChild(h('div', null, QUAL));
    box.appendChild(h('div', null, '身份：' + (IDEN.full || '—')));
    box.appendChild(h('div', null, '职务：' + (PP.shortTitle ? PP.shortTitle(S) : S.post.title || '')));
    box.appendChild(h('div', null, '机关：' + PP.orgPath(S)));
    box.appendChild(h('div', null, '地区：' + PP.placeBrief(S)));
    /* 地域特色（用户 m18907）：一句话点出经济状况与地域风味 */
    if (PP.placeFlavor) {
      var fli = h('div', null, '地方：' + PP.placeFlavor(S));
      fli.style.cssText = 'color:var(--ink-2);';
      box.appendChild(fli);
    }
    sh.body.appendChild(box);

    var left = EN.left(S);
    var tip = h('div', 'muted');
    tip.style.cssText = 'font-size:12px;margin:10px 0 4px;line-height:1.7;color:var(--ink-3);';
    tip.textContent = left > 0
      ? '不满意可以放弃重摇，本局还剩 ' + left + ' 次（2.2：至多五次，用毕锁定）。'
      : '重摇次数已用尽，只能就位。';
    sh.body.appendChild(tip);

    var row = h('div');
    row.style.cssText = 'display:flex;gap:10px;margin-top:12px;';
    var ok = h('button', 'btn primary', '就位');
    ok.style.flex = '1';
    ok.addEventListener('click', function () {
      EN.accept(S);
      /* 就位后岗位才算定案，此时才值得打「当差」这一行（m20265） */
      pushLog('你叫 ' + S.name + '，从今天起在 ' + (PP.orgPath(S) || (S.post && S.post.deptName) || '机关') +
        ' 当差，任' + (PP.shortTitle(S) || (S.post && S.post.title) || '') + '。');
      ST.rt.save.write(S);
      sh.close();
      render();
    });
    row.appendChild(ok);

    if (left > 0) {
      var rr = h('button', 'btn ghost', '重新分配');
      rr.style.flex = '1';
      rr.addEventListener('click', function () {
        var r = EN.reroll(S, ST.svc.rng.stream(S, 'entry'));
        if (!r.ok) return;
        ST.rt.save.write(S);
        sh.close();
        render();
        openEntry();
      });
      row.appendChild(rr);
    }
    sh.body.appendChild(row);
    return sh;
  }

  function openOffer() {
    var pend = S.pendingOffer;
    if (!pend || !ST.svc.offers) return;
    var PP = ST.svc.postpath;
    var sh = sheet(ST.svc.offers.label(pend.type) + '（' + pend.list.length + ' 选 1）');
    var tip = h('div', 'muted');
    tip.style.cssText = 'font-size:12px;line-height:1.7;margin:6px 0 12px;color:var(--ink-3);';
    /* ⑦ 晋升只显示具体职位，不显示「含量」（pv / 部门核心度 / 平台比较）；
     *    科员→主任科员是职级晋升，基本同部门，没有平台可比。 */
    var isRankUp = pend.type === 'promote' && pend.list.length === 1 &&
      pend.list[0] && pend.list[0].tag === '本部门职级晋升';
    tip.textContent = pend.type === 'rotate'
      ? '上级决定对你进行调动：交流轮岗。选定去向即下发任免通知，职级不变，岗位年限重新计算。'
      : pend.type === 'idle'
        ? '边缘化平调：转任闲职。选定去向即下发任免通知，职级不变，岗位年限重新计算。'
        : pend.type !== 'promote'
          ? '平级调整，' + pend.list.length + ' 个去向（6.6 重用向）。选定即任命，岗位年限重新计算。'
          : (isRankUp
            ? '职级晋升：在本部门本机关内由科员晋为主任科员，不跨部门、不换岗。主任科员是职级，不是领导职务。'
            : '上级推了 ' + pend.list.length + ' 个高一职级岗位，选定即任命（6.5）。层级年限与岗位年限从任命之月重新计算。');
    sh.body.appendChild(tip);

    pend.list.forEach(function (c, i) {
      var CS = PP.candSummary(S, c);
      var b = h('button', 'offer-row');
      var t = h('div');
      t.style.cssText = 'text-align:left;';
      t.appendChild(h('b', null, CS.main));
      var sub = h('div', 'muted');
      sub.style.cssText = 'font-size:11.5px;margin-top:3px;line-height:1.5;';
      var bits = [];
      bits.push(CS.placeFull);
      /* 地方风土（用户 m18907）与分管领域（用户 m19446）：候选行的地域/分工一眼可见 */
      if (CS.flavor) bits.push(CS.flavor);
      if (CS.qualifier) bits.push(CS.qualifier);
      sub.textContent = bits.join(' ｜ ');
      t.appendChild(sub);
      b.appendChild(t);
      var meta = h('div');
      meta.style.cssText = 'display:flex;gap:8px;align-items:center;margin-top:6px;flex-wrap:wrap;';
      /* 晋升不显示含量：不给 pv 数值、不给部门核心度档；平级重用等仍标 6.6 重用向 */
      if (pend.type !== 'promote') {
        meta.appendChild(h('span', 'badge', c.coreName + '部门'));
        if (c.tag) meta.appendChild(h('span', 'badge', c.tag));
      }
      if (meta.childNodes.length) b.appendChild(meta);
      b.addEventListener('click', function () {
        var r = ST.svc.offers.apply(S, i);
        ST.rt.save.write(S);
        sh.close();
        /* 年限锚点已在 offers.apply 里盖章，这里立刻把新读数与申请通道状态喊出来 */
        var nt = tenureNote(r ? (r.type || pend.type) : pend.type);
        if (nt) pushLog(nt);
        render();
        if (r) {
          /* 文书类型跟着待择岗类型走（晋升/重用/轮岗/闲职），此前一律传 'promote'，
           * 导致轮岗也生成 A1+B2 的提拔序列（用户 m02947）。 */
          var pack = ST.svc.appoint
            ? ST.svc.appoint.appointPack(S, r.offer, r.type || pend.type)
            : null;
          if (pack) openAppoint(pack, nt);
        }
      });
      sh.body.appendChild(b);
    });
    var foot = h('div', 'muted');
    foot.style.cssText = 'font-size:11.5px;margin-top:12px;color:var(--ink-3);';
    foot.textContent = '选定即生效；未选者不消耗、留池（6.5 规则③）。';
    sh.body.appendChild(foot);
  }

  /* ---------------- 任免生效后的口径提醒（用户 m03397） ----------------
   * 调动/晋升一生效，层级年限与岗位年限必须立刻按新锚点重算，并重新判定
   * 「自主申请晋升」是否开放——否则浮层里还留着旧读数，玩家会看到
   * 「刚调完就说能申请」或「上级说能升、自请又差一年」这类矛盾。 */
  var OF_LABEL = { promote: '晋升', demote: '降级', reuse: '平级重用', idle: '转任闲职', rotate: '交流轮岗' };
  function tenureText(type) {
    var E = ST.rt && ST.rt.engine;
    if (!E || !E.getTenure) return '';
    var ly = E.getTenure(S, 'rank'), lm = E.tenureMonths ? E.tenureMonths(S, 'rank') : 0;
    var py = E.getTenure(S, 'post'), pm = E.tenureMonths ? E.tenureMonths(S, 'post') : 0;
    return (OF_LABEL[type] || '调动') + '已生效：层级年限 ' + ly + ' 年 ' + lm + ' 月 · 岗位年限 ' + py + ' 年 ' + pm + ' 月';
  }
  function promoStateText() {
    var PR = ST.svc.promote;
    if (!PR || !PR.canApply) return '';
    var ca = PR.canApply(S);
    if (ca.max) return '自主申请晋升：已达最高职级';
    if (ca.ok) return '自主申请晋升：现在可以申请了';
    var miss = ca.items.filter(function (x) { return !x.ok; }).map(function (x) {
      return x.label + ' ' + (x.curText || x.cur) + '/' + x.need + (x.unit || '');
    });
    return '自主申请晋升：暂不可（还差 ' + miss.join('、') + '）';
  }
  /* 一句话提醒：年限已重算 + 申请通道是否开放 */
  function tenureNote(type) {
    var a = tenureText(type), b = promoStateText();
    return a + (b ? '；' + b : '');
  }

  /* ---------------- 3.6 任命红头文件 ---------------- */
  function openAppoint(pack, note) {
    var AP = ST.svc.appoint;
    var sh = sheet('任免通知');

    var tip = h('div', 'muted');
    tip.style.cssText = 'font-size:12px;line-height:1.75;margin:4px 0 12px;color:var(--ink-3);';
    tip.textContent = pack.note || '按 3.6 规格生成文件序列，自上而下呈阅。';
    sh.body.appendChild(tip);

    /* 任免文书一打开就把「年限已重算 / 申请通道状态」摆在最上面（m03397） */
    if (note) {
      var nb = h('div');
      nb.style.cssText = 'font-size:12px;line-height:1.75;margin:0 0 10px;padding:8px 10px;' +
        'border-radius:6px;background:rgba(140,31,40,.07);color:var(--red,#8C1F28);';
      nb.textContent = note;
      sh.body.appendChild(nb);
    }

    var scroll = h('div', 'doc-scroll');
    pack.files.forEach(function (f) {
      var card = h('div', 'doc-card');
      card.appendChild(h('div', 'doc-label', f.label + ' ' + f.type));

      /* 红头：发文机关 + 红线 + 文号 */
      card.appendChild(h('div', 'doc-org', f.org || ''));
      card.appendChild(h('div', 'doc-redline'));
      card.appendChild(h('div', 'doc-no', f.docNo));

      /* 题名、主送机关与正文（m22947：真实公文在正文前有主送机关一行，
       * 如「机关各科室、各直属单位：」；公告体没有主送，故判空） */
      card.appendChild(h('div', 'doc-title', f.docTitle || ''));
      if (f.to) {
        var toEl = h('div', 'doc-to', f.to);
        toEl.style.cssText = 'font-size:13px;line-height:1.9;margin:2px 0 6px;color:var(--ink-2);';
        card.appendChild(toEl);
      }
      var bodyEl = h('div', 'doc-body', f.body || '');
      bodyEl.style.whiteSpace = 'pre-wrap';
      card.appendChild(bodyEl);

      /* 印章 */
      var seal = h('div', 'doc-seal');
      var org = f.org || '';
      var main = org.replace(/^.*?(委员会|人民政府|代表大会.*|组委会|民大常委会)$/, '$1');
      if (main.length > 8) main = main.slice(-8);
      seal.appendChild(h('div', 's-main', main));
      seal.appendChild(h('div', 's-sub', '印章'));
      card.appendChild(seal);

      /* 落款 + 日期 */
      var foot = h('div', 'doc-foot');
      foot.appendChild(h('div', null, f.org || ''));
      foot.appendChild(h('div', null, f.dateText || ''));
      card.appendChild(foot);

      if (f.red) card.appendChild(h('div', 'doc-red', '措辞校验：' + f.red));

      scroll.appendChild(card);
    });
    sh.body.appendChild(scroll);

    var footRow = h('div');
    footRow.style.cssText = 'margin-top:10px;display:flex;gap:10px;';
    var ok = h('button', 'btn primary', '确认·就任');
    ok.style.flex = '1';
    ok.addEventListener('click', function () {
      /* 文书入档（3.6）：每一份红头文件都进「档案 · 文书」。
       * 2026-11-09 起存结构化字段（发文机关/文号/正文/落款日期），
       * 档案页才能把文书还原成一张「原件」打开看；旧档只有 text，按纯文本展示。 */
      (pack.files || []).forEach(function (f) {
        S.docs = S.docs || [];
        S.docs.push({
          y: S.date.y, m: S.date.m, kind: '任免',
          title: f.docTitle, no: f.docNo,
          org: f.org || '', body: f.body || '', dateText: f.dateText || '',
          summary: f.org + ' · ' + f.docTitle,
          text: f.org + '　' + f.docNo + '　' + f.body
        });
      });
      ST.rt.save.write(S);
      sh.close();
      /* pushLog 必须在 render 之前——之前写在 render 之后，这条「任命生效」
       * 要等下一次渲染才出现，等于当场看不见（顺带修掉）。 */
      pushLog('任命生效：' + (pack.title || '') + '（已归档 ' + (pack.files || []).length + ' 份）');
      render();
    });
    footRow.appendChild(ok);
    sh.body.appendChild(footRow);
  }

  /* ---------------- 挂载 ---------------- */
  V.app = {
    mount: function (el) {
      root = el;
      var qs = new URLSearchParams(location.search);

      /* ?new=1 强制重开 */
      if (qs.get('new') === '1') ST.rt.save.clear();

      S = ST.rt.save.read();
      var fresh = false;
      if (!S) {
        var seed = qs.get('seed');
        S = ST.rt.engine.newRun(seed ? (parseInt(seed, 10) >>> 0) : 0);
        ST.rt.save.write(S);
        fresh = true;
      }
      render();
      /* ?tab=events|estate|more 验收/截图用：直接落到某一页 */
      var tq = qs.get('tab');
      if (tq) setTab(tq);
      /* ?probe=1 验收用：把横向溢出的元素画进一条固定顶栏（截图可读、不占布局），
       * dump-dom 也能从 #probe-out 读到同一份文本。 */
      if (qs.get('probe') === '1') setTimeout(function () {
        var wide = [];
        var w = document.documentElement.scrollWidth;
        document.querySelectorAll('body *').forEach(function (el) {
          var r = el.getBoundingClientRect();
          if (r.right > window.innerWidth + 1 && r.width > 8) {
            wide.push(el.tagName + '.' + String(el.className).slice(0, 36) +
              ' right=' + Math.round(r.right) + ' w=' + Math.round(r.width));
          }
        });
        var txt = 'PROBE docW=' + w + ' innerW=' + window.innerWidth +
          (wide.length ? ' | ' + wide.slice(0, 8).join(' ;; ') : ' | 无溢出');
        try {
          var SD = (ST.view.app && ST.view.app.state()) || {};
          txt += ' || date=' + (SD.date ? (SD.date.y + '年' + SD.date.m + '月') : '?') +
            ' lv=' + (SD.lv !== undefined ? SD.lv : '?') +
            ' docs=' + ((SD.docs || []).length) +
            ' seed=' + (SD.seed !== undefined ? SD.seed : '?');
        } catch (e) { txt += ' || state?'; }
        var out = document.createElement('div');
        out.id = 'probe-out';
        out.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99;background:#fff;color:#333;' +
          'font-size:9px;line-height:1.4;padding:1px 3px;word-break:break-all;pointer-events:none;';
        out.textContent = txt;
        document.body.appendChild(out);
      }, 350);
      if (qs.get('entryok') === '1' && S.entry) { ST.svc.entry.accept(S); ST.rt.save.write(S); }
      /* 立名屏：不只是新局才弹——只要这一局还没立过名就要弹。
       * 之前只判 fresh（存档里已有旧局就再也不弹，玩家看到的永远是 newRun 里的随机名，
       * 这就是「目前只有随机」的根因，用户 m07406①）。 */
      if (qs.get('noname') !== '1' && !S._named && !S.over) {
        setTimeout(function () {
          openStart(function () {
            if (S.entry && !S.entry.accepted && !S.over) openEntry();
          });
        }, 40);
      } else if (S.entry && !S.entry.accepted && !S.over && qs.get('entryok') !== '1') setTimeout(function () {
        if (S.entry && !S.entry.accepted && !S.over) openEntry();
      }, 40);
      else if (S.pendingOffer && !S.over) setTimeout(openOffer, 40);

      /* ?open=N 验收用：直接展开第 N 张卡的选项（截图/自检「选项与事件是否对得上」） */
      var openN = parseInt(qs.get('open') || '0', 10);
      if (openN > 0) setTimeout(function () {
        if (ST.view && ST.view.events && ST.view.events.openByIndex) {
          ST.view.events.openByIndex(S, openN, render);
        }
      }, 120);

      /* ?months=N 自动推进 N 个月（仅验收/冒烟用）；?auto=good|lazy|mix 时每月自动办满三件 */
      var mn = parseInt(qs.get('months') || '0', 10);
      var auto = qs.get('auto');
      if (mn > 0) {
        if (S.entry) ST.svc.entry.accept(S);
        for (var i = 0; i < mn && !S.over; i++) {
          if (auto && ST.view.events) ST.view.events.autoPlay(S, auto);
          /* ?promote=1（仅验收）：条件满足时自动申请晋升，让截图能走到高职级
           * （正常玩家不受影响 —— 没人会带着这个参数玩）。 */
          if (qs.get('promote') === '1' && ST.svc.promote && S.date.m === 1) {
            var caV = ST.svc.promote.canApply(S);
            if (caV && caV.ok && !S.punishFrozen) ST.svc.promote.tryPromote(S);
          }
          ST.rt.engine.nextMonth(S);
          if (S.pendingOffer && ST.rt.engine.resolvePending) {
            ST.rt.engine.resolvePending(S, auto === 'lazy' ? 'worst' : (auto === 'mix' ? 'rand' : 'best'));
          }
        }
        ST.rt.save.write(S);
        render();
      }

      /* ?done=N 自动办掉前 N 件（验收用）；?ev=模板id 直接展开某件 */
      var dn = parseInt(qs.get('done') || '0', 10);
      if (dn > 0 && ST.view.events) { ST.view.events.autoDone(S, dn); ST.rt.save.write(S); render(); }

      /* ?offer=promote|reuse 强制弹择岗浮层（验收用） */
      var of1 = qs.get('offer');
      if (of1 && ST.svc.offers) {
        ST.svc.offers.makePending(S, of1);
        ST.rt.save.write(S);
        if (qs.get('take') === '1') {
          /* 验收：直接选定第 1 个岗位，把「任免文书 + 年限重算提醒」一屏截全 */
          var rrQa = ST.svc.offers.apply(S, 0);
          ST.rt.save.write(S);
          var ntQa = rrQa ? tenureNote(rrQa.type) : '';
          if (ntQa) pushLog(ntQa);
          render();
          if (rrQa && ST.svc.appoint) {
            var pkQa = ST.svc.appoint.appointPack(S, rrQa.offer, rrQa.type);
            if (pkQa) openAppoint(pkQa, ntQa);
          }
        } else {
          openOffer();
        }
      }

      /* ?entry=1 强制弹入职通知（验收用） */
      if (qs.get('entry') === '1' && ST.svc.entry) {
        S.entry = null;
        ST.svc.entry.roll(S, ST.svc.rng.stream(S, 'entry'));
        ST.rt.save.write(S);
        render();
        openEntry();
      }

      /* ?dept=教育局 强制指定部门并重挂条线（验收条线面板/条线事件用） */
      var deptQ = qs.get('dept');
      if (deptQ && S.post) {
        S.post.deptName = deptQ;
        /* 3.5.12：换部门要净化旧池，按新条线重生成，否则还是旧部门的事 */
        if (ST.svc.gen && ST.svc.gen.purge) ST.svc.gen.purge(S);
        S.post.line = ST.svc.inst.lineOf(S);
        if (ST.svc.gen && ST.svc.gen.monthly) ST.svc.gen.monthly(S);
        ST.rt.save.write(S);
        render();
      }

      /* ?forceReq=1 造几件「久拖未办」的必办事项，验收置灰/必办交互用 */
      if (qs.get('forceReq') === '1' && S.pool) {
        S.pool.slice(0, 4).forEach(function (it) { it.decay = 3; });
        if (ST.svc.gen && ST.svc.gen.monthly) ST.svc.gen.monthly(S);
        ST.rt.save.write(S);
        render();
      }

      /* ?inc=1 强制本月触发一件突发事件（3.5.1 第 2 类），验收通道用 */
      if (qs.get('inc') === '1' && ST.svc.gen && ST.svc.gen.monthly) {
        S.date.m = (ST.svc.gen.incidentMonths(S)[0] || S.date.m);
        ST.svc.gen.monthly(S);
        ST.rt.save.write(S);
        render();
        var incOn = maybePopIncident();
        if (incOn) {
          setTimeout(function () {
            ST.view.events.openIncident(S, null, function () { render(); });
          }, 500);
        }
      }

      /* ?band=county|city|province|national 强制层级并重算面板初值（验收用） */
      var bandQ = qs.get('band');
      if (bandQ && ST.rt.engine.reinitPanels) {
        S.post.band = bandQ;
        ST.rt.engine.reinitPanels(S, true);
        ST.rt.save.write(S);
        render();
      }

      /* ?proj=1 造一条在建项目挂到 S.projects 上（验收用）。
       * 起链的正常入口是生成为「大项目」事件后由 markDone 触发（generate.js:444），
       * 要求 lv>=3，autoplay 一局几个月根本到不了，所以单开一个注入钩子。 */
      if (qs.get('proj') === '1' && ST.svc.project && ST.svc.project.start) {
        var pj0 = ST.svc.project.start(S, {
          name: '临水大道改造项目', size: 1.5, line: 'dev',
          cluster: 'projects', place: '临水'
        });
        if (pj0) {
          var back = parseInt(qs.get('projback') || '0', 10);
          if (back > 0) {
            var mm = S.date.m - back, yy = S.date.y;
            while (mm < 1) { mm += 12; yy -= 1; }
            pj0.lastY = yy; pj0.lastM = mm;
          }
          if (ST.svc.gen && ST.svc.gen.monthly) ST.svc.gen.monthly(S);
        }
        ST.rt.save.write(S);
        render();
      }

      /* ?court=1 造一段「接触期」（验收家属相亲流程用，m08530⑪） */
      if (qs.get('court') === '1' && ST.svc.family) {
        var FM = ST.svc.family, fs0 = FM.init(S);
        if (!fs0.married && !fs0.courting) {
          S.age = Math.max(S.age, 26);
          if ((S.money || 0) < 20000) S.money = 200000;
          var cs = FM.offers(S, 4);
          if (cs && cs.length) {
            FM.startCourt(S, cs[0]);
            var back2 = parseInt(qs.get('courtback') || '0', 10);
            if (back2 > 0 && fs0.courtSince) {
              var mm2 = S.date.m - back2, yy2 = S.date.y;
              while (mm2 < 1) { mm2 += 12; yy2 -= 1; }
              fs0.courtSince = { y: yy2, m: mm2 };
            }
            if (qs.get('courtlove')) fs0.love = parseInt(qs.get('courtlove'), 10) || fs0.love;
            if (qs.get('marry') === '1') FM.marry(S);
          }
        }
        ST.rt.save.write(S);
        render();
      }

      /* ?cash=W&illegal=W 给一笔启动资金（验收资产窗口用） */
      if ((qs.get('cash') || qs.get('illegal')) && ST.svc.asset) {
        if (qs.get('cash')) S.money = Math.round(parseFloat(qs.get('cash')) * 10000) || 0;
        if (qs.get('illegal')) ST.svc.asset.addIllegal(S, Math.round(parseFloat(qs.get('illegal')) * 10000) || 0, '验收注入');
        if (qs.get('income')) ST.svc.asset.income(S, Math.round(parseFloat(qs.get('income')) * 10000) || 0);
        ST.rt.save.write(S);
        render();
      }

      /* ?loan=house:flat_old:10 或 ?loan=car:car_a:3 直接按揭买下一件（验收「按揭在还」用） */
      if (qs.get('loan') && ST.svc.asset) {
        var lp = (qs.get('loan') || '').split(':');
        var lk = lp[0] === 'car' ? 'car' : 'house';
        var lkey = lp[1] || (lk === 'car' ? 'car_a' : 'flat_old');
        var ly = parseInt(lp[2] || (lk === 'car' ? '3' : '10'), 10);
        if (!S.money || S.money < 500000) S.money = 2500000;
        var lres = ST.svc.asset.buy(S, lk, lkey, ly);
        if (!lres.ok) console.warn('[qa] 按揭失败：' + lres.msg);
        ST.rt.save.write(S);
        render();
      }

      /* ?exec=1[&execband=county&execlv=4] 把当前岗位换成政府常务副职（验收头衔串接用）
       * 正常入口是晋升/重用抽到 exec（offers.js），一局要跑很多年，故单开注入钩子。
       * 注意 exec 只对副职名号生效：县级要 lv4（副县长），lv3 是局长（正职）。 */
      if (qs.get('exec') === '1' && ST.svc.postpath && ST.svc.postpath.candidate) {
        var eq = ST.svc.rng.at(S.seed, 'qaexec');
        var ce = ST.svc.postpath.candidate(S, eq, {
          band: qs.get('execband') || 'county',
          lv: parseInt(qs.get('execlv') || '4', 10),
          kind: 'exec', core: 0.70
        });
        if (ce) {
          S.pendingOffer = { type: 'promote', list: [ce], y: S.date.y, m: S.date.m };
          if (ST.svc.offers && ST.svc.offers.apply) {
            ST.svc.offers.apply(S, 0);
            ST.rt.save.write(S);
            render();
          }
        }
      }

      /* ?tab=home|desk|archive|more 预设页面（验收移动端各页用） */
      var tq = qs.get('tab');
      if (tq) setTab(tq);

      /* ?dbg=1 打印「横向溢出」的元素清单（验收移动端不被截断用） */
      if (qs.get('dbg') === '1') {
        setTimeout(function () {
          var cw = document.documentElement.clientWidth;
          var out = [];
        var all = document.querySelectorAll('#app *, body > .tabbar, body > .actions');
          for (var i = 0; i < all.length; i++) {
            var el = all[i], r = el.getBoundingClientRect();
            if (r.width > 0 && r.right > cw + 0.5) {
              out.push(Math.round(r.right) + 'px ' + el.tagName.toLowerCase() +
                (el.className ? '.' + String(el.className).split(' ').join('.') : '') +
                ' w=' + Math.round(r.width));
            }
          }
          var pre = document.createElement('pre');
          pre.id = 'dbg-out';
          pre.textContent = 'CW=' + cw + ' SW=' + document.documentElement.scrollWidth +
            ' overflow=' + out.length + String.fromCharCode(10) +
            out.slice(0, 40).join(String.fromCharCode(10));
          document.body.appendChild(pre);
        }, 400);
      }

      /* ?cfg=1 直接弹配置自检，方便验收 */
      if (qs.get('cfg') === '1') openCfg();
      /* ?open=save|archive|cv 直接开浮层，方便验收 */
      var op = qs.get('open');
      if (op === 'save') openSave();
      else if (op === 'archive') openArchive('docs');
      else if (op === 'cv') openArchive('cv');
      /* ?open=doc&i=N 直接打开第 N 份文书原件（验收用） */
      else if (op === 'doc') {
        var di = parseInt(qs.get('i') || '0', 10);
        var ds = S.docs || [];
        if (ds.length) docViewer(ds[Math.max(0, Math.min(di, ds.length - 1))]);
      }
      else if (op === 'people') openArchive('people');
      else if (op === 'rest') openRest();
      else if (op === 'family') openFamily();
      else if (op === 'match') openMatch();
      else if (op === 'promo') openPromo();
      else if (op === 'projects') openProjects();
      else if (op === 'assets') openAssets();
      /* ?open=appoint&lv=5&kind=exec 直接预览任命红头文件（验收用） */
      else if (op === 'appoint' && ST.svc.appoint) {
        var lvQ = parseInt(qs.get('lv') || '5', 10);
        var kindQ = qs.get('kind') || 'exec';
        var titleMap = { exec: '常务副县长', chief: '县长', deputy: '副县长' };
        var probe = Object.assign({}, S);
        probe.lv = lvQ;
        openAppoint(ST.svc.appoint.appointPack(probe, {
          kind: kindQ, lv: lvQ, sys: qs.get('sys') || 'gov',
          title: qs.get('title') || titleMap[kindQ] || '副县长'
        }, 'promote'));
      }
      var evId = qs.get('ev');
      if (evId && ST.view.events) ST.view.events.openById(S, evId, render);
    },
    state: function () { return S; }
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
