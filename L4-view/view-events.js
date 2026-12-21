/* ============================================================================
 * L4-view / view-events.js —— 事件屏（8 选 4）
 * ----------------------------------------------------------------------------
 * 设计见 DESIGN-EVENTS.md。三条硬规则：
 *   ① 保留全部 8 件及原始顺序；概览或列表展示
 *   ② 点开 → 全屏详情 → 选完回列表，该卡置灰
 *   ③ 名额满（4 件）后，剩余卡全部置灰
 * M2 起数据来源换成 3.5.5 生成引擎；此处读 ST.content.pitchEvents 的样例。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var V = ST.view = ST.view || {};
  var EV = V.events = {};

  var TIER_NAME = { poor: '差', pass: '合格', good: '良好', great: '优秀' };
  var TIER_CLS = { poor: 't-poor', pass: 't-pass', good: 't-good', great: 't-great' };
  var listFilter = 'all', listDensity = 'overview', listMonth = '';

  function h(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }


  /* 会议票型逐人列表卡（2026-12-20 呈现层）：汇总 chips + 逐人行
   * （头像字/姓名职务/票向徽标/理由），异议在前、支持可折叠。
   * votes: [{name,title,position,reason,isPlayer/me,member}] */
  var VOTE_POS = { support: '赞成', modify: '附条件赞成',
    defer: '主张缓议', reject: '反对' };
  function voteRowEl(v) {
    var isMe = !!(v.isPlayer || v.me);
    var row = h('article', 'vote-row pos-' + (v.position || 'support') +
      (isMe ? ' is-player' : ''));
    var avatar = h('span', 'member-avatar', isMe ? '你' : String(v.name || '?').slice(0, 1));
    avatar.setAttribute('aria-hidden', 'true');
    row.appendChild(avatar);
    var main = h('div', 'vote-main');
    var hd = h('div', 'vote-hd');
    hd.appendChild(h('b', null, isMe ? '你' : (v.name || '—')));
    hd.appendChild(h('span', 'vote-title',
      (v.title || '') + (v.member === false ? ' · 列席' : '')));
    main.appendChild(hd);
    if (v.reason) main.appendChild(h('p', 'vote-reason', v.reason));
    row.appendChild(main);
    row.appendChild(h('span', 'vote-badge pos-' + (v.position || 'support'),
      VOTE_POS[v.position] || v.position || ''));
    return row;
  }
  function voteListEl(votes, opts) {
    opts = opts || {};
    var wrap = h('section', 'vote-list');
    var order = { reject: 0, defer: 1, modify: 2, support: 3 };
    var rows = (votes || []).slice().sort(function (a, b) {
      return (order[a.position] == null ? 9 : order[a.position]) -
        (order[b.position] == null ? 9 : order[b.position]);
    });
    var counts = {};
    rows.forEach(function (v) { counts[v.position] = (counts[v.position] || 0) + 1; });
    var summary = h('div', 'vote-summary');
    summary.appendChild(h('span', 'ui-chip', '共 ' + rows.length + ' 人'));
    ['support', 'modify', 'defer', 'reject'].forEach(function (k) {
      if (counts[k]) summary.appendChild(h('span', 'vote-badge pos-' + k,
        VOTE_POS[k] + ' ' + counts[k]));
    });
    wrap.appendChild(summary);
    var dissent = rows.filter(function (v) { return v.position !== 'support'; });
    var support = rows.filter(function (v) { return v.position === 'support'; });
    dissent.forEach(function (v) { wrap.appendChild(voteRowEl(v)); });
    if (support.length && opts.foldSupport && dissent.length) {
      var det = h('details', 'ui-fold');
      det.appendChild(h('summary', null, '赞成意见 ' + support.length + ' 人 ›'));
      support.forEach(function (v) { det.appendChild(voteRowEl(v)); });
      wrap.appendChild(det);
    } else {
      support.forEach(function (v) { wrap.appendChild(voteRowEl(v)); });
    }
    return wrap;
  }

  EV.SLOTS = 4;

  /* 每月固定办 4 件是硬规则，必办也照常占名额（用户 m06307 纠正）。
   * 必办未办完时把普通事件置灰，只是为了让必办优先，而不是让必办不占名额。
   * 例外：突发事件（3.5.1 第 2 类）不占日常事务名额 → noSlot 的那条不计入。 */
  function doneCount(s) {
    return ((s.monthEvents && s.monthEvents.done) || []).filter(function (r) {
      return !r.noSlot;
    }).length;
  }
  /* 当月名额由 EV.SLOTS 决定；休假恢复（运动/修养/疗养）不占用或削减名额
   * （2026-11-12 移除「请假一周」，恢复途径改为每月限次，不再动名额）。 */
  function slotMax(s) {
    return (s.monthEvents && s.monthEvents.slotN) || EV.SLOTS;
  }
  function slotsLeft(s) { return Math.max(0, slotMax(s) - doneCount(s)); }
  /* 未亲办件数（不含简报/突发）：进下月时自动交办/暂缓的件数（2026-12-21 节奏）。 */
  function pendingCount(s) {
    return ST.svc.gen.instances(s).filter(function (ev) {
      return ev.inbox && !ev.incident && !isDone(s, ev.uid);
    }).length;
  }
  /* 派生负面事件：强制办，但不占那 4 件自选名额。
   * 两个关键口径（修「必办都办了却还显示先办必办事项」的死锁）：
   *   ① 只数**派生必办**（!ev.incident）——突发事件也是 required，但它走横幅/弹窗通道、
   *      由 incidentPending 单独管，显示口径是「先处置突发事件」。若在这里把它也算进
   *      requiredLeft，就会在「突发不在横幅队列、又建不出卡片」时落到
   *      「先办必办事项」这条锁上，而屏幕上既没那张卡也没那条横幅 → 无处可解。
   *   ② 只数**能真正渲染成卡片的实例**（G.instances），而不是 me.items 里的原始条目。
   *      否则某条必办在当前存档状态下建不出实例（模板缺失/槽位填不出）时，它不上台面、
   *      玩家点不到，requiredLeft 却仍算它未办 → 其余事件永远锁死。
   * 以「可渲染的派生必办」为准后，这把锁只可能卡在玩家看得见、点得到的卡上，永不软锁。 */
  function requiredLeft(s) {
    var me = s.monthEvents; if (!me || !me.items) return 0;
    var n = 0;
    ST.svc.gen.instances(s).forEach(function (ev) {
      if (ev.required && !ev.incident && !isDone(s, ev.uid)) n++;
    });
    return n;
  }
  function isDone(s, uid) {
    return !!(s.monthEvents && s.monthEvents.done || []).some(function (r) {
      return (r.uid || r.id) === uid;
    });
  }
  /* 剩余事项是否已无一件能亲办（真机问题 2026-12-21）：注意力为 0，或只剩
   * 1 点而余下全是耗 2 点的大事时，亲办选项全禁用，玩家只能走不耗注意力的
   * 处置（转交/暂缓/退回）。主 CTA 与待办提示据此改文案，别再只说「还需
   * X 件」让玩家对着一排灰选项猜。口径：有必办时只看必办（其余事项被锁，
   * 哪怕亲办得起也点不了）；简报阅知耗 0 点、亲办选项可用，不算此列。
   * 返回 { count, attention } 或 null（还有能亲办的 / 无待办 / 注意力未知）。 */
  function dispositionOnly(s) {
    var me = s && s.monthEvents;
    if (!me || !me.items || me.attentionRemaining == null) return null;
    var left = slotsLeft(s), reqN = requiredLeft(s);
    if (left <= 0 && reqN <= 0) return null;
    var pool = ST.svc.gen.instances(s).filter(function (ev) {
      return !ev.incident && !isDone(s, ev.uid) && (reqN <= 0 || ev.required);
    });
    if (!pool.length) return null;
    var canPersonal = pool.some(function (ev) {
      return (ev.opts || []).some(function (o) {
        return o.personal && o.available !== false;
      });
    });
    if (canPersonal) return null;
    return { count: Math.max(left, reqN), attention: me.attentionRemaining };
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
  /* 当月是否有「未处置」的突发事件：与必办同理，未处置则阻断本月其余事务与进月 */
  function incidentPending(s) {
    return incidentList(s).length > 0;
  }

  /* 来源标签：内容层只定义一次（template.SOURCE_META），视图这里取兜底 */
  function srcMeta(k) {
    var M = (ST.svc.template && ST.svc.template.SOURCE_META)
      || (ST.content && ST.content.eventSources) || {};
    return M[k] || { name: k, cls: '' };
  }
  /* 标签具体化（真机截图 2026-12-21）：「本线事务」是框架词泄漏。
   * 简报标题已明说运行简报，不再挂标签（返回 null）；本部门事项用
   * 真实机关名（民政局事务/县委事务…），取不到才兜底「本部门事务」。 */
  function srcLabel(s, ev) {
    var meta = srcMeta(ev.source);
    if (ev.briefing) return null;
    if (ev.source === 'own') {
      var dept = String((s && s.post && s.post.deptName) || '').trim();
      /* 机关全称过长时去地名前缀（临湖市人力资源和社会保障局→
       * 人力资源和社会保障局），不硬切出省略号残名。 */
      if (dept.length > 10) {
        var stripped = dept.replace(/^.{2,5}?(市|县|省|区)/, '');
        dept = stripped.length >= 4 ? stripped : dept.slice(-9);
      }
      return { name: dept ? dept + '事务' : '本部门事务', cls: meta.cls };
    }
    return meta;
  }

  /* ---------------- 精力指示（2026-12-21 wang 茫然感） ----------------
   * 原头部只报「注意力 0/2」+ 已处置圆点，玩家没意识到精力概念，
   * 一件大事耗完才发现后面全不能选。现顶部先说人话：本月能亲自办
   * 几件 + 精力格子（办一件扣一格看得见），大事顶两件明说。 */
  function energyLeft(s) {
    return (s.monthEvents && s.monthEvents.attentionRemaining != null)
      ? s.monthEvents.attentionRemaining : null;
  }
  function slotsBar(s) {
    var bar = h('div', 'ev-slots');
    var left = h('div', 'ev-slots-txt');
    var n = doneCount(s);
    var budget = s.monthEvents && s.monthEvents.attentionBudget;
    var attnLeft = energyLeft(s);
    if (budget != null && attnLeft != null) {
      var headline = attnLeft <= 0
        ? '本月精力已用完'
        : '本月还能亲自办 ' + attnLeft + ' 件普通事';
      left.appendChild(h('b', null, headline));
      left.appendChild(h('div', 'ev-energy-note',
        attnLeft <= 0
          ? '余下的事不用逐件点：进下月时会自动交办或暂缓，也可以点开改处置。'
          : '普通事耗 1 格精力，大事耗 2 格（一件顶两件）。精力用完后，余下的会自动交办或暂缓。'));
    } else {
      left.appendChild(h('b', null, '本月待办'));
    }
    left.appendChild(h('div', 'muted ev-done-note', '已处置 ' + n + ' / ' + slotMax(s) + ' 件'));
    var mt = s.monthEvents && s.monthEvents.themeId &&
      ST.content && ST.content.corpus && ST.content.corpus.monthThemes ?
      ST.content.corpus.monthThemes[s.monthEvents.themeId] : null;
    if (mt && mt.note) left.appendChild(h('div', 'muted', mt.note));
    bar.appendChild(left);
    if (budget != null && attnLeft != null) {
      var pips = h('div', 'ev-energy');
      pips.setAttribute('role', 'img');
      pips.setAttribute('aria-label', '精力还剩 ' + attnLeft + ' 格，共 ' + budget + ' 格');
      for (var i = 0; i < budget; i++) {
        var pip = h('i', i < attnLeft ? 'on' : 'off');
        pip.setAttribute('aria-hidden', 'true');
        pip.setAttribute('title', i < attnLeft ? '精力' : '已用');
        pips.appendChild(pip);
      }
      var wrap = h('div', 'ev-energy-wrap');
      wrap.appendChild(h('span', 'ev-energy-label', '精力'));
      wrap.appendChild(pips);
      bar.appendChild(wrap);
    }
    return bar;
  }

  /* ---------------- 单张卡 ---------------- */
  /* 排序权重（用户 m05689 ⑦）：必办 > 紧急 > 易恶化 > 日常
   * 用户 2026-11-10：办完的卡**不再沉底**——原来 return 90 会让每次办结后
   * 整个网格重排、卡片跳位，观感就是「选完刷新了一下」。现在办完就原地变灰，
   * 位置不动；进入下月重新投放时才按新事件重新排序。 */
  function sortRank(s, ev) {
    if (ev.incident) return 0;                              /* 突发事件最先（3.5.1） */
    if (ev.required || ev.source === 'key') return 0;
    if (ev.urgency >= 85) return 1;  /* core2 urgency 0-100 量纲 */
    if (ev.urgency >= 70) return 2;
    if ((ev.priority || 0) >= 2) return 2;                  /* 头等重要的事排在易恶化之前 */
    if (ev.decay || (ev.decayLvl || 0) >= 1) return 3;
    return 4;
  }
  function sortEvents(s, arr) {
    return arr.map(function (ev, i) { return { ev: ev, r: sortRank(s, ev), i: i }; })
      .sort(function (a, b) { return (a.r - b.r) || (a.i - b.i); })
      .map(function (x) { return x.ev; });
  }

  /* 属性标签徽章（用户 2026-11-11 扩容）：
   *   紧急度 2「急」/ 1「催」；重要度 2「头等」/ 1「重点」（source key 已有重点
   *   徽章，不重复出）；易恶化沿用旧徽章。列表卡与详情弹窗共用。
   *   done（2026-11-18 用户反馈）：已办结的事不再显示「恶化中/濒临恶化/易恶化」
   *   ——事都处理完了，不存在「还剩几个月恶化」。 */
  function attrBadges(ev, done) {
    var out = [];
    if (ev.urgency >= 85) out.push(['evc-urg', '急']);
    else if (ev.urgency >= 70) out.push(['evc-urg soft', '催']);
    if (ev.source !== 'key') {
      if ((ev.priority || 0) >= 2) out.push(['evc-pri top', '头等']);
      else if ((ev.priority || 0) === 1) out.push(['evc-pri', '重点']);
    }
    if (!done) {
      if (ev.escProg != null && (ev.escProg || 0) > 0) {
        /* 搁置恶化进度（2026-11-17）：实例上带 escProg/escAt（generate.instances 注入），
         * 徽章随拖沓月数实时变化，不再只有静态的「易恶化」。 */
        var at2 = ev.escAt || '?';
        out.push(['evc-decay', (ev.escProg >= at2 ? '濒临恶化' : '恶化中') + '·' + ev.escProg + '/' + at2 + '月']);
      } else if (ev.decay || (ev.decayLvl || 0) >= 1) out.push(['evc-decay', '易恶化']);
    }
    return out;
  }

  /* 项目链进度盒（2026-11-18 用户建议「红绿灯制」）：
   *   阶段灯一排——已完成的阶段绿灯、当前阶段红灯（呼吸提示）、未到的阶段灰圈；
   *   下面保留全程进度条与阶段文案；上一阶段的选择把链带进哪条线
   *   （稳妥线/冒进线）直接亮在灯排右侧，让「选项→分支」看得见。
   *   列表卡与详情弹窗共用。 */
  function chainBox(ev) {
    var box = h('div', 'evc-prog');
    var row = h('div', 'evc-lights');
    var total = ev.stageTotal || 4, cur = ev.stageNo || 1, i;
    for (i = 1; i <= total; i++) {
      row.appendChild(h('i', 'evc-lamp' +
        (i < cur ? ' done' : i === cur ? ' cur' : ' todo')));
      if (i < total) row.appendChild(h('i', 'evc-lamp-line' + (i < cur ? ' done' : '')));
    }
    if (ev.sideTag) {
      row.appendChild(h('span', 'evc-side ' + (ev.sideTag === '稳妥线' ? 'good' : 'bad'), ev.sideTag));
    }
    box.appendChild(row);
    var prBar = h('div', 'evc-prog-bar');
    var prFill = h('i');
    prFill.style.width = Math.max(2, Math.min(100, ev.projPct || 0)) + '%';
    prBar.appendChild(prFill);
    box.appendChild(prBar);
    box.appendChild(h('div', 'evc-prog-t',
      '重点项目 · ' + (ev.stageName || '') + '　' + (ev.progText || '')));
    return box;
  }

  function eventCard(s, ev, onOpen) {
    var done = isDone(s, ev.uid);
    /* 硬必办＝派生/恶化事件（3.5.12）：必须先办，未办完时普通事件置灰；
     * 但必办照常占本月 3 件名额（用户 m06307 纠正）。重点事项（source==='key'）
     * 只是描金标签＋排序靠前，仍属普通事件，必办未清时一并置灰。 */
    var isHard = !!ev.required;
    var isInc = !!ev.incident;
    var isKey = !isHard && ev.source === 'key';
    /* 月度节奏（2026-12-21）：必办/名额不再锁其余事项——玩家自选亲办
     * 哪件，余下进下月自动交办/暂缓。只有突发/审查/择岗仍阻断。 */
    var waitInc = !isHard && incidentPending(s);
    var waitReview = !!s.pendingReview;
    var waitOffer = !isHard && !!(s && s.pendingOffer);
    var locked = !done && (waitInc || waitOffer || waitReview);
    var src = srcLabel(s, ev);
    /* 卡面代价（2026-12-21）：点开前就知道耗几格精力；精力不够的卡
     * 面置灰并明说去向，不再点进去才发现选项全禁用。 */
    var cost = ev.briefing ? 0 : (ev.attentionCost == null ? 1 : ev.attentionCost);
    var attnLeft = energyLeft(s);
    var noEnergy = !done && cost > 0 && attnLeft != null && attnLeft < cost;

    var card = h('div', 'evc ' + (done ? 'evc-done' : '') + (locked ? ' evc-locked' : '') +
      (noEnergy && !locked ? ' evc-noenergy' : '') +
      (isHard || isKey || isInc ? ' evc-key' : ''));
    card.setAttribute('data-event', ev.uid);
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', ev.title + (done ? '，查看已办回执' : locked ? '，暂不可办理' : '，查看并办理'));
    card.setAttribute('aria-disabled', locked ? 'true' : 'false');
    card.tabIndex = 0;

    var top = h('div', 'evc-top');
    if (src) top.appendChild(h('span', 'evc-src ' + src.cls, src.name));
    /* 「必办」只给真正占名额、不办就过不去的派生事项（3.5.12）。
     * 重点事项（source==='key'）是可以拖的 —— 拖的代价在人脉上，不是不让你推月。
     * 原来这里把 key 也标成「必办」，但系统并不拦，标签就在替玩家做判断（2026-11-08 改）。
     * 突发(incident)不进列表卡（EV.card 已过滤），此处不再为其输出标签。 */
    if (isHard) top.appendChild(h('span', 'evc-urg key', '必办'));
    else if (isKey) top.appendChild(h('span', 'evc-urg', '重点'));
    attrBadges(ev, done).slice(0, 1).forEach(function (b) { /* 密度治理：属性徽标至多一枚 */
      if (isKey && b[0].indexOf('evc-pri') >= 0) return;   /* key 源已有「重点」徽章 */
      top.appendChild(h('span', b[0], b[1]));
    });
    if (!done) {
      top.appendChild(h('span', 'evc-cost' + (cost >= 2 ? ' major' : ''),
        ev.briefing ? '阅知 · 不耗精力'
          : cost >= 2 ? '大事 · 亲自办耗精力 ' + cost
          : '亲自办耗精力 ' + cost));
    }
    card.appendChild(top);

    card.appendChild(h('div', 'evc-title', ev.title));
    card.appendChild(h('div', 'evc-sum', ev.body));

    /* 重点项目（3.5.17）：链节点卡上给出阶段红绿灯与进度，让玩家看见这一节走到了哪 */
    if (ev.chain) card.appendChild(chainBox(ev));

    var ft = h('div', 'evc-ft');
    if (done) {
      var rec = (s.monthEvents.done || []).filter(function (r) { return (r.uid || r.id) === ev.uid; })[0] || {};
      var status = receiptStatus(rec);
      ft.appendChild(h('span', 'evc-done-tag', status + ' · 回执 ›'));
      card.setAttribute('aria-label', ev.title + '，' + status + '，查看回执');
      if (rec.caseId) {
        var result = h('div', 'evc-result', rec.outcome || '');
        result.style.cssText = 'font-size: var(--fs-sm);line-height:1.6;margin-top: var(--st-sp-8);color:var(--ink-2);';
        card.appendChild(result);
      }
    } else if (noEnergy && !locked) {
      ft.appendChild(h('span', 'evc-noenergy-tag', '精力不足 · 将自动交办/暂缓 ›'));
    } else if (waitReview) {
      ft.appendChild(h('span', 'evc-lock-tag', '先处理组织审查'));
    } else if (waitInc) {
      ft.appendChild(h('span', 'evc-lock-tag', '先处置突发事件'));
    } else if (waitOffer) {
      ft.appendChild(h('span', 'evc-lock-tag', '先完成择岗'));
    } else {
      ft.appendChild(h('span', 'evc-go', '办理 ›'));
    }
    if (locked) card.setAttribute('aria-label', ev.title + '，暂不可办理：' + ft.textContent);
    card.appendChild(ft);

    function open() {
      if (locked) {
        if (V.ui) V.ui.notice('暂不可办理：' + ft.textContent + '。先处理上面那件，这件会自动解锁。');
        return;
      }
      if (done) openReceipt(s, ev);
      else if (s.over) openEndingSheet(s);
      else onOpen(ev);
    }
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
    card.addEventListener('click', open);
    return card;
  }

  /* ---------------- 统一弹窗（共享 DOM 契约） ----------------
   * 本文件私有：输出与 app.js 相同的 .cfg-panel / .cfg-sheet 骨架，
   * 视觉侧写一套 CSS 即可覆盖双端所有弹窗，不依赖 app.js 的 sheet 工厂。
   * md-dialog 换装（用户 2026-12-15 授权，与 app.js sheet() 同款）：宿主
   * h('div','cfg-panel') + type=modal，遮罩、焦点陷阱与 Esc 由官方
   * 组件自带；.cfg-sheet 作内容壳（slot="content"），样式契约不变。
   * 同一时刻本模块只保留一个浮层（新开替换旧开），不与自身叠加，
   * 连同 app.js 的浮层合计不超过 2 层。
   * 关闭：✕ 走本模块 closeSheet；点遮罩 / Esc 由官方派发宿主 cancel（可
   * 取消）或 closed，两条路都汇到 closeSheet（幂等）。app.js 统一工厂按
   * .cfg-panel[data-level] 取最顶层并触发其中 .st-x.click()，本模块浮层带
   * data-level 且 .st-x 绑定 closeSheet，仍可被覆盖。 */
  var activeMask = null;
  var lastFocus = null;

  /* closeSheet 容忍「浮层已被外部移除」：先置空 activeMask，再用 parentNode
   * 守卫，避免 app.js 先关掉后本模块再关时抛错或留下状态残留；
   * cancel/closed 重复触发时 activeMask 已空，直接空转返回（幂等）。 */
  function closeSheet() {
    var m = activeMask;
    activeMask = null;
    if (!m || !m.parentNode) return;
    /* 焦点还原（§12.8）：关闭后把焦点还给打开前的元素（若仍在文档内）。 */
    var restore = lastFocus;
    lastFocus = null;
    /* md-dialog：先走官方关闭（退出 top layer、还焦点），再移除宿主 */
    if (m.parentNode) m.parentNode.removeChild(m);
    if (V.ui) V.ui.restoreFocus(restore);
  }

  /* opt: { level:'L4', title:'…', foot:function(footEl){} 可选 }
   * segs: [{ key:'desc', tab:'事务描述', build:function(paneEl){} }, …]
   * 每段一个 .st-pane，一屏读完一段；.on 标记当前激活段。 */
  function openSheet(opt, segs) {
    closeSheet();  /* 不自我叠加：新弹窗替换本模块旧弹窗 */
    lastFocus = document.activeElement;  /* 记录打开前焦点，供 closeSheet 还原 */
    /* md-dialog 换装（与 app.js sheet() 同款）：宿主带 .cfg-panel 类名维持查询契约
     * （app.js sheetEscHandler / ui.js 都按它找），遮罩、焦点陷阱与 Esc 由官方组件自带。 */
    var mask = h('div', 'cfg-panel');
    var sheet = h('div', 'cfg-sheet');
    if (opt.className) sheet.classList.add(opt.className);
    /* data-level：按当前 app.js 统一工厂实现，.cfg-panel 与 .cfg-sheet 都带
     * （sheet() 两处 setAttribute、sheetEscHandler 用 .cfg-panel[data-level] 取最顶层）；
     * 两处都挂可同时兼容带属性 / 不带属性的 .cfg-panel 选择器。 */
    var level = opt.level || 'L4';
    sheet.setAttribute('data-level', level);
    mask.setAttribute('data-level', level);

    var head = h('div', 'st-head');
    var title = h('div', 'st-title', opt.title || '');
    title.id = 'ev-detail-title';
    head.appendChild(title);
    /* 关闭：官方 md-icon-button（与 app.js 的 .st-x 同款），图标走 md-icon。
     * 保留 .st-x 类名 —— Escape 单点处理、焦点还原都按它找。 */
    var x = h('button', 'st-x');
    x.setAttribute('aria-label', '关闭');
    var xic = h('span','ic');
    xic.innerHTML = V.ico('close');
    x.appendChild(xic);
    head.appendChild(x);
    sheet.appendChild(head);

    var tabs = h('div', 'st-tabs');
    var panes = h('div', 'st-panes');
    var tabBtns = [], paneEls = [];

    function activate(idx) {
      tabBtns.forEach(function (b, j) {
        if (j === idx) b.classList.add('on'); else b.classList.remove('on');
        b.active = (j === idx);
        b.setAttribute('aria-selected', j === idx ? 'true' : 'false');
      });
      paneEls.forEach(function (p, j) {
        if (j === idx) p.classList.add('on'); else p.classList.remove('on');
      });
    }

    segs.forEach(function (seg, idx) {
      /* 事件弹窗页签：官方 md-primary-tab（指示条与选中态自带）。 */
      var t = h('button', 'st-tab' + (idx === 0 ? ' on' : ''), seg.tab);
      t.active = (idx === 0);
      t.setAttribute('data-pane', seg.key);
      t.addEventListener('click', function () { activate(idx); });
      tabs.appendChild(t);
      tabBtns.push(t);

      var p = h('section', 'st-pane' + (idx === 0 ? ' on' : ''));
      p.setAttribute('data-pane', seg.key);
      if (seg.build) seg.build(p);
      panes.appendChild(p);
      paneEls.push(p);
    });
    /* 单段弹窗不渲染页签（用户 2026-11-09：事件弹窗=上面内容、下面选项，一屏读完） */
    if (segs.length > 1) sheet.appendChild(tabs);
    sheet.appendChild(panes);

    if (opt.foot) {
      var foot = h('div', 'st-foot');
      opt.foot(foot);
      sheet.appendChild(foot);
    }

    x.addEventListener('click', closeSheet);
    /* 点遮罩：官方派发宿主 cancel（可取消）；Esc 走内部 dialog 的 cancel 由组件自关，
     * 完成后派发宿主 closed——两条路都汇到 closeSheet（幂等）。 */
    mask.addEventListener('click', function (ev) { if (ev.target === mask) closeSheet(); });

    mask.appendChild(sheet);
    document.body.appendChild(mask);
    activeMask = mask;
    /* 实底遮罩，瞬时出现，无淡入（真机重影） */
    if (V.ui) V.ui.dialog(mask);
    return mask;
  }

  /* 「影响预告 / 后果提示」已整体移除（用户 2026-11-09）：怎么选是玩家自己决定，
   * UI 不预告哪个选项更优；增减直接反映在个人维度与地方/部门面板上。 */

  /* 结算被挡时的提示文案：与列表卡的锁定口径（eventCard 的 waitReq/waitInc/
   * waitOffer/waitReview/noSlot）保持一致，按阻断优先级取第一条。 */
  function blockedNotice(s) {
    if (s.pendingReview) return '先处理组织审查，才能办理其他事项';
    if (incidentPending(s)) return '先处置突发事件，才能办理其他事项';
    if (requiredLeft(s) > 0) return '先办完必办事项，才能办理其他事项';
    if (s.pendingOffer) return '先完成择岗，才能办理其他事项';
    return '这一项暂时办不了，请稍后再试';
  }

  /* ---------------- 详情层 ---------------- */
  /* A receipt reads the settled record only; it never resolves or saves an event. */
  function receiptStatus(rec) {
    if (rec.authority === 'proposed') return '已交主管';
    if (rec.factResult && rec.factResult.status === 'pending') return '还有后续';
    return '已办';
  }
  function openReceipt(s, ev) {
    var rec = (s.monthEvents.done || []).filter(function (r) {
      return (r.uid || r.id) === ev.uid;
    })[0];
    if (!rec) return;
    openSheet({
      level: 'L4', title: ev.title,
      foot: function (foot) { foot.appendChild(h('span', 'muted', '回顾这次处理')); }
    }, [{ key: 'receipt', tab: '', build: function (pane) {
      pane.appendChild(h('div', 'receipt-state', receiptStatus(rec)));
      pane.appendChild(h('h2', 'receipt-label',
        '当时选择' + (rec.disposition ? '（处置）' : rec.meetingVotes ? '（会议表决）' : '（亲自办）')));
      pane.appendChild(h('div', 'ev-detail-body', rec.text || '此存档未记录选择文本。'));
      pane.appendChild(h('h2', 'receipt-label', '办理结果'));
      pane.appendChild(h('div', 'ev-detail-body', rec.outcome || '此存档未记录结果文本。'));
      var decision = rec.caseId && ST.svc.decision.find(s,rec.caseId);
      if (decision && decision.meeting) meetingRecord(pane,decision);
      /* 会议票型呈现（审计残余7）：core2 班子会议逐成员票向。 */
      if (rec.meetingVotes && rec.meetingVotes.length) {
        pane.appendChild(h('h2', 'receipt-label',
          (rec.meetingName || '会议') + '票向'));
        pane.appendChild(voteListEl(rec.meetingVotes, { foldSupport: true }));
      }
      var effects = rec.effects;
      if (!effects) {
        pane.appendChild(h('div', 'receipt-note', '此存档未记录逐项变化。'));
        return;
      }
      var labels = { health: '健康', sub: '僚属', net: '人脉', rep: '口碑', risk: '风险', pol: '政绩' };
      var changes = h('dl', 'receipt-changes');
      Object.keys(labels).forEach(function (k) {
        var n = effects.attrs && effects.attrs[k];
        if (typeof n !== 'number' || !n) return;
        var row = h('div');
        row.appendChild(h('dt', null, labels[k]));
        row.appendChild(h('dd', null, (n > 0 ? '+' : '') + Math.round(n * 100) / 100));
        changes.appendChild(row);
      });
      if (typeof effects.cash === 'number' && effects.cash) {
        var cash = h('div');
        cash.appendChild(h('dt', null, '现金'));
        cash.appendChild(h('dd', null, (effects.cash > 0 ? '+' : '') + effects.cash + ' 元'));
        changes.appendChild(cash);
      }
      pane.appendChild(h('h2', 'receipt-label', '本次结算变化'));
      if (changes.children.length) pane.appendChild(changes);
      else pane.appendChild(h('div', 'receipt-note',
        '五本账变动见个人页流水（每笔可追溯到事项）。'));
    } }]);
  }
  EV.focusPending = function () {
    var filter = document.querySelector('.ev-filter[data-filter="todo"]');
    if (filter) filter.click();
    var first = document.querySelector('.evc:not(.evc-done)[aria-disabled="false"]');
    if (first) { first.focus(); first.scrollIntoView({ block: 'nearest' }); }
  };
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

  function meetingRecord(pane,c) {
    var m = c.meeting, C = ST.cfg.meetings;
    pane.appendChild(h('h2','receipt-label','会议决议与落实'));
    m.sessions.forEach(function (v) {
      var section = h('section','meeting-session');
      section.appendChild(h('h3',null,v.name + ' · ' + C.results[v.result]));
      section.appendChild(h('p','muted',v.rule + ' · 本人' + v.access.label));
      section.appendChild(voteListEl(v.members, { foldSupport: true }));
      section.appendChild(h('p','receipt-note',v.note));
      pane.appendChild(section);
    });
    (m.tasks || []).forEach(function (t) {
      var date = ST.svc.meeting.date(t.dueAt), y = date.y, month = date.m;
      pane.appendChild(h('p','meeting-task',t.unit + '：' + t.responsibility +
        ' · 第' + y + '年' + month + '月复报 · ' + t.range + ' · ' + t.status));
    });
    var duties = {direction:'统筹方向',coordination:'协调接口',supervision:'督办落实',
      decision:'审定行政方案',resources:'安排资源',execution:'组织执行',proposal:'论证拟案'};
    pane.appendChild(h('p','receipt-note','你负责：' + Object.keys(m.responsibility).map(function (k) { return duties[k]; }).join('、')));
    pane.appendChild(h('p','receipt-note',m.credit ? '落实结果已确认，政绩 +' + m.credit.pol.toFixed(2) + '；兼任多个职务只计一次。' :
      '决议通过后，按实际落实结果计入政绩。'));
    if (m.rounds.length > 1) pane.appendChild(h('p','muted','原议题已研究 ' + m.rounds.length + ' 轮，历史决议保留。'));
    (m.supplements || []).forEach(function (r) {
      pane.appendChild(h('p','receipt-note',r.status === 'waiting' ? '补证与有权机关复核：等待书面回复，未获实施授权。' : r.reply));
    });
  }
  function openMeeting(s,ev,index,onChanged,c) {
    var C = ST.cfg.meetings, action = {approach:'original'}, opt = ev.opts[index];
    var item = c ? {} : s.monthEvents.items.filter(function (it) { return it.uid === ev.uid; })[0];
    function draw() {
      var preview = ST.svc.meeting.preview(s,item,ev,opt,Object.assign({},action,c ? {except:c.id} : {}));
      if (!preview) return;
      openSheet({level:'L4',className:'ev-meeting-sheet',title:ev.title + ' · 会议审议',foot:function (foot) {
        foot.appendChild(h('span','muted',c ? '重新审议，不另占名额' :
          '这件事只占一个名额'));
        var back = h('button','ev-skip','换个方案');
        back.addEventListener('click',function () {
          if (c) openMeetingRevision(s,c,onChanged); else openDetail(s,ev,onChanged);
        });
        foot.appendChild(back);
      }},[{key:'meeting',tab:'',build:function (pane) {
        pane.appendChild(h('h2','receipt-label','你的提案'));
        pane.appendChild(h('p','ev-detail-body',opt.text));
        /* 拟稿线索（第三波）：审议类事务进会前，承办端材料成色只给线索不给真值。 */
        if (preview.draft && preview.draft.clue)
          pane.appendChild(h('p','muted','拟稿线索：' + preview.draft.clue));
        var preparation = h('div','meeting-actions');
        Object.keys(C.approaches).forEach(function (key) {
          /* 拟稿思路是单选一组：官方 md-filter-chip（选中态由组件自带勾选图标与配色）。 */
          var b = h('button','meeting-choice',C.approaches[key]);
          b.selected = action.approach === key;
          b.addEventListener('click',function () { action.approach = key; draw(); });
          preparation.appendChild(b);
        });
        pane.appendChild(preparation);
        pane.appendChild(h('p','receipt-note','会议审议不能替代审批；缩小本期范围后，余项另作安排。'));
        preview.sessions.forEach(function (v) {
          var section = h('section','meeting-session');
          section.appendChild(h('h2','receipt-label',v.name));
          section.appendChild(h('p','muted',v.rule + ' · 本人' + v.access.label));
          var members = v.members.filter(function (r) { return !r.me; });
          section.appendChild(voteListEl(members, { foldSupport: true }));
          section.appendChild(h('p','receipt-note',v.note));
          pane.appendChild(section);
        });
        var voting = preview.sessions.some(function (v) { return v.access.vote; });
        var govChair = preview.sessions.some(function (v) { return v.type === 'gov' && v.access.chair; });
        pane.appendChild(h('h2','receipt-label',govChair ? '听取意见后作出决定' :
          voting ? '你的表态' : '提交建议'));
        var choices = h('div','ev-detail-opts');
        (voting || govChair ? ['support','modify','defer','reject'] : ['support']).forEach(function (position) {
          var text = govChair ? ({support:'通过原方案',modify:'修改后通过',defer:'暂缓决定',reject:'不采用该方案'}[position]) :
            voting ? ({support:'赞成原方案',modify:'建议修改',defer:'建议暂缓',reject:'反对该方案'}[position]) : '提交建议，由会议审议';
          var b = h('button','opt-btn');
          b.setAttribute('type','button');
          b.setAttribute('role','button');
          b.appendChild(h('span','t',text));
          b.addEventListener('click',function () {
            var request = {approach:action.approach,position:position};
            if (govChair) request.final = {support:'adopt',modify:'modify',defer:'defer',reject:'reject'}[position];
            var rec = c ? ST.svc.decision.reviewMeeting(s,c.id,index,request) :
              ST.svc.gen.resolve(s,ev.uid,index,request);
            if (!rec) { if (V.ui) V.ui.notice('本议题当前不能提交，请返回事务列表核对。'); return; }
            closeSheet(); onChanged && onChanged();
            var result = c || ST.svc.decision.find(s,rec.caseId);
            if (result) openSheet({level:'L4',title:'会议决议 · ' + ev.title,foot:function (foot) {
              var done = h('button','ev-skip','返回事务列表');
              done.addEventListener('click',closeSheet); foot.appendChild(done);
            }},[{key:'result',tab:'',build:function (p) {
              p.appendChild(h('p','ev-detail-body',result.history[result.history.length - 1].text));
              meetingRecord(p,result);
            }}]);
          });
          choices.appendChild(b);
        });
        pane.appendChild(choices);
      }}]);
    }
    draw();
  }
  function openMeetingRevision(s,c,onChanged) {
    openSheet({level:'L4',title:c.title + ' · 修订重议'},[{key:'revision',tab:'',build:function (pane) {
      pane.appendChild(h('p','ev-detail-body',c.history[c.history.length - 1].text));
      var pending = (c.meeting.supplements || []).some(function (r) { return r.status === 'waiting'; });
      if (Object.keys(c.meeting.proposal.ins.values.caseFacts || {}).length) {
        /* 补证是一个动作（可禁用）：官方 md-outlined-button。 */
        var supplement = h('button','meeting-choice',pending ? '补证与权限复核中，等待回复' : '组织补证，申请专业与权限复核');
        supplement.disabled = pending;
        supplement.addEventListener('click',function () {
          if (ST.svc.decision.supplementMeeting(s,c.id)) {
            onChanged && onChanged(); openMeetingRevision(s,c,onChanged);
          }
        });
        pane.appendChild(supplement);
        pane.appendChild(h('p','receipt-note','补证申请不另占原议题名额。原始材料、专业意见和有权机关回复到齐后，仍须重新审议；会议不代法定审批。'));
      }
      /* 重议选项与事件选项同构：md-list-item type="button"（多行文本、自带 ripple 与焦点环）。 */
      var revOpts = h('div','ev-detail-opts');
      c.meeting.proposal.ins.opts.forEach(function (o,i) {
        var b = h('button','opt-btn');
        b.setAttribute('type','button');
        b.setAttribute('role','button');
        b.appendChild(h('span','t',o.text));
        b.addEventListener('click',function () { openMeeting(s,c.meeting.proposal.ins,i,onChanged,c); });
        revOpts.appendChild(b);
      });
      pane.appendChild(revOpts);
    }}]);
  }

  function openDetail(s, ev, onChanged) {
    /* 局终拦截（用户 2026-11-11）：结束后点击任何事件一律弹结局评语，
     * 不再进处置弹窗——可关闭、可再来一局（走重开接口）。 */
    if (s && s.over) { openEndingSheet(s); return; }
    var src = srcLabel(s, ev);

    /* 段一「事务描述」：来源 / 急件 / 联动 / 协办 / 正文 / 项目进度，一屏一段 */
    function buildDesc(pane) {
      var tags = h('div', 'ev-detail-tags');
      if (src) tags.appendChild(h('span', 'evc-src ' + src.cls, src.name));
      attrBadges(ev, false).forEach(function (b) {
        if (ev.source === 'key' && b[0].indexOf('evc-pri') >= 0) return;
        tags.appendChild(h('span', b[0], b[1]));
      });
      /* 联动环（3.5.16）：链名 + 协办机关徽章，让玩家看出这件事不是孤立的 */
      if (ev.linkName) tags.appendChild(h('span', 'evc-src src-cross', '联动·' + ev.linkName));
      if (ev.assists && ev.assists.length) {
        tags.appendChild(h('span', 'evc-urg', '协办：' + ev.assists.join('·')));
      }
      var question = h('div','ev-question');
      question.appendChild(tags);
      /* 卡顶状态行（2026-12-14 用户纠偏：后续卡先给一句当前卡点，
       * 材料到位几项、催了几轮，一眼可读；前情往下折叠。） */
      if (ev.follow && ev.caseReview) {
        var cr = ev.caseReview;
        question.appendChild(h('p', 'ev-status-line',
          '材料 ' + cr.supplied + '/' + cr.total + ' 已到 · 已催 ' + (cr.ring - 1) + ' 轮' +
          (cr.bossPush ? ' · 负责人已过问' : '')));
      }
      var main = [], supporting = [], history = [];
      String(ev.body || '').split('\n').forEach(function (line) {
        if (/^(?:依据|边界|职责)：/.test(line)) supporting.push(line);
        /* 前情行（上情/当时选择/原事项记录/上一环/业务接续）默认折叠：
         * 它们是已经发生过的事，不该占正文首屏（用户 2026-12-14）。 */
        else if (/^(?:【上情：|【业务接续：|当时选择：|原事项记录：|上一环)/.test(line)) history.push(line);
        else main.push(line);
      });
      var mainText = main.join('\n');
      if (mainText.length > 220) question.classList.add('ev-question-long');
      /* 简报分区渲染（真机截图 2026-12-21）：在办/项目/办结/账目提醒
       * 各成一区短句列表，不再一整段墙文本；无分区数据时回退正文。 */
      if (ev.briefing && ev.briefingSections && ev.briefingSections.length) {
        var brief = h('div', 'brief-sections');
        ev.briefingSections.forEach(function (sec) {
          var box = h('section', 'brief-sec');
          box.appendChild(h('h3', 'brief-sec-t', sec.label));
          var ul = h('ul', 'brief-list');
          (sec.lines || []).forEach(function (line) {
            ul.appendChild(h('li', null, line));
          });
          box.appendChild(ul);
          brief.appendChild(box);
        });
        question.appendChild(brief);
      } else {
        question.appendChild(h('div', 'ev-detail-body', mainText));
      }
      pane.appendChild(question);
      if (history.length) {
        var hdetails = h('details','ev-supporting');
        hdetails.appendChild(h('summary',null,'查看前情'));
        hdetails.appendChild(h('div','ev-detail-body',history.join('\n')));
        pane.appendChild(hdetails);
      }
      if (supporting.length) {
        var details = h('details','ev-supporting');
        details.appendChild(h('summary',null,'看看背景和分工'));
        details.appendChild(h('div','ev-detail-body',supporting.join('\n')));
        pane.appendChild(details);
      }
      if (ST.svc.meeting.route(s,{},ev)) pane.appendChild(h('p','meeting-route','先选择提案，再提交会议审议。'));
      if (ev.chain) pane.appendChild(chainBox(ev));
    }

    /* 段二「处理选项」：点击即执行，选项结果逻辑保持原样。
     * 选项文本可多行，不换官方按钮（官方按钮单行 nowrap + 溢出隐藏）;
     * 用 md-list-item type="button"：支持多行，自带 ripple 与焦点环，
     * 外层保留 .opt-btn / .k / .t 选择器——现有 CSS 与 ui-hooks 验收不变。 */
    function buildOpts(pane) {
      var opts = h('div', 'ev-detail-opts');
      var attLeft = (s.monthEvents && s.monthEvents.attentionRemaining != null)
        ? s.monthEvents.attentionRemaining : null;
      /* 分组 + 可用置顶（真机问题 2026-12-21）：原按生成序直排，亲办在前、
       * 处置在后；注意力为 0 时首屏全是禁用亲办，玩家看不到下面能点的处置。
       * 现按亲办（耗注意力）/处置（免费）/阅知分组，含可用选项的组排前、
       * 组内可用排前（同档保生成序）；两组都可用时仍亲办在前，不改习惯。
       * 字母按展示序重编（A 起顺排），结算/会议仍传原始下标 i，不受重排影响。 */
      var GROUP_DEFS = [
        { key: 'personal', base: 0 },
        { key: 'disposition', base: 1 },
        { key: 'read', base: 2 }
      ];
      function groupKeyOf(o) {
        return o.core2Disposition ? 'disposition'
          : o.personal && o.attentionCost ? 'personal' : 'read';
      }
      var entries = ev.opts.map(function (o, i) {
        return { o: o, i: i, group: groupKeyOf(o) };
      });
      var groups = GROUP_DEFS.map(function (def) {
        var rows = entries.filter(function (e) { return e.group === def.key; })
          .sort(function (a, b) {
            return ((a.o.available === false) - (b.o.available === false)) || (a.i - b.i);
          });
        return { key: def.key, base: def.base, rows: rows,
          hasAvailable: rows.some(function (e) { return e.o.available !== false; }) };
      }).filter(function (g) { return g.rows.length; })
        .sort(function (a, b) {
          return ((b.hasAvailable ? 1 : 0) - (a.hasAvailable ? 1 : 0)) || (a.base - b.base);
        });
      var personalGroup = groups.filter(function (g) { return g.key === 'personal'; })[0];
      var personalBlocked = !!(personalGroup && !personalGroup.hasAvailable);
      function groupLabel(g) {
        if (g.key === 'personal') {
          if (!g.hasAvailable) {
            var need = Math.min.apply(null, g.rows.map(function (e) { return e.o.attentionCost || 0; }));
            return '亲自办 · 精力不足，需 ' + need + ' 格' +
              (attLeft != null ? '（还剩 ' + attLeft + ' 格）' : '');
          }
          return '亲自办（耗精力）';
        }
        if (g.key === 'disposition')
          return '交办/暂缓（不耗精力）· 不选则进下月自动处置' + (personalBlocked && g.hasAvailable ? ' · 现在可直接选' : '');
        return '阅知';
      }
      if (personalBlocked) {
        var need0 = Math.min.apply(null, personalGroup.rows.map(function (e) { return e.o.attentionCost || 0; }));
        opts.appendChild(h('div', 'ev-energy-banner',
          '精力' + (attLeft != null && attLeft > 0 ? '只剩 ' + attLeft + ' 格' : '已用完') +
          '，这件亲自办需 ' + need0 + ' 格。出路：选下面不耗精力的交办/暂缓/退回，' +
          '或关掉这件、直接进入下月，余下的会自动交办或暂缓。'));
      }
      var shown = 0;
      groups.forEach(function (g) {
        opts.appendChild(h('div', 'ev-opt-group', groupLabel(g)));
        g.rows.forEach(function (entry) {
          var o = entry.o, i = entry.i;
          var b = h('button', 'opt-btn');
          b.setAttribute('type', 'button');
          b.setAttribute('role', 'button');
          var k = h('span', 'k', String.fromCharCode(65 + shown++));
          k.setAttribute('slot', 'start');
          b.appendChild(k);
          /* 禁用原因改由组标题 + 右侧徽章明说，正文尾巴上的「（注意力不足）/
           * （授权程序中不可用）」与之重复，展示时去掉（数据原文不动）。 */
          var label = String(o.text || '')
            .replace(/（精力不足）$/, '').replace(/（注意力不足）$/, '')
            .replace(/（授权程序中不可用）$/, '');
          b.appendChild(h('span', 't', label));
          var chipText = null;
          if (o.personal && o.attentionCost)
            chipText = o.available === false ? '精力不足 · 需 ' + o.attentionCost + ' 格'
              : '耗精力 ' + o.attentionCost;
          else if (o.core2Disposition && o.available === false)
            chipText = '授权程序中';
          if (chipText) {
            var chip = h('span', 'ui-chip', chipText);
            chip.setAttribute('slot', 'end');
            b.appendChild(chip);
          }
          if (o.available === false) {
            b.classList.add('opt-unavailable');
            b.setAttribute('aria-disabled', 'true');
          }
          var armed = false;
          b.addEventListener('click', function () {
            if (o.decide === 'improper' && !armed) {
              armed = true;
              b.classList.add('opt-armed');
              if (V.ui) V.ui.notice('这一步有违规风险，落子无悔。再点一次确认执行。');
              return;
            }
            if (o.available === false) {
              if (V.ui) V.ui.notice(o.core2Disposition ?
                '该处置当前不可用（授权程序中），请改选其他方式。' :
                '精力不够：亲自办需 ' + (o.attentionCost || 1) + ' 格' +
                (attLeft != null ? '，还剩 ' + attLeft + ' 格' : '') +
                '。可以改选下面不耗精力的交办/暂缓，或关掉直接进下月自动处置。');
              return;
            }
            var item = s.monthEvents.items.filter(function (it) { return it.uid === ev.uid; })[0];
            if (o.decide !== 'improper' && ST.svc.meeting.route(s,item,ev)) { openMeeting(s,ev,i,onChanged); return; }
            closeSheet();
            var rec = ST.svc.gen.resolve(s, ev.uid, i);
            if (!rec) {
              onChanged && onChanged();
              /* 结算被挡必须说明原因（2026-12-14 用户录屏：静默返回看起来像
               * 「点了没反应」）。原因与列表卡的锁定口径一致。 */
              if (V.ui) V.ui.notice(blockedNotice(s));
              return;
            }
            onChanged && onChanged();
            if (V.ui) V.ui.notice(receiptStatus(rec) + '：' + ev.title + (rec.outcome ? '。' + rec.outcome : ''));
          });
          opts.appendChild(b);
        });
      });
      pane.appendChild(opts);
    }

    /* 段三已删（用户 2026-11-09）：不再有「影响预告」，选哪个玩家自己定。 */

    openSheet({
      level: 'L4',
      className: 'ev-decision-sheet',
      title: ev.title,
      foot: function (foot) {
        /* 名额与不可撤销用纯文字说明，不依赖颜色（§7.3 / §12.4） */
        foot.appendChild(h('span', 'muted', '选好即办理，不可撤销 · 精力还剩 ' + ((s.monthEvents && s.monthEvents.attentionRemaining) != null ? s.monthEvents.attentionRemaining : '—')));
        var skip = h('button', 'ev-skip', '稍后办理');
        skip.addEventListener('click', closeSheet);
        foot.appendChild(skip);
      }
    }, [
      /* 用户 2026-11-09：弹窗就是上面事件内容、下面处理选项，一屏读完；
       * 「影响预告」整段删除——选哪个、怎么选是玩家自己决定，不该由 UI 预告哪档更优。 */
      { key: 'all', tab: '', build: function (pane) {
        buildDesc(pane);
        buildOpts(pane);
      } }
    ]);
  }

  /* ---------------- 对外：整块事件区 ---------------- */
  /* 择岗自动挑选（验收/模拟用）：任免提议（晋升/重用/轮岗/降级/闲职）未落定时，
   * 与玩家择岗浮层同口径选定一个去向并任命生效。good 取含量最高档（OF.build
   * 已按 pv 降序，首项即最优），lazy 取最低档，mix 随机。任职复核未过时按
   * 浮层逻辑清掉重拉一次合法候选；高层考察任命（seniorYear）不重拉。 */
  EV.autoPick = function (s, mode) {
    var OF = ST.svc.offers;
    if (!OF) return;
    var guard = 0;
    while (s.pendingOffer && guard < 3) {
      guard++;
      var pend = s.pendingOffer;
      var list = pend.list || [];
      if (!list.length) { s.pendingOffer = null; break; }
      var idx = mode === 'lazy' ? list.length - 1
        : mode === 'mix' ? Math.floor(ST.svc.rng.stream(s, 'auto-offer').next() * list.length)
        : 0;
      if (OF.apply(s, idx)) break;
      var type = pend.type, senior = pend.seniorYear != null;
      s.pendingOffer = null;
      if (senior || !OF.makePending(s, type)) break;
    }
  };

  /* 验收用：按策略自动办完本月三件（good=总选最优档 / lazy=总选最差 / mix=随机） */
  EV.autoPlay = function (s, mode) {
    var TIER = { poor: 0, pass: 1, good: 2, great: 3 };
    var rng = ST.svc.rng.stream(s, 'auto');
    /* 项目链选项打分：按矩阵结算格预判「推不推得动」，不再被标称档位误导
     * （verify 标 great 但矩阵判 idle，玩手反复核实、项目永远停在原地）。
     * 推进 > 部分推进 > 搁置类 > 烂尾；瞒报即便侥幸推进也重罚（好玩家不瞒报）。
     * 立项阶段（stageIdx=0）矩阵未定义，按动作语义静态排序：核准类优先。 */
    function chainScore(ev, o) {
      var PRJ = ST.svc.project;
      var p = PRJ && PRJ.byUid ? PRJ.byUid(s, ev.uid) : null;
      if (!p || !o.act) return TIER[o.tier] || 0;
      if (p.stageIdx === 0) {
        var INIT_RANK = { condition: 6, verify: 5, push: 3, defer: 1, conceal: -5 };
        return (INIT_RANK[o.act] != null ? INIT_RANK[o.act] : 0) + (TIER[o.tier] || 0) * 0.1;
      }
      var res = PRJ.outcomeOf(s, p, o.act);
      if (!res) return TIER[o.tier] || 0;
      var adv = res.advance === true ? 30 : res.advance === 'partial' ? 20 :
        res.collapse ? -20 : 10;
      var hide = o.act === 'conceal' ? -25 : 0;
      return adv + hide + (TIER[res.tier || o.tier] || 0);
    }
    /* 待择岗先落定：pendingOffer 不清，人事窗不再发起新调整，模拟会永远停在原职级 */
    EV.autoPick(s, mode);
    /* 先清突发事件（弹窗线，不占名额），再办本月 3 件日常事务 */
    var incs = incidentList(s);
    incs.forEach(function (ev) {
      var opts = ev.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; });
      var pick = mode === 'lazy' ? opts[opts.length - 1] : opts[0];
      ST.svc.gen.resolve(s, ev.uid, ev.opts.indexOf(pick));
    });
    var list = ST.svc.gen.instances(s).sort(function (a, b) {
      return (b.required ? 1 : 0) - (a.required ? 1 : 0);
    });
    var n = 0;
    list.forEach(function (ev) {
      if (ev.incident || ST.svc.gen.slotsLeft(s) <= 0 || ev.done) return;
      var pick;
      if (mode !== 'lazy' && ev.opts.some(function (o) { return o.act; })) {
        var scored = ev.opts.map(function (o, idx) { return { idx: idx, sc: chainScore(ev, o) }; })
          .sort(function (a, b) { return b.sc - a.sc; });
        pick = ev.opts[scored[0].idx];
      } else {
        var opts = ev.opts.slice().sort(function (a, b) { return TIER[b.tier] - TIER[a.tier]; });
        pick = mode === 'good' ? opts[0]
          : mode === 'lazy' ? opts[opts.length - 1]
          : opts[Math.floor(rng.next() * opts.length)];
      }
      var rec = ST.svc.gen.resolve(s, ev.uid, ev.opts.indexOf(pick));
      if (!rec) return;
      n++;
    });
    /* 办件过程中也可能触发处分降级等新择岗，收尾再清一次 */
    EV.autoPick(s, mode);
    return n;
  };

  EV.card = function (s, onChange) {
    var wrap = h('div', 'ev-wrap');
    if (!s.monthEvents || !s.monthEvents.items) {
      wrap.appendChild(h('div', 'ev-empty', '本月事务尚未生成。点「结束本月」可进入下月。'));
      return wrap;
    }
    wrap.appendChild(slotsBar(s));
    /* 首月页内一句大白话（不弹窗说教）：新岗位第一个月讲清精力规则。 */
    if (s.core2 && s.core2.month === 1) {
      wrap.appendChild(h('div', 'ev-hint ev-firstmonth',
        '先说清这个月的活法：你有 ' +
        ((s.monthEvents && s.monthEvents.attentionBudget) || 3) +
        ' 格精力，亲自办普通事耗 1 格、大事耗 2 格。挑要紧的亲自办，' +
        '精力用完也不用慌——余下的事进下月时会自动交办或暂缓，不会卡住你。'));
    }
    var blockers = h('div', 'ev-blockers');
    wrap.appendChild(blockers);
    var agendas = (s.decisionCases || []).filter(function (c) {
      return c.meeting && c.ownerScope === ST.svc.project.scopeOf(s.post);
    }).slice(-6);
    if (agendas.length) {
      var meetings = h('section','meeting-board');
      meetings.appendChild(h('h2',null,'决策会议与落实'));
      meetings.appendChild(h('p','muted','议题随事务自动排期，同期同级会议集中议题。会前、审议与重议共用原办件，过会后按期核验。'));
      var groups = {};
      agendas.forEach(function (c) {
        c.meeting.sessions.forEach(function (v) {
          if (!groups[v.id]) {
            groups[v.id] = h('div','meeting-group');
            groups[v.id].appendChild(h('h3',null,v.name));
            meetings.appendChild(groups[v.id]);
          }
          var pending = ST.svc.meeting.canReview(s,c);
          /* 会议条目：官方 md-list-item type="button"（多行文本、自带 ripple 与焦点环）。 */
          var b = h('button','meeting-entry');
          b.setAttribute('type','button');
          b.textContent = c.title + ' · ' + ST.cfg.meetings.results[v.result] +
            (pending ? ' · 修订重议' : c.closed ? ' · 查看落实记录' : ' · 待落实核验');
          b.addEventListener('click',function () {
            if (pending) { openMeetingRevision(s,c,onChange); return; }
            openSheet({level:'L4',title:c.title},[{key:'minutes',tab:'',build:function (pane) {
              pane.appendChild(h('p','ev-detail-body',c.history[c.history.length - 1].text));
              meetingRecord(pane,c);
              /* 压的传导链（第四波）：领导催办最小挂点——限期收紧、赶工降质量 */
              if (!c.closed && c.status !== 'fulfilled') {
                var pb = h('button','meeting-entry');
                pb.setAttribute('type','button');
                pb.textContent = c.pressed ? '已催办 · 赶工中' : '领导催办：限期收紧';
                if (c.pressed) pb.disabled = true;
                pb.addEventListener('click',function () {
                  if (c.pressed || !ST.svc.decision.press(s,c.id)) return;
                  pb.textContent = '已催办 · 赶工中';
                  pb.disabled = true;
                  if (onChange) onChange();
                });
                pane.appendChild(pb);
                pane.appendChild(h('p','muted','催办收紧限期、工序质量下降；被催后的修订质量增益减半。'));
              }
            }}]);
          });
          groups[v.id].appendChild(b);
        });
      });
      var mfold = h('details', 'meeting-fold');
      var msum = h('summary', null, '决策会议与落实 · ' + agendas.length + ' 项议题');
      mfold.appendChild(msum);
      mfold.appendChild(meetings);
      wrap.appendChild(mfold);
    }

    var monthKey = [s.seed, s.date.y, s.date.m].join('-');
    if (listMonth !== monthKey) { listFilter = 'all'; listMonth = monthKey; }
    var toolbar = h('div', 'ev-toolbar');
    var filters = h('div', 'ev-filters');
    filters.setAttribute('role', 'group');
    filters.setAttribute('aria-label', '按办理状态筛选');
    var densities = h('div', 'ev-densities');
    densities.setAttribute('role', 'group');
    densities.setAttribute('aria-label', '事务展示方式');
    var arr = sortEvents(s, ST.svc.gen.instances(s).filter(function (ev) { return !ev.incident; }));
    var counts = { all: arr.length, todo: arr.filter(function (ev) { return !isDone(s, ev.uid); }).length,
      done: arr.filter(function (ev) { return isDone(s, ev.uid); }).length };
    var list = h('div', 'ev-list ev-grid3');
    var empty = h('div', 'ev-empty');
    function paint() {
      list.classList.toggle('ev-list-compact', listDensity === 'list');
      Array.prototype.forEach.call(filters.children, function (b) {
        b.classList.toggle('on', b.getAttribute('data-filter') === listFilter);
      });
      Array.prototype.forEach.call(densities.children, function (b) {
        b.classList.toggle('on', b.getAttribute('data-density') === listDensity);
      });
      var visible = 0;
      Array.prototype.forEach.call(list.children, function (card) {
        var done = card.classList.contains('evc-done');
        card.hidden = listFilter === 'todo' ? done : listFilter === 'done' ? !done : false;
        if (!card.hidden) visible++;
      });
      empty.hidden = visible > 0;
      empty.textContent = listFilter === 'done' ? '本月尚无已办事项。办理后可在这里查看。' :
        listFilter === 'todo' ? '本月没有待办事项。' : '本月暂无事务。';
    }
    [['all', '全部'], ['todo', '待办'], ['done', '已办']].forEach(function (entry) {
      var b = h('button', 'ev-filter', entry[1] + ' ' + counts[entry[0]]);
      b.setAttribute('data-filter', entry[0]);
      b.addEventListener('click', function () { listFilter = entry[0]; paint(); });
      filters.appendChild(b);
    });
    [['overview', '概览'], ['list', '列表']].forEach(function (entry) {
      var b = h('button', 'ev-density', entry[1]);
      b.setAttribute('data-density', entry[0]);
      b.addEventListener('click', function () { listDensity = entry[0]; paint(); });
      densities.appendChild(b);
    });
    toolbar.appendChild(filters);
    toolbar.appendChild(densities);
    wrap.appendChild(toolbar);
    /* 突发事件不进待办列表（弹窗呈现，3.5.1 第 2 类；用户 m07406④） */
    arr
      .forEach(function (ev) {
        list.appendChild(eventCard(s, ev, function (x) { openDetail(s, x, onChange); }));
      });
    wrap.appendChild(list);
    wrap.appendChild(empty);
    paint();

    var incs = incidentList(s);
    if (incs.length) {
      var bar = h('div', 'inc-bar');
      bar.appendChild(h('span', 'inc-dot'));
      var txt = h('div', 'inc-bar-txt');
      txt.appendChild(h('b', null, '突发事件'));
      txt.appendChild(h('div', 'muted', '共 ' + incs.length + ' 件 · 须先处置，不占本月日常件数'));
      bar.appendChild(txt);
      var go = V.mkBtn('warn', '立即处理 ›', 'sm');
      go.addEventListener('click', function () {
        EV.openIncident(s, incs[0], function () { onChange && onChange(); });
      });
      bar.appendChild(go);
      blockers.appendChild(bar);
    }

    /* 待择岗（上级已决定去向，须先选定岗位）：与突发同理阻断本月其余事务。
     * 此处给一个可见入口；此外主屏任意位置点击也会重新拉起择岗浮层
     * （见 app.js ensureOfferClick），满足「没有入口则点击任一位置重拉」。 */
    if (s.pendingOffer) {
      var ob = h('div', 'inc-bar offer-block');
      ob.appendChild(h('span', 'inc-dot'));
      var ot = h('div', 'inc-bar-txt');
      ot.appendChild(h('b', null, '待择岗'));
      ot.appendChild(h('div', 'muted', '上级已决定你的去向，须先选定岗位；点击此处或主屏任意位置选择'));
      ob.appendChild(ot);
      var og = V.mkBtn('warn', '选择岗位 ›', 'sm');
      og.addEventListener('click', function () {
        if (ST.view && ST.view.openOffer) ST.view.openOffer();
      });
      ob.appendChild(og);
      blockers.appendChild(ob);
    }
    if (s.pendingReview) {
      var review = h('div', 'inc-bar review-block');
      var text = h('div', 'inc-bar-txt');
      text.appendChild(h('b', null, '组织审查待处理'));
      text.appendChild(h('div', 'muted', '处理后才能继续办理本月事务'));
      review.appendChild(text);
      var reviewBtn = V.mkBtn('warn', '处理审查');
      reviewBtn.addEventListener('click', function () { EV.openReview(s, onChange); });
      review.appendChild(reviewBtn);
      blockers.appendChild(review);
    }

    var reqN = requiredLeft(s);
    var pendN = pendingCount(s);
    if (pendN > 0) {
      var freeOnly = dispositionOnly(s);
      var hint = h('div', 'ev-hint' + (reqN > 0 ? ' warn' : ''),
        (reqN > 0 ? '有 ' + reqN + ' 件已恶化的事项，建议优先亲自办。' : '') +
        '精力还剩 ' +
        ((s.monthEvents && s.monthEvents.attentionRemaining) != null ? s.monthEvents.attentionRemaining : '—') +
        ' 格：普通事耗 1 格、大事耗 2 格。余下 ' + pendN +
        ' 件不必逐件处置——点开可改交办/暂缓，不点则进入下月时自动交办或暂缓，后果照常入账。' +
        (freeOnly ? ' 精力已不够亲自办，可直接进入下月。' : ''));
      wrap.appendChild(hint);
    }
    return wrap;
  };

  /* ---------------- 突发弹窗 ----------------
   * 强制型分段弹窗（不是列表卡）：「事件来文 / 可选处置 / 后果提示」各成一屏一段。
   * 用户裁定（2026-11-09）：突发事件与必办、择岗同属「须先处置/选定」的阻断项——
   * 未处置则当月其余事务置灰、且无法结束本月（step() 直接拦截并重拉本窗）。
   * 关闭弹窗不解除阻断：日常事件仍灰、须从本窗或主屏「突发事件」横幅重新拉起处置；
   * 处置后即时结算、不占本月日常名额、阻断解除。三类关闭控件与详情弹窗统一。 */
  EV.openIncident = function (s, ev, onChanged) {
    /* 兼容 openIncident(s, cb) 的旧调用：第二个参数传函数时，它是回调不是事件实例 */
    if (typeof ev === 'function') { onChanged = ev; ev = null; }
    if (!ev) { var incs = incidentList(s); if (incs.length) ev = incs[0]; }
    if (!ev) return;
    var src = srcLabel(s, ev);

    /* 段一「事件来文」：来源 / 突发标记 / 正文 */
    function buildNotice(pane) {
      var hd = h('div', 'inc-hd');
      if (src) hd.appendChild(h('span', 'evc-src ' + src.cls, src.name));
      hd.appendChild(h('span', 'inc-urg', '突发·提示'));
      pane.appendChild(hd);
      pane.appendChild(h('div', 'inc-body', ev.body));
    }

    /* 段二「可选处置」：点击即执行，选项结果逻辑保持原样 */
    function buildAct(pane) {
      var opts = h('div', 'ev-detail-opts');
      ev.opts.forEach(function (o, i) {
        var b = h('button', 'opt-btn');
        b.setAttribute('type', 'button');
        b.setAttribute('role', 'button');
        var k = h('span', 'k', String.fromCharCode(65 + i));
        k.setAttribute('slot', 'start');
        b.appendChild(k);
        b.appendChild(h('span', 't', o.text));
        b.addEventListener('click', function () {
          closeSheet();
          var rec = ST.svc.gen.resolve(s, ev.uid, i);
          if (!rec) { onChanged && onChanged(); return; }
          onChanged && onChanged();
        });
        opts.appendChild(b);
      });
      pane.appendChild(opts);
    }

    /* 段三「后果提示」已删（用户 2026-11-09）：后果规则在底栏文字里说清，不再预告影响。 */

    openSheet({
      level: 'L4',
      title: ev.title,
      foot: function (foot) {
        /* 常驻文字：如实说明本窗为强制处置、未处置则阻断本月其余事务 */
        foot.appendChild(h('span', 'muted', '本突发事件须先处置，处置前本月其余事务暂停办理；处置后即时结算、不占本月日常名额'));
      }
    }, [
      /* 与日常事务同构：上面事件来文、下面可选处置，一屏读完 */
      { key: 'all', tab: '', build: function (pane) {
        buildNotice(pane);
        var div = h('div', 'ev-detail-div');
        pane.appendChild(div);
        buildAct(pane);
      } }
    ]);
  };

  /* ---------------- 审查流程（用户 2026-11-11）----------------
   * 审查不占用突发事件位（s.pendingReview 独立阻断），同样强制处置：
   * 段一「审查来文」（被人牵连 / 上级凭证据发起两种表述），
   * 段二「态度选择」四档（拒不交代 / 推卸责任 / 部分交代 / 全部交代），
   * 选择后即结算——事实定处分，交代与退赃影响刑期，结果当场可见。 */
  EV.reviewPending = function (s) { return !!(s && s.pendingReview); };

  EV.openReview = function (s, onChanged) {
    if (!s || !s.pendingReview) return;
    var rk = s.pendingReview;
    var done = false;

    function buildNotice(pane) {
      var hd = h('div', 'inc-hd');
      hd.appendChild(h('span', 'evc-src src-derive', '组织审查'));
      hd.appendChild(h('span', 'inc-urg', rk.kind === 'implicate' ? '被牵连' :
        rk.kind === 'routine' ? '例行核查' : '线索核查'));
      pane.appendChild(hd);
      var txt = (rk.kind === 'implicate')
        ? ('组织谈话。与你共事的' + (rk.relName || '一名干部') + '出了事，案子里有你的名字——有人交代了与你共事期间的往来，组织要求你就有关情况作出说明。')
        : rk.kind === 'routine' ? '组织开展例行核查，请如实说明有关情况并提供记录。核查将依据事实形成结论。' :
          '组织根据工作中掌握的线索，对你启动审查。请说明有关行为并提供记录，核实事实后依法作出决定。';
      pane.appendChild(h('div', 'inc-body', txt));
    }

    function buildAct(pane) {
      var opts = h('div', 'ev-detail-opts');
      var atts = [
        { key: 'refuse', k: 'A', t: '拒不交代——一问三不知，什么都不知道' },
        { key: 'shift', k: 'B', t: '推卸责任——事情是别人定的，我只是照办' },
        { key: 'partial', k: 'C', t: '部分交代——说一些小问题，大节保住' },
        { key: 'full', k: 'D', t: '全部交代——有一说一，把问题讲透' }
      ];
      var P = ST.svc.punish, facts = P.pendingEvidence(s).filter(function (e) {
        return !rk.evidenceIds || rk.evidenceIds.indexOf(e.uid) >= 0;
      }), financial = P.justiceOf(s, facts).amount > 0, refundBox = null;
      pane.appendChild(h('div', 'muted', financial ?
        '核实事实决定处分和司法结局；如实交代、主动足额退赃只缩短司法刑期。' :
        '核实你的处置方式及实际后果，依据事实形成责任结论。'));
      if (financial) {
        var refund = h('label', 'muted');
        refundBox = document.createElement('input');
        refundBox.type = 'checkbox';
        refund.appendChild(refundBox);
        refund.appendChild(document.createTextNode(' 主动退还涉案资产，并用现有现金补还已花掉的本金'));
        pane.appendChild(refund);
      }
      atts.forEach(function (a) {
        var b = h('button', 'opt-btn');
        b.setAttribute('type', 'button');
        b.setAttribute('role', 'button');
        var k = h('span', 'k', a.k);
        k.setAttribute('slot', 'start');
        b.appendChild(k);
        b.appendChild(h('span', 't', a.t));
        b.addEventListener('click', function () {
          if (done) return;
          done = true;
          var out = ST.svc.punish.resolveReview(s, a.key, { restitute: !!(refundBox && refundBox.checked) });
          if (!out) { closeSheet(); if (onChanged) onChanged(); return; }
          /* 审查优先于突发（用户 2026-11-11）：处置审查时，当月未弹出的突发
           * 事件顺延下月，下月再决定是否继续出。 */
          if (ST.svc.gen && ST.svc.gen.deferIncidents) ST.svc.gen.deferIncidents(s);
          /* Every entry point, including the primary action, must persist the
           * conclusion before repainting or opening the result dialog. */
          if (ST.rt.save) ST.rt.save.write(s);
          closeSheet();
          pushLogStub(s, out);
          openResult(out);
          if (onChanged) onChanged();
        });
        opts.appendChild(b);
      });
      pane.appendChild(opts);
    }

    function openResult(out) {
      openSheet({
        level: 'L4',
        title: out.outcome === 'none' ? '审查结论：无处分' : ('审查结论：' + out.name),
        foot: function (foot) {
          foot.appendChild(h('span', 'muted', out.outcome === 'none'
            ? '本次核查结案，结论及说明已入档。'
            : '处分决定已下达并入档；已审结事实清账，未审结事项继续核查。'));
        }
      }, [
        { key: 'all', tab: '', build: function (pane) {
          pane.appendChild(h('div', 'inc-body',
            out.outcome === 'none'
              ? '经审查，' + out.note + '。本次结论已入档。'
              : ('给予你' + out.name + '处分。' + out.note + '。' +
                (s.over ? '' : '处分期内不得晋升、不得评优；') +
                '相关记录可在「处分与审查记录」中查看。')));
          if (s.over) {
            pane.appendChild(h('div', 'ev-detail-div'));
            pane.appendChild(h('div', 'inc-body', '本局结束：' + (s.over.ending ? s.over.ending.name : '职务终止')));
          }
        } }
      ]);
    }

    /* 处分/日志的落地由调用方刷新渲染；这里只负责把日志推进主屏流 */
    function pushLogStub(s2, out) {
      if (ST.view && ST.view.app && ST.view.app.pushLog) {
        ST.view.app.pushLog(out.outcome === 'none'
          ? ('审查结束：' + out.note)
          : ('审查结束：受到' + out.name + '处分'));
      }
    }

    openSheet({
      level: 'L4',
      title: '组织审查',
      foot: function (foot) {
        foot.appendChild(h('span', 'muted', '审查须先处置：作出说明前本月无法继续；按核实事实定性，态度影响从宽或从严'));
      }
    }, [
      { key: 'all', tab: '', build: function (pane) {
        buildNotice(pane);
        var div = h('div', 'ev-detail-div');
        pane.appendChild(div);
        buildAct(pane);
      } }
    ]);
  };

  /* ---------------- 结局评语弹窗（用户 2026-11-11）----------------
   * 局终后点击任何事件不再进处置：一律弹结局评语——评语 + 「再来一局」
   * （调重开接口，与底栏重开同入口）+ 可直接关闭；档案随本局保留，
   * 开新局后即新档案。 */
  function openEndingSheet(s) {
    if (s.over && ST.rt.engine && ST.rt.engine.finalizeOver) ST.rt.engine.finalizeOver(s);
    var e = s.over && s.over.ending;
    openSheet({
      level: 'L4',
      title: '本局结束：' + (e ? e.name : '职务终止'),
      foot: function (foot) {
        foot.appendChild(h('span', 'muted', '本局已结束。处分与审查记录可在结局卡片中查看；开新局后即是新档案。'));
      }
    }, [
      { key: 'all', tab: '', build: function (pane) {
        pane.appendChild(h('div', 'inc-body', (e && e.phrase) ? e.phrase : '到点下车。'));
        var settle = s.over && s.over.settlement;
        if (s.over && s.over.fullTitle)
          pane.appendChild(h('div', 'inc-body', '终局职务：' + s.over.fullTitle +
            ' · 在职 ' + s.over.years + ' 年 · ' + s.age + ' 岁'));
        if (settle) {
          var by = settle.achievementByAccount || {};
          pane.appendChild(h('div', 'inc-body', '政绩分账：条线 ' + (by.line || 0) +
            ' · 班子 ' + (by.leadership || 0) + ' · 其他 ' + (by.other || 0) +
            '（合计 ' + settle.achievementTotal + '）'));
          (settle.projects || []).slice(0, 5).forEach(function (pr) {
            pane.appendChild(h('div', 'inc-body', '项目交接：' + pr.name + ' · ' +
              pr.status + ' · 已结算政绩 ' + pr.achievementCredited));
          });
        }
        pane.appendChild(h('div', 'ev-detail-div'));
        var row = h('div', 'ev-detail-opts');
        var again = h('button', 'opt-btn');
        again.setAttribute('type', 'button');
        again.setAttribute('role', 'button');
        var againK = h('span', 'k', '↻');
        againK.setAttribute('slot', 'start');
        again.appendChild(againK);
        again.appendChild(h('span', 't', '再来一局——重新立名入职，开启新档案'));
        again.addEventListener('click', function () {
          closeSheet();
          if (ST.view.app && ST.view.app.doReset) ST.view.app.doReset();
        });
        row.appendChild(again);
        pane.appendChild(row);
      } }
    ]);
  }

  /* ---------------- 验收辅助（?done=N / ?ev=id） ---------------- */
  EV.autoDone = function (s, n) {
    var got = 0;
    ST.svc.gen.instances(s).forEach(function (ev) {
      if (got >= n || slotsLeft(s) <= 0 || isDone(s, ev.uid)) return;
      var rec = ST.svc.gen.resolve(s, ev.uid, 0);
      if (!rec) return;
      got++;
    });
  };

  EV.openById = function (s, key, cb) {
    var arr = ST.svc.gen.instances(s);
    var ev = arr.filter(function (e) { return e.uid === key || e.tplId === key; })[0] || arr[0];
    if (ev) openDetail(s, ev, cb);
  };

  EV.slotsLeft = slotsLeft;
  EV.pendingCount = pendingCount;
  EV.requiredLeft = requiredLeft;
  EV.dispositionOnly = dispositionOnly;
  EV.doneCount = doneCount;
  EV.incidentPending = incidentPending;

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
