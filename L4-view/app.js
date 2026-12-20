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

  /* 可聚焦元素：原生控件 + 官方自定义元素。官方组件把真实按钮放在 shadow DOM 里，
   * 外层 focus() 会转发进去，document.activeElement 指向外层，焦点陷阱照样成立。 */
  var FOCUS_SEL = 'button, input, select, textarea, a[href], [tabindex], ' +
    'md-filled-button, md-outlined-button, md-text-button, md-filled-tonal-button, md-elevated-button, ' +
    'md-icon-button, md-filled-icon-button, md-filled-tonal-icon-button, md-outlined-icon-button, ' +
    'md-fab, md-filter-chip, md-assist-chip, md-switch, md-slider, md-radio, ' +
    'md-outlined-text-field, md-filled-text-field, md-outlined-select, md-filled-select, md-list-item, ' +
    'md-primary-tab, md-secondary-tab';

  /* ---------------- DOM 小工具 ---------------- */
  function h(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }
  function clear(e) { while (e.firstChild) e.removeChild(e.firstChild); }
  function $(sel) { return document.querySelector(sel); }

  /* 官方 Material Symbols 图标（随包子集，platform/vendor/icons.json）。
   * 产物只保留 currentColor 填充与 viewBox，尺寸交给 CSS / md-icon。
   * 名字不在子集里时返回空串：宁可少一个图标，也不渲染半截标签。 */
  function ico(name, weight) {
    return (window.ST_ICONS && ST_ICONS.svg) ? ST_ICONS.svg(name, weight) : '';
  }
  /* 带包裹层的图标：<span class="ic"><svg/></span>，样式统一挂在 .ic 上 */
  function icoEl(cls, name, weight) {
    var s = h('span', cls);
    s.innerHTML = ico(name, weight);
    return s;
  }
  /* 标题里的图标 + 文字：<h2 class="hd-ico"><span class="ic">…</span>文字</h2> */
  function h2Ico(name, text) {
    var t = h('h2', 'hd-ico');
    t.appendChild(icoEl('ic', name));
    t.appendChild(document.createTextNode(text));
    return t;
  }

  /* 按钮：官方 @material/web 组件（自带状态层、焦点环、40px 容器与触摸目标）。
   * kind = primary（实心）/ tonal（实心次级强调）/ ghost（描边）/ warn（实心 error 色）。
   * 仍挂 .btn / .primary / .tonal / .ghost / .warn / .sm / .wide：现有 CSS、验收探针、
   * data-focus-key 都按类名找，行为与 <button> 一致（click / disabled / focus 都通）。 */
  function mkBtn(kind, text, extra) {
    var tag = kind === 'ghost' ? 'md-outlined-button'
      : kind === 'tonal' ? 'md-filled-tonal-button' : 'md-filled-button';
    var b = h(tag, 'btn ' + kind + (extra ? ' ' + extra : ''));
    if (text !== undefined && text !== null) b.textContent = text;
    if (kind === 'warn') b.classList.add('warn');
    return b;
  }
  /* 事件层（view-events.js）是另一个 IIFE，闭包里的 mkBtn / ico 它取不到：
   * 突发条 / 待择岗条 / 审查条的按钮与事件弹窗的关闭图标都调它们，不挂出来会 ReferenceError、
   * 整块事件区渲染中断。 */
  V.mkBtn = mkBtn;
  V.ico = ico;

  /* 摘要行：官方 md-list-item type="button"（自带状态层、焦点环与 48px 触摸目标）。
   * 主文案进 headline 槽、右侧提示进 end 槽；类名仍挂 .sumline / .sum-main / .sum-tip，
   * 现有 CSS、验收探针与 data-focus-key 都不变。 */
  function sumLine(main, tip, locked) {
    var line = h('md-list-item', 'sumline' + (locked ? ' locked' : ''));
    line.setAttribute('type', 'button');
    var m = h('span', 'sum-main', main);
    m.setAttribute('slot', 'headline');
    var t = h('span', 'sum-tip', tip);
    t.setAttribute('slot', 'end');
    line.appendChild(m);
    line.appendChild(t);
    return line;
  }

  /* ---------------- 真实年月显示（用户 2026-11-11）----------------
   * 状态里一律存**局内年序号**（date.y / *.y），给人看时才翻译成真实公历年月。
   * 内部序号是 RNG 子流键、股价月序、任期月轴的基线，绝不写回或改写。
   * 「层级 3 年 5 月」「还剩 2 年」这类是**时长**，不在这里转换。 */
  function cal() { return ST.cfg && ST.cfg.calendar; }
  function ymText(o) {
    var C = cal();
    return C ? C.fmtObj(o, C.baseOf(S))
             : (((o && o.y) || 1) + '年' + ((o && o.m) || 1) + '月');
  }
  function calYear(seqY) {
    var C = cal();
    return C ? C.yearOfSeq(seqY, C.baseOf(S)) : (seqY || 1);
  }
  function nowLabel() {
    var C = cal();
    return C ? C.yearLabel(S) : (S.date.y + ' 年');
  }

  /* 展示用全量日志：模块内环形缓冲，只存文本，不进规则层、不写存档。
   * toast[] 仍只留 3 条供旧逻辑；logAll 供「完整日志」弹窗按页翻看。 */
  var LOG_MAX = 60;
  var logAll = [];
  function pushLog(txt) {
    var t = String(txt);
    toast.unshift(t);
    if (toast.length > 3) toast.pop();
    logAll.unshift(t);
    if (logAll.length > LOG_MAX) logAll.pop();
    if (V.ui && root) V.ui.notice(t);
  }
  /* 对外暴露：事件层办完一件事后要把「这一下到底动了什么」回执给玩家，
   * 否则面板涨跌只体现为一次闪烁，玩家学不会「哪种做法伤哪一项」。 */
  V.toast = pushLog;

  /* ---------------- 数据小工具 ---------------- */
  function rankName(lv) {
    var r = ST.cfg.ranks && ST.cfg.ranks.byLv(lv);
    return r ? r.name : '科员';
  }
  /* 玩家级别显示（用户 2026-12-08）：跨级高配常委席位自带上一级班子副职级
   * （市委常委＝副厅、省委常委＝副省），徽章取「个人 lv 与席位级」的高者，
   * 消除「正处级」徽章配「市委常委、县委书记」职务的错配。 */
  function playerRankName() {
    var lv = S.lv;
    var PP = ST.svc && ST.svc.postpath;
    if (PP && PP.highConfigLv) {
      var hcLv = PP.highConfigLv(S);
      if (typeof hcLv === 'number' && hcLv > lv) lv = hcLv;
    }
    return rankName(lv);
  }
  /* A·档案朱印（2026-12-12）：印章用职级简称（四主/二主…），全称仍在岗位行与完整头衔弹窗 */
  function playerRankShort() {
    var lv = S.lv;
    var PP = ST.svc && ST.svc.postpath;
    if (PP && PP.highConfigLv) {
      var hcLv = PP.highConfigLv(S);
      if (typeof hcLv === 'number' && hcLv > lv) lv = hcLv;
    }
    var r = ST.cfg.ranks && ST.cfg.ranks.byLv(lv);
    return (r && r.short) || rankName(lv);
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

  /* ---------------- core2 读取（2026-12-20 UI 适配审计） ----------------
   * 此前 L4 零 core2 引用：项目屏读旧 S.projects 恒空、绩效明细把权重当件数、
   * 五本账无屏展示、people 屏好感按哈希造假。以下助手统一读新核心真账，
   * 各屏只做呈现，不再用旧字段/哈希派生冒充。 */
  function core2() { return (S && S.core2) || null; }
  var LEDGER_DEFS = [
    ['trust', '上级信任'], ['team', '班子'], ['rep', '口碑'],
    ['risk', '风险账'], ['achievement', '政绩']
  ];
  function ledgerVal(key) {
    var c = core2();
    return c && c.ledgers && typeof c.ledgers[key] === 'number' ? c.ledgers[key] : null;
  }
  function ledgerDeltaText(entry) {
    var parts = [];
    LEDGER_DEFS.forEach(function (d) {
      var v = entry && entry.delta && entry.delta[d[0]];
      if (typeof v === 'number' && Math.abs(v) >= 0.05)
        parts.push(d[1] + (v > 0 ? ' +' : ' ') + (Math.round(v * 10) / 10));
    });
    if (entry && entry.perf) parts.push('绩效 ' + Math.round(entry.perf.score) + ' 分');
    return parts.join(' · ');
  }
  function recentLedger(n) {
    var c = core2();
    return ((c && c.ledgerEntries) || []).slice(-(n || 6)).reverse();
  }
  function coreProjects() {
    var c = core2();
    var order = { active: 0, operating: 1, completed: 2, failed: 3 };
    return ((c && c.projects) || []).slice().sort(function (a, b) {
      return (order[a.status] == null ? 9 : order[a.status]) -
        (order[b.status] == null ? 9 : order[b.status]) ||
        (b.progress || 0) - (a.progress || 0);
    });
  }
  function projectStatusText(pr) {
    return { active: '在建 ' + Math.round(pr.progress || 0) + '%',
      operating: '已建成运营', completed: '已完成', failed: '已烂尾' }[pr.status] || pr.status;
  }
  /* 绩效明细真实件数：perfYear.items 逐件记账，count 是件数不是权重
   * （旧 acc.count = perfYear.weight，权重冒充件数）。 */
  function perfDetail() {
    var c = core2();
    var py = (c && c.perfYear) || { weighted: 0, weight: 0, items: [] };
    var items = py.items || [];
    var tiers = { excellent: 0, good: 0, pass: 0, poor: 0 };
    items.forEach(function (it) {
      if (it.score >= 90) tiers.excellent++;
      else if (it.score >= 70) tiers.good++;
      else if (it.score >= 50) tiers.pass++;
      else tiers.poor++;
    });
    return { count: items.length, weight: py.weight || 0,
      score: py.weight ? Math.round(py.weighted / py.weight) : null,
      tiers: tiers, items: items,
      history: (c && c.perfHistory) || [] };
  }
  /* 履职统计读新核心：本年亲自/处置件数、本年绩效件数、累计办结（resultLog）。 */
  function dutyStatsCore() {
    var c = core2();
    if (!c) return null;
    var month = c.month || 0;
    var yearStart = month - ((month - 1) % 12);
    var handling = (c.handlingLog || []).filter(function (x) { return x.month >= yearStart; });
    return {
      yearHandled: handling.length,
      yearPersonal: handling.filter(function (x) { return x.personal; }).length,
      yearPerf: perfDetail().count,
      closedTotal: (c.resultLog || []).length,
      recentResults: (c.resultLog || []).slice(-5).reverse()
    };
  }
  /* 班子 + 基层干部真名册（关系值是 core2 实账，不再哈希造好感）。 */
  function corePeople() {
    var c = core2();
    var team = (c && c.team && c.team.members) || [];
    var grass = (c && c.grassrootsCadres && c.grassrootsCadres.cadres) || [];
    return {
      team: team.filter(function (m) { return !m.isPlayer; }),
      player: team.filter(function (m) { return m.isPlayer; })[0] || null,
      grassroots: grass,
      grassrootsPlace: c && c.grassrootsCadres ? c.grassrootsCadres.place : ''
    };
  }
  function relationText(v) {
    if (typeof v !== 'number') return '—';
    return (v > 0 ? '+' : '') + Math.round(v);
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
      u.style.cssText = 'font-style:normal;font-weight:400;font-size: var(--md-sys-typescale-label-small-size);color:var(--ink-3);margin-left: var(--st-sp-4);';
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
    /* 用户 2026-11-13：个人信息要能直接看到年龄（此前只在档案卡/终局卡里） */
    top.appendChild(h('span', 'hero-age', (S.age != null ? S.age : '—') + ' 岁'));
    var rankBadge = h('span', 'badge rank', playerRankShort());
    top.appendChild(rankBadge);   /* 职务行与职级同名时移除，见下方去重 */

    card.appendChild(top);

    /* 位置显示（用户 m02615）：辖区 + 机构 + 职务，三段都要有
     *   部委：财政部预算司综合处综合科 · 科长
     *   地方：岳湾省·随云市·随云县 财政局综合股 · 科员 */
    var post = h('div', 'hero-post');
    var pp = ST.svc.postpath;
    if (pp) {
      var placePathRaw = pp.placePath ? pp.placePath(S) : '';
      var orgPathRaw = pp.orgPath ? pp.orgPath(S) : '';
      var joined = pp.joinPlaceOrg ? pp.joinPlaceOrg(S)
        : { place: placePathRaw, org: orgPathRaw };
      var ttl = S.post.title || '';
      var chief = ST.cfg.posts.CHIEF.test(ttl);
      /* 主官岗位行只写辖区路径（职务行已带机关全称），故保留完整 path 含本级名；
       * 非主官才用 joinPlaceOrg 去掉「辖区 + 机关全称」重复的本级段。 */
      var placePath = chief ? placePathRaw : joined.place;
      var orgDisp0 = chief ? '' : joined.org;
      /* 两行分开写：上面是「职务」（他到底当什么官），下面是「岗位」（在哪个机关的哪个部门）
       * 常务副职按 3.3.7 串成完整头衔：例「青坪县常委，青坪县人民政府组委会副主任、常务副县长」；
       * 副职带分管领域（用户 m19446）：用 shortTitle 而不是裸 title。 */
      var full = '';
      if (pp.fullTitle) {
        var rk2 = (S.post && S.post.kind) || 'inner';
        full = (rk2 === 'exec' || rk2 === 'chief') ? pp.fullTitle(S) : (pp.shortTitle ? pp.shortTitle(S) : '');
      }
      /* 用户 2026-11-18：职务名带地名又长，单行省略号把头衔截断。
       * 显示层用 heroTitle（去地名），允许换行完整展示；点按整行弹浮层看带地名的
       * 完整头衔——辖区全称已在紧邻的「岗位」行给出，两行互为表里。 */
      var brief = (pp.heroTitle ? pp.heroTitle(S) : '') || full || ttl;
      /* 职务与职级同名（如「科员」）时不再重复挂职级徽标（2026-12-13，P1-7）：
       * 职务行已经写着同一个词；职务与职级不同（如「副县长」/「副处」）时徽标照常保留。 */
      if (brief === playerRankShort() || brief === playerRankName()) top.removeChild(rankBadge);
      /* 不挂「退居二线／闲职」徽标（用户 2026-11-09）：闲职是玩家自己触发的调动结果，
       * 任命文书里的 tag 已经说明过来龙去脉，主页再贴一枚标签既冗余又像判决书。
       * 健康跌破履职线这件事，属性面板本来就会把健康数值标红，不需要重复提示。 */
      post.textContent = '';
      var ttlSp = h('span', 'hero-ttl hero-ttl-open');
      ttlSp.setAttribute('role', 'button');
      ttlSp.setAttribute('tabindex', '0');
      ttlSp.setAttribute('aria-label', '查看完整头衔');
      ttlSp.setAttribute('data-focus-key', 'full-title');
      ttlSp.appendChild(document.createTextNode('职务　'));
      ttlSp.appendChild(h('b', null, brief));
      ttlSp.appendChild(h('i', 'hero-ttl-more', '全文 ›'));
      ttlSp.addEventListener('click', function () { openFullTitle(); });
      ttlSp.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openFullTitle(); }
      });
      post.appendChild(ttlSp);
      var post2 = h('div', 'hero-post2');
      /* 辖区/机关去重复已收敛到 pp.joinPlaceOrg（省/市/县/镇 + 中央统一判据），
       * 此处不再单独判「中央」，避免两套口径打架；主官分支见上方 placePath 取值。 */
      post2.textContent = '岗位　' + placePath + (!orgDisp0 ? '' : '　' + orgDisp0);
      post.appendChild(post2);
      /* 地方风土 2026-11-11 起从 hero 移除（用户要求）：hero 只留
       * 姓名 / 徽章 / 职务 / 岗位 / 在职任期；风土全文移到「地方 & 部门 &
       * 项目」模块与地方一起展示（见 localDeptCard）。中央岗位本就不写风土。 */
    } else {
      post.textContent = '';
      post.appendChild(h('b', null, S.post.title));
      post.appendChild(document.createTextNode(' · ' + (pp ? pp.orgPath(S) : S.post.deptName)));
    }
    card.appendChild(post);
    if (ST.svc.office) card.appendChild(h('div', 'hero-duty', ST.svc.office.describe(S).duty));

    /* 年龄 2026-11-13 起回到 hero 姓名行（用户要求）；下方 tenure 只放
     * 入职总年限与距退休，层级/岗位年限收进「仕途进度」弹窗。 */

    var tenure = h('div', 'tenure');
    var labels = h('div', 'tenure-labels');
    
    /* 年限读数（用户 2026-11-13）：hero 只展示**入职以来的总年限**，
     * 层级年限 / 岗位年限移到「仕途进度」弹窗（openPromo）里展示，避免主页误读。
     * 唯一真相是 s.stats.months 这条从入职起算的总月数轴。 */
    var totalM = (S.stats && S.stats.months) || 0;
    labels.appendChild(h('span', null, '入职 ' + Math.floor(totalM / 12) + ' 年 ' + (totalM % 12) + ' 月'));
    labels.appendChild(h('span', null, '距本级退休 ' + pg.yearsLeft + ' 年'));
    tenure.appendChild(labels);
    tenure.appendChild(progressBar(pg.pct));
    card.appendChild(tenure);

    var tip = h('div', 'tip-line');
    tip.textContent = '本级退休年龄 ' + pg.endAge + ' 岁；到达仍未晋升则本局结束。';
    card.appendChild(tip);

    return card;
  }

  /* 完整头衔浮层（用户 2026-11-18）：主页职务行去地名、可换行，
   * 要看带地名的正式全称点这里。三段身份逐行列出，避免一长串挤在单行被截断。 */
  function openFullTitle() {
    var pp = ST.svc.postpath;
    var sh = sheet('完整头衔', { level: 'L3' });
    var box = h('div', 'ft-box');

    var lead = h('div', 'ft-lead');
    lead.appendChild(h('span', 'ft-k', '全称'));
    var fullName = (pp && pp.fullTitle) ? pp.fullTitle(S) : (S.post && S.post.title) || '';
    lead.appendChild(h('div', 'ft-v', fullName));
    box.appendChild(lead);

    if (pp && pp.roles) {
      var r = pp.roles(S) || {};
      var segs = [
        ['决策身份', r.committee],
        ['组委会', r.board],
        ['行政职务', r.admin],
        ['人大职务', r.congress]
      ];
      var any = false;
      var list = h('div', 'ft-segs');
      segs.forEach(function (p) {
        if (!p[1]) return;
        any = true;
        var row = h('div', 'ft-seg');
        row.appendChild(h('span', 'ft-k', p[0]));
        row.appendChild(h('span', 'ft-v2', p[1]));
        list.appendChild(row);
      });
      if (any) box.appendChild(list);
    }

    var post = h('div', 'ft-post');
    var joined = (pp && pp.joinPlaceOrg) ? pp.joinPlaceOrg(S)
      : { place: (pp && pp.placePath) ? pp.placePath(S) : '', org: (pp && pp.orgPath) ? pp.orgPath(S) : '' };
    post.textContent = '岗位　' + joined.place + (joined.org ? '　' + joined.org : '');
    box.appendChild(post);

    var note = h('div', 'ft-note');
    note.textContent = '主页职务行省略了重复的地名（辖区已在「岗位」行完整给出）；此处为正式全称。';
    box.appendChild(note);

    sh.body.appendChild(box);
    return sh;
  }

  /* ---------------- 功能入口（两套范式共用的同一份清单） ----------------
   * 用户 2026-11-08：文书和履历其实是一个页面，不该给两个按钮；该合并的合并。
   * 桌面渲染成右栏竖排菜单（navList），移动端渲染成底部 tab（tabBar）+「更多」页。
   * 十个入口里有两个（同僚/考核）尚未接入，两处都标「待接」，不装成可用。 */
  /* NAV 入口图标：官方 Material Symbols（单色 currentColor，随主题），替代原 emoji。
   * 只记图标名，SVG 由 ico() 按需取；定义必须早于 NAV（NAV 在顶层引用）。 */
  var NAV_ICONS = {
    archive:  'folder',
    board:    'bar_chart',
    save:     'save',
    rest:     'bedtime',
    family:   'family_restroom',
    assets:   'currency_yuan',
    projects: 'apartment',
    amb:      'music_note',
    cfg:      'fact_check',
    peers:    'groups',
    perf:     'speed'
  };

  var NAV = [
    { key: 'archive',  ico: NAV_ICONS.archive, label: '档案', desc: '履历 · 文书 · 关键人物' },
    /* 桌面右栏菜单的看板入口（§5.1 / §9.3）：与右栏看板摘要行同构，都进三页签弹窗。
     * 移动端「其他」页已有 boardPane 摘要行，故 morePane 会排除本项避免重复。 */
    { key: 'board',    ico: NAV_ICONS.board, label: '地方看板', desc: '风土 · 财政 · 部门', on: openBoardAuto },
    { key: 'save',     ico: NAV_ICONS.save, label: '存档', desc: '存读档 · 槽位管理', on: openSave },
    { key: 'rest',     ico: NAV_ICONS.rest, label: '休整', desc: '请假调养 · 恢复健康', on: openRest },
    { key: 'family',   ico: NAV_ICONS.family, label: '家属', desc: '婚姻 · 子女 · 家庭', on: openFamily },
    { key: 'assets',   ico: NAV_ICONS.assets, label: '资产', desc: '收入 · 房产 · 投资', on: openAssets },
    { key: 'projects', ico: NAV_ICONS.projects, label: '项目', desc: '在手项目与推进', on: openProjects },
    { key: 'amb',      ico: NAV_ICONS.amb, label: '环境音', desc: '合成五声琶音 · 随季节换调', on: toggleAmb },
    { key: 'cfg',      ico: NAV_ICONS.cfg, label: '自检', desc: 'L0 配置自检', on: openCfg },
    { key: 'peers',    ico: NAV_ICONS.peers, label: '同僚', desc: '关系网 · 未接入', off: true },
    { key: 'perf',     ico: NAV_ICONS.perf, label: '考核', desc: '年度考核 · 未接入', off: true }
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
    /* Shared paper palette keeps the native shell aligned with the work area.
     * 取当前 --paper 的计算值，明暗两套都对得上（2026-12-13）。 */
    syncThemeColor();
    /* 环境音不再挂季节（用户 2026-11-09）：10 首固定曲目按游戏月轮换，手动切换叠加其上 */
    if (ST.view.amb && ST.view.amb.syncMonths) ST.view.amb.syncMonths(ST.model.monthsInGame(S));
  }

  function navGo(it) {
    if (it.off) return;
    /* 档案双端同构：点一下都进同一个三页签弹窗，落点不再按屏宽分叉。 */
    if (it.key === 'archive') { openArchive(curArc); return; }
    if (it.on) it.on();
  }

  /* 等格网格单元：图标 + 文字。列数由 .nav-grid 的 CSS 决定（2 列分组）。 */
  function navItem(it) {
    var b = h('button', 'nav-cell' + (it.off ? ' off' : ''));
    b.setAttribute('type', 'button');
    b.appendChild(icoEl('nc-ico', it.ico));   /* 官方图标常量（受信文本，非用户输入） */
    b.appendChild(h('span', 'nc-label', it.label));
    /* 未接入项：button 原生 disabled 挡住点击与键盘聚焦，navGo 的 if(it.off) return 是双保险；
     * 不设 pointer-events:none，保留视觉层 cursor:not-allowed。 */
    if (it.off) {
      b.appendChild(h('span', 'nc-tag', '待接'));
      b.setAttribute('disabled', '');
      b.setAttribute('aria-disabled', 'true');
    }
    b.addEventListener('click', function () { navGo(it); });
    return b;
  }

  /* 桌面右栏：等格网格菜单（取代竖排长列表）。
   * 含 board 入口（§5.1 右栏「档案·看板·存档」）；家属/资产两项不列入，
   * 摘要行已落在右栏底部，菜单里再放会分叉。 */
  function navList() {
    var nav = h('nav', 'menu card');
    nav.appendChild(h('div', 'menu-hd', '功能'));
    var grid = h('div', 'nav-grid');
    NAV.forEach(function (it) {
      if (it.key === 'family' || it.key === 'assets') return;
      grid.appendChild(navItem(it));
    });
    nav.appendChild(grid);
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

    /* 用户 2026-11-13：本年已提交过申请，入口一律显示「本年度已进行晋升申请」，
     * 不再提示「可以申请晋升」造成误导；次年 promoAskY !== date.y 时，
     * 重新按 canApply 计算是否满足晋升条件再展示。入口仍可点进去看进度与年限。 */
    var asked = (S.promoAskY === S.date.y);
    /* 晋升条：官方 md-list-item（标题进 headline 槽，条件说明进 supporting-text 槽，箭头进 end 槽）。 */
    var bar = h('md-list-item', 'promobar' + (ca.ok && !asked ? ' ready' : ''));
    bar.setAttribute('type', 'button');
    bar.setAttribute('data-focus-key', 'promotion');
    var ttl, sub;
    if (ca.senior && ca.qualified && ca.vacancy) {
      ttl = ca.ok && !asked ? '高层补缺可申请' : '高层晋升进度';
      sub = ca.vacancy.text;
    } else if (asked) {
      ttl = '本年度已进行晋升申请';
      sub = '次年重新核算晋升条件后再开放申请';
    } else {
      ttl = ca.ok ? '可以申请晋升' : '晋升进度';
      var short = ca.items.filter(function (x) { return !x.ok; }).map(function (x) {
        return x.label + ' ' + (x.curText || (x.cur + (x.unit || ''))) + '/' + x.need + (x.unit || '');
      });
      sub = short.length ? short.join(' · ') : '条件已满足，按「申请晋升」试试';
    }
    var pmHd = h('b', null, ttl);
    pmHd.setAttribute('slot', 'headline');
    var pmSub = h('span', 'pm-s', sub);
    pmSub.setAttribute('slot', 'supporting-text');
    var pmR = h('span', 'pm-r', '›');
    pmR.setAttribute('slot', 'end');
    bar.appendChild(pmHd);
    bar.appendChild(pmSub);
    bar.appendChild(pmR);
    bar.addEventListener('click', openPromo);
    return bar;
  }

  function openPromo() {
    var PR = ST.svc.promote;
    var ca = PR.canApply(S);
    var supplyCfg = ST.cfg.score.seniorVacancies;
    var sh = sheet('仕途进度 · ' + playerRankName(), { foot: ' ' });
    sh.sheet.classList.add('promo-sheet');
    /* 顶部一句话点题；规则长文收进「晋升规则」折叠，不再开篇糊一段灰字 */
    var lead = h('div', 'pm-lead');
    lead.textContent = ca.max ? '已经到最高职级。' : ca.senior ?
      '高层晋升看年度竞选：资格达标后，与候选人同场评分、按排名录取。' :
      '晋升要同时满足层级年限与岗位年限；满足后可自行申请，上级也会随机发起考察。';
    sh.body.appendChild(lead);
    var rules = h('details', 'pm-fold');
    rules.appendChild(h('summary', null, '晋升规则'));
    var ruleTxt = h('div', 'pm-fold-body');
    ruleTxt.textContent = ca.max ? '已经到最高职级。' : ca.senior ?
      '先核对任职、绩效和政绩。每年 ' + supplyCfg.firstMonth + '—' + supplyCfg.lastMonth +
      ' 月可核验一次补缺机会；个人申请与组织考察共用结果。有缺、无缺都计次，下一次有缺概率增加 ' +
      Math.round(supplyCfg.openingStep * 100) + ' 个百分点，最高 ' + Math.round(supplyCfg.openingCap * 100) + '%。'
      : '晋升要同时满足层级年限与岗位年限。满足后可自行申请；上级也会在每年2—12月随机发起考察。';
    rules.appendChild(ruleTxt);
    sh.body.appendChild(rules);
    var E = ST.rt.engine;
    if (ST.svc.career) {
      var dg = ST.svc.career.diagnose(S);
      var pace = h('details', 'pm-fold');
      pace.appendChild(h('summary', null, '生涯节奏 · 本年考察 ' + (dg.orgAttempts + dg.ownAttempts) + ' 次'));
      var pb = h('div', 'pm-fold-body');
      pb.appendChild(muted(dg.since ? '自' + calYear(dg.since.y) + '年' + dg.since.m +
        '月开始记录；本年度已观察 ' + dg.months + ' 个月，资格满足 ' + dg.eligibleMonths + ' 个月。' :
        '从本版本继续游玩后开始记录，不补算旧年度的考察机会。'));
      pb.appendChild(kv('本年实际晋升考察', '上级 ' + dg.orgAttempts + ' 次 · 自请 ' + dg.ownAttempts + ' 次'));
      /* 2026-12-15 用户拍板：资格不符导致的白命中单列透出，不计入考察次数 */
      if (dg.qualFails) pb.appendChild(kv('条件不符未考察', dg.qualFails + ' 次（最近：' + dg.qualLast + '）'));
      if (ca.senior) pb.appendChild(kv('本年补缺核验', (dg.vacancyChecks || 0) + ' 次（含无缺）'));
      pb.appendChild(kv('考察通过', dg.passed + ' 次（任职以实际择岗为准）'));
      pb.appendChild(kv('本年事项机会', '跨月接续 ' + dg.crossMonth + ' 件 · 立项入口 ' + dg.projectOffers + ' 件'));
      var blockText = Object.keys(dg.blockers).map(function (k) { return k + ' ' + dg.blockers[k] + ' 个月'; }).join(' · ');
      if (blockText) pb.appendChild(muted('月末未满足条件：' + blockText + '。同月可有多项限制。'));
      pb.appendChild(muted(dg.current + (dg.last ? '；最近一次实际考察' +
        (dg.last.ok ? '通过' : '未通过') + (dg.last.rank ? '，当时排名 ' + dg.last.rank + '/' + dg.last.total + '。' :
          typeof dg.last.p === 'number' ? '，当时机会 ' + Math.round(dg.last.p * 100) + '%。' : '。') :
        '。本年尚无实际晋升考察。')));
      pace.appendChild(pb);
      sh.body.appendChild(pace);
    }

    /* 条件清单收进白卡；处分记录入口并入清单行，不再孤悬一个灰按钮 */
    var condCard = h('div', 'pm-card');
    ca.items.forEach(function (x) {
      var row = h('div', 'pm-row' + (x.ok ? ' ok' : ''));
      row.appendChild(h('span', 'k', x.ok ? '✓' : '·'));
      var label = h('span', 'n', x.label);
      var value = h('span', 'v', (x.curText || (x.cur + (x.unit || ''))) + ' / ' + x.need + (x.unit || ''));
      if (x.key === 'vacancy') {
        row.style.alignItems = 'flex-start';
        label.style.flex = '0 0 72px';
        value.style.cssText = 'flex:1 1 0;min-width:0;line-height:1.7;';
      }
      row.appendChild(label);
      row.appendChild(value);
      if (x.key === 'punish') {
        row.style.cursor = 'pointer';
        row.title = '点击查看处分与审查记录';
        row.appendChild(h('span', 'pm-more', '记录 ›'));
        row.addEventListener('click', function () { openPunishSheet(); });
      }
      condCard.appendChild(row);
    });
    sh.body.appendChild(condCard);

    if (!ca.max) {
      /* 评估分/机会做成数据条（大数字），公式细节收折叠，不再灰字段落 */
      var stat = h('div', 'pm-stat');
      var s1 = h('div', 'pm-stat-i');
      s1.appendChild(h('b', null, (ca.S || 0).toFixed(2)));
      s1.appendChild(h('span', null, '评估分'));
      stat.appendChild(s1);
      if (!ca.senior) {
        var s2 = h('div', 'pm-stat-i');
        s2.appendChild(h('b', null, Math.round((ca.p || 0) * 100) + '%'));
        s2.appendChild(h('span', null, '本次机会'));
        stat.appendChild(s2);
        var s3 = h('div', 'pm-stat-i');
        s3.appendChild(h('b', null, (ca.pv || 0).toFixed(2)));
        s3.appendChild(h('span', null, '岗位匹配'));
        stat.appendChild(s3);
      } else if (ca.standing) {
        var s4 = h('div', 'pm-stat-i');
        s4.appendChild(h('b', null, ca.standing.rank + '/' + ca.standing.total));
        s4.appendChild(h('span', null, '当前排名'));
        stat.appendChild(s4);
      }
      sh.body.appendChild(stat);
      var detail = h('details', 'pm-fold');
      detail.appendChild(h('summary', null, '评估细节'));
      var db = h('div', 'pm-fold-body');
      var extra = h('div', 'muted');
      extra.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.8;';
      extra.textContent = ca.senior ? '候选评估分 ' + (ca.S || 0).toFixed(2) +
        (ca.ok && ca.standing ? ' · 当前排名 ' + ca.standing.rank + '/' + ca.standing.total +
          ' · 本轮录取前 ' + ca.standing.slots + ' 名' :
          ' · 达到资格且有空缺时才进入竞争') :
        '当前评估分 S=' + (ca.S || 0).toFixed(2) + '　岗位匹配 pv=' + (ca.pv || 0).toFixed(2) +
        '　本次晋升机会 ' + Math.round((ca.p || 0) * 100) + '%　（同岗多人竞争，S 越高越占优）' +
        (ca.famBoost && Math.round(ca.famBoost * 1000) !== 1000
          ? '\n家庭助力 ×' + (Math.round(ca.famBoost * 1000) / 1000) + '：对象的条件婚后乘在晋升概率上（人脉/口碑已折半入账）。'
          : '') +
        (ca.fame ? '\n本年「风评清廉」在册：组织评价好，评估与过会都略有加分。' : '');
      db.appendChild(extra);
      if (ca.senior && ca.vacancyProgress) {
        var vp = ca.vacancyProgress;
        db.appendChild(muted('本级已有效核验 ' + vp.count + ' 次；下一次（第 ' + vp.attempt +
          ' 次）有缺概率 ' + Math.round(vp.opening * 100) + '%。资格不足、查看进度和同年重复提交不计次。'));
      }
      var edName = { bachelor:'本科', master:'硕士', doctor:'博士' }[S.education] || '本科';
      var edBoost = ST.svc.promote.educationBoost(S);
      db.appendChild(muted('学历：' + edName + ' · 本岗位层级助力 ×' + edBoost.toFixed(2) +
        (ca.senior ? '，计入候选人竞争评分。' : '，计入晋升机会。') +
        '年限、政绩、处分和实际岗位空缺条件仍需满足。'));
      detail.appendChild(db);
      sh.body.appendChild(detail);
      if (ca.senior && ca.qualified && ca.vacancy &&
          ['ready', 'open'].indexOf(ca.vacancy.status) >= 0 && ca.standing) {
        sh.body.appendChild(h('h3', null, '本年度候选人 · ' + ca.standing.slots + ' 个名额 / ' +
          ca.standing.total + ' 人'));
        sh.body.appendChild(muted('对手依据普通玩法实测履历校准，与你共用资格和六项评分公式。有缺时按排名录取前 ' +
          ca.standing.slots + ' 名；你通过后优先选择可担任岗位，岗位好坏由自己的选择决定。名单年内固定。'));
        /* 候选人明细收进可展开块：默认只露排名摘要，申请按钮常驻底栏不需长滚 */
        var candBox = h('details', 'pm-cands');
        var myRank = ca.standing.rank;
        candBox.appendChild(h('summary', null, '展开候选人名单与评分 · 你当前第 ' + myRank + ' / ' + ca.standing.total));
        ca.standing.rows.forEach(function (r, index) {
          var line = h('div', 'pm-candidate');
          var hd = h('div', 'pm-cand-hd');
          hd.appendChild(h('span', 'pm-rank' + (r.player ? ' me' : ''), String(index + 1)));
          hd.appendChild(h('b', null, r.label));
          hd.appendChild(h('span', 'pm-score', r.score.toFixed(2)));
          if (index < ca.standing.slots) hd.appendChild(h('span', 'pm-in', '录取范围'));
          line.appendChild(hd);
          var p = r.player ? S : r.profile, sc = r.player ? PR.seniorScore(S) : r;
          line.appendChild(h('div', 'pm-cand-sub', p.post.deptName + ' · ' + p.post.title));
          line.appendChild(h('div', 'pm-cand-sub', p.age + '岁 · ' +
            ({ bachelor: '本科', master: '硕士', doctor: '博士' }[p.education] || '本科') +
            ' · 本级 ' + E.getTenure(p, 'rank') + ' 年 · 本岗 ' + E.getTenure(p, 'post') + ' 年'));
          var chips = h('div', 'pm-chips');
          [['绩效', sc.f.detail.perf], ['政绩', sc.f.detail.polPts + '/' + sc.f.detail.bz],
           ['人脉', p.attrs.net], ['僚属', p.attrs.sub], ['口碑', p.attrs.rep]].forEach(function (c) {
            var chip = h('span', 'pm-chip');
            chip.appendChild(h('i', null, c[0]));
            chip.appendChild(h('b', null, String(c[1])));
            chips.appendChild(chip);
          });
          line.appendChild(chips);
          var fine = h('details', 'pm-cand-fine');
          fine.appendChild(h('summary', null, '评分构成'));
          fine.appendChild(h('div', 'pm-fold-body', '审查风险 ' + sc.f.detail.risk + ' · ' +
            ST.cfg.score.norm.f7_clean.tierName[sc.f.detail.punish] + ' · 基础分 ' + sc.baseS.toFixed(2) +
            ' + 表现加分 ' + sc.bonus.toFixed(2) + ' · 学历 ×' + sc.eduBoost.toFixed(2)));
          line.appendChild(fine);
          candBox.appendChild(line);
        });
        sh.body.appendChild(candBox);
      }
    }

    /* 基层自主申请一年一次。高层补缺核验由个人与组织共用年度记录，
     * 有缺、无缺都在实际提交后锁定，次年恢复。 */
    var asked = (S.promoAskY === S.date.y);
    var canAsk = ca.ok && !asked;

    var btn = mkBtn('primary');
    btn.style.cssText = 'width:100%;';
    btn.textContent = ca.pending ? '已有待择岗安排，先完成任命' : ca.senior ? (canAsk ? '申请核验空缺并参加考察' :
      ca.vacancy ? ['none', 'unavailable'].indexOf(ca.vacancy.status) >= 0 ?
        '本年度补缺已核验，次年再试' : ca.vacancy.text : '暂未达到候选资格') : asked ? '本年度已进行晋升申请，次年可再申请'
      : (ca.ok ? '申请晋升' : '条件未满足，暂不能申请');
    btn.disabled = !canAsk;
    if (!canAsk) btn.style.opacity = '.45';
    btn.addEventListener('click', function () {
      if (!canAsk) return;
      S.promoAskY = S.date.y;          // 申请即占用本年名额
      var r = PR.tryPromote(S);
      if (!r.called) {
        if (!r.vacancyChecked) S.promoAskY = null;  // 无缺核验已经提交，保留本年记录。
        else ST.rt.save.write(S);
        sh.close();
        if (r.vacancyChecked) render();
        alertBox(r.reason || '本次不能申请'); return;
      }
      if (r.ok) {
        /* 6.5：晋升成功不是直接上任，先按配置推岗位让玩家挑。
         * 空池兜底（2026-12-09）：makePending 空池返回 null 时此前既不升职级
         * 也不出浮层，掷骰成功被静默吞掉；现退回引擎直改落岗。 */
        var transition = ST.rt.engine.beginPromotion(S, r);
        var pendOk = transition && transition.pending;
        ST.rt.save.write(S);
        sh.close();
        render();
        if (pendOk) openOffer();
        else if (r.info.senior) alertBox('该空缺未能通过任命复核。');
        else alertBox('晋升已生效：' + ((S.post && S.post.title) || '职级 +1'));
      } else {
        /* 没通过：给出明确的反馈，并累计停留修正 */
        PR.bumpStay(S, false);
        /* tryPromote 返回 { called, roll, ok, info }，概率在 info.p 里；
         * 早先直接读 r.p 得到 undefined → 界面出现「本次机会 NaN%」（用户 m08530⑧） */
        var rp = r.info.senior ? null :
          (r.info && typeof r.info.p === 'number') ? r.info.p : (ca.p || 0);
        S.lastEval = { y: S.date.y, m: S.date.m, result: 'apply-fail', p: rp,
          S: r.info.S, rank: r.rank || null };
        ST.rt.save.write(S);
        sh.close();
        render();
        alertBox(r.info.senior ? '本轮有 ' + r.info.standing.slots + ' 个晋升名额，你排名第 ' + r.rank +
          '，未进入录取范围；本年度不再重复考察。' :
          '本次申请未通过（本次机会 ' + Math.round(rp * 100) + '%）。停留时间会累积为下次的优势。');
      }
    });
    if (sh.foot) sh.foot.appendChild(btn);
    else sh.body.appendChild(btn);
    return sh;
  }

  function alertBox(msg) {
    var sh = sheet('提示');
    var d = h('div');
    d.style.cssText = 'font-size: var(--md-sys-typescale-body-medium-size);line-height:1.9;padding: var(--st-sp-8) 0 var(--st-sp-12);';
    d.textContent = msg;
    sh.body.appendChild(d);
    var b = mkBtn('primary');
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
  /* 党的领导机关本身（镇/县/市/省委员会、街道工委、纪委）不是政府组成部门，
   * 没有「部门预算 / 编制」这套条线口径——治理页部门条、地方看板部门页签都
   * 应像政府正副职一样不展示（用户 2026-11-18 截图：「部门 · 青坪镇委员会」）。
   * 党委工作部门（县委办/组织部等）不在此列，它们有独立预算口径，照常展示。 */
  function isPartyOrganPost() {
    var P = ST.cfg.posts, post = S.post || {};
    var dept = String(post.deptName || (post.org && post.org.top) || '');
    var title = String(post.title || '');
    var sys = P && P.sysOf ? P.postSys({ title: title, deptName: dept, sys: post.sys }) : (post.sys || '');
    var organ = /委员会$|工委$|纪委$|纪律检查/.test(dept);
    var leader = /^(?:书记|副书记|常委)$/.test(title);
    return sys === 'party' && (organ || leader);
  }

  function deptLineName() {
    var P = ST.cfg.panel;
    if (!P || !P.lineKeyOfDept) return null;
    if (isPartyOrganPost()) return null;      // 党委机关本身不挂部门条线面板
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
    /* 用户 m08530⑤：科员/主任科员没有任何审批权、对部门影响也小 → 部门面板也不显示。
     * 门槛随 13+1 新建制平移：副科级 = lv3（2026-12-12 修；原 lv2 是旧十二级的副科）。 */
    if ((S.lv || 0) < 3) return null;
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
      budgetTxt = (budget * share[0] / 100).toFixed(2) + '～' + (budget * share[1] / 100).toFixed(2) + ' 亿元（参考区间）';
    } else if (share === 'fund') {
      budgetTxt = '走政府性基金口径';
    } else if (share === 'vertical') {
      budgetTxt = '垂直管理·不占地方财力';
    } else if (share === 'monopoly') {
      budgetTxt = '专营税利另计';
    } else {
      budgetTxt = '无固定占比（按项目审批）';
    }

    /* 年度重大项目·专项数：按本部门实际在手项目统计（用户 2026-11-23 口径：
     * 项目跟部门不跟人——只统计**当前部门**的未完成项目；换岗后原部门项目
     * 不再计入新部门面板，换地方则新区域自然不体现。已建成（done）的不再
     * 算在手专项。老存档无 projects 时为 0。 */
    var lineLabel = generic ? ((S.post && S.post.deptName) || '本部门') : line;
    var nProj = coreProjects().filter(function (p) {
      return p.status === 'active' || p.status === 'operating';
    }).length;

    var summary = '部门预算 ' + (sharePct ? sharePct.toFixed(0) + '%' : '—') +
      ' · 在手项目 ' + nProj + ' 项';
    var card = foldCard('部门 · ' + lineLabel, summary);

    var grid = h('div', 'grid2');
    grid.appendChild(statRow('部门预算参考（按条线占比估算）', budgetTxt,
      sharePct ? Math.min(1, sharePct / 25) : 0.3, 'c-blue', null, 0));
    grid.appendChild(statRow('当前部门在手项目', String(nProj) + ' 项',
      Math.min(1, nProj / 16), 'c-gold', null, 0));
    card.appendChild(grid);

    var stats = dutyStatsCore();
    if (stats) {
      var activity = h('div', 'duty-stats');
      [['本年办理', stats.yearHandled], ['亲自处置', stats.yearPersonal],
        ['绩效记账', stats.yearPerf], ['累计办结', stats.closedTotal]].forEach(function (item) {
        var cell = h('div', 'duty-stat');
        cell.appendChild(h('b', null, item[1] + ''));
        cell.appendChild(h('span', null, item[0]));
        activity.appendChild(cell);
      });
      card.appendChild(activity);
      card.appendChild(h('div', 'duty-note', '按新核心办理账统计：亲自处置耗注意力，交办处置办成后直接结案、失控才回箱。'));
    }
    if (metrics.length) card.appendChild(h('div', 'duty-note', '条线关注事项：' + metrics.join('、')));
    return card;
  }

  function panelCard() {
    /* 用户 m05689⑤ + m08530⑤：科员/主任科员没有审批权、对地方影响小 → 两项面板都不显示；
     * 副科级（lv≥3）起才展示基本面——门槛随 13+1 新建制平移，副科级 = lv3
     * （2026-12-12 修；原 lv≥2 是旧十二级口径）。
     * 用户 2026-11-10：中央任职时右侧面板以全国为维度——面板配置本就有全国档区间
     * （GDP／财政／人口 initByLevel.central），不再整卡跳过，标题换成「全国基本面」。 */
    if ((S.lv || 0) < 3) return null;
    var band = (S.post && S.post.band) || 'county';
    var isNat = band === 'central';
    var keys = cfgPanels().slice(0, 3).map(function (p) {
      return p.short + ' ' + panelShow(p, S.panels[p.key]);
    }).join(' · ');
    var card = foldCard(isNat ? '全国基本面' : '地方基本面', keys);

    var grid = h('div', 'grid2');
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
    /* 基本面是辖区背景盘（开局按层级/地域生成），不由每月事项直接驱动；
     * 真正随处置变化的是五本账与项目，见状态屏与项目屏。 */
    card.appendChild(h('div', 'duty-note',
      '辖区背景盘：反映任职地家底，不随每月处置逐项变动；你的账在五本账与项目里。'));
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
      pn.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin: calc(var(--st-sp-2) * -1) 0 var(--st-sp-8);';
      var pd0 = perfDetail();
      pn.textContent = '已办 ' + pd0.count + ' 件：优秀 ' + pd0.tiers.excellent +
        ' · 良好 ' + pd0.tiers.good + ' · 合格 ' + pd0.tiers.pass +
        ' · 不合格 ' + pd0.tiers.poor + '（按件记账、权重计分，年度取加权平均）';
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
      /* 风险 / 健康条不能只靠条色：附「高/中/低」档位字，健康跌破履职线另附文字（§12.4） */
      var label = a.name;
      if (a.key === 'risk') label = '风险（' + (v >= 55 ? '高' : (v >= 35 ? '中' : '低')) + '）';
      if (a.key === 'health') label = '健康（' +
        (v < 60 ? '低 · 未达履职线' : (v >= 80 ? '高' : '中')) + '）';
      card.appendChild(statRow(label, String(Math.round(v)), v / denom, cls, null, fl2));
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
        if (net < 0) nb.style.color = 'var(--red)';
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

    /* 待审查提示（用户 2026-11-11）：审查不占突发位，独立阻断——主屏先给一眼提示 */
    if (S.pendingReview) {
      var rvRow = h('div', 'punishrow');
      rvRow.appendChild(h('span', 'tag key', '待审查'));
      rvRow.appendChild(h('span', null, '组织审查待处置：点击「进入下月」拉起说明弹窗，态度会影响处分档位'));
      card.appendChild(rvRow);
    }

    /* 处分与审查记录入口（用户 2026-11-11）：常驻可点，处分记录永久留存可查 */
    if (ST.svc.punish) {
      var prRow = h('div', 'payrow');
      prRow.appendChild(h('span', 'k', '处分'));
      var recN = ST.svc.punish.records(S).length;
      var revN = (S.reviewLog || []).length;
      var plBtn = mkBtn('ghost', '处分与审查记录' +
        (recN + revN ? '（' + recN + '/' + revN + '）' : ''), 'sm');
      plBtn.setAttribute('type', 'button');
      plBtn.addEventListener('click', function () { openPunishRecords(S); });
      prRow.appendChild(plBtn);
      card.appendChild(prRow);
    }

    var note = h('div', 'muted');
    note.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-8);';
    note.textContent = '政绩为跨年累计值，不清零；其余四项 0~100。';
    card.appendChild(note);
    return card;
  }

  function eventCard() {
    if (!ST.view.events) return h('div', 'card', '事件屏未加载');
    /* 用户 2026-11-09：办完一件事不做整屏闪烁刷新——走免动画重绘，
     * 数据（已办标记/名额/左栏数值）即时就位，观感是局部更新。 */
    return ST.view.events.card(S, onEventChanged);
  }

  var saveTimer = null;
  function flushSave() {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    ST.rt.save.write(S);
  }
  function onEventChanged() {
    /* 性能：先更新 UI，存档延后合并写（生涯后期存档 MB 级，
     * 同步写+fsync 是点击迟滞主因）；进月/切后台时 flush。 */
    if (!saveTimer) {
      saveTimer = setTimeout(flushSave, 400);
      if (!onEventChanged._hooked) {
        onEventChanged._hooked = true;
        document.addEventListener('visibilitychange', function () {
          if (document.hidden) flushSave();
        });
        window.addEventListener('pagehide', flushSave);
      }
    }
    /* 用户 2026-11-10：办完一件事不整屏重绘（render 会 clear(root) 重建三栏，
     * 观感就是「选完刷新了一下」）。改成只把受影响的块原地换内容：
     * 事件区、档案（多一条履历）、自身状态、考核、底部按钮。
     * 只有「结束本月」加载新事件时才整屏重绘。 */
    if (!patchAfterEvent()) render({ animate: false });
  }

  /* 原地块重建：保留 .blk 外壳（位置/动画/页签归属不变），只换内部节点。 */
  function rebuildBlock(blkKey, builder) {
    if (!root) return false;
    var el = root.querySelector('.blk[data-blk="' + blkKey + '"]');
    if (!el) return false;
    var fresh;
    try { fresh = builder(); } catch (e) { return false; }
    if (!fresh) return false;
    el.className = fresh.className + ' blk';
    el.innerHTML = '';
    while (fresh.firstChild) el.appendChild(fresh.firstChild);
    return true;
  }

  function patchAfterEvent() {
    if (!root) return false;
    /* 事件区：六张卡原地重排（办完的卡已不再沉底，位置稳定） */
    var okEvents = rebuildBlock('events', eventCard);
    if (!okEvents) return false;
    rebuildBlock('hero', hero);
    rebuildBlock('promo', promoBar);
    rebuildBlock('archive', archiveCard);   /* 履历多一条 */
    rebuildBlock('status', statusCard);     /* 健康/僚属/人脉/口碑 变了 */
    rebuildBlock('perf', perfCard);         /* 绩效可能加档 */
    rebuildBlock('local', localDeptCard);   /* 项目阶段与地方指标即时同步 */
    rebuildBlock('assets', assetCard);      /* 涉腐所得等资产变化即时同步 */
    rebuildBlock('family', familyCard);
    /* 底部操作条与悬浮主钮：待办数、文案都在变，原地更新（不再拆建） */
    ensureBodyParts();
    updateWorkspace();
    return true;
  }

  function settlementLines(settle) {
    var lines = [];
    if (!settle) return lines;
    var by = settle.achievementByAccount || {};
    lines.push('政绩分账：条线 ' + (by.line || 0) + ' · 班子 ' + (by.leadership || 0) +
      ' · 其他 ' + (by.other || 0) + '（合计 ' + settle.achievementTotal + '）');
    if (settle.perfHistory && settle.perfHistory.length)
      lines.push('历年绩效：' + settle.perfHistory.join(' · '));
    (settle.projects || []).slice(0, 8).forEach(function (pr) {
      lines.push('项目交接：' + pr.name + ' · ' + projectStatusText(pr) +
        ' · 责任份额 ' + Math.round((pr.responsibility || 0) * 100) +
        '% · 已结算政绩 ' + pr.achievementCredited +
        (pr.handover ? ' · ' + pr.handover : ''));
    });
    return lines;
  }
  function endingCard() {
    if (S.over && ST.rt.engine.finalizeOver) ST.rt.engine.finalizeOver(S);
    var e = S.over && S.over.ending;
    var card = h('div', 'card ending');
    card.appendChild(h('div', 'tier', e ? e.name : '本局结束'));
    card.appendChild(h('div', 'phrase', (e && e.phrase) || '到点下车。'));
    var years = S.over && S.over.years != null ? S.over.years
      : Math.round(((S.stats && S.stats.months) || 0) / 12 * 10) / 10;
    var fullTitle = (S.over && S.over.fullTitle) ||
      ((ST.svc.postpath && ST.svc.postpath.fullTitle) ? ST.svc.postpath.fullTitle(S) : '');
    var lines = [
      '终局职务：' + (fullTitle || playerRankName()) + '（' + playerRankName() + '）',
      '入职 ' + (cal() ? cal().baseOf(S) : 2026) + ' 年 · 在职 ' + years + ' 年 · ' + S.age + ' 岁',
      '政绩累计：' + (Math.round(ST.model.polTotal(S) * 10) / 10),
      '五本账：' + LEDGER_DEFS.map(function (d) {
        var v = ledgerVal(d[0]);
        return d[1] + ' ' + (v == null ? '—' : Math.round(v));
      }).join(' · ') + ' · 健康 ' + Math.round(S.attrs.health)
    ].concat(settlementLines(S.over && S.over.settlement));
    /* 履历：任职段逐条（档案同源） */
    archiveEntries().filter(function (x) { return x.kind === '任职'; }).slice(-10)
      .forEach(function (x) {
        lines.push('履历：' + ymText(x) + ' ' + x.title);
      });
    (S.punish || []).forEach(function (x) {
      lines.push('处分：' + ymText(x) + ' ' + (x.name || x.key) + (x.note ? ' · ' + x.note : ''));
    });
    lines.forEach(function (txt) { card.appendChild(h('div', 'muted', txt)); });
    if (S.over.judgment) {
      var j = S.over.judgment;
      card.appendChild(h('div', 'phrase', '双开并移送司法 · 有期徒刑 ' + j.months + ' 个月'));
      card.appendChild(h('div', 'muted', '涉案 ' + (j.amount / 10000).toFixed(2) +
        ' 万元 · 基准刑期 ' + j.baseMonths + ' 个月' +
        (j.confession ? ' · 如实交代从宽' : '') +
        (j.fullRestitution ? ' · 主动足额退赃从宽' : '')));
    }
    if (ST.svc.punish) {
      var recN = ST.svc.punish.records(S).length;
      var revN = (S.reviewLog || []).length;
      if (recN + revN) {
        var recBtn = mkBtn('ghost');
        recBtn.textContent = '处分与审查记录（' + recN + '/' + revN + '）';
        recBtn.style.marginTop = 'var(--st-sp-12)';
        recBtn.addEventListener('click', function () { openPunishRecords(S); });
        card.appendChild(recBtn);
      }
    }
    var again = mkBtn('primary');
    again.textContent = '重新开局';
    again.style.marginTop = 'var(--st-sp-16)';
    again.addEventListener('click', function () { doReset(); });
    card.appendChild(again);
    return card;
  }

  /* 主席任满 60 月：任期结算卡 + 连任确认（确认后下一任期再满 60 月才再出现） */
  function chairTermCard() {
    var due = ST.rt.engine.chairTermDue && ST.rt.engine.chairTermDue(S);
    if (!due) return null;
    var card = h('div', 'card ending');
    card.appendChild(h('div', 'tier', '任期结算 · 第' + due.termNo + '任期届满'));
    card.appendChild(h('div', 'phrase',
      '主席任职已满 ' + due.servedMonths + ' 个月。以下为本任期结算，确认后连任进入下一任期。'));
    settlementLines(due.settlement).forEach(function (txt) {
      card.appendChild(h('div', 'muted', txt));
    });
    var ok = mkBtn('primary', '确认连任');
    ok.style.marginTop = 'var(--st-sp-12)';
    ok.addEventListener('click', function () {
      ST.rt.engine.ackChairTerm(S);
      ST.rt.save.write(S);
      pushLog('任期结算已确认，连任进入下一任期。');
      render();
    });
    card.appendChild(ok);
    return card;
  }

  /* 完整日志弹窗（原主屏底部日志区已移除，详见 2026-11-13 用户要求；
   * 仅保留弹窗入口，从设置菜单「完整日志」打开）：按 8 条一页切成 .st-pane，一屏一段。 */
  function openLogFull() {
    var src = logAll.length ? logAll : toast.slice();
    if (!src.length) src = ['（暂无日志）'];
    var size = 8, chunks = [];
    for (var i = 0; i < src.length; i += size) chunks.push(src.slice(i, i + size));
    var panes = chunks.map(function (part, k) {
      return {
        key: 'p' + k, label: (k + 1) + ' / ' + chunks.length,
        build: function (pane) {
          var wrap = h('div', 'log');
          part.forEach(function (t) {
            var row = h('div', 'row');
            row.appendChild(h('span', 'dot', '·'));
            row.appendChild(h('span', null, t));
            wrap.appendChild(row);
          });
          pane.appendChild(wrap);
        }
      };
    });
    return sheet('完整日志', { level: 'L3', panes: panes, foot: '按页翻看，每页一小段，不做一长段滚动。' });
  }

  /* Shared primary action: current blocking task, routine work, then month end. */
  function nextButton() {
    var left = ST.view.events ? ST.view.events.slotsLeft(S) : 0;
    var reqN = ST.view.events && ST.view.events.requiredLeft ? ST.view.events.requiredLeft(S) : 0;
    var incident = V.events && V.events.incidentPending && V.events.incidentPending(S);
    /* 还有待办时不是「结束本月」：用 M3 次级强调的 tonal 按钮，「结束本月」才用实心。 */
    var waiting = !S.over && (left > 0 || reqN > 0);
    var next = mkBtn(waiting ? 'tonal' : 'primary');
    next.setAttribute('data-focus-key', 'primary-action');
    next.textContent = S.over ? '本局已结束'
      : S.pendingOffer ? '选择岗位'
      : S.pendingReview ? '处理组织审查'
      : incident ? '处置突发事件'
      : reqN > 0 ? '查看必办事项 · ' + reqN + ' 件'
      : left > 0 ? '查看待办 · 还需 ' + left + ' 件'
      : '结束本月，进入下月';
    if (S.over) next.disabled = true;
    /* M3 扩展 FAB 规格：主操作带前置图标（slot="icon"）；容器高度在 CSS 里给 56dp */
    var ic = h('md-icon');
    ic.slot = 'icon';
    ic.innerHTML = ico('arrow_forward');
    next.appendChild(ic);
    next.addEventListener('click', step);
    return next;
  }

  /* 记录弹窗：处分（含已解除，5.3 recordPermanent）+ 历次审查（含态度与结论）。
   * 档案跟着局走：局终（endingCard）仍可查，开新局后随档案清空。 */
  function openPunishRecords(s2) {
    var list = h('div', 'ev-detail-body');
    var recs = ST.svc.punish.records(s2);
    var revs = s2.reviewLog || [];
    if (!recs.length && !revs.length) {
      list.appendChild(h('div', 'muted', '暂无处分与审查记录。干干净净，不代表没人看着。'));
    }
    if (recs.length) {
      list.appendChild(h('div', 'st-more', '—— 处分记录（终身留存）——'));
      recs.forEach(function (p) {
        var one = h('div', 'payrow');
        one.appendChild(h('span', 'tag' + (p.released ? '' : ' key'), p.name));
        one.appendChild(h('span', null, ymText(p) + ' · ' +
          (p.released ? ('已解除（' + calYear(p.releasedY || p.endY || p.y) + ' 年）') : '处分期内') +
          (p.note ? ' · ' + p.note : '')));
        list.appendChild(one);
      });
    }
    if (revs.length) {
      var dv = h('div', 'ev-detail-div');
      list.appendChild(dv);
      list.appendChild(h('div', 'st-more', '—— 审查记录 ——'));
      revs.forEach(function (r) {
        var one = h('div', 'payrow');
        one.appendChild(h('span', 'tag', r.outcome === 'none' ? '无事' : r.name));
        one.appendChild(h('span', null, ymText(r) + ' · ' +
          (r.kind === 'implicate' ? '被人牵连' : r.kind === 'routine' ? '例行核查' : '线索核查') +
          ' · 态度：' + (r.attName || '') +
          (r.note ? ' · ' + r.note : r.outcome === 'none' ? ' · 无处分' : '')));
        list.appendChild(one);
      });
    }
    sheet('处分与审查记录', {
      level: 'L3',
      panes: [{ key: 'all', label: '记录', build: function (pane) { pane.appendChild(list); } }]
    });
  }

  /* 重开：清档 + 重新立名入职。桌面在底部条，移动端在「更多」页。 */
  function doReset() {
    confirmSheet('重开一局', '当前进度会丢失，确定重开？', function () {
    /* 用户 m10955①：原来这里传 newRun(0)，而 E.newRun 的种子逻辑是
     * `if (!seed && seed !== 0) seed = Date.now()` —— 传 0 会被当成「明确指定 0」，
     * 于是每次重开都是同一个世界、同一批事件，看起来像「点了没反应，
     * 非得刷新页面才换一局」。这里不传参，让它按时间取种子。 */
    ST.rt.save.clear();
    S = ST.rt.engine.newRun();
    ST.rt.save.write(S);
    toast = [];
    logAll = [];
    famNotice = '';
    /* 浮层（入职通知/择岗/面板）都要摘掉，否则重开后还压在旧内容上 */
    var masks = document.querySelectorAll('.cfg-panel');
    for (var i = 0; i < masks.length; i++) {
      if (masks[i].parentNode) masks[i].parentNode.removeChild(masks[i]);
    }
    refreshModalState();   /* 浮层已清空，解除 inert / 恢复底弦，再重开新局 */
    window.scrollTo(0, 0);
    setTab('home');
    /* 重开新局：部件缓存里的日期/状态/按钮文案都指向旧局，先摘掉重建
     * （ensureBodyParts 检测到缓存为空会重新创建）。 */
    cachedActions = cachedTabbar = cachedFab = cachedTopbar = null;
    render();
    /* 重开=重新立名、重新入职，不刷新页面也要走完整流程 */
    openStart(function () {
      if (S.entry && !S.entry.accepted && !S.over) openEntry();
    });
    });
  }

  function actions() {
    var bar = h('div', 'actions');
    var inner = h('div', 'actions-inner');
    /* Date and progress, one primary action, and a save shortcut. */
    function barBtn(label, fn) {
      var b = mkBtn('ghost', label);
      b.addEventListener('click', fn);
      return b;
    }
    var L = h('div', 'act-side act-l');
    L.appendChild(h('b', 'action-date', ymText(S.date)));
    var left = V.events ? V.events.slotsLeft(S) : 0;
    L.appendChild(h('span', 'action-status', S.over ? '本局已结束' : left > 0 ? '本月事务还需办理 ' + left + ' 件' : '本月日常事务已办满'));
    var C = h('div', 'act-c');
    C.appendChild(nextButton());
    var R = h('div', 'act-side act-r');
    R.appendChild(barBtn('存档', openSave));
    inner.appendChild(L);
    inner.appendChild(C);
    inner.appendChild(R);
    bar.appendChild(inner);
    return bar;
  }

  /* ---- body 级部件缓存（触控流畅度，2026-12-15）----
   * render() 原来每次把 actions/tabBar/floatMain/topBar 拆掉重建：四个部件里
   * 十几个 md- 官方组件（lit 元素，含 shadow DOM 与 ripple 控制器）全部重新
   * 升级、重新布局，页签切换和进月都卡在这一下。改为「首次创建、之后原地
   * 更新」：部件 DOM 不动，只同步文本 / disabled / active 态。
   * 契约保持：类名不变（refreshModalState 按 .actions/.tabbar/.fab-main/
   * .app-topbar 查询）、nextButton 的 data-focus-key 不变、S.over 时 disabled。 */
  var cachedActions = null, cachedTabbar = null, cachedFab = null, cachedTopbar = null;

  /* 形态变了（tonal↔primary，每月至多一次）才重建：官方组件的实心/次级配色
   * 长在标签名上，类名切不动视觉；平时仍走原地更新，不付重建成本。 */
  function rebuildNextButton(oldBtn, kind, txt) {
    var next = mkBtn(kind);
    next.setAttribute('data-focus-key', 'primary-action');
    next.textContent = txt; /* 先文案后图标：textContent 会清子节点 */
    var ic = h('md-icon');
    ic.slot = 'icon';
    ic.innerHTML = ico('arrow_forward');
    next.appendChild(ic);
    next.addEventListener('click', step);
    oldBtn.parentNode.replaceChild(next, oldBtn);
    return next;
  }

  /* 主操作钮的文案与形态只由这几个状态决定，逐项同步、不变就不写。 */
  function syncNextButton(btn) {
    if (!btn) return;
    var left = ST.view.events ? ST.view.events.slotsLeft(S) : 0;
    var reqN = ST.view.events && ST.view.events.requiredLeft ? ST.view.events.requiredLeft(S) : 0;
    var incident = V.events && V.events.incidentPending && V.events.incidentPending(S);
    var waiting = !S.over && (left > 0 || reqN > 0);
    var kind = waiting ? 'tonal' : 'primary';
    var txt = S.over ? '本局已结束'
      : S.pendingOffer ? '选择岗位'
      : S.pendingReview ? '处理组织审查'
      : incident ? '处置突发事件'
      : reqN > 0 ? '查看必办事项 · ' + reqN + ' 件'
      : left > 0 ? '查看待办 · 还需 ' + left + ' 件'
      : '结束本月，进入下月';
    if (btn.getAttribute('data-kind') !== kind) {
      btn.setAttribute('data-kind', kind);
      /* 标签名决定形态视觉：tonal=filled-tonal / primary=filled，不符就换件。 */
      if ((kind === 'tonal') !== (btn.tagName === 'MD-FILLED-TONAL-BUTTON')) {
        btn = rebuildNextButton(btn, kind, txt);
      } else {
        btn.classList.toggle('tonal', kind === 'tonal');
        btn.classList.toggle('primary', kind === 'primary');
      }
    }
    if (btn.textContent !== txt) btn.textContent = txt;
    btn.disabled = !!S.over;
  }

  function updateActions() {
    if (!cachedActions) return;
    var d = cachedActions.querySelector('.action-date');
    if (d) d.textContent = ymText(S.date);
    var st = cachedActions.querySelector('.action-status');
    var left = V.events ? V.events.slotsLeft(S) : 0;
    var stTxt = S.over ? '本局已结束' : left > 0 ? '本月事务还需办理 ' + left + ' 件' : '本月日常事务已办满';
    if (st && st.textContent !== stTxt) st.textContent = stTxt;
    syncNextButton(cachedActions.querySelector('[data-focus-key="primary-action"]'));
  }

  function updateTabbar() {
    if (!cachedTabbar) return;
    var t = curTab();
    var idx = 0;
    Array.prototype.forEach.call(cachedTabbar.children, function (tab, i) {
      var on = tab.getAttribute('data-tab') === t;
      if (on) idx = i;
      tab.classList.toggle('on', on);
      if (tab.tagName === 'MD-NAVIGATION-TAB') tab.active = on;
    });
    if (cachedTabbar.activeIndex !== idx) cachedTabbar.activeIndex = idx;
  }

  function updateFab() {
    if (!cachedFab) return;
    syncNextButton(cachedFab.querySelector('[data-focus-key="primary-action"]'));
  }

  function updateTopbar() {
    if (!cachedTopbar) return;
    var d = cachedTopbar.querySelector('.app-date');
    if (d) d.textContent = ymText(S.date);
  }

  /* render() 与 patchAfterEvent() 统一走这里：部件已存在就原地更新，否则创建。 */
  function ensureBodyParts() {
    var old;
    if (!cachedActions) {
      old = $('.actions'); if (old) old.parentNode.removeChild(old);
      cachedActions = actions();
      document.body.appendChild(cachedActions);
    } else updateActions();
    if (!cachedTabbar) {
      old = $('.tabbar'); if (old) old.parentNode.removeChild(old);
      cachedTabbar = tabBar();
      document.body.appendChild(cachedTabbar);
    } else updateTabbar();
    if (!cachedFab) {
      old = $('.fab-main'); if (old) old.parentNode.removeChild(old);
      cachedFab = floatMain();
      document.body.appendChild(cachedFab);
    } else updateFab();
    if (!cachedTopbar) {
      old = $('.app-topbar'); if (old) old.parentNode.removeChild(old);
      cachedTopbar = topBar();
      document.body.insertBefore(cachedTopbar, document.body.firstChild);
    } else updateTopbar();
  }

  /* ---------------- 交互 ---------------- */
  function step() {
    if (!S || S.over) return;
    flushSave();
    /* 上级决定的调动/晋升优先级最高（用户 m02947）：待择岗未定就不放行下个月，
     * 直接把择岗浮层弹出来——否则玩家可以一直点下月，任命永远不落地。 */
    if (S.pendingOffer && ST.svc.offers) { openOffer(); return; }
    /* 组织审查未处置（用户 2026-11-11）：优先级**高于突发事件**——
     * 审查不处置不放行下月；处置时当月未出的突发自动顺延下月。 */
    if (S.pendingReview && ST.view.events && ST.view.events.openReview) {
      ST.view.events.openReview(S, onEventChanged);
      return;
    }
    /* 突发事件未处置：与必办同理，先处置才能继续（用户裁定 2026-11-09：突发须强制，
     * 不可跳过）。关掉弹窗不解除阻断，故进月前再拦一次并重拉本窗。 */
    if (ST.view.events && ST.view.events.incidentPending && ST.view.events.incidentPending(S)) {
      ST.view.events.openIncident(S, null, onEventChanged);
      return;
    }
    /* 2.3 + 3.5.1：当月名额（现为 4 件，EV.SLOTS）既是上限也是下限，没办满不能进下个月 */
    var left = ST.view.events ? ST.view.events.slotsLeft(S) : 0;
    var req = ST.view.events && ST.view.events.requiredLeft ? ST.view.events.requiredLeft(S) : 0;
    if (left > 0 || req > 0) {
      pushLog(left > 0 ? ('还有 ' + left + ' 件事没办，办满 ' + (S.monthEvents && S.monthEvents.slotN || left) + ' 件才能进入下个月。')
                       : ('还有 ' + req + ' 件已恶化的事务必须处理。'));
      setTab('events');
      if (V.events.focusPending) V.events.focusPending();
      return;
    }
    var r = ST.rt.engine.nextMonth(S);
    if (r.log && r.log.length) r.log.forEach(pushLog);
    else if (S.date.m === 1) pushLog(nowLabel() + '开始了。');
    if (S.over) pushLog('本局结束：' + (S.over.ending ? S.over.ending.name : ''));
    /* 突发事件弹窗（3.5.1 第 2 类）：每月最多弹一次；关掉弹窗不阻塞进入下月（规则层未对突发做进月拦截） */
    /* 弹窗优先级（用户 2026-11-11）：审查 > 突发事件 > 待择岗。
     * 审查处置时当月未出的突发已顺延下月，不会出现「审查完了又弹本月突发」。 */
    var revNow = !!(S.pendingReview && !S.over && ST.view.events.openReview);
    var incShown = !revNow && maybePopIncident();
    /* 晋升/重用产生的待择岗必须当场弹窗（用户 m02917：只进日志不弹，玩家永远
     * 不知道要择岗，人事窗口从此卡死）。之前 openOffer 只在 mount 时弹一次。 */
    var pendNow = S.pendingOffer && !S.over;
    ST.rt.save.write(S);
    render();
    if (revNow) {
      setTimeout(function () {
        ST.view.events.openReview(S, onEventChanged);
      }, 400);
    } else if (incShown) {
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

  /* ---------------- 通用浮层（统一工厂） ----------------
   * 收口此前散落的多套浮层。所有弹层统一输出契约结构：
   *   .cfg-panel[data-level][role=dialog][aria-modal]
   *     .cfg-sheet[data-level]
   *       .st-head > .st-title + .st-x
   *       .st-tabs > button.st-tab[data-pane][.on]       （多段弹窗才有）
   *       .st-panes > section.st-pane[data-pane][.on]
   *       .st-foot                                       （可选固定底行）
   * sheet(title)        兼容旧调用：单段，body 指向那一段 .st-pane。
   * sheet(title, opts)  opts = {level, panes, active, foot, onPane, onClose}
   *   level   'L2' | 'L3' | 'L4'（默认 L4）；.cfg-panel 与 .cfg-sheet 都带 data-level
   *   panes   [{key, label, build(paneEl)}]，长度 > 1 才出 .st-tabs
   *   active  默认激活的页签 key（默认第一个）
   *   foot    固定底行：字符串或 DOM
   *   onPane(key)   页签切换 / 初始激活时回调
   *   onClose()     关闭回调
   * 关闭：✕ / 点遮罩 / Escape。Escape 由本工厂注册全局唯一 keydown：
   *   用 document.querySelectorAll('.cfg-panel') 取最后一个（最顶层），
   *   不依赖 data-level 的挂载位置，才能覆盖不进本工厂的事件层浮层；
   *   优先触发它的 .st-x.click()（让该浮层自身的关闭流程完整跑完），
   *   无 .st-x 才兜底 remove（带 parentNode 守卫）；一次 Esc 只关一层。
   * 层级：合计最多 2 层；开新层前若已有 2 层，替换当前最顶层。
   * 无障碍：role=dialog + aria-modal、打开 focus 首元素、关闭还原触发元素、
   *   背景主屏与下层弹窗 inert；有弹窗时禁用 .actions / .tabbar / .fab-main。
   */
  var sheetStack = [];        /* app.js 自己的浮层栈 */
  var escBound = false;

  /* 全局弹窗态同步：以 DOM 中的 .cfg-panel 为准（含事件层浮层）。
   * 根节点 .cfg-panel 仍带 data-level 供视觉层 [data-level] 样式使用，但查询不依赖它。 */
  function refreshModalState() {
    var panels = document.querySelectorAll('.cfg-panel');
    var n = panels.length;
    /* notice 不再随弹窗隐藏：弹窗内点击不可用选项的提示必须看得见
     * （z-index 本就在弹窗之上）。 */
    /* 底弦主操作：.actions/.tabbar/.fab-main/.app-topbar 挂在 body 下，不在 #app 内，
     * 只靠 #app inert 和容器上的 disabled（对 div 无效）挡不住键盘 Tab。
     * 因此容器加 inert + aria-hidden + pointer-events，并把内部 button 真正 disabled；
     * 按钮原 disabled 值记在 data-modal-prev-dis，关闭时精确还原，不覆盖 S.over 等自身状态。 */
    var bars = document.querySelectorAll('.actions, .tabbar, .fab-main, .app-topbar');
    Array.prototype.forEach.call(bars, function (el) {
      var btns = el.querySelectorAll('button');
      if (n > 0) {
        el.setAttribute('data-modal-block', '1');
        el.setAttribute('inert', '');
        el.setAttribute('aria-hidden', 'true');
        el.style.pointerEvents = 'none';
        el.style.opacity = '.55';
        Array.prototype.forEach.call(btns, function (b) {
          if (!b.hasAttribute('data-modal-prev-dis')) {
            b.setAttribute('data-modal-prev-dis', b.disabled ? '1' : '0');
          }
          b.disabled = true;
        });
        if (el.tagName === 'BUTTON') {
          if (!el.hasAttribute('data-modal-prev-dis')) {
            el.setAttribute('data-modal-prev-dis', el.disabled ? '1' : '0');
          }
          el.disabled = true;
        }
      } else if (el.hasAttribute('data-modal-block')) {
        el.removeAttribute('data-modal-block');
        el.removeAttribute('inert');
        el.removeAttribute('aria-hidden');
        el.style.pointerEvents = '';
        el.style.opacity = '';
        Array.prototype.forEach.call(btns, function (b) {
          if (b.hasAttribute('data-modal-prev-dis')) {
            b.disabled = b.getAttribute('data-modal-prev-dis') === '1';
            b.removeAttribute('data-modal-prev-dis');
          }
        });
        if (el.tagName === 'BUTTON' && el.hasAttribute('data-modal-prev-dis')) {
          el.disabled = el.getAttribute('data-modal-prev-dis') === '1';
          el.removeAttribute('data-modal-prev-dis');
        }
      }
    });
    /* 主屏 inert：有弹窗就锁背景 */
    var appEl = document.getElementById('app');
    if (appEl) { if (n > 0) appEl.setAttribute('inert', ''); else appEl.removeAttribute('inert'); }
    /* 非最顶层弹窗 inert：只有最上一层可交互 */
    Array.prototype.forEach.call(panels, function (p, i) {
      if (i === n - 1) p.removeAttribute('inert');
      else p.setAttribute('inert', '');
    });
  }

  function sheetEscHandler(ev) {
    if (ev.key !== 'Escape' && ev.key !== 'Esc' && ev.keyCode !== 27) return;
    /* 焦点在输入控件时不抢 Esc（表单里的 Esc 留给控件自己） */
    var t = ev.target;
    if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;
    /* 按 DOM 契约取最顶层：只看 .cfg-panel、不带属性选择器，覆盖两类浮层 */
    var panels = document.querySelectorAll('.cfg-panel');
    if (!panels.length) return;
    var top = panels[panels.length - 1];
    if (ev.preventDefault) ev.preventDefault();
    var x = top.querySelector('.st-x');
    if (x) x.click();                                          /* 让该浮层自身关闭流程完整跑完 */
    else if (top.parentNode) top.parentNode.removeChild(top);  /* 兜底：带 parentNode 守卫 */
    refreshModalState();
    /* 事件层浮层有 250ms 淡出，动画结束再同步一次（300ms 留余量） */
    setTimeout(refreshModalState, 300);
  }

  function ensureEsc() {
    if (escBound) return;
    escBound = true;
    document.addEventListener('keydown', sheetEscHandler);
    /* body 子节点增删（浮层打开/关闭，含事件层）时自动同步弹窗态 */
    if (typeof MutationObserver === 'function') {
      try {
        var mo = new MutationObserver(function () { refreshModalState(); });
        mo.observe(document.body, { childList: true, subtree: false });
      } catch (e) { /* 老 WebView 不支持则跳过，关键节点仍有显式刷新 */ }
    }
  }

  /* 择岗浮层关闭后若仍 pendingOffer（且无弹窗打开），主屏任意位置点击重拉择岗
   * （用户 2026-11-09：没有入口，点击任一位置即可重新拉起）。导航/底弦/浮层自身不抢。 */
  var offerClickBound = false;
  function ensureOfferClick() {
    if (offerClickBound) return;
    offerClickBound = true;
    document.addEventListener('click', function (e) {
      if (!S || S.over || !S.pendingOffer) return;
      if (document.querySelector('.cfg-panel')) return;     /* 已有弹窗不抢 */
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest('.cfg-panel, .nav-list, .nav-cell, .workspace-nav, .tabbar, .fab-main, .actions, .inc-bar')) return;
      if (!t.closest('#app')) return;                        /* 仅主屏区域 */
      ST.view.openOffer();
    });
  }

  function sheet(title, opts) {
    opts = opts || {};
    var level = opts.level || 'L4';
    var defs = (opts.panes && opts.panes.length) ? opts.panes : null;
    var trigger = opts.trigger || document.activeElement;      /* 打开前的焦点，关闭时还原 */

    /* md-dialog 换装（用户 2026-12-15 授权）：宿主带 .cfg-panel 类名维持查询契约
     * （refreshModalState / sheetEscHandler / ensureOfferClick / ui.js 都按它找），
     * 遮罩、焦点陷阱与 Esc 由官方组件自带；.cfg-sheet 仍作内容壳，样式契约不变。 */
    var mask = h('md-dialog', 'cfg-panel');
    mask.setAttribute('data-level', level);
    mask.setAttribute('type', 'modal');
    var sheetEl = h('div', 'cfg-sheet');
    sheetEl.setAttribute('data-level', level);
    sheetEl.setAttribute('slot', 'content');

    /* 标题行 */
    var head = h('div', 'st-head');
    head.appendChild(h('h3', 'st-title', title));
    /* 关闭：官方 md-icon-button（自带 40px 容器与焦点环）。保留 .st-x 类名 ——
     * Escape 单点处理、UI.dialog 的初始焦点、openCfg 的移除都按它找。 */
    var x = h('md-icon-button', 'st-x');
    x.setAttribute('aria-label', '关闭');
    var xic = h('md-icon');
    xic.innerHTML = ico('close');
    x.appendChild(xic);
    head.appendChild(x);
    sheetEl.appendChild(head);

    var tabsEl = null, panesWrap = h('div', 'st-panes'), paneMap = {}, firstPane = null;
    if (defs && defs.length > 1) {
      tabsEl = h('div', 'st-tabs');
      defs.forEach(function (p, i) {
        /* 弹窗页签：官方 md-primary-tab（指示条、选中态、Enter/Space 激活、role=tab 都自带）。 */
        var btn = h('md-primary-tab', 'st-tab' + (i === 0 ? ' on' : ''), p.label);
        btn.setAttribute('data-pane', p.key);
        btn.active = (i === 0);
        btn.addEventListener('click', function () { activate(p.key); });
        tabsEl.appendChild(btn);
      });
      sheetEl.appendChild(tabsEl);
    }
    if (defs) {
      defs.forEach(function (p, i) {
        var pane = h('section', 'st-pane' + (i === 0 ? ' on' : ''));
        pane.setAttribute('data-pane', p.key);
        panesWrap.appendChild(pane);
        paneMap[p.key] = pane;
        if (i === 0) firstPane = pane;
        if (typeof p.build === 'function') p.build(pane);
      });
    } else {
      var only = h('section', 'st-pane on');
      only.setAttribute('data-pane', 'main');
      panesWrap.appendChild(only);
      paneMap.main = only;
      firstPane = only;
    }
    sheetEl.appendChild(panesWrap);

    function activate(key) {
      if (tabsEl) {
        Array.prototype.forEach.call(tabsEl.children, function (b) {
          var on = b.getAttribute('data-pane') === key;
          b.classList.toggle('on', on);
          b.active = on;
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
      }
      Array.prototype.forEach.call(panesWrap.children, function (s) {
        s.classList.toggle('on', s.getAttribute('data-pane') === key);
      });
      if (typeof opts.onPane === 'function') opts.onPane(key);
    }

    var footEl = null;
    if (opts.foot) {
      footEl = h('div', 'st-foot');
      if (typeof opts.foot === 'string') footEl.textContent = opts.foot;
      else if (opts.foot.nodeType) footEl.appendChild(opts.foot);
      sheetEl.appendChild(footEl);
    }

    mask.appendChild(sheetEl);

    var inst = {
      mask: mask, sheet: sheetEl, head: head, body: firstPane, foot: footEl,
      panes: paneMap, closed: false, trigger: trigger,
      setPane: function (key) { if (paneMap[key]) activate(key); },
      close: function () {
        if (inst.closed) return;
        inst.closed = true;
        var i = sheetStack.indexOf(inst);
        if (i >= 0) sheetStack.splice(i, 1);
        /* md-dialog：先走官方关闭（退出 top layer、还焦点），再移除宿主；重复关闭有守卫 */
        try { if (mask.open) mask.close(); } catch (e) {}
        if (mask.parentNode) mask.parentNode.removeChild(mask);
        refreshModalState();
        if (V.ui) V.ui.restoreFocus(inst.trigger);
        if (typeof opts.onClose === 'function') opts.onClose();
      }
    };

    x.addEventListener('click', inst.close);
    /* 点遮罩：官方派发宿主 cancel（可取消）；Esc 走内部 dialog 的 cancel 由组件自关，
     * 完成后派发宿主 closed——两条路都汇到 inst.close（closed 幂等）。 */
    mask.addEventListener('cancel', function (ev) { ev.preventDefault(); inst.close(); });
    mask.addEventListener('closed', function () { inst.close(); });

    /* 层级：合计最多 2 层；开新层前若已有 2 层，替换当前最顶层（触发它自己的关闭流程）。
     * 同样只按 .cfg-panel 取，不带属性选择器。 */
    var existing = document.querySelectorAll('.cfg-panel');
    if (existing.length >= 2) {
      var last = existing[existing.length - 1];
      var lx = last.querySelector('.st-x');
      if (lx) lx.click();
      else if (last.parentNode) last.parentNode.removeChild(last);
    }
    sheetStack.push(inst);

    ensureEsc();
    document.body.appendChild(mask);          /* 统一 append 到 body，DOM 顺序 = 层叠顺序 */
    /* md-dialog 打开：type=modal → showModal，自带遮罩/焦点陷阱/Esc。 */
    try { mask.show(); } catch (e) {}

    /* 打开：focus 首元素。官方组件的 focus() 要等 shadow DOM 渲染完才有效，
     * 所以走 UI.focusWhenReady（立即试一次 + 下一拍重试）。 */
    var first = sheetEl.querySelector(FOCUS_SEL);
    if (first && V.ui && V.ui.focusWhenReady) V.ui.focusWhenReady(first);
    else if (first && first.focus) { try { first.focus(); } catch (e) {} }
    refreshModalState();

    if (defs && defs.length > 1 && opts.active && paneMap[opts.active]) activate(opts.active);
    if (V.ui) V.ui.dialog(mask);
    return inst;
  }

  /* ---------------- 原生 confirm/alert/prompt 替代（统一 sheet 模态） ----------------
   * WebView（尤其 Android）可能禁用/不返回 prompt，原生 dialog 也破坏纸墨风一致性，
   * 故全部迁到应用内 sheet 模态（2026-11-09）。导入存档原依赖 prompt，现改弹窗内文本域。 */
  function confirmSheet(title, msg, onYes) {
    var sh = sheet(title);
    sh.body.appendChild(h('div', 'sheet-msg', msg));
    var row = h('div', 'sheet-btns');
    var no = mkBtn('ghost', '取消');
    var yes = mkBtn('primary', '确定');
    no.addEventListener('click', function () { sh.close(); });
    yes.addEventListener('click', function () { sh.close(); if (onYes) onYes(); });
    row.appendChild(no); row.appendChild(yes);
    sh.body.appendChild(row);
    return sh;
  }
  function alertSheet(title, msg) {
    var sh = sheet(title);
    sh.body.appendChild(h('div', 'sheet-msg', msg));
    var row = h('div', 'sheet-btns');
    var ok = mkBtn('primary', '知道了');
    ok.addEventListener('click', function () { sh.close(); });
    row.appendChild(ok);
    sh.body.appendChild(row);
    return sh;
  }
  function promptSheet(title, msg, onOk) {
    var sh = sheet(title);
    sh.body.appendChild(h('div', 'sheet-msg', msg));
    var ta = h('textarea', 'sheet-input');
    ta.setAttribute('aria-label', msg);
    sh.body.appendChild(ta);
    var row = h('div', 'sheet-btns');
    var cancel = mkBtn('ghost', '取消');
    var ok = mkBtn('primary', '确定');
    cancel.addEventListener('click', function () { sh.close(); });
    ok.addEventListener('click', function () { sh.close(); if (onOk) onOk(ta.value); });
    row.appendChild(cancel); row.appendChild(ok);
    sh.body.appendChild(row);
    setTimeout(function () { if (ta.focus) try { ta.focus(); } catch (e) {} }, 80);
    return sh;
  }

  function kv(k, v) {
    var row = h('div', 'kv-row');
    row.appendChild(h('span', 'k', k));
    row.appendChild(h('span', 'v', String(v)));
    row.style.cssText = 'display:flex;justify-content:space-between;gap: var(--st-sp-12);padding: var(--st-sp-4) 0;' +
      'border-bottom:1px dashed var(--line);font-size: var(--md-sys-typescale-body-small-size);';
    return row;
  }
  /* 可点的明细行：点击弹出一句说明（用户 2026-11-10：弹窗里点了要有反应） */
  function kvTap(k, v, tip) {
    var row = kv(k, v);
    row.style.cursor = 'pointer';
    row.setAttribute('title', tip);
    row.addEventListener('click', function () {
      if (ST.view.toast) ST.view.toast(tip);
    });
    return row;
  }

  /* ---------------- 3.1 家庭关系（相亲 / 婚后） ---------------- */
  var famNotice = '';

  /* 好感条 */
  function loveBar(v) {
    var wrap = h('div');
    wrap.style.cssText = 'margin: var(--st-sp-8) 0 var(--st-sp-8);';
    var bar = h('div', 'progress');
    var fill = h('i');
    fill.style.width = Math.max(0, Math.min(100, v)) + '%';
    bar.appendChild(fill);
    wrap.appendChild(bar);
    var t = h('div', 'muted');
    t.style.cssText = 'font-size: var(--md-sys-typescale-label-small-size);margin-top: var(--st-sp-4);color:var(--ink-3);';
    t.textContent = '感情 ' + v + ' / 100';
    wrap.appendChild(t);
    return wrap;
  }

  /* 处对象 / 过日子：维护一个月只能挑一件（2026-11-16），做过本月就灰 */
  function actButtons(sh, F, f, list, after) {
    list.forEach(function (def) {
      var left = F.actLeft(f, S);
      /* C 档：家属操作改用官方 md-outlined-button（mkBtn），不再自绘 .opt-btn */
      var b = mkBtn('ghost');
      b.style.cssText = 'margin-top: var(--st-sp-8);width:100%;--md-outlined-button-container-height:44px;';
      if (!left) b.disabled = true;
      var price = def.cost ? (def.cost / 10000).toFixed(2) + ' 万元' : '不花钱';
      var lo = def.love[0], hi = def.love[1];
      var rngTxt = (lo >= 0 ? '+' : '') + lo + '~' + (hi >= 0 ? '+' : '') + hi;
      b.textContent = def.name + '（' + price + '，感情 ' + rngTxt + '）' +
        (left ? '' : '　本月已做');
      b.addEventListener('click', function () {
        var r = F.act(S, def.key);
        if (!r.ok) { famNotice = r.msg; }
        else { famNotice = r.name + '：感情 ' + (r.add >= 0 ? '+' : '') + r.add + '，现在 ' + r.love + ' / 100。'; }
        ST.rt.save.write(S);
        after();
      });
      sh.body.appendChild(b);
      var d = h('div', 'muted');
      d.style.cssText = 'font-size: var(--md-sys-typescale-label-small-size);line-height:1.6;margin-top: var(--st-sp-4);color:var(--ink-3);';
      d.textContent = def.desc;
      sh.body.appendChild(d);
    });
  }

  /* 家庭内容构建。host 为空＝弹层（桌面右栏菜单进入）；host 为容器＝内联进「家业」页。
   * 两种落点共用同一份构建逻辑，操作后的收尾统一走 refresh()，免得改一处忘一处。 */
  function openFamily(host) {
    /* 防御：本函数若被直接写进 addEventListener('click', openFamily)，浏览器会把
     * MouseEvent 当第一个参数塞进 host；host 必须是带 body/close 的面板容器。
     * 否则 sh = host 拿到事件对象，紧接着 sh.body.appendChild 抛 TypeError，
     * 界面表现就是「点了没反应」（2026-11-12 家庭卡「去认识人」实际故障）。 */
    if (host && !(host.body && typeof host.close === 'function')) host = null;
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
      nt.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.7;margin: 0 0 var(--st-sp-8);color:var(--red);';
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
        ['认识', F.courtMonths(S) + ' 个月（' + ymText(f.courtSince) + '起）'],
        ['带来', '人脉 ' + (inlove.net > 0 ? '+' : '') + inlove.net + '　口碑 ' + (inlove.rep > 0 ? '+' : '') + inlove.rep +
          '　健康 ' + (inlove.health > 0 ? '+' : '') + (inlove.health || 0) + '　家人出事概率 ×' + inlove.risk]
      ];
      crows.forEach(function (r) {
        var d = h('div', 'muted');
        d.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.9;';
        d.textContent = r[0] + '　' + r[1];
        cc.appendChild(d);
      });
      cc.appendChild(loveBar(f.love));
      sh.body.appendChild(cc);

      var ctip = h('div', 'muted');
      ctip.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.8;margin: var(--st-sp-8) 0 var(--st-sp-2);';
      ctip.textContent = '接触期：一个月只能挑一件做，感情到 60 以上、并且认识满 3 个月，才能去登记。' +
        '处满 ' + F.COURT.giveUpMonths + ' 个月还没结果，这桩事就淡了。';
      sh.body.appendChild(ctip);

      actButtons(sh, F, f, F.ACTS, refresh);

      if (F.canMarry(S)) {
        var mb = mkBtn('primary');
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
        gap.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-12);color:var(--ink-3);line-height:1.7;';
        var need = [];
        if (f.love < F.COURT.marryLove) need.push('感情还差 ' + (F.COURT.marryLove - f.love) + ' 点');
        if (F.courtMonths(S) < F.COURT.minMonths) need.push('认识满 3 个月再说');
        gap.textContent = '还不能登记：' + need.join('，') + '。';
        sh.body.appendChild(gap);
      }

      var drop = h('md-text-button', 'ev-skip', '相处下来不合适，就到这里 ›');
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
      tip.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.8;margin: var(--st-sp-4) 0 var(--st-sp-8);';
      tip.textContent = f.divorced ? '目前离异。再成立家庭，感情要从头处。' : '尚未成家。成了家，人脉与口碑会有变化；家里的事也要管。';
      sh.body.appendChild(tip);
      if (F.canMeet(S)) {
        /* 入口行：官方 md-list-item type="button"（标题进 headline 槽，说明进 supporting-text 槽）。 */
        var b = h('md-list-item', 'offer-row');
        b.setAttribute('type', 'button');
        var bHd = h('b', null, '安排一次见面');
        bHd.setAttribute('slot', 'headline');
        b.appendChild(bHd);
        var d2 = h('div', 'muted');
        d2.setAttribute('slot', 'supporting-text');
        d2.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-4);';
        d2.textContent = '会给你 4 位条件不同的人。选定一位先进接触期处一处，处得好再谈婚嫁；也可以都不选（两年后再给机会）。';
        b.appendChild(d2);
        b.addEventListener('click', function () {
          openMatch(host ? refresh : null);
        });
        sh.body.appendChild(b);
      } else {
        var no = h('div', 'muted');
        no.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-8);';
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
      ['成婚', f.since ? ymText(f.since) : '—'],
      ['助力条件', '人脉 ' + (c.net > 0 ? '+' : '') + c.net + '　口碑 ' + (c.rep > 0 ? '+' : '') + c.rep +
        '　健康 ' + (c.health > 0 ? '+' : '') + (c.health || 0) + '　家人出事概率 ×' + c.risk],
      ['子女', (f.kids || 0) + ' / 3 个']
    ];
    rows.forEach(function (r) {
      var d = h('div', 'muted');
      d.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.9;';
      d.textContent = r[0] + '　' + r[1];
      card.appendChild(d);
    });
    card.appendChild(loveBar(f.love));
    sh.body.appendChild(card);

    /* 婚后日常：日子也要经营——一个月只能挑一件（2026-11-16） */
    var htip = h('div', 'muted');
    htip.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.8;margin: var(--st-sp-8) 0 var(--st-sp-2);';
    htip.textContent = '婚后感情同样会自然淡下去。下面这些一个月只能挑一件；一件都不做，感情也会慢慢变淡。';
    sh.body.appendChild(htip);
    actButtons(sh, F, f, F.HOME, refresh);

    if (F.canChild(S)) {
      var kb = mkBtn('primary');
      kb.style.cssText = 'margin-top:12px;width:100%;';
      var childPlan = F.childPreview ? F.childPreview(S) : null;
      kb.textContent = '商量要个孩子' + (childPlan ? ' · 一次性开支 ' + childPlan.cost + ' 元' : '');
      kb.addEventListener('click', function () {
        var r = F.haveChild(S);
        famNotice = r ? ('添了一个孩子，现在 ' + r.kids + ' 个，花费 ' + (r.cost / 10000).toFixed(2) + ' 万元。')
          : '眼下还不合适。';
        ST.rt.save.write(S);
        refresh();
      });
      sh.body.appendChild(kb);
    } else if ((f.kids || 0) < 3 && S.age <= 46 && f.love < (F.CHILD_LOVE || 60)) {
      var kn = h('div', 'muted');
      kn.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-8);color:var(--ink-3);';
      kn.textContent = '要孩子也要感情到位：亲密度到 ' + (F.CHILD_LOVE || 60) + ' 以上才会谈这件事（现在 ' +
        Math.round(f.love) + '，还差 ' + Math.max(0, (F.CHILD_LOVE || 60) - Math.round(f.love)) + '）。这个月多陪陪家里。';
      sh.body.appendChild(kn);
    } else if ((f.kids || 0) >= 3) {
      /* 用户 2026-11-14：孩子只能要 3 个——此前满 3 个时按钮直接消失，玩家不知道为什么 */
      var kmax = h('div', 'muted');
      kmax.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-8);color:var(--ink-3);';
      kmax.textContent = '孩子已经有 3 个了，家里就不再添了。';
      sh.body.appendChild(kmax);
    } else if ((f.kids || 0) < 3 && S.age <= 46) {
      var childTip = h('div', 'muted');
      childTip.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-8);color:var(--ink-3);';
      var gap = f.childAt ? (S.date.y - f.childAt.y) * 12 + S.date.m - f.childAt.m : 999;
      if (gap < (F.CHILD_GAP_MONTHS || 12)) {
        childTip.textContent = '上次添丁后至少间隔一年再考虑下一个孩子，还需 ' +
          ((F.CHILD_GAP_MONTHS || 12) - gap) + ' 个月。';
      } else {
        var plan = F.childPreview ? F.childPreview(S) : null;
        childTip.textContent = '先准备好添丁的一次性开支' + (plan ? '（' + plan.cost + ' 元）' : '') + '，再一起商量。';
      }
      sh.body.appendChild(childTip);
    }

    var note = h('div', 'muted');
    note.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-8);line-height:1.7;color:var(--ink-3);';
    note.textContent = '配偶条件持续参与晋升评价，登记时人脉与口碑折半入账，每项最多 5 点。' +
      '感情受日常相处、月度疏于维护和年度变化影响；低于 60 会减弱晋升评价，低于 40 影响更大，低于 20 有离婚风险。' +
      '家人收礼会留下审查线索，所得单列并可被追缴。';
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
    tip.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.8;margin: var(--st-sp-4) 0 var(--st-sp-8);';
    tip.textContent = '选定一位先进接触期，处得好再谈婚嫁；不选也可以。婚姻改变人脉与口碑，也带来家里的风险。';
    sh.body.appendChild(tip);

    cands.forEach(function (c) {
      /* 候选行：官方 md-list-item（姓名+背景进 headline 槽，描述与四维进 supporting-text 槽）。 */
      var row = h('md-list-item', 'offer-row');
      row.setAttribute('type', 'button');
      var head = h('div');
      head.setAttribute('slot', 'headline');
      head.appendChild(h('b', null, c.name));
      head.appendChild(h('span', 'badge', '　' + c.bg.name));
      var sup = h('div');
      sup.setAttribute('slot', 'supporting-text');
      var d = h('div', 'muted');
      d.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-4);line-height:1.6;';
      d.textContent = c.desc + '　' + c.trait.name + '　' + c.fam.name;
      sup.appendChild(d);
      var m = h('div');
      m.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-8);display:flex;gap: var(--st-sp-8);color:var(--ink-2);';
      m.appendChild(h('span', null, '人脉 ' + (c.net > 0 ? '+' : '') + c.net));
      m.appendChild(h('span', null, '口碑 ' + (c.rep > 0 ? '+' : '') + c.rep));
      m.appendChild(h('span', null, '健康 ' + (c.health > 0 ? '+' : '') + (c.health || 0)));
      m.appendChild(h('span', null, '家人风险 ×' + c.risk));
      sup.appendChild(m);
      row.appendChild(head);
      row.appendChild(sup);
      row.addEventListener('click', function () {
        F.startCourt(S, c);
        famNotice = '与' + c.name + '开始接触。往后每个月可以看场电影、吃顿饭或者出去走走，把感情处上来。';
        ST.rt.save.write(S);
        fin();
      });
      sh.body.appendChild(row);
    });

    var skip = h('md-text-button', 'ev-skip', '这次都不合适，两年后再说 ›');
    skip.addEventListener('click', function () {
      F.skip(S);
      ST.rt.save.write(S);
      fin();
    });
    sh.body.appendChild(skip);
    return sh;
  }

  /* ---------------- 3.1.1 健康恢复（玩家主动入口） ---------------- */
  function openRest(restoreTrigger) {
    var R = ST.svc.rest;
    if (!R) return;
    var sh = sheet('休整', {
      trigger: restoreTrigger && restoreTrigger.nodeType === 1 ? restoreTrigger : document.activeElement
    });
    var tip = h('div', 'muted');
    tip.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.8;margin: var(--st-sp-4) 0 var(--st-sp-12);color:var(--ink-3);';
    tip.textContent = '健康是月度账：每月办 4 件事自然耗 4~6 点（较真更费，圆融最省），' +
      '免费运动 +3 基本能持平；想更稳就偶发修养 +8、疗养 +20，不必月月花钱保健康。' +
      '每月免费恢复一次、付费恢复一次、至多两次。' +
      '健康跌破 60 就认定为无法履职：够格提拔的升职级、但只能去闲职等退休；不够格的任期届满平调闲职。' +
      '当前健康 ' + Math.round(S.attrs.health) + '／100，存款 ' + fmtMoney(S.money || 0) + '。';
    sh.body.appendChild(tip);

    R.LIST.forEach(function (it) {
      var info = R.info(it.key);
      var chk = R.can(S, it.key);
      /* 休整项：官方 md-list-item（名称进 headline 槽，说明/花费/不可办原因进 supporting-text 槽）。 */
      var row = h('md-list-item', 'offer-row');
      row.setAttribute('type', 'button');
      row.disabled = !chk.ok;
      row.setAttribute('aria-disabled', chk.ok ? 'false' : 'true');
      var hd = h('b', null, it.name);
      hd.setAttribute('slot', 'headline');
      row.appendChild(hd);
      var sup = h('div');
      sup.setAttribute('slot', 'supporting-text');
      var d = h('div', 'muted');
      d.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-4);line-height:1.55;';
      d.textContent = it.desc;
      sup.appendChild(d);
      var meta = h('div');
      meta.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-8);display:flex;gap: var(--st-sp-8);color:var(--ink-2);';
      meta.appendChild(h('span', null, info.cost ? ('花费 ' + fmtMoney(info.cost)) : '不花钱'));
      meta.appendChild(h('span', null, '健康 +' + info.health));
      if (info.slots < 3) meta.appendChild(h('span', null, '当月只能办 ' + info.slots + ' 件'));
      if (info.perfPenalty) meta.appendChild(h('span', null, '当年绩效 ' + info.perfPenalty));
      sup.appendChild(meta);
      if (!chk.ok) {
        var no = h('div', 'muted');
        no.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-4);color:var(--md-sys-color-error);';
        no.textContent = chk.reason;
        sup.appendChild(no);
      }
      row.appendChild(sup);
      row.addEventListener('click', function () {
        if (!chk.ok) return;
        var r = R.apply(S, it.key);
        if (!r.ok) return;
        ST.rt.save.write(S);
        sh.close();
        render();
        openRest(sh.trigger);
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
    var sh = sheet('重点项目');
    var tip = h('div', 'muted');
    tip.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.8;margin: var(--st-sp-2) 0 var(--st-sp-8);';
    tip.textContent = '项目是跨年的长账：推进靠每月事项与处置，建成、运营核验后才结算政绩；烂尾会追扣。进度、质量、债务与风险都是真账。';
    sh.body.appendChild(tip);
    var list = coreProjects();
    if (!list.length) {
      var none = h('div', 'muted');
      none.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.8;margin: var(--st-sp-8) 0;';
      none.textContent = '暂无在手项目。任职后本条线/班子的项目会自动立项进入这里。';
      sh.body.appendChild(none);
      return sh;
    }
    list.forEach(function (pr) {
      var card = h('div', 'card');
      card.style.cssText = 'margin: var(--st-sp-8) 0;padding: var(--st-sp-12) var(--st-sp-12);';
      var hd = h('div', 'card-hd');
      hd.appendChild(h('h2', null, pr.name));
      hd.appendChild(h('span', 'aside', projectStatusText(pr)));
      card.appendChild(hd);
      var bar = h('div', 'progress');
      bar.style.margin = 'var(--st-sp-8) 0 var(--st-sp-8)';
      var fill = h('i');
      fill.style.width = Math.max(0, Math.min(100, pr.progress || 0)) + '%';
      bar.appendChild(fill);
      card.appendChild(bar);
      card.appendChild(kv('质量 / 支持', Math.round(pr.quality || 0) + ' / ' + Math.round(pr.support || 0)));
      card.appendChild(kv('债务 / 风险', Math.round(pr.debt || 0) + ' / ' + Math.round(pr.risk || 0)));
      card.appendChild(kv('责任份额', Math.round((pr.responsibility || 0) * 100) + '%'));
      card.appendChild(kv('已结算政绩', String(Math.round((pr.achievementCredited || 0) * 10) / 10)));
      if (pr.handover) card.appendChild(kv('交接', String(pr.handover)));
      sh.body.appendChild(card);
    });
    return sh;
  }

  /* ---------------- 资产浮层（3.1：现金 / 房产汽车 / 非法所得）---------------- */
  /* 资产内容构建。host 为空＝弹层，host 为容器＝内联进「家业」页（用户 2026-11-09：
   * 家庭成员、资产、资产操作要在同一个页签里直接做，不该再点一层浮层）。 */
  function openAssets(host) {
    /* 同 openFamily：防止被直接当 click 回调时 MouseEvent 冒充 host */
    if (host && !(host.body && typeof host.close === 'function')) host = null;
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
    tip.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.8;';
    tip.textContent = '现金是能动的钱，来路不明那一栏不能见光——真要花出去，账上就对不上了。房子和车是花掉的钱，可以全款，也可以首付三成、按月还贷（房最长十年、车最长三年）：月供每月发薪后自动扣，扣不上就算逾期，连拖三次东西会被收走。股票是能涨能跌的钱。每年年终会照身家和这些年的工资核一次财产来源说明。';
    tipWrap.appendChild(tip);
    sh.body.appendChild(tipWrap);

    /* 当月月薪（判断月供吃不吃得消）*/
    var mIncome = (ST.svc.salary && ST.svc.salary.monthly) ? ST.svc.salary.monthly(S) : 0;

    /* --- UI 升级：三维资产视图 --- */
    
    // 1. 现金流与专项账户 (Liquid & Special)
    var topRow = h('div', 'asset-row');
    
    var liquidCard = h('div', 'card');
    liquidCard.style.cssText = 'flex:1;padding: var(--st-sp-12) var(--st-sp-12);';
    liquidCard.appendChild(h2Ico('payments', '现金流'));
    liquidCard.appendChild(kv('可用现金', fmtMoney(d.cash), 'c-gold'));
    if (d.illegal > 0) liquidCard.appendChild(kv('来路不明', fmtMoney(d.illegal), 'c-red'));
    topRow.appendChild(liquidCard);

    var specialCard = h('div', 'card');
    specialCard.style.cssText = 'flex:1;padding: var(--st-sp-12) var(--st-sp-12);';
    specialCard.appendChild(h2Ico('account_balance', '专项账户'));
    specialCard.appendChild(kv('公积金', fmtMoney(a.providentFund || 0), 'c-blue'));
    specialCard.appendChild(kv('年金', fmtMoney(a.annuity || 0), 'c-blue'));
    specialCard.appendChild(muted('购房付款优先使用公积金，其余由现金补足。'));
    topRow.appendChild(specialCard);
    sh.body.appendChild(topRow);

    // 2. 实物资产与风险负债 (Fixed & Risk)
    var midRow = h('div', 'asset-row');

    var fixedCard = h('div', 'card');
    fixedCard.style.cssText = 'flex:1;padding: var(--st-sp-12) var(--st-sp-12);';
    fixedCard.appendChild(h2Ico('home', '实物资产'));
    fixedCard.appendChild(kv('房产', d.house ? (d.house.name + '（' + fmtMoney(d.houseVal) + '）') : '还没有'));
    fixedCard.appendChild(kv('汽车', d.car ? (d.car.name + '（' + fmtMoney(d.carVal) + '）') : '还没有'));
    midRow.appendChild(fixedCard);

    var riskCard = h('div', 'card');
    riskCard.style.cssText = 'flex:1;padding: var(--st-sp-12) var(--st-sp-12);';
    riskCard.appendChild(h2Ico('trending_down', '风险负债'));
    riskCard.appendChild(kv('股票市值', fmtMoney(d.stockVal)));
    if (d.debt > 0) riskCard.appendChild(kv('贷款余额', '− ' + fmtMoney(d.debt) + '（月供 ' + d.monthlyDue + ' 元）', 'c-red'));
    midRow.appendChild(riskCard);
    sh.body.appendChild(midRow);

    // 3. 综合汇总
    var sumBox = h('div', 'card');
    sumBox.style.cssText = 'margin: 0 0 var(--st-sp-8);padding: var(--st-sp-12) var(--st-sp-12);background:var(--gold-soft);border:1px solid var(--gold);';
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
      xbox.style.cssText = 'margin: 0 0 var(--st-sp-8);padding: var(--st-sp-12) var(--st-sp-12);';
      var xh = h('h2', null, '每月收支');
      xh.style.cssText = 'font-size: var(--md-sys-typescale-body-medium-size);color:var(--gold);margin-bottom: var(--st-sp-4);';
      xbox.appendChild(xh);
      xbox.appendChild(kv('月薪', fmtMoney(xs.income)));
      if (xs.due > 0) xbox.appendChild(kv('月供', '− ' + fmtMoney(xs.due)));
      xbox.appendChild(kv('生活开支', '− ' + fmtMoney(xs.expense - xs.extra) + '（常规）'));
      if (xs.extra) xbox.appendChild(kv('本月另有一次性', '− ' + fmtMoney(xs.extra)));
      xbox.appendChild(kv('每月结余', (xs.net >= 0 ? '' : '− ') + fmtMoney(Math.abs(xs.net)) +
        (xs.net < 0 ? '（吃老本）' : '')));
      var list = h('div');
      list.style.cssText = 'margin-top:6px;border-top:1px dashed var(--line);padding-top:6px;';
      xs.parts.forEach(function (p) {
        list.appendChild(kv(p.name + (p.note ? '（' + p.note + '）' : ''), p.amount + ' 元'));
      });
      xs.extras.forEach(function (p) {
        list.appendChild(kv(p.name + (p.note ? '（' + p.note + '）' : ''), p.amount + ' 元（本月一次性）'));
      });
      xbox.appendChild(list);
      if (xs.streak > 0) {
        var warn = h('div', 'muted');
        warn.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.7;margin-top: var(--st-sp-8);color:var(--red);';
        warn.textContent = '已经连着 ' + xs.streak + ' 个月入不敷出，欠下 ' + xs.short + ' 元——省吃俭用是要拿身体和家里的和气去换的。';
        xbox.appendChild(warn);
      }
      sh.body.appendChild(xbox);
    }

    /* 按揭明细：还剩多少、每月多少、逾期几次 */
    if (d.loans && d.loans.length) {
      var lbox = h('div', 'card');
      lbox.style.cssText = 'margin: 0 0 var(--st-sp-8);padding: var(--st-sp-12) var(--st-sp-12);';
      var lh = h('h2', null, '按揭在还');
      lh.style.cssText = 'font-size: var(--md-sys-typescale-body-medium-size);color:var(--gold);margin-bottom: var(--st-sp-4);';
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
    notice.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.7;margin: 0 0 var(--st-sp-8);color:var(--red);';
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
      done(r.msg + (r.fromFund ? '使用公积金 ' + fmtMoney(r.fromFund) + '。' : '') +
        (r.fromIllegal ? '其中 ' + fmtMoney(r.fromIllegal) + ' 是来路不明的钱。' : ''));
    }

    function buySection(kind, title) {
      var hd = h('div', 'sec-t');
      hd.style.cssText = 'margin: var(--st-sp-12) 0 var(--st-sp-8);font-size: var(--md-sys-typescale-body-medium-size);font-weight:600;color:var(--gold);';
      hd.textContent = title;
      sh.body.appendChild(hd);

      (ST.cfg.asset[kind] || []).forEach(function (def) {
        var chkCash = A.canBuy(S, kind, def.key);
        var card = h('div', 'card');
        card.style.cssText = 'margin: 0 0 var(--st-sp-8);padding: var(--st-sp-8) var(--st-sp-12);';
        var t = h('div');
        t.appendChild(h('b', null, def.name));
        t.appendChild(h('span', 'aside', '　' + A.priceWanOf(S, kind, def) + ' 万元'));
        card.appendChild(t);

        var dd = h('div', 'muted');
        dd.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.6;margin-top: var(--st-sp-4);';
        dd.textContent = (def.desc || '') +
          (def.love ? '｜家里感情 +' + def.love : '') +
          (def.rep ? '｜口碑 +' + def.rep : '') +
          (def.risk ? '｜审查风险 +' + def.risk : '');
        card.appendChild(dd);

        var wrong = (kind === 'house' ? A.init(S).house : A.init(S).car);
        if (wrong) {
          var mine = h('div', 'muted');
          mine.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-4);color:var(--ink-3);';
          mine.textContent = kind === 'house' ? '名下已经有房了。' : '名下已经有车了。';
          card.appendChild(mine);
          card.style.opacity = '.6';
          sh.body.appendChild(card);
          return;
        }

        var btns = h('div', 'opt-btns');
        btns.style.cssText = 'display:flex;gap: var(--st-sp-8);margin-top: var(--st-sp-8);flex-wrap:wrap;';

        /* 全款：官方实心按钮；首付方案是次级动作用描边按钮（.opt-btn / .ghost 类名保留，
         * 宽度与外边距沿用现有 CSS，外观交给组件）。 */
        var b1 = h('md-filled-button', 'opt-btn', '全款 ' + A.priceWanOf(S, kind, def) + ' 万');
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
          var b = h('md-outlined-button', 'opt-btn ghost',
            '首付 ' + A.wan(q.down) + ' 万 · 月供 ' + q.monthly + ' 元 × ' + y + ' 年');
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
          af.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-8);color:' +
            (tight ? 'var(--red)' : 'var(--ink-3)') + ';';
          af.textContent = '月供压力：' + (tight
            ? '最低 ' + minPay + ' 元，比你的月薪（' + mIncome + ' 元）还高 ' +
              (minPay - mIncome) + ' 元，差额得靠积蓄一直垫着。'
            : '最低 ' + minPay + ' 元，占月薪 ' + Math.round(minPay / mIncome * 100) + '%。');
          card.appendChild(af);
        }
        if (!chkCash.ok) {
          var no = h('div', 'muted');
          no.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-4);color:var(--red);';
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
    hd3.style.cssText = 'margin: var(--st-sp-12) 0 var(--st-sp-8);font-size: var(--md-sys-typescale-body-medium-size);font-weight:600;color:var(--gold);';
    hd3.textContent = '股票';
    sh.body.appendChild(hd3);

    var mkt = A.market(S);
    mkt.forEach(function (m) {
      var row = h('div', 'card');
      row.style.cssText = 'margin: 0 0 var(--st-sp-8);padding: var(--st-sp-8) var(--st-sp-12);';
      var t = h('div');
      t.style.cssText = 'display:flex;align-items:baseline;gap: var(--st-sp-8);';
      t.appendChild(h('b', null, m.name));
      t.appendChild(h('span', 'aside', m.code));
      var chg = h('span', 'aside', '');
      chg.style.color = m.chg > 0 ? 'var(--red)' : (m.chg < 0 ? 'var(--gold)' : 'var(--ink-3)');
      chg.textContent = (m.chg > 0 ? '▲' : (m.chg < 0 ? '▼' : '·')) + ' ' + m.price.toFixed(2) + ' 元';
      t.appendChild(chg);
      row.appendChild(t);

      var sub = h('div', 'muted');
      sub.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.65;margin-top: var(--st-sp-4);';
      sub.textContent = '一手 1000 股，' + (m.lotCost ? fmtMoney(m.lotCost) + '／手' : '') +
        (m.qty ? '｜持有 ' + (m.qty / 1000) + ' 手，成本 ' + fmtMoney(m.cost) + '，现值 ' + fmtMoney(m.value) : '');
      row.appendChild(sub);

      var btns = h('div', 'opt-btns');
      btns.style.cssText = 'display:flex;gap: var(--st-sp-8);margin-top: var(--st-sp-8);flex-wrap:wrap;';
      var chk = A.canTrade(S, m.code);
      var bb = h('md-filled-button', 'opt-btn', '买一手（' + fmtMoney(m.lotCost * 5) + '／五手起买）');
      bb.style.opacity = chk.ok ? '1' : '.45';
      bb.addEventListener('click', function () {
        var r = A.buyStock(S, m.code, 5);
        if (!r.ok) { notice.textContent = r.msg || '没买成。'; return; }
        done('买进' + m.name + '五手，花 ' + fmtMoney(r.cost) + '。');
      });
      btns.appendChild(bb);
      if (m.qty) {
        var sb = h('md-outlined-button', 'opt-btn ghost', '全部卖出（' + fmtMoney(m.value) + '）');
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
      oc.style.cssText = 'margin: var(--st-sp-12) 0 0;padding: var(--st-sp-12) var(--st-sp-12);border-left:3px solid var(--red);';
      oc.appendChild(h('h2', null, '递过来的一句话'));
      var ot = h('div', 'muted');
      ot.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.8;margin-top: var(--st-sp-4);';
      ot.textContent = '有人递话：「' + off.name + '这几手，市价八折给你留了五手，走你的户头。」' +
        '——要动用 ' + fmtMoney(off.cost) + '，得从来路不明那笔里出。价格是 ' + off.price.toFixed(2) + ' 元／股。';
      oc.appendChild(ot);
      /* 递话的票：主操作走官方实心按钮（.btn.primary 的自绘样式已随迁移移除，
       * 这里再留 <button> 就只剩浏览器默认外观）。 */
      var ob = mkBtn('primary', '收下（风险 +12，留下利益往来记录）');
      ob.style.marginTop = 'var(--st-sp-8)';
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
      hd4.style.cssText = 'margin: var(--st-sp-12) 0 var(--st-sp-8);font-size: var(--md-sys-typescale-body-medium-size);font-weight:600;color:var(--gold);';
      hd4.textContent = '往来';
      sh.body.appendChild(hd4);
      logs.forEach(function (x) {
        var l = h('div', 'muted');
        l.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.7;';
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
    d.style.cssText = 'padding: var(--st-sp-12) var(--st-sp-12);';
    var top = h('div');
    top.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;';
    var title = h('span', null);
    title.textContent = (idx === 'auto' ? '自动存档' : '第 ' + (idx + 1) + ' 格') +
      ' · ' + (info.name || '—') + ' · ' + (info.ageStr || '—') + ' · ' + (info.lvName || '—');
    top.appendChild(title);
    var dd = mkBtn('ghost', undefined, 'sm');
    dd.textContent = '删除';
    dd.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);padding: var(--st-sp-4) var(--st-sp-8);color:var(--red);';
    dd.addEventListener('click', function () {
      confirmSheet('删除存档', '删除选中的存档格？该格进度不可恢复。', function () {
        if (!ST.rt.save.deleteSlot(idx)) {
          alertSheet('删除失败', '存档未能删除，请稍后重试。'); return;
        }
        d.parentNode.removeChild(d);
      });
    });
    if (idx !== 'auto') top.appendChild(dd);
    d.appendChild(top);
    var sub = h('div', 'muted');
    sub.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.8;';
    sub.textContent = info.dateStr + ' · ' +
      (info.place || '—') + ' · ' + info.postTitle + ' · ' + (info.postDept || '');
    d.appendChild(sub);
    var load = mkBtn('primary', undefined, 'sm');
    load.textContent = '继续';
    load.style.cssText = 'width:100%;margin-top:10px;';
    load.addEventListener('click', function () {
      confirmSheet('读取存档', idx === 'auto' ? '继续自动存档的进度？' :
        '读取第 ' + (idx + 1) + ' 格？当前自动存档将被该局覆盖。', function () {
      var s2 = ST.rt.save.loadSlot(idx);
      if (!s2) { alertSheet('读档失败', '该存档格读取失败，可能已损坏。'); return; }
      S = s2;
      if (ST.rt.engine.normalizePanels) ST.rt.engine.normalizePanels(S);
      if (S._saveNotice) {
        var notice0 = S._saveNotice;
        delete S._saveNotice;
        setTimeout(function () { alertSheet('存档提示', notice0); }, 60);
      }   /* 老档面板对账 */
      sh.close();
      /* 读档换局：部件缓存里的日期/状态/按钮文案都指向旧局，摘掉重建 */
      cachedActions = cachedTabbar = cachedFab = cachedTopbar = null;
      render();
      });
    });
    d.appendChild(load);
    return d;
  }

  var sh;      /* 存档浮层 */

  function openSave() {
    if (sh && sh.mask && sh.mask.parentNode) return;   /* 已在显示 */
    sh = sheet('存档');
    var b = sh.body;
    var note = h('div');
    note.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.8;color:var(--ink-3);margin-bottom: var(--st-sp-8);';
    note.textContent = '自动存档留一份在当前进度。底部 9 格是手动存档，可任选一个继续。';
    b.appendChild(note);

    var grid = h('div');
    grid.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap: var(--st-sp-8);margin-bottom: var(--st-sp-12);';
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
      empty.style.cssText = 'grid-column:1/-1;padding: var(--st-sp-24) 0;text-align:center;color:var(--ink-3);font-size: var(--md-sys-typescale-body-medium-size);';
      empty.textContent = '暂无存档';
      grid.appendChild(empty);
    }
    b.appendChild(grid);

    var row = h('div');
    row.style.cssText = 'display:flex;gap: var(--st-sp-8);flex-wrap:wrap;margin-top: var(--st-sp-8);';

    var manual = mkBtn('primary', '保存当前进度', 'sm');
    manual.addEventListener('click', function () {
      var chooser = sheet('选择存档格');
      for (var n = 0; n < ST.rt.save.COUNT; n++) (function (slot) {
        var info = ST.rt.save.slotInfo(slot);
        var pick = mkBtn('ghost', '第 ' + (slot + 1) + ' 格 · ' +
          (info ? info.name + ' · ' + info.dateStr : '空档'));
        pick.style.cssText = 'width:100%;margin-bottom:8px;';
        function writeSlot() {
          if (!ST.rt.save.slotWrite(S, slot)) {
            alertSheet('保存失败', '存档未能写入，请稍后重试。'); return;
          }
          chooser.close();
          sh.close();
          openSave();
        }
        pick.addEventListener('click', function () {
          if (info) confirmSheet('覆盖存档', '覆盖第 ' + (slot + 1) + ' 格的现有进度？', writeSlot);
          else writeSlot();
        });
        chooser.body.appendChild(pick);
      })(n);
    });
    row.appendChild(manual);

    var copy = mkBtn('primary', '导出当前存档码', 'sm');
    copy.addEventListener('click', function () {
      var txt = ST.rt.save.exportText(S);
      function showCode() {
        var ta = h('textarea');
        ta.value = txt;
        ta.readOnly = true;
        b.appendChild(ta);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          navigator.clipboard.writeText(txt).then(function () {
            copy.textContent = '已复制';
            setTimeout(function () { copy.textContent = '导出当前存档码'; }, 1600);
          }, showCode);
        } catch (e) { showCode(); }
      } else showCode();
    });
    row.appendChild(copy);

    var imp = mkBtn('ghost', '导入存档', 'sm');
    imp.addEventListener('click', function () {
      promptSheet('导入存档', '把导出的存档码粘贴到下面（Android WebView 的 prompt 常被禁用，故用此文本域）：', function (txt) {
        if (!txt || !txt.trim()) return;
        try {
          confirmSheet('覆盖存档', '导入会覆盖第一格手动存档，确认继续？', function () {
            try {
              if (!ST.rt.save.importText(txt, 0)) throw new Error('存档写入失败，请稍后重试');
              sh.close();
              openSave();
            } catch (e) {
              alertSheet('导入失败', '导入失败：' + e.message);
            }
          });
        } catch (e) {
          alertSheet('导入失败', '导入失败：' + e.message);
        }
      });
    });
    row.appendChild(imp);

    var del = mkBtn('ghost', '删除所有手动档', 'sm');
    del.addEventListener('click', function () {
      confirmSheet('删除手动档', '确定删除 9 格手动档？自动存档不删。', function () {
        var failed = 0;
        for (var i = 0; i < ST.rt.save.COUNT; i++) if (!ST.rt.save.deleteSlot(i)) failed++;
        sh.close();
        openSave();
        if (failed) alertSheet('删除失败', failed + ' 格存档未能删除，请稍后重试。');
      });
    });
    row.appendChild(del);

    b.appendChild(row);
  }

  /* ---------------- 档案浮层（履历 / 文书） ---------------- */
  function archiveEntries() {
    return ST.svc.office ? ST.svc.office.resume(S) : [];
  }

  /* 档案三子页签统一口径：履历 / 文书 / 关键人物。 */
  var ARC_TABS = [['cv', '履历'], ['docs', '文书'], ['people', '关键人物']];

  /* 档案内容构建。buildArchive 自带 .arch-tabs 容器（移动端内联页沿用 curArc 时用）；
   * onSwitch 传 null 时只输出某一段内容，供统一浮层工厂的 .st-pane 复用。 */
  function buildArchive(b, tab, onSwitch) {
    var cur = tab || 'cv';
    if (typeof onSwitch === 'function') {
      var tabs = h('div', 'arch-tabs');
      tabs.setAttribute('role', 'tablist');
      ARC_TABS.forEach(function (t) {
        /* 档案三子页签是文字页签（选中=朱红+下划线）：官方 md-secondary-tab。 */
        var btn = h('md-secondary-tab', 'chip' + (cur === t[0] ? ' on' : ''), t[1]);
        btn.active = (cur === t[0]);
        btn.setAttribute('aria-selected', cur === t[0] ? 'true' : 'false');
        btn.addEventListener('click', function () { onSwitch(t[0]); });
        tabs.appendChild(btn);
      });
      b.appendChild(tabs);
    }
    archiveContent(b, cur);
  }

  function archiveContent(b, cur) {
    if (cur === 'cv') {
      archiveEntries().slice().reverse().forEach(function (e) { b.appendChild(cvRowEl(e)); });
    } else if (cur === 'docs') {
      var docs = S.docs || [];
      if (!docs.length) {
        var empty = h('div');
        empty.style.cssText = 'padding: var(--st-sp-24) var(--st-sp-8);text-align:center;font-size: var(--md-sys-typescale-body-small-size);color:var(--ink-3);' +
          'border:1px dashed var(--line-2);border-radius: var(--md-sys-shape-corner-medium);margin-top: var(--st-sp-8);line-height:1.8;';
        empty.textContent = '尚无任免文书。晋升、重用、调动后，红头文件会自动归档到这里。';
        b.appendChild(empty);
      } else {
        docs.forEach(function (d) {
          /* 缩略卡只给标题与文号；点「查看原件」按红头文件版式整幅打开（用户 2026-11-09：
           * 档案里的文书要能像翻扫描件一样看，而不是一段纯文本）。 */
          /* 官方 md-list-item：标题+文号进 headline 槽，发文机关/日期进 supporting-text 槽，
           * 「查看原件 ›」进 end 槽。 */
          var card = h('md-list-item', 'doc-thumb');
          card.setAttribute('type', 'button');
          var hd = h('div', 'row-between');
          hd.setAttribute('slot', 'headline');
          hd.appendChild(h('div', null, (d.title || d.name || '任免')));
          if (d.no) hd.appendChild(h('span', 'badge', d.no));
          card.appendChild(hd);
          var sub = h('div', 'muted');
          sub.setAttribute('slot', 'supporting-text');
          sub.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-4);';
          sub.textContent = (d.org || '') + ' · ' + (d.dateText || ymText(d));
          card.appendChild(sub);
          var go = h('span', 'doc-thumb-go', '查看原件 ›');
          go.setAttribute('slot', 'supporting-text');
          card.appendChild(go);
          card.addEventListener('click', function () { docViewer(d); });
          b.appendChild(card);
        });
      }
      var n2 = h('div', 'muted');
      n2.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-8);';
      n2.textContent = '文书编号与发文机关按 3.6 决策表生成，入档后不随存档清理。点开可看原件版式。';
      b.appendChild(n2);
    } else if (cur === 'people') {
      var cp = corePeople();
      var rows = cp.team.map(function (m) {
        return { name: m.name, post: m.title, rel: m.relation, tag: '班子' };
      }).concat(cp.grassroots.map(function (c) {
        return { name: c.name, post: c.title, rel: c.relation, tag: '基层' };
      }));
      if (!rows.length) {
        var pe = h('div');
        pe.style.cssText = 'padding: var(--st-sp-24) var(--st-sp-8);text-align:center;font-size: var(--md-sys-typescale-body-small-size);color:var(--ink-3);' +
          'border:1px dashed var(--line-2);border-radius: var(--md-sys-shape-corner-medium);margin-top: var(--st-sp-8);line-height:1.8;';
        pe.textContent = '当前岗位暂无班子/基层名册；进入领导班子或乡镇街道岗位后按实账列出。';
        b.appendChild(pe);
      } else {
        var tbl = h('div');
        tbl.style.cssText = 'border:1px solid var(--md-sys-color-outline-variant);border-radius: var(--md-sys-shape-corner-medium);overflow:hidden;margin-top: var(--st-sp-8);background:var(--md-sys-color-surface-container-low);';
        var hd = h('div');
        hd.style.cssText = 'display:grid;grid-template-columns:88px 1fr 64px 52px;padding: var(--st-sp-8) var(--st-sp-12);background:var(--md-sys-color-surface-container);' +
          'font-size: var(--md-sys-typescale-body-small-size);color:var(--ink-3);border-bottom:1px solid var(--line);';
        ['姓名', '职务', '关系', '名册'].forEach(function (c) { hd.appendChild(h('span', null, c)); });
        tbl.appendChild(hd);
        rows.forEach(function (r) {
          var row = h('div');
          row.style.cssText = 'display:grid;grid-template-columns:88px 1fr 64px 52px;padding: var(--st-sp-8) var(--st-sp-12);align-items:baseline;' +
            'border-bottom:1px dashed var(--line);font-size: var(--md-sys-typescale-body-small-size);';
          row.appendChild(h('span', null, r.name));
          row.appendChild(h('span', null, r.post || '—'));
          row.appendChild(h('span', null, relationText(r.rel)));
          row.appendChild(h('span', null, r.tag));
          tbl.appendChild(row);
        });
        b.appendChild(tbl);
        var n3 = h('div', 'muted');
        n3.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-8);line-height:1.7;';
        n3.textContent = '名册与关系值来自新核心班子/基层实账，随任职、共事与表决变动。';
        b.appendChild(n3);
      }
    }
  }

  /* 档案弹窗：双端同构，三子页签走统一浮层工厂的 .st-tabs/.st-pane，
   * 切页签只切 .on、不重建遮罩；沿用 curArc 作默认页签。 */
  function openArchive(tab) {
    var start = tab || curArc || 'cv';
    curArc = start;
    var panes = ARC_TABS.map(function (t) {
      return { key: t[0], label: t[1],
        build: function (pane) { buildArchive(pane, t[0], null); } };
    });
    return sheet('档案', {
      level: 'L4', panes: panes, active: start,
      onPane: function (k) { curArc = k; },
      foot: '履历 · 文书 · 关键人物，按页签各看一段。'
    });
  }

  /* ---------------- 文书原件查看 ----------------
   * 档案页的文书点开按红头文件版式整幅呈现（用户 2026-11-09：要像翻扫描件）。
   * 新档存了结构化字段（org/no/body/dateText）就按原件版式渲染；旧档只有
   * text 一串，退化为纯文本展示 —— 不重排、不补造字段。 */
  /* 红头文书版式卡：docViewer 与「任命文书」弹窗共用（2026-11-09 抽出） */
  function docCard(d) {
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
      foot.appendChild(h('div', null, d.dateText || ymText(d)));
      card.appendChild(foot);
    } else {
      card.appendChild(h('div', 'doc-title', d.title || '任免'));
      var txt = h('div', 'doc-body', d.text || d.summary || '');
      txt.style.whiteSpace = 'pre-wrap';
      card.appendChild(txt);
      /* 这类文书没有红头字段（年度考核等在岗任命只记事实），给个落款撑住版式 */
      var foot2 = h('div', 'doc-foot');
      foot2.appendChild(h('div', null, d.dateText || ymText(d)));
      card.appendChild(foot2);
    }
    return card;
  }

  function docViewer(d) {
    var sh = sheet('文书原件');
    sh.body.appendChild(docCard(d));

    var tip = h('div', 'muted');
    tip.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);color:var(--ink-3);margin-top: var(--st-sp-8);';
    tip.textContent = '归档件按生成时的原样呈现，不随时间改写。';
    sh.body.appendChild(tip);
  }

  /* ---------------- 配置自检浮层（复用统一工厂，不再自建遮罩） ---------------- */
  function openCfg() {
    var sh = sheet('L0 配置自检', { level: 'L2' });
    /* 用户 2026-11-09：弹窗加宽、两列排完、关闭钮在右下角，不再上下滑长条 */
    sh.sheet.classList.add('cfg-wide');
    var x = sh.head.querySelector('.st-x');
    if (x) x.parentNode.removeChild(x);          /* 右下角关闭取代右上角 ✕ */
    var sum = ST.cfg.summary();
    var s1 = h('div', 'cfg-sum');
    s1.textContent = sum.pass + ' / ' + sum.total + ' 项通过' + (sum.allOK ? '，配置全绿' : '，存在失败项');
    s1.style.color = sum.allOK ? 'var(--green)' : 'var(--red)';
    sh.body.appendChild(s1);

    var grid = h('div', 'cfg-grid');
    sum.rows.forEach(function (r) {
      var row = h('div', 'cfg-row' + (r.ok ? '' : ' bad'));
      row.appendChild(icoEl('st ' + (r.ok ? 'ok' : 'ng'), r.ok ? 'check_circle' : 'cancel'));
      var nm = h('span', 'nm', r.name);
      nm.title = r.name;
      row.appendChild(nm);
      row.appendChild(h('span', 'ms', r.msg));
      grid.appendChild(row);
    });
    sh.body.appendChild(grid);

    var footRow = h('div', 'cfg-close-row');
    var close = mkBtn('ghost', '关闭', 'sm');
    close.addEventListener('click', sh.close);
    footRow.appendChild(close);
    sh.body.appendChild(footRow);
    return sh;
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
    { t: 'local',  label: '治理' }
  ];

  /* 页签图标：官方 Material Symbols，跟着 currentColor 走主题色，不用位图
   * （38 个月一换色也不发虚）。未激活线框、激活实心，与官方导航组件的口径一致。 */
  var ICONS = {
    home:   'person',
    events: 'description',
    estate: 'home',
    local:  'account_balance',
    more:   'more_horiz'
  };

  function isNarrow() {
    return window.matchMedia
      ? window.matchMedia('(max-width: 899px)').matches
      : window.innerWidth < 900;
  }
  function curTab() { return document.body.getAttribute('data-tab') || 'home'; }
  function setTab(t) {
    if (!TABS.some(function (x) { return x.t === t; })) t = 'home';
    var scroller = root && root.querySelector('.workspace-content');
    var oldTab = curTab();
    if (scroller) pageScroll[oldTab] = scroller.scrollTop;
    document.body.setAttribute('data-tab', t);
    /* 只建当前页后，切页需 render 建目标页（数据也是最新）；
     * 首次启动 root 尚无工作区时跳过，boot 的 render 会建。 */
    if (t !== oldTab && root && root.querySelector('.workspace-content')) {
      var hadFocus = document.activeElement &&
        document.activeElement.closest &&
        document.activeElement.closest('.workspace-nav, .tabbar');
      render({ animate: false });
      if (hadFocus) {
        var focusTab = root.querySelector('.workspace-nav .tab[data-tab="' + t + '"]');
        if (focusTab) focusTab.focus({ preventScroll: true });
      }
    }
    /* 切页签恢复入场动画：事件办结的免动画态只该作用于那次数据刷新 */
    if (root) root.classList.remove('no-anim');
    var bs = document.querySelectorAll('.tab[data-tab]');
    for (var i = 0; i < bs.length; i++) {
      var isOn = bs[i].getAttribute('data-tab') === t;
      bs[i].classList.toggle('on', isOn);
      /* 官方 md-navigation-tab 用 active 属性驱动内部按钮的 aria-selected / tabindex，
       * 不读外层的 aria-current；普通 button 仍用 aria-current 标当前页。 */
      if (bs[i].tagName === 'MD-NAVIGATION-TAB') bs[i].active = isOn;
      else if (isOn) bs[i].setAttribute('aria-current', 'page');
      else bs[i].removeAttribute('aria-current');
    }
    /* 底栏 activeIndex 与页签态同步（2026-12-14 用户实测「查看待办后点个人无反应」）：
     * 官方导航栏只在 activeIndex 属性**变化**时派发激活事件；程序化 setTab
     * （胶囊「查看待办」、?tab= 落页、审查/择岗跳转等）只改了每个 tab 的
     * active 属性，栏的内部索引还停在旧页——玩家点中「索引没变」的那个页签
     * 就是一次空赋值，事件不派发、页面不切。这里把栏索引一并落下去；
     * 派发回环由监听侧 key!==curTab() 挡住（此时 data-tab 已是目标页）。 */
    var nb = document.querySelector('md-navigation-bar.tabbar');
    if (nb) {
      var ni = -1;
      for (var nt = 0; nt < TABS.length; nt++) if (TABS[nt].t === t) { ni = nt; break; }
      if (ni >= 0 && nb.activeIndex !== ni && nb.tabs && nb.tabs.length > ni) nb.activeIndex = ni;
    }
    /* 切页时让新的一页重新播入场动画：class 摘掉再强制回流加回去。
     * 选择器不能限定 .col-c —— 个人页五块在 colL、看板在 colR，限定会漏播动画。 */
    var pgs = document.querySelectorAll('.blk[data-page="' + t + '"]');
    for (var j = 0; j < pgs.length; j++) pgs[j].classList.remove('page-in');
    void document.body.offsetWidth;
    for (var k = 0; k < pgs.length; k++) pgs[k].classList.add('page-in');
    /* Each work area retains its own scroll position. */
    if (scroller) scroller.scrollTop = pageScroll[t] || 0;
    updateWorkspace();
  }
  var pageScroll = {};
  var PAGE_INFO = {
    home: ['个人档案', '任职信息、仕途进度与自身状态'],
    events: ['本月事务', '收件箱事项亲自处置或交办，注意力有限，先办要紧的'],
    estate: ['家庭与资产', '照顾家人，安排收入与生活'],
    local: ['治理与考核', '查看绩效、地方、部门与项目进展']
  };
  function workspaceHead() {
    var head = h('div', 'workspace-head');
    var text = h('div');
    text.appendChild(h('h1', 'workspace-title'));
    text.appendChild(h('p', 'workspace-sub'));
    head.appendChild(text);
    head.appendChild(h('span', 'workspace-month'));
    return head;
  }
  function updateWorkspace() {
    if (!root || !S) return;
    var info = PAGE_INFO[curTab()] || PAGE_INFO.home;
    var title = root.querySelector('.workspace-title');
    var sub = root.querySelector('.workspace-sub');
    var month = root.querySelector('.workspace-month');
    var left = V.events ? V.events.slotsLeft(S) : 0;
    var max = S.monthEvents && S.monthEvents.slotN || 4;
    if (title) title.textContent = info[0];
    if (sub) sub.textContent = curTab() === 'events' ? '本月收件箱 · 已办 ' + (max - left) + ' / ' + max : info[1];
    if (month) {
      month.textContent = ymText(S.date) + (curTab() === 'events' ? ' · 已办 ' + (max - left) + ' / ' + max : '');
    }
    var topDate = $('.app-date');
    if (topDate) topDate.textContent = ymText(S.date);
    var count = root.querySelector('.nav-count');
    if (count) count.textContent = String(V.events ? V.events.slotsLeft(S) : 0);
    var ctx = root.querySelector('.sidebar-context');
    if (ctx) {
      ctx.querySelector('.sidebar-name').textContent = S.name;
      ctx.querySelector('.sidebar-rank').textContent = playerRankName();
      ctx.querySelector('.sidebar-age').textContent = S.age + ' 岁';
    }
  }
  /* 桌面导航轨：80px 宽，目的地竖排；底部只留身份摘要（完整头衔收进图标按钮，
   * 80px 放不下长句）。 */
  function sidebar() {
    var aside = h('aside', 'app-sidebar');
    var nav = h('nav', 'workspace-nav');
    nav.setAttribute('aria-label', '主要工作区');
    TABS.forEach(function (x) {
      var b = tabBtn(x.t, x.label);
      if (x.t === 'events') b.appendChild(h('span', 'nav-count'));
      nav.appendChild(b);
    });
    aside.appendChild(nav);
    var context = h('div', 'sidebar-context');
    context.appendChild(h('div', 'sidebar-name', S.name));
    context.appendChild(h('span', 'sidebar-rank', playerRankName()));
    context.appendChild(h('span', 'sidebar-age', S.age + ' 岁'));
    /* 完整头衔入口：官方 md-icon-button（图标走 md-icon）。 */
    var full = h('md-icon-button', 'sidebar-detail');
    full.setAttribute('aria-label', '查看完整头衔');
    full.setAttribute('title', '查看完整头衔');
    full.setAttribute('data-focus-key', 'sidebar-title');
    var fullIc = h('md-icon');
    fullIc.innerHTML = ico('info');
    full.appendChild(fullIc);
    full.addEventListener('click', openFullTitle);
    context.appendChild(full);
    aside.appendChild(context);
    return aside;
  }

  /* 首屏指标条：把家底压成一行，让身份 + 任期 + 本月事件 + 六项属性能同屏看全。
   * 桌面不显示（左栏有完整面板）。
   * 2026-11-08：加入「人脉」「廉洁」——用户口径是首屏必须把核心要素展示清楚，
   * 而人脉与廉洁恰恰是这一版新增了后果的两项，藏起来等于没做。 */
  function statStrip() {
    var b = h('div', 'strip');
    var rk = Math.round(S.attrs.risk);
    var isLeader = ST.svc.office && ST.svc.office.describe(S).leader;
    var cells = [
      { k: '政绩', v: Math.round(ST.model.polTotal(S) * 10) / 10, c: 'gold' },
      { k: '口碑', v: Math.round(S.attrs.rep), c: 'red' },
      { k: '僚属', v: Math.round(S.attrs.sub), c: 'blue' },
      { k: '人脉', v: Math.round(S.attrs.net), c: 'blue' },
      { k: '风险', v: rk, c: (rk >= 55 ? 'red' : (rk >= 35 ? 'gold' : 'green')),
        tag: (rk >= 55 ? '高风险' : (rk >= 35 ? '中风险' : '低风险')) },
      /* 健康 60 是履职线（用户 2026-11-09）：跌破即无法履职，所以 60 以下一律标红，
       * 而不是等到掉到 40 才提醒——那时人早已在闲职上了。 */
      { k: '健康', v: Math.round(S.attrs.health), c: (S.attrs.health < 60 ? 'red' : 'green'),
        tag: (S.attrs.health < 60 ? '未达履职线' : '履职正常') }
    ];
    /* 政治资源（威望）：领导才显示——科员没有威望这回事（领导端第五波） */
    if (isLeader && ST.svc.leader) {
      var pv = ST.svc.leader.prestige(S);
      cells.push({ k: '威望', v: Math.round(pv * 10) / 10, c: 'gold',
        tag: pv >= 1 ? '可动用督办' : '还在攒' });
    }
    cells.forEach(function (c) {
      var cell = h('div', 'st-cell c-' + c.c);
      cell.appendChild(h('span', 'st-k', c.k));
      cell.appendChild(h('b', 'st-v', String(c.v)));
      /* 状态色不能只靠颜色：风险 / 健康各附一行可见档位字（§4.1 / §12.4），
       * 释义也不再只塞 title。 */
      if (c.tag) cell.appendChild(h('span', 'st-tag', c.tag));
      /* 风险是反向指标：数值越大越危险，必须写清楚，否则容易被当成「安全余量」 */
      if (c.k === '风险') cell.title = '风险 ' + c.v + '：数值越大越容易进入审查视线，' +
        '是否处分依据核实的违规事实';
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
    var cp = corePeople();
    var teamV = Math.round(ledgerVal('team') != null ? ledgerVal('team') : (S.attrs.sub || 0));
    var trustV = Math.round(ledgerVal('trust') != null ? ledgerVal('trust') : (S.attrs.net || 0));
    var n = cp.team.length + cp.grassroots.length;
    var card = foldCard('班子与基层',
      '班子 ' + teamV + ' · 上级信任 ' + trustV + (n ? ' · 名册 ' + n + ' 人' : ''));
    card.open = true;
    var g = h('div', 'vd-box');
    g.appendChild(verdictRow('班子', teamV, subVerdict(teamV)));
    g.appendChild(verdictRow('上级信任', trustV, netVerdict(trustV)));
    card.appendChild(g);
    function prow(name, post, rel) {
      var row = h('div', 'ppl');
      row.appendChild(h('span', 'ppl-dot'));
      var mid = h('div', 'ppl-mid');
      mid.appendChild(h('b', null, name));
      mid.appendChild(h('span', null, post || '—'));
      row.appendChild(mid);
      row.appendChild(h('span', 'ppl-rel', '关系 ' + relationText(rel)));
      return row;
    }
    function groupRow(txt) {
      var gr = h('div');
      gr.style.cssText = 'font-size: var(--md-sys-typescale-label-small-size);color:var(--ink-3);margin: var(--st-sp-8) 0 var(--st-sp-2);letter-spacing:.05em;';
      gr.textContent = txt;
      return gr;
    }
    if (n) {
      var list = h('div', 'ppl-list');
      if (cp.team.length) {
        list.appendChild(groupRow('领导班子（关系为实账，随共事与表决变动）'));
        cp.team.forEach(function (m) {
          list.appendChild(prow(m.name, m.title + (m.portfolio ? ' · ' + m.portfolio : ''), m.relation));
        });
      }
      if (cp.grassroots.length) {
        list.appendChild(groupRow('基层干部' + (cp.grassrootsPlace ? ' · ' + cp.grassrootsPlace : '')));
        cp.grassroots.forEach(function (c) {
          list.appendChild(prow(c.name, c.title + (c.unit ? ' · ' + c.unit : ''), c.relation));
        });
      }
      card.appendChild(list);
    } else {
      var empty = h('div', 'muted');
      empty.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.8;padding: var(--st-sp-8) 0 var(--st-sp-2);color:var(--ink-3);';
      empty.textContent = '当前岗位暂无班子名册；进入领导班子或乡镇街道岗位后，同僚与基层干部会在这里按实账列出。';
      card.appendChild(empty);
    }
    var note = h('div', 'muted');
    note.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.75;margin-top: var(--st-sp-8);color:var(--ink-3);';
    note.textContent = '班子决定交办与表决落不落地；上级信任影响考察与过会。关系值随处置、会议与交接实账变动。';
    card.appendChild(note);
    return card;
  }

  /* ---------------- 地方看板：主屏一行摘要 + 弹窗三页签 ----------------
   * 三张卡纵向堆叠是「一滑到底」的病灶。主屏只留一行 .sumline，点开进弹窗，
   * 风土 / 财政 / 部门各占一段（.st-pane），一屏读完一段。 */
  function boardPane() {
    var wrap = h('div', 'page board-page');
    /* 门槛随 13+1 新建制平移：副科级 = lv3（2026-12-12 修）。 */
    var locked = (S.lv || 0) < 3;
    var PP = ST.svc.postpath;
    var place = (S.post && S.post.place) || (PP && PP.placePath ? PP.placePath(S) : '');
    var flavor = '';
    if (PP && PP.placeFlavor) {
      try { flavor = PP.placeFlavor(S) || ''; } catch (e) { flavor = ''; }
    }
    /* 用户 2026-11-10：中央任职以全国为维度——摘要行不再叫「地方」 */
    var isNat = (S.post && S.post.band) === 'central';
    var txt = (isNat ? '全国' : '地方') + (place ? ' · ' + place : '') + (flavor ? ' · ' + flavor : '');
    /* 按裁决由 JS 文字带出可点提示（视觉层 .sumline::after 已去 content）；
     * 锁定态给完整解锁指引，比纯箭头信息量大。 */
    var line = sumLine(txt, locked ? '职级锁定 · 副科级解锁 ›' : '查看 ›', locked);
    line.addEventListener('click', openBoardAuto);
    wrap.appendChild(line);
    return wrap;
  }

  /* 看板统一入口：未解锁给指引弹窗、解锁给三页签弹窗。
   * 主屏摘要行与右栏菜单格子都走这里，行为一致。 */
  function openBoardAuto() {
    if ((S.lv || 0) < 3) openBoardLocked(); else openBoard();
  }

  /* 解锁指引弹窗：只给一句提示，不在主屏占长文案。 */
  function openBoardLocked() {
    var sh = sheet('地方看板 · 未解锁', { level: 'L2' });
    var d = h('div');
    d.style.cssText = 'font-size: var(--md-sys-typescale-body-medium-size);line-height:1.9;padding: var(--st-sp-8) 0 var(--st-sp-12);';
    d.textContent = '眼下的岗位还调不动一地的资源——到副科级（副局长、副乡镇长这一档）才看得见这盘账。先把手里的事办稳，晋升之后这里会自己打开。';
    sh.body.appendChild(d);
    var b = mkBtn('primary', '知道了');
    b.style.cssText = 'width:100%;';
    b.addEventListener('click', sh.close);
    sh.body.appendChild(b);
    return sh;
  }

  /* 地方看板弹窗：三段各复用原有构建函数，内容分段、一屏一段。
   * 中央任职（用户 2026-11-10）：标题叫「全国看板 · 中央」，不再挂「地方」。 */
  function openBoard() {
    var band = (S.post && S.post.band) || 'county';
    var isNat = band === 'central';
    var nm = (ST.cfg.panel && ST.cfg.panel.levelName && ST.cfg.panel.levelName[band]) || '';
    var place = (S.post && S.post.place) || '';
    var panes = [
      { key: 'flavor', label: '风土', build: function (p) { fillBoardPane(p, 'flavor'); } },
      { key: 'fin',    label: '财政', build: function (p) { fillBoardPane(p, 'fin'); } },
      { key: 'dept',   label: '部门', build: function (p) { fillBoardPane(p, 'dept'); } }
    ];
    return sheet((isNat ? '全国看板' : '地方看板') +
      (!isNat && nm ? ' · ' + nm : '') + (place ? ' · ' + place : ''),
      { level: 'L4', panes: panes, foot: isNat ? '全国口径：经济 / 财政 / 部门，按页签各看一段。' : '风土 / 财政 / 部门，按页签各看一段。' });
  }

  function fillBoardPane(pane, which) {
    var card = which === 'flavor' ? flavorCard()
      : which === 'fin' ? panelCard() : deptPanelCard();
    if (card) {
      card.classList.add('in-pane');
      if (card.tagName === 'DETAILS') card.open = true;
      pane.appendChild(card);
    } else {
      var empty = h('div', 'card board-lock');
      empty.textContent = which === 'fin'
        ? '本级没有地方财政口径（部委办的是全国的事，不归某一地管），改看「部门」那一格。'
        : which === 'dept' ? '当前岗位没有可看的部门条线面板。'
          : ((S.post && S.post.band) === 'central'
            ? '中央机关不刮地方风土——全国的经济、财政、人口账在「财政」页签里。'
            : '这一局没有生成地方风土。');
      pane.appendChild(empty);
    }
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

    function band() { return (S.post && S.post.band) !== 'central'; }

    var foot = h('div', 'muted');
    foot.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.75;margin-top: var(--st-sp-8);color:var(--ink-3);';
    foot.textContent = '数是从本辖区的账上读的；风土是从这局种子里长出来的，同一局不会变。';
    card.appendChild(foot);
    return card;
  }

  /* ---------------- 家业页：家庭 / 资产各一条摘要，点开进弹窗 ----------------
   * 主屏不再内联铺开长内容。openFamily / openAssets 仍保留「host 有值＝内联、
   * 空＝浮层」的双落点语义；主屏默认走摘要 + 弹窗。 */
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

    var F = ST.svc.family;
    var fam = F ? F.init(S) : null;
    var famTxt = fam && fam.married && fam.spouse
      ? ('家庭 · ' + fam.spouse.name + ' · 感情 ' + Math.round(fam.love) + ' / 100')
      : (fam && fam.courting ? ('家庭 · 与' + fam.courting.name + '接触中') : '家庭 · 尚未成家');
    /* 按裁决由 JS 文字带出可点提示（视觉层 .sumline::after 已去 content） */
    var famLine = sumLine(famTxt, '查看 ›');
    famLine.addEventListener('click', function () { openFamily(); });
    box.appendChild(famLine);

    var d = ST.svc.asset ? ST.svc.asset.detail(S) : {};
    /* 按裁决由 JS 文字带出可点提示（视觉层 .sumline::after 已去 content） */
    var astLine = sumLine('资产 · 身家 ' + fmtMoney(d.total || 0) + ' · 现金 ' + fmtMoney(d.cash || 0), '查看 ›');
    astLine.addEventListener('click', function () { openAssetsSummary(); });
    box.appendChild(astLine);
    return box;
  }

  /* 资产弹窗四行摘要：收入 / 支出 / 房产 / 投资，每行点开看该段明细。 */
  function assetSummaryLines() {
    var A = ST.svc.asset;
    var d = A ? A.detail(S) : {};
    var xs = (ST.svc.expense && ST.svc.expense.summary) ? ST.svc.expense.summary(S) : null;
    var mIncome = (ST.svc.salary && ST.svc.salary.monthly) ? ST.svc.salary.monthly(S) : 0;
    return [
      { key: 'income', label: '收入', value: '月薪 ' + fmtMoney(mIncome) + ' · 累计合法收入 ' + fmtMoney(d.income || 0) },
      { key: 'expense', label: '支出', value: xs
        ? ('每月结余 ' + (xs.net >= 0 ? '' : '− ') + fmtMoney(Math.abs(xs.net)))
        : ('累计生活支出 ' + fmtMoney(d.spent || 0)) },
      { key: 'house', label: '房产', value: (d.house ? d.house.name : '名下无房') + ' · ' + (d.car ? d.car.name : '无车') },
      { key: 'invest', label: '投资', value: '股票市值 ' + fmtMoney(d.stockVal || 0) + (d.debt > 0 ? ' · 贷款 ' + fmtMoney(d.debt) : '') }
    ];
  }

  function openAssetsSummary() {
    var sh = sheet('资产', { level: 'L4' });
    var tip = h('div', 'muted');
    tip.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.7;margin: 0 0 var(--st-sp-8);color:var(--ink-3);';
    tip.textContent = '四行是这一局的账底；点任一行看该段明细，买房买车炒股在「完整账目与操作」里。';
    sh.body.appendChild(tip);
    var seg = h('div', 'seg');
    assetSummaryLines().forEach(function (ln) {
      /* 四行摘要：官方 md-list-item（标题 / 数值 / 右侧「明细」各进一槽）。 */
      var it = h('md-list-item', 'seg-item');
      it.setAttribute('type', 'button');
      var lb = h('b', null, ln.label);
      lb.setAttribute('slot', 'headline');
      var val = h('span', 'seg-val', ln.value);
      val.setAttribute('slot', 'supporting-text');
      var go = h('span', 'seg-go', '明细');
      go.setAttribute('slot', 'end');
      it.appendChild(lb);
      it.appendChild(val);
      it.appendChild(go);
      it.addEventListener('click', function () { openAssetDetail(ln.key, ln.label); });
      seg.appendChild(it);
    });
    sh.body.appendChild(seg);
    var full = mkBtn('ghost', '完整账目与操作 ›', 'wide');
    full.addEventListener('click', function () { sh.close(); openAssets(); });
    sh.body.appendChild(full);
    return sh;
  }

  /* 资产某一段明细（只读一屏）。要动手操作走「完整账目与操作」进原资产浮层。 */
  function openAssetDetail(key, label) {
    var sh = sheet('资产 · ' + label, { level: 'L3' });
    var A = ST.svc.asset;
    var d = A ? A.detail(S) : {};
    var a = A ? A.init(S) : {};
    var xs = (ST.svc.expense && ST.svc.expense.summary) ? ST.svc.expense.summary(S) : null;
    var mIncome = (ST.svc.salary && ST.svc.salary.monthly) ? ST.svc.salary.monthly(S) : 0;
    var box = h('div', 'card');
    box.style.cssText = 'margin: 0 0 var(--st-sp-8);padding: var(--st-sp-12) var(--st-sp-12);';
    box.appendChild(h('h2', null, label + ' · 明细'));

    if (key === 'income') {
      box.appendChild(kv('月薪', fmtMoney(mIncome)));
      box.appendChild(kv('可用现金', fmtMoney(d.cash || 0)));
      box.appendChild(kv('公积金', fmtMoney(a.providentFund || 0)));
      box.appendChild(kv('年金', fmtMoney(a.annuity || 0)));
      box.appendChild(kv('累计合法收入', fmtMoney(d.income || 0)));
      if (d.illegal > 0) box.appendChild(kv('来路不明', fmtMoney(d.illegal)));
    } else if (key === 'expense') {
      if (xs) {
        box.appendChild(kv('月薪', fmtMoney(xs.income)));
        if (xs.due > 0) box.appendChild(kv('月供', '− ' + fmtMoney(xs.due)));
        box.appendChild(kv('生活开支', '− ' + fmtMoney(xs.expense - xs.extra)));
        box.appendChild(kv('每月结余', (xs.net >= 0 ? '' : '− ') + fmtMoney(Math.abs(xs.net))));
        if (xs.streak > 0) box.appendChild(kv('连续入不敷出', xs.streak + ' 个月'));
        (xs.parts || []).forEach(function (p) { box.appendChild(kv(p.name, p.amount + ' 元')); });
      } else {
        box.appendChild(kv('累计生活支出', fmtMoney(d.spent || 0)));
      }
    } else if (key === 'house') {
      box.appendChild(kv('房产', d.house ? (d.house.name + '（' + fmtMoney(d.houseVal) + '）') : '还没有'));
      box.appendChild(kv('汽车', d.car ? (d.car.name + '（' + fmtMoney(d.carVal) + '）') : '还没有'));
      if (d.debt > 0) box.appendChild(kv('贷款余额', '− ' + fmtMoney(d.debt) + '（月供 ' + d.monthlyDue + ' 元）'));
      (d.loans || []).forEach(function (l) {
        if (l.owed > 0) box.appendChild(kv((l.kind === 'house' ? '房贷' : '车贷') + '·' + l.name,
          '余 ' + fmtMoney(l.owed) + '，月供 ' + l.pay + ' 元'));
      });
    } else {
      box.appendChild(kv('股票市值', fmtMoney(d.stockVal || 0)));
      var mkt = A ? A.market(S) : [];
      mkt.forEach(function (m) {
        if (m.qty) box.appendChild(kv(m.name + '（持有）', fmtMoney(m.value || 0)));
      });
      box.appendChild(kv('合计身家', fmtMoney(d.total || 0)));
      box.appendChild(kv('财产来源线', fmtMoney(d.line || 0)));
    }
    sh.body.appendChild(box);

    var back = mkBtn('ghost', '返回资产摘要', 'wide');
    /* 摘要弹窗是本弹窗的下层，关掉自己即回到摘要，不必重建 */
    back.addEventListener('click', sh.close);
    sh.body.appendChild(back);
    var full = mkBtn('primary', '完整账目与操作 ›', 'wide');
    full.addEventListener('click', function () { sh.close(); openAssets(); });
    sh.body.appendChild(full);
    return sh;
  }

  /* ---------------- 其他页：档案入口 ----------------
   * 移动端「其他」页只留一条 .sumline 入口，点开进三页签弹窗（与桌面同构）。
   * 分组/筛选类入口不占用网格行；curArc 仍作默认页签。 */
  function archivePane() {
    var box = h('div', 'page archive-page');
    /* 按裁决由 JS 文字带出可点提示（视觉层 .sumline::after 已去 content） */
    var line = sumLine('档案 · 履历 / 文书 / 关键人物', '查看 ›');
    line.addEventListener('click', function () { openArchive(curArc); });
    box.appendChild(line);
    return box;
  }

  /* 「其他」页：档案（archivePane 的摘要行）与地方看板（boardPane 的摘要行）
   * 都不占网格行；board 也排除（移动端已有看板摘要行，避免重复）。
   * 这里只放其余入口的 2 列等格网格。 */
  function morePane() {
    var box = h('div', 'page more-page');
    box.appendChild(pageHead('其他', '存档 · 休整 · 项目 · 重开'));
    var card = h('div', 'card menu');
    var grid = h('div', 'nav-grid');
    NAV.forEach(function (it) {
      if (it.key === 'archive' || it.key === 'board' || it.key === 'family' || it.key === 'assets') return;
      grid.appendChild(navItem(it));
    });
    card.appendChild(grid);
    box.appendChild(card);
    var reset = mkBtn('ghost', '重开一局', 'wide');
    reset.addEventListener('click', doReset);
    box.appendChild(reset);
    return box;
  }

  /* 桌面导航轨项（官方 navigation-rail 令牌：56×32 药丸指示器 + 24 图标 + label-medium）。
   * 官方包里没有导航轨组件，这是自建件；数值全部读 theme.css 里的官方令牌。
   * 保留 .tab / data-tab / .on：setTab、UI.restoreFocus、验收探针都按这套选择器走。 */
  function tabBtn(t, label) {
    var on = curTab() === t;
    var b = h('button', 'tab' + (on ? ' on' : ''));
    b.setAttribute('data-tab', t);
    b.setAttribute('type', 'button');
    if (on) b.setAttribute('aria-current', 'page');
    var ind = h('span', 'rail-ind');
    ind.appendChild(icoEl('ti', ICONS[t] || ICONS.more, on ? 'fill' : 'outlined'));
    b.appendChild(ind);
    b.appendChild(h('span', 'tl', label));
    b.addEventListener('click', function () { setTab(t); });
    return b;
  }

  /* 移动端底栏：四个页签等分。结束本月做悬浮主按钮（见 floatMain），
   * 不插进页签里 —— 插一格会让「第二个是事件、第三个是家业」的预期错位。 */
  /* 移动端底栏：官方 md-navigation-bar + md-navigation-tab。
   * 结束本月做悬浮主按钮（见 floatMain），不插进页签里 ——
   * 插一格会让「第二个是事件、第三个是家业」的预期错位。 */
  function tabBar() {
    var bar = h('md-navigation-bar', 'tabbar');
    bar.setAttribute('aria-label', '主要工作区');
    var idx = 0;
    TABS.forEach(function (x, i) {
      var on = curTab() === x.t;
      if (on) idx = i;
      var tab = h('md-navigation-tab', 'tab' + (on ? ' on' : ''));
      tab.setAttribute('data-tab', x.t);
      tab.setAttribute('label', x.label);
      if (on) tab.setAttribute('active', '');
      /* 官方 tab 两个图标槽：未激活线框、激活实心，切换由组件自己按 active 显隐 */
      var ina = h('md-icon');
      ina.setAttribute('slot', 'inactive-icon');
      ina.innerHTML = ico(ICONS[x.t] || ICONS.more);
      var act = h('md-icon');
      act.setAttribute('slot', 'active-icon');
      act.innerHTML = ico(ICONS[x.t] || ICONS.more, 'fill');
      tab.appendChild(ina);
      tab.appendChild(act);
      bar.appendChild(tab);
    });
    bar.activeIndex = idx;
    /* 组件自己改 activeIndex 并派发激活事件；这里只负责同步业务页签。
     * 首次渲染时 activeIndex 已经是当前页，不会派发，故不会重复切页。 */
    bar.addEventListener('navigation-bar-activated', function (e) {
      var t = e.detail && e.detail.tab;
      var key = t && t.getAttribute('data-tab');
      if (key && key !== curTab()) setTab(key);
    });
    return bar;
  }

  /* Mobile action lives above navigation, with its own reserved layout space. */
  function floatMain() {
    var bar = h('div', 'fab-main mobile-action');
    bar.appendChild(nextButton());
    return bar;
  }

  /* ============ 2026-11-09 晚间重构：左/右栏新卡片 ============
   * 用户定稿：
   *  左栏 = 个人信息 / 晋升进度 / 档案(履历·任命 双页签) / 自身状态(健康·僚属·人脉·口碑)；
   *  右栏 = 家庭(成员·好感) / 资产(2×2) / 治理(考核置顶 + 项目·部门·地方, 副科级解锁，纯展示)；
   *  右侧旧「功能」网格废除；重开/存档/自检/环境音 收进右上角设置按钮，
   *  弹四项操作，不随页签切换。移动端四页签：个人 / 事件 / 家业 / 治理。 */

  function muted(t) { var d = h('div', 'muted'); d.textContent = t || ''; return d; }
  function clamp01(v, a, b) { v = Math.round(v); return v < a ? a : (v > b ? b : v); }
  function repVerdict(v) {
    if (v >= 75) return '风评在外，办正事有人帮衬';
    if (v >= 55) return '名声尚可，说出去有人信';
    if (v >= 35) return '褒贬不一，关键处得自证';
    return '风评一般，成事多靠硬推';
  }
  function healthVerdict(v) {
    if (v >= 75) return '精力旺，连轴转也扛得住';
    if (v >= 60) return '身体够用，别太透支';
    if (v >= 40) return '开始吃不消，得顾着点';
    return '已亮红灯，履职勉强';
  }

  /* 履历入口共用任职区间；处分只标实际发生月份。 */
  function cvWhen(e) {
    return e.kind === '任职' ? ymText(e) + '—' + (e.end ? ymText(e.end) : '至今') : ymText(e);
  }
  function cvRowEl(e, open) {
    /* 可点开的履历行用官方 md-list-item（区间进 start 槽，职务与说明进 headline 槽，
     * 「处分」标与「全部 ›」进 end 槽）；不可点开的仍是普通 div。 */
    var row = h(open ? 'md-list-item' : 'div', 'arch-row' + (open ? ' link' : '') +
      (e.kind === '处分' ? ' arch-penalty' : ''));
    var when = h('span', 'arch-when', cvWhen(e));
    var mid = h('div', 'arch-mid');
    mid.appendChild(h('div', 'arch-t', e.title));
    if (e.body) {
      var body = h('div', 'arch-b', e.body);
      body.style.whiteSpace = 'pre-line';
      mid.appendChild(body);
    }
    row.appendChild(when);
    row.appendChild(mid);
    var tag = e.kind === '处分' ? h('span', 'badge red arch-tag', '处分') : null;
    if (tag) row.appendChild(tag);
    if (open) {
      row.setAttribute('type', 'button');
      row.setAttribute('data-focus-key', 'archive-cv');
      when.setAttribute('slot', 'start');
      mid.setAttribute('slot', 'headline');
      var endWrap = h('span', 'arch-end');
      endWrap.setAttribute('slot', 'end');
      if (tag) endWrap.appendChild(tag);
      endWrap.appendChild(h('span', 'arch-go', '全部 ›'));
      row.appendChild(endWrap);
      row.addEventListener('click', open);
    }
    return row;
  }
  /* 任命文书缩略卡（档案卡与文书弹窗共用） */
  function docThumbEl(d) {
    /* 官方 md-list-item：标题+文号进 headline 槽，发文机关/日期进 supporting-text 槽。 */
    var c = h('md-list-item', 'doc-thumb');
    c.setAttribute('type', 'button');
    c.setAttribute('data-focus-key', 'archive-doc-' + (d.no || d.title || d.name || 'latest'));
    var hd2 = h('div', 'row-between');
    hd2.setAttribute('slot', 'headline');
    hd2.appendChild(h('div', null, d.title || d.name || '任免'));
    if (d.no) hd2.appendChild(h('span', 'badge', d.no));
    c.appendChild(hd2);
    var sub = h('div', 'muted');
    sub.setAttribute('slot', 'supporting-text');
    sub.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-4);';
    sub.textContent = (d.org || '') + ' · ' + (d.dateText || ymText(d));
    c.appendChild(sub);
    var go2 = h('span', 'doc-thumb-go', '查看原件 ›');
    go2.setAttribute('slot', 'supporting-text');
    c.appendChild(go2);
    return c;
  }

  /* 履历弹窗：从新到旧，一屏约 6 条、弹窗内一条滚动条（用户 2026-11-09） */
  function openCvSheet() {
    var sh = sheet('履历');
    var tip = muted('任职经历与处分记录，从最新往前查看。');
    tip.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin: 0 0 var(--st-sp-8);';
    sh.body.appendChild(tip);
    /* 滚动直接落在弹窗内容区，不再套内层滚动盒（避免双滚动条） */
    sh.body.classList.add('sheet-scroll');
    archiveEntries().slice().reverse().forEach(function (e) { sh.body.appendChild(cvRowEl(e)); });
    return sh;
  }

  /* 任命文书弹窗：列表 ⇄ 原件 两态切换，原件铺满弹窗、返回回列表 */
  function openDocsSheet() {
    var sh = sheet('归档文书');
    var docs = (S.docs || []).slice().reverse();   /* 从新到旧 */
    function renderList() {
      clear(sh.body);
      sh.body.classList.add('sheet-scroll');
      if (!docs.length) {
        sh.body.appendChild(muted('尚无文书。任免、调动与处分等文书会自动归档到这里。'));
        return;
      }
      docs.forEach(function (d) {
        var c = docThumbEl(d);
        c.addEventListener('click', function () { renderDoc(d); });
        sh.body.appendChild(c);
      });
      var note = muted('点开任一份可看红头原件版式。');
      note.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-8);';
      sh.body.appendChild(note);
    }
    function renderDoc(d) {
      clear(sh.body);
      sh.body.classList.remove('sheet-scroll');   /* 原件一屏铺满，不需要内滚 */
      sh.body.appendChild(docCard(d));
      var back = mkBtn('ghost', '‹ 返回文书列表', 'wide');
      back.addEventListener('click', renderList);
      sh.body.appendChild(back);
    }
    renderList();
    return sh;
  }

  /* ---- 档案卡：履历(默认) / 任命 双页签，各只展示最新一条，点开弹窗翻全部 ---- */
  /* 档案卡当前页签（cv / docs）：事件办结后只重建内部节点，页签不能跳回默认 */
  var archTab = 'cv';

  function archiveCard() {
    var card = h('div', 'card arch-card');
    var hd = h('div', 'card-hd');
    hd.appendChild(h('h2', null, '档案'));
    /* 用户 2026-11-09：右侧「履历 · 任命」小字删掉，页签本身已经说明。
     * 用户 2026-11-11：页签改普通文字 tab 并与标题同行（省一整行）。 */
    var tabs = h('div', 'arch-tabs');
    var cvBtn = h('md-secondary-tab', 'chip on', '履历');
    var docBtn = h('md-secondary-tab', 'chip', '文书');
    tabs.setAttribute('role', 'tablist');
    tabs.setAttribute('aria-label', '档案展示内容');
    tabs.appendChild(cvBtn); tabs.appendChild(docBtn);
    hd.appendChild(tabs);
    card.appendChild(hd);

    var body = h('div', 'arch-body');
    card.appendChild(body);

    function show(cur) {
      archTab = cur;
      cvBtn.classList.toggle('on', cur === 'cv');
      docBtn.classList.toggle('on', cur === 'docs');
      cvBtn.active = (cur === 'cv');
      docBtn.active = (cur === 'docs');
      cvBtn.setAttribute('aria-selected', cur === 'cv' ? 'true' : 'false');
      docBtn.setAttribute('aria-selected', cur === 'docs' ? 'true' : 'false');
      body.innerHTML = '';
      if (cur === 'cv') {
        var list = archiveEntries();
        var last = list.filter(function (e) { return e.kind === '任职'; }).pop() || list[list.length - 1];
        if (!last) { body.appendChild(muted('尚无履历。')); return; }
        body.appendChild(cvRowEl(last, openCvSheet));
      } else {
        var docs = S.docs || [];
        var lastD = docs[docs.length - 1];
        if (!lastD) {
          body.appendChild(muted('尚无文书。任免、调动与处分等文书会自动归档到这里。'));
          return;
        }
        var c = docThumbEl(lastD);
        c.addEventListener('click', openDocsSheet);
        body.appendChild(c);
      }
    }
    cvBtn.addEventListener('click', function () { show('cv'); });
    docBtn.addEventListener('click', function () { show('docs'); });
    show(archTab === 'docs' ? 'docs' : 'cv');
    return card;
  }

  /* ---- 自身状态卡：健康 / 僚属 / 人脉 / 口碑 四钮 ----
   * 用户 2026-11-10：每个数值两行就够 —— 第 1 行左名字、右数值；第 2 行一句描述。
   * 原来是「名字 / 数值 / 描述」竖排三行，卡片被撑高且右半边空着。 */
  function statusBtn(label, val, verdict, onclick) {
    /* 状态格：官方 md-list-item（名称进 headline 槽，数值进 end 槽，进度条与判语进 supporting-text 槽）。 */
    var b = h('md-list-item', 'st-btn ' + (val < 35 ? 'c-red' : (val < 60 ? 'c-gold' : 'c-green')));
    b.setAttribute('type', 'button');
    b.setAttribute('data-focus-key', 'status-' + label);
    b.setAttribute('aria-label', label + ' ' + val + '，' + verdict + '，查看详情');
    var stK = h('span', 'st-k', label);
    stK.setAttribute('slot', 'headline');
    var stV = h('b', 'st-v', String(val));
    stV.setAttribute('slot', 'end');
    b.appendChild(stK);
    b.appendChild(stV);
    var stSup = h('span', 'st-sup');
    stSup.setAttribute('slot', 'supporting-text');
    /* A·档案朱印（2026-12-12）：状态卡细进度条，宽度取真实数值；政绩无上限不画 */
    if (label !== '累计政绩') {
      var bar = h('i', 'st-bar');
      var fill = h('i', null);
      fill.style.width = Math.max(0, Math.min(100, val)) + '%';
      bar.appendChild(fill);
      stSup.appendChild(bar);
    }
    var tiers = label === '健康' ? ['精力旺盛', '身体够用', '注意休养', '履职勉强'] :
      label === '僚属' ? ['一呼百应', '基本配合', '各有盘算', '配合不畅'] :
      label === '人脉' ? ['门路通畅', '往来正常', '点头之交', '门路有限'] :
      label === '口碑' ? ['风评良好', '名声尚可', '褒贬不一', '风评一般'] : null;
    var brief = tiers ? tiers[val >= 75 ? 0 : val >= (label === '健康' ? 60 : 55) ? 1 : val >= (label === '健康' ? 40 : 35) ? 2 : 3] :
      label === '风险' ? (val >= 80 ? '风险很高' : val >= 60 ? '风险偏高' : val >= 40 ? '有些苗头' : '目前风险较低') :
      label === '累计政绩' ? '随工作累计' : verdict;
    stSup.appendChild(h('span', 'st-t', brief));
    b.appendChild(stSup);
    b.addEventListener('click', onclick);
    return b;
  }
  /* 廉洁风险口径（用户 2026-11-11：风险值放自身状态，数值越大腐败风险越高）。
   * 档位沿用 effect.js RISK：60/80 两档警戒线，达线即红。 */
  function riskVerdict(v) {
    if (v >= 80) return '风险很高，随时可能被核查';
    if (v >= 60) return '风险偏高，小心涉腐与围猎';
    if (v >= 40) return '有些苗头，办事别太圆滑';
    return '目前风险较低，继续保持';
  }
  function statusCard() {
    var card = h('div', 'card');
    var hd = h('div', 'card-hd');
    hd.appendChild(h('h2', null, '自身状态'));
    /* 用户 2026-11-09：右边的「健康 · 僚属 · 人脉 · 口碑」小字不用再展示，四个按钮足够 */
    card.appendChild(hd);
    var grid = h('div', 'status-grid');
    var hp = Math.round(S.attrs.health);
    var healthBtn = statusBtn('健康', hp, healthVerdict(hp), openRest);
    healthBtn.className = 'st-btn ' + (hp < 60 ? 'c-red' : 'c-green');
    grid.appendChild(healthBtn);
    var sub = Math.round(S.attrs.sub);
    grid.appendChild(statusBtn('班子', sub, subVerdict(sub), function () { peersModal(); }));
    var net = Math.round(S.attrs.net);
    grid.appendChild(statusBtn('上级信任', net, netVerdict(net), function () { peopleModal(); }));
    var rep = Math.round(S.attrs.rep);
    grid.appendChild(statusBtn('口碑', rep, repVerdict(rep),
      function () { alertSheet('口碑 · ' + rep, repVerdict(rep) + '。口碑随事务处置和工作表现自然变化。'); }));
    /* 廉洁风险（用户 2026-11-11）：累积型，数值越大腐败风险越高；
     * 变化跟随已定机制（处置方式/涉腐击中/每月场合漂移），此处只读展示。 */
    var risk = Math.round(S.attrs.risk || 0);
    var riskBtn = statusBtn('风险', risk, riskVerdict(risk),
      function () { alertSheet('风险 · ' + risk, riskVerdict(risk) + '。风险越高越容易进入审查视线。是否处分依据核实的违规事实；例行核查及有合理说明的轻微程序瑕疵可无处分结案。'); });
    riskBtn.className = 'st-btn ' + (risk >= 60 ? 'c-red' : risk >= 40 ? 'c-gold' : 'c-green');
    grid.appendChild(riskBtn);
    var pol = Math.round(ST.model.polTotal(S) * 10) / 10;
    var polBtn = statusBtn('累计政绩', pol, '随事务办理与工作表现累计',
      function () { alertSheet('累计政绩', '当前政绩 ' + pol + '。政绩只在项目建成、运营与长期影响核验后入账，普通处置不直接给政绩。'); });
    polBtn.className = 'st-btn';
    grid.appendChild(polBtn);
    card.appendChild(grid);
    /* 五本账 + 近期流水（新核心真账）：处置的每一笔涨跌都可追溯到事项与理由。 */
    var c2 = core2();
    if (c2 && c2.ledgers) {
      var lh = h('div', 'duty-note', '五本账流水（共 ' +
        (c2.ledgerEntries || []).length + ' 笔，列最近 5 笔）：');
      lh.style.marginTop = 'var(--st-sp-8)';
      card.appendChild(lh);
      recentLedger(5).forEach(function (e) {
        var dt = ledgerDeltaText(e);
        card.appendChild(h('div', 'duty-note',
          '第' + e.month + '月 · ' + e.reason + (dt ? '（' + dt + '）' : '')));
      });
    }
    return card;
  }

  /* ---- 僚属弹窗：同班子同事 + 分管部门负责人（people.js 生成，随任职同步），
   *       好感随僚属值浮动。用户 2026-11-17：副县长的僚属应是同县其他副县长
   *       和分管的局局长，不能再是科员/主任科员。 ---- */
  function peersModal() {
    var sh = sheet('班子 · 同僚');
    var cp = corePeople();
    var tip = muted('同班子成员按新核心名册列出，关系值是共事与表决积累的实账，不是估算好感。');
    tip.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.7;margin: 0 0 var(--st-sp-8);';
    sh.body.appendChild(tip);
    if (!cp.team.length && !cp.grassroots.length) {
      sh.body.appendChild(muted('当前岗位暂无班子名册；进入领导班子或乡镇街道岗位后这里会列出同僚与基层干部。'));
      return sh;
    }
    var list = h('div', 'ppl-list');
    cp.team.forEach(function (m) {
      var row = h('div', 'ppl');
      row.appendChild(h('span', 'ppl-dot'));
      var mid = h('div', 'ppl-mid');
      mid.appendChild(h('b', null, m.name));
      mid.appendChild(h('span', null, m.title + (m.portfolio ? ' · ' + m.portfolio : '') +
        (m.stance ? ' · ' + m.stance : '')));
      row.appendChild(mid);
      row.appendChild(h('span', 'ppl-rel', '关系 ' + relationText(m.relation)));
      list.appendChild(row);
    });
    cp.grassroots.forEach(function (c) {
      var row = h('div', 'ppl');
      row.appendChild(h('span', 'ppl-dot'));
      var mid = h('div', 'ppl-mid');
      mid.appendChild(h('b', null, c.name));
      mid.appendChild(h('span', null, c.title + (c.unit ? ' · ' + c.unit : '')));
      row.appendChild(mid);
      row.appendChild(h('span', 'ppl-rel', '关系 ' + relationText(c.relation)));
      list.appendChild(row);
    });
    sh.body.appendChild(list);
    return sh;
  }

  /* ---- 人脉弹窗：关联人物（上级 / 协作单位领导 / 师长 / 旧友 / 亲戚） ----
   * 用户 2026-11-14：人脉必须是位置高于自己的人——僚属（手下）不进这个弹窗。 */
  function peopleModal() {
    var sh = sheet('上级信任 · 班子与基层');
    var trustV = Math.round(ledgerVal('trust') != null ? ledgerVal('trust') : (S.attrs.net || 0));
    sh.body.appendChild(muted('上级信任 ' + trustV + '：' + netVerdict(trustV) +
      '。信任账随处置与后果回箱实账变动，考察与过会读这本账。'));
    var cp = corePeople();
    if (!cp.team.length && !cp.grassroots.length) {
      sh.body.appendChild(muted('当前岗位暂无班子/基层名册。'));
      return sh;
    }
    var tbl = h('div');
    tbl.style.cssText = 'border:1px solid var(--md-sys-color-outline-variant);border-radius: var(--md-sys-shape-corner-medium);overflow:hidden;margin-top: var(--st-sp-8);background:var(--md-sys-color-surface-container-low);';
    function prow(name, post, rel) {
      var row = h('div');
      row.style.cssText = 'display:grid;grid-template-columns:88px 1fr 64px;padding: var(--st-sp-8) var(--st-sp-12);align-items:baseline;border-bottom:1px dashed var(--line);font-size: var(--md-sys-typescale-body-small-size);';
      row.appendChild(h('span', null, name));
      row.appendChild(h('span', null, post || '—'));
      row.appendChild(h('span', null, '关系 ' + relationText(rel)));
      tbl.appendChild(row);
    }
    cp.team.forEach(function (m) { prow(m.name, m.title, m.relation); });
    cp.grassroots.forEach(function (c) { prow(c.name, c.title, c.relation); });
    sh.body.appendChild(tbl);
    return sh;
  }

  /* ---- 考核卡：横条展示当年绩效，点击看逐年 ---- */
  function bandTxt(b) {
    var P = ST.svc.perf;
    return (P && P.bandName && P.bandName[b]) || b || '';
  }
  function yearScore() {
    return (ST.svc.perf && ST.svc.perf.yearScore) ? ST.svc.perf.yearScore(S) : { score: S.perf.score, band: S.perf.band };
  }
  /* 考核行（卡与历年弹窗共用）：左年份、右分数+等次（用户 2026-11-09） */
  function perfRowEl(label, score, band) {
    var r = h('div', 'perf-row');
    r.appendChild(h('span', 'perf-y', label));
    var right = h('span', 'perf-right');
    right.appendChild(h('b', 'perf-score', String(score)));
    right.appendChild(h('span', 'perf-band', band));
    r.appendChild(right);
    return r;
  }
  function perfCard() {
    var card = h('div', 'card perf-card');
    var hd = h('div', 'card-hd');
    hd.appendChild(h('h2', null, '考核'));
    card.appendChild(hd);
    var y = yearScore();
    /* 考核条：官方 md-list-item（年份进 headline 槽，分数+等次+「历年 ›」进 end 槽）。 */
    var row = h('md-list-item', 'perf-strip');
    row.setAttribute('type', 'button');
    var perfY = h('span', 'perf-y', nowLabel());
    perfY.setAttribute('slot', 'headline');
    row.appendChild(perfY);
    var right = h('span', 'perf-right');
    right.setAttribute('slot', 'end');
    right.appendChild(h('b', 'perf-score', String(y.score)));
    right.appendChild(h('span', 'perf-band', bandTxt(y.band)));
    right.appendChild(h('span', 'perf-go', '历年 ›'));
    row.appendChild(right);
    row.addEventListener('click', function () { perfModal(); });
    var pd = perfDetail();
    card.appendChild(h('div', 'duty-note',
      '本年已记账 ' + pd.count + ' 件：优秀 ' + pd.tiers.excellent + ' · 良好 ' + pd.tiers.good +
      ' · 合格 ' + pd.tiers.pass + ' · 不合格 ' + pd.tiers.poor +
      '（件数按逐件记账，分数按权重加权平均；政绩另在项目核验后入账）'));
    /* 年度述职并入卡头右侧（与「年度绩效」说明同区），不再孤悬一个灰按钮在金条下 */
    /* 卡头右侧的次要文字动作：官方 md-text-button（自带状态层与焦点环）。 */
    var review = h('md-text-button', 'card-aside-btn perf-review', '年度述职 ›');
    review.setAttribute('data-focus-key', 'annual-review');
    review.addEventListener('click', annualModal);
    hd.appendChild(review);
    card.appendChild(row);
    return card;
  }
  function annualModal() {
    var sh = sheet('年度述职'), reports = (S.annualReports || []).slice().reverse();
    if (!reports.length) {
      sh.body.appendChild(muted('完成本版本第一个年结后，自动保存年度述职。旧年度只保留原有考核记录，不补写当时的成绩和责任。'));
      return sh;
    }
    var select = h('select', 'annual-year');
    select.setAttribute('aria-label', '述职年度');
    reports.forEach(function (r, i) {
      var o = h('option', null, calYear(r.year) + ' 年'); o.value = String(i); select.appendChild(o);
    });
    sh.body.appendChild(select);
    var body = h('div', 'annual-review'); sh.body.appendChild(body);
    function renderYear() {
      body.textContent = '';
      var r = reports[Number(select.value) || 0], d = r.diagnosis;
      body.appendChild(perfRowEl(calYear(r.year) + ' 年', r.perf.score, bandTxt(r.perf.band)));
      body.appendChild(kv('全年办理', r.duties.count + ' 件'));
      body.appendChild(kv('事件与项目政绩入账', r.pol.toFixed(1) + ' 分'));
      if (r.governance) body.appendChild(kv('年度治理结算', r.governance.pol.toFixed(1) + ' 分'));
      body.appendChild(kv('年末现金', fmtMoney(r.cash)));
      body.appendChild(kv('本年度年终补贴', fmtMoney(r.subsidy)));
      body.appendChild(h('h3', null, '年度任职'));
      r.posts.forEach(function (p) {
        body.appendChild(muted(calYear(Math.max(p.y, r.year)) + '年' + (p.y < r.year ? 1 : p.m) +
          '月—' + calYear(p.end.y) + '年' + p.end.m + '月　' + p.title));
      });
      body.appendChild(h('h3', null, '关键事项'));
      r.keyItems.forEach(function (it) {
        var item = h('article', 'annual-item');
        item.appendChild(h('b', null, it.m + '月 · ' + it.title));
        item.appendChild(muted(it.body || ''));
        item.appendChild(muted((it.ownerPlace ? it.ownerPlace + ' · ' : '') + (it.outcome || '')));
        body.appendChild(item);
      });
      if (!r.keyItems.length) body.appendChild(muted('本年度没有已记录的办理事项。'));
      body.appendChild(h('h3', null, '责任与处分'));
      body.appendChild(muted('不当办理记录 ' + r.responsibilities.length + ' 件；记录是责任线索，处分以实际决定为准。'));
      r.responsibilities.forEach(function (it) { body.appendChild(muted(it.m + '月 · ' + it.title + ' · ' + (it.outcome || ''))); });
      r.punishments.forEach(function (p) { body.appendChild(muted((p.name || '') + ' · ' + (p.note || ''))); });
      if (!r.punishments.length) body.appendChild(muted('本年度无实际处分。'));
      if (r.projects.length) {
        body.appendChild(h('h3', null, '年末项目'));
        r.projects.forEach(function (p) { body.appendChild(muted(p.name + ' · ' + p.dept + ' · ' +
          (p.done ? '已完成' : p.scheduled ? '待建设排期' : '已推进 ' + p.stage + '/' + p.total + ' 阶段') +
          (p.own ? '' : ' · 原单位保留'))); });
      }
      body.appendChild(h('h3', null, '生涯节奏'));
      body.appendChild(muted('观察 ' + d.months + ' 个月，资格满足 ' + d.eligibleMonths +
        ' 个月；上级晋升考察 ' + d.orgAttempts + ' 次、自请 ' + d.ownAttempts + ' 次，通过 ' + d.passed +
        ' 次；跨月接续 ' + d.crossMonth + ' 件、立项入口 ' + d.projectOffers + ' 件。'));
      body.appendChild(muted('述职保存于年度结算时，阅读不会重算年度结果。'));
    }
    select.addEventListener('change', renderYear); renderYear(); return sh;
  }
  function perfModal() {
    var sh = sheet('历年考核');
    var y = yearScore();
    sh.body.appendChild(perfRowEl(calYear(S.date.y) + ' 年（进行中）', y.score, bandTxt(y.band)));
    var pd2 = perfDetail();
    sh.body.appendChild(muted('本年绩效明细：已记账 ' + pd2.count + ' 件（优秀 ' + pd2.tiers.excellent +
      ' · 良好 ' + pd2.tiers.good + ' · 合格 ' + pd2.tiers.pass + ' · 不合格 ' + pd2.tiers.poor +
      '），加权分 ' + (pd2.score == null ? '—' : pd2.score) + '。'));
    pd2.items.slice(-8).reverse().forEach(function (it) {
      sh.body.appendChild(muted('第' + it.month + '月 · ' + it.label + ' · ' + Math.round(it.score) + ' 分'));
    });
    (S.perfLog || []).slice().reverse().forEach(function (x) {
      sh.body.appendChild(perfRowEl(calYear(x.year) + ' 年', x.score, bandTxt(x.band)));
    });
    if (!(S.perfLog || []).length) {
      var note = muted('历年记录自第一个年度结算起自动沉淀；到年底结算后，这里就能逐年翻看。');
      note.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-8);line-height:1.7;';
      sh.body.appendChild(note);
    }
    return sh;
  }

  /* ---- 家庭卡：成员 + 好感，点击好感进家事（每月一次） ---- */
  function famMember(name, rel, love) {
    var row = h('div', 'fam-row');
    row.appendChild(h('span', 'fam-dot'));
    var mid = h('div', 'fam-mid');
    mid.appendChild(h('b', null, name));
    mid.appendChild(h('span', null, rel));
    row.appendChild(mid);
    row.appendChild(h('span', 'fam-love', '好感 ' + love));
    return row;
  }
  /* 家庭成员弹窗（用户 2026-11-18）：点家庭卡「成员 · 好感」打开，
   * 列出全部成员——配偶、孩子，各带年龄与好感；旧档缺名/缺龄按婚年与排行兜底。 */
  function familyMembersModal() {
    var sh = sheet('家庭成员');
    var F = ST.svc.family;
    var f = F ? F.init(S) : null;
    if (!f) { sh.body.appendChild(muted('家庭系统未接入。')); return sh; }
    var members = [];
    if (f.married && f.spouse) {
      /* 配偶年龄动态算（2026-11-22 用户实测修复）：按出生年随游戏年份增长，
       * 与孩子同口径。新档记 f.spouseBornY；旧档无则按婚年反推出生年再算。 */
      var curY = S.date ? S.date.y : 0;
      var spBorn = f.spouseBornY;
      if (spBorn == null && f.since && f.since.y != null) {
        /* 旧档：结婚时配偶约等于玩家当年年龄，反推出生年 */
        var spAgeAtMarry = (f.spouse.age != null) ? f.spouse.age : Math.max(22, (S.age || 30) - 3);
        spBorn = f.since.y - spAgeAtMarry;
      }
      var spAge = spBorn != null ? Math.max(22, curY - spBorn) : (f.spouse.age != null ? f.spouse.age : null);
      members.push({ name: f.spouse.name, rel: '配偶', age: spAge, love: Math.round(f.love) });
    }
    var kidAt = Array.isArray(f.kidAt) ? f.kidAt : [];
    var ordinal = ['长', '次', '三'];
    kidAt.forEach(function (k, i) {
      var by = k && k.y != null ? (S.date ? S.date.y : 0) - k.y : null;
      members.push({
        name: (k && k.name) || ((ordinal[i] || (i + 1) + '') + '子女'),
        /* 儿子就是儿子，女儿就写女儿（2026-11-20 用户口径）；旧档无 sex 记「子女」 */
        rel: (k && k.sex === 'f') ? '女儿' : (k && k.sex === 'm') ? '儿子' : '子女',
        age: by != null ? Math.max(0, by) : null,
        love: Math.round((k && k.love != null) ? k.love : f.love)
      });
    });
    if (!members.length) {
      sh.body.appendChild(muted('还没有家庭成员。成家立业后这里会列出配偶与子女。'));
      return sh;
    }
    var wrap = h('div', 'ppl-list');
    members.forEach(function (m) {
      var row = h('div', 'ppl');
      row.appendChild(h('span', 'ppl-dot'));
      var mid = h('div', 'ppl-mid');
      mid.appendChild(h('b', null, m.name + (m.age != null ? '　' + m.age + ' 岁' : '')));
      mid.appendChild(h('span', null, m.rel));
      row.appendChild(mid);
      row.appendChild(h('span', 'ppl-rel', '好感 ' + m.love));
      wrap.appendChild(row);
    });
    sh.body.appendChild(wrap);
    var foot = muted('孩子出生年按档内记录推算；好感随家庭维护浮动。');
    foot.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.7;margin-top: var(--st-sp-8);color:var(--ink-3);';
    sh.body.appendChild(foot);
    return sh;
  }
  function loveBarBtn(love, onclick) {
    var b = h('md-list-item', 'love-btn');
    b.setAttribute('type', 'button');
    b.setAttribute('data-focus-key', 'family-love');
    var t = h('span', null, '感情 ' + love + ' / 100');
    t.setAttribute('slot', 'headline');
    var go = h('span', 'love-go', '维护 ›');
    go.setAttribute('slot', 'end');
    b.appendChild(t);
    b.appendChild(go);
    b.addEventListener('click', onclick);
    return b;
  }
  function familyCard() {
    var card = h('div', 'card');
    var hd = h('div', 'card-hd');
    hd.appendChild(h('h2', null, '家庭'));
    /* 用户 2026-11-18：成员角改成按钮，点开看全部家庭成员（配偶/孩子/年龄）。 */
    var mBtn = h('md-text-button', 'card-aside-btn', '成员 · 好感 ›');
    mBtn.addEventListener('click', function () { familyMembersModal(); });
    hd.appendChild(mBtn);
    card.appendChild(hd);
    var F = ST.svc.family;
    var f = F ? F.init(S) : null;
    if (!f) { card.appendChild(muted('家庭系统未接入。')); return card; }
    if (f.married && f.spouse) {
      card.appendChild(famMember(f.spouse.name, '配偶', Math.round(f.love)));
      /* 2026-11-18：孩子从 f.kidAt 读（旧 f.children 字段不存在，卡片从来不显示孩子）。
       * 详细成员（姓名+年龄）点右上「成员 · 好感」按钮看 familyMembersModal。 */
      (Array.isArray(f.kidAt) ? f.kidAt : []).forEach(function (k, i) {
        card.appendChild(famMember(k.name || ('子女' + (i + 1)), '子女',
          Math.round(k.love != null ? k.love : f.love)));
      });
      card.appendChild(loveBarBtn(Math.round(f.love), function () { openFamily(); }));
      /* 家庭助力不单开面板（用户 2026-11-14）：家业页家庭卡留一行乘数提示，
       * 实际作用点在晋升弹窗的「本次晋升机会」与折半入账后的属性面板。 */
      if (F.promoBonus) {
        var fb = F.promoBonus(S);
        var fbR = Math.round(fb * 1000) / 1000;
        if (fbR && fbR !== 1) {
          var fl = muted('家庭助力：晋升考量 ×' + fbR + '（对象的人脉/口碑/健康婚后计入晋升概率）。');
          fl.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.7;margin-top: var(--st-sp-8);color:var(--ink-3);';
          card.appendChild(fl);
        }
      }
    } else if (f.courting) {
      card.appendChild(muted('与 ' + f.courting.name + ' 接触中。'));
      card.appendChild(loveBarBtn(Math.round(f.love), function () { openFamily(); }));
    } else {
      card.appendChild(muted('还没有对象。认识人、处对象、成家立业，都从这里开始。'));
      /* 用户 2026-11-09：认识人随时可以（24 岁起）；只有玩家上回选了
       * 「这次都不合适」才冷却两年（family.js F.skip），不是默认两年一限。
       * 置灰时按原因给准确说明，不再笼统写「每两年一次」。 */
      var canMeet = F.canMeet ? !!F.canMeet(S) : true;
      var go = mkBtn('ghost', undefined, 'wide');
      if (canMeet) {
        go.textContent = '去认识人 ›';
        /* 必须包一层：直接传 openFamily 会把 MouseEvent 当 host 参数，见 openFamily 开头 */
        go.addEventListener('click', function () { openFamily(); });
      } else if (S.age < 24) {
        go.textContent = '去认识人（24 岁起）';
        go.setAttribute('disabled', '');
        go.setAttribute('aria-disabled', 'true');
        go.title = '24 岁起才有相亲机会；到岁数后这里会自动亮起。';
        go.style.opacity = '.45';
        go.style.cursor = 'not-allowed';
      } else {
        go.textContent = '去认识人（两年后再有新机会）';
        go.setAttribute('disabled', '');
        go.setAttribute('aria-disabled', 'true');
        go.title = '上回你说「这次都不合适」，两年后才会有人再来牵线。';
        go.style.opacity = '.45';
        go.style.cursor = 'not-allowed';
      }
      card.appendChild(go);
    }
    return card;
  }

  /* ---- 资产卡：现金 / 福利金 / 固定资产 / 股票 四格 ----
   * 用户 2026-11-10：公积金与年金合并称「福利金」，一格之内展示两项；
   * 点「福利金」进现金弹窗看逐项明细（点击必须有反应）。 */
  function assetBox(t, v, on) {
    /* 资产格：官方 md-list-item（名称进 headline 槽，数值进 supporting-text 槽，箭头进 end 槽）。 */
    var b = h('md-list-item', 'asset-box');
    b.setAttribute('type', 'button');
    b.setAttribute('data-focus-key', 'asset-' + t);
    var abT = h('span', 'ab-t', t);
    abT.setAttribute('slot', 'headline');
    b.appendChild(abT);
    var abSup = h('span', 'ab-sup');
    abSup.setAttribute('slot', 'supporting-text');
    /* v 可为字符串（单行）或数组（多行，逐项一行）——福利金格用两行：
     * 第一行「公积金：累计」、第二行「年金：累计」（用户 2026-11-11）。 */
    if (Array.isArray(v)) {
      v.forEach(function (line) { abSup.appendChild(h('span', 'ab-v', line)); });
    } else {
      abSup.appendChild(h('span', 'ab-v', v));
    }
    b.appendChild(abSup);
    var abGo = h('span', 'ab-go', '›');
    abGo.setAttribute('slot', 'end');
    b.appendChild(abGo);
    b.addEventListener('click', on);
    return b;
  }
  function infoBox(t, v) {
    var b = h('div', 'asset-box static');
    b.appendChild(h('span', 'ab-t', t));
    b.appendChild(h('span', 'ab-v', v));
    return b;
  }
  function assetCard() {
    var card = h('div', 'card');
    var A = ST.svc.asset;
    var d = A ? A.detail(S) : {};
    var a = A ? A.init(S) : {};
    var hd = h('div', 'card-hd');
    hd.appendChild(h('h2', null, '资产'));
    hd.appendChild(h('span', 'aside', '身家 ' + fmtMoney(d.total || 0)));
    card.appendChild(hd);
    var grid = h('div', 'asset2');
    grid.appendChild(assetBox('现金', fmtMoney(d.totalCash || 0), function () { openCashModal(); }));
    grid.appendChild(assetBox('福利金', [
      '公积金：' + fmtMoney(a.providentFund || 0),
      '年金：' + fmtMoney(a.annuity || 0)
    ], function () { openWelfareModal(); }));
    grid.appendChild(assetBox('固定资产',
      (d.house ? d.house.name : '无房') + ' · ' + (d.car ? d.car.name : '无车'),
      function () { openFixedAssetModal(); }));
    /* 四格一律包一层：直接传函数引用会把 PointerEvent 当第一个实参塞进回调 */
    grid.appendChild(assetBox('股票', '市值 ' + fmtMoney(d.stockVal || 0), function () { openStockModal(); }));
    card.appendChild(grid);
    return card;
  }

  /* 福利金弹窗（用户 2026-11-11）：标题「福利金」下两行（公积金 / 年金当前余额），
   * 其后两个框——框一「累计公积金 + 月公积金」，框二「累计年金 + 月年金」。
   * 月入账口径与 salary.js payMonth 一致：公积金 = 月薪×12%，年金 = 月薪×4%。 */
  function openWelfareModal() {
    var sh = sheet('福利金');
    var A = ST.svc.asset;
    var a = A ? A.init(S) : {};
    var mIncome = (ST.svc.salary && ST.svc.salary.monthly) ? ST.svc.salary.monthly(S) : 0;
    var mFund = Math.round(mIncome * 0.12);
    var mAnnuity = Math.round(mIncome * 0.04);
    /* 标题下两行：公积金 / 年金当前余额 */
    sh.body.appendChild(kv('公积金', fmtMoney(a.providentFund || 0)));
    sh.body.appendChild(kv('年金', fmtMoney(a.annuity || 0)));
    /* 框一：公积金（累计 + 月入账） */
    var sec1 = h('div', 'sec-t', '公积金');
    sec1.style.cssText = 'margin: var(--st-sp-12) 0 var(--st-sp-8);font-size: var(--md-sys-typescale-body-medium-size);font-weight:600;color:var(--gold);';
    sh.body.appendChild(sec1);
    var box1 = h('div', 'card');
    box1.style.cssText = 'margin: 0;padding: var(--st-sp-4) var(--st-sp-12);';
    box1.appendChild(kv('累计公积金', fmtMoney(a.providentFund || 0)));
    box1.appendChild(kv('月公积金', fmtMoney(mFund)));
    sh.body.appendChild(box1);
    /* 框二：年金（累计 + 月入账） */
    var sec2 = h('div', 'sec-t', '年金');
    sec2.style.cssText = 'margin: var(--st-sp-12) 0 var(--st-sp-8);font-size: var(--md-sys-typescale-body-medium-size);font-weight:600;color:var(--gold);';
    sh.body.appendChild(sec2);
    var box2 = h('div', 'card');
    box2.style.cssText = 'margin: 0;padding: var(--st-sp-4) var(--st-sp-12);';
    box2.appendChild(kv('累计年金', fmtMoney(a.annuity || 0)));
    box2.appendChild(kv('月年金', fmtMoney(mAnnuity)));
    sh.body.appendChild(box2);
    var note = muted('公积金与年金随每月发薪自动入账（12% / 4%），计入总资产；购房全款或首付优先使用公积金。年金保留在专项账户，退休时展示累计余额。');
    note.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-8);';
    sh.body.appendChild(note);
    return sh;
  }

  /* 处分记录弹窗（用户 2026-11-11）：晋升弹窗「处分冻结」行可点进入，
   * 列出全部处分（含已解除），每条显示档次/生效时间/解除时间/状态/备注。 */
  function openPunishSheet() {
    var sh = sheet('处分与审查记录');
    var PUN = ST.svc.punish;
    var recs = PUN ? (PUN.records ? PUN.records(S) : (S.punish || [])) : [];
    if (!recs.length) {
      sh.body.appendChild(muted('尚无处分记录。违反纪律时，按审查定档流程会在此留档。'));
    } else {
      var now = S.date.y;
      recs.slice().reverse().forEach(function (p) {
        var active = !p.released && now < p.endY;
        var row = h('div', 'card');
        row.style.cssText = 'margin: 0 0 var(--st-sp-8);padding: var(--st-sp-8) var(--st-sp-12);';
        var top = h('div', 'row-between');
        top.appendChild(h('b', null, p.name || '处分'));
        top.appendChild(h('span', 'badge ' + (active ? 'red' : 'blue'),
          p.endY == null ? '已终止职务' : active ? '处分期内' : '已解除'));
        row.appendChild(top);
        var info = h('div', 'muted');
        info.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.7;margin-top: var(--st-sp-8);';
        info.textContent = ymText({ y: p.y, m: p.m }) + '　处分期 ' + p.periodYears + ' 年' +
          (p.endY ? '　解除 ' + calYear(p.endY) + ' 年' : '　无处分期（撤职/开除）');
        row.appendChild(info);
        if (p.note) {
          var note = h('div', 'muted');
          note.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.6;margin-top: var(--st-sp-4);color:var(--ink-3);';
          note.textContent = p.note;
          row.appendChild(note);
        }
        sh.body.appendChild(row);
      });
    }
    var reviews = S.reviewLog || [];
    if (reviews.length) {
      sh.body.appendChild(h('h3', null, '审查记录'));
      reviews.slice().reverse().forEach(function (r) {
        var row = h('div', 'card');
        row.style.cssText = 'margin: 0 0 var(--st-sp-8);padding: var(--st-sp-8) var(--st-sp-12);';
        row.appendChild(h('b', null, r.outcome === 'none' ? '无处分' : r.name));
        row.appendChild(muted(ymText(r) + ' · ' + (r.kind === 'routine' ? '例行核查' :
          r.kind === 'implicate' ? '牵连核查' : '线索核查') + ' · ' + (r.attName || '')));
        if (r.note) row.appendChild(muted(r.note));
        sh.body.appendChild(row);
      });
    } else {
      sh.body.appendChild(muted('尚无审查记录。'));
    }
    var foot = muted('处分期内不得晋升、不得评优；记过 / 记大过只在处分当年封顶与不涨薪。');
    foot.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.7;margin-top: var(--st-sp-8);';
    sh.body.appendChild(foot);
    return sh;
  }

  /* 现金弹窗：顶栏总现金 → 月薪框（逐项）→ 支出框（逐项），分区不混排 */
  function openCashModal() {
    var sh = sheet('现金');
    var A = ST.svc.asset;
    var d = A ? A.detail(S) : {};
    /* 顶栏：总现金。违法所得的现金部分直接计入、能花，下面只标来源不另立账 */
    var tot = h('div', 'cash-total');
    tot.appendChild(h('span', 'ct-k', '总现金'));
    tot.appendChild(h('b', 'ct-v', fmtMoney(d.totalCash || 0)));
    sh.body.appendChild(tot);
    var ill = h('div', 'cash-illicit');
    ill.textContent = '其中违法所得 ' + fmtMoney(d.illegal || 0) + '（已计入总现金，可直接支用）';
    sh.body.appendChild(ill);
    /* 框一：月薪（逐项拆） */
    var sec1 = h('div', 'sec-t', '月薪');
    sec1.style.cssText = 'margin: var(--st-sp-12) 0 var(--st-sp-8);font-size: var(--md-sys-typescale-body-medium-size);font-weight:600;color:var(--gold);';
    sh.body.appendChild(sec1);
    var box1 = h('div', 'card');
    box1.style.cssText = 'margin: 0;padding: var(--st-sp-4) var(--st-sp-12);';
    var mIncome = (ST.svc.salary && ST.svc.salary.monthly) ? ST.svc.salary.monthly(S) : 0;
    box1.appendChild(kv('月薪', fmtMoney(mIncome)));
    if (ST.svc.salary && ST.svc.salary.yearEndSubsidy) {
      box1.appendChild(kv('年终补贴', fmtMoney(ST.svc.salary.yearEndSubsidy(S))));
    }
    /* 用户 2026-11-13：公积金/年金这里是**累计总额**，摆在「月薪」标题下会被
     * 误读成每月收入（图1 的 3.2 万 / 1.1 万其实是图2 福利金的累计值）。
     * 累计额与月入账只在「福利金」弹窗展示，这里不再重复。 */
    sh.body.appendChild(box1);
    /* 框二：支出（逐项拆） */
    var sec2 = h('div', 'sec-t', '支出');
    sec2.style.cssText = 'margin: var(--st-sp-12) 0 var(--st-sp-8);font-size: var(--md-sys-typescale-body-medium-size);font-weight:600;color:var(--gold);';
    sh.body.appendChild(sec2);
    var box2 = h('div', 'card');
    box2.style.cssText = 'margin: 0;padding: var(--st-sp-4) var(--st-sp-12);';
    var xs = (ST.svc.expense && ST.svc.expense.summary) ? ST.svc.expense.summary(S) : null;
    if (xs) {
      (xs.parts || []).forEach(function (p) {
        box2.appendChild(kv(p.name, '− ' + fmtMoney(p.amount)));
      });
      if (xs.due > 0) box2.appendChild(kv('房贷车贷月供', '− ' + fmtMoney(xs.due)));
      box2.appendChild(kv('每月结余', (xs.net >= 0 ? '+' : '− ') + fmtMoney(Math.abs(xs.net))));
    } else {
      box2.appendChild(kv('累计生活支出', fmtMoney(d.spent || 0)));
    }
    sh.body.appendChild(box2);
    var note = muted('工资与支出随每月结算自动入账；此处为当前在职口径。');
    note.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-8);';
    sh.body.appendChild(note);
    return sh;
  }

  /* ================= 固定资产：两格 + 购买弹窗（用户 2026-11-12 重设计） =================
   * 两格（房产 / 汽车）：
   *   未置办 → 格内右侧「购买 ›」；
   *   已置办 → 第一行左资产描述、右全款价格；第二行剩余月数与待还金额。
   * 点购买 → 第二层弹窗列出该类别三档，每档「全款购买」「分期购买」；
   * 全款按现金校验，不足显示「购买失败」；分期展开三个年限方案
   * （房 5/10/15、车 3/5/10），各显示首付与月供，点击即成交。
   */
  function openFixedAssetModal(initialNotice) {
    /* 只接受字符串提示；防止被直接当 click 回调时 PointerEvent 混进来 */
    if (typeof initialNotice !== 'string') initialNotice = '';
    var sh = sheet('固定资产');
    var A = ST.svc.asset;
    if (!A) { sh.body.appendChild(muted('资产系统未接入。')); return sh; }
    var notice = V.ui.feedback();
    V.ui.say(notice, initialNotice, 'success');

    function draw() {
      sh.body.textContent = '';
      sh.body.appendChild(notice);
      var d = A.detail(S);
      var grid = h('div', 'fa-grid');
      grid.appendChild(faCell('house', '房产', '名下无房', d));
      grid.appendChild(faCell('car', '汽车', '名下无车', d));
      sh.body.appendChild(grid);

      /* 违规资产：受贿直接送来的房/车，和正常资产记在同一本账，按行情估值计入身家。
       * 用户 2026-11-12：收的东西能用、能增值，年终财产来源说明才核得到。 */
      var isec = h('div', 'sec-t fa-illicit-title', '违规资产');
      isec.style.cssText = 'margin: var(--st-sp-12) 0 var(--st-sp-8);font-size: var(--md-sys-typescale-body-medium-size);font-weight:600;';
      if (d.illicitProps && d.illicitProps.length) sh.body.appendChild(isec);
      var ibox = h('div', 'card');
      ibox.style.cssText = 'margin: 0;padding: var(--st-sp-4) var(--st-sp-12);';
      if (d.illicitProps && d.illicitProps.length) {
        d.illicitProps.forEach(function (p, idx) {
          var row = h('div', 'fa-row');
          row.style.cssText = 'padding: var(--st-sp-4) 0;';
          row.appendChild(h('span', 'fa-t', (p.kind === 'house' ? '房产 · ' : '汽车 · ') + p.name));
          var right = h('div', 'fa-right');
          right.appendChild(h('span', 'fa-price', fmtMoney(p.value)));
          /* 变现：按当前估值换成现金，进未申报池，年终审查要说明 */
          var cv = h('md-outlined-button', 'opt-btn ghost fa-sell', '变现');
          cv.addEventListener('click', function () {
            var r = A.sellIllicitProp(S, idx);
            if (!r.ok) { V.ui.say(notice, r.msg); return; }
            onBought(r.msg);
          });
          right.appendChild(cv);
          row.appendChild(right);
          ibox.appendChild(row);
        });
        var ifn = muted('按当前行情估值，已计入身家；可变现，变现后要说明来路。');
        ifn.style.cssText = 'font-size: var(--md-sys-typescale-label-small-size);margin: var(--st-sp-2) 0 var(--st-sp-8);';
        ibox.appendChild(ifn);
      }
      if (d.illicitProps && d.illicitProps.length) sh.body.appendChild(ibox);
    }

    function faCell(kind, label, emptyTxt, d) {
      var cell = h('div', 'fa-cell');
      var def = kind === 'house' ? d.house : d.car;
      var row1 = h('div', 'fa-row');
      var main = h('div', 'fa-main');
      if (!def) {
        main.appendChild(h('span', 'fa-t', label));
        main.appendChild(h('span', 'fa-sub', emptyTxt));
        row1.appendChild(main);
        var buy = h('md-filled-button', 'opt-btn fa-buy', '购买 ›');
        buy.addEventListener('click', function () { openPurchaseSheet(kind, onBought); });
        row1.appendChild(buy);
        cell.appendChild(row1);
        return cell;
      }
      main.appendChild(h('span', 'fa-t', def.name));
      row1.appendChild(main);
      row1.appendChild(h('span', 'fa-price', fmtMoney(kind === 'house' ? d.houseVal : d.carVal)));
      cell.appendChild(row1);

      /* 剩余期限由「总期数 − 已还期数」推导：paidSum 为累计实付月供，
       * 末期可能不足一月供，故 round 后夹在 [0, months]；不改存档结构。 */
      var loan = (d.loans || []).filter(function (l) { return l.kind === kind && l.owed > 0; })[0];
      var row2 = h('div', 'fa-due');
      var dueTxt = h('span', 'fa-due-t');
      if (loan) {
        var paid = Math.min(loan.months || 0, Math.round((loan.paidSum || 0) / (loan.pay || 1)));
        var left = Math.max(0, (loan.months || 0) - paid);
        dueTxt.textContent = '还剩 ' + left + ' 个月 · 待还 ' + fmtMoney(loan.owed) +
          '（月供 ' + loan.pay + ' 元）';
      } else {
        dueTxt.textContent = '全款付清 · 无贷款';
      }
      row2.appendChild(dueTxt);
      /* 正常房/车也能变现；有未结清贷款时服务层会拒绝并给提示 */
      var sell = h('md-outlined-button', 'opt-btn ghost fa-sell', '出售');
      sell.addEventListener('click', function () {
        var r = A.sellProp(S, kind);
        if (!r.ok) { V.ui.say(notice, r.msg); return; }
        onBought(r.msg);
      });
      row2.appendChild(sell);
      cell.appendChild(row2);
      return cell;
    }

    function onBought(msg) {
      ST.rt.save.write(S);
      render();
      /* 浮层最多 2 层：若底下还压着别的弹窗，打开购买页时会把本弹窗挤掉。
       * 此时重开一个固定资产弹窗，保证成交结果一定看得见（2026-11-12 实测补）。 */
      if (!sh.mask || !sh.mask.parentNode) {
        openFixedAssetModal(msg);
        return;
      }
      draw();
      V.ui.say(notice, msg, 'success');
    }

    draw();
    return sh;
  }

  /* 购买弹窗（第二层）：三档候选，每档「全款购买」「分期购买」两个按钮 */
  function openPurchaseSheet(kind, onDone) {
    var A = ST.svc.asset;
    var sh = sheet(kind === 'house' ? '购房' : '购车');
    var notice = V.ui.feedback();
    function say(t) {
      V.ui.say(notice, t);
    }
    var tip = h('div', 'sd-tip');
    tip.textContent = (kind === 'house' ? '购房全款和首付优先使用公积金，其余从现金支付；' :
      '购车按现金余额校验（余额含违法所得）；') +
      '分期首付三成，选定年限后成交，每月发薪自动扣月供。';
    sh.body.appendChild(tip);
    sh.body.appendChild(notice);

    (ST.cfg.asset[kind] || []).forEach(function (def) {
      var priceWan = A.priceWanOf(S, kind, def);
      var card = h('div', 'card');
      card.style.cssText = 'margin: 0 0 var(--st-sp-8);padding: var(--st-sp-8) var(--st-sp-12);';
      var head = h('div', 'fa-row');
      var main = h('div', 'fa-main');
      main.appendChild(h('b', null, def.name));
      head.appendChild(main);
      head.appendChild(h('span', 'fa-price', priceWan + ' 万'));
      card.appendChild(head);
      var dd = h('div', 'muted');
      dd.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.6;margin-top: var(--st-sp-4);';
      dd.textContent = (def.desc || '') +
        (def.love ? '｜家里感情 +' + def.love : '') +
        (def.rep ? '｜口碑 +' + def.rep : '') +
        (def.risk ? '｜审查风险 +' + def.risk : '');
      card.appendChild(dd);

      var plans = h('div', 'fa-plans');
      plans.id = 'purchase-plans-' + kind + '-' + def.key;
      plans.style.display = 'none';
      A.loanYears(kind).forEach(function (y) {
        var q = A.quote(S, kind, def.key, y);
        if (!q) return;
        var b = h('md-outlined-button', 'opt-btn ghost fa-plan',
          y + ' 年 · 首付 ' + fmtMoney(q.down) + ' · 月供 ' + q.monthly + ' 元');
        b.addEventListener('click', function () {
          var chk = A.canBuy(S, kind, def.key, y);
          if (!chk.ok) { say('购买失败：' + chk.msg); return; }
          finish(A.buy(S, kind, def.key, y));
        });
        plans.appendChild(b);
      });

      var btns = h('div', 'sd-btns');
      btns.style.marginTop = 'var(--st-sp-8)';
      var full = h('md-filled-button', 'opt-btn', '全款购买');
      full.addEventListener('click', function () {
        var chk = A.canBuy(S, kind, def.key, 0);
        if (!chk.ok) { say('购买失败：' + chk.msg); return; }
        finish(A.buy(S, kind, def.key, 0));
      });
      btns.appendChild(full);
      var inst = h('md-outlined-button', 'opt-btn ghost', '分期购买');
      inst.setAttribute('aria-controls', plans.id);
      inst.setAttribute('aria-expanded', 'false');
      inst.addEventListener('click', function () {
        var open = plans.style.display !== 'none';
        plans.style.display = open ? 'none' : 'flex';
        inst.textContent = open ? '分期购买' : '收起方案';
        inst.setAttribute('aria-expanded', open ? 'false' : 'true');
      });
      btns.appendChild(inst);
      card.appendChild(btns);
      card.appendChild(plans);
      sh.body.appendChild(card);

      function finish(r) {
        if (!r.ok) { say('购买失败：' + (r.msg || '没买成。')); return; }
        ST.rt.save.write(S);
        sh.close();
        onDone(r.msg + (r.fromFund ? '，使用公积金 ' + fmtMoney(r.fromFund) : ''));
      }
    });
    return sh;
  }

  /* ---- 股票弹窗（用户 2026-11-12：只展示股票，买房买车移回固定资产） ----
   * 每只票：现价 + 成本，下面「买入」「卖出」两个按钮。
   * 未持仓 → 卖出置灰；持仓 → 卖出按钮直接显示现价值（就地刷新后生效）。 */
  function openStockModal() {
    var sh = sheet('股票');
    var A = ST.svc.asset;
    if (!A) { sh.body.appendChild(muted('资产系统未接入。')); return sh; }
    var notice = V.ui.feedback();

    function done(msg) {
      ST.rt.save.write(S);
      render();
      draw();                       /* 就地刷新：买入后卖出按钮立刻显示现值 */
      V.ui.say(notice, msg, 'success');
    }
    function draw() {
      sh.body.textContent = '';
      /* 2026-12-15 用户拍板：常驻提示收进标题旁问号，悬停/点按展开（卡内四行压两行的配套） */
      var hd = h('div', 'sd-head');
      hd.appendChild(h('span', 'sd-head-t', '股票'));
      var q = h('button', 'sd-help', '?');
      q.setAttribute('type', 'button');
      q.setAttribute('aria-label', '交易规则说明');
      var help = h('div', 'sd-help-pop', '买入固定 5 手（5000 股），按钮上是实时总价；余额已含违法所得。卖出为全部持仓。');
      help.style.display = 'none';
      function toggleHelp() {
        var open = help.style.display !== 'none';
        help.style.display = open ? 'none' : '';
        q.setAttribute('aria-expanded', open ? 'false' : 'true');
      }
      q.addEventListener('click', toggleHelp);
      q.addEventListener('mouseenter', function () { help.style.display = ''; });
      q.addEventListener('mouseleave', function () {
        if (q.getAttribute('aria-expanded') !== 'true') help.style.display = 'none';
      });
      hd.appendChild(q);
      sh.body.appendChild(hd);
      sh.body.appendChild(help);
      sh.body.appendChild(notice);
      /* 违法股票：受贿送来的代持股票，真资产、随行情增值、计入身家（只报总额） */
      var iv = A.detail(S);
      var illSt = h('div', 'sd-illicit');
      illSt.appendChild(h('span', null, '违法股票：总额 ' + fmtMoney(iv.illicitStock || 0) + '（随行情估值，已计入身家）'));
      if (iv.illicitStock > 0) {
        var cvs = h('md-outlined-button', 'opt-btn ghost sd-sell', '变现');
        cvs.addEventListener('click', function () {
          var r = A.sellIllicitStock(S);
          if (!r.ok) { V.ui.say(notice, r.msg); return; }
          done(r.msg);
        });
        illSt.appendChild(cvs);
      }
      if (iv.illicitStock > 0) sh.body.appendChild(illSt);
      var grid = h('div', 'sd-grid');
      A.market(S).forEach(function (m) {
        var c = h('div', 'sd-cell stock');
        /* 2026-12-15 用户拍板：卡内四行压两行——第一行「名称代码 + 现价涨跌 + 浮盈/浮亏」，
         * 第二行小字「成本 · 持有手数」（无持仓显示「尚未买入」）。 */
        var row1 = h('div', 'sd-row1');
        row1.appendChild(h('span', 'sd-t', m.name + ' ' + m.code));
        var chg = h('span', 'sd-v', '');
        chg.style.color = m.chg > 0 ? 'var(--red)' : (m.chg < 0 ? 'var(--gold)' : 'var(--ink-3)');
        chg.textContent = (m.chg > 0 ? '▲ ' : (m.chg < 0 ? '▼ ' : '· ')) + m.price.toFixed(2) + ' 元';
        row1.appendChild(chg);
        if (m.qty) {
          var profit = m.value - m.cost;
          var pnl = h('span', 'sd-cost' + (profit > 0 ? ' gain' : (profit < 0 ? ' loss' : '')));
          pnl.textContent = profit > 0 ? '浮盈 +' + fmtMoney(profit)
            : (profit < 0 ? '浮亏 −' + fmtMoney(-profit) : '不赚不亏');
          row1.appendChild(pnl);
        }
        c.appendChild(row1);
        if (m.qty) {
          /* 用户 2026-11-12：这里说的「成本」是买入时实付的总金额，不是每股均价 */
          c.appendChild(h('span', 'sd-cost',
            '成本 ' + fmtMoney(m.cost) + ' · 持有 ' + (m.qty / 1000) + ' 手'));
        } else {
          c.appendChild(h('span', 'sd-cost', '尚未买入'));
        }

        var btns = h('div', 'sd-btns');
        /* 买入 5 手，按钮直接标出按当前价算的实时总价；点击时再核一次余额 */
        var lot = (ST.cfg.asset && ST.cfg.asset.stock && ST.cfg.asset.stock.lot) || 1000;
        var need = Math.round(m.price * lot * 5);
        var bb = h('md-filled-button', 'opt-btn sd-buy', '买入 5 手（' + fmtMoney(need) + '）');
        bb.addEventListener('click', function () {
          var have = A.totalCash(S);
          if (have < need) {
            V.ui.say(notice, '余额不足：买入 5 手需 ' + fmtMoney(need) +
              '，当前余额 ' + fmtMoney(have) + '。');
            return;
          }
          var r = A.buyStock(S, m.code, 5);
          if (!r.ok) { V.ui.say(notice, '余额不足：' + (r.msg || '没买成。')); return; }
          done('买进' + m.name + '五手，花 ' + fmtMoney(r.cost) + '。');
        });
        btns.appendChild(bb);
        var sb = h('md-outlined-button', 'opt-btn ghost' + (m.qty ? '' : ' off'),
          m.qty ? ('卖出 ' + fmtMoney(m.value)) : '卖出');
        if (m.qty) {
          sb.addEventListener('click', function () {
            var r = A.sellStock(S, m.code, m.qty / 1000);
            if (!r.ok) { V.ui.say(notice, r.msg || '没卖成。'); return; }
            done('卖出' + m.name + '，得款 ' + fmtMoney(r.gross || 0) +
              '（' + ((r.profit || 0) >= 0 ? '赚' : '亏') + fmtMoney(Math.abs(r.profit || 0)) + '）。');
          });
        } else {
          sb.setAttribute('disabled', '');
          sb.setAttribute('aria-disabled', 'true');
        }
        btns.appendChild(sb);
        c.appendChild(btns);
        grid.appendChild(c);
      });
      sh.body.appendChild(grid);
    }
    draw();
    return sh;
  }

  /* ---- 地方 & 部门 & 项目卡：三条横条，点击展开（副科级解锁） ----
   * 用户 2026-11-09：没到条件各留一条横条；到条件后地方展开 GDP/财政收入/人口/宜居
   * 四格（同资产卡 2×2 口径），部门展开 预算/编制/项目数/年终补贴，项目展开列表、
   * 点具体一条再看时间线。 */
  function truncTxt(s, n) { s = String(s || ''); return s.length > n ? s.slice(0, n) + '…' : s; }
  function cell4(items) {
    var grid = h('div', 'asset2');
    items.forEach(function (it) { grid.appendChild(infoBox(it[0], it[1])); });
    return grid;
  }
  function stripRow(label, tip, canOpen, onOpen) {
    var wrap = h('div', 'ld-sec');
    var btn = sumLine(label, tip, !canOpen);
    btn.disabled = !canOpen;
    btn.setAttribute('aria-disabled', canOpen ? 'false' : 'true');
    var pane = h('div', 'ld-pane');
    pane.id = 'governance-' + label.split(' · ')[0];
    btn.setAttribute('aria-controls', pane.id);
    if (canOpen) btn.setAttribute('aria-expanded', 'false');
    pane.style.display = 'none';
    if (canOpen) {
      var openFlag = false;
      btn.addEventListener('click', function () {
        openFlag = !openFlag;
        if (openFlag && !pane.childNodes.length) onOpen(pane);
        pane.style.display = openFlag ? '' : 'none';
        btn.classList.toggle('on', openFlag);
        btn.setAttribute('aria-expanded', openFlag ? 'true' : 'false');
      });
    }
    wrap.appendChild(btn);
    wrap.appendChild(pane);
    return wrap;
  }
  function localDeptCard() {
    var card = h('div', 'card');
    var hd = h('div', 'card-hd');
    hd.appendChild(h('h2', null, '项目 · 部门 · 地方'));
    /* 未解锁才提示；解锁后各行自带「展开 ›」，头部再挂一份就是重复（2026-12-12 UI 整理） */
    if ((S.lv || 0) < 3) hd.appendChild(h('span', 'aside', '副科级解锁'));
    card.appendChild(hd);

    var PP = ST.svc.postpath;
    var flavor = '';
    if (PP && PP.placeFlavor) {
      try { flavor = PP.placeFlavor(S) || ''; } catch (e) { flavor = ''; }
    }
    var unlocked = (S.lv || 0) >= 3;   /* 13+1 新建制：副科级 = lv3（2026-12-12 修） */
    var PP0 = ST.svc.postpath;
    var place = (S.post && S.post.place) || (PP0 && PP0.placePath ? PP0.placePath(S) : '');
    var dept = (S.post && S.post.deptName) || '';
    var projects = coreProjects();
    var activeN = projects.filter(function (p) {
      return p.status === 'active' || p.status === 'operating';
    }).length;
    var pjTip = unlocked ? (projects.length ? '在手 ' + activeN + ' 项 · 共 ' + projects.length + ' 项 ›' : '暂无项目') : '副科级解锁';
    var rowProj = stripRow('项目', pjTip, unlocked && projects.length > 0, function (pane) {
      projects.forEach(function (pr) {
        var rowW = h('div', 'pj-sec');
        var row = h('md-list-item', 'pj-row');
        row.setAttribute('type', 'button');
        var pjName = h('b', null, pr.name);
        pjName.setAttribute('slot', 'headline');
        row.appendChild(pjName);
        var pjSt = h('span', 'pj-st', projectStatusText(pr));
        pjSt.setAttribute('slot', 'end');
        row.appendChild(pjSt);
        var tl = h('div', 'pj-tl');
        tl.style.display = 'none';
        var open2 = false;
        row.addEventListener('click', function () {
          open2 = !open2;
          if (open2 && !tl.childNodes.length) {
            tl.appendChild(h('div', 'pj-tl-row',
              '质量 ' + Math.round(pr.quality || 0) + ' · 支持 ' + Math.round(pr.support || 0) +
              ' · 债务 ' + Math.round(pr.debt || 0) + ' · 风险 ' + Math.round(pr.risk || 0)));
            tl.appendChild(h('div', 'pj-tl-row',
              '责任份额 ' + Math.round((pr.responsibility || 0) * 100) +
              '% · 已结算政绩 ' + (Math.round((pr.achievementCredited || 0) * 10) / 10)));
            tl.appendChild(h('div', 'pj-tl-row cur',
              pr.status === 'operating' ? '已建成运营，政绩按运营核验分期入账'
              : pr.status === 'failed' ? '已烂尾，政绩已追扣'
              : '推进靠每月事项处置，建成核验后才结算政绩'));
          }
          tl.style.display = open2 ? '' : 'none';
          row.classList.toggle('on', open2);
          row.setAttribute('aria-expanded', open2 ? 'true' : 'false');
        });
        rowW.appendChild(row);
        rowW.appendChild(tl);
        pane.appendChild(rowW);
      });
    });

    /* —— 部门条：展开 预算 / 编制 / 项目数 / 年终补贴 —— */
    var rowDept = stripRow(
      '部门' + (dept ? ' · ' + dept : ''),
      unlocked ? '展开 ›' : '副科级解锁',
      unlocked,
      function (pane) {
        /* 部门预算 = 辖区财力 × 条线常规占比（P0163 口径），不再直接用县级总财力。
         * 县委办/办公室这类综合部门按「政府综合」小占比（1~2%）计。 */
        var countyBud = (S.panels && typeof S.panels.budget === 'number') ? S.panels.budget : 0;
        var P0 = ST.cfg.panel, LO0 = P0 && P0.lineOverride;
        var ln = deptLineName();
        var generic0 = !ln || ln === '__dept';
        var sh0 = (!generic0 && LO0 && LO0.lineShare) ? LO0.lineShare[ln] : null;
        var shareRange0 = sh0 && sh0.length === 2 ? sh0 : generic0 ? [1, 2] : [1.5, 2.5];
        var budget = countyBud > 0 ? shareRange0.map(function (pct) {
          return (countyBud * pct / 100).toFixed(2);
        }).join('–') + ' 亿元' : '—';
        /* 编制：按辖区层级给基数区间，再按部门类型修正（2026-11-20 用户实测
         * 「市发改委编制还没有县委办多」——纯哈希不分层级与部门体量，会倒挂）。
         * 口径：部委机关数百人、省厅上百、市局几十、县局十几到几十、乡镇含站所；
         * 党委办/政府办等综合小机关 ×0.45，公安 ×2.4（编制大局），
         * 发改/财政/自然资源/住建/交通等政府大头 ×1.35。 */
        var band0 = (S.post && S.post.band) || 'county';
        var B0 = { central: [250, 700], province: [70, 180], city: [40, 110],
          county: [16, 55], town: [25, 65] }[band0] || [20, 60];
        function staffOf(d) {
          var v = B0[0] + h32(d + '|staff') % (B0[1] - B0[0]);
          if (/县委办|市委办|省委办|委办|办公室|政研室|机关事务|机关委员会|编办|老干/.test(d)) v = Math.round(v * 0.45);
          else if (/公安/.test(d)) v = Math.round(v * 2.4);
          else if (/发展和改革|发展改革|财政|自然资源|交通运输|住房和城乡建设|住房保障|农业农村|水利/.test(d)) v = Math.round(v * 1.35);
          return v;
        }
        var staff = dept ? staffOf(dept) : null;
        /* 项目数按**归属部门**统计（项目跟部门不跟人）——旧档项目无 deptName
         * 字段时回落按条线匹配（本部门条线的事件起的项目算本部门）。 */
        var deptProjN = projects.filter(function (p) {
          return p.status === 'active' || p.status === 'operating';
        }).length;
        var duty = dutyStatsCore();
        pane.appendChild(cell4([
          ['预算参考区间', budget],
          ['机关规模参考', staff != null ? staff + ' 人' : '—'],
          ['项目数量', deptProjN + ' 项'],
          ['本年已办', duty ? duty.yearHandled + ' 件' : '—']
        ]));
        if (duty) pane.appendChild(muted('本年办理 ' + duty.yearHandled + ' 件（亲自处置 ' +
          duty.yearPersonal + ' 件、绩效记账 ' + duty.yearPerf + ' 件），累计办结 ' + duty.closedTotal + ' 件。'));
        pane.appendChild(muted('预算与机关规模为背景参考；办理记录和在手项目按新核心真账统计。'));
      });

    /* —— 地方条：风土是地方特点的概括，并入本条（用户 2026-11-11）：
     *   风土无论级别都可见——折叠态摘要直接露风土（截断 14 字），lv0 也能展开看风土全文；
     *   展开后面板标题「地方风土」+ 风土全文常显，其下 GDP / 财政收入 / 人口 / 宜居
     *   四个具体指标才门控到副科级。—— */
    var rowPlace = stripRow(
      '地方' + (place ? ' · ' + place : ''),
      truncTxt(flavor, 14) || (unlocked ? '展开 ›' : '查看风土 ›'),
      true,
      function (pane) {
        var flTitle = h('div', 'ld-sec-t', '地方风土');
        pane.appendChild(flTitle);
        if (flavor) {
          var flTxt = h('div', 'ld-flavor', flavor);
          pane.appendChild(flTxt);
        }
        if (!unlocked) {
          var lk = muted('地方详情（经济 / 财政 / 人口 / 宜居）副科级解锁——到副局长、副乡镇长这一档，看得见这盘账。');
          lk.style.cssText = 'font-size: var(--md-sys-typescale-label-small-size);margin-top: var(--st-sp-8);line-height:1.6;';
          pane.appendChild(lk);
          return;
        }
        var g = (S.panels && typeof S.panels.gdp === 'number') ? Math.round(S.panels.gdp) : null;
        var f = (S.panels && typeof S.panels.budget === 'number') ? Math.round(S.panels.budget) : null;
        /* 人口：优先取面板真值（万人，随层级量级），缺省再按辖区名确定性派生 */
        var pop = (S.panels && typeof S.panels.pop === 'number') ? Math.round(S.panels.pop)
          : (place ? (30 + h32(place + '|pop') % 70) : null);
        /* 宜居程度：用环境指数（0–100） */
        var liv = (S.panels && typeof S.panels.env === 'number') ? Math.round(S.panels.env)
          : (place ? (40 + h32(place + '|liv') % 55) : null);
        pane.appendChild(cell4([
          ['GDP', g != null ? g + ' 亿' : '—'],
          ['财政收入', f != null ? f + ' 亿' : '—'],
          ['人口', pop != null ? pop + ' 万' : '—'],
          ['宜居程度', liv != null ? String(liv) : '—']
        ]));
        var note = muted('GDP / 财政为辖区背景盘（亿元），不随每月处置逐项变动；人口为万人，宜居为环境指数 0–100。你的账在五本账与项目里。');
        note.style.cssText = 'font-size: var(--md-sys-typescale-label-small-size);margin-top: var(--st-sp-8);line-height:1.6;';
        pane.appendChild(note);
      });

    /* 政府副职（副县长等）与政府主官正职（县长/市长/省长/镇长/总理/政务委员）
     * 都不隶属某个部门（挂本级政府），部门条不展示——部门条的预算/编制是
     * 部门口径，与地方条的辖区指标区分开（用户 2026-11-16）。
     * 局长/厅长/部长是部门主官，不在其列；复合头衔（副县长兼公安局长）全串
     * 匹配不命中，照常显示。存量档读档渲染一并生效。 */
    var bareT = String((S.post && (S.post.title || S.post.base)) || '');
    var hideDeptRow = isPartyOrganPost() ||      /* 党委机关本身无部门预算口径（用户 2026-11-18） */
      /^(?:县长|市长|省长|总理|镇长|政务委员)$/.test(bareT) ||
      !!(ST.cfg.posts && ST.cfg.posts.GOV_DEPUTY && ST.cfg.posts.GOV_DEPUTY.test(bareT));

    /* 用户 2026-12-12 UI 整理：三条横行连排，履职统计垫底——原先统计卡插在
     * 部门行和地方行中间，锁定态下三个 0 值卡把行序拦腰截断，观感又空又断。 */
    card.appendChild(rowProj);
    if (!hideDeptRow) card.appendChild(rowDept);
    card.appendChild(rowPlace);
    var dutyCore = dutyStatsCore();
    if ((hideDeptRow || S.lv < 3) && dutyCore) {
      var stats = dutyCore;
      var duties = h('div', 'duty-stats');
      [['本年已办', stats.yearHandled], ['亲自处置', stats.yearPersonal], ['累计办结', stats.closedTotal]].forEach(function (pair) {
        var stat = h('div', 'duty-stat');
        stat.appendChild(h('b', null, String(pair[1])));
        stat.appendChild(h('span', null, pair[0]));
        duties.appendChild(stat);
      });
      card.appendChild(duties);
      card.appendChild(h('div', 'duty-note', '履职按新核心办理账统计；项目成果在建成、运营核验后结算政绩。'));
    }

    return card;
  }

  /* 环境音弹窗：开关 + 切换背景音（底部栏与设置弹窗共用） */
  function openAmbientSheet() {
    var sh = sheet('环境音');
    var AMB = ST.view.amb;
    /* 环境音开关行：官方 md-list-item（标题进 headline 槽，状态进 end 槽）。 */
    var onoff = h('md-list-item', 'set-row');
    onoff.setAttribute('type', 'button');
    var onoffLb = h('b', null, '环境音');
    onoffLb.setAttribute('slot', 'headline');
    var onoffD = h('span', 'set-d', '');
    onoffD.setAttribute('slot', 'end');
    onoff.appendChild(onoffLb);
    onoff.appendChild(onoffD);
    function ambRefresh() {
      var on = AMB && AMB.isOn();
      onoffD.textContent = on ? ('已开 · ' + AMB.name()) : '已关';
      cycle.textContent = on ? '切换背景音' : '开启后可切换';
    }
    var cycle = mkBtn('ghost', '切换下一首', 'wide');
    cycle.addEventListener('click', function () {
      if (!AMB) return;
      if (!AMB.isOn()) AMB.toggle(true);
      AMB.cycle();                      /* 下一首 + 当场三粒确认音 */
      ambRefresh();
      if (ST.view.toast) ST.view.toast('已切换：' + AMB.name());
    });
    ambRefresh();
    onoff.addEventListener('click', function () {
      if (!AMB) return;
      AMB.toggle();
      ambRefresh();
    });
    sh.body.appendChild(onoff);
    sh.body.appendChild(cycle);
    /* 音量三档：低 / 中（默认）/ 高 */
    var volRow = h('div', 'vol-row');
    volRow.appendChild(h('span', 'vol-k', '音量'));
    ['低', '中', '高'].forEach(function (nm, i) {
      /* 音量三档是单选一组：官方 md-filter-chip。 */
      var b = h('md-filter-chip', 'chip vol-chip', nm);
      function paint() { b.classList.toggle('on', !!AMB && AMB.getVol() === i); b.selected = !!AMB && AMB.getVol() === i; }
      paint();
      b.addEventListener('click', function () {
        if (!AMB) return;
        AMB.setVol(i);
        Array.prototype.forEach.call(volRow.querySelectorAll('.vol-chip'), function (x, j) {
          x.classList.toggle('on', j === i);
          x.selected = j === i;
        });
      });
      volRow.appendChild(b);
    });
    sh.body.appendChild(volRow);
    var note = muted('5 首真实背景音乐（随包分发，出处见包内 CREDITS）：' +
      '旧梦 / 静思 · 一 / 静思 · 二 / 沉思 / 琴屿，循环播放。' +
      '开启后每 3 个游戏月自动轮换下一首；点「切换下一首」手动换，立即听到新曲目。');
    note.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-8);line-height:1.7;';
    sh.body.appendChild(note);
    return sh;
  }

  /* ---- 右上角设置按钮 + 设置弹窗（重开 / 存档 / 自检 / 环境音），不随页签切换 ---- */
  function settingsBtn() {
    /* 官方 md-icon-button：自带 40px 容器、状态层与焦点环，图标走 md-icon。 */
    var b = h('md-icon-button', 'settings-btn');
    b.setAttribute('aria-label', '设置');
    b.setAttribute('data-focus-key', 'settings');
    var ic = h('md-icon');
    ic.innerHTML = ico('settings');
    b.appendChild(ic);
    b.addEventListener('click', settingsSheet);
    return b;
  }
  /* 顶部固定栏（2026-11-16 用户反馈：设置按钮悬浮在右上角会遮住卡片内容，
   * 例如家业页家庭卡的「成员」行）。改为单独起一栏：标题在左、设置按钮在右，
   * #app 顶部让出顶栏高度，任何页面内容都不会再被按钮压住。 */
  function topBar() {
    var bar = h('div', 'app-topbar');
    var inn = h('div', 'app-topbar-in');
    var brand = h('div', 'app-brand');
    var mark = h('img', 'brand-icon');
    mark.src = 'assets/branding/app-icon.png';
    mark.alt = '';
    mark.width = 36; mark.height = 36;
    brand.appendChild(mark);
    brand.appendChild(h('span', 'app-topbar-t', '仕途人生'));
    inn.appendChild(brand);
    var right = h('div', 'topbar-right');
    right.appendChild(h('span', 'app-date', ymText(S.date)));
    right.appendChild(settingsBtn());
    inn.appendChild(right);
    bar.appendChild(inn);
    var skip = h('a', 'skip-link', '跳到当前内容');
    skip.href = '#workspace-main';
    skip.addEventListener('click', function (e) {
      e.preventDefault();
      var main = document.getElementById('workspace-main');
      if (main) main.focus({ preventScroll: true });
    });
    bar.insertBefore(skip, inn);
    return bar;
  }
  /* ---------------- 外观（明暗）偏好 ----------------
   * theme.css 已备好明暗两套令牌：:root[data-theme="dark"]，以及
   * @media (prefers-color-scheme: dark) 下的 :root:not([data-theme="light"])。
   * 这里只把用户选择写进 data-theme 并持久化（走存储垫片，原生端同样生效）；
   * 缺省「跟随系统」= 不写 data-theme，交给 prefers-color-scheme。 */
  var THEME_KEY = 'st.ui.theme';
  var THEME_MODES = ['auto', 'light', 'dark'];
  var THEME_NAME = { auto: '跟随系统', light: '浅色', dark: '深色' };
  function themeGet() {
    try {
      var v = window.localStorage.getItem(THEME_KEY);
      return THEME_MODES.indexOf(v) >= 0 ? v : 'auto';
    } catch (e) { return 'auto'; }
  }
  function syncThemeColor() {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) return;
    var v = '';
    try { v = getComputedStyle(document.documentElement).getPropertyValue('--paper').trim(); } catch (e) {}
    meta.setAttribute('content', /^#[0-9a-fA-F]{3,8}$/.test(v) ? v : '#F8F6F1');
  }
  function themeApply(mode) {
    var el = document.documentElement;
    if (mode === 'auto') el.removeAttribute('data-theme');
    else el.setAttribute('data-theme', mode);
    syncThemeColor();
  }
  function themeSet(mode) {
    try { window.localStorage.setItem(THEME_KEY, mode); } catch (e) {}
    themeApply(mode);
  }

  function settingsSheet() {
    var sh = sheet('设置');
    function setRow(label, desc, on) {
      /* 设置行：官方 md-list-item（标题进 headline 槽，右侧说明进 end 槽）。 */
      var b = h('md-list-item', 'set-row');
      b.setAttribute('type', 'button');
      var lb = h('b', null, label);
      lb.setAttribute('slot', 'headline');
      b.appendChild(lb);
      if (desc) {
        var d = h('span', 'set-d', desc);
        d.setAttribute('slot', 'end');
        b.appendChild(d);
      }
      b.addEventListener('click', on);
      sh.body.appendChild(b);
      return b;
    }
    setRow('存档 / 读档', '槽位管理', function () { sh.close(); openSave(); });
    setRow('完整日志', '最近的操作与通知', function () { sh.close(); openLogFull(); });
    setRow('配置自检', '检查游戏配置', openCfg);
    /* 环境音：进独立弹窗做开关与切换 */
    setRow('环境音', '开关 · 切换背景音', function () { sh.close(); openAmbientSheet(); });
    /* 外观：点按在 跟随系统 / 浅色 / 深色 之间轮换，当前值写在描述里 */
    var themeRow = setRow('外观', '', function () {
      themeSet(THEME_MODES[(THEME_MODES.indexOf(themeGet()) + 1) % THEME_MODES.length]);
      paintTheme();
    });
    function paintTheme() {
      var d = themeRow.querySelector('.set-d');
      if (d) d.textContent = '当前：' + THEME_NAME[themeGet()] + ' · 点按切换';
    }
    paintTheme();
    setRow('重开一局', '当前进度会丢失', doReset).classList.add('danger-row');
    return sh;
  }

  /* ---------------- 渲染 ---------------- */
  function render(opts) {
    if (!root) return;
    opts = opts || {};
    var oldScroller = root.querySelector('.workspace-content');
    if (oldScroller) pageScroll[curTab()] = oldScroller.scrollTop;
    clear(root);
    /* 事件办结等高频刷新不带入场动画（用户 2026-11-09：频繁整屏闪烁观感差）；
     * 进入下月 / 切页签等低频动作保留动画。 */
    root.classList.toggle('no-anim', opts.animate === false);
    applySeason();
    ensureOfferClick();   /* 绑定「主屏任意位置重拉择岗」一次（幂等） */

    /* Keep the block/column contract for partial updates. CSS flattens columns
     * into a shared work area; both screen sizes show only the selected page. */
    var colL = h('div', 'col col-l');
    var colC = h('div', 'col col-c');
    var colR = h('div', 'col col-r');
    root.appendChild(sidebar());
    var main = h('main', 'workspace');
    main.id = 'workspace-main';
    main.tabIndex = -1;
    main.setAttribute('aria-label', '当前工作区');
    main.appendChild(workspaceHead());
    var content = h('div', 'workspace-content');
    content.appendChild(colL);
    content.appendChild(colC);
    content.appendChild(colR);
    main.appendChild(content);
    root.appendChild(main);

    /* 性能（2026-12-20 UI复查）：只建当前页的块。旧版每次 render
     * 把四页 11 块全建（事件卡还要全量 instances），隐藏页白耗
     * DOM 与计算；切页时 setTab 触发 render 建目标页。 */
    var curPage = curTab();
    function put(node, blk, page, col) {
      if (typeof node === 'function') {
        if (page !== curPage) return null;
        node = node();
      } else if (page !== curPage) return node;
      node.classList.add('blk');
      node.setAttribute('data-blk', blk);
      node.setAttribute('data-page', page);
      col.appendChild(node);
      return node;
    }

    /* 个人页：我是谁 · 任期 · 档案(履历/任命) · 自身状态。
     * 家庭助力不再单开面板（用户 2026-11-14）：数值已折进属性面板，
     * 乘数在晋升弹窗的「本次晋升机会」里体现，家业页家庭卡留一行提示。 */
    put(hero, 'hero', 'home', colL);
    put(promoBar, 'promo', 'home', colL);
    put(archiveCard, 'archive', 'home', colL);
    put(statusCard, 'status', 'home', colL);

    /* 事件页：本月要办的事（后果不再在底部刷日志，完整日志收进设置菜单） */
    var chairCard = curPage === 'home' ? chairTermCard() : null;
    if (chairCard && curPage === 'home') put(chairCard, 'chair-term', 'home', colL);
    put(eventCard, 'events', 'events', colC);
    if (S.over) put(endingCard, 'ending', 'events', colC);

    /* 家业页：家庭 + 资产（2×2） */
    put(familyCard, 'family', 'estate', colR);
    put(assetCard, 'assets', 'estate', colR);

    /* 治理页：考核（顶部） + 项目/部门/地方（副科级解锁，纯展示） */
    put(perfCard, 'perf', 'local', colL);
    put(localDeptCard, 'local', 'local', colR);

    /* body 级部件：首次创建、之后原地更新（触控流畅度，见 ensureBodyParts 注释） */
    ensureBodyParts();

    if (!document.body.getAttribute('data-tab')) document.body.setAttribute('data-tab', 'home');
    updateWorkspace();
    content.scrollTop = pageScroll[curTab()] || 0;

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
    tip.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.8;margin: var(--st-sp-2) 0 var(--st-sp-8);';
    tip.textContent = '先定姓，再写名。名可以自己填（一或两个字），留空就按本局种子随机取一个。';
    sh.body.appendChild(tip);

    var lab1 = h('div', 'namelab', '姓氏');
    sh.body.appendChild(lab1);
    var chips = h('div', 'name-chips');
    chips.setAttribute('role', 'group');
    chips.setAttribute('aria-label', '选择姓氏');
    surnames.forEach(function (sn) {
      /* 姓氏单选：官方 md-filter-chip（选中态由组件自带）。 */
      var c = h('md-filter-chip', 'name-chip' + (sn === pick ? ' on' : ''), sn);
      c.selected = (sn === pick);
      c.addEventListener('click', function () {
        pick = sn;
        Array.prototype.forEach.call(chips.children, function (x) {
          x.classList.remove('on'); x.selected = false;
        });
        c.classList.add('on');
        c.selected = true;
      });
      chips.appendChild(c);
    });
    sh.body.appendChild(chips);

    var lab2 = h('label', 'namelab', '名字');
    lab2.htmlFor = 'given-name';
    sh.body.appendChild(lab2);
    var wrap = h('div', 'name-row');
    var sur = h('span', 'name-sur', pick);
    var inp = h('input', 'name-input');
    inp.id = 'given-name';
    inp.type = 'text';
    inp.maxLength = 2;
    inp.placeholder = '留空随机';
    /* 名不预填随机值：留空即随机，玩家看得见「这是我自己输入的」与「随机给的」的区别。
     * 之前把 newRun 里的随机名直接塞进输入框，玩家看到的永远是随机名 → 「目前只有随机」。 */
    inp.value = '';
    wrap.appendChild(sur);
    wrap.appendChild(inp);
    var dice = h('md-outlined-button', 'name-dice', '随机');
    wrap.appendChild(dice);
    sh.body.appendChild(wrap);

    var education = null;
    if (S.stats && S.stats.months === 0 && S.entry && !S.entry.accepted) {
      var edLabel = h('label', 'namelab', '入职学历');
      edLabel.htmlFor = 'entry-education';
      sh.body.appendChild(edLabel);
      education = h('select', 'name-input');
      education.id = 'entry-education';
      [['bachelor','本科 · 22岁 · 科员'], ['master','硕士 · 24岁 · 四级主任科员'],
        ['doctor','博士 · 27岁 · 二级主任科员']].forEach(function (row) {
        var option = h('option', null, row[1]);
        option.value = row[0];
        education.appendChild(option);
      });
      education.value = S.education || 'bachelor';
      sh.body.appendChild(education);
      var edHelp = h('div', 'muted');
      edHelp.id = 'entry-education-help';
      edHelp.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.8;margin: var(--st-sp-8) 0 var(--st-sp-12);';
      education.setAttribute('aria-describedby', edHelp.id);
      function explainEducation() {
        var intro = {
          bachelor:'本科：22岁、科员；分配到乡镇或县级机关。',
          master:'硕士：24岁、四级主任科员；县级10%、市级60%、省级30%。',
          doctor:'博士：27岁、二级主任科员；市级20%、省级40%、中央40%。'
        };
        edHelp.textContent = intro[education.value] +
          '先抽系统口，再在该口允许的层级中分配。学历助力随岗位层级变化，晋升进度中可查看；不缩短任职年限，也不替代政绩门槛。';
      }
      education.addEventListener('change', explainEducation);
      explainEducation();
      sh.body.appendChild(edHelp);
    }

    /* 改姓时同步左侧预览 */
    Array.prototype.forEach.call(chips.children, function (c) {
      c.addEventListener('click', function () { sur.textContent = pick; });
    });
    dice.addEventListener('click', function () {
      var r = ST.svc.rng.stream(S, 'namepick');
      inp.value = r.pick(N.given1 || ['明']) +
        (r.chance(0.45) ? r.pick(N.given2 || ['华']) : '');
    });

    var go = mkBtn('primary');
    go.textContent = '以此名入仕';
    go.addEventListener('click', function () {
      var giv = String(inp.value || '').replace(/\s/g, '');
      if (!giv) {
        var r = ST.svc.rng.stream(S, 'namepick');
        giv = r.pick(N.given1 || ['明']) +
          (r.chance(0.45) ? r.pick(N.given2 || ['华']) : '');
      }
      if (education && education.value !== S.education)
        S = ST.rt.engine.newRun(S.seed, { education:education.value, baseYear:S.baseYear });
      S.name = pick + giv;
      S._named = true;
      /* 存档失败（隐私模式/存储被禁/写满）也不能把玩家困在立名屏——
       * 先尽力存档，无论成败都关弹窗、进主屏（用户 2026-11-11 开局健壮性）。 */
      try { ST.rt.save.write(S); } catch (e) { try { console.warn('开局存档失败（已跳过，不影响进入）', e); } catch (_) {} }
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

  /* 入职后玩法说明：一屏三行，讲清注意力、五本账、绩效与政绩的区别。 */
  function openGuide() {
    if (S._guideSeen) return;
    var sh = sheet('怎么当这个官');
    [
      '每月收件箱比注意力多：要紧的事亲自处置，其余交办——交办办成直接结案，失控或只办成一半才会回箱。',
      '盯住五本账：上级信任、班子、口碑、风险账随处置实账变动，状态屏能看最近几笔流水的来由。',
      '绩效是当年办事质量、年底结算；政绩只在项目建成、运营核验后入账——拖延和糊弄的账，迟早会回来找你。'
    ].forEach(function (txt) {
      var d = h('div', 'muted', txt);
      d.style.cssText = 'font-size: var(--md-sys-typescale-body-medium-size);line-height:1.9;margin: var(--st-sp-8) 0;';
      sh.body.appendChild(d);
    });
    var go = mkBtn('primary', '开始履职');
    go.style.cssText = 'width:100%;margin-top: var(--st-sp-12);';
    go.addEventListener('click', function () {
      S._guideSeen = true;
      ST.rt.save.write(S);
      sh.close();
      setTab('events');
    });
    sh.body.appendChild(go);
    return sh;
  }

  /* ---------------- 2.2 入职分配（任命通知 + 重摇） ---------------- */
  function openEntry() {
    var EN = ST.svc.entry, PP = ST.svc.postpath;
    if (!EN || !PP) return;
    var sh = sheet('入职分配');
    var notice = h('div', 'doc-notice');
    notice.style.cssText = 'font-size: var(--md-sys-typescale-body-medium-size);line-height:2;padding: var(--st-sp-8) 0 var(--st-sp-12);';
    notice.textContent = EN.noticeText(S);
    sh.body.appendChild(notice);

    var box = h('div', 'card-soft');
    box.style.cssText = 'padding: var(--st-sp-12) var(--st-sp-12);border:1px solid var(--line);border-radius: var(--md-sys-shape-corner-medium);' +
      'background:var(--card);line-height:1.95;font-size: var(--md-sys-typescale-body-medium-size);';
    /* 身份三段（3.3.8）：年以后常在大多方才知道还有「常委」「组委会成员」这类身份
     * 必须在选职位这屏就一次讲清（用户 m18906①）。 */
    var IDEN = PP.identities ? PP.identities(S) : {};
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
    tip.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin: var(--st-sp-8) 0 var(--st-sp-4);line-height:1.7;color:var(--ink-3);';
    tip.textContent = left > 0
      ? '不满意可以放弃重摇，本局还剩 ' + left + ' 次（2.2：至多五次，用毕锁定）。'
      : '重摇次数已用尽，只能就位。';
    sh.body.appendChild(tip);

    var row = h('div');
    row.style.cssText = 'display:flex;gap: var(--st-sp-8);margin-top: var(--st-sp-12);';
    var ok = mkBtn('primary', '就位');
    ok.style.flex = '1';
    ok.addEventListener('click', function () {
      EN.accept(S);
      S._guideSeen = false;
      /* 就位后岗位才算定案，此时才值得打「当差」这一行（m20265） */
      pushLog('你叫 ' + S.name + '，从今天起在 ' + (PP.orgPath(S) || (S.post && S.post.deptName) || '机关') +
        ' 当差，任' + (PP.shortTitle(S) || (S.post && S.post.title) || '') + '。');
      ST.rt.save.write(S);
      sh.close();
      render();
      openGuide();
    });
    row.appendChild(ok);

    if (left > 0) {
      var rr = mkBtn('ghost', '重新分配');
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
    /* 高配/中央判定呈现：makePending 生成时已挂 contest；引擎直建的
     * 高层实缺 pendingOffer 与旧存档在此补挂（幂等，不重复判定）。
     * 判定结果同时进日志（toast+完整日志），独立于浮层可见；落选
     * 只显示组织安抚文案，不阻断择岗。 */
    if (ST.svc.offers.attachContest) {
      try { ST.svc.offers.attachContest(S, pend); } catch (e) { /* 呈现失败不阻断择岗 */ }
    }
    var contest = pend.contest || null;
    var contestByIdx = {};
    if (contest && contest.items) {
      contest.items.forEach(function (it) {
        (it.candidateIdx || []).forEach(function (idx) { contestByIdx[idx] = it; });
      });
      if (!contest._logged) {
        contest._logged = true;
        contest.items.forEach(function (it) { pushLog(it.lines.join('')); });
      }
    }
    var PP = ST.svc.postpath;
    var trainingMove = pend.reason === '培训期考核不合格，转岗后继续培训';
    var idlePlacing = pend.type === 'idle' || pend.placement === 'idle';
    var idleRankUp = idlePlacing && pend.list[0] && pend.list[0].lv > S.lv;
    var targetRank = pend.list[0] && ST.cfg.ranks.byLv(pend.list[0].lv);
    var senior = pend.seniorYear != null;
    var title = senior ? (idleRankUp ? '高层晋升 · 闲职安置' : '高层实缺 · 确认任命') :
      trainingMove ? '培训转岗' : idleRankUp ? '晋升·闲职安置' : ST.svc.offers.label(pend.type);
    var sh = sheet(title + (!senior || pend.list.length > 1 ? '（' + pend.list.length + ' 选 1）' : ''));
    var tip = h('div', 'muted');
    tip.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.7;margin: var(--st-sp-8) 0 var(--st-sp-12);color:var(--ink-3);';
    /* ⑦ 晋升只显示具体职位，不显示「含量」（pv / 部门核心度 / 平台比较）；
     *    科员→主任科员是职级晋升，基本同部门，没有平台可比。 */
    var isRankUp = pend.type === 'promote' && pend.list.length === 1 &&
      pend.list[0] && pend.list[0].tag === '本部门职级晋升';
    tip.textContent = senior ? (idleRankUp
      ? '考察已通过，晋升至' + targetRank.name + '。因临近退休或健康欠佳，安排民大常委会席位；确认后下发任命。'
      : '考察已通过，你优先选岗。请从本轮可任命的 ' + pend.list.length + ' 个实缺中选择一岗，岗位好坏由自己的选择决定；确认后下发任命。') : trainingMove
      ? '培训期考核仍不合格，转岗后继续培训。选定去向后下发任免通知；新岗位培训从实际就任月份起算，任满一年后按年度考核结果处理。'
      : pend.type === 'rotate'
      ? '上级决定对你进行调动：交流轮岗。选定去向即下发任免通知，职级不变，岗位年限重新计算。'
      : pend.type === 'idle'
        ? (idleRankUp
          ? '晋升至' + targetRank.name + '并转任闲职。选定去向即下发任免通知，职级与岗位年限从任命月份重新计算。'
          : '边缘化平调：转任闲职。选定去向即下发任免通知，职级不变，岗位年限重新计算。')
        : pend.type === 'demote'
          ? '降级安排：按处分/考核决定降一级任职。只有这一个去向，选定即下发任免通知，职级与岗位年限重新计算。'
          : pend.type !== 'promote'
          ? '平级调整，' + pend.list.length + ' 个去向（6.6 重用向）。选定即任命，岗位年限重新计算。'
          : (isRankUp
            ? '职级晋升：在本部门本机关内由科员晋为主任科员，不跨部门、不换岗。主任科员是职级，不是领导职务。'
            : '上级推了 ' + pend.list.length + ' 个' + (targetRank ? targetRank.name : '') +
              '岗位，选定即任命（6.5）。层级年限与岗位年限从任命之月重新计算。');
    sh.body.appendChild(tip);

    /* 组织考察结果块：对手名+职务、双方评分、胜负结论、落选安抚，
     * 浮层顶部整段呈现，候选行再标一句指向此处。 */
    if (contest && contest.lines && contest.lines.length) {
      var cBox = h('div', 'offer-contest');
      cBox.style.cssText = 'border:1px solid var(--ink-3);border-radius:var(--st-sp-8);' +
        'padding:var(--st-sp-8) var(--st-sp-12);margin:0 0 var(--st-sp-12);' +
        'font-size:var(--md-sys-typescale-body-small-size);line-height:1.7;';
      var cHead = h('b', null, '组织考察结果');
      cBox.appendChild(cHead);
      contest.lines.forEach(function (line) {
        cBox.appendChild(h('div', null, line));
      });
      sh.body.appendChild(cBox);
    }

    pend.list.forEach(function (c, i) {
      var CS = PP.candSummary(S, c);
      /* 去向行：官方 md-list-item（岗位进 headline 槽，地域/风土/理由/标注进 supporting-text 槽）。 */
      var b = h('md-list-item', 'offer-row');
      b.setAttribute('type', 'button');
      var hd = h('b', null, CS.main);
      hd.setAttribute('slot', 'headline');
      b.appendChild(hd);
      var sup = h('div');
      sup.setAttribute('slot', 'supporting-text');
      var sub = h('div', 'muted');
      sub.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-4);line-height:1.5;';
      var bits = [];
      bits.push(CS.placeFull);
      /* 地方风土（用户 m18907）与分管领域（用户 m19446）：候选行的地域/分工一眼可见 */
      if (CS.flavor) bits.push(CS.flavor);
      if (CS.qualifier) bits.push(CS.qualifier);
      sub.textContent = bits.join(' ｜ ');
      sup.appendChild(sub);
      sup.appendChild(h('div', 'offer-reason', (ST.cfg.ranks.byLv(c.lv).name || '') +
        ' · ' + (c.transitionReason || '按任职条件安排')));
      /* 高配/中央候选行标注判定结论，明细在浮层顶部组织考察结果块。 */
      var cItem = contestByIdx[i];
      if (cItem) {
        var cText = cItem.kind === 'highConfig-deputy'
          ? '副职高配安排，组织考察说明见上方。'
          : cItem.playerWon
            ? (cItem.kind === 'central' ? '中央席位考察排序第一，' : '常委席位考察胜出，') +
              '对手与评分见上方。'
            : (cItem.kind === 'central' ? '中央席位考察结果与组织谈话见上方，' :
              '常委席位考察结果与组织谈话见上方，') + '本次择岗不受影响。';
        var cLine = h('div', 'offer-contest-line', cText);
        cLine.style.cssText = 'font-size:var(--md-sys-typescale-body-small-size);' +
          'margin-top:var(--st-sp-4);line-height:1.5;';
        sup.appendChild(cLine);
      }
      var meta = h('div');
      meta.style.cssText = 'display:flex;gap: var(--st-sp-8);align-items:center;margin-top: var(--st-sp-8);flex-wrap:wrap;';
      /* signal：目标岗位的培养价值/变动信号四档（重用/历练/平调/边缘）。
       * 独立于 pv、不进 pv，是「这次变动意味着什么态度」的标注，对所有类型
       * 都有意义（晋升也分重用/历练），故不受「晋升不显示含量」限制。 */
      if (c.signal) {
        var sigName = ST.svc.offers.signalName ? ST.svc.offers.signalName(c.signal) : c.signal;
        meta.appendChild(h('span', 'badge sig-' + c.signal, sigName));
      }
      /* 晋升不显示含量：不给 pv 数值、不给部门核心度档；平级重用等仍标 6.6 重用向 */
      if (pend.type !== 'promote') {
        meta.appendChild(h('span', 'badge', c.coreName + '部门'));
        if (c.tag) meta.appendChild(h('span', 'badge', c.tag));
      }
      if (meta.childNodes.length) sup.appendChild(meta);
      b.appendChild(sup);
      b.addEventListener('click', function () {
        confirmSheet('确认去向', '选定「' + CS.main + '」即下发任免通知，不可撤销。确定？', function () {
        var r = ST.svc.offers.apply(S, i);
        if (!r) {
          pushLog('该去向未通过任职复核：' + (ST.svc.offers.lastError || '岗位信息已变化') +
            (senior ? '。本轮不再另派岗位。' : '，已重新生成合法去向。'));
          S.pendingOffer = null;
          if (!senior) ST.svc.offers.makePending(S, pend.type);
          ST.rt.save.write(S);
          sh.close(); render(); if (S.pendingOffer) openOffer();
          return;
        }
        ST.rt.save.write(S);
        sh.close();
        /* 年限锚点已在 offers.apply 里盖章，这里立刻把新读数与申请通道状态喊出来 */
        var nt = tenureNote(r ? (r.type || pend.type) : pend.type);
        if (nt) pushLog(nt);
        render();
        if (r) {
          /* 文书类型跟着待择岗类型走（晋升/重用/轮岗/闲职），此前一律传 'promote'，
           * 导致轮岗也生成 A1+B2 的提拔序列（用户 m02947）。
           * 红头已在 offers.apply 落地处入档（2026-11-09 定规：职务一变就有
           * 红头文件）；pack 直接复用返回值，不再二次生成。 */
          var pack = (r && r.pack)
            ? r.pack
            : (ST.svc.appoint ? ST.svc.appoint.appointPack(S, r.offer, r.type || pend.type) : null);
          if (pack) openAppoint(pack, nt);
        }
        });
      });
      sh.body.appendChild(b);
    });
    var foot = h('div', 'muted');
    foot.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);margin-top: var(--st-sp-12);color:var(--ink-3);';
    foot.textContent = senior ? '选定一岗后生效。' : '选定即生效；未选者不消耗、留池（6.5 规则③）。';
    sh.body.appendChild(foot);
  }
  /* 暴露给事件层（待择岗横幅）与 ensureOfferClick（主屏任意位置重拉择岗） */
  ST.view.openOffer = openOffer;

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
    tip.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.75;margin: var(--st-sp-4) 0 var(--st-sp-12);color:var(--ink-3);';
    tip.textContent = pack.note || '按 3.6 规格生成文件序列，自上而下呈阅。';
    sh.body.appendChild(tip);

    /* 任免文书一打开就把「年限已重算 / 申请通道状态」摆在最上面（m03397） */
    if (note) {
      var nb = h('div');
      nb.style.cssText = 'font-size: var(--md-sys-typescale-body-small-size);line-height:1.75;margin: 0 0 var(--st-sp-8);padding: var(--st-sp-8) var(--st-sp-8);' +
        'border-radius: var(--md-sys-shape-corner-small);background:var(--red-soft);color:var(--md-sys-color-on-primary-container);';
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
        toEl.style.cssText = 'font-size: var(--md-sys-typescale-body-medium-size);line-height:1.9;margin: var(--st-sp-2) 0 var(--st-sp-8);color:var(--ink-2);';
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

      /* f.red 是开发措辞校验信息，不上玩家屏 */

      scroll.appendChild(card);
    });
    sh.body.appendChild(scroll);

    var footRow = h('div');
    footRow.style.cssText = 'margin-top: var(--st-sp-8);display:flex;gap: var(--st-sp-8);';
    var ok = mkBtn('primary', '确认·就任');
    ok.style.flex = '1';
    ok.addEventListener('click', function () {
      /* 红头文件已在 offers.apply（服务层落地处）生成并归档（2026-11-09 定规：
       * 晋升、重用、轮岗不管谁发起，玩家择岗落定即入档完整红头）——
       * 这里只收文书、不再重复归档，否则档案里每份文件出现两遍。 */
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
    /* 结局评语弹窗的「再来一局」走重开接口（用户 2026-11-11）：
     * 弹确认（进度丢失提示）→ 落新档重开，与底栏「重开」同一入口。 */
    doReset: function () { doReset(); },
    mount: function (el) {
      root = el;
      themeApply(themeGet());   /* 外观偏好：尽早落到 data-theme，避免首帧用错配色 */
      ensureEsc(); // 读档后首次直接打开事件，也能关闭弹窗并恢复焦点。
      var qs = new URLSearchParams(location.search);

      /* ?new=1 强制重开 */
      if (qs.get('new') === '1') ST.rt.save.clear();

      S = ST.rt.save.read();
      var fresh = false;
      if (!S) {
        var seed = qs.get('seed');
        /* 2026-12-09 修（用户实测「入职的选择都是同样的5个」）：无 ?seed= 时原来
         * 显式传 0，而 E.newRun 的约定是「显式传 0 = 就用 0 号种子」（doReset 的
         * m10955① 注释同款口径）——于是每次全新开局（装新包首启/清存储/卸载重装）
         * 都是 seed 0：同一个名字、同一条入职重摇序列（文旅→发改→自然资源→
         * 组织→司法→公安），看起来像「随机坏了」。改为不传参，让引擎按时间取种；
         * ?seed=0 仍按 0 处理，验收复现不受影响。 */
        S = ST.rt.engine.newRun(seed == null ? undefined : (parseInt(seed, 10) >>> 0));
        ST.rt.save.write(S);
        fresh = true;
      }
      /* 老档对账：层级与辖区面板量级不符（旧版重摇不重取面板）→ 按本级重取，
       * 修掉「县 GDP 8808 亿」这类错位数（用户 2026-11-14）。 */
      if (ST.rt.engine.normalizePanels) ST.rt.engine.normalizePanels(S);
      if (S._saveNotice) {
        var noticeM = S._saveNotice;
        delete S._saveNotice;
        setTimeout(function () { alertSheet('存档提示', noticeM); }, 60);
      }
      /* ?tab=events|estate|local 验收/截图用：直接落到某一页。
       * 要先把 data-tab 落下去再 render：底栏按 curTab() 建初始激活项，
       * 渲染完再 setTab 的话，底栏首次激活事件会把页签顶回首页（2026-12-13 修）。 */
      var tq = qs.get('tab');
      if (tq && TABS.some(function (x) { return x.t === tq; })) document.body.setAttribute('data-tab', tq);
      render();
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
          txt += ' || date=' + (SD.date ? (cal() ? cal().fmt(SD) : ymText(SD.date)) : '?') +
            ' lv=' + (SD.lv !== undefined ? SD.lv : '?') +
            ' docs=' + ((SD.docs || []).length) +
            ' seed=' + (SD.seed !== undefined ? SD.seed : '?');
          /* 验收：模板总数 + 本月 6 件的来源，核对投放层是否配平 */
          var tplAll = (ST.content && ST.content.templates) || [];
          txt += ' tpl=' + tplAll.length;
          try {
            var srcCnt = {};
            ((SD.monthEvents && SD.monthEvents.items) || []).forEach(function (x) {
              var t = null;
              for (var z = 0; z < tplAll.length; z++) { if (tplAll[z].id === x.tplId) { t = tplAll[z]; break; } }
              var s2 = x.incident ? 'incident' : ((t && t.source) || '?');
              srcCnt[s2] = (srcCnt[s2] || 0) + 1;
            });
            txt += ' src=' + JSON.stringify(srcCnt);
          } catch (e2) { txt += ' src?'; }
        } catch (e) { txt += ' || state?'; }
        var out = document.createElement('div');
        out.id = 'probe-out';
        out.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99;background:#fff;color:#333;' +
          'font-size: var(--md-sys-typescale-label-small-size);line-height:1.4;padding: var(--st-sp-2) var(--st-sp-4);word-break:break-all;pointer-events:none;';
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

      /* ?months=N 自动推进 N 个月（仅验收/冒烟用）；?auto=good|lazy|mix 时每月自动办满四件 */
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
            if (caV && caV.ok && !S.punishFrozen) {
              var qaPromo = ST.svc.promote.tryPromote(S);
              if (qaPromo.called && qaPromo.ok) ST.rt.engine.beginPromotion(S, qaPromo);
            }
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
            var pkQa = (rrQa.pack) ? rrQa.pack
              : ST.svc.appoint.appointPack(S, rrQa.offer, rrQa.type);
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
        S.pool.slice(0, 4).forEach(function (it) { it.decay = 12; });
        var _fo = ST.svc.gen.deriveOdds;
        ST.svc.gen.deriveOdds = function () { return 1; };
        if (ST.svc.gen && ST.svc.gen.monthly) ST.svc.gen.monthly(S);
        ST.svc.gen.deriveOdds = _fo;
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

      /* ?band=county|city|province|central 强制层级并重算面板初值（验收用） */
      var bandQ = qs.get('band');
      if (bandQ && ST.rt.engine.reinitPanels) {
        S.post.band = bandQ;
        ST.rt.engine.reinitPanels(S, true);
        ST.rt.save.write(S);
        render();
      }

      /* ?proj=1 造一条在建项目挂到 core2.projects 上（验收用）。 */
      if (qs.get('proj') === '1' && core2()) {
        core2().projects.push({ id: 'qa-proj-1', name: '临水大道改造项目',
          status: 'active', progress: 35, quality: 62, support: 58,
          debt: 20, risk: 25, responsibility: 0.7, achievementCredited: 0 });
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

      /* ?illicit=W 模拟「受贿直接送资产」：现金 + 房 + 车 + 股票，全进同一本账。
       * 事件层以后接「送房/送车/送股票」时调同样的 addIllegal/addIllicitProp/addIllicitStock 即可。 */
      if (qs.get('illicit') && ST.svc.asset) {
        var IW = Math.max(0, parseFloat(qs.get('illicit')) || 0);
        var AS = ST.svc.asset;
        AS.addIllegal(S, Math.round(IW * 10000 * 0.4), '验收注入·现金');
        AS.addIllicitProp(S, 'house', 'flat_old');
        AS.addIllicitProp(S, 'car', 'car_a');
        AS.addIllicitStock(S, Math.round(IW * 10000 * 0.2));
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
