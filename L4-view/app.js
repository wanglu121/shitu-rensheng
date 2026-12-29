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
  var FOCUS_SEL = 'button, input, select, textarea, a[href], [tabindex]';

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
   * 产物只保留 currentColor 填充与 viewBox，尺寸交给 CSS。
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

  /* 按钮：自绘 button（焦点环与触摸目标走 app.css）。
   * kind = primary（实心）/ tonal（实心次级强调）/ ghost（描边）/ warn（实心 error 色）。
   * 仍挂 .btn / .primary / .tonal / .ghost / .warn / .sm / .wide：现有 CSS、验收探针、
   * data-focus-key 都按类名找，行为与 <button> 一致（click / disabled / focus 都通）。 */
  function mkBtn(kind, text, extra) {
    var b = h('button', 'btn ' + kind + (extra ? ' ' + extra : ''));
    b.type = 'button';
    if (text !== undefined && text !== null) b.textContent = text;
    if (kind === 'warn') b.classList.add('warn');
    return b;
  }
  /* 事件层（view-events.js）是另一个 IIFE，闭包里的 mkBtn / ico 它取不到：
   * 突发条 / 待择岗条 / 审查条的按钮与事件弹窗的关闭图标都调它们，不挂出来会 ReferenceError、
   * 整块事件区渲染中断。 */
  V.mkBtn = mkBtn;
  V.ico = ico;

  /* 摘要行：自绘行（自带状态层、焦点环与 48px 触摸目标）。
   * 主文案进 headline 槽、右侧提示进 end 槽；类名仍挂 .sumline / .sum-main / .sum-tip，
   * 现有 CSS、验收探针与 data-focus-key 都不变。 */
  /* 玩家可见禁用词清洗（2026-12-21 wang 裁定）：内容/服务层旧文案仍有
   * 现实专名，视图层统一映射后再上屏；县委/市委/书记/常委会保留。
   * 顺序：先长词后单字，避免「党委」被单字替换拆坏。 */
  function cleanVisible(t) {
    if (t == null) return t;
    return String(t)
      .replace(/\u4e2d\u56fd\u5171\u4ea7\u515a/g, '组织').replace(/\u4e2d\u5171/g, '')
      .replace(/\u515a\u59d4/g, '委员会').replace(/\u515a\u7ec4/g, '组委会')
      .replace(/\u515a\u652f\u90e8/g, '支部').replace(/\u515a\u5efa/g, '组织建设')
      .replace(/\u515a\u5458/g, '成员').replace(/\u515a\u7eaa/g, '纪律')
      .replace(/\u515a/g, '组织').replace(/\u4e2d\u56fd/g, '全国');
  }
  function foldCard(title, summaryText) {
    var d = document.createElement('details');
    d.className = 'card fold';
    var sm = document.createElement('summary');
    var hd = h('div', 'card-hd');
    hd.style.cssText = 'border:none;padding:0;margin:0;';
    hd.appendChild(h('h2', null, title));
    var aside = h('span', 'aside');
    var txt = summaryText || '';
    if (txt.indexOf(' · ') >= 0) {
      txt.split(' · ').forEach(function (part, k, arr) {
        aside.appendChild(h('span', 'seg', part + (k < arr.length - 1 ? ' ·' : '')));
      });
    } else aside.textContent = txt;
    hd.appendChild(aside);
    sm.appendChild(hd);
    d.appendChild(sm);
    return d;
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
   * toast[] 仍只留 3 条供旧逻辑；logAll 供「最近动态」弹窗按页翻看。 */
  var LOG_MAX = 60;
  var logAll = [];
  function pushLog(txt) {
    var t = cleanVisible(txt);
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
  /* 显示职级：个人 lv 与高配席位级取高者（徽章/刻度/头图剪影档位共用一口径）。 */
  function playerDisplayLv() {
    var lv = S.lv || 0;
    var PP = ST.svc && ST.svc.postpath;
    if (PP && PP.highConfigLv) {
      var hcLv = PP.highConfigLv(S);
      if (typeof hcLv === 'number' && hcLv > lv) lv = hcLv;
    }
    return lv;
  }
  function playerRankName() {
    return rankName(playerDisplayLv());
  }
  /* A·档案朱印（2026-12-12）：印章用职级简称（四主/二主…），全称仍在岗位行与完整头衔弹窗 */
  function playerRankShort() {
    var lv = playerDisplayLv();
    var r = ST.cfg.ranks && ST.cfg.ranks.byLv(lv);
    return (r && r.short) || rankName(lv);
  }

  /* ---------------- core2 读取（2026-12-20 UI 适配审计） ----------------
   * 此前 L4 零 core2 引用：项目屏读旧 S.projects 恒空、绩效明细把权重当件数、
   * 五本账无屏展示、people 屏好感按哈希造假。以下助手统一读实际账目，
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
  /* core 内部月序换算真实年月：以当前 core 月对齐 S.date 往回推。 */
  function ledgerMonthText(m) {
    var c = core2();
    if (!c || !S.date || typeof m !== 'number') return '—';
    var back = (c.month || m) - m;
    var total = (S.date.y * 12 + (S.date.m - 1)) - back;
    return ymText({ y: Math.floor(total / 12), m: (total % 12) + 1 });
  }
  function coreProjects() {
    var c = core2();
    var order = { active: 0, operating: 1, completed: 2, failed: 3 };
    var pool = (c && ST.svc.matterCore && ST.svc.matterCore.projectsForProfile &&
        c.seatProfile)
      ? ST.svc.matterCore.projectsForProfile(c, c.seatProfile)
      : ((c && c.projects) || []);
    return pool.slice().sort(function (a, b) {
      return (order[a.status] == null ? 9 : order[a.status]) -
        (order[b.status] == null ? 9 : order[b.status]) ||
        (b.progress || 0) - (a.progress || 0);
    });
  }
  function projectStatusText(pr) {
    return { active: '在建 ' + Math.round(pr.progress || 0) + '%',
      operating: '已建成运营', completed: '已完成', failed: '已烂尾' }[pr.status] || '推进中';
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
  /* 关键人物定义（2026-12-21 wang 追问后定死）：与你当前任职直接相关、
   * 能影响考核任免、交办落地与属地执行的人，按真实关系分组列全——
   * 上级与人脉（people.js 直属领导+纽带上级，科员即股长/局长一线）、
   * 班子成员（core2 班子名册，含关系值与立场）、僚属（people.js 同级
   * 同事+直管负责人；有班子名册时以班子为准，不再另列一份冲突名单）、
   * 基层干部（乡镇/街道村社区书记，含诉求与关系值）。
   * 此前只读班子/基层，科员恒为空占位，且 people.js 数据无人消费。 */
  function keyPeopleGroups() {
    var cp = corePeople();
    var PE = ST.svc.people;
    if (PE && PE.init && !(S.people && S.people.length)) {
      try { PE.init(S); } catch (e) {}
    }
    var teamTitles = cp.team.map(function (m) { return m.title || ''; })
      .filter(Boolean);
    function shadowedByTeam(post) {
      return teamTitles.some(function (t) {
        return post === t || String(post || '').slice(-t.length) === t;
      });
    }
    var seen = {};
    /* 好感/关系值：班子/基层用 core 实账 relation；上级/僚属无逐人账，
     * 首次展示落一个基准（按关系类型），此后随上级信任/班子账同幅变动，
     * 变动原因即两账流水——不另造第二套数值（2026-12-21 信息架构）。 */
    function favorOf(m, kind) {
      var ledgerKey = kind === 'superior' ? 'trust' : 'team';
      var cur = ledgerVal(ledgerKey);
      if (cur == null) cur = 50;
      S.peopleFavor = S.peopleFavor || {};
      var key = kind + '|' + (m.name || '') + '|' + (m.title || m.post || '');
      var rec = S.peopleFavor[key];
      if (!rec) {
        var base = kind === 'superior'
          ? (m.relLabel === '直属领导' ? 56 : 64) : 55;
        rec = S.peopleFavor[key] = { base: base, ledgerBase: cur };
      }
      return Math.max(0, Math.min(100,
        Math.round(rec.base + (cur - rec.ledgerBase))));
    }
    function take(m) {
      var key = (m.name || '') + '|' + (m.title || m.post || '');
      if (seen[key]) return false;
      seen[key] = 1;
      return true;
    }
    var groups = [];
    var superiors = (PE && PE.describe ? PE.describe(S) : [])
      .filter(function (x) { return !shadowedByTeam(x.post); })
      .map(function (x) {
        var m = { name: x.name, title: x.post,
          relLabel: x.relKey === 'leader' ? '直属领导' : x.rel,
          relType: '上级', fallen: x.fallen };
        m.favor = favorOf(m, 'superior');
        return m;
      }).filter(take);
    if (superiors.length)
      groups.push({ title: '上级与人脉', note: '定考核、任免与递话过会',
        members: superiors, kind: 'superior' });
    var team = cp.team.filter(take).map(function (m) {
      m.relType = '同事'; return m;
    });
    if (team.length)
      groups.push({ title: '班子成员', note: '表决与分工，关系值随共事变动',
        members: team, kind: 'team' });
    if (!team.length && PE && PE.peers) {
      var peers = [];
      try {
        peers = PE.peers(S).filter(function (x) {
          return !shadowedByTeam(x.post);
        }).map(function (x) {
          var m = { name: x.name, title: x.post, relLabel: '僚属',
            relType: '同事' };
          m.favor = favorOf(m, 'peer');
          return m;
        }).filter(take);
      } catch (e) { peers = []; }
      if (peers.length)
        groups.push({ title: '僚属', note: '同级同事与直管负责人，交办靠他们落地',
          members: peers, kind: 'peer' });
    }
    var grass = cp.grassroots.filter(take).map(function (m) {
      m.relType = '下级'; return m;
    });
    if (grass.length)
      groups.push({ title: '基层干部' +
          (cp.grassrootsPlace ? ' · ' + cp.grassrootsPlace : ''),
        note: '村社区书记，属地执行与群众风向',
        members: grass, kind: 'grassroots' });
    return groups;
  }

  /* ---------------- 呈现层组件（2026-12-20 全局优化） ----------------
   * 新机制不再塞回执文字：五本账仪表盘、判定对决卡、班子成员卡、
   * 项目状态卡、处分文书、结算卡均为真组件，数据只读 core2/判定实账。
   * 全部原生 DOM、无新依赖；只建当前页，性能口径不变。 */
  function clampPct(v) { return Math.max(0, Math.min(100, v)); }
  function meterEl(label, value, pct, tone, suffix) {
    var wrap = h('div', 'ui-meter tone-' + (tone || 'gold'));
    var hd = h('div', 'ui-meter-hd');
    hd.appendChild(h('span', 'ui-meter-name', label));
    hd.appendChild(h('b', 'ui-meter-val',
      (typeof value === 'number' ? Math.round(value) : value) + (suffix || '')));
    wrap.appendChild(hd);
    var track = h('div', 'ui-meter-track');
    track.setAttribute('role', 'meter');
    track.setAttribute('aria-label', label);
    track.setAttribute('aria-valuenow', String(Math.round(clampPct(pct))));
    var fill = h('i');
    fill.style.width = clampPct(pct) + '%';
    track.appendChild(fill);
    wrap.appendChild(track);
    return wrap;
  }
  function ledgerTone(key, v) {
    if (v == null) return 'gold';
    if (key === 'risk') return v >= 60 ? 'red' : v >= 40 ? 'gold' : 'green';
    if (key === 'achievement') return v < 0 ? 'red' : 'gold';
    return v >= 60 ? 'green' : v >= 35 ? 'gold' : 'red';
  }
  function ledgerVerdict(key, v) {
    if (v == null) return '暂无记录';
    if (key === 'trust') return netVerdict(Math.round(v));
    if (key === 'team') return subVerdict(Math.round(v));
    if (key === 'rep') return repVerdict(Math.round(v));
    if (key === 'risk') return riskVerdict(Math.round(v));
    return v < 0 ? '政绩为负，项目核验在追扣' : '只在建成、运营与长期影响核验后入账';
  }
  function openLedgerDetail(key, name) {
    var v = ledgerVal(key);
    /* 整数展示：不足 0.5 的变动四舍五入为 0，不进流水列表免得满屏 ±0。 */
    var all = ((core2() && core2().ledgerEntries) || []).filter(function (e) {
      return e.delta && typeof e.delta[key] === 'number' && Math.abs(e.delta[key]) >= 0.5;
    });
    var entries = all.slice(-20).reverse();
    /* 空态/短列表 popup，长流水才 half（半屏空洞治理）。
     * sheet 必须先建再往 body 里放量表/判语——此前 sh 先用后声明，
     * 点口碑/风险/政绩任一格直接抛错（功能触发审计 2026-12-22）。 */
    var sh = sheet(name + ' · 流水', { form: entries.length > 4 ? 'half' : 'popup' });
    sh.body.appendChild(meterEl(name, v == null ? '—' : v,
      key === 'achievement' ? clampPct((v || 0) / 3) : (v || 0),
      ledgerTone(key, v)));
    sh.body.appendChild(h('p', 'ui-note', ledgerVerdict(key, v) + '。'));
    if (!entries.length) sh.body.appendChild(h('p', 'ui-note', '暂无变动记录。'));
    else sh.body.appendChild(h('p', 'ui-note', '共 ' + all.length + ' 笔，显示最近 ' + entries.length + ' 笔。'));
    /* 一行式流水：日期 + 事项短题 + 处置短句 + 数值；整段回执原文
     * 与同笔多账涨跌收进点开的详情，不再墙文本（2026-12-21 视频）。
     * 旧档 reason 里的英文结果词（adopted 等）显示层映射清零。 */
    var EN_WORD = { adopted: '表决通过', modified: '附条件通过',
      deferred: '缓议', rejected: '未通过', support: '赞成',
      oppose: '反对', abstain: '弃权' };
    function cleanReason(r) {
      return String(r || '事项处置').replace(
        /\b(adopted|modified|deferred|rejected|support|oppose|abstain)\b/g,
        function (w) { return EN_WORD[w] || w; });
    }
    function shortText(t, n) {
      t = String(t || '').trim();
      return t.length > n ? t.slice(0, n) + '…' : t;
    }
    entries.forEach(function (e) {
      var reason = cleanReason(e.reason);
      var parts = reason.split(/[:：]/);
      var title = shortText(parts[0], 16);
      var action = shortText(parts.slice(1).join('：'), 18);
      var d = Math.round(e.delta[key]);
      var det = h('details', 'ui-flow');
      var sum = h('summary', 'ui-flow-row');
      sum.appendChild(h('span', 'ui-flow-month', ledgerMonthText(e.month)));
      var main = h('span', 'ui-flow-main');
      main.appendChild(h('b', 'ui-flow-title', title));
      if (action) main.appendChild(h('span', 'ui-flow-action', action));
      sum.appendChild(main);
      sum.appendChild(h('b', 'ui-flow-delta ' +
        ((key === 'risk' ? d <= 0 : d >= 0) ? 'up' : 'down'),
        (d > 0 ? '+' : '') + d));
      det.appendChild(sum);
      var detail = h('div', 'ui-flow-detail');
      detail.appendChild(h('p', null, reason));
      var deltas = LEDGER_DEFS.filter(function (def) {
        return e.delta && typeof e.delta[def[0]] === 'number' &&
          Math.abs(e.delta[def[0]]) >= 0.5;
      }).map(function (def) {
        var v = Math.round(e.delta[def[0]]);
        return def[1] + ' ' + (v > 0 ? '+' : '') + v;
      });
      if (e.perf) deltas.push('绩效 ' + Math.round(e.perf.score) + ' 分');
      if (deltas.length)
        detail.appendChild(h('p', 'ui-flow-deltas', deltas.join(' · ')));
      det.appendChild(detail);
      sh.body.appendChild(det);
    });
    return sh;
  }
  /* 五本账仪表盘：五格量表 + 判语，点格看该账流水（原为状态按钮+文字流水）。 */
  function ledgerDashboard(keys, leadCell) {
    var wrap = h('div', 'ledger-dash' + (leadCell ? ' status-grid' : ''));
    if (leadCell) wrap.appendChild(leadCell);
    LEDGER_DEFS.filter(function (d) {
      return !keys || keys.indexOf(d[0]) >= 0;
    }).forEach(function (d) {
      var v = ledgerVal(d[0]);
      var label = (keys && d[0] === 'risk') ? '风险' : d[1];
      var cell = h('button', 'ledger-cell');
      cell.type = 'button';
      cell.setAttribute('aria-label', label + ' ' + (v == null ? '暂无' : Math.round(v)) + '，查看流水');
      cell.appendChild(meterEl(label, v == null ? '—' : v,
        d[0] === 'achievement' ? clampPct((v || 0) / 3) : (v || 0),
        ledgerTone(d[0], v)));
      var verdict = d[0] === 'achievement'
        ? (v == null ? '暂无记录' : v < 0 ? '核验追扣中' : v === 0 ? '刚起步' : '建成核验后入账')
        : String(ledgerVerdict(d[0], v)).split('，')[0];
      cell.appendChild(h('span', 'ledger-verdict', verdict));
      cell.addEventListener('click', function () { openLedgerDetail(d[0], label); });
      wrap.appendChild(cell);
    });
    return wrap;
  }
  function memberCardEl(m, kind) {
    var card = h('article', 'member-card' + (m.isPlayer ? ' is-player' : ''));
    var avatar = h('span', 'member-avatar', String(m.name || '?').slice(0, 1));
    avatar.setAttribute('aria-hidden', 'true');
    card.appendChild(avatar);
    var main = h('div', 'member-main');
    var hd = h('div', 'member-hd');
    hd.appendChild(h('b', null, m.name || '—'));
    var tags = [];
    if (m.isPlayer) tags.push('你');
    else if (m.relLabel) tags.push(m.relLabel);
    if (m.fallen) tags.push('已落马');
    if (kind === 'grassroots') tags.push('基层');
    if (m.standing) tags.push('常委');
    if (m.govMember) tags.push('政府班子');
    if (m.attendee) tags.push('列席');
    tags.slice(0, 1).forEach(function (t) { hd.appendChild(h('span', 'ui-chip', t)); });
    main.appendChild(hd);
    var portfolioText = m.portfolio ? cleanVisible(String(m.portfolio)
      .replace(/工信招商/g, '产业招商').replace(/商务、市监/g, '商贸流通、市场秩序')
      .replace(/商务与市场监管/g, '商贸流通与市场秩序')
      .replace(/工业信息/g, '工业')) : '';
    main.appendChild(h('div', 'member-post',
      (m.title || '—') + (portfolioText
        ? ' · ' + (/^(分管|负责|协助|主持|常委|专职|政府|全|列席|兼)/.test(portfolioText)
          ? portfolioText : '分管' + portfolioText) : '') +
      (m.unit ? ' · ' + m.unit : '') + (m.appeal ? ' · 诉求：' + m.appeal : '')));
    card.appendChild(main);
    var favor = m.isPlayer ? null : typeof m.favor === 'number' ? m.favor
      : typeof m.relation === 'number' ? Math.max(0, Math.min(100, Math.round(50 + m.relation / 2)))
      : null;
    if (favor != null) {
      /* 好感/关系只给档位，不露精确值（审计应隐藏）；条宽按档位定格。 */
      var favorBand = favor >= 78 ? ['信任', 92, 'green']
        : favor >= 62 ? ['亲近', 74, 'green']
        : favor >= 42 ? ['平和', 52, 'gold'] : ['疏远', 28, 'red'];
      var fv = h('div', 'member-favor tone-' + favorBand[2]);
      fv.appendChild(h('div', 'member-favor-n', favorBand[0]));
      var track = h('div', 'ui-meter-track');
      var fill = h('i'); fill.style.width = favorBand[1] + '%';
      track.appendChild(fill);
      fv.appendChild(track);
      card.appendChild(fv);
    }
    return card;
  }
  function memberListEl(members, kind, foldAfter) {
    var wrap = h('div', 'member-list');
    var head = foldAfter ? members.slice(0, foldAfter) : members;
    head.forEach(function (m) { wrap.appendChild(memberCardEl(m, kind)); });
    if (foldAfter && members.length > foldAfter) {
      var det = h('details', 'ui-fold');
      det.appendChild(h('summary', null, '其余 ' + (members.length - foldAfter) + ' 人 ›'));
      members.slice(foldAfter).forEach(function (m) {
        det.appendChild(memberCardEl(m, kind));
      });
      wrap.appendChild(det);
    }
    return wrap;
  }
  /* 项目交接留痕是对象 {fromRole,toRole,month,shareBefore,shareAfter}
   * （matter-core ensureLeadershipProjects），直拼会出 [object Object]；
   * 角色键译成玩家看得懂的身份，责任份额变化一并给出。 */
  function handoverText(ho) {
    if (!ho) return '';
    if (typeof ho === 'string') return ho;
    var ROLE = { secretary: '书记', head: '行政主官', deputySec: '副书记',
      exec: '常务副职', vice: '分管副职', viceSocial: '分管副职',
      viceAgri: '分管副职', viceUrban: '分管副职', viceStanding: '分管副职',
      policeVice: '公安副职', gaopeiStanding: '高配常委', gaopeiVice: '高配副职',
      chairman: '主席', premier: '总理', linjiang: '临江主官' };
    var from = ROLE[ho.fromRole] || null, to = ROLE[ho.toRole] || null;
    var share = function (v) {
      return typeof v === 'number' ? Math.round(v * 100) + '%' : null; };
    var before = share(ho.shareBefore), after = share(ho.shareAfter);
    var parts = [];
    if (from && to && from !== to) parts.push(from + ' → ' + to);
    else if (to) parts.push(to + '接手');
    else if (from) parts.push('原' + from + '交出');
    if (before && after && before !== after)
      parts.push('责任份额 ' + before + ' → ' + after);
    else if (after) parts.push('责任份额 ' + after);
    return parts.join(' · ');
  }
  function projectCardEl(pr) {
    var card = h('article', 'project-card status-' + (pr.status || 'active'));
    var hd = h('div', 'project-hd');
    hd.appendChild(h('h3', null, pr.name || '项目'));
    hd.appendChild(h('span', 'ui-chip chip-' + (pr.status || 'active'),
      projectStatusText(pr)));
    card.appendChild(hd);
    card.appendChild(meterEl('进度', pr.progress || 0, pr.progress || 0,
      pr.status === 'failed' ? 'red' : 'green', '%'));
    if (typeof pr.quality === 'number') {
      var dims = h('div', 'project-dims');
      dims.appendChild(meterEl('质量', pr.quality || 0, pr.quality || 0,
        (pr.quality || 0) >= 60 ? 'green' : 'gold'));
      dims.appendChild(meterEl('支持', pr.support || 0, pr.support || 0,
        (pr.support || 0) >= 60 ? 'green' : 'gold'));
      dims.appendChild(meterEl('债务', pr.debt || 0, pr.debt || 0,
        (pr.debt || 0) >= 60 ? 'red' : 'gold'));
      dims.appendChild(meterEl('风险', pr.risk || 0, pr.risk || 0,
        (pr.risk || 0) >= 60 ? 'red' : 'gold'));
      card.appendChild(dims);
    }
    var foot = h('div', 'project-foot');
    foot.appendChild(h('span', null,
      '责任份额 ' + Math.round((pr.responsibility || 0) * 100) + '%'));
    foot.appendChild(h('span', null,
      '已结算政绩 ' + Math.round(pr.achievementCredited || 0)));
    var handoverTxt = handoverText(pr.handover);
    if (handoverTxt) foot.appendChild(h('span', null, '交接：' + handoverTxt));
    card.appendChild(foot);
    return card;
  }
  /* 考察六项只排序给长短板，不露精确分（审计应隐藏）。 */
  function inspectionBands(sc) {
    if (!sc || !sc.f) return null;
    var names = [['绩效', sc.f.f1], ['政绩', sc.f.f2], ['人脉', sc.f.f3],
      ['僚属', sc.f.f4], ['口碑', sc.f.f5], ['廉洁', sc.f.f7]]
      .filter(function (x) { return typeof x[1] === 'number'; })
      .sort(function (a, b) { return b[1] - a[1]; });
    if (!names.length) return null;
    return { strong: names.slice(0, 2).map(function (x) { return x[0]; }),
      weak: names.slice(-2).reverse().map(function (x) { return x[0]; }),
      ordered: names.map(function (x) { return x[0]; }) };
  }
  function inspectionText(sc) {
    var b = inspectionBands(sc);
    return b ? '长板：' + b.strong.join('、') + ' · 短板：' + b.weak.join('、') : '';
  }
  /* 高配/补缺判定对决卡：候选人逐行评分条，胜者/本人高亮，
   * 结论与安抚分开呈现（原为整段文字）。 */
  function contestCardEl(item) {
    var card = h('section', 'contest-card');
    var hd = h('div', 'contest-hd');
    hd.appendChild(h('b', null, '组织考察 · ' + (item.seat || '席位补缺')));
    hd.appendChild(h('span', 'ui-chip ' +
      (item.playerWon ? 'chip-win' : item.playerWon === false ? 'chip-lose' : ''),
      item.playerWon ? '你胜出' : item.playerWon === false ? '本次未胜出' : '组织安排'));
    card.appendChild(hd);
    var rows = (item.candidates || []).slice().sort(function (a, b) {
      return (b.score || 0) - (a.score || 0);
    });
    rows.forEach(function (r, i) {
      var isWinner = item.winnerName ? r.name === item.winnerName : i === 0;
      var row = h('div', 'contest-row' + (r.player ? ' is-player' : '') +
        (isWinner ? ' is-winner' : ''));
      var who = h('div', 'contest-who');
      who.appendChild(h('b', null, (r.player ? '你 · ' : '') + (r.name || '—')));
      who.appendChild(h('span', null, r.title || ''));
      if (isWinner) who.appendChild(h('span', 'ui-chip chip-win', '胜出'));
      row.appendChild(who);
      var bar = h('div', 'contest-bar');
      var fill = h('i');
      /* 只给排序与评价档，不露精确分；条宽按名次定格，不按分差。 */
      fill.style.width = [100, 78, 58, 42][Math.min(i, 3)] + '%';
      bar.appendChild(fill);
      row.appendChild(bar);
      row.appendChild(h('b', 'contest-score',
        '排序第 ' + (i + 1) + (i === 0 ? ' · 综合评价居首' : i === 1 ? ' · 综合评价靠前' : ' · 综合评价居后')));
      card.appendChild(row);
    });
    if (item.outcome) card.appendChild(h('p', 'contest-outcome', item.outcome));
    if (item.comfort) card.appendChild(h('p', 'ui-note', item.comfort));
    var proc = (item.lines || []).filter(function (l) {
      return /程序|考察组|公示/.test(l) && l !== item.outcome && l !== item.comfort;
    }).pop();
    if (proc) card.appendChild(h('p', 'contest-proc', proc));
    return card;
  }
  /* 各档真实影响：读 L0-config/powers.js 六档配置，与 punish.js 落账同口径。
   * 警告1年/记过2年/记大过3年/降级3年（科员无级可降折算5年）/撤职·开除出局。 */
  function punishImpactList(p, terminal, active, endText) {
    var levels = (ST.cfg.powers && ST.cfg.powers.levels) || [];
    var L = null;
    for (var i = 0; i < levels.length; i++) if (levels[i].key === p.key) L = levels[i];
    if (terminal || (L && L.gameOver)) {
      return p.key === 'expel'
        ? ['解除公职，本局结束', '无处分期，不设解除']
        : ['撤销现任职务，本局结束', '无处分期，不设解除'];
    }
    var out = [];
    if (!active) out.push('处分期已解除，不再冻结晋升；记录终身留存');
    out.push(active
      ? '晋升冻结至 ' + endText + '：处分期内不得晋升'
      : '处分期内曾冻结晋升，至 ' + endText + ' 解除');
    if (L && L.perfCap === 'good')
      out.push('年度考核封顶「良好」，处分期内不得评为优秀');
    else if (L && L.perfCap === 'pass')
      out.push('处分当年年度考核封顶「合格」；其后处分期内封顶「良好」，不得评为优秀');
    if (L && L.payFreeze) out.push('处分当年不涨薪（绩效薪资加成冻结）');
    if (p.key === 'warn') out.push('不降级，不影响薪资加成');
    if (p.key === 'demerit' || p.key === 'major') out.push('不降级，职级不变');
    if (p.key === 'demote') {
      if (p.demoted) out.push('降一级任职：职级与岗位年限重新计算，薪资按新职级重算');
      else out.push('科员无级可降，折算为 ' + (p.periodYears || 5) + ' 年限制');
    }
    return out;
  }
  /* 处分期一处定口径：起止年月、剩余月数、期内影响，列表与文书共用。 */
  function punishPeriodInfo(p) {
    var terminal = p.endY == null;
    var active = !terminal && !p.released && S.date.y < p.endY;
    var endText = terminal ? null : calYear(p.releasedY || p.endY) + '年1月';
    var remain = active
      ? Math.max(0, (p.endY - S.date.y) * 12 + (1 - (S.date.m || 1))) : 0;
    var impacts = punishImpactList(p, terminal, active, endText);
    var impact = impacts.join('；');
    return {
      terminal: terminal, active: active, remain: remain,
      impacts: impacts, impact: impact, endText: endText,
      periodText: terminal ? '无处分期' : ymText(p) + ' – ' + endText,
      remainText: terminal ? '—' : active ? '还剩 ' + remain + ' 个月' : '已解除',
      statusLine: terminal ? '已终止职务'
        : active ? '处分期内 · 至 ' + endText + ' · 还剩 ' + remain + ' 个月'
        : '已解除 · ' + endText + ' 解除',
      periodLine: terminal ? '无处分期'
        : '处分期 ' + ymText(p) + ' – ' + endText +
          (active ? ' · 还剩 ' + remain + ' 个月' : ' · 已解除'),
      line: (terminal ? '无处分期' : '处分期 ' + ymText(p) + ' – ' + endText +
          (active ? ' · 还剩 ' + remain + ' 个月' : ' · 已解除')) + ' · ' + impact
    };
  }
  /* 处分文书正式版式：决定书抬头 + 字段格 + 状态印。 */
  function punishDocEl(p) {
    var info = punishPeriodInfo(p);
    var terminal = info.terminal;
    var active = info.active;
    var card = h('article', 'punish-doc' + (active ? ' active' : ' released'));
    card.appendChild(h('div', 'doc-label', '处分决定 · 归档件'));
    card.appendChild(h('div', 'punish-title', p.name || '处分'));
    var grid = h('div', 'doc-fields');
    [['处分期起止', info.periodText],
     ['剩余时间', info.remainText],
     ['当前状态', terminal ? '已终止职务' : active ? '处分期内' : '已解除'],
     ['期内影响', info.impacts[0] || '—']
    ].forEach(function (f) {
      var cell = h('div', 'doc-field');
      cell.appendChild(h('span', null, f[0]));
      cell.appendChild(h('b', null, f[1]));
      grid.appendChild(cell);
    });
    card.appendChild(grid);
    if (p.note) card.appendChild(h('p', 'punish-note', p.note));
    card.appendChild(h('span', 'punish-stamp', terminal ? '已终止职务' : active ? '处分期内' : '已解除'));
    return card;
  }
  /* 生涯/任期结算组件：政绩分账条 + 历年绩效 + 项目交接卡。 */
  function settlementEl(settle) {
    var wrap = h('div', 'settlement');
    if (!settle) return wrap;
    var by = settle.achievementByAccount || {};
    var total = Math.max(1, Math.abs(settle.achievementTotal || 0));
    var accounts = h('div', 'settlement-accounts');
    [['条线', by.line || 0], ['班子', by.leadership || 0], ['其他', by.other || 0]]
      .forEach(function (a) {
        accounts.appendChild(meterEl(a[0] + '政绩', a[1],
          clampPct(Math.abs(a[1]) / total * 100), a[1] < 0 ? 'red' : 'gold'));
      });
    wrap.appendChild(accounts);
    if (settle.perfHistory && settle.perfHistory.length) {
      var perf = h('div', 'settlement-perf');
      perf.appendChild(h('span', 'ui-note', '历年绩效'));
      settle.perfHistory.forEach(function (v, i) {
        perf.appendChild(h('span', 'ui-chip', '第' + (i + 1) + '年 ' + Math.round(v)));
      });
      wrap.appendChild(perf);
    }
    var projs = settle.projects || [];
    if (projs.length) {
      /* 项目卡默认折叠（2026-12-21）：结局先读评语与分账，
       * 项目交接逐卡展开看，不再一屏铺满。 */
      var fold = h('details', 'ui-fold settlement-projects');
      fold.appendChild(h('summary', null,
        '项目交接 ' + projs.length + ' 项' +
        (projs.length > 8 ? '（显示前 8 项）' : '') + ' ›'));
      projs.slice(0, 8).forEach(function (pr) {
        fold.appendChild(projectCardEl(pr));
      });
      wrap.appendChild(fold);
    }
    return wrap;
  }

  /* ---------------- 组件 ---------------- */
  function progressBar(pct, cls) {
    var p = h('div', 'progress' + (cls ? ' ' + cls : ''));
    var i = h('i');
    i.style.width = Math.max(0, Math.min(100, pct * 100)) + '%';
    p.appendChild(i);
    return p;
  }

  function hero() {
    var E = ST.rt.engine;
    var pg = E.progress(S);
    var card = h('div', 'hero personal-compact hero-compact');
    var skyLv = playerDisplayLv();
    var skyTier = skyLv >= 9 ? 3 : skyLv >= 6 ? 2 : skyLv >= 3 ? 1 : 0;
    var skyPaths = [
      'M0 54 L0 38 L28 38 L28 30 L52 30 L52 42 L84 42 L84 34 L118 34 L118 44 L152 44 L152 36 L186 36 L186 42 L220 42 L220 32 L254 32 L254 44 L288 44 L288 38 L328 38 L328 54 Z',
      'M0 54 L0 34 L24 34 L24 22 L48 22 L48 40 L78 40 L78 26 L104 26 L104 44 L138 44 L138 30 L166 30 L166 42 L198 42 L198 24 L226 24 L226 44 L260 44 L260 32 L290 32 L290 42 L328 42 L328 54 Z',
      'M0 54 L0 30 L20 30 L20 16 L42 16 L42 38 L70 38 L70 20 L96 20 L96 44 L128 44 L128 24 L154 24 L154 40 L186 40 L186 14 L212 14 L212 44 L246 44 L246 26 L274 26 L274 40 L328 40 L328 54 Z',
      'M0 54 L0 26 L18 26 L18 12 L38 12 L38 36 L64 36 L64 8 L88 8 L88 42 L120 42 L120 18 L146 18 L146 38 L178 38 L178 6 L204 6 L204 42 L238 42 L238 20 L266 20 L266 36 L328 36 L328 54 Z'];
    var sky = h('div', 'hero-sky');
    sky.innerHTML = '<svg viewBox="0 0 328 54" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><circle class="sky-sun" cx="238" cy="14" r="8"/><path d="' + skyPaths[skyTier] + '"/></svg>';
    card.appendChild(sky);

    var top = h('div', 'hero-top');
    top.appendChild(h('div', 'hero-name', S.name || '—'));
    /* 用户 2026-11-13：个人信息要能直接看到年龄（此前只在档案卡/终局卡里） */
    /* 入职年限只在下方 tenure 行给（入职 X 年 Y 月 · 距退休），姓名行不再重复。 */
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
      /* 设计稿：职级作朱红印章压在身份卡右上角，与职务行同名也保留。 */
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
      ttlSp.appendChild(h('b', null, cleanVisible(brief)));
      ttlSp.appendChild(h('i', 'hero-ttl-more', '全文 ›'));
      ttlSp.addEventListener('click', function () { openFullTitle(); });
      ttlSp.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openFullTitle(); }
      });
      post.appendChild(ttlSp);
      var post2 = h('div', 'hero-post2');
      /* 辖区/机关去重复已收敛到 pp.joinPlaceOrg（省/市/县/镇 + 中央统一判据），
       * 此处不再单独判「中央」，避免两套口径打架；主官分支见上方 placePath 取值。 */
      post2.textContent = cleanVisible('岗位　' + placePath + (!orgDisp0 ? '' : '　' + orgDisp0));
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
    /* 密度治理（2026-12-21）：职责长文行删——职务+岗位两行已说明身份。 */

    /* 年龄 2026-11-13 起回到 hero 姓名行（用户要求）；下方 tenure 只放
     * 入职总年限与距退休，层级/岗位年限收进「仕途进度」弹窗。 */

    var tenure = h('div', 'tenure');
    var labels = h('div', 'tenure-labels');
    
    /* 年限读数（用户 2026-11-13）：hero 只展示**入职以来的总年限**，
     * 层级年限 / 岗位年限移到「仕途进度」弹窗（openPromo）里展示，避免主页误读。
     * 唯一真相是 s.stats.months 这条从入职起算的总月数轴。 */
    var totalM = (S.stats && S.stats.months) || 0;
    labels.appendChild(h('span', null, '入职 ' + Math.floor(totalM / 12) + ' 年 ' + (totalM % 12) + ' 月'));
    labels.appendChild(h('span', null, '距退休 ' + Math.round(pg.yearsLeft) + ' 年'));
    tenure.appendChild(labels);
    tenure.appendChild(progressBar(pg.pct));
    /* 一屏化：删 tenure-ends 行（入职/退休年份与上方标签重复）。 */
    card.appendChild(tenure);

    /* 密度治理：退休年龄说明行删，距退休年数已在 tenure 标签里。 */

    return card;
  }

  /* 完整头衔浮层（用户 2026-11-18）：主页职务行去地名、可换行，
   * 要看带地名的正式全称点这里。三段身份逐行列出，避免一长串挤在单行被截断。 */
  function openFullTitle() {
    var pp = ST.svc.postpath;
    var sh = sheet('完整头衔', { level: 'L3', form: 'popup' });
    var box = h('div', 'ft-box');

    var lead = h('div', 'ft-lead');
    lead.appendChild(h('span', 'ft-k', '全称'));
    var fullName = (pp && pp.fullTitle) ? pp.fullTitle(S) : (S.post && S.post.title) || '';
    lead.appendChild(h('div', 'ft-v', cleanVisible(fullName)));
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
        row.appendChild(h('span', 'ft-v2', cleanVisible(p[1])));
        list.appendChild(row);
      });
      if (any) box.appendChild(list);
    }

    var post = h('div', 'ft-post');
    var joined = (pp && pp.joinPlaceOrg) ? pp.joinPlaceOrg(S)
      : { place: (pp && pp.placePath) ? pp.placePath(S) : '', org: (pp && pp.orgPath) ? pp.orgPath(S) : '' };
    post.textContent = cleanVisible('岗位　' + joined.place + (joined.org ? '　' + joined.org : ''));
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

  /* 环境音开关（用户 2026-11-09：背景要定期轮换，声音也一样）。
   * 无配乐素材，用 WebAudio 合成五声琶音占位；调式随游戏内季节换。 */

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


  /* 等格网格单元：图标 + 文字。列数由 .nav-grid 的 CSS 决定（2 列分组）。 */

  /* 桌面右栏：等格网格菜单（取代竖排长列表）。
   * 含 board 入口（§5.1 右栏「档案·看板·存档」）；家属/资产两项不列入，
   * 摘要行已落在右栏底部，菜单里再放会分叉。 */

  /* ---------------- 仕途进度（6.2 三时限 + 6.4 自主申请） ----------------
   * 用户反馈：整个过程不知道自己有没有晋升。这里把「还差什么」直接摊在主页。 */
  /* 当前处分冻结：取最晚解除的一条，晋升卡明示冻结至年月与剩余月数。 */
  function punishFreezeState() {
    if (!ST.svc.punish || !ST.svc.punish.active) return null;
    var act = ST.svc.punish.active(S);
    if (!act.length) return null;
    var latest = act.reduce(function (a, p) { return p.endY > a.endY ? p : a; }, act[0]);
    var info = punishPeriodInfo(latest);
    return {
      untilText: info.endText, remain: info.remain,
      names: act.map(function (p) { return cleanVisible(p.name || '处分'); }).join('、')
    };
  }
  /* 人生刻度：当前级 —●— 下一级（…… 正国级）；终点态右端写「已到顶」，
   * 下一级已是正国家级（lv11）时不再拖重复的「…… 正国级」尾巴。 */
  function lifeScaleEl(pct, rightText, tail) {
    var scale = h('div', 'life-scale');
    scale.appendChild(h('span', null, playerRankName()));
    var lsLine = h('span', 'ls-line');
    var lsDot = h('i', 'ls-dot');
    lsDot.style.left = 'calc(' + Math.round(pct * 100) + '% - 4px)';
    lsLine.appendChild(lsDot); scale.appendChild(lsLine);
    scale.appendChild(h('span', 'ls-next', rightText));
    if (tail) scale.appendChild(h('span', null, '…… 正国级'));
    return scale;
  }
  function promoFreezeLine() {
    var freeze = punishFreezeState();
    if (!freeze) return null;
    return h('span', 'pm-s promo-freeze',
      '晋升冻结至 ' + freeze.untilText + ' · 还剩 ' + freeze.remain + ' 个月（' +
      freeze.names + '处分期内）');
  }
  function promoBar() {
    var PR = ST.svc.promote;
    if (!PR || !PR.canApply) return h('div');
    var ca = PR.canApply(S);
    if (ca.max) {
      /* lv12/13 终点态：刻度与晋升卡保留（已到顶），处分冻结照常明示，
       * 不因 canApply.max 提前返回把整卡和冻结行一起吞掉。 */
      var topBar = h('button', 'promobar personal-compact promo-compact');
      topBar.setAttribute('type', 'button');
      topBar.setAttribute('data-focus-key', 'promotion');
      var topHd = h('div', 'promo-hd');
      topHd.appendChild(h('span', 'promo-ttl', '晋升进度'));
      topHd.appendChild(h('span', 'promo-apply', '已到顶'));
      topBar.appendChild(topHd);
      var topBig = h('div', 'promo-big');
      topBig.appendChild(h('span', 'promo-to', playerRankName()));
      topBar.appendChild(topBig);
      topBar.appendChild(progressBar(1, 'promo-meter'));
      topBar.appendChild(lifeScaleEl(1, '已到顶', false));
      topBar.appendChild(h('span', 'pm-s', '已到最高职级，余下看任期与生涯结算'));
      var topFreeze = promoFreezeLine();
      if (topFreeze) topBar.appendChild(topFreeze);
      topBar.addEventListener('click', openPromo);
      if (!S.lastInspection) return topBar;
      var topWrap = h('div', 'promo-wrap personal-compact');
      topWrap.appendChild(topBar);
      var topLast = h('button', 'promo-last', '上次考察 / 补缺结果 ›');
      topLast.type = 'button';
      topLast.addEventListener('click', openInspectionResult);
      topWrap.appendChild(topLast);
      return topWrap;
    }
    if (S.over) {
      if (!S.lastInspection) return h('div');
      var lastOnly = h('button', 'promo-last', '上次考察 / 补缺结果 ›');
      lastOnly.type = 'button';
      lastOnly.addEventListener('click', openInspectionResult);
      var wrapOnly = h('div', 'promo-wrap');
      wrapOnly.appendChild(lastOnly);
      return wrapOnly;
    }
    var asked = (S.promoAskY === S.date.y);
    var bar = h('button', 'promobar personal-compact promo-compact' + (ca.ok && !asked ? ' ready' : ''));
    bar.setAttribute('type', 'button');
    bar.setAttribute('data-focus-key', 'promotion');
    var ttl, sub;
    if (ca.senior && ca.qualified && ca.vacancy) {
      ttl = ca.ok && !asked ? '高层补缺可申请' : '晋升进度';
      sub = ca.vacancy.text;
    } else if (asked) {
      ttl = '晋升进度';
      sub = '本年度已进行晋升申请，次年重新核算条件';
    } else {
      ttl = ca.ok ? '可以申请晋升' : '晋升进度';
      var short = ca.items.filter(function (x) { return !x.ok; }).map(function (x) {
        return x.label + ' ' + (x.curText || ((typeof x.cur === 'number' ? Math.round(x.cur) : x.cur) + (x.unit || ''))) + '/' + (typeof x.need === 'number' ? Math.round(x.need) : x.need) + (x.unit || '');
      });
      sub = short.length ? '还差 ' + short.slice(0, 2).join(' · ') +
        (short.length > 2 ? ' · 等 ' + short.length + ' 项' : '') + '，点开看条件'
        : '条件已满足，点开按「申请晋升」试试';
    }
    var hd = h('div', 'promo-hd');
    hd.appendChild(h('span', 'promo-ttl', ttl));
    bar.appendChild(hd);
    var effLv = playerDisplayLv();
    var big = h('div', 'promo-big');
    big.appendChild(h('span', 'promo-from', playerRankName() + ' →'));
    big.appendChild(h('span', 'promo-to', rankName(effLv + 1)));
    /* 一屏化：删 promo-lack（下一级职级与 promo-to 重复；可申请态在 promo-apply 行）。 */
    bar.appendChild(big);
    var ratios = (ca.items || []).filter(function (x) {
      return typeof x.cur === 'number' && typeof x.need === 'number' && x.need > 0;
    }).map(function (x) { return Math.max(0, Math.min(1, x.cur / x.need)); });
    var pct = ca.ok ? 1 : (ratios.length ? Math.min.apply(null, ratios) : 0);
    bar.appendChild(progressBar(pct, 'promo-meter'));
    bar.appendChild(lifeScaleEl(pct, rankName(effLv + 1), effLv + 1 < 12));
    bar.appendChild(h('span', 'pm-s', sub));
    var freeze = punishFreezeState();
    var freezeLine = promoFreezeLine();
    if (freezeLine) bar.appendChild(freezeLine);
    /* 主动申请入口常驻晋升卡：到年限可申请，未到/冻结/已申请明示原因。
     * 点卡进仕途进度屏确认提交（一年一次，提交即占用本年名额）。 */
    var applyState, applyReady = ca.ok && !asked && !freeze;
    if (ca.pending) applyState = '已有待择岗安排，先完成任命';
    else if (asked) applyState = '本年已申请晋升，次年可再申请';
    else if (freeze) applyState = '晋升冻结中，暂不能申请';
    else if (applyReady) applyState = ca.senior ? '申请核验空缺并参加考察 ›' : '申请晋升（一年一次）›';
    else {
      var failed = (ca.items || []).filter(function (x) { return !x.ok; })[0];
      applyState = '暂不能申请' + (failed ? '：' + (failed.reason || failed.label) : '');
    }
    hd.appendChild(h('span', 'promo-apply' + (applyReady ? ' ready' : ''), applyState));
    bar.addEventListener('click', openPromo);
    if (!S.lastInspection) return bar;
    var wrap = h('div', 'promo-wrap personal-compact');
    wrap.appendChild(bar);
    var last = h('button', 'promo-last', '上次考察 / 补缺结果 ›');
    last.type = 'button';
    last.addEventListener('click', openInspectionResult);
    wrap.appendChild(last);
    return wrap;
  }

  function openInspectionResult() {
    var r = S.lastInspection;
    var sh = sheet('上次考察结果', { form: 'popup' });
    if (!r) { sh.body.appendChild(muted('尚无考察记录。')); return sh; }
    var card = h('div', 'card u-box');
    card.appendChild(h('h3', 'ui-section-title', r.ok == null ? '组织安排' : r.ok ? '考察通过' : '考察未通过'));
    card.appendChild(kv('考察时间', ymText({ y: r.y, m: r.m || 1 })));
    if (r.seat) card.appendChild(kv('补缺席位', r.seat));
    if (r.rank && r.total) card.appendChild(kv('排序', '第 ' + r.rank + ' / ' + r.total +
      (r.slots ? ' · 录取前 ' + r.slots + ' 名' : '')));
    if (r.strong && r.strong.length) card.appendChild(kv('长板', r.strong.join('、')));
    if (r.weak && r.weak.length) card.appendChild(kv('短板', r.weak.join('、')));
    if (r.reason) card.appendChild(muted(cleanVisible(r.reason)));
    if (r.candidates && r.candidates.length) {
      card.appendChild(h('h3', 'ui-section-title', '同场候选人'));
      r.candidates.forEach(function (c, i) {
        card.appendChild(muted((i + 1) + '. ' + cleanVisible(c.name || '') +
          (c.title ? ' · ' + cleanVisible(c.title) : '') + (c.player ? '（你）' : '')));
      });
    }
    sh.body.appendChild(card);
    sh.body.appendChild(muted('结果快照只保留结论、排序与长短板，不展示精确评分。'));
    if (S.pendingOffer && S.pendingOffer.list && S.pendingOffer.list.length) {
      var pend0 = S.pendingOffer;
      var goChoose = mkBtn('primary', '去择岗（候选池 ' + pend0.list.length + ' 个岗位）', 'wide');
      var goChooseDone = false;
      goChoose.addEventListener('click', function () {
        /* 连点一次 + 候选池已消费/换轮时不碰新池、不抛空引用。 */
        if (goChooseDone) return;
        goChooseDone = true; goChoose.disabled = true;
        if (S.pendingOffer !== pend0) { sh.close(); return; }
        pend0.flowStage = 'choose';
        scheduleSave(); sh.close(); openOffer();
      });
      sh.body.appendChild(goChoose);
    }
    return sh;
  }
  function openPromo() {
    var PR = ST.svc.promote;
    var ca = PR.canApply(S);
    var supplyCfg = ST.cfg.score.seniorVacancies;
    var sh = sheet('仕途进度 · ' + playerRankName(), { form: 'half', foot: ' ' });
    sh.sheet.classList.add('promo-sheet');
    /* 顶部一句话点题；规则长文收进「晋升规则」折叠，不再开篇糊一段灰字 */
    var lead = h('div', 'pm-lead');
    lead.textContent = ca.max ? '已经到最高职级。' : ca.senior ?
      '高层晋升看年度竞选：资格达标后，与候选人同场评分、按排名录取。' :
      '晋升要同时满足层级年限与岗位年限；满足后可自行申请，上级也会随机发起考察。';
    sh.body.appendChild(lead);
    if (S.lastInspection) {
      var lastBtn = mkBtn('ghost', '上次考察 / 补缺结果 ›', 'wide');
      lastBtn.addEventListener('click', openInspectionResult);
      sh.body.appendChild(lastBtn);
    }
    var rules = h('details', 'pm-fold');
    rules.appendChild(h('summary', null, '晋升规则'));
    var ruleTxt = h('div', 'pm-fold-body');
    ruleTxt.textContent = ca.max ? '已经到最高职级。' : ca.senior ?
      '先核对任职、绩效和政绩。每年 ' + supplyCfg.firstMonth + '—' + supplyCfg.lastMonth +
      ' 月可核验一次补缺机会；个人申请与组织考察共用结果。有缺、无缺都计次，久核无缺后有缺的可能逐步增加。'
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
        '从从现在开始记录，不补算往年考察机会。'));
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
          '。') :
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
      var freezeSt = x.key === 'punish' ? punishFreezeState() : null;
      var value = h('span', 'v', freezeSt
        ? '冻结至 ' + freezeSt.untilText + ' · 还剩 ' + freezeSt.remain + ' 个月'
        : (x.curText || ((typeof x.cur === 'number' ? Math.round(x.cur) : x.cur) + (x.unit || ''))) + ' / ' + (typeof x.need === 'number' ? Math.round(x.need) : x.need) + (x.unit || ''));
      if (x.key === 'vacancy') {
        row.style.alignItems = 'flex-start';
        label.style.flex = '0 0 72px';
        value.style.cssText = 'flex:1 1 0;min-width:0;line-height:1.7;';
      }
      row.appendChild(label);
      row.appendChild(value);
      if (x.key === 'punish' &&
          ST.svc.punish && ST.svc.punish.records(S).length) {
        row.classList.add('kv-tap');
        row.title = '点击查看处分记录';
        row.appendChild(h('span', 'pm-more', '记录 ›'));
        row.addEventListener('click', function () { openPunishRecords(S); });
      }
      condCard.appendChild(row);
    });
    sh.body.appendChild(condCard);

    if (!ca.max) {
      /* 只报资格/排名/长短板；评估分、机会、岗位匹配与倍率不进玩家屏。 */
      var stat = h('div', 'pm-stat');
      var s1 = h('div', 'pm-stat-i');
      s1.appendChild(h('b', null, ca.ok ? '已具备资格' : '资格未满'));
      s1.appendChild(h('span', null, '晋升资格'));
      stat.appendChild(s1);
      if (ca.senior && ca.standing) {
        var s4 = h('div', 'pm-stat-i');
        s4.appendChild(h('b', null, '第 ' + ca.standing.rank + ' / ' + ca.standing.total));
        s4.appendChild(h('span', null, '当前排序 · 录取前 ' + ca.standing.slots + ' 名'));
        stat.appendChild(s4);
      }
      var bands0 = null;
      try { bands0 = inspectionBands(ST.svc.promote.S(S)); } catch (e) {}
      if (bands0) {
        var s5 = h('div', 'pm-stat-i');
        s5.appendChild(h('b', null, bands0.strong.join('、')));
        s5.appendChild(h('span', null, '考察长板'));
        stat.appendChild(s5);
        var s6 = h('div', 'pm-stat-i');
        s6.appendChild(h('b', null, bands0.weak.join('、')));
        s6.appendChild(h('span', null, '考察短板'));
        stat.appendChild(s6);
      }
      sh.body.appendChild(stat);
      var detail = h('details', 'pm-fold');
      detail.appendChild(h('summary', null, '考察说明'));
      var db = h('div', 'pm-fold-body');
      var extra = h('div', 'muted');
      extra.classList.add('u-note');
      extra.textContent = ca.senior
        ? (ca.ok && ca.standing
          ? '与候选人同场考察、按排序录取前 ' + ca.standing.slots + ' 名；你当前排序第 ' +
            ca.standing.rank + ' / ' + ca.standing.total + '。'
          : '达到资格且有空缺时才进入竞争。')
        : '满足资格后可申请，组织按绩效、政绩、人脉、僚属、口碑与廉洁综合考察；同岗竞争时排序靠前者占优。' +
          (ca.famBoost && Math.round(ca.famBoost * 1000) !== 1000
            ? '家庭条件对考察有助力（信任与口碑已折半入账）。' : '') +
          (ca.fame ? '本年「风评清廉」在册，组织评价较好。' : '');
      db.appendChild(extra);
      if (ca.senior && ca.vacancyProgress) {
        var vp = ca.vacancyProgress;
        db.appendChild(muted('本级已有效核验 ' + vp.count +
          ' 次；资格不足、查看进度和同年重复提交不计次。'));
      }
      var edName = { bachelor:'本科', master:'硕士', doctor:'博士' }[S.education] || '本科';
      db.appendChild(muted('学历：' + edName + '，对考察有助力；' +
        '年限、政绩、处分和实际岗位空缺条件仍需满足。'));
      detail.appendChild(db);
      sh.body.appendChild(detail);
      if (ca.senior && ca.qualified && ca.vacancy &&
          ['ready', 'open'].indexOf(ca.vacancy.status) >= 0 && ca.standing) {
        sh.body.appendChild(h('h3', null, '本年度候选人 · ' + ca.standing.slots + ' 个名额 / ' +
          ca.standing.total + ' 人'));
        sh.body.appendChild(muted('候选人与你共用资格和评分口径。有缺时按排名录取前 ' +
          ca.standing.slots + ' 名；你通过后优先选择可担任岗位，岗位好坏由自己的选择决定。名单年内固定。'));
        /* 候选人明细收进可展开块：默认只露排名摘要，申请按钮常驻底栏不需长滚 */
        var candBox = h('details', 'pm-cands');
        var myRank = ca.standing.rank;
        candBox.appendChild(h('summary', null, '展开候选人名单 · 你当前排序第 ' + myRank + ' / ' + ca.standing.total));
        ca.standing.rows.forEach(function (r, index) {
          var line = h('div', 'pm-candidate');
          var hd = h('div', 'pm-cand-hd');
          hd.appendChild(h('span', 'pm-rank' + (r.player ? ' me' : ''), String(index + 1)));
          hd.appendChild(h('b', null, r.label));
          hd.appendChild(h('span', 'pm-score', index === 0 ? '综合评价居首' : index === 1 ? '综合评价靠前' : '综合评价居后'));
          if (index < ca.standing.slots) hd.appendChild(h('span', 'pm-in', '录取范围'));
          line.appendChild(hd);
          var p = r.player ? S : r.profile, sc = r.player ? PR.seniorScore(S) : r;
          line.appendChild(h('div', 'pm-cand-sub', p.post.deptName + ' · ' + p.post.title));
          line.appendChild(h('div', 'pm-cand-sub', p.age + '岁 · ' +
            ({ bachelor: '本科', master: '硕士', doctor: '博士' }[p.education] || '本科') +
            ' · 本级 ' + E.getTenure(p, 'rank') + ' 年 · 本岗 ' + E.getTenure(p, 'post') + ' 年'));
          if (r.player) {
            var myBands = '';
            try { myBands = inspectionText(PR.S(S)); } catch (e) {}
            if (myBands) line.appendChild(h('div', 'pm-cand-sub', myBands));
          }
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
    btn.addEventListener('click', function () {
      if (!canAsk || btn.disabled) return;
      btn.disabled = true;
      confirmSheet('确认申请', '申请一年只有一次，提交即占用本年名额，未通过也要等次年。确定提交？', function () {
      S.promoAskY = S.date.y;          // 申请即占用本年名额
      var r = PR.tryPromote(S);
      if (!r.called) {
        if (!r.vacancyChecked) S.promoAskY = null;  // 无缺核验已经提交，保留本年记录。
        else scheduleSave();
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
        scheduleSave();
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
        var bandsF = null;
        try { bandsF = inspectionBands(PR.S(S)); } catch (e) {}
        S.lastInspection = { y: S.date.y, m: S.date.m, ok: false,
          senior: !!r.info.senior, rank: r.rank || null,
          total: r.info.standing ? r.info.standing.total : null,
          slots: r.info.standing ? r.info.standing.slots : null,
          strong: bandsF ? bandsF.strong : [], weak: bandsF ? bandsF.weak : [],
          candidates: r.info.standing && r.info.standing.rows ? r.info.standing.rows.map(function (x) {
            return { name: x.label || x.name, title: x.profile && x.profile.post ? x.profile.post.title : x.title,
              player: !!x.player };
          }) : [],
          reason: r.info.senior ? '未进入本轮录取范围，本年度不再重复考察。' :
            '本次申请未通过。停留时间会累积为下次的优势，补齐短板再申请。' };
        scheduleSave();
        sh.close();
        render();
        openInspectionResult();
      }
      }, { yesText: '提交申请' });
    });
    if (sh.foot) sh.foot.appendChild(btn);
    else sh.body.appendChild(btn);
    return sh;
  }

  function alertBox(msg) {
    var sh = sheet('提示', { form: 'popup' });
    var d = h('div', 'u-lead');
    d.textContent = msg;
    sh.body.appendChild(d);
    var b = mkBtn('primary');
    b.style.cssText = 'width:100%;';
    b.textContent = '知道了';
    b.addEventListener('click', sh.close);
    sh.body.appendChild(b);
  }


  /* 面板数值精度：小额单位（万元/年、万元/亩、%/年）保留 1 位小数，
   * 其余按整数，避免「居民收入 2.4 万」被四舍五入成「2 万」。 */

  /* ---------------- 3.4.2 条线（部门）面板 ----------------
   * 用户 m05689 ③⑤：市直部门看到的是「部门那套」，不是辖区政府那套。
   * 3.4.2：环境/债务/地块 三格替换为 部门预算 / 年度重大项目·专项 / 条线专项指标；
   * GDP、财政收入、人口、收入、地价、融资成本 沿用辖区口径作背景。 */
  /* 委员会机关本身（镇/县/市/省委员会、街道工委、纪委）不是政府组成部门，
   * 没有「部门预算 / 编制」这套条线口径——治理页部门条
   * 应像政府正副职一样不展示（用户 2026-11-18 截图：「部门 · 青坪镇委员会」）。
   * 委员会工作部门（县委办/组织部等）不在此列，它们有独立预算口径，照常展示。 */

  /* 局部确定性哈希（FNV-1a）：同一局面每次渲染得到同一个数 */

  function eventCard() {
    if (!ST.view.events) return h('div', 'card', '事件页暂不可用');
    /* 用户 2026-11-09：办完一件事不做整屏闪烁刷新——走免动画重绘，
     * 数据（已办标记/名额/左栏数值）即时就位，观感是局部更新。 */
    return ST.view.events.card(S, onEventChanged);
  }

  var saveTimer = null;
  var saveFailNoted = false;
  var SAVE_MERGE_MS = 400;
  function flushSave() {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    /* 落盘失败不得静默（外部分析 R8）：写入被拒时提示一次，恢复后清标记；
     * Android 入队成功≠落盘，真正确认走设置页「存档校验」的 flush 回执。 */
    if (ST.rt.save.write(S)) { saveFailNoted = false; return true; }
    if (!saveFailNoted) {
      saveFailNoted = true;
      if (ST.view.toast) ST.view.toast('自动存档写入失败，进度可能未保存');
    }
    return false;
  }
  /* 统一防抖写档（2026-12-22）：自动存档一律走这里合并成一次落盘——首笔起
   * 400ms 窗口，窗口内的后续操作并入同一次写。玩家主动确认的场合（显式保存/
   * 导出/导入/存档校验）与页面隐藏、关闭、卸载走 flushNow 立即落盘，不等定时器。 */
  function scheduleSave() {
    /* 非浏览器环境（Node 探针/回归）没有页面生命周期兜底，延后只会丢写：直接写。 */
    if (typeof document === 'undefined' || !document.addEventListener) { flushSave(); return; }
    if (!saveTimer) saveTimer = setTimeout(flushSave, SAVE_MERGE_MS);
    hookSaveFlush();
  }
  /* 取消挂起的合并写：删自动档/读档/重开前调用。flushSave 读的是当前 S，
   * 定时器不会写回旧值，但会把刚删掉的自动档重新写出来。 */
  function cancelPendingSave() {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
  }
  /* 排空宿主写队列并如实回报（入队≠落盘）。notify=true 时未确认落盘要提示玩家。 */
  function confirmLanded(notify) {
    var info = (typeof window !== 'undefined' && window.ST_STORAGE_INFO) || null;
    if (!info || typeof info.flush !== 'function') return true;   /* 无桥接信息：不冒充失败 */
    var ok = !!info.flush();
    if (!ok && notify && ST.view.toast) {
      ST.view.toast(info.mode === 'memory'
        ? '当前为内存模式，存档不落盘（刷新即丢）'
        : '存档落盘未确认，可在设置页用「存档校验」复核');
    }
    return ok;
  }
  /* 强制立即落盘：取消挂起 → 立即写 auto（失败提示照旧）→ 排空宿主队列。 */
  function flushNow(notify) {
    var written = flushSave();
    return written && confirmLanded(notify);
  }
  function hookSaveFlush() {
    if (hookSaveFlush._hooked) return;
    hookSaveFlush._hooked = true;
    /* 隐藏/卸载都要「先写后排空」：桥接层自己的 pagehide 监听注册得更早，
     * 只写不排空时，我们这次写入会排在它排空之后而留在队列里。 */
    var hard = function () { flushNow(false); };
    document.addEventListener('visibilitychange', function () { if (document.hidden) hard(); });
    window.addEventListener('pagehide', hard);
    window.addEventListener('beforeunload', hard);
  }
  function onEventChanged() {
    /* 性能：先更新 UI，存档延后合并写（生涯后期存档 MB 级，
     * 同步写+fsync 是点击迟滞主因）；进月/切后台时 flush。 */
    scheduleSave();
    /* 用户 2026-11-10：办完一件事不整屏重绘（render 会 clear(root) 重建三栏，
     * 观感就是「选完刷新了一下」）。改成只把受影响的块原地换内容：
     * 事件区、档案（计数）、自身状态（含考核头行）、底部按钮。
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
    rebuildBlock('perf', perfCard);         /* 本年考核分数变了 */
    rebuildBlock('local', localPageCard);   /* 一方三子 tab：指标/名册/关系即时同步 */
    rebuildBlock('assets', assetCard);      /* 涉腐所得等资产变化即时同步 */
    rebuildBlock('family', familyCard);
    /* 底部操作条与悬浮主钮：待办数、文案都在变，原地更新（不再拆建） */
    ensureBodyParts();
    updateWorkspace();
    return true;
  }

  function endingCard() {
    if (S.over && ST.rt.engine.finalizeOver) ST.rt.engine.finalizeOver(S);
    var e = S.over && S.over.ending;
    var tierKey = (e && e.key) || 'safe';
    var card = h('div', 'card ending ending-' + tierKey);
    card.appendChild(h('div', 'ending-kicker', ymText(S.date) + ' · 这一局到这里'));
    card.appendChild(h('div', 'tier', e ? e.name : '本局结束'));
    card.appendChild(h('div', 'phrase', cleanVisible((e && e.phrase) || '到点下车。')));
    var SEAL_TXT = { jailed: '移送司法', dismissed: '撤职去职', exhausted: '倒在任上',
      thin: '档案留痕', safe: '平安落地', retired: '功成身退', renowned: '青史留名' };
    var endSeal = h('div', 'doc-seal ending-seal seal-' + tierKey);
    endSeal.appendChild(h('div', 's-main', SEAL_TXT[tierKey] || '本局结束'));
    card.appendChild(endSeal);
    var years = Math.round(S.over && S.over.years != null ? S.over.years
      : ((S.stats && S.stats.months) || 0) / 12);
    var fullTitle = (S.over && S.over.fullTitle) ||
      ((ST.svc.postpath && ST.svc.postpath.fullTitle) ? ST.svc.postpath.fullTitle(S) : '');
    var kpis = h('div', 'ending-kpis');
    [['终局职务', fullTitle || playerRankName()],
     ['职级', playerRankName()],
     ['在职', years + ' 年 · ' + Math.round(S.age) + ' 岁'],
     ['入职', (cal() ? cal().baseOf(S) : 2026) + ' 年'],
     ['政绩累计', String(Math.round(ST.model.polTotal(S)))],
     ['年金累计', fmtMoney((ST.svc.asset && ST.svc.asset.init ? ST.svc.asset.init(S).annuity : 0) || 0)]
    ].forEach(function (k) {
      var cell = h('div', 'ending-kpi');
      cell.appendChild(h('span', null, k[0]));
      cell.appendChild(h('b', null, k[1]));
      kpis.appendChild(cell);
    });
    card.appendChild(h('p', 'ending-life',
      (cal() ? cal().baseOf(S) : 2026) + ' 年入职，最高走到' +
      (fullTitle || playerRankName()) + '，在职 ' + years + ' 年，' +
      Math.round(S.age) + ' 岁收官。'));
    card.appendChild(kpis);
    card.appendChild(h('h3', 'ui-section-title', '五本账 · 终局'));
    card.appendChild(ledgerDashboard());
    var payRow = h('div', 'ui-entry-row');
    var cashV = (ST.svc.asset && ST.svc.asset.detail) ? ST.svc.asset.detail(S) : {};
    var cashBtn = mkBtn('ghost', (cashV.illegal > 0 ? '总现金 ' : '现金 ') + fmtMoney(cashV.totalCash || 0) + ' ›', 'sm');
    cashBtn.addEventListener('click', function () { openCashModal(); });
    payRow.appendChild(cashBtn);
    card.appendChild(payRow);
    if (S.over && S.over.settlement) {
      card.appendChild(h('h3', 'ui-section-title', '生涯结算'));
      card.appendChild(settlementEl(S.over.settlement));
    }
    var cv = archiveEntries().filter(function (x) { return x.kind === '任职'; }).slice(-10);
    if (cv.length) {
      card.appendChild(h('h3', 'ui-section-title', '任职履历'));
      var tl = h('div', 'ending-timeline');
      cv.forEach(function (x) {
        var row = h('div', 'ending-tl-row');
        row.appendChild(h('span', 'ui-flow-month', ymText(x)));
        row.appendChild(h('span', null, cleanVisible(x.title)));
        tl.appendChild(row);
      });
      card.appendChild(tl);
      var allCv = archiveEntries().filter(function (x) { return x.kind === '任职'; });
      if (allCv.length > cv.length) {
        var moreCv = mkBtn('ghost', '查看全部履历（' + allCv.length + ' 条）›', 'sm');
        moreCv.addEventListener('click', openCvSheet);
        card.appendChild(moreCv);
      }
    }
    if (S.over.judgment) {
      /* 结局不露刑期与涉案金额（2026-12-21）：只说定性与从宽情节，
       * 具体裁判不在生涯结算屏报数。 */
      var j = S.over.judgment;
      card.appendChild(h('div', 'phrase', '双开并移送司法'));
      var leniency = [j.confession ? '如实交代，已从宽' : '',
        j.fullRestitution ? '主动足额退赃，已从宽' : '']
        .filter(Boolean).join(' · ');
      if (leniency) card.appendChild(h('div', 'muted', leniency));
    }
    if (ST.svc.punish) {
      var recN = ST.svc.punish.records(S).length;
      if (recN) {
        var recBtn = mkBtn('ghost');
        recBtn.textContent = '处分记录（' + recN + '）';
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
  function chairTermCard() {
    var due = ST.rt.engine.chairTermDue && ST.rt.engine.chairTermDue(S);
    if (!due) return null;
    var card = h('div', 'card ending');
    card.appendChild(h('div', 'tier', '任期结算 · 第' + due.termNo + '任期届满'));
    card.appendChild(h('div', 'phrase',
      '主席任职已满 ' + due.servedMonths + ' 个月。以下为本任期结算，确认后连任进入下一任期。'));
    card.appendChild(settlementEl(due.settlement));
    var ok = mkBtn('primary', '确认连任');
    ok.style.marginTop = 'var(--st-sp-12)';
    ok.addEventListener('click', function () {
      ST.rt.engine.ackChairTerm(S);
      scheduleSave();
      pushLog('任期结算已确认，连任进入下一任期。');
      render();
    });
    card.appendChild(ok);
    return card;
  }

  /* 最近动态弹窗（原主屏底部日志区已移除，详见 2026-11-13 用户要求；
   * 仅保留弹窗入口，从设置菜单「最近动态」打开）：按 8 条一页切成 .st-pane，一屏一段。 */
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
    return sheet('最近动态（本会话最近 60 条）', { level: 'L3', form: chunks.length > 1 ? 'half' : 'popup', panes: panes, foot: '按页翻看，每页一小段，不做一长段滚动。' });
  }

  /* 交互阻断优先级单一真源在 view-events.js（blockingPriority：
   * 局终 > 审查 > 突发 > 择岗 > 必办 > 述职）。CTA 文案、step() 进月拦截、
   * 进月后/读档/mount 自动弹窗都读它，本文件不再复制顺序。 */
  function blockingPriority(state, opts) {
    return V.events && V.events.blockingPriority
      ? V.events.blockingPriority(state || S, opts) : null;
  }

  /* Shared primary action: current blocking task, routine work, then month end.
   * 文案只在这里算一份，nextButton（新建）与 syncNextButton（原地更新）共用，
   * 免得两处复制逻辑改一漏一。注意力已不足以亲办任何剩余事项时（为 0，或
   * 只剩 1 点而余下全是大事），CTA 直接指向不耗注意力的处置——原只说
   * 「查看待办 · 还需 X 件」，玩家点进去面对全灰的亲办选项，不知还能
   * 转交/暂缓/退回（真机问题 2026-12-21）。点击去向不变：step() 仍去待办。 */
  function primaryActionState() {
    var pend = ST.view.events && ST.view.events.pendingCount
      ? ST.view.events.pendingCount(S) : 0;
    var incident = V.events && V.events.incidentPending && V.events.incidentPending(S);
    var reqN = V.events && V.events.requiredLeft ? V.events.requiredLeft(S) : 0;
    /* 年终述职自评：年结后触发一次，不占月度名额，优先级最低（真源
     * blockingPriority），更高阻断处置完后进月前仍会先述职。本函数只算
     * 状态、绝不弹窗：此前在这里 openAnnualSelfEval() 后 return undefined，
     * nextButton/syncNextButton 读 state.waiting 直接抛错、述职一触发就崩
     * （P0，2026-12-21）；弹窗改由 step() 点 CTA 时开。 */
    var annual = pendingAnnualSelfEval();
    /* 已算好的布尔传给真源，免它重复扫实例；先后只由真源定。 */
    var top = blockingPriority(S, { flags: {
      over: !!S.over, review: !!S.pendingReview, incident: !!incident,
      required: reqN > 0, offer: !!S.pendingOffer, annual: !!annual } });
    var blocked = !!top;
    /* 月度节奏（2026-12-21）：未亲办不拦进月，CTA 明说自动处置。 */
    /* CTA 文案与 openOffer 实际去向对齐：只有晋升/补缺先看考察结果，
     * 轮岗/重用/闲职/降级直达择岗屏（此前一律写「查看考察结果」，
     * 点进去却是择岗，文案与去向不符——功能触发审计 2026-12-22）。 */
    var offerNeedsResult = S.pendingOffer && S.pendingOffer.flowStage !== 'choose' &&
      (S.pendingOffer.type === 'promote' || S.pendingOffer.seniorYear != null ||
        !!(S.pendingOffer.contest &&
          ((S.pendingOffer.contest.items && S.pendingOffer.contest.items.length) ||
           (S.pendingOffer.contest.lines && S.pendingOffer.contest.lines.length))));
    var MN = ['一','二','三','四','五','六','七','八','九','十','十一','十二'];
    var nextM = MN[(S.date.m) % 12];
    /* 文案只按真源给出的最高阻断映射，不在此重排先后。 */
    var text = top === 'over' ? '重新开局'
      : top === 'review' ? '处理组织审查'
      : top === 'incident' ? '处置突发事件'
      : top === 'offer' ? (offerNeedsResult ? '查看考察结果' : '去择岗')
      : top === 'required' ? '先定必办'
      : top === 'annual' ? '完成年度述职'
      : '进入' + nextM + '月';
    /* 角标只挂得对文案时才出：必办文案挂必办件数，普通进月挂余件；
     * 更高阻断叠加必办时不把「N 件」张冠李戴到别的文案上。 */
    var reqText = top === 'required';
    return { left: pend, reqN: reqN, annualSelfEval: !!annual, blocking: top,
      waiting: blocked && top !== 'over', free: null, text: text,
      badge: reqText ? reqN + ' 件'
        : (!blocked && pend > 0) ? '余 ' + pend + ' 件' : '' };
  }
  /* 胶囊防重入：确认弹窗已开/任意浮层在场时再点不叠第二层；
   * 确认回调带开窗时状态签名，状态已变（stale 确认）不再进一月。 */
  var primaryConfirmOpen = false;
  function primaryStateSig(state) {
    return [S.date.y, S.date.m, (S.stats && S.stats.months) || 0,
      state.text, state.left, state.reqN, state.waiting ? 1 : 0,
      S.over ? 1 : 0].join('|');
  }
  function primaryClick() {
    if (primaryConfirmOpen) return;
    /* 只挡未退场的浮层：确认点确定后退场 180ms 内再点胶囊是下一月的
     * 有意操作（stale 签名守卫防重复进月），不该被退场层吞掉。 */
    if (document.querySelector('.cfg-panel:not(.closing)')) return;
    var state = primaryActionState();
    if (!state.waiting && !S.over && state.left > 0) {
      var sig = primaryStateSig(state);
      primaryConfirmOpen = true;
      confirmSheet('这个月就到这里？',
        '余下 ' + state.left + ' 件未亲办，将自动交办或暂缓，后果照常入账。',
        function () {
          primaryConfirmOpen = false;
          if (primaryStateSig(primaryActionState()) !== sig) return;
          step();
        },
        { onClose: function () { primaryConfirmOpen = false; } });
      return;
    }
    step();
  }
  function nextButton() {
    var state = primaryActionState();
    /* 还有待办时不是「结束本月」：用 M3 次级强调的 tonal 按钮，「结束本月」才用实心。 */
    var next = mkBtn(state.waiting ? 'tonal' : 'primary');
    next.setAttribute('data-focus-key', 'primary-action');
    next.textContent = state.text;
    next.disabled = false;
    var badge0 = h('span', 'fab-badge', state.badge || '');
    badge0.hidden = !state.badge;
    next.appendChild(badge0);
    /* M3 扩展 FAB 规格：主操作带前置图标（slot="icon"）；容器高度在 CSS 里给 56dp */
    var ic = h('span','ic');
    ic.innerHTML = ico('arrow_forward');
    next.appendChild(ic);
    next.addEventListener('click', primaryClick);
    return next;
  }

  /* 记录弹窗：只列真处分（含已解除，5.3 recordPermanent）；审查无处分不入档展示。
   * 档案跟着局走：局终（endingCard）仍可查，开新局后随档案清空。 */
  function punishImpactEl(p) {
    var box = h('div', 'card u-box');
    box.appendChild(h('h3', 'ui-section-title', '处分影响'));
    var info = punishPeriodInfo(p);
    box.appendChild(muted(info.periodLine + '。'));
    info.impacts.forEach(function (t) { box.appendChild(muted('· ' + t)); });
    return box;
  }
  function openPunishRecords(s2, focusPunish) {
    var recs = ST.svc.punish.records(s2);
    var listForm = recs.length > 2 ? 'half' : 'popup';   /* 空态/一两条 popup，不撑半屏 */
    var sh = sheet('处分记录', { level: 'L3', form: focusPunish ? 'full' : listForm });
    function backBtn() {
      var b = mkBtn('ghost', '‹ 返回记录列表', 'wide');
      b.addEventListener('click', renderList);
      return b;
    }
    function renderPunish(p) {
      sh.setForm('full');   /* 处分文书原件整页，列表半屏 */
      clear(sh.body); sh.body.classList.remove('sheet-scroll');
      sh.body.appendChild(h('p', 'ui-note', '个人 · 档案 · 处分'));
      sh.body.appendChild(punishDocEl(p));
      sh.body.appendChild(punishImpactEl(p));
      sh.body.appendChild(backBtn());
    }
    function renderList() {
      sh.setForm(listForm);
      clear(sh.body); sh.body.classList.add('sheet-scroll');
      if (!recs.length) {
        sh.body.appendChild(h('p', 'ui-empty', '暂无处分记录。'));
        return;
      }
      if (recs.length) {
        sh.body.appendChild(h('h3', 'ui-section-title', '处分决定 · 终身留存'));
        recs.slice().reverse().forEach(function (p) {
          var row = h('button', 'arch-row link arch-penalty'); row.type = 'button';
          row.appendChild(h('span', 'arch-when', ymText(p)));
          var mid = h('div', 'arch-mid');
          mid.appendChild(h('div', 'arch-t', cleanVisible(p.name || '处分')));
          mid.appendChild(h('div', 'arch-b', punishPeriodInfo(p).statusLine));
          row.appendChild(mid); row.appendChild(h('span', 'arch-go', '文书 ›'));
          row.addEventListener('click', function () { renderPunish(p); });
          sh.body.appendChild(row);
        });
      }
    }
    if (focusPunish) renderPunish(focusPunish);
    else renderList();
    return sh;
  }
  function doReset() {
    confirmSheet('重开一局', '自动存档会被清除，手动存档保留。确定重开？', function () {
    /* 用户 m10955①：原来这里传 newRun(0)，而 E.newRun 的种子逻辑是
     * `if (!seed && seed !== 0) seed = Date.now()` —— 传 0 会被当成「明确指定 0」，
     * 于是每次重开都是同一个世界、同一批事件，看起来像「点了没反应，
     * 非得刷新页面才换一局」。这里不传参，让它按时间取种子。 */
    cancelPendingSave();               /* 先撤挂起的合并写，别把刚清掉的旧局写回去 */
    ST.rt.save.clear();
    S = ST.rt.engine.newRun();
    flushSave();                       /* 新局立即落盘，不等防抖窗口 */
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
    cachedTabbar = cachedFab = cachedTopbar = null;
    render();
    /* 重开=重新立名、重新入职，不刷新页面也要走完整流程 */
    openStart(function () {
      if (S.entry && !S.entry.accepted && !S.over) openEntry();
    });
    });
  }

  /* ---- body 级部件缓存（触控流畅度，2026-12-15）----
   * render() 原来每次把 actions/tabBar/floatMain/topBar 拆掉重建：四个部件里
   * 十几个 md- 官方组件（lit 元素，含 shadow DOM 与 ripple 控制器）全部重新
   * 升级、重新布局，页签切换和进月都卡在这一下。改为「首次创建、之后原地
   * 更新」：部件 DOM 不动，只同步文本 / disabled / active 态。
   * 契约保持：类名不变（refreshModalState 按 .actions/.tabbar/.fab-main/
   * .app-topbar 查询）、nextButton 的 data-focus-key 不变、S.over 时 disabled。 */
  var cachedTabbar = null, cachedFab = null, cachedTopbar = null;

  /* 形态变了（tonal↔primary，每月至多一次）才重建：官方组件的实心/次级配色
   * 长在标签名上，类名切不动视觉；平时仍走原地更新，不付重建成本。 */

  /* 主操作钮的文案与形态只由这几个状态决定，逐项同步、不变就不写。 */
  function syncNextButton(btn) {
    if (!btn) return;
    var state = primaryActionState();
    var kind = state.waiting ? 'tonal' : 'primary';
    var txt = state.text;
    if (btn.getAttribute('data-kind') !== kind) {
      btn.setAttribute('data-kind', kind);
      btn.classList.toggle('tonal', kind === 'tonal');
      btn.classList.toggle('primary', kind === 'primary');
    }
    var tn = btn.firstChild;
    if (!tn || tn.nodeType !== 3) { btn.insertBefore(document.createTextNode(txt), btn.firstChild); }
    else if (tn.textContent !== txt) tn.textContent = txt;
    btn.classList.toggle('blocking', !!state.waiting);
    var bd = btn.querySelector('.fab-badge');
    if (!bd) { bd = h('span', 'fab-badge'); btn.appendChild(bd); }
    bd.textContent = state.badge || ''; bd.hidden = !state.badge;
    btn.disabled = false;
    /* CTA 只在事件页常驻（对稿 s04）；个人/家业/一方不占底栏高度。
     * 阻断态（局终/审查/突发/择岗/必办/述职）例外：入口必须随处可见，
     * 否则玩家在个人页看不到下一步。顺序由 CSS order 保证 CTA 在页签上方。 */
    var fabVisible = !(curTab() !== 'events' && !state.waiting && !S.over);
    if (cachedFab) cachedFab.classList.toggle('fab-hidden', !fabVisible);
    /* 底部留白与胶囊显隐同源（app.css body.primary-visible）：阻断/局终
     * 在个人/家业/一方出现胶囊时内容底部留 84px，隐藏时只留 16px。 */
    document.body.classList.toggle('primary-visible', fabVisible);
  }

  function updateTabbar() {
    if (!cachedTabbar) return;
    var t = curTab();
    var idx = 0;
    Array.prototype.forEach.call(cachedTabbar.children, function (tab, i) {
      var on = tab.getAttribute('data-tab') === t;
      if (on) idx = i;
      tab.classList.toggle('on', on);
      if (on) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });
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
    if (!cachedTabbar) {
      old = $('.tabbar'); if (old) old.parentNode.removeChild(old);
      cachedTabbar = tabBar();
      document.body.appendChild(cachedTabbar);
    } else updateTabbar();
    if (!cachedFab) {
      old = $('.fab-main'); if (old) old.parentNode.removeChild(old);
      cachedFab = floatMain();
      document.body.appendChild(cachedFab);
      /* 首次创建也要同步显隐/文案：此前只在已缓存分支 updateFab，
       * 首帧（启动/读档/重开清缓存后）通栏默认可见，个人页也带红通栏，
       * 切一次页才走同步分支消失（wang 真机视频 2026-12-22）。 */
      updateFab();
    } else updateFab();
    if (!cachedTopbar) {
      old = $('.app-topbar'); if (old) old.parentNode.removeChild(old);
      cachedTopbar = topBar();
      document.body.insertBefore(cachedTopbar, document.body.firstChild);
    } else updateTopbar();
  }

  /* ---------------- 交互 ---------------- */
  var stepBusy = false;
  function step() {
    if (!S || stepBusy) return;
    if (S.over) { doReset(); return; }
    /* 防连点只锁真正进月那一步：阻断态开屏（审查/突发/择岗/述职）不占锁，
     * 否则处置完突发立刻点 CTA 会被 350ms 锁吞掉、看起来像按钮没反应
     * （触发审计 2026-12-22 实测轮岗 CTA 被吞）。 */
    flushSave();
    if (S._named && S.entry && !S.entry.accepted) { openEntry(); return; }
    /* 进月拦截只认 blockingPriority 真源的最高阻断（局终已在上方处理）：
     * 审查不处置不放行下月、处置时当月未出的突发自动顺延下月
     * （用户 2026-11-11）；突发须强制处置、关弹窗不解除（2026-11-09）；
     * 待择岗未定不放行、直接弹择岗浮层，否则任命永远不落地
     * （用户 m02947；择岗高于必办——调走不管旧事）；必办堵门跳事件页
     * 亲自定案；述职最后，进月前先归档
     * （弹窗只在这里开，primaryActionState 只报状态不弹窗）。 */
    var top = blockingPriority(S);
    if (top === 'review' && ST.view.events && ST.view.events.openReview) {
      ST.view.events.openReview(S, onEventChanged);
      return;
    }
    if (top === 'incident' && ST.view.events && ST.view.events.openIncident) {
      ST.view.events.openIncident(S, null, onEventChanged);
      return;
    }
    if (top === 'offer' && ST.svc.offers) { openOffer(); return; }
    if (top === 'required') {
      setTab('events');
      if (ST.view.toast) ST.view.toast('有必办事项已恶化，必须亲自定案后才能进入下月');
      render();
      return;
    }
    if (top === 'annual') { openAnnualSelfEval(); return; }
    /* 月度节奏（2026-12-21）：未亲办事项不拦进月，advanceMonth 按性质
     * 自动交办/暂缓并入账排后果；注意力耗尽可直接进下月。 */
    stepBusy = true;
    setTimeout(function () { stepBusy = false; }, 350);
    var r = ST.rt.engine.nextMonth(S);
    if (r.log && r.log.length) {
      r.log.slice(1).forEach(function (t) { logAll.unshift(t); });
      if (logAll.length > 60) logAll.length = 60;
      pushLog(r.log.length === 1 ? r.log[0]
        : nowLabel() + '：' + r.log[0] + '（另有 ' + (r.log.length - 1) + ' 条，设置里看最近动态）');
    }
    else if (S.date.m === 1) pushLog(nowLabel() + '开始了。');
    if (S.over) { pushLog('本局结束：' + (S.over.ending ? S.over.ending.name : '')); setTab('home'); }
    /* 进月后自动弹窗只弹 blockingPriority 真源的最高阻断：
     * 审查处置时当月未出的突发已顺延下月，不会出现「审查完了又弹本月
     * 突发」；突发每月最多弹一次（maybePopIncident）；晋升/重用产生的
     * 待择岗必须当场弹窗（用户 m02917：只进日志不弹，玩家永远不知道要
     * 择岗，人事窗口从此卡死）；择岗高于必办（调走不管旧事，旧必办随
     * 交接移交继任者，见 offers.apply 落岗移交）。必办/述职不自动弹窗
     * （旧行为不变），局终不弹窗。 */
    var topNow = blockingPriority(S);
    var incShown = topNow === 'incident' && maybePopIncident();
    scheduleSave();
    render();
    if (topNow === 'review' && ST.view.events && ST.view.events.openReview) {
      setTimeout(function () {
        ST.view.events.openReview(S, onEventChanged);
      }, 400);
    } else if (incShown) {
      setTimeout(function () {
        ST.view.events.openIncident(S, null, function () {
          render();
          /* 突发处置后重算真源：轮到择岗才拉择岗（择岗高于必办）。 */
          if (blockingPriority(S) === 'offer') openOffer();
        });
      }, 400);
    } else if (topNow === 'offer') {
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

  /* 进游戏入口链（重开 mount / 读档恢复）统一自动弹窗：按
   * blockingPriority 真源只弹最高阻断——审查/突发/择岗/述职进游戏
   * 即弹，不再靠玩家自己找 CTA+横幅（此前 mount 只弹择岗、读档只弹
   * 审查/择岗，审查/突发/述职重开后不弹）。必办无弹窗形态（事件页
   * 重卡+胶囊直达），局终不弹。突发重开重弹：incidentShown 只防
   * 同月进月重复弹，杀进程时弹窗未处置的突发进游戏必须再弹。 */
  function popTopBlockingOnEntry(delay) {
    if (!S || S.over) return false;
    var top = blockingPriority(S);
    var ms = delay == null ? 300 : delay;
    if (top === 'review' && V.events && V.events.openReview) {
      setTimeout(function () { V.events.openReview(S, onEventChanged); }, ms);
      return true;
    }
    if (top === 'incident' && V.events && V.events.openIncident) {
      if (S.monthEvents) S.monthEvents.incidentShown = true;
      setTimeout(function () { V.events.openIncident(S, null, onEventChanged); }, ms);
      return true;
    }
    if (top === 'offer') { setTimeout(openOffer, ms); return true; }
    if (top === 'annual') { setTimeout(openAnnualSelfEval, ms); return true; }
    return false;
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
   * sheet(title, opts)  opts = {form:'popup'|'half'|'full', level, panes, active, foot, onPane, onClose}
   *   form    人因三档必填（弹窗/半屏/整页），调用点逐个显式归档，不靠默认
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
    var bars = document.querySelectorAll('.tabbar, .fab-main, .app-topbar');
    Array.prototype.forEach.call(bars, function (el) {
      var btns = el.querySelectorAll('button');
      if (n > 0) {
        el.setAttribute('data-modal-block', '1');
        el.setAttribute('inert', '');
        el.setAttribute('aria-hidden', 'true');
        el.style.pointerEvents = 'none';
        /* 实底遮罩已盖住底层，不再整层 opacity 置灰（组层残留=重影） */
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
      /* 退场中的顶层也保持 inert，不能被本同步摘掉（键盘重触发防护） */
      if (i === n - 1 && !p.classList.contains('closing')) p.removeAttribute('inert');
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
    /* 退场动画中的层已不可交互，Esc 落到其下一层，别被吞掉 */
    panels = Array.prototype.filter.call(panels, function (p) {
      return !p.classList.contains('closing');
    });
    if (!panels.length) return;
    var top = panels[panels.length - 1];
    if (top.getAttribute('data-locked')) return;
    if (ev.preventDefault) ev.preventDefault();
    var x = top.querySelector('.st-x');
    if (x) x.click();                                          /* 让该浮层自身关闭流程完整跑完 */
    else if (top.parentNode) top.parentNode.removeChild(top);  /* 兜底：带 parentNode 守卫 */
    refreshModalState();
    /* 事件层浮层有 250ms 淡出，动画结束再同步一次（300ms 留余量） */
    setTimeout(refreshModalState, 300);
  }

  /* 安卓返回键：宿主先问这里，有弹窗就关最顶层并消费，无弹窗才走双击退出。 */
  V.closeTopSheet = function () {
    var panels = Array.prototype.filter.call(
      document.querySelectorAll('.cfg-panel'), function (p) {
        return !p.classList.contains('closing');
      });
    if (!panels.length) return false;
    var top = panels[panels.length - 1];
    if (top.getAttribute('data-locked')) return true;
    var x = top.querySelector('.st-x');
    if (x) x.click();
    else if (top.parentNode) top.parentNode.removeChild(top);
    refreshModalState();
    setTimeout(refreshModalState, 300);
    return true;
  };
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
  function ensureOfferClick() {
    /* 待择岗只从底部 CTA 与事件页横幅进入，不劫持档案/子 tab 点击。 */
  }

  function sheet(title, opts) {
    opts = opts || {};
    /* 单例浮层（外部报告 P1/P2-1，2026-12-22）：opts.key 标识同类流程屏
     * （组织通知/考察结果/择岗/确认去向），同 key 未关闭层已在栈上时直接
     * 复用、绝不叠第二层——连点排队、CTA 重拉、定时重弹都只生效一次。
     * opts.owner 为流程状态对象（pendingOffer）：同 key 但 owner 已换
     * （上一轮残留层）则先关残留再开新层，不把旧流程的屏复用给新一轮。
     * 复用时 inst.reused=true，调用方据此跳过重复建内容。 */
    if (opts.key) {
      var sameKey = sheetStack.filter(function (x) {
        return x.key === opts.key && !x.closed;
      });
      for (var ski = 0; ski < sameKey.length; ski++) {
        if (!opts.owner || sameKey[ski].owner === opts.owner) {
          sameKey[ski].reused = true;
          return sameKey[ski];
        }
        sameKey[ski].close();   /* 上一轮残留层：清掉再开本轮 */
      }
    }
    var level = opts.level || 'L4';
    var defs = (opts.panes && opts.panes.length) ? opts.panes : null;
    var trigger = opts.trigger || document.activeElement;      /* 打开前的焦点，关闭时还原 */

    /* 弹窗宿主：宿主带 .cfg-panel 类名维持查询契约
     * （refreshModalState / sheetEscHandler / ensureOfferClick / ui.js 都按它找），
     * 遮罩、焦点陷阱与 Esc 由官方组件自带；.cfg-sheet 仍作内容壳，样式契约不变。 */
    var mask = h('div', 'cfg-panel form-' + (opts.form || 'half'));
    if (opts.locked) mask.setAttribute('data-locked', '1');
    if (opts.key) mask.setAttribute('data-sheet-key', opts.key);
    mask.setAttribute('data-level', level);
    var sheetEl = h('div', 'cfg-sheet');
    sheetEl.setAttribute('data-level', level);

    /* 半屏抽屉把手：真元素可拖拽关闭（对齐设计稿 grab，下拖 >70px 关闭，
     * 未过阈值同曲线弹回）。整页/弹窗形态由 CSS 隐藏把手。 */
    var grab = h('div', 'sheet-grab');
    grab.setAttribute('aria-hidden', 'true');
    grab.appendChild(h('i'));
    sheetEl.appendChild(grab);

    /* 标题行 */
    var head = h('div', 'st-head');
    head.appendChild(h('h3', 'st-title', title));
    /* 关闭：自绘行（自带 40px 容器与焦点环）。保留 .st-x 类名 ——
     * Escape 单点处理、UI.dialog 的初始焦点、浮层的移除都按它找。 */
    var x = h('button', 'st-x');
    x.setAttribute('aria-label', '关闭');
    var xic = h('span','ic');
    xic.innerHTML = ico('close');
    x.appendChild(xic);
    if (!opts.locked) head.appendChild(x);
    sheetEl.appendChild(head);

    var tabsEl = null, panesWrap = h('div', 'st-panes'), paneMap = {}, firstPane = null;
    if (defs && defs.length > 1) {
      tabsEl = h('div', 'st-tabs');
      defs.forEach(function (p, i) {
        /* 弹窗页签：自绘行（指示条、选中态、Enter/Space 激活、role=tab 都自带）。 */
        var btn = h('button', 'st-tab' + (i === 0 ? ' on' : ''), p.label);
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
      key: opts.key || null, owner: opts.owner || null, reused: false,
      /* 同一浮层内列表→原件等形态切换（档案列表半屏、文书原件整页）：
       * 只换 mask 形态类，不重开浮层，返回列表时切回。 */
      setForm: function (form) {
        if (inst.closed) return;
        mask.classList.remove('form-popup', 'form-half', 'form-full');
        mask.classList.add('form-' + form);
        sheetEl.style.transform = '';
        sheetEl.style.transition = '';
      },
      setPane: function (key) { if (paneMap[key]) activate(key); },
      /* 关闭走退场动画（对齐设计稿，不再硬切）：beginClose 立即置 closed
       * 并摘栈（Esc/返回键/点遮罩在退场中重复触发只消费不重入），
       * finishClose 在动画后移除宿主、还焦点、回调 onClose。
       * 减少动态偏好下零等待直接移除。 */
      close: function () {
        if (!beginClose()) return;
        var ms = reducedMotion() ? 0
          : mask.classList.contains('form-half') ? 220 : 180;
        if (ms) setTimeout(finishClose, ms); else finishClose();
      }
    };
    function reducedMotion() {
      try {
        return !!(window.matchMedia &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      } catch (e) { return false; }
    }
    function beginClose() {
      if (inst.closed) return false;
      inst.closed = true;
      var i = sheetStack.indexOf(inst);
      if (i >= 0) sheetStack.splice(i, 1);
      mask.classList.add('closing');
      /* 退场动画期间立即不可交互：CSS 已挡指针，inert 再挡键盘焦点
       * 回车/空格重触发（如述职选项连按重复入账）。 */
      mask.setAttribute('inert', '');
      mask.setAttribute('aria-hidden', 'true');
      return true;
    }
    function finishClose() {
      if (mask.parentNode) mask.parentNode.removeChild(mask);
      refreshModalState();
      if (V.ui) V.ui.restoreFocus(inst.trigger);
      if (typeof opts.onClose === 'function') opts.onClose();
    }
    /* 把手拖拽：只在半屏形态、未锁定、未关闭时响应。 */
    (function () {
      var sy = 0, dy = 0, drag = false;
      grab.addEventListener('pointerdown', function (e) {
        if (inst.closed || opts.locked ||
            !mask.classList.contains('form-half')) return;
        drag = true; sy = e.clientY; dy = 0;
        try { grab.setPointerCapture(e.pointerId); } catch (err) {}
        sheetEl.style.transition = 'none';
      });
      grab.addEventListener('pointermove', function (e) {
        if (!drag) return;
        dy = Math.max(0, e.clientY - sy);
        sheetEl.style.transform = 'translateY(' + dy + 'px)';
      });
      function end(cancelled) {
        if (!drag) return;
        drag = false;
        if (!cancelled && dy > 70 && beginClose()) {
          /* 从当前拖拽位置继续滑出，不跳回原点再播退场。 */
          sheetEl.style.transition =
            'transform 200ms cubic-bezier(.32,.72,.24,1)';
          sheetEl.style.transform = 'translateY(100%)';
          setTimeout(finishClose, reducedMotion() ? 0 : 200);
        } else {
          sheetEl.style.transition =
            'transform 220ms cubic-bezier(.32,.72,.24,1)';
          sheetEl.style.transform = '';
        }
        dy = 0;
      }
      grab.addEventListener('pointerup', function () { end(false); });
      grab.addEventListener('pointercancel', function () { end(true); });
    })();

    x.addEventListener('click', inst.close);
    /* 点遮罩：官方派发宿主 cancel（可取消）；Esc 走内部 dialog 的 cancel 由组件自关，
     * 完成后派发宿主 closed——两条路都汇到 inst.close（closed 幂等）。 */
    mask.addEventListener('click', function (ev) {
      if (ev.target === mask && !opts.locked) inst.close();
    });

    /* 层级：合计最多 2 层；开新层前若已有 2 层，替换当前最顶层（触发它自己的关闭流程）。
     * 同样只按 .cfg-panel 取，不带属性选择器。 */
    var existing = document.querySelectorAll('.cfg-panel');
    if (existing.length >= 3) {
      /* 锁定层（考察结果等流程屏）不被层级上限挤掉：无 .st-x 时旧逻辑
       * 直接 removeChild 摘 DOM，锁定语义被绕过、栈与 DOM 还不一致。
       * 只挤最顶层非锁定层；全是锁定层时宁可超层（单例已防同类叠层）。 */
      var evict = null;
      for (var exi = existing.length - 1; exi >= 0; exi--) {
        if (!existing[exi].getAttribute('data-locked') &&
            !existing[exi].classList.contains('closing')) { evict = existing[exi]; break; }
      }
      if (evict) {
        var lx = evict.querySelector('.st-x');
        if (lx) lx.click();
        else if (evict.parentNode) evict.parentNode.removeChild(evict);
      }
    }
    sheetStack.push(inst);

    ensureEsc();
    document.body.appendChild(mask);          /* DOM 顺序 = 层叠顺序；实底遮罩，瞬时出现 */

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
  /* 择岗流程清场（P2-1）：任命生效/流程结束时关掉本流程全部残留层
   * （通知/考察结果/择岗/确认去向），只留任免文书或主屏。残留层闭包
   * 持有已消费的 pendingOffer，留着就能点「去择岗」重新武装候选池。 */
  var OFFER_SHEET_KEYS = ['offer-notice', 'offer-result', 'offer-posts', 'offer-confirm'];
  function closeOfferSheets(except) {
    sheetStack.slice().forEach(function (inst) {
      if (inst !== except && OFFER_SHEET_KEYS.indexOf(inst.key) >= 0) inst.close();
    });
  }

  function confirmSheet(title, msg, onYes, opts) {
    opts = opts || {};
    /* onClose 透传 sheet：✕/Esc/遮罩关闭也回调，不只取消/确定两钮。
     * key/owner 透传单例：同流程确认连点只出一层。 */
    var sh = sheet(title, { form: 'popup', onClose: opts.onClose,
      key: opts.key, owner: opts.owner });
    if (sh.reused) return sh;
    sh.body.appendChild(h('div', 'sheet-msg', msg));
    var row = h('div', 'sheet-btns');
    var no = mkBtn('ghost', opts.noText || '取消');
    var yes = mkBtn('primary', opts.yesText || '确定');
    if (opts.danger) yes.classList.add('btn-danger');
    var done = false;
    no.addEventListener('click', function () { if (done) return; done = true; sh.close(); });
    yes.addEventListener('click', function () {
      if (done) return; done = true;
      yes.disabled = true; no.disabled = true;
      sh.close(); if (onYes) onYes();
    });
    row.appendChild(no); row.appendChild(yes);
    sh.body.appendChild(row);
    return sh;
  }
  function alertSheet(title, msg) {
    var sh = sheet(title, { form: 'popup' });
    sh.body.appendChild(h('div', 'sheet-msg', msg));
    var row = h('div', 'sheet-btns');
    var ok = mkBtn('primary', '知道了');
    ok.addEventListener('click', function () { sh.close(); });
    row.appendChild(ok);
    sh.body.appendChild(row);
    return sh;
  }
  function promptSheet(title, msg, onOk) {
    var sh = sheet(title, { form: 'popup' });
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
    return row;
  }
  /* 可点的明细行：点击弹出一句说明（用户 2026-11-10：弹窗里点了要有反应） */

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
    t.classList.add('u-note');
    t.textContent = '感情 ' + Math.round(v) + ' / 100';
    wrap.appendChild(t);
    return wrap;
  }

  /* 处对象 / 过日子：维护一个月只能挑一件（2026-11-16），做过本月就灰 */
  function actButtons(sh, F, f, list, after) {
    list.forEach(function (def) {
      var left = F.actLeft(f, S);
      /* C 档：家属操作改用自绘行（mkBtn），不再自绘 .opt-btn */
      var b = mkBtn('ghost');
      b.style.cssText = 'margin-top: var(--st-sp-8);width:100%;min-height:44px;';
      if (!left) b.disabled = true;
      var price = def.cost ? fmtMoney(def.cost) : '不花钱';
      var lo = def.love[0], hi = def.love[1];
      var rngTxt = (lo >= 0 ? '+' : '') + lo + '~' + (hi >= 0 ? '+' : '') + hi;
      b.textContent = def.name + '（' + price + '，感情 ' + rngTxt + '）' +
        (left ? '' : '　本月已做');
      b.addEventListener('click', function () {
        var r = F.act(S, def.key);
        if (!r.ok) { famNotice = r.msg; }
        else { famNotice = r.name + '：感情 ' + (r.add >= 0 ? '+' : '') + Math.round(r.add) + '，现在 ' + Math.round(r.love) + ' / 100。'; }
        scheduleSave();
        after();
      });
      sh.body.appendChild(b);
      var d = h('div', 'muted');
      d.classList.add('u-note');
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
    var sh = host || sheet('家庭', { form: (f.married || f.courting) ? 'half' : 'popup' });
    function refresh() {
      if (host) { render(); return; }        /* 页面模式：整页重绘，本段重新构建 */
      sh.close(); render(); openFamily();
    }

    if (famNotice) {
      var nt = h('div', 'muted');
      nt.style.cssText = 'font-size: var(--fs-sm);line-height:1.7;margin: 0 0 var(--st-sp-8);color:var(--red);';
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
        ['带来', '信任、口碑与健康有变化，家人风险 ' + (inlove.risk > 1 ? '偏高' : inlove.risk < 1 ? '较低' : '一般')]
      ];
      crows.forEach(function (r) {
        var d = h('div', 'muted');
        d.classList.add('u-note');
        d.textContent = r[0] + '　' + r[1];
        cc.appendChild(d);
      });
      cc.appendChild(loveBar(f.love));
      sh.body.appendChild(cc);

      var ctip = h('div', 'muted');
      ctip.classList.add('u-note');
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
          confirmSheet('登记结婚', '与' + sp.name + '登记结婚？婚后信任与口碑会变化，家里的事也要管。', function () {
          F.marry(S);
          famNotice = '与' + sp.name + '登记结婚。感情 ' + Math.round(f.love) + ' / 100。';
          scheduleSave();
          refresh();
          }, { yesText: '登记' });
        });
        sh.body.appendChild(mb);
      } else {
        var gap = h('div', 'muted');
        gap.classList.add('u-note');
        var need = [];
        if (f.love < F.COURT.marryLove) need.push('感情还差 ' + Math.ceil(F.COURT.marryLove - f.love) + ' 点');
        if (F.courtMonths(S) < F.COURT.minMonths) need.push('认识满 3 个月再说');
        gap.textContent = '还不能登记：' + need.join('，') + '。';
        sh.body.appendChild(gap);
      }

      var drop = h('button', 'ev-skip', '相处下来不合适，就到这里 ›');
      drop.addEventListener('click', function () {
        confirmSheet('结束接触', '就到这里？这桩事散了，感情清零。', function () {
        F.dropCourt(S, 1);
        famNotice = '这桩事散了。';
        scheduleSave();
        refresh();
        }, { yesText: '结束' });
      });
      sh.body.appendChild(drop);
      return sh;
    }

    if (!f.married) {
      var tip = h('div', 'muted');
      tip.classList.add('u-note');
      tip.textContent = f.divorced ? '目前离异。再成立家庭，感情要从头处。' : '尚未成家。成了家，上级信任与口碑会有变化；家里的事也要管。';
      sh.body.appendChild(tip);
      if (F.canMeet(S)) {
        /* 入口行：自绘行（标题进 headline 槽，说明进 supporting-text 槽）。 */
        var b = h('button', 'offer-row');
        b.setAttribute('type', 'button');
        var bHd = h('b', null, '安排一次见面');
        bHd.setAttribute('slot', 'headline');
        b.appendChild(bHd);
        var d2 = h('div', 'muted');
        d2.setAttribute('slot', 'supporting-text');
        d2.classList.add('u-note');
        d2.textContent = '会给你 4 位条件不同的人。选定一位先进接触期处一处，处得好再谈婚嫁；也可以都不选（两年后再给机会）。';
        b.appendChild(d2);
        b.addEventListener('click', function () {
          openMatch(refresh);
        });
        sh.body.appendChild(b);
      } else {
        var no = h('div', 'muted');
        no.classList.add('u-note');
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
      ['感情', Math.round(f.love) + ' / 100' + (f.love < 40 ? '（不睦，影响晋升）' : f.love < 60 ? '（有点淡）' : '（和睦）')],
      ['成婚', f.since ? ymText(f.since) : '—'],
      ['助力条件', '信任、口碑与健康有变化，家人风险 ' + (c.risk > 1 ? '偏高' : c.risk < 1 ? '较低' : '一般')],
      ['子女', (f.kids || 0) + ' / 3 个']
    ];
    rows.forEach(function (r) {
      var d = h('div', 'muted');
      d.classList.add('u-note');
      d.textContent = r[0] + '　' + r[1];
      card.appendChild(d);
    });
    card.appendChild(loveBar(f.love));
    sh.body.appendChild(card);

    /* 婚后日常：日子也要经营——一个月只能挑一件（2026-11-16） */
    var htip = h('div', 'muted');
    htip.classList.add('u-note');
    htip.textContent = '婚后感情同样会自然淡下去。下面这些一个月只能挑一件；一件都不做，感情也会慢慢变淡。';
    sh.body.appendChild(htip);
    actButtons(sh, F, f, F.HOME, refresh);

    if (F.canChild(S)) {
      var kb = mkBtn('primary');
      kb.style.cssText = 'margin-top:12px;width:100%;';
      var childPlan = F.childPreview ? F.childPreview(S) : null;
      kb.textContent = '商量要个孩子' + (childPlan ? ' · 一次性开支 ' + childPlan.cost + ' 元' : '');
      kb.addEventListener('click', function () {
        confirmSheet('商量要个孩子', '添丁有一次性开支，之后每月也有养育支出。确定要孩子？', function () {
        var r = F.haveChild(S);
        famNotice = r ? ('添了一个孩子，现在 ' + r.kids + ' 个，花费 ' + fmtMoney(r.cost) + '。')
          : '眼下还不合适。';
        scheduleSave();
        refresh();
        }, { yesText: '要孩子' });
      });
      sh.body.appendChild(kb);
    } else if ((f.kids || 0) < 3 && S.age <= 46 && f.love < (F.CHILD_LOVE || 60)) {
      var kn = h('div', 'muted');
      kn.classList.add('u-note');
      kn.textContent = '要孩子也要感情到位：亲密度到 ' + (F.CHILD_LOVE || 60) + ' 以上才会谈这件事（现在 ' +
        Math.round(f.love) + '，还差 ' + Math.max(0, (F.CHILD_LOVE || 60) - Math.round(f.love)) + '）。这个月多陪陪家里。';
      sh.body.appendChild(kn);
    } else if ((f.kids || 0) < 3 && S.age > (F.CHILD_MAX_AGE || 46)) {
      var kage = h('div', 'muted');
      kage.classList.add('u-note');
      kage.textContent = F.childBlock ? F.childBlock(S).msg : '已经 ' + S.age + ' 岁了，家里就不再添孩子了。';
      sh.body.appendChild(kage);
    } else if ((f.kids || 0) >= 3) {
      /* 用户 2026-11-14：孩子只能要 3 个——此前满 3 个时按钮直接消失，玩家不知道为什么 */
      var kmax = h('div', 'muted');
      kmax.classList.add('u-note');
      kmax.textContent = '孩子已经有 3 个了，家里就不再添了。';
      sh.body.appendChild(kmax);
    } else if ((f.kids || 0) < 3 && S.age <= 46) {
      var childTip = h('div', 'muted');
      childTip.classList.add('u-note');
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
    note.classList.add('u-note');
    note.textContent = '配偶条件持续参与晋升评价，登记时人脉与口碑折半入账，每项最多 5 点。' +
      '感情受日常相处、月度疏于维护和年度变化影响；低于 60 会减弱晋升评价，低于 40 影响更大，低于 20 有离婚风险。' +
      '家人收礼会留下审查线索，所得单列并可被追缴。';
    sh.body.appendChild(note);
    return sh;
  }

  function openMatch(after) {
    var F = ST.svc.family;
    var cands = F.offers(S, 4);
    var sh = sheet('相亲 · 见 4 位', { form: 'half' });
    function fin() {
      if (after) { sh.close(); after(); return; }
      sh.close(); render(); openFamily();
    }
    var tip = h('div', 'muted');
    tip.classList.add('u-note');
    tip.textContent = '选定一位先进接触期，处得好再谈婚嫁；不选也可以。婚姻改变上级信任与口碑，也带来家里的风险。';
    sh.body.appendChild(tip);

    cands.forEach(function (c) {
      /* 候选行：自绘行（姓名+背景进 headline 槽，描述与四维进 supporting-text 槽）。 */
      var row = h('button', 'offer-row');
      row.setAttribute('type', 'button');
      var head = h('div');
      head.setAttribute('slot', 'headline');
      head.appendChild(h('b', null, c.name));
      head.appendChild(h('span', 'badge', '　' + c.bg.name));
      var sup = h('div');
      sup.setAttribute('slot', 'supporting-text');
      var d = h('div', 'muted');
      d.classList.add('u-note');
      d.textContent = c.desc + '　' + c.trait.name + '　' + c.fam.name;
      sup.appendChild(d);
      var m = h('div');
      m.style.cssText = 'font-size: var(--fs-sm);margin-top: var(--st-sp-8);display:flex;gap: var(--st-sp-8);color:var(--ink-2);';
      m.appendChild(h('span', null, '信任与口碑有变化'));
      m.appendChild(h('span', null, '健康有变化'));
      m.appendChild(h('span', null, '家人风险 ' + (c.risk > 1 ? '偏高' : c.risk < 1 ? '较低' : '一般')));
      sup.appendChild(m);
      row.appendChild(head);
      row.appendChild(sup);
      row.addEventListener('click', function () {
        F.startCourt(S, c);
        famNotice = '与' + c.name + '开始接触。往后每个月可以看场电影、吃顿饭或者出去走走，把感情处上来。';
        scheduleSave();
        fin();
      });
      sh.body.appendChild(row);
    });

    var skip = h('button', 'ev-skip', '这次都不合适，两年后再说 ›');
    skip.addEventListener('click', function () {
      confirmSheet('这次都不选', '跳过这次机会，两年后才能再安排见面。确定？', function () {
      F.skip(S);
      scheduleSave();
      fin();
      }, { yesText: '跳过' });
    });
    sh.body.appendChild(skip);
    return sh;
  }

  /* ---------------- 3.1.1 健康恢复（玩家主动入口） ---------------- */
  function openRest(restoreTrigger) {
    var R = ST.svc.rest;
    if (!R) return;
    var sh = sheet('休整', { form: 'popup',
      trigger: restoreTrigger && restoreTrigger.nodeType === 1 ? restoreTrigger : document.activeElement
    });
    var tip = h('div', 'muted');
    tip.classList.add('u-note');
    tip.textContent = '当前健康 ' + Math.round(S.attrs.health) +
      '／100，存款 ' + fmtMoney(S.money || 0) +
      '。去运动免费+3每月一次，修养3000元+8、疗养15000元+20付费二选一，每月最多休整两次；健康跌破 60 无法履职，只能去闲职。';
    sh.body.appendChild(tip);

    R.LIST.forEach(function (it) {
      var info = R.info(it.key);
      var chk = R.can(S, it.key);
      /* 休整项：自绘行（名称进 headline 槽，说明/花费/不可办原因进 supporting-text 槽）。 */
      var row = h('button', 'offer-row');
      row.setAttribute('type', 'button');
      row.disabled = !chk.ok;
      row.setAttribute('aria-disabled', chk.ok ? 'false' : 'true');
      var hd = h('b', null, it.name);
      hd.setAttribute('slot', 'headline');
      row.appendChild(hd);
      var sup = h('div');
      sup.setAttribute('slot', 'supporting-text');
      var d = h('div', 'muted');
      d.classList.add('u-note');
      d.textContent = it.desc;
      sup.appendChild(d);
      var meta = h('div');
      meta.style.cssText = 'font-size: var(--fs-sm);margin-top: var(--st-sp-8);display:flex;gap: var(--st-sp-8);color:var(--ink-2);';
      meta.appendChild(h('span', null, info.cost ? ('花费 ' + fmtMoney(info.cost)) : '不花钱'));
      meta.appendChild(h('span', null, '健康 +' + info.health));
      if (info.slots < 3) meta.appendChild(h('span', null, '当月只能办 ' + info.slots + ' 件'));
      if (info.perfPenalty) meta.appendChild(h('span', null, '当年绩效 ' + info.perfPenalty));
      sup.appendChild(meta);
      if (!chk.ok) {
        var no = h('div', 'muted');
        no.style.cssText = 'font-size: var(--fs-sm);margin-top: var(--st-sp-4);color:var(--red);';
        no.textContent = chk.reason;
        sup.appendChild(no);
      }
      row.appendChild(sup);
      row.addEventListener('click', function () {
        if (!chk.ok) return;
        var r = R.apply(S, it.key);
        if (!r.ok) return;
        scheduleSave();
        sh.close();
        render();
        openRest(sh.trigger);
      });
      sh.body.appendChild(row);
    });
    return sh;
  }

  function fmtMoney(v) {
    /* 整数展示：十万以上取整到万，十万以下报准确元数，不再出现 x.x 万。 */
    if (Math.abs(v) >= 100000) return Math.round(v / 10000) + ' 万';
    return Math.round(v).toLocaleString('zh-CN') + ' 元';
  }

  /* ---------------- 3.5.17 重点项目（在建 / 已建成） ---------------- */
  function openProjects(focusId) {
    var list = coreProjects();
    var sh = sheet('重点项目', { form: list.length > 1 ? 'half' : 'popup' });
    sh.body.appendChild(h('p', 'ui-note',
      '项目是跨年的长账：推进靠每月事项与处置，建成、运营核验后才结算政绩；烂尾会追扣。'));
    if (!list.length) {
      sh.body.appendChild(h('p', 'ui-empty',
        '暂无在手项目。任职后本条线/班子的项目会自动立项进入这里。'));
      return sh;
    }
    var summary = h('div', 'ui-summary-chips');
    [['在建', 'active'], ['运营', 'operating'], ['完成', 'completed'], ['烂尾', 'failed']]
      .forEach(function (x) {
        var n = list.filter(function (pr) { return pr.status === x[1]; }).length;
        if (n) summary.appendChild(h('span', 'ui-chip chip-' + x[1], x[0] + ' ' + n));
      });
    sh.body.appendChild(summary);
    list.forEach(function (pr) {
      var el = projectCardEl(pr);
      if (focusId && pr.id === focusId) el.classList.add('project-focus');
      sh.body.appendChild(el);
    });
    var focused = sh.body.querySelector('.project-focus');
    if (focused && focused.scrollIntoView) setTimeout(function () { focused.scrollIntoView({ block: 'center' }); }, 30);
    return sh;
  }
  ST.view.openProjects = openProjects;
  /* ---------------- 存档浮层 ---------------- */

  /* 每份 slot 的摘要块 */
  function saveSlotCard(info, idx) {
    var d = h('div', 'card');
    d.className = 'card save-slot';
    d.style.cssText = 'padding: var(--st-sp-8) var(--st-sp-12);';
    var top = h('div');
    top.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:2px;gap:8px;';
    var title = h('span', null);
    title.textContent = (idx === 'auto' ? '自动存档 · 当前这一局' : '第 ' + (idx + 1) + ' 格') +
      ' · ' + (info.name || '—') + ' · ' + (info.ageStr || '—') + ' · ' + (info.lvName || '—');
    d.classList.add(idx === 'auto' ? 'save-current' : 'save-filled');
    top.appendChild(title);
    var dd = mkBtn('ghost', undefined, 'sm');
    dd.textContent = '删除';
    dd.style.cssText = 'font-size: var(--fs-sm);padding: var(--st-sp-4) var(--st-sp-8);color:var(--red);';
    dd.addEventListener('click', function () {
      confirmSheet('删除存档', idx === 'auto' ? '清除损坏的自动存档？手动存档不受影响。' :
        '删除第 ' + (idx + 1) + ' 格存档？该格进度不可恢复。', function () {
        if (idx === 'auto') cancelPendingSave();   /* 删自动档前撤挂起，否则定时器会把刚删的档写回来 */
        var ok = idx === 'auto' ? ST.rt.save.clear() : ST.rt.save.deleteSlot(idx);
        if (!ok) { alertSheet('删除失败', '存档未能删除，请稍后重试。'); return; }
        sh.close(); openSave();
      });
    });
    if (idx !== 'auto' || info.corrupted) top.appendChild(dd);
    d.appendChild(top);
    var sub = h('div', 'muted');
    sub.classList.add('u-note');
    sub.textContent = info.dateStr + ' · ' +
      (info.place || '—') + ' · ' + info.postTitle + ' · ' + (info.postDept || '');
    d.appendChild(sub);
    var load = mkBtn('primary', undefined, 'sm');
    load.textContent = info.corrupted ? '已损坏，无法读取' : '读取这一局';
    load.style.cssText = 'width:100%;margin-top:6px;min-height:40px;';
    if (info.corrupted) load.disabled = true;
    load.addEventListener('click', function () {
      if (info.corrupted) return;
      confirmSheet('读取存档', idx === 'auto' ? '读取自动存档的进度？' :
        '读取第 ' + (idx + 1) + ' 格？当前自动存档将被该局覆盖。', function () {
      cancelPendingSave();             /* 读档换局前撤挂起，防定时器把上一局写回自动档 */
      var s2 = ST.rt.save.loadSlot(idx);
      if (!s2) { alertSheet('读档失败', '该存档格读取失败，可能已损坏。'); return; }
      S = s2;
      if (ST.rt.engine.normalizePanels) ST.rt.engine.normalizePanels(S);
      if (S._saveNotice) {
        var notice0 = S._saveNotice;
        delete S._saveNotice;
        setTimeout(function () { alertSheet('存档提示', notice0); }, 60);
      }   /* 老档面板对账 */
      document.querySelectorAll('.cfg-panel').forEach(function (el) { el.remove(); });
      /* 读档换局：清上一局日志与部件缓存，走与启动相同的恢复链 */
      toast = []; logAll = []; famNotice = '';
      cachedTabbar = cachedFab = cachedTopbar = null;
      setTab('home');
      render();
      if (!S._named) openStart(function () { if (S.entry && !S.entry.accepted && !S.over) openEntry(); });
      else if (S.entry && !S.entry.accepted && !S.over) openEntry();
      /* 读档恢复链与 mount 同一入口：最高阻断（审查/突发/择岗/述职）
       * 进游戏即弹，见 popTopBlockingOnEntry。 */
      else popTopBlockingOnEntry(300);
      });
    });
    d.appendChild(load);
    return d;
  }

  var sh;      /* 存档浮层 */

  function openSave() {
    /* 已在显示才挡重开；退场动画中 mask 还在 DOM 里但 closed 已置位，
     * 存入/覆盖/导入/删除后立即 openSave() 重开不能被旧层吞掉。 */
    if (sh && !sh.closed && sh.mask && sh.mask.parentNode) return;
    sh = sheet('存档', { form: 'half' });
    var b = sh.body;
    var note = h('div');
    note.classList.add('u-note');
    note.textContent = '自动存档置顶；手动存档共 9 格，空位可直接存入。导入只写入第一格，不会自动读档。';
    b.appendChild(note);

    var grid = h('div');
    grid.className = 'save-grid';
    var so = ST.rt.save.slotList();
    if (so.auto) grid.appendChild(saveSlotCard(so.auto, 'auto'));
    var bySlot = {};
    (so.slots || []).forEach(function (info) { bySlot[info.slot] = info; });
    for (var slotI = 0; slotI < ST.rt.save.COUNT; slotI++) (function (slot) {
      var info = bySlot[slot];
      if (info) { grid.appendChild(saveSlotCard(info, slot)); return; }
      var emptyCard = h('button', 'card save-empty');
      emptyCard.type = 'button';
      emptyCard.textContent = '第 ' + (slot + 1) + ' 格 · 空位 — 点此存入 ›';
      emptyCard.addEventListener('click', function () {
        flushSave();                   /* 显式保存：先结清挂起的合并写，再写槽位 */
        if (!ST.rt.save.slotWrite(S, slot)) { alertSheet('保存失败', '存档未能写入，请稍后重试。'); return; }
        confirmLanded(true);           /* 排空宿主队列并如实回报（入队≠落盘） */
        sh.close(); openSave();
      });
      grid.appendChild(emptyCard);
    })(slotI);
    b.appendChild(grid);

    var row = h('div');
    row.style.cssText = 'display:flex;gap: var(--st-sp-8);flex-wrap:wrap;margin-top: var(--st-sp-8);';

    var manual = mkBtn('primary', '保存当前进度', 'sm');
    manual.addEventListener('click', function () {
      var chooser = sheet('选择存档格', { form: 'popup' });
      for (var n = 0; n < ST.rt.save.COUNT; n++) (function (slot) {
        var info = ST.rt.save.slotInfo(slot);
        var pick = mkBtn('ghost', '第 ' + (slot + 1) + ' 格 · ' +
          (info ? info.name + ' · ' + info.dateStr : '空档'));
        pick.style.cssText = 'width:100%;margin-bottom:8px;';
        function writeSlot() {
          flushSave();                 /* 显式保存：先结清挂起的合并写，再写槽位 */
          if (!ST.rt.save.slotWrite(S, slot)) {
            alertSheet('保存失败', '存档未能写入，请稍后重试。'); return;
          }
          confirmLanded(true);         /* 排空宿主队列并如实回报（入队≠落盘） */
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
      flushNow(true);                  /* 导出前强制立即落盘（玩家主动确认的场合） */
      var txt = ST.rt.save.exportText(S);
      function showCode() {
        var ta = b.querySelector('.export-code');
        if (!ta) {
          ta = h('textarea', 'export-code');
          ta.readOnly = true;
          ta.setAttribute('aria-label', '存档码，长按全选复制');
          b.appendChild(ta);
        }
        ta.value = txt;
        ta.focus(); ta.select();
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
      promptSheet('导入存档', '把导出的存档码粘贴到下面，导入后覆盖第一格手动存档，不会自动读档，需在列表点“读取这一局”：', function (txt) {
        if (!txt || !txt.trim()) return;
        try {
          confirmSheet('覆盖存档', '导入会覆盖第一格手动存档且不会自动读档，确认继续？', function () {
            try {
              flushNow(true);          /* 导入前强制立即落盘，结清挂起的合并写 */
              if (!ST.rt.save.importText(txt, 0)) throw new Error('存档写入失败，请稍后重试');
              confirmLanded(true);     /* 导入写的是手动槽位，同样要等宿主队列排空 */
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

    /* 操作钮上提（2026-12-21）：保存/导出/导入/删除置于槽位列表上方，
     * 不必滚过 9 格才找得到。 */
    row.className = 'save-actions';
    b.insertBefore(row, grid);
  }

  /* ---------------- 档案浮层（履历 / 文书） ---------------- */
  function archiveEntries() {
    return ST.svc.office ? ST.svc.office.resume(S) : [];
  }


  /* 档案内容构建。buildArchive 自带 .arch-tabs 容器（移动端内联页沿用 curArc 时用）；
   * onSwitch 传 null 时只输出某一段内容，供统一浮层工厂的 .st-pane 复用。 */


  /* 档案弹窗：双端同构，三子页签走统一浮层工厂的 .st-tabs/.st-pane，
   * 切页签只切 .on、不重建遮罩；沿用 curArc 作默认页签。 */

  /* ---------------- 文书原件查看 ----------------
   * 档案页的文书点开按红头文件版式整幅呈现（用户 2026-11-09：要像翻扫描件）。
   * 新档存了结构化字段（org/no/body/dateText）就按原件版式渲染；旧档只有
   * text 一串，退化为纯文本展示 —— 不重排、不补造字段。 */
  /* 红头文书版式卡：docViewer 与「任命文书」弹窗共用（2026-11-09 抽出） */
  function docCard(d) {
    var isPunish = /处分|审查/.test(String(d.kind || '') + String(d.title || ''));
    var card = h('div', 'doc-card' + (isPunish ? ' doc-punish' : ' doc-appoint'));
    card.appendChild(h('div', 'doc-label', cleanVisible(d.kind || '任免') + ' · 归档件'));

    if (d.org) {
      card.appendChild(h('div', 'doc-org', cleanVisible(d.org)));
      card.appendChild(h('div', 'doc-redline'));
      card.appendChild(h('div', 'doc-no', d.no || ''));
      card.appendChild(h('div', 'doc-title', cleanVisible(d.title || '')));
      var bodyEl = h('div', 'doc-body', cleanVisible(d.body || ''));
      bodyEl.style.whiteSpace = 'pre-wrap';
      card.appendChild(bodyEl);

      /* 印章口径与任命时一致：取机关全称的尾段 */
      var main = cleanVisible(d.org).replace(/^.*?(委员会|人民政府|代表大会.*|组委会|民大常委会)$/, '$1');
      if (main.length > 8) main = main.slice(-8);
      var seal = h('div', 'doc-seal');
      seal.appendChild(h('div', 's-main', main));
      seal.appendChild(h('div', 's-sub', '印章'));
      card.appendChild(seal);

      var foot = h('div', 'doc-foot');
      foot.appendChild(h('div', null, cleanVisible(d.org)));
      foot.appendChild(h('div', null, d.dateText || ymText(d)));
      card.appendChild(foot);
    } else {
      card.appendChild(h('div', 'doc-title', cleanVisible(d.title || '任免')));
      var txt = h('div', 'doc-body', cleanVisible(d.text || d.summary || ''));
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
    var sh = sheet('文书原件', { form: 'full' });
    sh.body.appendChild(docCard(d));

    var tip = h('div', 'muted');
    tip.classList.add('u-note');
    tip.textContent = '归档件按生成时的原样呈现，不随时间改写。';
    sh.body.appendChild(tip);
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
   *   一方 = 地方盘子、部门名册、关键人物
   * 结束本月不再占页签位，改为右下悬浮主按钮 —— 四个页签要等分，插一格会打乱顺序。 */
  var TABS = [
    { t: 'home',   label: '个人' },
    { t: 'events', label: '事件' },
    { t: 'estate', label: '家业' },
    { t: 'local',  label: '一方' }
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

  function curTab() { return document.body.getAttribute('data-tab') || 'home'; }
  function setTab(t) {
    if (!TABS.some(function (x) { return x.t === t; })) t = 'home';
    if (S && S.over && t === 'events') t = 'home';
    var scroller = root && root.querySelector('.workspace-content');
    var oldTab = curTab();
    /* 一方默认地区：每次从别的页切进来都回到「地区」段。 */
    if (t === 'local' && oldTab !== 'local') localSubTab = null;
    /* 切回事件页收起撤销条。 */
    if (t === 'events' && oldTab !== 'events' && V.events && V.events.enterPage) V.events.enterPage();
    if (scroller) pageScroll[oldTab] = scroller.scrollTop;
    document.body.setAttribute('data-tab', t);
    /* 只建当前页后，切页需 render 建目标页（数据也是最新）；
     * 首次启动 root 尚无工作区时跳过，boot 的 render 会建。 */
    if (t !== oldTab && root && root.querySelector('.workspace-content')) {
      var hadFocus = document.activeElement &&
        document.activeElement.closest &&
        document.activeElement.closest('.tabbar');
      /* 切页 render 不得把旧页 scrollTop 存进新页键（render 开头按 curTab
       * 存档，此时 data-tab 已是目标页，会覆盖目标页记忆、继承旧偏移）。 */
      render({ animate: true, skipScrollSave: true });
      if (hadFocus) {
        var focusTab = document.querySelector('.tabbar .tab[data-tab="' + t + '"]');
        if (focusTab) focusTab.focus({ preventScroll: true });
      }
    }
    /* 切页签恢复入场动画：事件办结的免动画态只该作用于那次数据刷新 */
    if (root) 
    var bs = document.querySelectorAll('.tab[data-tab]');
    for (var i = 0; i < bs.length; i++) {
      var isOn = bs[i].getAttribute('data-tab') === t;
      bs[i].classList.toggle('on', isOn);
      /* 自绘行 用 active 属性驱动内部按钮的 aria-selected / tabindex，
       * 不读外层的 aria-current；普通 button 仍用 aria-current 标当前页。 */
      if (isOn) bs[i].setAttribute('aria-current', 'page');
      else bs[i].removeAttribute('aria-current');
    }
    /* 底栏 activeIndex 与页签态同步（2026-12-14 用户实测「查看待办后点个人无反应」）：
     * 官方导航栏只在 activeIndex 属性**变化**时派发激活事件；程序化 setTab
     * （胶囊「查看待办」、?tab= 落页、审查/择岗跳转等）只改了每个 tab 的
     * active 属性，栏的内部索引还停在旧页——玩家点中「索引没变」的那个页签
     * 就是一次空赋值，事件不派发、页面不切。这里把栏索引一并落下去；
     * 派发回环由监听侧 key!==curTab() 挡住（此时 data-tab 已是目标页）。 */
    /* Each work area retains its own scroll position. render 已重建滚动
     * 容器，这里查新容器恢复目标页自己的偏移。 */
    var newScroller = root && root.querySelector('.workspace-content');
    if (newScroller) newScroller.scrollTop = pageScroll[t] || 0;
    updateWorkspace();
  }
  var pageScroll = {};
  var PAGE_INFO = {
    home: ['个人', '任职信息、仕途进度与自身状态'],
    events: ['事件', ''],
    estate: ['家业', '照顾家人，安排收入与生活'],
    local: ['一方', '地区、人物与部门']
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
    var max = (S.monthEvents && S.monthEvents.attentionBudget) || 3;
    if (title) title.textContent = info[0];
    if (sub) sub.textContent = info[1];
    if (month) month.textContent = ymText(S.date);
    var topDate = $('.app-date');
    if (topDate) topDate.textContent = ymText(S.date);
    var leftN = V.events && V.events.pendingCount ? V.events.pendingCount(S) : 0;
    var evTab = document.querySelector('.tabbar .tab[data-tab="events"] .tab-badge');
    if (evTab) { evTab.textContent = leftN > 0 ? String(leftN) : ''; evTab.hidden = !(leftN > 0); }
  }
  /* 桌面导航轨：80px 宽，目的地竖排；底部只留身份摘要（完整头衔收进图标按钮，
   * 80px 放不下长句）。 */
  /* 首屏指标条：把家底压成一行，让身份 + 任期 + 本月事件 + 六项属性能同屏看全。
   * 桌面不显示（左栏有完整面板）。
   * 2026-11-08：加入「人脉」「廉洁」——用户口径是首屏必须把核心要素展示清楚，
   * 而人脉与廉洁恰恰是这一版新增了后果的两项，藏起来等于没做。 */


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
    if (v >= 55) return '关系还算通顺，关键时候找得到人';
    if (v >= 35) return '点头之交居多，真办事得托几层';
    return '几乎没门路，遇事只能按程序走';
  }

  /* 一方·人物（wang 2026-12-21 22:50 定规则）：
   * 科员=直系领导+同事；部门副手=部门一把手+分管科/处/司正职；
   * 部门一把手=本系统一把手+自己的副手；未入常系统副手=本系统班子+
   * 分管单位正职；入常=常委班子+所在系统班子（兼部门主官再加副手）；
   * 法/检一把手=书记+政法委书记+副手；其他系统一把手=系统班子。 */
  function seatPeopleGroups() {
    var post = S.post || {};
    var profile = (core2() && core2().seatProfile) || {};
    var seat = profile.seat || '';
    var PN = ST.svc.panel;
    var teamAll = PN && PN.validTeam ? PN.validTeam(S)
      : ((core2() && core2().team && core2().team.members) || []);
    var playerMember = teamAll.filter(function (m) { return m.isPlayer; })[0] || null;
    var region = PN && PN.regionInfo ? PN.regionInfo(S)
      : { band: post.band || 'county', prefix: '', place: '' };
    var roster = PN && PN.deptRoster && post.deptName ? PN.deptRoster(S) : null;
    var systems = PN && PN.systemRoster ? PN.systemRoster(S).systems : [];
    function sysOf(key) {
      return systems.filter(function (x) { return x.key === key; })[0] || null;
    }
    function sysHead(key) { var sys = sysOf(key); return sys ? sys.head : null; }
    function favorFor(m, kind) {
      if (!m || m.isPlayer || typeof m.favor === 'number' ||
          typeof m.relation === 'number') return m;
      var ledgerKey = kind === 'superior' ? 'trust' : 'team';
      var cur = ledgerVal(ledgerKey); if (cur == null) cur = 50;
      S.peopleFavor = S.peopleFavor || {};
      var key = kind + '|' + (m.name || '') + '|' + (m.title || '');
      var rec = S.peopleFavor[key];
      if (!rec) rec = S.peopleFavor[key] = {
        base: kind === 'superior' ? 56 : 55, ledgerBase: cur };
      m.favor = Math.max(0, Math.min(100,
        Math.round(rec.base + (cur - rec.ledgerBase))));
      return m;
    }
    function person(m, relLabel, kind) {
      if (!m) return null;
      var out = {};
      Object.keys(m).forEach(function (k) { out[k] = m[k]; });
      out.name = cleanVisible(out.isPlayer ? (S.name || out.name || '你')
        : (out.name || '待任命'));
      out.title = cleanVisible(out.title || '');
      if (out.portfolio) out.portfolio = cleanVisible(String(out.portfolio)
        .replace(/工信招商/g, '产业招商')
        .replace(/商务、市监/g, '商贸流通、市场秩序')
        .replace(/商务与市监/g, '商贸流通与市场秩序')
        .replace(/商务与市场监管/g, '商贸流通与市场秩序')
        .replace(/工业信息/g, '工业'));
      out.relLabel = relLabel || out.relLabel || '';
      return favorFor(out, kind || 'peer');
    }
    function dedupe(list) {
      var seen = {};
      return list.filter(function (m) {
        if (!m) return false;
        var k = m.isPlayer ? 'player' : m.name + '|' + m.title;
        if (seen[k]) return false;
        seen[k] = 1; return true;
      });
    }
    var title = String(post.title || profile.title || '');
    var dept = String(post.deptName || profile.deptName || profile.dept || '');
    var ownLine = profile.line || '';
    var isStanding = !!(post.standing || profile.standing ||
      (playerMember && (playerMember.standing || playerMember.bureau)));
    /* 本人所属系统：法/检/监/民大单列，其余委员会与政府二分。
     * post.sys 常为 gov 占位，优先按机关名与条线判。 */
    var systemKey = ownLine === 'party-lead' ? 'committee'
      : ownLine === 'court' || /人民法院$/.test(dept) ? 'court'
      : ownLine === 'proc' || /人民检察院$/.test(dept) ? 'proc'
      : ownLine === 'superv' || ownLine === 'disc' ||
        /监察委员会$|纪律检查委员会$|纪委$|纪工委$/.test(dept) ? 'superv'
      : ownLine === 'npc' || /民大|民众代表大会/.test(dept) ? 'npc'
      : /街道办事处$/.test(dept) ? 'gov'
      : /街道工委会$|街道工委$/.test(dept) ? 'committee'
      : null;
    if (!systemKey && ST.cfg.posts && ST.cfg.posts.sysOf) {
      var sysClass = ST.cfg.posts.sysOf({ title: title, deptName: dept,
        sys: post.sys || profile.sys });
      systemKey = sysClass === 'committee' ? 'committee'
        : sysClass === 'npc' ? 'npc' : sysClass;
    }
    if (!systemKey) systemKey = /委员会|组织部|宣传部|统战部|政法/.test(dept)
      ? 'committee' : 'gov';
    var isCommitteeOrgan = /(省|市|县|镇)(委员会|委)$|街道工委会$|街道工委$|中央委员会$/.test(dept);
    var isGovOrgan = /人民政府$|政务院$|街道办事处$/.test(dept);
    var isNpcOrgan = /民大常委会$|民众代表大会常务委员会$|民大$|民大工委$/.test(dept);
    var isCourtOrgan = /人民法院$/.test(dept);
    var isProcOrgan = /人民检察院$/.test(dept);
    var isSupervOrgan = /监察委员会$|纪律检查委员会$|纪委$|纪工委$/.test(dept);
    var isSystemOrgan = isCommitteeOrgan || isGovOrgan || isNpcOrgan ||
      isCourtOrgan || isProcOrgan || isSupervOrgan;
    var playerRole = (playerMember && playerMember.role) || profile.teamRole || '';
    var highConfig = post.highConfig || profile.highConfig || null;
    if (highConfig && highConfig.seat === 'deputy') systemKey = 'gov';
    var isSecretary = !highConfig && (playerRole === 'secretary' ||
      playerRole === 'chairman' ||
      (isCommitteeOrgan && /(^|兼)(省委|市委|县委|镇委|街道工委)?(书记|主席)$/.test(title) &&
       !/副书记$/.test(title)));
    var isGovChief = ['premier', 'head'].indexOf(playerRole) >= 0 ||
      (isGovOrgan && post.kind === 'chief' &&
       /(^|兼)(总理|省长|市长|县长|镇长|办事处主任)$/.test(title));
    var isNpcChief = playerRole === 'npcChair' || playerRole === 'npc' ||
      (isNpcOrgan && /(主任|主席)$/.test(title) && !/副主任|副主席/.test(title));
    var isCourtChief = playerRole === 'court' || seat === 'court-chief' ||
      (isCourtOrgan && /院长$/.test(title) && !/副院长$/.test(title));
    var isProcChief = playerRole === 'proc' || seat === 'proc-chief' ||
      (isProcOrgan && /检察长$/.test(title) && !/副检察长$/.test(title));
    var territorial = region.band === 'town' || region.band === 'street';
    var isTerritorialDisc = territorial &&
      (playerRole === 'superv' || /纪委书记|纪工委书记/.test(title));
    var isSupervChief = !territorial && (playerRole === 'superv' ||
      playerRole === 'supervVice' || seat === 'superv-chief' ||
      (isSupervOrgan && /(主任|书记)$/.test(title) && !/副主任$|副书记$/.test(title)));
    var isSystemChief = isSecretary || isGovChief || isNpcChief ||
      isCourtChief || isProcChief || isSupervChief || isTerritorialDisc;
    var concurrentChief = /兼[^兼]*(局长|部长|厅长|主任|院长|检察长|审计长|总经理|负责人|书记)$/.test(title) &&
      !isSystemChief;
    var isOwnChief = !!highConfig || (!isSystemChief && (concurrentChief ||
      ((post.kind === 'chief' || post.kind === 'chair') && !isSystemOrgan) ||
      /* 副县长/副市长兼公安局长：岗位挂政府，实质是部门主官。 */
      (ownLine === 'pub' && post.kind === 'chief' && isGovOrgan) ||
      /^(department-chief|party-dept-chief|discipline-chief)$/.test(seat)));
    var isInner = seat === 'inner-chief' || post.kind === 'inner' ||
      /^(副)?(科长|处长|股长|司长|庭长)$/.test(title) && !isOwnChief;
    var isInnerDeputy = isInner && /^副/.test(title);
    var isStaff = seat === 'staff' || post.kind === 'staff' ||
      post.kind === 'clerk' || /科员$/.test(title);
    /* 系统副手：副市长/副书记/民大副主任/副院长/副检察长/监察委员会副主任等，
     * 所在单位就是系统机关本身；副局长等是部门副手，不在此列。 */
    var isSystemDeputy = !isSystemChief && !isInner && !isStaff &&
      (/^(gov-deputy|party-deputy|territorial-deputy|gov-exec)$/.test(seat) ||
       /* 副县长/副市长兼公安局长是政府班子副手兼部门主官，
        * 不能因 seat=police-deputy 掉进部门副手（纯副局长不算）。 */
       (seat === 'police-deputy' && /^副(市长|县长|省长)/.test(title)) ||
       (isSystemOrgan && (post.kind === 'deputy' || post.kind === 'exec' ||
         /^副(市长|县长|省长|镇长|主任|书记|院长|检察长|总理)/.test(title) ||
         /常务副/.test(title))) ||
       (playerMember && playerMember.govMember) ||
       (highConfig && highConfig.seat === 'deputy'));
    var isGovSecGen = /^(govOffice|govSecGen)$/.test(playerRole) ||
      (systemKey === 'gov' && /秘书长/.test(title) && !/副秘书长兼/.test(title));
    var isDeptDeputy = !isSystemChief && !isSystemDeputy && !isOwnChief &&
      !isInner && !isStaff &&
      (post.kind === 'deputy' || post.kind === 'exec' || /deputy$/.test(seat));
    var secretary = teamAll.filter(function (m) {
      return m.role === 'secretary' || m.role === 'chairman';
    })[0] || sysHead('committee');
    var govChief = teamAll.filter(function (m) {
      return /^(premier|head|mayor|governor|countyHead|townHead|director)$/.test(m.role || '');
    })[0] || sysHead('gov');
    var systemHead = systemKey === 'committee' ? secretary
      : systemKey === 'gov' ? govChief : sysHead(systemKey);
    /* 领导组：只在班子/系统组里看不到系统一把手时单列，避免重复。
     * 入常与系统副手/一把手的系统一把手已在班子组内，不再单列。 */
    var leaders = [];
    if (isCourtChief || isProcChief) {
      leaders.push(person(secretary, '直系上级', 'superior'));
      var polaff = teamAll.filter(function (m) {
          return m.role === 'polaff' || /政法委书记/.test(String(m.title || ''));
        })[0] ||
        (sysOf('committee') && sysOf('committee').depts.filter(function (d) {
          return d.lineId === 'polaff';
        }).map(function (d) {
          return { name: d.chief.name, title: d.dept + d.chief.title };
        })[0]);
      if (polaff) leaders.push(person(polaff, '分管政法', 'superior'));
    } else if (!isStanding && !isSystemDeputy && !isSystemChief && !isGovSecGen) {
      /* 系统一把手（含书记）只显系统班子，不再单列上级领导组。 */
      if (isOwnChief) {
        var head = systemHead;
        /* 中央政府部门正职的直系领导是分管副总理。 */
        if (region.band === 'central' && systemKey === 'gov' &&
            PN && PN.centralViceFor && ownLine && ownLine !== 'gov')
          head = PN.centralViceFor(S, ownLine);
        if (head && systemKey === 'npc' && sysOf('npc'))
          head = { name: head.name, title: sysOf('npc').name + head.title };
        leaders.push(person(head, '直系上级', 'superior'));
      } else if (isDeptDeputy) {
        leaders.push(person(roster && roster.chief, '直系上级', 'superior'));
      } else if (isInner && !isInnerDeputy) {
        var depChief = roster && roster.deputies && roster.deputies[0];
        leaders.push(person(depChief ? { name: depChief.name,
          title: dept + depChief.title } : null, '直系上级', 'superior'));
      } else if (isInnerDeputy) {
        leaders.push(person(roster && roster.sections && roster.sections[0],
          '直系上级', 'superior'));
      } else if (isStaff) {
        var centerChief = /(中心|大队|站|所)$/.test(dept);
        var staffLeader = centerChief ? roster && roster.chief :
          roster && roster.sections && roster.sections[0];
        leaders.push(person(staffLeader && centerChief
          ? { name: staffLeader.name, title: dept + staffLeader.title }
          : staffLeader, '直系上级', 'superior'));
      }
    }
    leaders = dedupe(leaders).filter(function (m) {
      return !m.isPlayer && m.name !== S.name;
    }).slice(0, 2);

    var groups = [];
    if (leaders.length)
      groups.push({ title: '领导', members: leaders, kind: 'superior' });
    if (isStanding) {
      /* 班子顺序即席位顺序，不把玩家往前挪（副总理排序）。 */
      var standing = teamAll.filter(function (m) {
        return m.standing || m.bureau;
      }).map(function (m) {
        return person(m, m.isPlayer ? '你'
          : territorial || !m.standing ? '委员' : '常委', 'team');
      });
      if (standing.length > 1)
        groups.push({ title: region.band === 'central' ? '政议局成员'
            : region.band === 'town' ? '镇委员会'
            : region.band === 'street' ? '街道工委会' : '常委会',
          members: dedupe(standing), kind: 'team' });
    }
    /* 本系统班子：入常显常委+本系统，未入常系统副手只显本系统，
     * 系统一把手显本系统。委员会系统班子即常委会，不重复成组。 */
    function rosterDeputyMembers(unit, deputyTitle) {
      if (!roster || !roster.deputies) return [];
      return roster.deputies.slice(0, 2).map(function (m) {
        return person({ name: m.name,
          title: deputyTitle ? unit + deputyTitle : m.title,
          portfolio: m.duty }, '部门副手', 'team');
      });
    }
    function systemTeamMembers() {
      if (systemKey === 'gov') {
        return teamAll.filter(function (m) {
          return m.govMember || m === govChief ||
            m.role === 'govOffice' || m.role === 'govSecGen' ||
            m.role === 'govDeputySec';
        }).map(function (m) {
          return person(m, m.isPlayer ? '你' : m === govChief ? '直系上级' :
            m.attendee ? '列席' : '政府班子', 'team');
        });
      }
      if (systemKey === 'committee') {
        return teamAll.filter(function (m) {
          return m.party && !m.attendee;
        }).map(function (m) {
          return person(m, m.isPlayer ? '你' :
            m === secretary ? '直系上级' : '班子成员', 'team');
        });
      }
      if (systemKey === 'npc') {
        var npcTeam = teamAll.filter(function (m) {
          return /^(npc|npcChair|npcVice)/.test(m.role || '') ||
            (m.lines || []).indexOf('npc') >= 0 && m.attendee;
        }).map(function (m) {
          return person(m, m.isPlayer ? '你' : '民大班子', 'team');
        });
        if (!npcTeam.some(function (m) { return m.isPlayer; }) &&
            (isNpcChief || isSystemDeputy))
          npcTeam.unshift(person({ name: S.name || '你', title: title,
            isPlayer: true }, '你', 'team'));
        var npcHead = sysHead('npc');
        if (npcHead && !npcTeam.some(function (m) { return m.name === npcHead.name; }))
          npcTeam.unshift(person(npcHead, isNpcChief ? '民大班子' : '直系上级', 'team'));
        var hasNpcVice = teamAll.some(function (m) {
          return /^npcVice/.test(m.role || '');
        });
        if ((isNpcChief || isSystemDeputy) && !hasNpcVice)
          npcTeam = npcTeam.concat(rosterDeputyMembers(dept, '副主任'));
        return dedupe(npcTeam);
      }
      /* 法/检/监班子：正职+副职。法检一把手走领导+副手，不在此成组。 */
      var head = sysHead(systemKey);
      var team = [];
      if (head) team.push(person(head,
        head.isPlayer ? '你' : '直系上级', 'team'));
      var deputyTitle = systemKey === 'proc' ? '副检察长'
        : systemKey === 'superv' ? '副主任'
        : /纪律检查委员会$|纪委$|纪工委$/.test(dept) ? '副书记' : '副院长';
      var teamVice = systemKey === 'superv' ? teamAll.filter(function (m) {
        return m.role === 'supervVice' && !m.isPlayer;
      })[0] : null;
      if (teamVice && isSupervChief)
        team.push(person(teamVice, '监委班子', 'team'));
      else
        team = team.concat(rosterDeputyMembers(dept, deputyTitle));
      if ((isSystemDeputy || isTerritorialDisc) &&
          !team.some(function (m) { return m.isPlayer; })) {
        var selfMember = person({ name: S.name || '你', title: title,
          isPlayer: true }, '你', 'team');
        if (isTerritorialDisc) team.unshift(selfMember);
        else team.push(selfMember);
      }
      return dedupe(team);
    }
    var showSystemTeam = (isStanding || isSystemDeputy || isSystemChief ||
        isGovSecGen) &&
      !isCourtChief && !isProcChief &&
      !(systemKey === 'committee' && isStanding);
    if (showSystemTeam) {
      var sysTeam = dedupe(systemTeamMembers());
      var sysTitle = systemKey === 'gov' ? '政府班子'
        : systemKey === 'npc' ? '民大班子'
        : systemKey === 'court' ? '法院班子'
        : systemKey === 'proc' ? '检察院班子'
        : systemKey === 'superv'
          ? (/纪工委/.test(dept) ? '纪工委班子'
            : /纪委|纪律检查/.test(dept) ? '纪委班子' : '监委班子')
          : systemKey === 'committee' && region.band === 'town' ? '镇委员会'
          : systemKey === 'committee' && region.band === 'street' ? '街道工委会'
          : '领导班子';
      if (sysTeam.length > 1)
        groups.push({ title: sysTitle, members: sysTeam, kind: 'team' });
    }
    /* 部门一把手副手：兼任部门（副市长兼公安局长等）按兼任单位称谓，
     * 不拿政府名册的副局长凑数。 */
    if ((isOwnChief || isCourtChief || isProcChief) && roster && roster.deputies) {
      var conc = title.match(/兼(.+?)(局长|部长|厅长|主任|院长|检察长|审计长|总经理|负责人|书记)$/);
      var unit = !conc || dept.slice(-conc[1].length) === conc[1] ? dept
        : conc[1] === '政法委'
          ? (/政法委员会$/.test(dept) ? dept
            : dept.replace(/委员会$/, '委政法委员会'))
        : conc[1] === '办公室' ? dept : conc[1];
      var chiefSuffix = conc ? conc[2]
        : /部长$/.test(title) ? '部长' : /厅长$/.test(title) ? '厅长'
        : /局长$/.test(title) ? '局长' : /院长$/.test(title) ? '院长'
        : /检察长$/.test(title) ? '检察长' : /审计长$/.test(title) ? '审计长'
        : /总经理$/.test(title) ? '总经理'
        : /负责人$/.test(title) ? '负责人'
        : /书记$/.test(title) ? '书记'
        : /所长$/.test(title) ? '所长' : /队长$/.test(title) ? '队长'
        : /站长$/.test(title) ? '站长' : '主任';
      var explicitDeputyTitle = false;
      if (highConfig) {
        /* 高配下级委员会副手：县长/市长 + 专职副书记，称谓取
         * 名册副职真源，不生成「副主任」。 */
        unit = dept.replace(/(县委|市委)$/, '$1员会');
        explicitDeputyTitle = true;
      } else if (/秘书长/.test(title) && !/副秘书长兼/.test(title)) {
        if (systemKey === 'committee') {
          var officeName = region.band === 'province' ||
            region.band === 'central' ? '办公厅' : '办公室';
          unit = dept.replace(/秘书长$/, '').replace(/委员会$/, '委') +
            officeName;
          chiefSuffix = '主任';
        } else if (/秘书长兼.*办公室主任$/.test(title)) {
          unit = dept + '办公室'; chiefSuffix = '主任';
        } else {
          /* 省政府秘书长/政务院秘书长副手是副秘书长。 */
          unit = dept; explicitDeputyTitle = true;
        }
      } else if (roster && roster.dept && roster.dept !== dept &&
          (ownLine === 'pub' || /公安/.test(title + dept))) {
        unit = roster.dept; chiefSuffix = '局长';
        if (region.band === 'province') chiefSuffix = '厅长';
        if (region.band === 'central') chiefSuffix = '部长';
      }
      var deputies = explicitDeputyTitle
        ? rosterDeputyMembers(unit, null)
        : rosterDeputyMembers(unit,
          chiefSuffix === '负责人' ? '副总经理' : '副' + chiefSuffix);
      if (deputies.length)
        groups.push({ title: '部门副手', members: dedupe(deputies), kind: 'team' });
    }
    /* 分管单位正职：部门副手看分管科/处/司，系统副手看分管部门/单位。
     * 入常后只显两班子，不再叠分管名单；兼部门主官看副手，不看分管。 */
    function managedChiefs() {
      if (isDeptDeputy && roster && roster.sections) {
        return roster.sections.map(function (m) {
          return person({ name: m.name, title: m.unit + m.title,
            portfolio: m.duty }, '分管科室', 'team');
        });
      }
      if (territorial && isSystemDeputy && !isOwnChief &&
          playerMember && playerMember.govMember) {
        var govSys = sysOf('gov');
        /* 乡镇分管单位按 F5/F7 对标：社会事务副镇长看社会事务办公室＋
         * 便民服务中心窗口，经发副镇长看经济发展办公室（含财政）＋
         * 农业农村服务中心；综合行政执法队归副书记兼政法委员，不在此列。
         * 街道仍看社区服务中心/执法队。 */
        var want = /社会|民政|社区/.test(String(playerMember &&
          playerMember.portfolio || title))
          ? /社会事务办公室|便民服务中心|社区服务中心/
          : region.band === 'town'
            ? /经济发展办公室|农业农村服务中心/
            : /农业农村服务中心|综合行政执法队|社区服务中心/;
        return govSys ? govSys.depts.filter(function (d) {
          return want.test(d.dept) && !d.chief.isPlayer;
        }).map(function (d) {
          return person({ name: d.chief.name,
            title: d.dept + d.chief.title }, '分管单位', 'team');
        }) : [];
      }
      if (!isSystemDeputy || isOwnChief || isStanding) return [];
      var lines = (playerMember && playerMember.lines) ||
        profile.portfolioLines || profile.lines ||
        (/^(court|proc|superv|npc)$/.test(ownLine) ? [ownLine] : []);
      lines = lines.filter(function (l) {
        return l && l !== '*' && l !== 'gov' && l !== 'party-lead';
      });
      if (!lines.length) return [];
      if (/^(court|proc|superv|npc)$/.test(systemKey)) {
        var ownSys = sysOf(systemKey);
        return ownSys ? ownSys.depts.slice(0, 2).map(function (d) {
          return person({ name: d.chief.name,
            title: d.dept + d.chief.title }, '分管单位', 'team');
        }) : [];
      }
      var out = [];
      systems.forEach(function (sys) {
        sys.depts.forEach(function (d) {
          if (lines.indexOf(d.lineId) < 0 || d.chief.isPlayer) return;
          out.push(person({ name: d.chief.name,
            title: d.dept + d.chief.title }, '分管单位', 'team'));
        });
      });
      /* 法/检/监/民大副职分管的是其中几庭/部/室/专委会，
       * 不是全系统单位正职全列。 */
      if (/^(court|proc|superv|npc)$/.test(systemKey) &&
          lines.indexOf(systemKey) >= 0)
        out = out.slice(0, 2);
      return out;
    }
    /* 派驻组长由纪委监委派出、向派出机关负责，监督对象含部门正职，
     * 不是正职下属；部门正职/副职人物里以派驻监督·班子成员出现。 */
    if ((isOwnChief || isDeptDeputy) && roster && roster.dispatched &&
        !/监察委员会|纪律检查委员会|纪工委/.test(dept))
      groups.push({ title: '派驻监督', kind: 'team', members: [
        person(roster.dispatched, '派驻监督 · 班子成员', 'team')] });
    var managed = dedupe(managedChiefs()).filter(function (m) {
      return m.name !== S.name;
    });
    if (managed.length)
      groups.push({ title: isDeptDeputy ? '分管科室负责人' : '分管单位正职',
        members: managed, kind: 'team' });
    if (isInner && roster && roster.innerStaff) {
      var innerMembers = isInnerDeputy ? roster.innerStaff.slice(1) :
        roster.innerStaff;
      groups.push({ title: isInnerDeputy ? '科内科员' : '副手与科内骨干',
        kind: 'team', members: dedupe(innerMembers.map(function (m) {
          return person(m, isInnerDeputy ? '科内同事' : '科内骨干', 'team');
        })) });
    }
    if (isStaff && roster && roster.innerStaff) {
      var colleagues = roster.innerStaff.filter(function (m) {
        return /科员$/.test(m.title || '');
      });
      if (colleagues.length)
        groups.push({ title: '同科室同事', kind: 'peer',
          members: dedupe(colleagues.map(function (m) {
            return person(m, '同事', 'peer');
          })) });
    }
    return groups.filter(function (g) { return g.members.length; });
  }
  function peopleCard(plain) {
    var groups = seatPeopleGroups();
    var n = groups.reduce(function (a, g) { return a + g.members.length; }, 0);
    var card = plain ? h('div', 'people-plain')
      : foldCard('人物', n ? n + ' 人' : '暂无名册');
    if (!plain) card.open = true;
    else card.appendChild(h('p', 'people-seat',
      cleanVisible(((S.post && S.post.deptName) || '') +
        ((S.post && S.post.title) ? ' · ' + S.post.title : ''))));
    if (!n) {
      card.appendChild(h('p', 'ui-empty',
        '当前岗位暂无人物名册；任职关系确立后，这里按实际关系列出。'));
    } else {
      groups.forEach(function (g) {
        card.appendChild(h('h3', 'ui-section-title',
          g.title + ' · ' + g.members.length + ' 人'));
        card.appendChild(memberListEl(g.members, g.kind, 5));
      });
    }
    return card;
  }

  function tabBar() {
    var bar = h('nav', 'tabbar');
    bar.setAttribute('aria-label', '主要工作区');
    TABS.forEach(function (x) {
      var on = curTab() === x.t;
      var tab = h('button', 'tab' + (on ? ' on' : ''));
      tab.type = 'button';
      tab.setAttribute('data-tab', x.t);
      if (on) tab.setAttribute('aria-current', 'page');
      tab.appendChild(icoEl('ic tab-ic', ICONS[x.t] || ICONS.more, on ? 'fill' : 'outlined'));
      tab.appendChild(h('span', 'tab-label', x.label));
      if (x.t === 'events') {
        var badge = h('span', 'tab-badge');
        badge.hidden = true;
        tab.appendChild(badge);
      }
      tab.addEventListener('click', function () { setTab(x.t); });
      bar.appendChild(tab);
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
   *  弹四项操作，不随页签切换。移动端四页签：个人 / 事件 / 家业 / 一方。 */

  function muted(t) { var d = h('div', 'muted'); d.textContent = t || ''; return d; }
  function repVerdict(v) {
    if (v >= 75) return '风评在外，办正事有人帮衬';
    if (v >= 55) return '名声尚可，说出去有人信';
    if (v >= 35) return '褒贬不一，关键处得自证';
    return '风评一般，成事多靠硬推';
  }
  function healthVerdict(v) {
    if (v >= 75) return '体力充沛，连轴转也扛得住';
    if (v >= 60) return '身体够用，别太透支';
    if (v >= 40) return '开始吃不消，得顾着点';
    return '已亮红灯，履职勉强';
  }

  /* 履历入口共用任职区间；处分只标实际发生月份。 */
  function cvWhen(e) {
    return e.kind === '任职' ? ymText(e) + '—' + (e.end ? ymText(e.end) : '至今') : ymText(e);
  }
  function cvRowEl(e, open) {
    /* 可点开的履历行用自绘行（区间进 start 槽，职务与说明进 headline 槽，
     * 「处分」标与「全部 ›」进 end 槽）；不可点开的仍是普通 div。 */
    var row = h(open ? 'button' : 'div', 'arch-row' + (open ? ' link' : '') +
      (e.kind === '处分' ? ' arch-penalty' : ''));
    var when = h('span', 'arch-when', cvWhen(e));
    var mid = h('div', 'arch-mid');
    mid.appendChild(h('div', 'arch-t', cleanVisible(e.title)));
    if (e.body) {
      var body = h('div', 'arch-b', cleanVisible(e.body));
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
    /* 自绘行：标题+文号进 headline 槽，发文机关/日期进 supporting-text 槽。 */
    var c = h('button', 'doc-thumb');
    c.setAttribute('type', 'button');
    c.setAttribute('data-focus-key', 'archive-doc-' + (d.no || d.title || d.name || 'latest'));
    var hd2 = h('div', 'row-between');
    hd2.setAttribute('slot', 'headline');
    hd2.appendChild(h('div', null, cleanVisible(d.title || d.name || '任免')));
    if (d.no) hd2.appendChild(h('span', 'badge', d.no));
    c.appendChild(hd2);
    var sub = h('div', 'muted');
    sub.setAttribute('slot', 'supporting-text');
    sub.classList.add('u-note');
    sub.textContent = cleanVisible(d.org || '') + ' · ' + (d.dateText || ymText(d));
    c.appendChild(sub);
    var go2 = h('span', 'doc-thumb-go', '查看原件 ›');
    /* 不挂 supporting-text 槽，否则 flex-basis:100% 把「查看原件」逼成独占一行。 */
    c.appendChild(go2);
    return c;
  }

  /* 履历弹窗：从新到旧，一屏约 6 条、弹窗内一条滚动条（用户 2026-11-09） */
  function openCvSheet() {
    var entries = archiveEntries();
    var sh = sheet('履历', { form: entries.length > 3 ? 'half' : 'popup' });
    var tip = muted('任职经历与处分记录，从最新往前查看。');
    tip.classList.add('u-note');
    sh.body.appendChild(tip);
    /* 滚动直接落在弹窗内容区，不再套内层滚动盒（避免双滚动条） */
    sh.body.classList.add('sheet-scroll');
    entries.slice().reverse().forEach(function (e) { sh.body.appendChild(cvRowEl(e)); });
    return sh;
  }

  /* 任命文书弹窗：列表 ⇄ 原件 两态切换，原件铺满弹窗、返回回列表 */
  function openDocsSheet() {
    var docs = (S.docs || []).filter(function (d) { return !/处分|审查/.test(String(d.kind || '') + String(d.title || '')); }).slice().reverse();
    var listForm = docs.length > 2 ? 'half' : 'popup';   /* 空态/一两份 popup */
    var sh = sheet('归档文书', { form: listForm });
    function renderList() {
      sh.setForm(listForm);
      clear(sh.body);
      sh.body.classList.add('sheet-scroll');
      if (!docs.length) {
        sh.body.appendChild(muted('尚无文书。任免、调动等文书下发后会自动归档到这里，点开可看原件。'));
        return;
      }
      docs.forEach(function (d) {
        var c = docThumbEl(d);
        c.addEventListener('click', function () { renderDoc(d); });
        sh.body.appendChild(c);
      });
      var note = muted('点开任一份可看红头原件版式。');
      note.classList.add('u-note');
      sh.body.appendChild(note);
    }
    function renderDoc(d) {
      sh.setForm('full');   /* 文书原件整页 */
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

  /* ---- 档案卡：一行入口（履历/文书/处分计数），点开看全部，不再展开最新条 ---- */
  function archiveCard() {
    /* 裸三按钮对稿 archrow：去掉外层卡的双层描边与套娃 padding。 */
    var row = h('div', 'arch-row3');
    var cvN = archiveEntries().length;
    var docN = (S.docs || []).filter(function (d) {
      return !/处分|审查/.test(String(d.kind || '') + String(d.title || ''));
    }).length;
    var punRecs = ST.svc.punish && ST.svc.punish.records ? ST.svc.punish.records(S) : (S.punish || []);
    var punActive = punRecs.filter(function (x) { return !x.released && x.endY != null && S.date.y < x.endY; }).length;
    [['履历', cvN, 'archive-cv', openCvSheet],
     ['文书', docN, 'archive-docs', openDocsSheet],
     ['处分', punRecs.length + (punActive ? '·期内' + punActive : ''), 'archive-punish',
       function () { openPunishRecords(S); }]].forEach(function (x) {
      var b = h('button', 'arch-entry-btn');
      b.type = 'button';
      b.appendChild(document.createTextNode(x[0]));
      b.appendChild(h('b', null, String(x[1])));
      b.setAttribute('data-focus-key', x[2]);
      b.addEventListener('click', x[3]);
      row.appendChild(b);
    });
    return row;
  }

  /* ---- 自身状态卡：健康 / 口碑 / 风险 / 政绩 四格（2x2）+ 卡头考核一行 ---- */
  /* 廉洁风险口径（用户 2026-11-11：风险值放自身状态，数值越大腐败风险越高）。
   * 档位沿用 effect.js RISK：60/80 两档警戒线，达线即红。 */
  function riskVerdict(v) {
    if (v >= 80) return '风险很高，随时可能被核查';
    if (v >= 60) return '风险偏高，小心涉腐与围猎';
    if (v >= 40) return '有些苗头，办事别太圆滑';
    return '目前风险较低，继续保持';
  }
  function statusCard() {
    /* 人生叙事行：固定模板句式≤10字 + 数值右对齐；入口不变
       （健康→休整，口碑/风险/政绩→流水）。 */
    var wrap = h('div', 'status-wrap narr-list');
    var hp = Math.round(S.attrs.health);
    function narrRow(sentence, sub, val, label, onClick, danger) {
      var b = h('button', 'narr-row');
      b.type = 'button';
      b.setAttribute('aria-label', label + ' ' + val);
      var t = h('span', 'narr-txt', sentence);
      if (sub) t.appendChild(h('small', null, sub));
      b.appendChild(t);
      /* 危险态数值走语义红（健康亮红灯/风险很高），其余焦糖。 */
      b.appendChild(h('b', 'narr-val' + (danger ? ' danger' : ''), String(val)));
      b.addEventListener('click', onClick);
      wrap.appendChild(b);
      return b;
    }
    narrRow(hp >= 75 ? '身体还撑得住' : hp >= 60 ? '身体够用' : hp >= 40 ? '身体开始吃不消' : '身体亮红灯',
      '健康 · 点开休整 ›', hp, '健康', function () { openRest(); }, hp < 40);
    [['rep', '口碑'], ['risk', '风险'], ['achievement', '政绩']].forEach(function (d) {
      var v = ledgerVal(d[0]);
      var vv = v == null ? null : Math.round(v);
      var sentence = d[0] === 'rep'
        ? (vv == null ? '口碑暂无记录' : vv >= 75 ? '风评在外' : vv >= 55 ? '名声尚可' : vv >= 35 ? '褒贬不一' : '风评一般')
        : d[0] === 'risk'
        ? (vv == null ? '风险暂无记录' : vv >= 80 ? '风险很高' : vv >= 60 ? '风险偏高' : vv >= 40 ? '有些苗头' : '风险较低')
        : (vv == null ? '政绩暂无记录' : vv < 0 ? '政绩在追扣' : vv === 0 ? '政绩还没攒下' : '政绩在入账');
      narrRow(sentence, d[1] + ' · 点开流水 ›', vv == null ? '—' : vv, d[1],
        function () { openLedgerDetail(d[0], d[1]); },
        d[0] === 'risk' && vv != null && vv >= 80);
    });
    return wrap;
  }
  /* 历年考核卡（对稿 s03 flat 卡）：本年进行中 + 最近两年，整卡点开
   * 历年明细与年度述职入口（perfModal）。数据与弹窗同源，不另造数。 */
  function perfCard() {
    var card = h('button', 'card perf-card');
    card.type = 'button';
    card.setAttribute('aria-label', '历年考核，点开明细');
    card.appendChild(h('h3', null, '历年考核'));
    var y = yearScore();
    var pd = perfDetail();
    function kvRow(label, val) {
      var r = h('div', 'perf-kv');
      r.appendChild(h('span', null, label));
      r.appendChild(h('b', null, val));
      card.appendChild(r);
    }
    kvRow(calYear(S.date.y) + ' 年（进行中）',
      pd.count ? Math.round(y.score) + ' · ' + bandTxt(y.band) : '尚未记账');
    /* 考核名次（panel.assessmentView：绩效+辖区指标对同级排名，
     * 事件定案与指标变化真挪名次；历年名次定档时落 perfLog）。 */
    var assess = ST.svc.panel && ST.svc.panel.assessmentView
      ? ST.svc.panel.assessmentView(S) : null;
    if (assess && pd.count)
      kvRow('同级考核名次', assess.label + ' · ' + assess.tier);
    var log = (S.perfLog || []).slice().reverse().slice(0, 2);
    if (log.length) log.forEach(function (x) {
      kvRow(calYear(x.year) + ' 年', Math.round(x.score) + ' · ' + bandTxt(x.band) +
        (x.rank ? ' · 第' + x.rank + '/' + (x.peers || '') + '名' : ''));
    });
    else kvRow('历年记录', '自第一个年度结算起沉淀');
    card.addEventListener('click', function () { perfModal(); });
    return card;
  }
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
    right.appendChild(h('b', 'perf-score', typeof score === 'number' ? String(Math.round(score)) : String(score)));
    right.appendChild(h('span', 'perf-band', band));
    r.appendChild(right);
    return r;
  }
  /* 述职待办判定真源在 view-events.js（与 blockingPriority 同处），此处转调。 */
  function pendingAnnualSelfEval() {
    return V.events && V.events.pendingAnnualSelfEval
      ? V.events.pendingAnnualSelfEval(S) : null;
  }
  function openAnnualSelfEval() {
    var r = pendingAnnualSelfEval();
    if (!r) return;
    var sh = sheet(calYear(r.year) + ' 年度述职', { form: 'popup', locked: true });
    sh.body.appendChild(perfRowEl('年度绩效', r.perf && r.perf.score,
      bandTxt(r.perf && r.perf.band)));
    sh.body.appendChild(muted('全年办理 ' + ((r.duties && r.duties.count) || 0) +
      ' 件，其中亲办 ' + ((r.duties && r.duties.personal) || 0) + ' 件。述职口径定了，就记进本年档案。'));
    var opts = [
      { key: 'full', label: '成绩讲足，问题点到为止',
        note: '上级印象加分；口碑略受影响。', effects: { trust: 1.2, rep: -0.6 } },
      { key: 'balanced', label: '成绩问题都摆上台面',
        note: '口碑与班子关系更稳。', effects: { rep: 0.8, team: 0.6 } },
      { key: 'selfcrit', label: '先讲问题，再讲成绩',
        note: '口碑加分；上级会追问整改。', effects: { rep: 1.2, trust: -0.4 } }
    ];
    opts.forEach(function (o) {
      var b = mkBtn('ghost', o.label, 'wide');
      b.appendChild(h('small', 'btn-note', o.note));
      b.addEventListener('click', function () {
        r.selfEval = { key: o.key, label: o.label };
        var c = core2(), MC = ST.svc.matterCore;
        if (c && MC && MC.applyLedger) MC.applyLedger(c, {
          source: 'annual-self-eval', reason: calYear(r.year) + '年度述职：' + o.label,
          effects: o.effects
        });
        scheduleSave();
        sh.close(); render();
        if (ST.view.toast) ST.view.toast('述职已归档');
      });
      sh.body.appendChild(b);
    });
    return sh;
  }
  function annualModal() {
    var reports = (S.annualReports || []).slice().reverse();
    var sh = sheet('年度述职', { form: reports.length ? 'full' : 'popup' });
    if (!reports.length) {
      sh.body.appendChild(muted('完成第一次年终结算后，这里会自动保存年度述职。'));
      return sh;
    }
    /* 年度切换用年份 chip，不用原生下拉（旧交互形态，移动端点选更直接） */
    var yearTabs = h('div', 'annual-years');
    yearTabs.setAttribute('role', 'tablist');
    yearTabs.setAttribute('aria-label', '述职年度');
    var curYear = 0, yearBtns = [];
    reports.forEach(function (r, i) {
      var yb = h('button', 'chip' + (i === 0 ? ' on' : ''), calYear(r.year) + ' 年');
      yb.type = 'button'; yb.setAttribute('role', 'tab');
      yb.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      yb.addEventListener('click', function () {
        curYear = i;
        yearBtns.forEach(function (x, j) {
          x.classList.toggle('on', j === i);
          x.setAttribute('aria-selected', j === i ? 'true' : 'false');
        });
        renderYear();
      });
      yearBtns.push(yb); yearTabs.appendChild(yb);
    });
    sh.body.appendChild(yearTabs);
    var body = h('div', 'annual-review'); sh.body.appendChild(body);
    function renderYear() {
      body.textContent = '';
      var r = reports[curYear] || reports[0], d = r.diagnosis;
      body.appendChild(perfRowEl(calYear(r.year) + ' 年', r.perf.score, bandTxt(r.perf.band)));
      if (r.selfEval) body.appendChild(kv('述职口径', r.selfEval.label));
      body.appendChild(kv('全年亲办 / 交办', (r.duties.personal || 0) + ' / ' + (r.duties.delegated || 0) + ' 件'));
      body.appendChild(kv('全年办理合计', r.duties.count + ' 件'));
      body.appendChild(kv('事件与项目政绩入账', Math.round(r.pol) + ' 分'));
      if (r.governance) body.appendChild(kv('年度治理结算', Math.round(r.governance.pol) + ' 分'));
      body.appendChild(kv('年末现金（年终补贴入账前）', fmtMoney(r.cash)));
      body.appendChild(kv('本年度年终补贴（每年一次）', fmtMoney(r.subsidy)));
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
    renderYear(); return sh;
  }
  function perfModal() {
    var y = yearScore();
    var pd2 = perfDetail();
    var rowsN = Math.min(pd2.items.length, 8) + (S.perfLog || []).length;
    var sh = sheet('历年考核', { form: rowsN > 3 ? 'half' : 'popup' });   /* 空态/短列表 popup */
    sh.body.appendChild(perfRowEl(calYear(S.date.y) + ' 年（进行中）', y.score, bandTxt(y.band)));
    sh.body.appendChild(muted('本年绩效明细：已记账 ' + pd2.count + ' 件（优秀 ' + pd2.tiers.excellent +
      ' · 良好 ' + pd2.tiers.good + ' · 合格 ' + pd2.tiers.pass + ' · 不合格 ' + pd2.tiers.poor +
      '），加权分 ' + (pd2.score == null ? '—' : pd2.score) + '。'));
    pd2.items.slice(-8).reverse().forEach(function (it) {
      sh.body.appendChild(muted('第' + it.month + '月 · ' + it.label + ' · ' + Math.round(it.score) + ' 分'));
    });
    (S.perfLog || []).slice().reverse().forEach(function (x) {
      sh.body.appendChild(perfRowEl(calYear(x.year) + ' 年', x.score, bandTxt(x.band)));
    });
    if ((S.annualReports || []).length) {
      var rv = mkBtn('ghost', '年度述职 ›', 'wide');
      rv.setAttribute('data-focus-key', 'annual-review');
      rv.addEventListener('click', function () { sh.close(); annualModal(); });
      sh.body.appendChild(rv);
    }
    if (!(S.perfLog || []).length) {
      var note = muted('历年记录自第一个年度结算起自动沉淀；到年底结算后，这里就能逐年翻看。');
      note.classList.add('u-note');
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
    /* 密度治理：每人好感与下方感情条同值重复，删；明细在成员弹窗。 */
    return row;
  }
  /* 家庭成员弹窗（用户 2026-11-18）：点家庭卡「成员 · 好感」打开，
   * 列出全部成员——配偶、孩子，各带年龄与好感；旧档缺名/缺龄按婚年与排行兜底。 */
  function familyMembersModal() {
    var F = ST.svc.family;
    var f = F ? F.init(S) : null;
    if (!f) {
      var sh0 = sheet('家庭成员', { form: 'popup' });
      sh0.body.appendChild(muted('家庭账目暂不可用。'));
      return sh0;
    }
    var members = [];
    if (f.married && f.spouse) {
      /* 配偶年龄动态算（2026-11-22 用户实测修复）：按出生年随游戏年份增长，
       * 与孩子同口径。新档记 f.spouseBornY；旧档无则按婚年反推出生年再算。 */
      var curY = S.date ? S.date.y : 0;
      var spBorn = f.spouseBornY;
      if (spBorn == null && f.since && f.since.y != null) {
        /* 旧档：结婚时配偶约等于玩家当年年龄，反推出生年 */
        if (f.spouse.age != null) spBorn = f.since.y - f.spouse.age;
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
        love: (k && k.love != null) ? Math.round(k.love) : null
      });
    });
    var sh = sheet('家庭成员', { form: members.length > 3 ? 'half' : 'popup' });
    if (!members.length) {
      sh.body.appendChild(muted('还没有家庭成员。成家立业后这里会列出配偶与子女。'));
      return sh;
    }
    var wrap = h('div', 'ppl-list');
    members.forEach(function (m) {
      var row = h('div', 'ppl');
      row.appendChild(h('span', 'ppl-dot'));
      var mid = h('div', 'ppl-mid');
      mid.appendChild(h('b', null, m.name + (m.age != null ? '　' + Math.round(m.age) + ' 岁' : '')));
      mid.appendChild(h('span', null, m.rel));
      row.appendChild(mid);
      if (m.love != null) row.appendChild(h('span', 'ppl-rel', '好感 ' + m.love));
      wrap.appendChild(row);
    });
    sh.body.appendChild(wrap);
    var foot = muted('孩子出生年按档内记录推算；好感随家庭维护浮动。');
    foot.classList.add('u-note');
    sh.body.appendChild(foot);
    return sh;
  }
  function loveBarBtn(love, onclick) {
    var b = h('button', 'love-btn');
    b.setAttribute('type', 'button');
    b.setAttribute('data-focus-key', 'family-love');
    var t = h('span', null, '感情 ' + Math.round(love) + ' / 100');
    t.setAttribute('slot', 'headline');
    var go = h('span', 'love-go', '维护 ›');
    go.setAttribute('slot', 'end');
    b.appendChild(t);
    b.appendChild(go);
    b.addEventListener('click', onclick);
    return b;
  }
  function familyCard() {
    var card = h('div', 'card estate-family');
    var hd = h('div', 'card-hd');
    hd.appendChild(h('h2', null, '家里'));
    /* 用户 2026-11-18：成员角改成按钮，点开看全部家庭成员（配偶/孩子/年龄）。 */
    var mBtn = h('button', 'card-aside-btn', '成员 · 好感 ›');
    mBtn.addEventListener('click', function () { familyMembersModal(); });
    hd.appendChild(mBtn);
    card.appendChild(hd);
    var F = ST.svc.family;
    var f = F ? F.init(S) : null;
    if (!f) { card.appendChild(muted('家庭账目暂不可用。')); return card; }
    var kidN = Array.isArray(f.kidAt) ? f.kidAt.length : 0;
    var stage = f.married && f.spouse
      ? ('与' + f.spouse.name + '成家' + (kidN ? '，' + kidN + ' 个孩子' : '，还没有孩子'))
      : f.courting ? ('正与' + f.courting.name + '接触')
      : f.divorced ? '离异，家里就自己一个人' : '尚未成家，一个人过';
    card.appendChild(h('p', 'estate-stage', stage + '。'));
    if (f.married && f.spouse) {
      card.appendChild(famMember(f.spouse.name, '配偶', Math.round(f.love)));
      /* 2026-11-18：孩子从 f.kidAt 读（旧 f.children 字段不存在，卡片从来不显示孩子）。
       * 详细成员（姓名+年龄）点右上「成员 · 好感」按钮看 familyMembersModal。 */
      (Array.isArray(f.kidAt) ? f.kidAt : []).forEach(function (k, i) {
        card.appendChild(famMember(k.name || ('子女' + (i + 1)), '子女',
          Math.round(k.love != null ? k.love : f.love)));
      });
      card.appendChild(loveBarBtn(Math.round(f.love), function () { openFamily(); }));
      /* 密度治理：家庭助力乘数行下沉晋升弹窗，家业页不堆说明。 */
    } else if (f.courting) {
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
        go.style.cursor = 'not-allowed';
      } else {
        go.textContent = '去认识人（两年后再有新机会）';
        go.setAttribute('disabled', '');
        go.setAttribute('aria-disabled', 'true');
        go.title = '上回你说「这次都不合适」，两年后才会有人再来牵线。';
        go.style.cursor = 'not-allowed';
      }
      card.appendChild(go);
    }
    return card;
  }

  /* ---- 资产卡：现金 / 福利金 / 固定资产 / 股票 四格 ----
   * 用户 2026-11-10：公积金与年金合并称「福利金」，一格之内展示两项；
   * 点「福利金」进现金弹窗看逐项明细（点击必须有反应）。 */
  function assetBox(t, v, on, sub) {
    /* 资产格：自绘行（名称进 headline 槽，数值进 supporting-text 槽，箭头进 end 槽）。 */
    var b = h('button', 'asset-box');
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
    /* 副行（2026-12-21）：主数值之外补一句构成/去向，点开前先有数。 */
    if (sub) {
      /* 副文案不挂 supporting-text 槽：与主数值同槽会被 17px 规则盖掉
       * .ab-sub 的 11px（特异性平局后写者胜），家业页格子被撑爆。 */
      var abSub = h('span', 'ab-sub', sub);
      b.appendChild(abSub);
    }
    var abGo = h('span', 'ab-go', '›');
    abGo.setAttribute('slot', 'end');
    b.appendChild(abGo);
    b.addEventListener('click', on);
    return b;
  }
  function assetCard() {
    /* 资产裸格（全页面对稿）：不再卡套卡，标题行+五格直接铺，
     * 股票格横跨两列收尾；剩余高度由家业页 flex 分给格子。 */
    var card = h('div', 'asset-wrap');
    var A = ST.svc.asset;
    var d = A ? A.detail(S) : {};
    var a = A ? A.init(S) : {};
    var hd = h('div', 'asset-hd');
    var hdL = h('div');
    hdL.appendChild(h('div', 'estate-kicker', '这些年攒下的'));
    hdL.appendChild(h('h2', 'estate-total', fmtMoney(d.total || 0)));
    hd.appendChild(hdL);
    hd.appendChild(h('span', 'aside', '身家'));
    card.appendChild(hd);
    var grid = h('div', 'asset2 narr-list');
    var mSalary = (ST.svc.salary && ST.svc.salary.monthly) ? ST.svc.salary.monthly(S) : 0;
    grid.appendChild(assetBox(d.illegal > 0 ? '总现金（含来路不明）' : '现金',
      fmtMoney(d.totalCash || 0), function () { openCashModal(); },
      d.illegal > 0 ? '含来路不明 ' + fmtMoney(d.illegal)
        : '月薪 ' + fmtMoney(mSalary) + ' · 收支明细'));
    grid.appendChild(assetBox('福利金',
      '合计 ' + fmtMoney((a.providentFund || 0) + (a.annuity || 0)),
      function () { openWelfareModal(); },
      '公积金' + fmtMoney(a.providentFund || 0) + ' · 年金' + fmtMoney(a.annuity || 0)));
    grid.appendChild(assetBox('房产',
      d.house ? d.house.name : '无房',
      function () { openFixedAssetModal('', 'house'); },
      d.house ? '估值 ' + fmtMoney(d.houseVal || 0) : '点开置办房产'));
    grid.appendChild(assetBox('汽车',
      d.car ? d.car.name : '无车',
      function () { openFixedAssetModal('', 'car'); },
      d.car ? '估值 ' + fmtMoney(d.carVal || 0) : '点开置办汽车'));
    /* 四格一律包一层：直接传函数引用会把 PointerEvent 当第一个实参塞进回调 */
    var holdN = 0;
    try {
      holdN = (A && A.market ? A.market(S) : [])
        .filter(function (m) { return m && m.value > 0; }).length;
    } catch (e) { holdN = 0; }
    var stockBox = assetBox('股票', '市值 ' + fmtMoney(d.stockVal || 0),
      function () { openStockModal(); },
      holdN ? '持有 ' + holdN + ' 只 · 行情变动' : '暂无持仓 · 点开看行情');
    stockBox.classList.add('asset-wide');
    grid.appendChild(stockBox);
    card.appendChild(grid);
    return card;
  }

  /* 福利金弹窗（用户 2026-11-11）：标题「福利金」下两行（公积金 / 年金当前余额），
   * 其后两个框——框一「累计公积金 + 月公积金」，框二「累计年金 + 月年金」。
   * 月入账口径与 salary.js payMonth 一致：比例读 L0 welfare，不在此另写一份。 */
  function openWelfareModal() {
    var sh = sheet('福利金', { form: 'popup' });   /* 两框四行无列表，不撑半屏 */
    var A = ST.svc.asset;
    var a = A ? A.init(S) : {};
    var mIncome = (ST.svc.salary && ST.svc.salary.monthly) ? ST.svc.salary.monthly(S) : 0;
    var W = (ST.cfg.salary && ST.cfg.salary.welfare) || { providentRate: 0.12, annuityRate: 0.04 };
    var mFund = Math.round(mIncome * W.providentRate);
    var mAnnuity = Math.round(mIncome * W.annuityRate);
    /* 框一：公积金（累计 + 月入账） */
    var sec1 = h('div', 'sec-t', '公积金');

    sh.body.appendChild(sec1);
    var box1 = h('div', 'card');
    box1.classList.add('u-box');
    box1.appendChild(kv('累计公积金', fmtMoney(a.providentFund || 0)));
    box1.appendChild(kv('月公积金', fmtMoney(mFund)));
    sh.body.appendChild(box1);
    /* 框二：年金（累计 + 月入账） */
    var sec2 = h('div', 'sec-t', '年金');

    sh.body.appendChild(sec2);
    var box2 = h('div', 'card');
    box2.classList.add('u-box');
    box2.appendChild(kv('累计年金', fmtMoney(a.annuity || 0)));
    box2.appendChild(kv('月年金', fmtMoney(mAnnuity)));
    sh.body.appendChild(box2);
    var note = muted('公积金与年金随每月发薪自动入账（' + Math.round(W.providentRate * 100) + '% / ' +
      Math.round(W.annuityRate * 100) + '%），计入总资产；购房全款或首付优先使用公积金。年金保留在专项账户，退休时展示累计余额。');
    note.classList.add('u-note');
    sh.body.appendChild(note);
    return sh;
  }

  /* 处分记录弹窗（用户 2026-11-11）：晋升弹窗「处分冻结」行可点进入，
   * 列出全部处分（含已解除），每条显示档次/生效时间/解除时间/状态/备注。 */
  function openCashModal() {
    var sh = sheet('现金', { form: 'half' });
    var A = ST.svc.asset;
    var d = A ? A.detail(S) : {};
    /* 顶栏：总现金。违法所得的现金部分直接计入、能花，下面只标来源不另立账 */
    var tot = h('div', 'cash-total');
    tot.appendChild(h('span', 'ct-k', '总现金'));
    tot.appendChild(h('b', 'ct-v', fmtMoney(d.totalCash || 0)));
    sh.body.appendChild(tot);
    if (d.illegal > 0) {
      var ill = h('div', 'cash-illicit');
      ill.textContent = '其中违法所得 ' + fmtMoney(d.illegal) + '（已计入总现金，可直接支用）';
      sh.body.appendChild(ill);
    }
    /* 框一：月薪（逐项拆） */
    var sec1 = h('div', 'sec-t', '月薪');

    sh.body.appendChild(sec1);
    var box1 = h('div', 'card');
    box1.classList.add('u-box');
    var mIncome = (ST.svc.salary && ST.svc.salary.monthly) ? ST.svc.salary.monthly(S) : 0;
    box1.appendChild(kv('月薪', fmtMoney(mIncome)));
    if (ST.svc.salary && ST.svc.salary.yearEndSubsidy) {
      box1.appendChild(kv('年终补贴（每年一次）', fmtMoney(ST.svc.salary.yearEndSubsidy(S))));
    }
    /* 用户 2026-11-13：公积金/年金这里是**累计总额**，摆在「月薪」标题下会被
     * 误读成每月收入（图1 的 3.2 万 / 1.1 万其实是图2 福利金的累计值）。
     * 累计额与月入账只在「福利金」弹窗展示，这里不再重复。 */
    sh.body.appendChild(box1);
    /* 框二：支出（逐项拆） */
    var sec2 = h('div', 'sec-t', '支出');

    sh.body.appendChild(sec2);
    var box2 = h('div', 'card');
    box2.classList.add('u-box');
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
    note.classList.add('u-note');
    sh.body.appendChild(note);
    appendAssetLogs(sh);
    return sh;
  }

  /* 最近往来（原完整账目屏独有，2026-12-21 并入现金入口） */
  function appendAssetLogs(sh) {
    var logs = (S.assetLog || []).slice(-12).reverse();
    if (!logs.length) return;
    var hd = h('div', 'sec-t', '往来');

    sh.body.appendChild(hd);
    logs.forEach(function (x) {
      var l = h('div', 'muted', '· ' + (x.note || '') + '（' + fmtMoney(x.amount || 0) + '）');
      l.classList.add('u-note');
      sh.body.appendChild(l);
    });
  }

  /* ================= 固定资产：两格 + 购买弹窗（用户 2026-11-12 重设计） =================
   * 两格（房产 / 汽车）：
   *   未置办 → 格内右侧「购买 ›」；
   *   已置办 → 第一行左资产描述、右全款价格；第二行剩余月数与待还金额。
   * 点购买 → 第二层弹窗列出该类别三档，每档「全款购买」「分期购买」；
   * 全款按现金校验，不足显示「购买失败」；分期展开三个年限方案
   * （房 5/10/15、车 3/5/10），各显示首付与月供，点击即成交。
   */
  function openFixedAssetModal(initialNotice, focusKind) {
    /* 只接受字符串提示；防止被直接当 click 回调时 PointerEvent 混进来 */
    if (typeof initialNotice !== 'string') initialNotice = '';
    var A = ST.svc.asset;
    var d0 = A ? A.detail(S) : null;
    var sh = sheet(focusKind === 'house' ? '房产' : focusKind === 'car' ? '汽车' : '固定资产', {
      form: d0 && d0.illicitProps && d0.illicitProps.length ? 'half' : 'popup'
    });
    if (!A) { sh.body.appendChild(muted('资产账目暂不可用。')); return sh; }
    var notice = V.ui.feedback();
    V.ui.say(notice, initialNotice, 'success');

    function draw() {
      sh.body.textContent = '';
      sh.body.appendChild(notice);
      var d = A.detail(S);
      var grid = h('div', 'fa-grid');
      if (!focusKind || focusKind === 'house')
        grid.appendChild(faCell('house', '房产', '名下无房', d));
      if (!focusKind || focusKind === 'car')
        grid.appendChild(faCell('car', '汽车', '名下无车', d));
      sh.body.appendChild(grid);

      /* 违规资产：受贿直接送来的房/车，和正常资产记在同一本账，按行情估值计入身家。
       * 用户 2026-11-12：收的东西能用、能增值，年终财产来源说明才核得到。 */
      var isec = h('div', 'sec-t fa-illicit-title', '违规资产');
      isec.style.cssText = 'margin: var(--st-sp-12) 0 var(--st-sp-8);font-size: var(--fs-md);font-weight:600;';
      if (d.illicitProps && d.illicitProps.length) sh.body.appendChild(isec);
      var ibox = h('div', 'card');
      ibox.style.cssText = 'margin: 0;padding: var(--st-sp-4) var(--st-sp-12);';
      if (d.illicitProps && d.illicitProps.length) {
        d.illicitProps.forEach(function (p, idx) {
          if (focusKind && p.kind !== focusKind) return;
          var row = h('div', 'fa-row');
          row.style.cssText = 'padding: var(--st-sp-4) 0;';
          row.appendChild(h('span', 'fa-t', (p.kind === 'house' ? '房产 · ' : '汽车 · ') + p.name));
          var right = h('div', 'fa-right');
          right.appendChild(h('span', 'fa-price', fmtMoney(p.value)));
          /* 变现：按当前估值换成现金，进未申报池，年终审查要说明 */
          var cv = h('button', 'opt-btn ghost fa-sell', '变现');
          cv.addEventListener('click', function () {
            confirmSheet('变现违规资产', p.name + ' 变现约 ' + fmtMoney(p.value) + '，进未申报现金，年终要说明来路。确定？', function () {
              var r = A.sellIllicitProp(S, idx);
              if (!r.ok) { V.ui.say(notice, r.msg); return; }
              onBought(r.msg);
            }, { yesText: '变现' });
          });
          right.appendChild(cv);
          row.appendChild(right);
          ibox.appendChild(row);
        });
        var ifn = muted('按当前行情估值，已计入身家；可变现，变现后要说明来路。');
        ifn.classList.add('u-note');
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
        var buy = h('button', 'opt-btn fa-buy', '购买 ›');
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
          '（月供 ' + Math.round(loan.pay) + ' 元）';
      } else {
        dueTxt.textContent = '全款付清 · 无贷款';
      }
      row2.appendChild(dueTxt);
      /* 正常房/车也能变现；有未结清贷款时服务层会拒绝并给提示 */
      var sell = h('button', 'opt-btn ghost fa-sell', loan ? '贷款未清，不能出售' : '出售');
      if (loan) { sell.disabled = true; sell.setAttribute('aria-disabled', 'true'); }
      sell.addEventListener('click', function () {
        if (loan) return;
        confirmSheet('出售' + label, '出售 ' + def.name + '？成交后不可撤销。', function () {
          var r = A.sellProp(S, kind);
          if (!r.ok) { V.ui.say(notice, r.msg); return; }
          onBought(r.msg);
        }, { yesText: '出售' });
      });
      row2.appendChild(sell);
      cell.appendChild(row2);
      return cell;
    }

    function onBought(msg) {
      scheduleSave();
      render();
      /* 浮层最多 2 层：若底下还压着别的弹窗，打开购买页时会把本弹窗挤掉。
       * 此时重开一个固定资产弹窗，保证成交结果一定看得见（2026-11-12 实测补）。 */
      if (sh.closed || !sh.mask || !sh.mask.parentNode) {
        openFixedAssetModal(msg, focusKind);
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
    var sh = sheet(kind === 'house' ? '购房' : '购车', { form: 'popup' });
    var notice = V.ui.feedback();
    function say(t) {
      V.ui.say(notice, t);
    }
    var tip = h('div', 'sd-tip');
    tip.textContent = (kind === 'house' ? '购房全款和首付优先使用公积金，其余从现金支付；' :
      '购车按现金余额校验（余额含违法所得）；') +
      '分期首付三成，选定年限后成交，每月发薪自动扣月供。';
    sh.body.appendChild(tip);
    var afford = h('div', 'card u-box');
    var det0 = A.detail(S);
    var xs0 = ST.svc.expense && ST.svc.expense.summary ? ST.svc.expense.summary(S) : null;
    afford.appendChild(kv('可动用现金', fmtMoney(det0.totalCash || 0)));
    if (kind === 'house') afford.appendChild(kv('公积金余额', fmtMoney((A.init(S).providentFund) || 0)));
    afford.appendChild(kv('当前月结余', xs0 ? ((xs0.net >= 0 ? '+' : '−') + fmtMoney(Math.abs(xs0.net))) : '—'));
    afford.appendChild(kv('现有月供', xs0 && xs0.due ? fmtMoney(xs0.due) : '无'));
    afford.appendChild(muted('逾期未还将扣现金并留下风险记录；有贷款未清时不能出售。'));
    sh.body.appendChild(afford);
    sh.body.appendChild(notice);

    (ST.cfg.asset[kind] || []).forEach(function (def) {
      var priceWan = A.priceWanOf(S, kind, def);
      var card = h('div', 'card');
      card.style.cssText = 'margin: 0 0 var(--st-sp-8);padding: var(--st-sp-8) var(--st-sp-12);';
      var head = h('div', 'fa-row');
      var main = h('div', 'fa-main');
      main.appendChild(h('b', null, def.name));
      head.appendChild(main);
      head.appendChild(h('span', 'fa-price', Math.round(priceWan) + ' 万'));
      card.appendChild(head);
      var dd = h('div', 'muted');
      dd.classList.add('u-note');
      dd.textContent = (def.desc || '') +
        (def.love ? '｜家里感情' + def.love : '') +
        (def.rep ? '｜口碑' + def.rep : '') +
        (def.risk ? '｜审查风险' + def.risk : '');
      card.appendChild(dd);

      var plans = h('div', 'fa-plans');
      plans.id = 'purchase-plans-' + kind + '-' + def.key;
      plans.style.display = 'none';
      A.loanYears(kind).forEach(function (y) {
        var q = A.quote(S, kind, def.key, y);
        if (!q) return;
        var b = h('button', 'opt-btn ghost fa-plan',
          y + ' 年 · 首付 ' + fmtMoney(q.down) + ' · 月供 ' + Math.round(q.monthly) + ' 元');
        b.addEventListener('click', function () {
          var chk = A.canBuy(S, kind, def.key, y);
          if (!chk.ok) { say('购买失败：' + chk.msg); return; }
          confirmSheet('确认分期购买', def.name + '：首付 ' + fmtMoney(q.down) + '，之后每月月供 ' + Math.round(q.monthly) + ' 元，共 ' + y + ' 年。确定成交？', function () {
            finish(A.buy(S, kind, def.key, y));
          }, { yesText: '成交' });
        });
        plans.appendChild(b);
      });

      var btns = h('div', 'sd-btns');
      btns.style.marginTop = 'var(--st-sp-8)';
      var full = h('button', 'opt-btn', '全款购买');
      full.addEventListener('click', function () {
        var chk = A.canBuy(S, kind, def.key, 0);
        if (!chk.ok) { say('购买失败：' + chk.msg); return; }
        confirmSheet('确认全款购买', def.name + ' 全款 ' + Math.round(priceWan) + ' 万，成交后不可撤销。确定？', function () {
          finish(A.buy(S, kind, def.key, 0));
        }, { yesText: '成交' });
      });
      btns.appendChild(full);
      var inst = h('button', 'opt-btn ghost', '分期购买');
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
        scheduleSave();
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
    var sh = sheet('股票', { form: 'half' });
    var A = ST.svc.asset;
    if (!A) { sh.body.appendChild(muted('资产账目暂不可用。')); return sh; }
    var notice = V.ui.feedback();

    function done(msg) {
      scheduleSave();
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
      var help = h('div', 'sd-help-pop', '买入固定 5 手（5000 股），按钮上是实时总价；卖出为全部持仓。');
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
      var marketRows = A.market(S);
      var totalVal = marketRows.reduce(function (a, m) { return a + (m.value || 0); }, 0);
      var totalCost = marketRows.reduce(function (a, m) { return a + (m.cost || 0); }, 0);
      var summary = h('div', 'card u-box');
      summary.appendChild(kv('股票总市值', fmtMoney(totalVal)));
      summary.appendChild(kv('累计投入（持仓成本）', fmtMoney(totalCost)));
      summary.appendChild(kv('浮盈亏', (totalVal - totalCost >= 0 ? '+' : '−') + fmtMoney(Math.abs(totalVal - totalCost))));
      summary.appendChild(kv('现金余额', fmtMoney(A.totalCash ? A.totalCash(S) : 0)));
      summary.appendChild(muted('买入固定 5 手（5000 股），卖出为全部持仓；成交写入现金往来。'));
      sh.body.appendChild(summary);
      /* 违法股票：受贿送来的代持股票，真资产、随行情增值、计入身家（只报总额） */
      var iv = A.detail(S);
      var illSt = h('div', 'sd-illicit');
      illSt.appendChild(h('span', null, '违法股票：总额 ' + fmtMoney(iv.illicitStock || 0) + '（随行情估值，已计入身家）'));
      if (iv.illicitStock > 0) {
        var cvs = h('button', 'opt-btn ghost sd-sell', '变现');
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
        chg.style.color = m.chg > 0 ? 'var(--red)' : (m.chg < 0 ? 'var(--green)' : 'var(--ink-3)');
        chg.textContent = (m.chg > 0 ? '▲ ' : (m.chg < 0 ? '▼ ' : '· ')) + Math.round(m.price) + ' 元';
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
            '成本 ' + fmtMoney(m.cost) + ' · 持有 ' + Math.round(m.qty) + ' 股（' + Math.round(m.qty / 1000) + ' 手）· 成本均价 ' + (m.qty ? Math.round(m.cost / m.qty) : '—') + ' 元'));
        } else {
          c.appendChild(h('span', 'sd-cost', '尚未买入'));
        }

        var btns = h('div', 'sd-btns');
        /* 买入 5 手，按钮直接标出按当前价算的实时总价；点击时再核一次余额 */
        var lot = (ST.cfg.asset && ST.cfg.asset.stock && ST.cfg.asset.stock.lot) || 1000;
        var need = Math.round(m.price * lot * 5);
        var bb = h('button', 'opt-btn sd-buy', '买入 5 手（' + fmtMoney(need) + '）');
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
        var sb = h('button', 'opt-btn ghost' + (m.qty ? '' : ' off'),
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

      /* 递话的票（原完整账目屏独有功能，2026-12-21 并入股票入口） */
      var off = A.offer(S);
      if (off) {
        var oc = h('div', 'card');
        oc.style.cssText = 'margin: var(--st-sp-12) 0 0;padding: var(--st-sp-12);border-left:3px solid var(--red);';
        oc.appendChild(h('h2', null, '递过来的一句话'));
        var ot = h('div', 'muted');
        ot.classList.add('u-note');
        ot.textContent = '有人递话：「' + off.name + '这几手，市价八折给你留了五手，走你的户头。」' +
          '——要动用 ' + fmtMoney(off.cost) + '，得从来路不明那笔里出。价格是 ' + Math.round(off.price) + ' 元／股。';
        oc.appendChild(ot);
        var ob = mkBtn('primary', '收下（风险上升，留下利益往来记录）');
        ob.style.marginTop = 'var(--st-sp-8)';
        ob.addEventListener('click', function () {
          confirmSheet('收下这批票', '动用 ' + fmtMoney(off.cost) + ' 来路不明资金，风险明显上升，留下利益往来记录。确定收下？', function () {
            var r = A.takeOffer(S);
            if (!r.ok) { V.ui.say(notice, r.msg || '没成。'); return; }
            done('收下了。票在账户里，这笔人情迟早要还。');
          }, { yesText: '收下' });
        });
        oc.appendChild(ob);
        sh.body.appendChild(oc);
      }
    }
    draw();
    return sh;
  }

  /* ---- 地方 & 部门 & 项目卡：三条横条，点击展开（副科级解锁） ----
   * 用户 2026-11-09：没到条件各留一条横条；到条件后地方展开 GDP/财政收入/人口/宜居
   * 四格（同资产卡 2×2 口径），部门展开 预算/编制/项目数/年终补贴，项目展开列表、
   * 点具体一条再看时间线。 */
  var localSubTab = 'place';   /* 一方：place 地区 / people 人物 / dept 部门 */
  function localRegionCard() {
    var card = h('div', 'local-inner-plain');
    var PN0 = ST.svc.panel;
    var region = PN0 && PN0.regionInfo ? PN0.regionInfo(S)
      : { band: (S.post && S.post.band) || 'county', place: '' };
    var place = region.place;
    var MC = ST.svc.matterCore;
    var pp = MC && MC.placeProfileFor ? MC.placeProfileFor(
      { place: place, band: region.band }, null, S.seed) : null;
    if (place) {
      card.appendChild(h('div', 'estate-kicker', '你主政/任职的这一方'));
      card.appendChild(h('div', 'local-place-big', cleanVisible(place)));
    }
    var PN = ST.svc.panel;
    if (PN && PN.statBand && S.panels) {
      var band = h('div', 'stat-band');
      PN.statBand(S).forEach(function (c) {
        var cell = h('div', 'stat-cell');
        cell.appendChild(h('div', 'n', c.name));
        cell.appendChild(h('div', 'v',
          Math.round(c.value).toLocaleString('zh-CN') + c.unit));
        if (c.delta != null) {
          var up = c.delta >= 0;
          var good = up === c.goodWhenUp;
          cell.appendChild(h('div', 'd ' + (c.key === 'debtRatio' && up && c.value > 100
            ? 'warn' : good ? 'good' : 'bad'),
            (up ? '▲' : '▼') + (c.deltaLabel || '同比') + ' ' + (up ? '+' : '') + Math.round(c.delta) +
            (c.deltaUnit || '%')));
        }
        band.appendChild(cell);
      });
      card.appendChild(band);
    }
    if (pp) {
      card.appendChild(h('p', 'ld-flavor',
        cleanVisible(pp.place + '以' + pp.industry + '立身，' + pp.fiscal + '；' +
        pp.weakness + '是短板，' + pp.baggage + '压着账。班子' +
        (pp.cohesion >= 60 ? '磨合较顺' : pp.cohesion >= 50 ? '各有主张' : '磨合吃紧') +
        '，' + pp.strength + '是拿得出手的底子。')));
    }
    if (PN && PN.systemRoster) {
      PN.systemRoster(S).systems.forEach(function (sys) {
        var det = h('details', 'sys-row');
        var sum = h('summary');
        sum.appendChild(h('span', 'sys-name', cleanVisible(sys.name)));
        var head = h('span', 'sys-head' + (sys.head.isPlayer ? ' me-red' : ''),
          cleanVisible(sys.head.name + ' · ' + sys.head.title +
            (sys.head.isPlayer ? '（你）' : '')));
        sum.appendChild(head);
        det.appendChild(sum);
        var box = h('div', 'sys-depts');
        function deptRow(d) {
          var row = h('div', 'sys-dept');
          row.appendChild(h('span', null, cleanVisible(d.dept)));
          row.appendChild(h('span', 'who' + (d.chief.isPlayer ? ' me-red' : ''),
            cleanVisible(d.chief.name + ' · ' + d.chief.title +
              (d.chief.isPlayer ? '（你）' : ''))));
          if (d.chief.note)
            row.appendChild(h('span', 'sys-note', cleanVisible(d.chief.note)));
          return row;
        }
        var first = sys.key === 'gov' ? sys.depts.slice(0, 8) : sys.depts;
        first.forEach(function (d) { box.appendChild(deptRow(d)); });
        if (sys.depts.length > first.length) {
          var more = h('details', 'sys-more');
          more.appendChild(h('summary', null,
            '其余部门 ' + (sys.depts.length - first.length) + ' 个 ›'));
          sys.depts.slice(first.length).forEach(function (d) {
            more.appendChild(deptRow(d));
          });
          box.appendChild(more);
        }
        det.appendChild(box);
        card.appendChild(det);
      });
    }
    if (!place && !pp)
      card.appendChild(h('p', 'ui-empty', '当前岗位暂无地区数据。'));
    return card;
  }
  /* 一方·部门（wang 2026-12-21 22:54 定规则）：
   * 部门内=部门最高领导+直系领导；部门副手=系统领导+部门正职；
   * 部门正职=系统领导+自己；入常=所在系统领导全员；
   * 法/检正副职=政法委书记+系统正职。未入常系统副手只显系统正职
   * （副市长只显市人民政府+市长）。高配常委兼下级书记属入常：
   * 显上级常委会领导全员，本人卡落在下级委员会。 */
  function localDeptLeadersCard() {
    var card = h('div', 'local-inner-plain dept-list');
    var post = S.post || {};
    var profile = (core2() && core2().seatProfile) || {};
    var PN = ST.svc.panel;
    var teamAll = PN && PN.validTeam ? PN.validTeam(S)
      : ((core2() && core2().team && core2().team.members) || []);
    var playerMember = teamAll.filter(function (m) { return m.isPlayer; })[0] || null;
    var region = PN && PN.regionInfo ? PN.regionInfo(S)
      : { band: post.band || 'county', prefix: '', place: '' };
    var roster = PN && PN.deptRoster && post.deptName ? PN.deptRoster(S) : null;
    var systems = PN && PN.systemRoster ? PN.systemRoster(S).systems : [];
    var title = String(post.title || '');
    var dept = String(post.deptName || '本部门');
    var band = region.band;
    var highConfig = post.highConfig || profile.highConfig || null;
    var isStanding = !!(post.standing || profile.standing ||
      (highConfig && highConfig.seat === 'standing') ||
      (playerMember && (playerMember.standing || playerMember.bureau)));
    /* 兼任正职后缀：常务副市长这类兼任副职不在此列，不能误判主官。 */
    var concurrent = title.match(/兼(.*?)(县委书记|市委书记|省委书记|政法委书记|纪委书记|局长|部长|厅长|主任|院长|检察长|审计长|总经理|负责人)$/);
    if (concurrent && /副$/.test(concurrent[1])) concurrent = null;
    var isChief = post.kind === 'chief' || post.kind === 'chair' || !!concurrent;
    var isInner = profile.seat === 'inner-chief' ||
      profile.seat === 'inner-deputy' || post.kind === 'inner' ||
      /^(副)?(科长|处长|股长|司长|庭长)$/.test(title);
    var isStaff = profile.seat === 'staff' || post.kind === 'staff' ||
      post.kind === 'clerk' || /科员$/.test(title);
    var unit = dept;
    if (concurrent) {
      var alias = concurrent[1], suffix = concurrent[2];
      if (/(县|市|省)委书记$/.test(suffix)) {
        var lvl = suffix.charAt(0);
        unit = alias ? alias + lvl + '委员会'
          : dept.replace(/(县委|市委|省委)$/, '$1员会');
      } else if (suffix === '政法委书记') {
        unit = /政法委员会$/.test(dept) ? dept
          : dept === '中央委员会' ? '中央政法委员会'
          : dept.replace(/委员会$/, '委政法委员会');
      } else if (suffix === '纪委书记') {
        unit = /纪律检查委员会$/.test(dept) ? dept
          : dept === '中央委员会' ? '中央纪律检查委员会'
          : dept.replace(/委员会$/, '委纪律检查委员会');
      } else if (/公安(局|厅)$/.test(alias) || alias === '公安') {
        unit = /公安(局|厅|部)$/.test(dept) ? dept
          : region.prefix + (band === 'province' ? '公安厅' : '公安局');
      } else if (/^(组织部|宣传部|统战部)$/.test(alias)) {
        unit = dept.slice(-alias.length) === alias ? dept
          : dept === '中央委员会' ? '中央' + alias
          : dept.replace(/委员会$/, '委' + alias);
      } else if (alias === '办公室' || alias === '办公厅') {
        unit = /(办公室|办公厅)$/.test(dept) ? dept
          : /委员会$/.test(dept)
            ? dept.replace(/委员会$/, '委' +
              (band === 'province' || band === 'central' ? '办公厅' : '办公室'))
            : dept + (band === 'province' || band === 'central'
              ? '办公厅' : '办公室');
      } else if (dept.slice(-alias.length) !== alias &&
          /(人民政府|政务院|委员会|县委|市委|省委|街道办事处|街道工委会|街道工委)$/.test(dept)) {
        unit = alias;
      }
    }
    if (!concurrent && roster && roster.dept && roster.dept !== dept &&
        (profile.line === 'pub' || post.line === 'pub'))
      unit = roster.dept;
    function sysOf(key) {
      return systems.filter(function (x) { return x.key === key; })[0] || null;
    }
    function sysHead(key) { var sys = sysOf(key); return sys ? sys.head : null; }
    var line = profile.line || post.line || '';
    var systemKey = line === 'party-lead' ? 'committee'
      : line === 'court' || /人民法院$/.test(dept) ? 'court'
      : line === 'proc' || /人民检察院$/.test(dept) ? 'proc'
      : line === 'superv' || line === 'disc' ||
        /监察委员会$|纪律检查委员会$|纪委$|纪工委$/.test(dept) ? 'superv'
      : line === 'npc' || /民大常委会$|民众代表大会常务委员会$|民大工委$/.test(dept) ? 'npc'
      : /(中央委员会|(省|市|县|镇)(委员会|委)|街道工委会|街道工委)$/.test(dept) ||
        /委(组织部|宣传部|统战部|政法委员会|纪律检查委员会)$/.test(dept) ||
        /^(org|prop|united|polaff|office)$/.test(line) ? 'committee'
      : 'gov';
    var isSystemOrgan = /(人民政府|政务院|街道办事处|中央委员会|(省|市|县|镇)(委员会|委)|街道工委会|街道工委|民大常委会|民众代表大会常务委员会|民大工委|人民法院|人民检察院|监察委员会|纪律检查委员会|纪委|纪工委)$/.test(dept);
    var playerRole = (playerMember && playerMember.role) || profile.teamRole || '';
    var isSecGen = /秘书长/.test(title) && !/副秘书长兼/.test(title);
    if (highConfig && highConfig.seat === 'deputy') systemKey = 'gov';
    var isSystemChief = isSystemOrgan && isChief && !concurrent && !isSecGen &&
      !/^(副县长|副市长|副省长|副镇长|副主任|副书记)/.test(title);
    var isSystemDeputy = isSystemOrgan && !isChief && !isInner && !isStaff;
    var isDeptChief = (isChief && !isSystemChief) || !!highConfig;
    var isDeptDeputy = !isChief && !isSystemDeputy && !isInner && !isStaff &&
      (post.kind === 'deputy' || post.kind === 'exec' || /副/.test(title));
    var entries = [];
    function add(unitName, m, label) {
      if (!m || !m.name) return;
      var e = { unit: unitName,
        name: m.isPlayer ? (S.name || m.name) : m.name,
        title: m.title || '', label: label || '',
        isPlayer: !!m.isPlayer };
      var dup = entries.some(function (x) {
        return x.unit === e.unit && x.name === e.name;
      });
      if (!dup) entries.push(e);
    }
    function systemLeaderEntry() {
      if (band === 'central' && systemKey === 'gov' && PN &&
          PN.centralViceFor && line && line !== 'gov' &&
          !(playerMember && playerMember.govMember)) {
        var govSys = sysOf('gov');
        var leader = PN.centralViceFor(S, line);
        /* 公安直系总理、办公厅直系秘书长，不是副总理分管。 */
        add(govSys ? govSys.name : '政务院', leader,
          leader.title === '副总理' ? '分管领导' : '系统领导');
        return;
      }
      if (systemKey === 'superv' && isChief) {
        var disc = teamAll.filter(function (m) {
          return m.role === 'superv' && !m.isPlayer;
        })[0];
        var comSys = sysOf('committee');
        if (disc) {
          add(comSys ? comSys.name : dept, disc, '系统领导');
          return;
        }
      }
      var sys = sysOf(systemKey), head = sysHead(systemKey);
      if (sys && head && !head.isPlayer) add(sys.name, head, '系统领导');
    }
    function selfEntry(unitName, titleOverride) {
      add(unitName || unit, { name: S.name || '你',
        title: titleOverride || title, isPlayer: true }, '');
    }
    /* 高配真实落岗标题可能只是「书记」，席位真源在 highConfig：
     * 本人卡单位取下级委员会（deptName），称谓补全常委兼任。 */
    var hcUnit = highConfig
      ? (concurrent && /(县|市)委员会$/.test(unit) ? unit
        : dept.replace(/(县委|市委)$/, '$1员会')) : null;
    var hcTitle = highConfig && !/兼/.test(title)
      ? (highConfig.seat === 'standing'
          ? (post.band === 'province' ? '省委常委兼' : '市委常委兼')
          : (post.band === 'province' ? '副省长兼' : '副市长兼')) +
        dept.replace(/委员会$/, '委') + '书记'
      : title;
    if (systemKey === 'court' || systemKey === 'proc') {
      /* 法/检正副职：政法委书记 + 系统正职（正职本人即系统正职）。 */
      var polaff = teamAll.filter(function (m) {
          return m.role === 'polaff' || /政法委书记/.test(String(m.title || ''));
        })[0] ||
        (sysOf('committee') && sysOf('committee').depts.filter(function (d) {
          return d.lineId === 'polaff';
        }).map(function (d) {
          return { name: d.chief.name, title: d.dept + d.chief.title };
        })[0]);
      var polUnit = sysOf('committee') ? sysOf('committee').name : dept;
      if (polaff) add(polUnit, polaff, '政法委书记');
      if (isChief) selfEntry(dept);
      else {
        var lawSys = sysOf(systemKey);
        if (lawSys) add(lawSys.name, lawSys.head, '系统正职');
      }
    } else if (isStanding) {
      /* 入常：所在系统领导全员。政府系统显政府班子，委员会系统显
       * 常委会；高配兼下级书记本人卡落在下级委员会。 */
      var govStanding = systemKey === 'gov' && !concurrent;
      var members = teamAll.filter(function (m) {
        if (band === 'town' || band === 'street')
          return govStanding ? m.govMember : m.party;
        return govStanding
          ? (m.govMember || m.role === 'govOffice' || m.role === 'govSecGen')
          : (m.standing || m.bureau);
      });
      var sysName = sysOf(govStanding ? 'gov' : 'committee') &&
        sysOf(govStanding ? 'gov' : 'committee').name;
      members.forEach(function (m) {
        var mm = m.isPlayer && highConfig
          ? { name: m.name, title: hcTitle, isPlayer: true } : m;
        add(m.isPlayer && (concurrent || highConfig)
          ? (highConfig ? hcUnit : unit)
          : (sysName || dept), mm, m.isPlayer ? '' : '系统领导');
      });
      if (!entries.some(function (e) { return e.isPlayer; })) {
        if (!entries.length) systemLeaderEntry();
        selfEntry(highConfig ? hcUnit
          : (concurrent ? unit : (sysName || dept)), hcTitle);
      }
    } else if (isStaff || isInner) {
      /* 部门内：部门最高领导 + 自己直系领导，同一人只显一卡。 */
      var chief = isSystemOrgan ? sysHead(systemKey) : roster && roster.chief;
      add(dept, chief && { name: chief.name, title: chief.title,
        isPlayer: chief.isPlayer }, '部门最高领导');
      var direct = null;
      if (isInner && !/^副/.test(title))
        direct = roster && roster.deputies && roster.deputies[0];
      else if (isInner)
        direct = roster && roster.sections && roster.sections[0];
      else
        direct = /(中心|大队|站|所)$/.test(dept)
          ? chief : roster && roster.sections && roster.sections[0];
      if (direct) add(dept, { name: direct.name,
        title: direct.title && direct.title.indexOf(dept) === 0
          ? direct.title : dept + (direct.title || '') }, '直系领导');
    } else if (isDeptDeputy) {
      systemLeaderEntry();
      if (roster && roster.chief) add(dept, roster.chief, '部门正职');
    } else if (isDeptChief) {
      systemLeaderEntry();
      selfEntry(highConfig ? hcUnit : unit, highConfig ? hcTitle : title);
    } else if (isSystemDeputy) {
      var sSys = sysOf(systemKey);
      if (sSys) add(sSys.name, sSys.head, '你的直系上级');
    } else if (isSystemChief) {
      /* 街道民大工委主任等属地系统正职：工委书记 + 自己。 */
      if ((band === 'street' || band === 'town') && systemKey === 'npc') {
        var comSys2 = sysOf('committee');
        if (comSys2) add(comSys2.name, comSys2.head, '系统领导');
      }
      /* 监察委员会主任：纪委书记是系统领导。 */
      if (systemKey === 'superv') systemLeaderEntry();
      selfEntry(dept);
    }
    if (!entries.length) {
      card.appendChild(h('p', 'ui-empty', '部门领导名册暂不可用。'));
      return card;
    }
    entries.forEach(function (e) {
      var box = h('div', 'dept-card');
      box.appendChild(h('div', 'unit', cleanVisible(e.unit)));
      box.appendChild(h('div', 'chief' + (e.isPlayer ? ' me-red' : ''),
        cleanVisible(e.name + (e.isPlayer ? '（你）' : ''))));
      box.appendChild(h('div', 'dept-chief-title',
        cleanVisible(e.title + (e.label ? ' · ' + e.label : ''))));
      card.appendChild(box);
    });
    return card;
  }
  function localDeptCard(part) {
    return part === 'dept' ? localDeptLeadersCard() : localRegionCard();
  }

  /* ==== 一方重设计（2026-12-25 wang 定稿）：按座位分段 tab、部门人物合一。
   * 地方盘子只常委/政府正副职；全地区名册+候选人池只五人小组；
   * 其余只所在班子+管理范围。人物三指标，点开半屏三按钮主动人事。 ==== */
  var localSysTab = 'gov';
  function orgView() {
    return ST.svc.orgRoster ? ST.svc.orgRoster.build(S) : null;
  }
  function orgMeter(label, v) {
    var wrap = h('span', 'org-meter');
    wrap.appendChild(h('span', 'org-meter-k', label));
    var track = h('span', 'org-meter-track');
    var fill = h('i');
    fill.style.width = Math.max(0, Math.min(100, v || 0)) + '%';
    fill.className = v >= 70 ? 'hi' : v >= 45 ? 'mid' : 'lo';
    track.appendChild(fill);
    wrap.appendChild(track);
    wrap.appendChild(h('b', 'org-meter-v', String(v == null ? '—' : v)));
    return wrap;
  }
  function orgPersonRow(view, p) {
    var row = h('button', 'org-person' + (p.isPlayer ? ' is-player' : ''));
    row.type = 'button';
    row.appendChild(h('span', 'org-avatar',
      cleanVisible((p.name || '？').slice(0, 1))));
    var main = h('span', 'org-person-main');
    var hd = h('span', 'org-person-hd');
    hd.appendChild(h('b', null, cleanVisible(p.name + (p.isPlayer ? '（你）' : ''))));
    hd.appendChild(h('span', 'org-person-title', cleanVisible(p.title)));
    if (p.termFull) hd.appendChild(h('span', 'ui-chip jur-term-chip', '任满'));
    if (p.relLabel) hd.appendChild(h('span', 'ui-chip', cleanVisible(p.relLabel)));
    main.appendChild(hd);
    main.appendChild(h('span', 'org-person-unit',
      cleanVisible(p.unit + (p.current ? ' · 现任' + p.current : '') +
        (p.portfolio ? ' · ' + p.portfolio : ''))));
    if (!p.isPlayer) {
      var ind = h('span', 'org-indicators');
      ind.appendChild(orgMeter('能力', p.ability));
      ind.appendChild(orgMeter('好感', p.favor));
      ind.appendChild(h('span', 'org-faction ' +
        (p.faction === '本土派' ? 'local' : 'reform'),
        cleanVisible(p.faction)));
      main.appendChild(ind);
    } else {
      main.appendChild(h('span', 'org-faction ' +
        (p.faction === '本土派' ? 'local' : 'reform'),
        cleanVisible(p.faction)));
    }
    row.appendChild(main);
    row.appendChild(h('span', 'org-chev', '›'));
    row.addEventListener('click', function () { openOrgPerson(view, p); });
    return row;
  }
  function orgPersonList(view, people) {
    var wrap = h('div', 'org-people');
    var seen = {};
    (people || []).filter(function (p) {
      if (!p || p.vacant) return false;
      var k = p.id;
      if (seen[k]) return false;
      seen[k] = 1; return true;
    }).forEach(function (p) { wrap.appendChild(orgPersonRow(view, p)); });
    if (!wrap.children.length)
      wrap.appendChild(h('p', 'ui-empty', '暂无名册。'));
    return wrap;
  }
  function orgUnitCard(view, u) {
    var det = h('details', 'org-unit');
    var sum = h('summary');
    var left = h('span', 'org-unit-main');
    left.appendChild(h('b', 'org-unit-name', cleanVisible(u.name)));
    var chiefText = u.chiefVacant ? '正职空缺'
      : u.chief.title + ' ' + u.chief.name;
    var vac = [];
    if (u.chiefVacant) vac.push('正职空缺 1');
    if (u.deputyVacant) vac.push('副职空缺 ' + u.deputyVacant);
    var sub = h('span', 'org-unit-sub');
    sub.appendChild(document.createTextNode(cleanVisible(
      chiefText + ' · 副职 ' + u.deputyCount + ' 人')));
    if (vac.length) {
      sub.appendChild(document.createTextNode(' · '));
      sub.appendChild(h('span', 'org-vacant', vac.join(' · ')));
    }
    left.appendChild(sub);
    sum.appendChild(left);
    sum.appendChild(h('span', 'org-chev', '›'));
    det.appendChild(sum);
    var body = h('div', 'org-unit-body');
    body.appendChild(orgPersonList(view,
      [u.chief].concat(u.deputies)));
    det.appendChild(body);
    return det;
  }
  function orgUnitList(view, units) {
    var wrap = h('div', 'org-units');
    (units || []).forEach(function (u) {
      wrap.appendChild(orgUnitCard(view, u));
    });
    if (!wrap.children.length)
      wrap.appendChild(h('p', 'ui-empty', '暂无单位名册。'));
    return wrap;
  }
  function openOrgPerson(view, p) {
    var OR = ST.svc.orgRoster;
    var sh = sheet(cleanVisible(p.name + ' · ' + p.title), { form: 'half' });
    function draw() {
      sh.body.innerHTML = '';
      sh.body.appendChild(h('p', 'org-sheet-unit',
        cleanVisible(p.unit + (p.current ? ' · 现任' + p.current : '') +
          (p.portfolio ? ' · ' + p.portfolio : '') +
          (p.origin ? ' · ' + p.origin : '') +
          (p.termFull ? ' · 任满' : ''))));
      if (!p.isPlayer) {
        var ind = h('div', 'org-sheet-indicators');
        ind.appendChild(orgMeter('能力', p.ability));
        ind.appendChild(orgMeter('好感度', p.favor));
        ind.appendChild(h('span', 'org-faction ' +
          (p.faction === '本土派' ? 'local' : 'reform'),
          cleanVisible(p.faction)));
        sh.body.appendChild(ind);
      }
      var actions = OR ? OR.actionsFor(view, p) : [];
      if (!actions.length) return;
      var row = h('div', 'org-action-row');
      var names = { transfer: '调换', dismiss: '免职', promote: '提拔' };
      actions.forEach(function (act) {
        var b = mkBtn(act === 'dismiss' ? 'warn' : 'primary', names[act]);
        b.disabled = !!view.initiatedThisMonth;
        b.addEventListener('click', function () {
          if (act === 'dismiss') {
            confirmSheet('免职' + p.name,
              '免去' + p.name + '的' + p.unit + p.title +
              '职务，会议多一个事项表决，通过才生效。确定发起？',
              function () { doInitiate(p, act, null, sh); },
              { yesText: '会议加一个事项' });
          } else {
            drawTargets(act);
          }
        });
        row.appendChild(b);
      });
      sh.body.appendChild(row);
      sh.body.appendChild(h('p', 'org-action-note',
        view.initiatedRemaining > 0
          ? '本月还可主动发起人事 ' + view.initiatedRemaining + ' 次'
          : '本月主动发起人事已达上限（每月 ' + view.initiateLimit +
            ' 次），下月可再发起'));
    }
    function drawTargets(act) {
      var OR2 = ST.svc.orgRoster;
      var targets = OR2.targetsFor(view, p, act);
      sh.body.innerHTML = '';
      sh.body.appendChild(h('p', 'org-sheet-unit',
        cleanVisible((act === 'transfer' ? '调换到同级空缺岗位'
          : '提拔到高一级空缺岗位') + '，选岗位后会议多一个事项表决')));
      if (!targets.length) {
        sh.body.appendChild(h('p', 'ui-empty',
          act === 'transfer' ? '当前没有同级空缺岗位。'
            : '当前没有高一级空缺岗位。'));
      }
      targets.forEach(function (t) {
        var b = mkBtn('ghost', cleanVisible(t.label), 'wide org-target');
        b.addEventListener('click', function () {
          confirmSheet((act === 'transfer' ? '调换' : '提拔') + p.name,
            '拟' + (act === 'transfer' ? '调换' : '提拔') + p.name +
            '任' + t.unit + t.title + '，会议多一个事项表决，通过才生效。确定发起？',
            function () { doInitiate(p, act, t.id, sh); },
            { yesText: '会议加一个事项' });
        });
        sh.body.appendChild(b);
      });
      var back = mkBtn('ghost', '返回', 'wide');
      back.addEventListener('click', draw);
      sh.body.appendChild(back);
    }
    function doInitiate(person, act, targetId, sheetInst) {
      var r = ST.svc.orgRoster.initiate(S, person.id, act, targetId);
      if (ST.view.toast) ST.view.toast(r.msg);
      if (r.ok) {
        sheetInst.close();
        scheduleSave();
        render({ animate: false });
      }
    }
    draw();
    return sh;
  }
  /* ==== 地方页（2026-12-25 设计稿第八节）：财政盘子/9格/项目投入账/
   * 条线切片。fiscalView 由 panel.js 提供，可能缺席——缺席显空态，
   * 不造数；9格读 S.panels 真值，副显只给有真源的变化。 ==== */
  function fiscalData() {
    var PN = ST.svc.panel;
    if (!PN || !PN.fiscalView) return null;
    try {
      var f = PN.fiscalView(S);
      return f && typeof f === 'object' ? f : null;
    } catch (e) { return null; }
  }
  function isNum(v) { return typeof v === 'number' && isFinite(v); }
  function fmtYi(v) {
    if (!isNum(v)) return '—';
    if (Math.abs(v) >= 100) return Math.round(v).toLocaleString('zh-CN');
    return v.toFixed(1).replace(/\.0$/, '');
  }
  function fmtPct(v) {
    if (!isNum(v)) return '—';
    return (Math.abs(v) >= 100 ? String(Math.round(v))
      : v.toFixed(1).replace(/\.0$/, '')) + '%';
  }
  function fiscalCard(f, showEmpty) {
    var card = h('div', 'local-fiscal');
    var has = f && ['balance', 'monthIncome', 'monthExpense',
      'monthSurplus', 'debt', 'debtRatio', 'budgetDonePct']
      .some(function (k) { return isNum(f[k]); });
    if (!has) {
      if (!showEmpty) return null;
      card.appendChild(h('div', 'fiscal-hd', '财政盘子'));
      card.appendChild(h('p', 'ui-empty', '财政盘子数据暂未接入。'));
      return card;
    }
    var hd = h('div', 'fiscal-hd');
    hd.appendChild(h('span', null, '财政盘子'));
    if (f.deficit || (isNum(f.monthSurplus) && f.monthSurplus < 0))
      hd.appendChild(h('span', 'fiscal-deficit', '本月赤字'));
    card.appendChild(hd);
    if (isNum(f.balance)) {
      var bal = h('div', 'fiscal-balance');
      bal.appendChild(h('span', 'fiscal-balance-k', '财政余额'));
      var bv = h('span', 'fiscal-balance-v');
      bv.appendChild(document.createTextNode(fmtYi(f.balance)));
      bv.appendChild(h('small', null, ' 亿元'));
      bal.appendChild(bv);
      card.appendChild(bal);
    }
    var cells = [
      ['月收入', f.monthIncome, '亿元'],
      ['月支出', f.monthExpense, '亿元'],
      ['月结余', f.monthSurplus, '亿元'],
      ['收入完成预算', f.budgetDonePct, '%']
    ].filter(function (c) { return isNum(c[1]); });
    if (cells.length) {
      var grid = h('div', 'fiscal-grid');
      cells.forEach(function (c) {
        var cell = h('div', 'fiscal-cell');
        cell.appendChild(h('div', 'fiscal-cell-k', c[0]));
        var v = h('div', 'fiscal-cell-v' +
          (c[0] === '月结余' && c[1] < 0 ? ' neg' : ''));
        v.appendChild(document.createTextNode(
          c[2] === '%' ? fmtPct(c[1]) : fmtYi(c[1])));
        if (c[2] !== '%') v.appendChild(h('small', null, ' ' + c[2]));
        cell.appendChild(v);
        grid.appendChild(cell);
      });
      card.appendChild(grid);
    }
    if (isNum(f.debt) || isNum(f.debtRatio)) {
      var debt = h('div', 'fiscal-debt');
      var dhd = h('div', 'fiscal-debt-hd');
      dhd.appendChild(h('span', null, '债务余额 ' +
        (isNum(f.debt) ? fmtYi(f.debt) + ' 亿元' : '—')));
      if (isNum(f.debtRatio))
        dhd.appendChild(h('b', f.debtRatio > 100 ? 'neg'
          : f.debtRatio > 80 ? 'warn' : null,
          '债务率 ' + fmtPct(f.debtRatio)));
      debt.appendChild(dhd);
      if (isNum(f.debtRatio)) {
        var bar = h('div', 'fiscal-debt-bar');
        var fill = h('i', f.debtRatio > 100 ? 'neg'
          : f.debtRatio > 80 ? 'warn' : null);
        fill.style.width = Math.max(0, Math.min(100, f.debtRatio)) + '%';
        bar.appendChild(fill);
        debt.appendChild(bar);
      }
      card.appendChild(debt);
    }
    return card;
  }
  function statBandEl() {
    var PN = ST.svc.panel;
    if (!PN || !PN.statBand || !S.panels) return null;
    var bandEl = h('div', 'stat-band');
    PN.statBand(S).forEach(function (c) {
      var cell = h('div', 'stat-cell');
      cell.appendChild(h('div', 'n', c.name));
      cell.appendChild(h('div', 'v',
        Math.round(c.value).toLocaleString('zh-CN') + c.unit));
      if (c.delta != null) {
        var up = c.delta >= 0;
        var good = up === c.goodWhenUp;
        cell.appendChild(h('div', 'd ' +
          (c.key === 'debtRatio' && up && c.value > 100
            ? 'warn' : good ? 'good' : 'bad'),
          (up ? '▲' : '▼') + (c.deltaLabel || '同比') + ' ' +
          (up ? '+' : '') + Math.round(c.delta) + (c.deltaUnit || '%')));
      }
      bandEl.appendChild(cell);
    });
    return bandEl.children.length ? bandEl : null;
  }
  /* 9格年主显月副显：主显 S.panels 当年/现值；副显只读 statBand
   * 同比与 fiscalView 本月数，没有真源的格不显副显。 */
  function panel9El(f) {
    if (!S.panels) return null;
    var defs = (ST.cfg.panel && ST.cfg.panel.panels) || [
      { key: 'gdp', name: '地区生产总值', unit: '亿元' },
      { key: 'budget', name: '一般公共预算收入', unit: '亿元' },
      { key: 'pop', name: '常住人口', unit: '万人' },
      { key: 'env', name: '环境指数', unit: '指数' },
      { key: 'debt', name: '政府债务余额', unit: '亿元' },
      { key: 'land', name: '可用地块', unit: '亩' },
      { key: 'income', name: '居民人均可支配收入', unit: '万元/年' },
      { key: 'landPrice', name: '工业用地基准地价', unit: '万元/亩' },
      { key: 'finCost', name: '举债综合融资成本', unit: '%/年' }
    ];
    var deltas = {};
    var PN = ST.svc.panel;
    if (PN && PN.statBand) {
      try {
        PN.statBand(S).forEach(function (c) { deltas[c.key] = c; });
      } catch (e) { deltas = {}; }
    }
    var wrap = h('div', 'local-panel9-wrap');
    wrap.appendChild(h('h3', 'ui-section-title', '地方九格'));
    var grid = h('div', 'local-panel9');
    var anySub = false;
    defs.forEach(function (d) {
      var v = S.panels[d.key];
      if (!isNum(v)) return;
      var cell = h('div', 'p9-cell');
      cell.appendChild(h('div', 'p9-k', d.short || d.name));
      var val = h('div', 'p9-v');
      val.appendChild(document.createTextNode(
        d.key === 'income' || d.key === 'finCost'
          ? v.toFixed(1).replace(/\.0$/, '')
          : d.unit === '亿元' ? fmtYi(v)
          : Math.round(v).toLocaleString('zh-CN')));
      val.appendChild(h('small', null, ' ' + d.unit));
      cell.appendChild(val);
      var sub = null, subCls = '';
      if (d.key === 'budget' && f && isNum(f.monthIncome)) {
        sub = '本月入库 ' + fmtYi(f.monthIncome) + ' 亿';
      } else if (d.key === 'debt') {
        var ratio = f && isNum(f.debtRatio) ? f.debtRatio
          : deltas.debtRatio ? deltas.debtRatio.value : null;
        if (isNum(ratio)) {
          sub = '债务率 ' + fmtPct(ratio);
          subCls = ratio > 100 ? ' warn' : '';
        }
      } else if (deltas[d.key] && deltas[d.key].delta != null) {
        var c = deltas[d.key], up = c.delta >= 0;
        sub = (up ? '▲' : '▼') + (c.deltaLabel || '同比') + ' ' +
          (up ? '+' : '') + Math.round(c.delta) + (c.deltaUnit || '%');
        subCls = up === c.goodWhenUp ? ' good' : ' bad';
      }
      if (sub) {
        anySub = true;
        cell.appendChild(h('div', 'p9-sub' + subCls, sub));
      }
      grid.appendChild(cell);
    });
    if (!grid.children.length) return null;
    wrap.appendChild(grid);
    if (anySub) wrap.appendChild(h('p', 'local-note',
      '主显为当年值/现值，副显为本月或同比变化。'));
    return wrap;
  }
  /* 在建项目投入账：读 matterCore 项目真源（coreProjects 已按座位
   * 过滤）。投入金额字段若有才显亿元数并算占余额比；没有就只显
   * 进度/状态/责任份额，不把抽象成本指数冒充金额。 */
  function projectsEl(f, showEmpty) {
    var list = coreProjects().filter(function (p) {
      return p.status === 'active' || p.status === 'operating';
    });
    var wrap = h('div', 'local-projects');
    wrap.appendChild(h('h3', 'ui-section-title',
      '在建项目投入账' + (list.length ? ' · ' + list.length + ' 项' : '')));
    if (!list.length) {
      if (showEmpty)
        wrap.appendChild(h('p', 'ui-empty', '暂无在建项目。'));
      return showEmpty ? wrap : null;
    }
    list.slice(0, 6).forEach(function (pr) {
      var row = h('div', 'proj-row');
      var hd = h('div', 'proj-hd');
      hd.appendChild(h('b', null, cleanVisible(pr.name || '项目')));
      hd.appendChild(h('span', 'ui-chip chip-' + (pr.status || 'active'),
        projectStatusText(pr)));
      row.appendChild(hd);
      var bar = h('div', 'proj-bar');
      var fill = h('i');
      fill.style.width = Math.max(0, Math.min(100, pr.progress || 0)) + '%';
      bar.appendChild(fill);
      row.appendChild(bar);
      var meta = [];
      var total = isNum(pr.investTotal) ? pr.investTotal
        : isNum(pr.totalInvest) ? pr.totalInvest
        : isNum(pr.invest) ? pr.invest : null;
      var monthly = isNum(pr.monthInvest) ? pr.monthInvest
        : isNum(pr.monthlyInvest) ? pr.monthlyInvest : null;
      if (isNum(total)) meta.push('总投入 ' + fmtYi(total) + ' 亿元' +
        (f && isNum(f.balance) && f.balance > 0
          ? '（占余额 ' + fmtPct(total / f.balance * 100) + '）' : ''));
      if (isNum(monthly)) meta.push('建设期月投 ' + fmtYi(monthly) + ' 亿元' +
        (f && isNum(f.monthSurplus) && f.monthSurplus > 0
          ? '（月结余 ' + (monthly / f.monthSurplus).toFixed(1)
            .replace(/\.0$/, '') + ' 倍）' : ''));
      if (isNum(pr.investedSoFar) && isNum(total) && total > 0)
        meta.push('已投 ' + fmtYi(pr.investedSoFar) + ' 亿元');
      if (isNum(pr.recoveredSoFar) && pr.recoveredSoFar > 0)
        meta.push('已回收 ' + fmtYi(pr.recoveredSoFar) + ' 亿元');
      if (isNum(pr.paybackYears) && pr.paybackYears > 0)
        meta.push('回收期约 ' + pr.paybackYears + ' 年');
      if (isNum(pr.months) && pr.months > 0)
        meta.push('已建设 ' + Math.round(pr.months) + ' 个月');
      if (isNum(pr.responsibility))
        meta.push('责任份额 ' + Math.round(pr.responsibility * 100) + '%');
      if (meta.length)
        row.appendChild(h('div', 'proj-meta', meta.join(' · ')));
      wrap.appendChild(row);
    });
    if (list.length > 6)
      wrap.appendChild(h('p', 'local-note',
        '另有 ' + (list.length - 6) + ' 项在建/运营中。'));
    return wrap;
  }
  function placeHeadEl(kicker) {
    var PN0 = ST.svc.panel;
    var region = PN0 && PN0.regionInfo ? PN0.regionInfo(S)
      : { band: (S.post && S.post.band) || 'county', place: '' };
    var frag = h('div', 'local-place-head');
    if (region.place) {
      frag.appendChild(h('div', 'estate-kicker', kicker));
      frag.appendChild(h('div', 'local-place-big',
        cleanVisible(region.place)));
    }
    return { el: frag, region: region };
  }
  function placeFlavorEl(region) {
    var MC = ST.svc.matterCore;
    var pp = MC && MC.placeProfileFor ? MC.placeProfileFor(
      { place: region.place, band: region.band }, null, S.seed) : null;
    if (!pp) return null;
    return h('p', 'ld-flavor', cleanVisible(pp.place + '以' + pp.industry +
      '立身，' + pp.fiscal + '；' + pp.weakness + '是短板，' + pp.baggage +
      '压着账。班子' + (pp.cohesion >= 60 ? '磨合较顺'
        : pp.cohesion >= 50 ? '各有主张' : '磨合吃紧') + '，' +
      pp.strength + '是拿得出手的底子。'));
  }
  /* 本单位盘子简卡（部门正副职条线切片的底座）：只读名册与项目
   * 真源的规模数，不冒充条线业务数据。 */
  function unitBriefEl(view) {
    var u = view.ownUnit;
    var card = h('div', 'unit-brief');
    card.appendChild(h('div', 'fiscal-hd', '本单位简卡'));
    if (!u) {
      card.appendChild(h('p', 'ui-empty', '本单位名册暂不可用。'));
      return card;
    }
    var rows = [];
    rows.push(['单位', u.name]);
    rows.push(['正职', u.chiefVacant ? '空缺'
      : u.chief.title + ' ' + u.chief.name]);
    rows.push(['副职', u.deputyCount + ' 人' +
      (u.deputyVacant ? '（空缺 ' + u.deputyVacant + '）' : '')]);
    if (view.innerUnits.length)
      rows.push(['主要科室', view.innerUnits.map(function (x) {
        return x.name;
      }).join('、')]);
    var active = coreProjects().filter(function (p) {
      return p.status === 'active' || p.status === 'operating';
    }).length;
    rows.push(['在手项目', active + ' 项']);
    rows.forEach(function (r) {
      var row = h('div', 'unit-brief-row');
      row.appendChild(h('span', 'unit-brief-k', r[0]));
      row.appendChild(h('span', 'unit-brief-v', cleanVisible(r[1])));
      card.appendChild(row);
    });
    return card;
  }
  /* 地方页三种口径：full 全盘（常委/政府正副职/五人小组）、
   * town 乡镇街道盘子、slice 部门正副职本条线切片。 */
  /* 本单位统筹盘子卡：事件正文 {盘子}/{股室盘子}/{分管盘子} 与
   * 扣/入盘标注的真值出处，玩家能在面板上对数（此前盘子只在
   * 事件文本里出现，面板无此数）。读 panel.deptPoolView。 */
  function poolCardEl(title, cells) {
    var card = h('div', 'local-fiscal');
    card.appendChild(h('div', 'fiscal-hd', title));
    var grid = h('div', 'fiscal-grid');
    cells.filter(function (c) { return isNum(c[1]); })
      .forEach(function (c) {
      var cell = h('div', 'fiscal-cell');
      cell.appendChild(h('div', 'fiscal-cell-k', c[0]));
      var v = h('div', 'fiscal-cell-v');
      v.appendChild(document.createTextNode(
        Math.round(c[1]).toLocaleString('zh-CN')));
      v.appendChild(h('small', null, ' 万元'));
      cell.appendChild(v);
      grid.appendChild(cell);
    });
    card.appendChild(grid);
    return card;
  }
  function deptPoolCard() {
    var PN = ST.svc.panel;
    if (!PN || !PN.deptPoolView || !S.panels) return null;
    var pool = null;
    try {
      pool = PN.deptPoolView(S,
        (S.core2 && S.core2.seatProfile) || null);
    } catch (e) { pool = null; }
    if (!pool || !isNum(pool.poolWan)) return null;
    var ent = pool.enterprise;
    /* 烟草双卡：一套人马两块牌子，监管盘子走财政、
     * 经营盘子走企业营收，两本账分开对数。 */
    if (pool.dual) {
      var f = pool.dual.fiscal, e = pool.dual.enterprise;
      return [poolCardEl('专卖监管盘子（财政）', [
        ['监管盘子', f.poolWan], ['监管分管盘子', f.portfolioWan],
        ['本年已用', f.spentWan], ['盘子剩余', f.remainingWan]]),
      poolCardEl('烟草经营盘子（企业）', [
        ['企业营收', e.revenueYi * 10000],
        ['企业利润', e.profitYi * 10000],
        ['经营盘子', e.poolWan], ['经营分管盘子', e.portfolioWan],
        ['本年已用', e.spentWan], ['盘子剩余', e.remainingWan]])];
    }
    /* 电力企业座位：营收/利润/企业盘子，不混财政。 */
    return poolCardEl(ent ? '本企业经营盘子' : '本单位统筹盘子',
      ent ? [['企业营收', ent.revenueYi * 10000],
       ['企业利润', ent.profitYi * 10000],
       ['企业盘子', pool.poolWan],
       ['分管盘子', pool.portfolioWan],
       ['本年已用', pool.spentWan], ['盘子剩余', pool.remainingWan]]
      : [['统筹盘子', pool.poolWan], ['股室盘子', pool.sectionWan],
       ['分管盘子', pool.portfolioWan],
       ['本年已用', pool.spentWan], ['盘子剩余', pool.remainingWan]]);
  }
  function localPlaceCard(view, mode) {
    var card = h('div', 'local-inner-plain');
    var f = fiscalData();
    if (mode === 'slice') {
      var P = view.player;
      var lineId = view.ownUnit && view.ownUnit.lineId;
      var dept = String(P.deptName || '');
      var isFin = lineId === 'fin' || /财政/.test(dept);
      var isNat = lineId === 'natres' || /自然资源/.test(dept);
      card.appendChild(h('div', 'estate-kicker', '本条线切片'));
      card.appendChild(h('div', 'local-place-big',
        cleanVisible((view.ownUnit && view.ownUnit.name) || dept)));
      if (isFin) {
        card.appendChild(fiscalCard(f, true));
      } else if (isNat) {
        var land = S.panels && isNum(S.panels.land) ? S.panels.land : null;
        var price = S.panels && isNum(S.panels.landPrice)
          ? S.panels.landPrice : null;
        if (land == null && price == null) {
          var empty = h('div', 'local-fiscal');
          empty.appendChild(h('div', 'fiscal-hd', '地块盘子'));
          empty.appendChild(h('p', 'ui-empty', '地块数据暂未接入。'));
          card.appendChild(empty);
        } else {
          var lc = h('div', 'local-fiscal');
          lc.appendChild(h('div', 'fiscal-hd', '地块盘子'));
          var grid = h('div', 'fiscal-grid');
          [['可用地块', land, '亩'],
           ['工业用地基准地价', price, '万元/亩']]
            .filter(function (c) { return isNum(c[1]); })
            .forEach(function (c) {
              var cell = h('div', 'fiscal-cell');
              cell.appendChild(h('div', 'fiscal-cell-k', c[0]));
              var v = h('div', 'fiscal-cell-v');
              v.appendChild(document.createTextNode(
                Math.round(c[1]).toLocaleString('zh-CN')));
              v.appendChild(h('small', null, ' ' + c[2]));
              cell.appendChild(v);
              grid.appendChild(cell);
            });
          lc.appendChild(grid);
          card.appendChild(lc);
        }
      } else {
        card.appendChild(h('p', 'local-note',
          '本条线暂无单独盘子数据，先看本单位简卡。'));
      }
      var poolCard = deptPoolCard();
      (Array.isArray(poolCard) ? poolCard : [poolCard])
        .forEach(function (pc) { if (pc) card.appendChild(pc); });
      card.appendChild(unitBriefEl(view));
      var sliceProj = projectsEl(f, false);
      if (sliceProj) card.appendChild(sliceProj);
      return card;
    }
    var head = placeHeadEl(mode === 'town'
      ? '你任职的这一方' : '你主政/任职的这一方');
    card.appendChild(head.el);
    if (mode === 'town') {
      var band = statBandEl();
      if (band) card.appendChild(band);
      var tf = fiscalCard(f, false);
      if (tf) card.appendChild(tf);
      if (!band && !tf)
        card.appendChild(h('p', 'ui-empty', '本级盘子数据暂未接入。'));
    } else {
      card.appendChild(fiscalCard(f, true));
      var p9 = panel9El(f);
      if (p9) card.appendChild(p9);
      else {
        var sb = statBandEl();
        if (sb) card.appendChild(sb);
        else card.appendChild(h('p', 'ui-empty', '地方盘子数据暂未接入。'));
      }
      card.appendChild(projectsEl(f, true));
      var jurSec = jurisdictionSection(view);
      if (jurSec) card.appendChild(jurSec);
    }
    var flavor = placeFlavorEl(head.region);
    if (flavor) card.appendChild(flavor);
    if (!head.region.place && mode !== 'town' && !S.panels && !f)
      card.appendChild(h('p', 'ui-empty', '当前岗位暂无地区数据。'));
    return card;
  }
  function orgRosterTab(view) {
    var wrap = h('div', 'org-roster');
    var fc = view.factionCounts;
    var total = Math.max(1, fc['本土派'] + fc['改革派']);
    var fcard = h('div', 'org-faction-card');
    var fhd = h('div', 'org-faction-hd');
    fhd.appendChild(h('b', null, '派系格局'));
    fhd.appendChild(h('span', null,
      '本土派 ' + fc['本土派'] + ' 人 · 改革派 ' + fc['改革派'] + ' 人'));
    fcard.appendChild(fhd);
    var bar = h('div', 'org-faction-bar');
    var fill = h('i');
    fill.style.width = Math.round(fc['本土派'] / total * 100) + '%';
    bar.appendChild(fill);
    fcard.appendChild(bar);
    fcard.appendChild(h('p', 'org-faction-note',
      '当前空缺 ' + view.vacancyCount + ' 处 · 你属' + view.player.faction));
    wrap.appendChild(fcard);
    var search = h('input', 'org-search');
    search.type = 'search';
    search.placeholder = '在名册内搜人或单位';
    search.setAttribute('aria-label', '在名册内搜人或单位');
    wrap.appendChild(search);
    var tabs = h('div', 'org-sys-tabs');
    tabs.setAttribute('role', 'tablist');
    var body = h('div', 'org-sys-body');
    var btns = {};
    function showSys(key) {
      localSysTab = key;
      view.systems.forEach(function (sys) {
        if (btns[sys.key]) {
          btns[sys.key].classList.toggle('on', sys.key === key);
          btns[sys.key].setAttribute('aria-selected',
            sys.key === key ? 'true' : 'false');
        }
      });
      body.innerHTML = '';
      var sys = view.systems.filter(function (x) { return x.key === key; })[0] ||
        view.systems[0];
      if (!sys) return;
      if (sys.team.length) {
        body.appendChild(h('h3', 'ui-section-title',
          cleanVisible(sys.name + '班子 · ' + sys.team.length + ' 人')));
        body.appendChild(orgPersonList(view, sys.team));
      }
      body.appendChild(h('h3', 'ui-section-title',
        '部门 · ' + sys.units.length + ' 个单位'));
      body.appendChild(orgUnitList(view, sys.units));
    }
    view.systems.forEach(function (sys) {
      var b = h('button', 'org-sys-tab');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      var sysLabel = { committee: '委员会', gov: '政府', npc: '民大',
        court: '法院', proc: '检察院', superv: '监委' }[sys.key] || sys.name;
      b.appendChild(h('span', null, cleanVisible(sysLabel)));
      b.appendChild(h('small', null, sys.units.length + ' 个单位'));
      b.addEventListener('click', function () { showSys(sys.key); });
      btns[sys.key] = b;
      tabs.appendChild(b);
    });
    wrap.appendChild(tabs);
    wrap.appendChild(body);
    search.addEventListener('input', function () {
      var q = search.value.trim();
      if (!q) { showSys(localSysTab); return; }
      body.innerHTML = '';
      var hits = [];
      view.systems.forEach(function (sys) {
        sys.team.forEach(function (p) {
          if ((p.name + p.title + p.unit).indexOf(q) >= 0) hits.push(p);
        });
        sys.units.forEach(function (u) {
          [u.chief].concat(u.deputies).forEach(function (p) {
            if (p && !p.vacant &&
                (p.name + p.title + p.unit).indexOf(q) >= 0) hits.push(p);
          });
        });
      });
      body.appendChild(h('h3', 'ui-section-title',
        '搜索结果 · ' + hits.length + ' 人'));
      body.appendChild(orgPersonList(view, hits));
    });
    showSys(view.systems.some(function (x) { return x.key === localSysTab; })
      ? localSysTab : (view.systems[1] ? view.systems[1].key : 'committee'));
    return wrap;
  }
  function orgCandidateTab(view) {
    var wrap = h('div', 'org-candidates');
    [['local', '本地候选'], ['external', '外地候选']].forEach(function (g) {
      var list = view.candidates.filter(function (c) { return c.pool === g[0]; });
      wrap.appendChild(h('h3', 'ui-section-title',
        g[1] + ' · ' + list.length + ' 人'));
      wrap.appendChild(orgPersonList(view, list));
    });
    return wrap;
  }
  /* 辖区班子（2026-12-25 wang 批准）：地方页 5 个辖区列表，
   * 点入详情六系统 tab；人物点开半屏，三按钮按权限显隐
   * （actionsFor 把关，五人小组外与上级任命系统无按钮）。 */
  function jurChiefText(p) {
    return p.title + ' ' + (p.vacant ? '空缺' : p.name) +
      (p.termFull && !p.vacant ? '（任满）' : '');
  }
  function jurisdictionSection(view) {
    var list = view.jurisdictions || [];
    if (!list.length) return null;
    var wrap = h('div', 'jur-section');
    wrap.appendChild(h('h3', 'ui-section-title',
      '辖区 · ' + list.length + ' 个'));
    var parentLabel = view.band === 'province' ? '全省'
      : view.band === 'city' ? '全市' : '全县';
    list.forEach(function (j) {
      var row = h('button', 'jur-row');
      row.type = 'button';
      var main = h('span', 'jur-row-main');
      var hd = h('span', 'jur-row-hd');
      hd.appendChild(h('b', null, cleanVisible(j.name)));
      if (j.vacantCount)
        hd.appendChild(h('span', 'ui-chip jur-vac-chip',
          '空缺 ' + j.vacantCount));
      if (j.termFullCount)
        hd.appendChild(h('span', 'ui-chip jur-term-chip',
          '任满 ' + j.termFullCount));
      main.appendChild(hd);
      main.appendChild(h('span', 'jur-row-sub', cleanVisible(
        jurChiefText(j.secretary) + ' · ' + jurChiefText(j.head))));
      main.appendChild(h('span', 'jur-row-sub', cleanVisible(
        '常住人口 ' + fmtYi(j.pop) + ' 万人 · 居民收入增速 ' +
        (j.incomeGrowth >= 0 ? '+' : '') + j.incomeGrowth.toFixed(1) +
        '% · 财政收入 ' + fmtYi(j.budget) + ' 亿元（占' + parentLabel +
        ' ' + j.budgetShare.toFixed(1) + '%）')));
      row.appendChild(main);
      row.appendChild(h('span', 'org-chev', '›'));
      row.addEventListener('click', function () {
        openJurisdiction(view, j);
      });
      wrap.appendChild(row);
    });
    return wrap;
  }
  function jurPersonList(view, people) {
    var wrap = h('div', 'org-people');
    (people || []).forEach(function (p) {
      if (!p) return;
      if (p.vacant) {
        var row = h('div', 'org-person is-vacant');
        row.appendChild(h('span', 'org-avatar', '空'));
        var main = h('span', 'org-person-main');
        var hd = h('span', 'org-person-hd');
        hd.appendChild(h('b', null, '空缺'));
        hd.appendChild(h('span', 'org-person-title',
          cleanVisible(p.title)));
        main.appendChild(hd);
        main.appendChild(h('span', 'org-person-unit',
          cleanVisible(p.unit)));
        row.appendChild(main);
        wrap.appendChild(row);
        return;
      }
      wrap.appendChild(orgPersonRow(view, p));
    });
    if (!wrap.children.length)
      wrap.appendChild(h('p', 'ui-empty', '暂无名册。'));
    return wrap;
  }
  function openJurisdiction(view, j) {
    var sh = sheet(cleanVisible(j.name), { form: 'full' });
    var parentLabel = view.band === 'province' ? '全省'
      : view.band === 'city' ? '全市' : '全县';
    var meta = h('div', 'jur-meta');
    [['常住人口', fmtYi(j.pop) + ' 万人'],
     ['居民人均可支配收入', j.income.toFixed(1) + ' 万元/年'],
     ['居民收入增速', (j.incomeGrowth >= 0 ? '+' : '') +
       j.incomeGrowth.toFixed(1) + '%'],
     ['财政收入', fmtYi(j.budget) + ' 亿元（占' + parentLabel + ' ' +
       j.budgetShare.toFixed(1) + '%）']].forEach(function (c) {
      var cell = h('div', 'jur-meta-cell');
      cell.appendChild(h('div', 'jur-meta-k', c[0]));
      cell.appendChild(h('div', 'jur-meta-v', cleanVisible(c[1])));
      meta.appendChild(cell);
    });
    sh.body.appendChild(meta);
    var tabs = h('div', 'org-sys-tabs jur-sys-tabs');
    tabs.setAttribute('role', 'tablist');
    tabs.setAttribute('aria-label', cleanVisible(j.name + '六系统班子'));
    var body = h('div', 'org-sys-body');
    var btns = {};
    function showSys(key) {
      j.systems.forEach(function (sys) {
        if (btns[sys.key]) {
          btns[sys.key].classList.toggle('on', sys.key === key);
          btns[sys.key].setAttribute('aria-selected',
            sys.key === key ? 'true' : 'false');
        }
      });
      body.innerHTML = '';
      var sys = j.systems.filter(function (x) { return x.key === key; })[0] ||
        j.systems[0];
      if (!sys) return;
      body.appendChild(h('h3', 'ui-section-title',
        cleanVisible(sys.name + '班子 · ' + sys.team.length + ' 人')));
      body.appendChild(jurPersonList(view, sys.team));
    }
    j.systems.forEach(function (sys) {
      var b = h('button', 'org-sys-tab');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.appendChild(h('span', null, cleanVisible(sys.label)));
      b.appendChild(h('small', null, sys.team.length + ' 人'));
      b.addEventListener('click', function () { showSys(sys.key); });
      btns[sys.key] = b;
      tabs.appendChild(b);
    });
    sh.body.appendChild(tabs);
    sh.body.appendChild(body);
    showSys('committee');
    return sh;
  }
  function orgSelfPerson(view) {
    return { id: 'player', name: S.name || '你', title: view.player.title,
      unit: view.player.deptName, faction: view.player.faction,
      isPlayer: true, vacant: false };
  }

  /* 一方两页（2026-12-25 设计稿第八节）：地方 / 人事，按座位可见，
   * 够不着的页签不出现、不灰显；只有一页时不显页签栏。
   * 科员/内设：只有人事（所在科室）；部门正副职：地方本条线切片 +
   * 人事单位班子/科室；常委/政府正副职：地方全盘 + 人事班子/分管；
   * 五人小组：地方全盘 + 人事全地区名册/候选人池；
   * 乡镇街道班子：地方乡镇盘子 + 人事班子/办公室。 */
  function localPageCard() {
    var card = h('div', 'local-page');
    var view = orgView();
    if (!view) { /* 服务缺席兜底：旧三段 */
      var fb = peopleCard(true);
      fb.classList.add('local-inner');
      card.appendChild(fb);
      return card;
    }
    var P = view.player;
    var territorial = view.band === 'town' || view.band === 'street';
    function sysTeam(key) {
      var sys = view.systems.filter(function (x) { return x.key === key; })[0];
      return sys ? sys.team : [];
    }
    function sysUnits(key) {
      var sys = view.systems.filter(function (x) { return x.key === key; })[0];
      return sys ? sys.units : [];
    }
    function ownSystemKey() {
      var found = 'gov';
      view.systems.forEach(function (sys) {
        if (sys.units.some(function (u) {
          return view.ownUnit && u.id === view.ownUnit.id;
        })) found = sys.key;
      });
      if (/人民法院$/.test(P.deptName)) return 'court';
      if (/人民检察院$/.test(P.deptName)) return 'proc';
      if (/监察委员会$|纪律检查委员会$/.test(P.deptName)) return 'superv';
      if (/民大/.test(P.deptName)) return 'npc';
      return found;
    }
    /* 人事页分段：[段名, 节点] 纵向排，段名即小标题。 */
    function peopleSections() {
      var secs = [];
      if (P.five) {
        secs.push(['全地区名册', orgRosterTab(view)]);
        if (view.localViceMinisters && view.localViceMinisters.length)
          secs.push(['地方副部级干部',
            orgPersonList(view, view.localViceMinisters)]);
        secs.push(['候选人池', orgCandidateTab(view)]);
        return secs;
      }
      if (P.isStaff || P.isInner) {
        var innerName = view.band === 'central' ? '所在司'
          : view.band === 'province' ? '所在处'
          : view.band === 'city' ? '所在科' : '所在股';
        var people = [];
        var sec = view.innerUnits[0];
        if (P.isStaff) {
          if (sec) { people.push(sec.chief); people = people.concat(sec.deputies); }
          people.push(orgSelfPerson(view));
          people = people.concat(view.colleagues);
        } else if (P.isInnerDeputy) {
          if (sec) people.push(sec.chief);
          people.push(orgSelfPerson(view));
          people = people.concat(view.colleagues.slice(0, 3));
        } else {
          if (view.ownUnit && view.ownUnit.deputies[0])
            people.push(view.ownUnit.deputies[0]);
          people.push(orgSelfPerson(view));
          if (sec) people = people.concat(sec.deputies);
          people = people.concat(view.colleagues.slice(0, 3));
        }
        var wrap = h('div', 'local-inner-plain');
        wrap.appendChild(h('p', 'people-seat',
          cleanVisible(P.deptName + ' · ' + P.title)));
        wrap.appendChild(orgPersonList(view, people));
        secs.push([innerName, wrap]);
        return secs;
      }
      if (territorial && P.role) {
        secs.push([view.band === 'town' ? '乡镇班子' : '街道班子',
          orgPersonList(view, sysTeam('committee'))]);
        if (['secretary', 'head'].indexOf(P.role) >= 0)
          secs.push([view.band === 'town' ? '全镇办公室' : '各办公室',
            orgUnitList(view, sysUnits('gov'))]);
        else if (view.managedUnits.length)
          secs.push(['我分管的办公室',
            orgUnitList(view, view.managedUnits)]);
        return secs;
      }
      if (P.standing || P.govMember) {
        /* 常委/政府正副职（非五人）：所在班子 + 分管/本部门。 */
        if (P.standing)
          secs.push([territorial
            ? (view.band === 'town' ? '镇委员会' : '街道工委会')
            : '常委会班子', orgPersonList(view, sysTeam('committee'))]);
        if (P.govMember)
          secs.push(['政府班子', orgPersonList(view, sysTeam('gov'))]);
        if (P.centralBureau && view.centralViceMinisters &&
            view.centralViceMinisters.length)
          secs.push(['中央副部级干部',
            orgPersonList(view, view.centralViceMinisters)]);
        if (P.centralBureau && view.localViceMinisters &&
            view.localViceMinisters.length)
          secs.push(['地方副部级干部',
            orgPersonList(view, view.localViceMinisters)]);
        if (view.managedUnits.length)
          secs.push(['我分管的部门', orgUnitList(view, view.managedUnits)]);
        else if (view.ownUnit && !P.govMember) {
          var ownWrap = h('div', 'local-inner-plain');
          ownWrap.appendChild(orgUnitCard(view, view.ownUnit));
          secs.push(['本部门', ownWrap]);
        }
        if (secs.length) return secs;
      }
      /* 部门正副职 / 法检民大监察委员会正副职：单位班子 + 科室/内设。 */
      var osk = ownSystemKey();
      var isOrgan = ['court', 'proc', 'superv', 'npc'].indexOf(osk) >= 0 &&
        view.ownUnit && sysUnits(osk).indexOf(view.ownUnit) < 0;
      var teamPeople = [];
      if (isOrgan) teamPeople = sysTeam(osk).slice();
      else if (view.ownUnit)
        teamPeople = [view.ownUnit.chief].concat(view.ownUnit.deputies);
      if (!teamPeople.some(function (p) { return p && p.isPlayer; }))
        teamPeople.push(orgSelfPerson(view));
      if (view.dispatched) teamPeople.push(view.dispatched);
      secs.push(['单位班子', orgPersonList(view, teamPeople)]);
      if (isOrgan) {
        secs.push([osk === 'npc' ? '各工委专委会' : '本院内设',
          orgUnitList(view, sysUnits(osk))]);
      } else if (P.isChief) {
        secs.push(['本单位科室',
          orgUnitList(view, view.innerUnits.slice(0, 3))]);
      } else if (view.managedUnits.length) {
        secs.push(['我分管的科室',
          orgUnitList(view, view.managedUnits.slice(0, 3))]);
      } else if (view.innerUnits.length) {
        secs.push(['本单位科室',
          orgUnitList(view, view.innerUnits.slice(0, 3))]);
      }
      return secs;
    }
    function peoplePage() {
      var wrap = h('div', 'local-inner-plain local-people');
      peopleSections().forEach(function (s) {
        wrap.appendChild(h('h3', 'ui-section-title local-sec-title', s[0]));
        wrap.appendChild(s[1]);
      });
      return wrap;
    }
    var pages = [];
    if (!P.isStaff && !P.isInner && territorial && P.role)
      pages.push(['place', '地方', function () {
        return localPlaceCard(view, 'town');
      }]);
    else if (P.five || P.standing || P.govMember)
      pages.push(['place', '地方', function () {
        return localPlaceCard(view, 'full');
      }]);
    else if (!P.isStaff && !P.isInner)
      pages.push(['place', '地方', function () {
        return localPlaceCard(view, 'slice');
      }]);
    pages.push(['people', '人事', peoplePage]);
    var body = h('div', 'local-body');
    if (pages.length > 1) {
      var tabs = h('div', 'arch-tabs local-tabs local-page-tabs');
      tabs.setAttribute('role', 'tablist');
      tabs.setAttribute('aria-label', '一方地方与人事');
      card.appendChild(tabs);
      var btns = {};
      pages.forEach(function (d) {
        var b = h('button', 'chip', d[1]);
        b.type = 'button';
        b.setAttribute('role', 'tab');
        b.addEventListener('click', function () { show(d[0]); });
        btns[d[0]] = b;
        tabs.appendChild(b);
      });
      card.appendChild(body);
      var show = function (key) {
        localSubTab = key;
        pages.forEach(function (d) {
          var on = d[0] === key;
          btns[d[0]].classList.toggle('on', on);
          btns[d[0]].setAttribute('aria-selected', on ? 'true' : 'false');
        });
        body.innerHTML = '';
        var def = pages.filter(function (d) { return d[0] === key; })[0] ||
          pages[0];
        var inner = def[2]();
        inner.classList.add('local-inner');
        body.appendChild(inner);
      };
      show(pages.some(function (d) { return d[0] === localSubTab; })
        ? localSubTab : pages[0][0]);
    } else {
      card.appendChild(body);
      var only = pages[0][2]();
      only.classList.add('local-inner');
      body.appendChild(only);
    }
    return card;
  }

  /* 环境音弹窗：开关 + 切换背景音（底部栏与设置弹窗共用） */
  function openAmbientSheet() {
    var sh = sheet('环境音', { form: 'popup' });
    var AMB = ST.view.amb;
    /* 环境音开关行：自绘行（标题进 headline 槽，状态进 end 槽）。 */
    var onoff = h('button', 'set-row');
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
      /* 音量三档是单选一组：自绘行。 */
      var b = h('button', 'chip vol-chip', nm);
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
    var note = muted('12 首背景音乐循环播放。' +
      '开启后每 3 个游戏月自动轮换下一首；点「切换下一首」手动换，立即听到新曲目。');
    note.classList.add('u-note');
    sh.body.appendChild(note);
    return sh;
  }

  /* ---- 右上角设置按钮 + 设置弹窗（重开 / 存档 / 自检 / 环境音），不随页签切换 ---- */
  function settingsBtn() {
    /* 自绘行：自带 40px 容器、状态层与焦点环，图标走内联 SVG。 */
    var b = h('button', 'settings-btn');
    b.setAttribute('aria-label', '设置');
    b.setAttribute('data-focus-key', 'settings');
    var ic = h('span','ic');
    ic.innerHTML = ico('settings');
    b.appendChild(ic);
    b.appendChild(h('span', 'settings-label', '设置'));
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
    mark.src = 'assets/branding/app-icon.svg';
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
   * app.css 已备好明暗两套令牌：:root[data-theme="dark"] 与
   * @media (prefers-color-scheme: dark) 下的跟随系统块。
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
    meta.setAttribute('content', /^#[0-9a-fA-F]{3,8}$/.test(v) ? v : '#ffffff');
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
    var sh = sheet('设置', { form: 'full' });
    function setRow(label, desc, on) {
      /* 设置行：自绘行（标题进 headline 槽，右侧说明进 end 槽）。 */
      var b = h('button', 'set-row');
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
    setRow('存档 / 读档', '槽位管理', function () { openSave(); });
    /* 存档校验：主动等落盘队列排空并读回自动档验结构（R8 回执入口） */
    setRow('存档校验', '确认自动档已落盘', function () {
      cancelPendingSave();             /* 校验前撤挂起：验的就是当前这一刻的落盘结果 */
      var receipt = ST.rt.save.flushWrite(S);
      if (!receipt.ok) {
        alertSheet('存档校验', receipt.written
          ? '存档已提交，但落盘未能确认（队列未排空或当前不落盘），请稍后再校验。'
          : '自动存档写入失败，进度可能未保存。');
        return;
      }
      var v = ST.rt.save.verify('auto');
      if (!v.ok) { alertSheet('存档校验', '校验未通过：' + v.reason); return; }
      alertSheet('存档校验', '自动档已落盘并通过结构校验。' +
        (v.name ? '角色：' + v.name + '（' + (v.lvName || '') + '）' : '') +
        (v.dateStr ? '，进度至 ' + v.dateStr : '') +
        '，存档大小约 ' + Math.max(1, Math.round(v.size / 1024)) + ' KB。');
    });
    setRow('最近动态', '本会话最近 60 条', function () { openLogFull(); });
    /* 环境音：进独立弹窗做开关与切换 */
    var amb = ST.view.amb;
    setRow('环境音', amb ? (amb.isOn() ? '已开 · ' + amb.name() : '已关') : '开关 · 切换背景音', function () { openAmbientSheet(); });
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
    setRow('版本', 'v' + (ST.APP_VERSION || '—') + ' · 人生叙事', function () {});
    setRow('重开一局', '自动存档清除 · 手动档保留', doReset).classList.add('danger-row');
    return sh;
  }

  /* ---------------- 渲染 ---------------- */
  function render(opts) {
    if (!root) return;
    opts = opts || {};
    var oldScroller = root.querySelector('.workspace-content');
    if (oldScroller && !opts.skipScrollSave)
      pageScroll[curTab()] = oldScroller.scrollTop;
    clear(root);
    /* 事件办结等高频刷新不带入场动画（用户 2026-11-09：频繁整屏闪烁观感差）；
     * 进入下月 / 切页签等低频动作保留动画。 */
    applySeason();
    ensureOfferClick();   /* 绑定「主屏任意位置重拉择岗」一次（幂等） */

    /* Keep the block/column contract for partial updates. CSS flattens columns
     * into a shared work area; both screen sizes show only the selected page. */
    var colL = h('div', 'col col-l');
    var colC = h('div', 'col col-c');
    var colR = h('div', 'col col-r');
    var main = h('main', 'workspace');
    main.id = 'workspace-main';
    main.tabIndex = -1;
    main.setAttribute('aria-label', '当前工作区');
    main.appendChild(workspaceHead());
    var content = h('div', 'workspace-content' + (opts.animate ? ' page-in' : ''));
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
    if (S.over) put(endingCard, 'ending', 'home', colL);
    put(promoBar, 'promo', 'home', colL);
    put(statusCard, 'status', 'home', colL);   /* 健康四格裸 2x2 */
    put(perfCard, 'perf', 'home', colL);       /* 历年考核卡 */
    put(archiveCard, 'archive', 'home', colL);

    /* 事件页：本月要办的事（后果不再在底部刷日志，最近动态收进设置菜单） */
    var chairCard = curPage === 'home' ? chairTermCard() : null;
    if (chairCard && curPage === 'home') put(chairCard, 'chair-term', 'home', colL);
    put(eventCard, 'events', 'events', colC);

    /* 家业页：家庭 + 资产（2×2） */
    put(familyCard, 'family', 'estate', colR);
    put(assetCard, 'assets', 'estate', colR);
    /* 休整不再在家业单开卡：唯一入口是个人页健康格。 */

    /* 一方：按座位分段 tab（地方盘子/名册/班子/管理范围随座位出） */
    put(localPageCard, 'local', 'local', colL);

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
    /* A版选姓：96 姓 8 批轮换（84 单姓 + 12 复姓）+ 自定义姓，不再固定 12 个。 */
    var pool = (N.surnames || []).slice();
    var singles = pool.filter(function (x) { return x.length === 1; }).slice(0, 84);
    var doubles = pool.filter(function (x) { return x.length > 1; }).slice(0, 12);
    var surnames = singles.concat(doubles);
    while (surnames.length < 96 && pool.length) surnames.push(pool[surnames.length % pool.length]);
    var cur = String(S.name || '');
    var pick = surnames.indexOf(cur.slice(0, 2)) >= 0 ? cur.slice(0, 2)
      : (surnames.indexOf(cur.slice(0, 1)) >= 0 ? cur.slice(0, 1) : (surnames[0] || '王'));
    var batch = Math.max(0, Math.floor(surnames.indexOf(pick) / 12));
    /* 批数由实际姓数算（96 姓 = 8 批）；renderBatch/换一换都读它，
     * 此前未定义，renderBatch 一跑就 ReferenceError，学历卡与入职按钮
     * 都没生成、锁定全屏困死（P0，2026-12-21）。 */
    var batchCount = Math.max(1, Math.ceil(surnames.length / 12));

    var sh = sheet('你叫什么名字？', { locked: true, form: 'full' });
    sh.sheet.classList.add('start-sheet');   /* 对稿样式作用域，不污染其他整页屏 */
    var row1 = h('div', 'surname-row');
    row1.appendChild(h('div', 'namelab', '姓氏'));
    var swap = h('button', 'swap-btn', '换一换 ↻ ' + (batch + 1) + '/' + batchCount);
    swap.type = 'button';
    row1.appendChild(swap);
    sh.body.appendChild(row1);
    var chips = h('div', 'name-chips');
    chips.setAttribute('role', 'group');
    chips.setAttribute('aria-label', '选择姓氏');
    sh.body.appendChild(chips);

    var grid = h('div', 'name-grid');
    var surCell = h('div'), givCell = h('div');
    surCell.appendChild(h('div', 'namelab', '姓（可自定义）'));
    givCell.appendChild(h('div', 'namelab', '名字（1–2 个汉字）'));
    var surInp = h('input', 'name-input');
    surInp.type = 'text'; surInp.maxLength = 2; surInp.value = pick;
    surInp.placeholder = '如：欧阳'; surInp.setAttribute('aria-label', '姓氏，可自定义');
    var inp = h('input', 'name-input');
    inp.id = 'given-name'; inp.type = 'text'; inp.maxLength = 2;
    inp.placeholder = '留空随机'; inp.value = '';
    surCell.appendChild(surInp); givCell.appendChild(inp);
    grid.appendChild(surCell); grid.appendChild(givCell);
    sh.body.appendChild(grid);
    var err = h('div', 'form-feedback'); err.style.display = 'none';
    sh.body.appendChild(err);
    var dice = h('button', 'name-dice', '随机取名'); dice.type = 'button';
    sh.body.appendChild(dice);

    function validHan(v) { return /^[\u4e00-\u9fa5]{1,2}$/.test(v); }
    function syncChips() {
      Array.prototype.forEach.call(chips.children, function (x) {
        var on = x.textContent === pick;
        x.classList.toggle('on', on); x.selected = on;
      });
    }
    function renderBatch() {
      clear(chips);
      surnames.slice(batch * 12, batch * 12 + 12).forEach(function (sn) {
        var c = h('button', 'name-chip' + (sn === pick ? ' on' : ''), sn);
        c.type = 'button'; c.selected = (sn === pick);
        c.addEventListener('click', function () {
          pick = sn; surInp.value = sn; err.style.display = 'none'; syncChips();
        });
        chips.appendChild(c);
      });
      swap.textContent = '换一换 ↻ ' + (batch + 1) + '/' + batchCount;
    }
    renderBatch();
    swap.addEventListener('click', function () { batch = (batch + 1) % batchCount; renderBatch(); });
    surInp.addEventListener('input', function () {
      var v = String(surInp.value || '').replace(/\s/g, '');
      if (validHan(v)) { pick = v; err.style.display = 'none'; syncChips(); }
    });
    dice.addEventListener('click', function () {
      var r = ST.svc.rng.stream(S, 'namepick');
      inp.value = r.pick(N.given1 || ['明']) +
        (r.chance(0.45) ? r.pick(N.given2 || ['华']) : '');
    });

    var education = null;
    if (S.stats && S.stats.months === 0 && S.entry && !S.entry.accepted) {
      var edLabel = h('label', 'namelab', '学历');
      edLabel.htmlFor = 'entry-education';
      sh.body.appendChild(edLabel);
      education = { value: S.education || 'bachelor' };
      var edBox = h('div', 'edu-cards');
      edBox.id = 'entry-education';
      edBox.setAttribute('role', 'radiogroup');
      edBox.setAttribute('aria-label', '入职学历');
      /* 两行卡对稿：主行学历/年龄/职级，副行分配去向（与实际分配口径一致，
       * 不抄稿面写死的部门）。副文案进卡后不再单段解释撑高。 */
      [['bachelor','本科 · 22岁 · 科员入职','乡镇或县级机关起步，在职年限最长'],
       ['master','硕士 · 24岁 · 四级主任科员','县级、市级或省级机关，起点高一级'],
       ['doctor','博士 · 27岁 · 二级主任科员','市级、省级或中央机关，晋升年份最少']].forEach(function (row) {
        var b = h('button', 'edu-card' + (education.value === row[0] ? ' on' : ''));
        b.appendChild(h('b', null, row[1]));
        b.appendChild(h('span', 'edu-cost', row[2]));
        b.type = 'button'; b.setAttribute('role', 'radio');
        b.setAttribute('aria-checked', education.value === row[0] ? 'true' : 'false');
        b.addEventListener('click', function () {
          education.value = row[0];
          Array.prototype.forEach.call(edBox.children, function (x, i) {
            var on = ['bachelor','master','doctor'][i] === row[0];
            x.classList.toggle('on', on); x.setAttribute('aria-checked', on ? 'true' : 'false');
          });
        });
        edBox.appendChild(b);
      });
      sh.body.appendChild(edBox);
    }

    var go = mkBtn('primary');
    go.textContent = '就这样，入职 →';
    go.addEventListener('click', function () {
      var surV = String(surInp.value || '').replace(/\s/g, '');
      if (!validHan(surV)) {
        err.textContent = '姓须为 1–2 个汉字。'; err.style.display = ''; return;
      }
      pick = surV;
      var giv = String(inp.value || '').replace(/\s/g, '');
      if (giv && !validHan(giv)) {
        err.textContent = '名字须为 1–2 个汉字。'; err.style.display = ''; return;
      }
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
      try { flushSave(); } catch (e) { try { console.warn('开局存档失败（已跳过，不影响进入）', e); } catch (_) {} }
      sh.close();
      render();
      /* m20265：此时岗位还能被「重新分配」重摇，当差行必须等就位（accept）后再打，
       * 否则日志写的是旧岗、卡片显示新岗，薪资也跟着错位。 */
      if (onDone) onDone();
    });
    /* 入职钮钉底：挂 sheet 本体末尾（flex column，st-panes flex:1），
     * 不跟内容堆在上半屏。红钮对稿，见 .start-foot。 */
    var foot = h('div', 'st-foot start-foot');
    foot.appendChild(go);
    sh.sheet.appendChild(foot);
  }

  /* 入职后玩法说明：一屏三行，讲清注意力、五本账、绩效与政绩的区别。 */
  function openGuide() {
    if (S._guideSeen) return;
    var sh = sheet('怎么当这个官', { form: 'full', onClose: function () { if (!S._guideSeen) { S._guideSeen = true; try { scheduleSave(); } catch (e) {} } } });
    [
      '每月收件箱比亲办件数多：大事也只占 1 件、后果更重。挑要紧的亲自办，其余可交办/暂缓，或进下月自动处置，后果照常入账。拖到恶化的必办不占亲办件数，但必须亲自定案才能进下月。',
      '个人页叙事行盯住：健康、口碑、风险、政绩，随处置变动，点开每一行能看流水来由；上级信任与班子关系在处置回执和一方人物里看。',
      '绩效是当年办事质量、年底结算；政绩只在项目建成、运营核验后入账——拖延和糊弄的账，迟早会回来找你。'
    ].forEach(function (txt, i) {
      var d = h('div', 'guide-item');
      d.appendChild(h('span', 'guide-no', String(i + 1)));
      d.appendChild(h('span', 'guide-txt', txt));
      sh.body.appendChild(d);
    });
    var go = mkBtn('primary', '开始履职', 'wide');
    go.classList.add('u-mt');
    go.addEventListener('click', function () {
      S._guideSeen = true;
      scheduleSave();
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
    var sh = sheet('入职分配', { locked: true, form: 'full' });
    sh.body.appendChild(docCard({
      kind: '入职任命', org: PP.orgPath(S), no: '入职通知',
      title: '关于' + (S.name || '') + '同志任职的通知',
      body: EN.noticeText(S), dateText: ymText(S.date), y: S.date.y, m: S.date.m
    }));

    var box = h('div', 'u-box');
    /* 身份三段（3.3.8）：年以后常在大多方才知道还有「常委」「组委会成员」这类身份
     * 必须在选职位这屏就一次讲清（用户 m18906①）。 */
    var IDEN = PP.identities ? PP.identities(S) : {};
    box.appendChild(kv('身份', IDEN.full || '—'));
    box.appendChild(kv('职务', PP.shortTitle ? PP.shortTitle(S) : S.post.title || ''));
    box.appendChild(kv('机关', PP.orgPath(S)));
    box.appendChild(kv('地区', PP.placeBrief(S)));
    box.appendChild(kv('入职年月', ymText(S.date)));
    box.appendChild(kv('年龄', S.age + ' 岁'));
    var leader = null;
    try {
      var sup = keyPeopleGroups().filter(function (g) { return g.kind === 'superior'; })[0];
      leader = sup && sup.members[0];
    } catch (e) {}
    box.appendChild(kv('直属领导', leader ? leader.name + ' · ' + leader.title : '到岗后明确'));
    var pg0 = ST.rt.engine.progress ? ST.rt.engine.progress(S) : null;
    box.appendChild(kv('距退休', pg0 ? pg0.yearsLeft + ' 年' : '—'));
    /* 地域特色（用户 m18907）：一句话点出经济状况与地域风味 */
    if (PP.placeFlavor) {
      var fli = h('div', 'u-flavor', PP.placeFlavor(S));
      box.appendChild(fli);
    }
    sh.body.appendChild(box);

    var left = EN.left(S);
    var tip = h('div', 'u-note');
    tip.textContent = left > 0
      ? '不满意可以重新分配（最多 5 次），本局还剩 ' + left + ' 次，用完就只能就位。'
      : '重摇次数已用尽，只能就位。';
    sh.body.appendChild(tip);

    var row = h('div', 'sheet-foot');
    var ok = mkBtn('primary', '就位');
    ok.addEventListener('click', function () {
      EN.accept(S);
      S._guideSeen = false;
      /* 就位后岗位才算定案，此时才值得打「当差」这一行（m20265） */
      pushLog('你叫 ' + S.name + '，从今天起在 ' + (PP.orgPath(S) || (S.post && S.post.deptName) || '机关') +
        ' 当差，任' + (PP.shortTitle(S) || (S.post && S.post.title) || '') + '。');
      scheduleSave();
      sh.close();
      render();
      openGuide();
    });
    row.appendChild(ok);

    if (left > 0) {
      var rr = mkBtn('ghost', '重新分配');
      rr.addEventListener('click', function () {
        if (rr.disabled) return;
        rr.disabled = true; ok.disabled = true;
        var r = EN.reroll(S, ST.svc.rng.stream(S, 'entry'));
        if (!r.ok) return;
        scheduleSave();
        sh.close();
        render();
        openEntry();
      });
      row.appendChild(rr);
    }
    sh.body.appendChild(row);
    return sh;
  }

  /* 流程拆分（wang 2026-12-21）：先竞争/考察出结果（13a/14），
   * 点「去择岗」进择岗屏（13b，只列岗位），确认岗位后下发任命文书（15）。
   * 竞争名次与岗位不再同屏。flowStage 落存档：关屏重开停在当前阶段。 */
  function openOffer() {
    var pend = S.pendingOffer;
    if (!pend || !ST.svc.offers) return;
    if (ST.svc.offers.attachContest) {
      try { ST.svc.offers.attachContest(S, pend); } catch (e) { /* 呈现失败不阻断择岗 */ }
    }
    var contest = pend.contest || null;
    if (contest && contest.items && !contest._logged) {
      contest._logged = true;
      contest.items.forEach(function (it) { pushLog(cleanVisible(it.lines.join(''))); });
    }
    var needsResult = pend.type === 'promote' || pend.seniorYear != null ||
      !!(contest && ((contest.items && contest.items.length) ||
        (contest.lines && contest.lines.length)));
    if (needsResult && pend.flowStage !== 'choose') {
      if (!pend.noticeSeen) {
        /* 补缺/考察是触发式组织通知：弹窗知悉后进竞争，不设拒绝选项，
         * 也不做常驻按钮/横幅。关掉弹窗不解除，CTA 仍会重拉本通知。 */
        var seniorNotice = pend.seniorYear != null ||
          !!(contest && contest.items && contest.items.length);
        var nsh = sheet('组织通知', { form: 'popup', key: 'offer-notice', owner: pend });
        if (nsh.reused) return;
        nsh.body.appendChild(h('p', 'ui-note', seniorNotice
          ? '本轮补缺空缺已经核实，你已进入候选范围。先参加竞争考察，名次定了再择岗。'
          : '组织已对你进行晋升考察。考察结果已经形成，知悉后查看结果并择岗。'));
        var know = mkBtn('primary', seniorNotice ? '知悉，进入竞争' : '知悉，查看考察结果', 'wide');
        var knowDone = false;
        know.addEventListener('click', function () {
          /* 连点只生效一次（P1）：排队连点在退场 inert 前派发也只认首击；
           * 本轮候选池已被消费（残留层）时只关层、不再开考察结果。 */
          if (knowDone) return;
          knowDone = true; know.disabled = true;
          if (S.pendingOffer !== pend) { nsh.close(); return; }
          pend.noticeSeen = true;
          scheduleSave();
          nsh.close();
          openCompetitionResult(pend, contest);
        });
        nsh.body.appendChild(know);
        return;
      }
      openCompetitionResult(pend, contest);
      return;
    }
    openOfferPosts(pend, contest);
  }
  /* 13a 补缺竞争 / 14 考察结果：只出名次与长短板，不列岗位。 */
  function openCompetitionResult(pend, contest) {
    /* 候选池已消费/已换轮（残留层连点）不得再开结果屏重新武装（P1）。 */
    if (!pend || S.pendingOffer !== pend) return;
    var senior = pend.seniorYear != null ||
      !!(contest && contest.items && contest.items.length);
    var sh = sheet(senior ? '高层补缺 · 竞争结果' : '晋升考察结果',
      { form: 'full', locked: true, key: 'offer-result', owner: pend });
    if (sh.reused) return;
    var tip = h('div', 'muted'); tip.classList.add('u-note');
    tip.textContent = senior
      ? '先竞争定名次。名次已定，点下方「去择岗」再看本轮可任命的岗位。'
      : '考察已通过。点下方「去择岗」再看候选岗位，选定后下发任命。';
    sh.body.appendChild(tip);
    if (contest && contest.items && contest.items.length) {
      var firstContest = contest.items[0];
      S.lastInspection = { y: S.date.y, m: S.date.m,
        ok: firstContest.playerWon == null ? null : !!firstContest.playerWon,
        senior: true, seat: firstContest.seat || null,
        candidates: (firstContest.candidates || []).slice().sort(function (a, b) {
          return (b.score || 0) - (a.score || 0);
        }).map(function (c) { return { name: c.name, title: c.title, player: !!c.player }; }),
        reason: firstContest.outcome || firstContest.comfort || '' };
      contest.items.forEach(function (item) {
        sh.body.appendChild(contestCardEl(item));
      });
    } else if (contest && contest.lines && contest.lines.length) {
      var cBox = h('div', 'offer-contest');
      cBox.appendChild(h('b', null, '组织考察结果'));
      contest.lines.forEach(function (line) { cBox.appendChild(h('div', null, cleanVisible(line))); });
      sh.body.appendChild(cBox);
    }
    if (pend.type === 'promote' && ST.svc.promote && ST.svc.promote.S) {
      try {
        var sc = ST.svc.promote.S(S);
        var ib = h('div', 'offer-contest');
        ib.appendChild(h('b', null, '组织考察结果 · 通过'));
        var bt = inspectionText(sc);
        if (bt) ib.appendChild(h('div', 'muted', bt));
        var bands1 = inspectionBands(sc);
        if (bands1) ib.appendChild(h('div', 'muted',
          '六项排序：' + bands1.ordered.join(' ＞ ')));
        sh.body.appendChild(ib);
        if (!contest || !contest.items || !contest.items.length) {
          S.lastInspection = { y: S.date && S.date.y, m: S.date && S.date.m, ok: true,
            senior: !!senior, strong: bands1 ? bands1.strong : [],
            weak: bands1 ? bands1.weak : [],
            reason: '考察通过，进入择岗；选定岗位后任命生效。' };
        }
      } catch (e) {}
    }
    var go = mkBtn('primary', '去择岗（候选池 ' + pend.list.length + ' 个岗位）', 'wide');
    var goDone = false;
    go.addEventListener('click', function () {
      /* 连点只生效一次（P2-1）；任命已生效的残留层点去择岗只关层，
       * 不得凭闭包里的旧 pend 重新打开候选池（P1 白拿第二次晋升）。 */
      if (goDone) return;
      goDone = true; go.disabled = true;
      if (S.pendingOffer !== pend) { sh.close(); return; }
      pend.flowStage = 'choose';
      scheduleSave();
      sh.close();
      openOfferPosts(pend, contest);
    });
    sh.body.appendChild(go);
    sh.body.appendChild(muted('岗位不在本屏展示；择岗确认后下发任命文书。'));
  }
  /* 13b 择岗：只列岗位，确认后下发任命文书（15）。 */
  function openOfferPosts(pend, contest) {
    /* 同上：已消费/已换轮的候选池不许再开择岗屏。 */
    if (!pend || S.pendingOffer !== pend) return;
    var PP = ST.svc.postpath;
    var trainingMove = pend.reason === '培训期考核不合格，转岗后继续培训';
    var idlePlacing = pend.type === 'idle' || pend.placement === 'idle';
    var idleRankUp = idlePlacing && pend.list[0] && pend.list[0].lv > S.lv;
    var targetRank = pend.list[0] && ST.cfg.ranks.byLv(pend.list[0].lv);
    var senior = pend.seniorYear != null;
    var title = senior ? (idleRankUp ? '高层晋升 · 闲职安置' : '择岗 · 高层实缺') :
      trainingMove ? '培训转岗' : idleRankUp ? '晋升·闲职安置' : ST.svc.offers.label(pend.type);
    var sh = sheet(title + (!senior || pend.list.length > 1 ? '（' + pend.list.length + ' 选 1）' : ''),
      { form: 'full', key: 'offer-posts', owner: pend });
    if (sh.reused) return;
    var tip = h('div', 'muted');
    tip.classList.add('u-note');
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
          ? '平级调整，' + pend.list.length + ' 个去向（重用向）。选定即任命，岗位年限重新计算。'
          : (isRankUp
            ? '职级晋升：在本部门本机关内由科员晋为主任科员，不跨部门、不换岗。主任科员是职级，不是领导职务。'
            : '上级推了 ' + pend.list.length + ' 个' + (targetRank ? targetRank.name : '') +
              '岗位，选定即任命。层级年限与岗位年限从任命之月重新计算。');
    sh.body.appendChild(tip);
    pend.list.forEach(function (c, i) {
      var CS = PP.candSummary(S, c);
      /* 去向行：自绘行（岗位进 headline 槽，地域/风土/理由/标注进 supporting-text 槽）。 */
      var b = h('button', 'offer-row');
      b.setAttribute('type', 'button');
      var hd = h('b', null, cleanVisible(CS.main));
      hd.setAttribute('slot', 'headline');
      b.appendChild(hd);
      var sup = h('div');
      sup.setAttribute('slot', 'supporting-text');
      var sub = h('div', 'muted');
      sub.classList.add('u-note');
      var bits = [];
      bits.push(CS.placeFull);
      /* 地方风土（用户 m18907）与分管领域（用户 m19446）：候选行的地域/分工一眼可见 */
      if (CS.flavor) bits.push(CS.flavor);
      if (CS.qualifier) bits.push(CS.qualifier);
      sub.textContent = cleanVisible(bits.join(' ｜ '));
      sup.appendChild(sub);
      sup.appendChild(h('div', 'offer-reason', (ST.cfg.ranks.byLv(c.lv).name || '') +
        (c.portfolio ? ' · ' + (/^分管/.test(String(c.portfolio)) ? cleanVisible(c.portfolio) : '分管' + cleanVisible(c.portfolio)) : '') +
        ' · ' + cleanVisible(c.transitionReason || '按任职条件安排')));
      b.appendChild(sup);
      b.addEventListener('click', function () {
        /* 残留择岗层（候选池已消费/已换轮）点候选行只清场，不开确认、
         * 不走 apply 失败分支重新生成候选池（P1 重武装根源）。 */
        if (S.pendingOffer !== pend) { sh.close(); render(); return; }
        confirmSheet('确认去向', '选定「' + CS.main + '」即下发任免通知，不可撤销。确定？', function () {
        /* 确认期间候选池已被消费（连点/残留确认）：直接清场，
         * 绝不把「已消费」误判为复核失败去 makePending 新池。 */
        if (S.pendingOffer !== pend) { closeOfferSheets(); render(); return; }
        var r = ST.svc.offers.apply(S, i);
        if (!r) {
          /* 只有本轮活池复核失败才重新生成合法去向；清池也只清本轮，
           * 不误杀期间新生成的一轮 pendingOffer。 */
          pushLog('该去向未通过任职复核：' + (ST.svc.offers.lastError || '岗位信息已变化') +
            (senior ? '。本轮不再另派岗位。' : '，已重新生成合法去向。'));
          if (S.pendingOffer === pend) S.pendingOffer = null;
          if (!senior) { ST.svc.offers.makePending(S, pend.type); if (S.pendingOffer) S.pendingOffer.flowStage = 'choose'; }
          scheduleSave();
          closeOfferSheets(); render(); if (S.pendingOffer) openOffer();
          return;
        }
        scheduleSave();
        /* 任命生效即清本流程全部残留层（P2-1），只留随后打开的任免文书。 */
        closeOfferSheets();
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
        }, { key: 'offer-confirm', owner: pend });
      });
      sh.body.appendChild(b);
    });
    var foot = h('div', 'muted');
    foot.classList.add('u-note');
    foot.textContent = '选定一岗后任命生效，未选岗位不保留。';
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
    var sh = sheet('任免通知', { form: 'full', key: 'offer-appoint', owner: pack });
    if (sh.reused) return;

    var tip = h('div', 'muted');
    tip.classList.add('u-note');
    tip.textContent = pack.note || '按任免程序生成，自上而下呈阅。';
    sh.body.appendChild(tip);

    /* 任免文书一打开就把「年限已重算 / 申请通道状态」摆在最上面（m03397） */
    if (note) {
      var nb = h('div');
      nb.style.cssText = 'font-size: var(--fs-sm);line-height:1.75;margin: 0 0 var(--st-sp-8);padding: var(--st-sp-8) var(--st-sp-8);' +
        'border-radius: var(--r-sm);background:var(--red-soft);color:var(--ink);';
      nb.textContent = note;
      sh.body.appendChild(nb);
    }

    var scroll = h('div', 'doc-scroll');
    pack.files.forEach(function (f) {
      var card = h('div', 'doc-card');
      card.appendChild(h('div', 'doc-label', cleanVisible(f.label || '任免文件')));

      /* 红头：发文机关 + 红线 + 文号 */
      card.appendChild(h('div', 'doc-org', cleanVisible(f.org || '')));
      card.appendChild(h('div', 'doc-redline'));
      card.appendChild(h('div', 'doc-no', f.docNo));

      /* 题名、主送机关与正文（m22947：真实公文在正文前有主送机关一行，
       * 如「机关各科室、各直属单位：」；公告体没有主送，故判空） */
      card.appendChild(h('div', 'doc-title', cleanVisible(f.docTitle || '')));
      if (f.to) {
        var toEl = h('div', 'doc-to', cleanVisible(f.to));
        toEl.style.cssText = 'font-size: var(--fs-md);line-height:1.9;margin: var(--st-sp-2) 0 var(--st-sp-8);color:var(--ink-2);';
        card.appendChild(toEl);
      }
      var bodyEl = h('div', 'doc-body', cleanVisible(f.body || ''));
      bodyEl.style.whiteSpace = 'pre-wrap';
      card.appendChild(bodyEl);

      /* 印章 */
      var seal = h('div', 'doc-seal');
      var org = f.org || '';
      var main = cleanVisible(org).replace(/^.*?(委员会|人民政府|代表大会.*|组委会|民大常委会)$/, '$1');
      if (main.length > 8) main = main.slice(-8);
      seal.appendChild(h('div', 's-main', main));
      seal.appendChild(h('div', 's-sub', '印章'));
      card.appendChild(seal);

      /* 落款 + 日期 */
      var foot = h('div', 'doc-foot');
      foot.appendChild(h('div', null, cleanVisible(f.org || '')));
      foot.appendChild(h('div', null, f.dateText || ''));
      card.appendChild(foot);

      /* f.red 是开发措辞校验信息，不上玩家屏 */

      scroll.appendChild(card);
    });
    sh.body.appendChild(scroll);

    var footRow = h('div');
    footRow.style.cssText = 'margin-top: var(--st-sp-8);display:flex;gap: var(--st-sp-8);';
    var ok = mkBtn('primary', '确认·就任');
    var okDone = false;
    ok.addEventListener('click', function () {
      if (okDone) return;
      okDone = true; ok.disabled = true;
      /* 红头文件已在 offers.apply（服务层落地处）生成并归档（2026-11-09 定规：
       * 晋升、重用、轮岗不管谁发起，玩家择岗落定即入档完整红头）——
       * 这里只收文书、不再重复归档，否则档案里每份文件出现两遍。 */
      scheduleSave();
      sh.close();
      closeOfferSheets();   /* 流程结束清残留层（P2-1 兜底清场） */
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
    popTopBlockingOnEntry: function (delay) { return popTopBlockingOnEntry(delay); },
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
        flushSave();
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
        out.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99;background:var(--paper);color:var(--ink);' +
          'font-size: var(--fs-xs);line-height:1.4;padding: var(--st-sp-2) var(--st-sp-4);word-break:break-all;pointer-events:none;';
        out.textContent = txt;
        document.body.appendChild(out);
      }, 350);
      if (qs.get('entryok') === '1' && S.entry) { ST.svc.entry.accept(S); scheduleSave(); }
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
      /* 就位后指南未看完就杀进程：首月内重开补弹，别让玩法说明永久丢失 */
      else if (!S.over && S.entry && S.entry.accepted && !S._guideSeen &&
               S.stats && S.stats.months === 0) setTimeout(openGuide, 40);
      /* mount 入口链与读档恢复同一入口：最高阻断（审查/突发/择岗/
       * 述职）进游戏即弹，见 popTopBlockingOnEntry。 */
      else popTopBlockingOnEntry(40);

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
        scheduleSave();
        render();
      }

      /* ?done=N 自动办掉前 N 件（验收用）；?ev=模板id 直接展开某件 */
      var dn = parseInt(qs.get('done') || '0', 10);
      if (dn > 0 && ST.view.events) { ST.view.events.autoDone(S, dn); scheduleSave(); render(); }

      /* ?offer=promote|reuse 强制弹择岗浮层（验收用） */
      var of1 = qs.get('offer');
      if (of1 && ST.svc.offers) {
        ST.svc.offers.makePending(S, of1);
        scheduleSave();
        if (qs.get('take') === '1') {
          /* 验收：直接选定第 1 个岗位，把「任免文书 + 年限重算提醒」一屏截全 */
          var rrQa = ST.svc.offers.apply(S, 0);
          scheduleSave();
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
        scheduleSave();
        render();
        openEntry();
      }

      /* ?dept=教体局 强制指定部门并重挂条线（验收条线面板/条线事件用） */
      var deptQ = qs.get('dept');
      if (deptQ && S.post) {
        S.post.deptName = deptQ;
        /* 换部门按新条线重投当月议程，否则还是旧部门的事 */
        S.post.line = ST.svc.inst.lineOf(S);
        if (ST.svc.gen && ST.svc.gen.monthly) ST.svc.gen.monthly(S);
        scheduleSave();
        render();
      }

      /* ?forceReq=1 把当月议程前几件标成必办，验收置灰/必办堵门交互用
       * （旧版改 s.pool decay + deriveOdds 垫片，新核心无此二物）。 */
      if (qs.get('forceReq') === '1' && S.core2 && ST.svc.matterCore) {
        var _mc = ST.svc.matterCore;
        _mc.monthlySupply(S);
        ((S.core2.agenda && S.core2.agenda.matterIds) || []).slice(0, 2)
          .forEach(function (id) {
            var _m = _mc.findMatter(S.core2, id);
            if (_m && !_m.incident) {
              _m.required = true;
              _m.requiredReason = '验收钩子强制必办';
            }
          });
        _mc.monthlySupply(S);
        scheduleSave();
        render();
      }

      /* ?inc=1 强制本月触发一件突发事件（3.5.1 第 2 类），验收通道用 */
      if (qs.get('inc') === '1' && ST.svc.gen && ST.svc.gen.monthly) {
        S.date.m = (ST.svc.gen.incidentMonths(S)[0] || S.date.m);
        ST.svc.gen.monthly(S);
        scheduleSave();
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
        scheduleSave();
        render();
      }

      /* ?proj=1 造一条在建项目挂到 core2.projects 上（验收用）。 */
      if (qs.get('proj') === '1' && core2()) {
        core2().projects.push({ id: 'qa-proj-1', name: '临水大道改造项目',
          status: 'active', progress: 35, quality: 62, support: 58,
          debt: 20, risk: 25, responsibility: 0.7, achievementCredited: 0 });
        scheduleSave();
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
        scheduleSave();
        render();
      }

      /* ?cash=W&illegal=W 给一笔启动资金（验收资产窗口用） */
      if ((qs.get('cash') || qs.get('illegal')) && ST.svc.asset) {
        if (qs.get('cash')) S.money = Math.round(parseFloat(qs.get('cash')) * 10000) || 0;
        if (qs.get('illegal')) ST.svc.asset.addIllegal(S, Math.round(parseFloat(qs.get('illegal')) * 10000) || 0, '验收注入');
        if (qs.get('income')) ST.svc.asset.income(S, Math.round(parseFloat(qs.get('income')) * 10000) || 0);
        scheduleSave();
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
        scheduleSave();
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
        scheduleSave();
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
            scheduleSave();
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
        var all = document.querySelectorAll('#app *, body > .tabbar, body > .fab-main');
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

      /* ?open=save 开浮层；archive|cv 个人页开文书/履历，people|projects 切一方页 */
      var op = qs.get('open');
      if (op === 'save') openSave();
      else if (op === 'archive') { setTab('home'); openDocsSheet(); }
      else if (op === 'cv') { setTab('home'); openCvSheet(); }
      /* ?open=doc&i=N 直接打开第 N 份文书原件（验收用） */
      else if (op === 'doc') {
        var di = parseInt(qs.get('i') || '0', 10);
        var ds = S.docs || [];
        if (ds.length) docViewer(ds[Math.max(0, Math.min(di, ds.length - 1))]);
      }
      else if (op === 'people') { setTab('local'); localSubTab = null; render({ animate: false }); }
      else if (op === 'projects') { setTab('events'); openProjects(); }
      else if (op === 'rest') openRest();
      else if (op === 'family') openFamily();
      else if (op === 'match') openMatch();
      else if (op === 'promo') openPromo();
      else if (op === 'assets') openCashModal();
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
