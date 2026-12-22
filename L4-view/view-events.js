/* ============================================================================
 * L4-view / view-events.js —— 事件屏（几选几 · A版信息流）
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
  var evSubTab = 'events', listMonth = ''; /* 事件页子tab：events/meetings */
  /* A版信息流（2026-12-21 wang 定版）：整月事项先全列出来保选感，
   * 点卡开底部抽屉看详情选项；普通事项可右滑交办、左滑暂缓。
   * expandedUid/focusUid 仅保留给旧验收入口兼容，不再驱动列表内展开。 */
  var expandedUid = null, focusUid = null;
  var userCollapsed = false, justDoneUid = null;
  function scrollToCard(uid) {
    if (!uid || typeof document === 'undefined') return;
    var run = function () {
      var el = document.querySelector('[data-event="' + uid + '"]');
      if (!el) return;
      /* 展开卡顶对齐滚动区顶：选项整组进一屏，不用再下滑找选项。 */
      el.scrollIntoView({ block: 'start' });
      var first = el.querySelector('.ev-inline .opt-btn:not(.opt-unavailable)');
      if (first) first.focus({ preventScroll: true });
    };
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(run);
    else run();
  }

  /* 即时反馈 + 真撤销：处置 API 本身不可逆，提交前整状态快照；
   * 撤销时原地还原同一 state 引用。违规/突发/审查/择岗/终局不给撤销。
   * 反馈条期间玩家点别处即视为确认并收起，避免快照吞掉后续操作。 */
  var undoTimer = null, undoOutside = null;
  /* 反馈条退场淡出（对齐设计稿 toast .25s 过渡），不再硬切移除；
   * 被新反馈条替换或点撤销时即时移除，避免两条同位叠影。 */
  function dismissUndo(instant) {
    if (undoTimer) { clearTimeout(undoTimer); undoTimer = null; }
    if (undoOutside && typeof document !== 'undefined')
      document.removeEventListener('pointerdown', undoOutside, true);
    undoOutside = null;
    if (typeof document !== 'undefined') {
      var old = document.querySelector('.undo-bar:not(.leaving)');
      if (old && old.parentNode) {
        if (instant) old.parentNode.removeChild(old);
        else {
          old.classList.add('leaving');
          setTimeout(function () {
            if (old.parentNode) old.parentNode.removeChild(old);
          }, 180);
        }
      }
    }
  }
  function showUndoFeedback(text, snapshot, s, onChanged) {
    dismissUndo(true);
    if (typeof document === 'undefined' || !document.body) return;
    var bar = h('div', 'undo-bar');
    bar.setAttribute('role', 'status');
    bar.appendChild(h('span', 'undo-txt', cleanVisible(text)));
    if (snapshot) {
      var btn = h('button', null, '撤销');
      btn.type = 'button';
      btn.addEventListener('click', function () {
        var restored;
        try { restored = JSON.parse(snapshot); } catch (e) { dismissUndo(); return; }
        Object.keys(s).forEach(function (k) { delete s[k]; });
        Object.keys(restored).forEach(function (k) { s[k] = restored[k]; });
        justDoneUid = null; expandedUid = null; focusUid = null;
        dismissUndo(true);
        if (onChanged) onChanged();
        if (V.ui) V.ui.notice('已撤销，事项回到待办。', { oneLine: true });
      });
      bar.appendChild(btn);
    }
    document.body.appendChild(bar);
    undoOutside = function (e) {
      if (!bar.contains(e.target)) dismissUndo();
    };
    document.addEventListener('pointerdown', undoOutside, true);
    undoTimer = setTimeout(dismissUndo, 5200);
  }
  function resolveWithFeedback(s, ev, i, onChanged) {
    var opt = (ev.opts || [])[i] || {};
    var snapshot = null;
    if (!ev.incident && opt.decide !== 'improper') {
      try { snapshot = JSON.stringify(s); } catch (e) { snapshot = null; }
    }
    var rec = ST.svc.gen.resolve(s, ev.uid, i);
    if (!rec) {
      if (onChanged) onChanged();
      if (V.ui) V.ui.notice(blockedNotice(s));
      return null;
    }
    expandedUid = null; focusUid = null; justDoneUid = ev.uid;
    if (onChanged) onChanged();
    var outcome1 = String(rec.outcome || '').split(/[。；]/)[0];
    var allowUndo = snapshot && !s.pendingOffer && !s.pendingReview && !s.over;
    showUndoFeedback(receiptStatus(rec) + '：' + ev.title +
      (outcome1 ? ' · ' + outcome1 : ''), allowUndo ? snapshot : null, s, onChanged);
    return rec;
  }
  function dispositionEntry(ev, dir) {
    var entries = (ev.opts || []).map(function (o, i) { return { o: o, i: i }; })
      .filter(function (e) {
        return e.o.core2Disposition && e.o.available !== false;
      });
    if (dir === 'left')
      return entries.filter(function (e) {
        return e.o.core2Disposition === 'defer-observe';
      })[0] || null;
    return entries.filter(function (e) {
      return e.o.core2Disposition !== 'defer-observe';
    })[0] || null;
  }
  /* 滑动处置：只给有真实处置选项的普通事项。会议/必办/突发/简报/
   * 锁定/已办不滑；授权程序中只有暂缓可用时，右滑只作橡皮筋提示。 */
  function wrapSwipe(s, ev, card, onChange) {
    var lock = lockState(s, ev);
    if (lock.done || lock.locked || ev.isMeeting || ev.required ||
        ev.incident || ev.briefing || s.over) return card;
    var right = dispositionEntry(ev, 'right');
    var left = dispositionEntry(ev, 'left');
    if (!right && !left) return card;
    var wrap = h('div', 'swipe-wrap');
    var under = h('div', 'swipe-under');
    under.setAttribute('aria-hidden', 'true');
    under.appendChild(h('span', 'u-l', right ? '交办' : ''));
    under.appendChild(h('span', 'u-r', left ? '暂缓' : ''));
    wrap.appendChild(under);
    wrap.appendChild(card);
    var startX = 0, startY = 0, dx = 0, dragging = false, dead = false;
    var suppressClickUntil = 0, rafId = 0;
    /* transform 写合并到帧回调：pointermove 高频直写会在 WebView 里
     * 一帧多次失效重绘；旋转对齐设计稿 dx/70deg（封顶 ±2deg 防晕）。 */
    function paintSwipe() {
      rafId = 0;
      var rot = Math.max(-2, Math.min(2, dx / 70));
      card.style.transform =
        'translateX(' + dx + 'px) rotate(' + rot + 'deg)';
    }
    card.addEventListener('click', function (e) {
      if (Date.now() < suppressClickUntil) {
        e.preventDefault(); e.stopPropagation();
      }
    }, true);
    card.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      startX = e.clientX; startY = e.clientY; dx = 0;
      dragging = false; dead = false;
      card.style.transition = 'none';
    });
    card.addEventListener('pointermove', function (e) {
      if (dead || !startX && !startY) return;
      var mx = e.clientX - startX, my = e.clientY - startY;
      if (!dragging) {
        if (Math.abs(my) > 10 && Math.abs(my) > Math.abs(mx) * 1.15) {
          dead = true; return;
        }
        if (Math.abs(mx) < 9) return;
        dragging = true;
        try { card.setPointerCapture(e.pointerId); } catch (err) {}
      }
      dx = mx;
      if (dx > 0 && !right) dx = Math.min(dx, 26);
      if (dx < 0 && !left) dx = Math.max(dx, -26);
      dx = Math.max(-132, Math.min(132, dx));
      wrap.setAttribute('data-dir', dx > 4 ? 'right' : dx < -4 ? 'left' : '');
      if (!rafId && typeof requestAnimationFrame === 'function')
        rafId = requestAnimationFrame(paintSwipe);
      else if (!rafId) paintSwipe();
    });
    function finish(e, cancelled) {
      var wasDragging = dragging;
      dragging = false; startX = 0; startY = 0;
      if (!wasDragging) return;
      suppressClickUntil = Date.now() + 350;
      if (rafId && typeof cancelAnimationFrame === 'function')
        cancelAnimationFrame(rafId);
      rafId = 0;
      var entry = !cancelled && dx >= 72 ? right
        : !cancelled && dx <= -72 ? left : null;
      /* 回弹/飞出同抽屉曲线（稿面 .25s，码 220ms 略收）。 */
      card.style.transition =
        'transform 220ms cubic-bezier(.32,.72,.24,1), opacity 220ms ease-out';
      if (entry) {
        card.style.transform = 'translateX(' + (dx > 0 ? 112 : -112) + '%)';
        card.style.opacity = '0';
        setTimeout(function () {
          resolveWithFeedback(s, ev, entry.i, onChange);
        }, 180);
      } else {
        card.style.transform = '';
        wrap.removeAttribute('data-dir');
      }
      dx = 0;
    }
    card.addEventListener('pointerup', function (e) { finish(e, false); });
    card.addEventListener('pointercancel', function (e) { finish(e, true); });
    return wrap;
  }

  function h(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }


  /* 玩家可见禁用词清洗（与 app.js 同口径；县委/市委/书记/常委会保留）。 */
  function cleanVisible(t) {
    if (t == null) return t;
    return String(t)
      .replace(/\u4e2d\u56fd\u5171\u4ea7\u515a/g, '组织').replace(/\u4e2d\u5171/g, '')
      .replace(/\u515a\u59d4/g, '委员会').replace(/\u515a\u7ec4/g, '组委会')
      .replace(/\u515a\u652f\u90e8/g, '支部').replace(/\u515a\u5efa/g, '组织建设')
      .replace(/\u515a\u5458/g, '成员').replace(/\u515a\u7eaa/g, '纪律')
      .replace(/\u515a/g, '组织').replace(/\u4e2d\u56fd/g, '全国');
  }
  /* 卡面摘要截断（外部报告 P2-3）：两行 line-clamp 在部分 WebView
   * 不画省略号、DOM 文本也无标记，看着像硬切。JS 先截到约两行量
   * 并补「…」，CSS clamp 只作宽度兜底；完整正文展开/详情仍在。 */
  function summaryText(t) {
    var out = cleanVisible(String(t || '')).trim();
    if (out.length <= 52) return out;
    return out.slice(0, 52).replace(/[，。；：、\s]+$/, '') + '…';
  }
  /* 会议卡字段归一：matter.meeting.topic 是议题对象、proposer 未落字段，
   * 旧视图直拼出 [object Object] 且提出人永不显示。标题取实例 title
   * （会议名：议题），议题取 topic.title，提出人从正文「提出人是X」解析。 */
  function meetingTitle(ev) {
    var topic = ev.meetingTopic;
    var topicTitle = topic && typeof topic === 'object' ? topic.title : topic;
    return cleanVisible(ev.title || topicTitle || '会议议题');
  }
  function meetingProposer(ev) {
    var pr = ev.proposer;
    if (pr && typeof pr === 'object') pr = pr.name && pr.title ? pr.title + pr.name : pr.name || pr.title;
    if (pr) return cleanVisible(pr);
    var m = String(ev.body || '').match(/提出人是([^，。；]+)/);
    return m ? cleanVisible(m[1]) : '';
  }
  function meetingStrategy(o) {
    return (o && o.core2Option && o.core2Option.strategy) || (o && o.decide) || '';
  }
  /* 沟通（robust）/圆融（harmonious）占亲办 1 件，硬推/暂缓不占。 */
  function meetingOptCost(o) {
    var st = meetingStrategy(o);
    return (st === 'robust' || st === 'harmonious') ? 1 : 0;
  }
  /* 会议票型逐人列表卡（2026-12-20 呈现层）：汇总 chips + 逐人行
   * （头像字/姓名职务/票向徽标/理由），异议在前、支持可折叠。
   * votes: [{name,title,position,reason,isPlayer/me,member}] */
  var VOTE_POS = { support: '赞成', modify: '附条件赞成',
    defer: '主张缓议', reject: '反对' };
  function voteRowEl(v, tendency) {
    var cv = typeof cleanVisible === 'function' ? cleanVisible
      : function (x) { return x; };
    var isMe = !!(v.isPlayer || v.me);
    /* pos-* 只给徽标：挂到整行会把整行染成红绿底（A 极简白底冲突）。 */
    var row = h('article', 'vote-row' + (isMe ? ' is-player' : ''));
    var avatar = h('span', 'member-avatar', isMe ? '你' : String(v.name || '?').slice(0, 1));
    avatar.setAttribute('aria-hidden', 'true');
    row.appendChild(avatar);
    var main = h('div', 'vote-main');
    var hd = h('div', 'vote-hd');
    hd.appendChild(h('b', null, isMe ? '你' : cv(v.name || '—')));
    hd.appendChild(h('span', 'vote-title',
      cv(v.title || '') + (v.member === false ? ' · 列席' : '')));
    main.appendChild(hd);
    if (v.reason) main.appendChild(h('p', 'vote-reason', cv(v.reason)));
    row.appendChild(main);
    row.appendChild(h('span', 'vote-badge pos-' + (v.position || 'support'),
      (tendency ? '倾向' : '') + (VOTE_POS[v.position] || v.position || '')));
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
    /* 只给倾向与理由，不报精确票数（审计应隐藏）。 */
    var summary = h('div', 'vote-summary');
    summary.appendChild(h('span', 'ui-chip', opts.tendency ? '会前倾向 · 选法不同会变' : '逐人票向'));
    wrap.appendChild(summary);
    var dissent = rows.filter(function (v) { return v.position !== 'support'; });
    var support = rows.filter(function (v) { return v.position === 'support'; });
    /* 只露异议前 3 人（2026-12-21）：其余异议与赞成意见一并折叠，
     * 首屏先看分歧在哪，不被整排票型淹没；不报折叠人数（精确票数隐藏）。 */
    dissent.slice(0, 3).forEach(function (v) { wrap.appendChild(voteRowEl(v, opts.tendency)); });
    var folded = dissent.slice(3).concat(support);
    if (folded.length && opts.foldSupport) {
      var det = h('details', 'ui-fold');
      det.appendChild(h('summary', null, (opts.tendency ? '其余倾向意见 ›' : '其余意见 ›')));
      folded.forEach(function (v) { det.appendChild(voteRowEl(v, opts.tendency)); });
      wrap.appendChild(det);
    } else {
      folded.forEach(function (v) { wrap.appendChild(voteRowEl(v, opts.tendency)); });
    }
    return wrap;
  }

  EV.SLOTS = 4;

  /* 必办（2026-12-22 wang 定）：不占亲办名额、不能交办暂缓、未定案
   * 堵进下月，但不锁其余事项办理顺序（防名额花完后卡死）。
   * 突发同样不占名额 → noSlot 的那条不计入已办计数。 */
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
  /* 亲办剩余 = 精力额度剩余（几选几），不是收件箱件数减已办。 */
  function slotsLeft(s) {
    var left = energyLeft(s);
    return left != null ? left : Math.max(0, slotMax(s) - doneCount(s));
  }
  /* 未亲办件数（不含简报/突发）：进下月时自动交办/暂缓的件数（2026-12-21 节奏）。 */
  /* 待办统一口径：事件 + 会议，简报不计、突发单列。子tab徽标、
   * 头部待办、底栏徽标与进月 CTA 共用此数。 */
  function pendingCount(s) {
    return ST.svc.gen.instances(s).filter(function (ev) {
      return !ev.briefing && !ev.incident && !isDone(s, ev.uid);
    }).length;
  }
  EV.pendingBreakdown = function (s) {
    var arr = ST.svc.gen.instances(s).filter(function (ev) {
      return !ev.incident && !isDone(s, ev.uid);
    });
    return {
      events: arr.filter(function (ev) { return !ev.isMeeting && !ev.briefing; }).length,
      meetings: arr.filter(function (ev) { return ev.isMeeting; }).length
    };
  };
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

  /* 年终述职自评待办：年结后（1–2 月）触发一次，不占月度名额。
   * 判定只在这里一份，app.js 的 pendingAnnualSelfEval 转调本函数。 */
  function pendingAnnualSelfEval(s) {
    if (!s || s.over || !s.date || s.date.m > 2) return null;
    var reports = s.annualReports || [];
    var r = reports[reports.length - 1];
    return r && r.year === s.date.y - 1 && !r.selfEval ? r : null;
  }

  /* ---- 交互阻断优先级单一真源（2026-12-22 统一）----
   * 局终 > 审查 > 突发 > 择岗 > 必办 > 述职。
   * 此前 CTA（择岗在审查前）、step()（择岗在审查前）、进月后弹窗
   * （审查>突发>择岗）、读档/mount 自动弹窗、事件卡锁、结算提示各写
   * 一份顺序，叠加时互相打架。现全部读 blockingPriority(state) 返回的
   * 当前最高阻断 key（无阻断返回 null），不得再在别处复制顺序。
   * opts.only   只考虑这些 key（如事件卡锁只认审查/突发/择岗，
   *             必办/述职/局终不锁卡，旧口径不变）；
   * opts.exempt 本场景豁免的 key（如必办卡豁免突发/择岗、不豁免审查）；
   * opts.flags  调用方已算好的阻断布尔（免重复扫实例），未给的 key
   *             按 state 现算。 */
  var BLOCKING_ORDER = ['over', 'review', 'incident', 'offer', 'required', 'annual'];
  function blockingFlag(s, key) {
    if (key === 'over') return !!(s && s.over);
    if (key === 'review') return !!(s && s.pendingReview);
    if (key === 'incident') return !!(s && incidentPending(s));
    if (key === 'required') return !!(s && requiredLeft(s) > 0);
    if (key === 'offer') return !!(s && s.pendingOffer);
    if (key === 'annual') return !!pendingAnnualSelfEval(s);
    return false;
  }
  function blockingPriority(s, opts) {
    if (!s) return null;
    opts = opts || {};
    for (var i = 0; i < BLOCKING_ORDER.length; i++) {
      var key = BLOCKING_ORDER[i];
      if (opts.only && opts.only.indexOf(key) < 0) continue;
      if (opts.exempt && opts.exempt.indexOf(key) >= 0) continue;
      var on = opts.flags && Object.prototype.hasOwnProperty.call(opts.flags, key)
        ? !!opts.flags[key] : blockingFlag(s, key);
      if (on) return key;
    }
    return null;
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

  /* 亲办余量只供卡面禁用态与抽屉提示；事件页头不再摆额度条/待办数
   * （wang 2026-12-21 圈删多余块，项目卡置顶后直接事件/会议子 tab）。 */
  function energyLeft(s) {
    return (s.monthEvents && s.monthEvents.attentionRemaining != null)
      ? s.monthEvents.attentionRemaining : null;
  }

  /* 参与项目阶段条：置顶紧凑列在手项目进度；本月有节点事项的项目
   * 明标，玩家感知节点到来（节点事项本身在待办列表带项目标签）。 */
  function projectStrip(s) {
    var core = s.core2 || {};
    var pool = (ST.svc.matterCore && ST.svc.matterCore.projectsForProfile &&
        core.seatProfile)
      ? ST.svc.matterCore.projectsForProfile(core, core.seatProfile)
      : (core.projects || []);
    var projects = pool.filter(function (p) {
      return p.status === 'active' || p.status === 'operating';
    });
    if (!projects.length) return null;
    var nodeIds = {};
    ST.svc.gen.instances(s).forEach(function (ev) {
      if (ev.projectId && ev.inbox && !isDone(s, ev.uid)) nodeIds[ev.projectId] = 1;
    });
    var wrap = h('section', 'ev-projects');
    var hdBtn = h('button', 'ev-projects-hd ev-projects-hd-btn', '参与的项目 ›');
    hdBtn.setAttribute('type', 'button');
    hdBtn.setAttribute('aria-label', '查看全部项目');
    hdBtn.addEventListener('click', function () {
      if (ST.view.openProjects) ST.view.openProjects();
    });
    wrap.appendChild(hdBtn);
    projects.slice(0, 3).forEach(function (p) {
      var row = h('button', 'ev-project-row');
      row.setAttribute('type', 'button');
      row.setAttribute('aria-label', '查看项目：' + cleanVisible(p.name));
      row.addEventListener('click', function () {
        if (ST.view.openProjects) ST.view.openProjects(p.id);
      });
      row.appendChild(h('span', 'ev-project-name', cleanVisible(p.name)));
      var track = h('span', 'ev-project-track');
      var fill = h('i');
      fill.style.width = Math.max(0, Math.min(100, p.progress || 0)) + '%';
      track.appendChild(fill);
      row.appendChild(track);
      var nextNode = (p.nodes || []).filter(function (n) { return !n.done && n.dueMonth != null; })[0];
      /* 阶段由 progress 派生（项目账上并无 stageName/stage 字段，
       * 旧读法恒落「推进中」）：进度到哪、阶段说到哪，两处不打架。 */
      var pct = Math.max(0, Math.min(100, p.progress || 0));
      var stage = p.status === 'operating' || pct >= 100 ? '运营核验中'
        : pct >= 90 ? '验收准备' : pct >= 60 ? '攻坚收尾'
        : pct >= 25 ? '实施推进' : pct > 0 ? '前期推进' : '立项筹备';
      row.appendChild(h('span', 'ev-project-st',
        (nodeIds[p.id] ? '本月有节点事项 · ' : '') +
        stage + ' · ' + Math.round(pct) + '%' +
        (nextNode ? ' · 下个节点第 ' + nextNode.dueMonth + ' 月' : '') + ' ›'));
      wrap.appendChild(row);
    });
    if (projects.length > 3) {
      var more = h('button', 'ev-project-more', '其余 ' + (projects.length - 3) + ' 项 ›');
      more.setAttribute('type', 'button');
      more.addEventListener('click', function () {
        if (ST.view.openProjects) ST.view.openProjects();
      });
      wrap.appendChild(more);
    }
    return wrap;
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
      if ((ev.deterioration || 0) >= 1 && !ev.required)
        out.push(['evc-decay', '恶化中']);
      if (ev.escProg != null && (ev.escProg || 0) > 0) {
        /* 搁置恶化进度（2026-11-17）：实例上带 escProg/escAt（generate.instances 注入），
         * 徽章随拖沓月数实时变化，不再只有静态的「易恶化」。 */
        var at2 = ev.escAt || '?';
        out.push(['evc-decay', (ev.escProg >= at2 ? '濒临恶化' : '恶化中') + '·' + ev.escProg + '/' + at2 + '月']);
      } else if (ev.decay || (ev.decayLvl || 0) >= 1) out.push(['evc-decay', '易恶化']);
    }
    return out;
  }

  /* 选项短句（2026-12-21 瘦身）：长标签按分句截到约 20 字，先保动作
   * 分句；同组短句撞车时补下一分句区分（否则两个选法长得一模一样）。
   * 完整语义由按钮 aria-label/title 保留，结算下标不受展示影响。 */
  function baseShortLabel(full) {
    if (full.length <= 20) return { text: full, used: 99 };
    var parts = full.split(/[，；。]/).filter(function (p) { return p.trim(); });
    if (!parts.length) return { text: full.slice(0, 20) + '…', used: 0 };
    var out = parts[0].trim(), used = 1;
    while (used < parts.length &&
        (out + '，' + parts[used].trim()).length <= 20) {
      out += '，' + parts[used].trim(); used++;
    }
    if (out.length > 22) out = out.slice(0, 14) + '…' + out.slice(-7);
    return { text: out, used: used, parts: parts };
  }
  function shortOptLabel(label, siblings) {
    var full = cleanVisible(String(label || '')).trim();
    var base = baseShortLabel(full);
    if (base.text === full) return full;
    var dup = (siblings || []).some(function (other) {
      var o = cleanVisible(String(other || '')).trim();
      return o && o !== full && baseShortLabel(o).text === base.text;
    });
    if (!dup) return base.text;
    var parts = base.parts || full.split(/[，；。]/).filter(Boolean);
    var next = parts[base.used] && parts[base.used].trim();
    if (next) {
      var room = Math.max(4, 25 - base.text.length - 1);
      return base.text + '，' + (next.length > room ? next.slice(0, room) + '…' : next);
    }
    return base.text + '…' + full.slice(-8);
  }
  /* 详情至多一枚真正增量徽标：sheet 标题已有事件名（会议/事件前缀），
   * 来源/会议/项目节点与标题、子tab、卡面代价重复，不再进详情；
   * 只留必办/大事/恶化/急/重点/联动/协办中优先级最高的一枚。 */
  function detailBadge(ev) {
    if (ev.required && !ev.incident) return ['evc-urg key', '必办'];
    if (ev.major) return ['evc-urg', '大事'];
    if (!ev.required && ((ev.deterioration || 0) >= 1 || (ev.escProg || 0) > 0)) {
      var at = ev.escAt || '?';
      return ['evc-decay', (ev.escProg || 0) > 0
        ? ((ev.escProg >= at ? '濒临恶化' : '恶化中') + '·' + ev.escProg + '/' + at + '月')
        : '恶化中'];
    }
    if (ev.urgency >= 85) return ['evc-urg', '急'];
    if (ev.urgency >= 70) return ['evc-urg soft', '催'];
    if ((ev.priority || 0) >= 2) return ['evc-pri top', '头等'];
    if ((ev.priority || 0) === 1 || ev.source === 'key') return ['evc-pri', '重点'];
    if (ev.linkName) return ['evc-src src-cross', cleanVisible('联动·' + ev.linkName)];
    if (ev.assists && ev.assists.length)
      return ['evc-urg', cleanVisible('协办：' + ev.assists.join('·'))];
    return null;
  }

  /* 锁定口径一处定（2026-12-21）：事件卡与会议卡共用——突发/择岗/
   * 审查未清时未办事项一律暂不可办理（必办豁免突发/择岗，不豁免审查），
   * 已办回执不受锁。会议卡此前不查锁，能绕过阻断直接表决。
   * 先后顺序读 blockingPriority 真源：本场景只认审查/突发/择岗三项
   * （必办/述职/局终不锁卡），必办卡再豁免突发/择岗。 */
  function lockState(s, ev) {
    var done = isDone(s, ev.uid);
    var isHard = !!ev.required;
    var top = blockingPriority(s, { only: ['review', 'incident', 'offer'],
      exempt: isHard ? ['incident', 'offer'] : [] });
    return { done: done, waitInc: top === 'incident',
      waitReview: top === 'review', waitOffer: top === 'offer',
      locked: !done && !!top,
      lockText: top === 'review' ? '先处理组织审查'
        : top === 'incident' ? '先处置突发事件'
        : top === 'offer' ? '先完成择岗' : '' };
  }

  function eventCard(s, ev, onChange) {
    var done = isDone(s, ev.uid);
    /* 硬必办＝派生/恶化事件（3.5.12）：须亲自定案、不占亲办名额、
     * 未定案堵进下月，不锁其余事项。重点事项（source==='key'）
     * 只是描金标签＋排序靠前，仍属普通事件。 */
    var isHard = !!ev.required;
    var isInc = !!ev.incident;
    var isKey = !isHard && ev.source === 'key';
    /* 月度节奏（2026-12-21）+必办轻版：必办不锁其余事项的办理，
     * 但未亲自定案堵住进下月；突发/审查/择岗仍阻断其余。 */
    var lock = lockState(s, ev);
    var waitInc = lock.waitInc, waitReview = lock.waitReview,
      waitOffer = lock.waitOffer, locked = lock.locked;
    /* 卡面代价（2026-12-21）：点开前就知道耗几格精力；精力不够的卡
     * 面置灰并明说去向，不再点进去才发现选项全禁用。 */
    var cost = ev.briefing ? 0 : (ev.attentionCost == null ? 1 : ev.attentionCost);
    var attnLeft = energyLeft(s);
    var noEnergy = !done && cost > 0 && attnLeft != null && attnLeft < cost;

    var expanded = false;
    var card = h('div', 'evc ' + (done ? 'evc-done' : '') + (locked ? ' evc-locked' : '') +
      (noEnergy && !locked ? ' evc-noenergy' : '') +
      (expanded ? ' evc-expanded' : '') +
      (done && justDoneUid === ev.uid ? ' evc-just-done' : '') +
      (isHard || isKey || isInc ? ' evc-key' : '') + (isHard && !done ? ' evc-required' : ''));
    card.setAttribute('data-event', ev.uid);
    /* 卡头是展开开关，选项区在卡内（嵌套按钮不合法，故开关只挂卡头）。 */
    var head = h('div', 'evc-head');
    head.setAttribute('role', 'button');
    head.setAttribute('aria-haspopup', 'dialog');
    head.setAttribute('aria-label', cleanVisible(ev.title) + (done ? '，查看已办回执' : locked ? '，暂不可办理' : '，打开详情办理'));
    head.setAttribute('aria-disabled', locked ? 'true' : 'false');
    head.tabIndex = 0;
    card.appendChild(head);

    var top = h('div', 'evc-top');
    /* 卡面徽标至多 2 枚（2026-12-21 瘦身）：一枚状态（必办/重点/
     * 急/恶化/头等取最高优先）+ 一枚代价（大事/项目节点/会议/阅知/
     * 占亲办在代价里说）。来源标（本部门事务/重点事项）与标题或
     * 重点徽标重复，整枚删除。
     * 「必办」只给真正堵门的派生事项（3.5.12）；重点事项（key）可拖，
     * 不标必办。突发不进列表卡，此处不输出其标签。 */
    var cardBadge = isHard ? ['evc-urg key', '必办']
      : isKey ? ['evc-urg', '重点']
      : attrBadges(ev, done)[0] || null;
    if (cardBadge) top.appendChild(h('span', cardBadge[0], cardBadge[1]));
    if (!done) {
      top.appendChild(h('span', 'evc-cost' + (ev.major ? ' major' : ''),
        ev.isMeeting ? '会议 · 占亲办 1'
        : ev.briefing ? '阅知 · 不占亲办'
         : (isHard && !isInc) ? '必办 · 不占亲办 · 躲不过去'
        : (ev.major ? '大事 · ' : '') +
          (ev.projectName ? '项目节点 · ' : '') + '占亲办 1'));
    }
    head.appendChild(top);

    head.appendChild(h('div', 'evc-title', cleanVisible(ev.title)));
    /* 展开时正文在选项区上方完整出现，卡面摘要与之重复，隐藏省一屏高度。 */
    if (!done) head.appendChild(h('div', 'evc-sum', summaryText(ev.body)));


    var ft = h('div', 'evc-ft');
    if (done) {
      var rec = (s.monthEvents.done || []).filter(function (r) { return (r.uid || r.id) === ev.uid; })[0] || {};
      var status = receiptStatus(rec);
      ft.appendChild(h('span', 'evc-done-tag', status + ' · 回执 ›'));
      head.setAttribute('aria-label', cleanVisible(ev.title) + '，' + status + '，查看回执');
      if (rec.caseId) {
        var result = h('div', 'evc-result', cleanVisible(rec.outcome || ''));
        result.style.cssText = 'font-size: var(--fs-sm);line-height:1.6;margin-top: var(--st-sp-8);color:var(--ink-2);';
        head.appendChild(result);
      }
    } else if (noEnergy && !locked) {
      ft.appendChild(h('span', 'evc-noenergy-tag', '亲办件数已满 · 将自动交办/暂缓 ›'));
    } else if (waitReview) {
      ft.appendChild(h('span', 'evc-lock-tag', '先处理组织审查'));
    } else if (waitInc) {
      ft.appendChild(h('span', 'evc-lock-tag', '先处置突发事件'));
    } else if (waitOffer) {
      ft.appendChild(h('span', 'evc-lock-tag', '先完成择岗'));
    }
    /* 正常可办卡不再固定一行「办理 ›」：整卡头可点，每卡省约 29px，
     * 六张卡一屏多放一件。已办/锁定/名额满的状态行保留。 */
    if (locked) head.setAttribute('aria-label', cleanVisible(ev.title) + '，暂不可办理：' + ft.textContent);
    head.appendChild(ft);

    function open() {
      if (locked) {
        if (V.ui) V.ui.notice('暂不可办理：' + ft.textContent + '。先处理上面那件，这件会自动解锁。');
        return;
      }
      if (done) openReceipt(s, ev);
      else if (s.over) openEndingSheet(s);
      else openEventDrawer(s, ev, onChange);
    }
    head.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
    head.addEventListener('click', open);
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
    var mask = h('div', 'cfg-panel form-' + (opt.form || 'half'));
    var sheet = h('div', 'cfg-sheet');
    if (opt.className) sheet.classList.add(opt.className);
    /* data-level：按当前 app.js 统一工厂实现，.cfg-panel 与 .cfg-sheet 都带
     * （sheet() 两处 setAttribute、sheetEscHandler 用 .cfg-panel[data-level] 取最顶层）；
     * 两处都挂可同时兼容带属性 / 不带属性的 .cfg-panel 选择器。 */
    var level = opt.level || 'L4';
    sheet.setAttribute('data-level', level);
    mask.setAttribute('data-level', level);

    /* 抽屉把手与 app.js sheet() 同款：真元素可拖拽关闭。
     * 此前事件抽屉没有把手、拖不动，标题还被 form-half 的 padding-top 贴顶。 */
    var grab = h('div', 'sheet-grab');
    grab.setAttribute('aria-hidden', 'true');
    grab.appendChild(h('i'));
    sheet.appendChild(grab);
    var head = h('div', 'st-head');
    var title = h('div', 'st-title', opt.title || '');
    title.id = 'ev-detail-title';
    var titleWrap=h('div','st-title-wrap'); titleWrap.appendChild(title);
    if(opt.subtitle) titleWrap.appendChild(h('div','st-subtitle',opt.subtitle));
    head.appendChild(titleWrap);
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
    (function () {
      var sy = 0, dy = 0, drag = false;
      grab.addEventListener('pointerdown', function (e) {
        if (!mask.classList.contains('form-half')) return;
        drag = true; sy = e.clientY; dy = 0;
        try { grab.setPointerCapture(e.pointerId); } catch (err) {}
        sheet.style.transition = 'none';
      });
      grab.addEventListener('pointermove', function (e) {
        if (!drag) return;
        dy = Math.max(0, e.clientY - sy);
        sheet.style.transform = 'translateY(' + dy + 'px)';
      });
      function end(cancelled) {
        if (!drag) return;
        drag = false;
        if (!cancelled && dy > 70) {
          sheet.style.transition = 'transform 200ms cubic-bezier(.32,.72,.24,1)';
          sheet.style.transform = 'translateY(100%)';
          setTimeout(closeSheet, 200);
        } else {
          sheet.style.transition = 'transform 220ms cubic-bezier(.32,.72,.24,1)';
          sheet.style.transform = '';
        }
        dy = 0;
      }
      grab.addEventListener('pointerup', function () { end(false); });
      grab.addEventListener('pointercancel', function () { end(true); });
    })();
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

  /* 结算被挡时的提示文案：与列表卡锁定口径一致，取 blockingPriority
   * 真源在审查/突发/择岗三项中的最高阻断（必办/述职不挡结算）。 */
  function blockedNotice(s) {
    var top = blockingPriority(s, { only: ['review', 'incident', 'offer'] });
    if (top === 'review') return '先处理组织审查，才能办理其他事项';
    if (top === 'incident') return '先处置' + ((incidentList(s)[0] || {}).suddenLabel || '突发事件') + '，才能办理其他事项';
    if (top === 'offer') return '先完成择岗，才能办理其他事项';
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
      level: 'L4', form: 'popup', title: cleanVisible(ev.title),
      foot: function (foot) { foot.appendChild(h('span', 'muted', '回顾这次处理')); }
    }, [{ key: 'receipt', tab: '', build: function (pane) {
      pane.appendChild(h('div', 'receipt-state', receiptStatus(rec)));
      pane.appendChild(h('h2', 'receipt-label',
        '当时选择' + (rec.disposition ? '（处置）' : rec.meetingVotes ? '（会议表决）' : '（亲自办）')));
      pane.appendChild(h('div', 'ev-detail-body', cleanVisible(rec.text || '此存档未记录选择文本。')));
      pane.appendChild(h('h2', 'receipt-label', '办理结果'));
      pane.appendChild(h('div', 'ev-detail-body', cleanVisible(rec.outcome || '此存档未记录结果文本。')));
      /* 会议票型呈现（审计残余7）：core2 班子会议逐成员票向。 */
      if (rec.meetingVotes && rec.meetingVotes.length) {
        pane.appendChild(h('h2', 'receipt-label',
          cleanVisible(rec.meetingName || '会议') + '票向'));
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
        row.appendChild(h('dd', null, (Math.round(n) > 0 ? '+' : '') + Math.round(n)));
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
    var eventsTab = document.querySelectorAll('.ev-subtab')[0];
    if (eventsTab && !eventsTab.classList.contains('on')) eventsTab.click();
    var first = document.querySelector('.evc:not(.evc-done) .evc-head[aria-disabled="false"]');
    if (first) { first.focus(); first.scrollIntoView({ block: 'start' }); }
  };
  /* 验收用：?open=N 直接展开第 N 张卡的选项（N 从 1 起，按当前排序；仅供自检截图） */
  EV.openByIndex = function (s, n, onChanged) {
    if (!s || !s.monthEvents || !s.monthEvents.items) return false;
    var arr = sortEvents(s, ST.svc.gen.instances(s).filter(function (ev) {
      return !ev.incident && !isDone(s, ev.uid);
    }));
    var ev = arr[(n || 1) - 1];
    if (!ev) return false;
    evSubTab = ev.isMeeting ? 'meetings' : 'events';
    (onChanged || function () {})();
    openEventDrawer(s, ev, onChanged);
    return true;
  };


  /* 底部抽屉面板（A版）：正文 + 选项同抽屉，点选即办并关抽屉，
   * 回到信息流自己挑下一件，不用队列替玩家决定顺序。 */
  function buildInlinePanel(s, ev, onChanged) {
    var panel = h('div', 'ev-inline');

    /* 段一「事务描述」：至多一枚增量徽标 + 正文，一屏一段。
     * sheet 标题已有「事件/会议 · 事项名」，来源/会议/项目节点
     * 徽标与之重复，删除（detailBadge 只留必办/大事等增量）。 */
    function buildDesc(pane) {
      var question = h('div','ev-question');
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
        /* 简报瘦身（2026-12-21）：至多 3 区、每区至多 2 行；
         * 生成侧已按逾期/账目/项目优先取舍，此处再兜底截断，
         * 旧存档/缓存分区也不会撑爆详情。 */
        ev.briefingSections.slice(0, 3).forEach(function (sec) {
          var box = h('section', 'brief-sec');
          box.appendChild(h('h3', 'brief-sec-t', cleanVisible(sec.label)));
          var ul = h('ul', 'brief-list');
          (sec.lines || []).slice(0, 2).forEach(function (line) {
            ul.appendChild(h('li', null, cleanVisible(line)));
          });
          box.appendChild(ul);
          brief.appendChild(box);
        });
        question.appendChild(brief);
      } else {
        question.appendChild(h('div', 'ev-detail-body', cleanVisible(mainText)));
      }
      pane.appendChild(question);
      if (history.length) {
        var hdetails = h('details','ev-supporting');
        hdetails.appendChild(h('summary',null,'查看前情'));
        hdetails.appendChild(h('div','ev-detail-body',cleanVisible(history.join('\n'))));
        pane.appendChild(hdetails);
      }
      if (supporting.length) {
        var details = h('details','ev-supporting');
        details.appendChild(h('summary',null,'看看背景和分工'));
        details.appendChild(h('div','ev-detail-body',cleanVisible(supporting.join('\n'))));
        pane.appendChild(details);
      }
      if (ev.isMeeting) {
        /* 提出人是增量信息；占亲办口径在表态组标题里说，不重复。 */
        var proposer = meetingProposer(ev);
        if (proposer) pane.appendChild(h('p', 'meeting-route', '提出人：' + proposer));
      }
    }

    /* 会议票型倾向（选项之后）：以硬推为基准测算，只给倾向与理由，
     * 不报精确票数；异议只露前 3，其余折叠（voteListEl）。 */
    function buildVotes(pane) {
      if (!ev.isMeeting) return;
      try {
        var MC = ST.svc.matterCore, core = s.core2;
        var topic = ev.meetingTopic;
        if (MC && MC.teamVote && core && topic && typeof topic === 'object') {
          var preview = MC.teamVote(core, core.seatProfile, topic, 'aggressive');
          var votes = (preview.votes || []).filter(function (v) { return !v.isPlayer; });
          if (votes.length) {
            /* 票型折叠一行：展开卡一屏先放选项，倾向点开再看。 */
            var det = h('details', 'ui-fold ev-votes-fold');
            det.appendChild(h('summary', null, '与会倾向（硬推基准）›'));
            det.appendChild(voteListEl(votes, { foldSupport: true, tendency: true }));
            pane.appendChild(det);
          }
        }
      } catch (e) {}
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
        { key: 'authority', base: 2 },
        { key: 'read', base: 3 },
        { key: 'meeting', base: 0 }
      ];
      function groupKeyOf(o) {
        return o.core2Disposition ? 'disposition'
          : o.personal && o.attentionCost ? 'personal'
          : o.personal ? 'authority' : 'read';
      }
      var isMeeting = !!ev.isMeeting;
      /* 会议详情只留四种表态（沟通/硬推/圆融/暂缓），通用处置项是
       * 假入口（结算必失败），整组不展示。必办同理：不可交办/暂缓/退回，
       * disposition 组在抽屉里是假入口，一并过滤（只留亲自定案）。 */
      var meetingOrder = { robust: 0, harmonious: 1, aggressive: 2, delay: 3 };
      var entries = ev.opts.map(function (o, i) {
        return { o: o, i: i, group: isMeeting ? 'meeting' : groupKeyOf(o) };
      }).filter(function (e) {
        return !((isMeeting || ev.required) && e.o.core2Disposition);
      })
        .sort(function (a, b) {
          if (!isMeeting) return a.i - b.i;
          var ao = meetingOrder[meetingStrategy(a.o)], bo = meetingOrder[meetingStrategy(b.o)];
          return ((ao == null ? 9 : ao) - (bo == null ? 9 : bo)) || (a.i - b.i);
        });
      function availOf(entry) {
        if (isMeeting) {
          var c = meetingOptCost(entry.o);
          return c === 0 || attLeft == null || attLeft >= c;
        }
        return entry.o.available !== false;
      }
      var groups = GROUP_DEFS.map(function (def) {
        var rows = entries.filter(function (e) { return e.group === def.key; });
        return { key: def.key, base: def.base, rows: rows,
          hasAvailable: rows.some(function (e) { return availOf(e); }) };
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
            return '亲自办 · 亲办件数已满' + (attLeft != null ? '（还剩 ' + attLeft + ' 件）' : '');
          }
          return (ev.required && !ev.incident) ? '亲自定案（必办不占亲办）' : '亲自办（占亲办 1 件）';
        }
        if (g.key === 'meeting')
          return '会议表态 · 沟通/圆融占亲办 1 件，硬推/暂缓不占' +
            (attLeft != null ? '（亲办还剩 ' + attLeft + ' 件）' : '');
        if (g.key === 'disposition')
          return '交办/暂缓（不占亲办）· 不选则进下月自动处置' + (personalBlocked && g.hasAvailable ? ' · 现在可直接选' : '');
        if (g.key === 'authority') return '授权决定 · 不占亲办';
        return '阅知';
      }
      if (personalBlocked) {
        var need0 = Math.min.apply(null, personalGroup.rows.map(function (e) { return e.o.attentionCost || 0; }));
        opts.appendChild(h('div', 'ev-energy-banner',
          '本月亲办' + (attLeft != null && attLeft > 0 ? '只剩 ' + attLeft + ' 件' : '件数已用完') +
          '。出路：选下面不占亲办的交办/暂缓/退回，' +
          '或关掉这件、直接进入下月，余下的会自动交办或暂缓。'));
      }
      var shown = 0;
      /* 单个选项按钮：展示短句，完整标签进 aria-label/title；
       * 结算仍传原始下标 i（entry.i），展示重排/折叠都不动它。 */
      function renderEntry(entry, siblings) {
        var o = entry.o, i = entry.i;
        var b = h('button', 'opt-btn');
        b.setAttribute('type', 'button');
        b.setAttribute('role', 'button');
        b.setAttribute('data-opt-index', String(i));
        b.setAttribute('data-opt-group', entry.group);
        var letter = String.fromCharCode(65 + (isMeeting ? shown++ : i));
        var k = h('span', 'k', letter);
        k.setAttribute('slot', 'start');
        b.appendChild(k);
        /* 禁用原因改由组标题 + 右侧徽章明说，正文尾巴上的「（注意力不足）/
         * （授权程序中不可用）」与之重复，展示时去掉（数据原文不动）。 */
        var label = String(o.text || '')
          .replace(/（本月亲办件数已满）$/, '').replace(/（精力不足）$/, '').replace(/（注意力不足）$/, '')
          .replace(/（授权程序中不可用）$/, '');
        var fullLabel = cleanVisible(label);
        var shortLabel = shortOptLabel(label, siblings);
        b.appendChild(h('span', 't', shortLabel));
        var chipText = null;
        if (isMeeting)
          chipText = meetingOptCost(o)
            ? (availOf(entry) ? '占亲办 1 件' : '亲办已满') : '不占亲办';
        else if (o.personal && o.attentionCost && o.available === false)
          chipText = '亲办已满'; /* 可用亲办的代价组标题已说，不逐钮重复 */
        else if (o.core2Disposition && o.available === false)
          chipText = '授权程序中';
        if (chipText) {
          var chip = h('span', 'ui-chip', chipText);
          chip.setAttribute('slot', 'end');
          b.appendChild(chip);
        }
        b.setAttribute('aria-label', letter + '，' + fullLabel +
          (chipText ? '，' + chipText : ''));
        if (shortLabel !== fullLabel) b.setAttribute('title', fullLabel);
        if (!availOf(entry)) {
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
          if (!availOf(entry)) {
            if (V.ui) V.ui.notice(o.core2Disposition ?
              '该处置当前不可用（授权程序中），请改选其他方式。' :
              isMeeting ? '本月亲办件数已满。沟通/圆融占 1 件，可改选不占亲办的硬推/暂缓，或关掉进下月缺席委托投票。' :
              '本月亲办件数已满。可以改选不占亲办的交办/暂缓/退回，或关掉直接进下月自动处置。');
            return;
          }
          closeSheet();
          resolveWithFeedback(s, ev, i, onChanged);
        });
        return b;
      }
      groups.forEach(function (g) {
        var siblings = g.rows.map(function (e) { return e.o.text; });
        if (g.key === 'disposition') {
          /* 交办/暂缓/退回折叠成一行可展开（2026-12-21 瘦身）：
           * 首屏先看亲办选法，处置不占四行。亲办已满时处置是唯一
           * 出路，自动展开，不让玩家对着折叠行猜。必办/会议/突发
           * 本就没有处置组（生成侧为空），此处不产生入口。 */
          var fold = h('details', 'ui-fold ev-disposition-fold ev-dispo-fold');
          fold.style.cssText = 'display:grid;gap:8px;';
          if (personalBlocked && g.hasAvailable) fold.setAttribute('open', '');
          fold.appendChild(h('summary', null,
            '交办/暂缓/退回 · 不占亲办' +
            (personalBlocked && g.hasAvailable ? ' · 现在可直接选' : ' · 不选自动处置') + ' ›'));
          g.rows.forEach(function (entry) {
            fold.appendChild(renderEntry(entry, siblings));
          });
          opts.appendChild(fold);
          return;
        }
        opts.appendChild(h('div', 'ev-opt-group', groupLabel(g)));
        /* 亲办首屏至多 4 个（会议恒 4 表态）；万一生成侧多于 4，
         * 其余折叠保留入口，不删选法、不改结算下标。 */
        g.rows.slice(0, 4).forEach(function (entry) {
          opts.appendChild(renderEntry(entry, siblings));
        });
        if (g.rows.length > 4) {
          var extra = h('details', 'ui-fold ev-extra-fold ev-dispo-fold');
          extra.style.cssText = 'display:grid;gap:8px;';
          if (!g.rows.slice(0, 4).some(function (e) { return availOf(e); }) &&
              g.rows.slice(4).some(function (e) { return availOf(e); }))
            extra.setAttribute('open', '');
          extra.appendChild(h('summary', null, '其余选法 ›'));
          g.rows.slice(4).forEach(function (entry) {
            extra.appendChild(renderEntry(entry, siblings));
          });
          opts.appendChild(extra);
        }
      });
      pane.appendChild(opts);
    }

    buildDesc(panel);
    buildOpts(panel);
    buildVotes(panel);
    return panel;
  }

  function openEventDrawer(s, ev, onChanged) {
    openSheet({
      level: 'L4', form: 'half', className: 'ev-drawer',
      title: cleanVisible((ev.isMeeting ? '会议 · ' : '') + ev.title),
      subtitle: ev.isMeeting ? '看清议题与倾向，再表态'
        : ev.briefing ? '阅知不占亲办'
        : (ev.required && !ev.incident) ? '必办须亲自定案 · 不占亲办 · 定案前不能进下月'
        : '亲自办占 1 件，交办/暂缓不占'
    }, [{ key: 'detail', tab: '', build: function (pane) {
      pane.appendChild(buildInlinePanel(s, ev, onChanged));
    } }]);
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
      wrap.appendChild(h('div', 'ev-empty', '本月事务尚未生成。点下方胶囊进入下月。'));
      return wrap;
    }
    var MN2 = ['一','二','三','四','五','六','七','八','九','十','十一','十二'];
    var mh = h('div', 'ev-month-head');
    mh.appendChild(h('div', 'ev-month-big', MN2[s.date.m - 1] + '月'));
    var pendN = pendingCount(s);
    var budget = (s.monthEvents && s.monthEvents.attentionBudget) || 3;
    var usedN = Math.max(0, budget - Math.max(0, slotsLeft(s)));
    var msub = h('div', 'ev-month-sub',
      (pendN > 0 ? pendN + ' 件事等你定' : '本月的事都定了') +
      ' · 亲办 ' + usedN + '/' + budget);
    var dots = h('span', 'quota-dots');
    for (var qi = 0; qi < budget; qi++) {
      var qd = h('i', qi < usedN ? 'used' : null);
      dots.appendChild(qd);
    }
    msub.appendChild(dots);
    mh.appendChild(msub);
    wrap.appendChild(mh);
    var strip = projectStrip(s);
    if (strip) wrap.appendChild(strip);
    if (s.core2 && s.core2.month === 1) {
      wrap.appendChild(h('div', 'ev-hint ev-firstmonth',
        '点卡亲自办；普通事项右滑交办、左滑暂缓。'));
    }
    var blockers = h('div', 'ev-blockers');
    wrap.appendChild(blockers);
    var monthKey = [s.seed, s.date.y, s.date.m].join('-');
    if (listMonth !== monthKey) { evSubTab = 'events'; listMonth = monthKey; expandedUid = null; focusUid = null; userCollapsed = false; justDoneUid = null; }
    var arr = sortEvents(s, ST.svc.gen.instances(s).filter(function (ev) { return !ev.incident; }));
    /* 事件页子tab（2026-12-21 wang 纠正）：底部仍四tab，事件页顶部
     * 「事件N / 会议N」各带待处理数，点开只展示对应类型；已处理
     * 自动沉底置灰，不再待办/已办筛选胶囊。 */
    var breakdown = EV.pendingBreakdown(s);
    var evPending = breakdown.events, mtPending = breakdown.meetings;
    var sub = h('div', 'ev-subtabs');
    sub.setAttribute('role', 'tablist');
    [['events', '事件', evPending], ['meetings', '会议', mtPending]].forEach(function (t) {
      var b = h('button', 'ev-subtab' + (evSubTab === t[0] ? ' on' : ''));
      b.setAttribute('type', 'button');
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', evSubTab === t[0] ? 'true' : 'false');
      b.appendChild(h('span', null, t[1]));
      b.appendChild(h('span', 'ev-subtab-badge', String(t[2])));
      b.addEventListener('click', function () {
        evSubTab = t[0]; expandedUid = null; focusUid = null; userCollapsed = false;
        if (onChange) onChange();
      });
      sub.appendChild(b);
    });
    wrap.appendChild(sub);
    var list = h('div', 'ev-list ev-grid3');
    var empty = h('div', 'ev-empty');
    function sinkDone(evs) {
      return evs.slice().sort(function (a, b) {
        return (isDone(s, a.uid) ? 1 : 0) - (isDone(s, b.uid) ? 1 : 0);
      });
    }
    if (evSubTab === 'meetings') {
      var meetingEvs = sinkDone(arr.filter(function (ev) { return ev.isMeeting; }));
      if (!meetingEvs.length) {
        empty.textContent = '本月没有会议。';
        wrap.appendChild(empty);
      } else {
        var mz = h('section', 'ev-meetings');
        meetingEvs.forEach(function (ev) {
          var lock = lockState(s, ev);
          var expanded = false;
          var mc = h('div', 'ev-meeting-card' + (lock.done ? ' done' : '') + (lock.done && justDoneUid === ev.uid ? ' evc-just-done' : '') +
            (lock.locked ? ' locked' : '') + (expanded ? ' evc-expanded' : ''));
          mc.setAttribute('data-event', ev.uid);
          var mhead = h('div', 'ev-meeting-head');
          mhead.setAttribute('role', 'button'); mhead.tabIndex = 0;
          mhead.setAttribute('aria-haspopup', 'dialog');
          mhead.setAttribute('aria-disabled', lock.locked ? 'true' : 'false');
          mhead.setAttribute('aria-label', meetingTitle(ev) +
            (lock.done ? '，已表决，查看回执'
               : lock.locked ? '，暂不可办理：' + lock.lockText
              : '，打开详情表态'));
          mhead.appendChild(h('span', 'ev-meeting-tag', '会议'));
          mhead.appendChild(h('b', 'ev-meeting-title', meetingTitle(ev)));
          var proposer = meetingProposer(ev);
          mhead.appendChild(h('span', 'ev-meeting-meta',
            (proposer ? '提出：' + proposer + ' · ' : '') +
            (lock.done ? '已表决 · 回执 ›'
              : lock.locked ? lock.lockText
              : '待表决 · 沟通/圆融占 1 件 ›')));
          function toggleMeeting() {
            if (lock.done) openReceipt(s, ev);
            else if (lock.locked) {
              if (V.ui) V.ui.notice('暂不可办理：' + lock.lockText +
                '。先处理上面那件，这件会自动解锁。');
            }
            else if (s.over) openEndingSheet(s);
            else openEventDrawer(s, ev, onChange);
          }
          mhead.addEventListener('click', toggleMeeting);
          mhead.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleMeeting(); }
          });
          mc.appendChild(mhead);
          mz.appendChild(mc);
        });
        wrap.appendChild(mz);
      }
    } else {
      var evs = sinkDone(arr.filter(function (ev) { return !ev.isMeeting; }));
      evs.forEach(function (ev) {
        list.appendChild(wrapSwipe(s, ev, eventCard(s, ev, onChange), onChange));
      });
      wrap.appendChild(list);
      if (!evs.length) {
        empty.textContent = '本月待办已清，进下月即可。';
        wrap.appendChild(empty);
      }
    }

    /* 阻断横幅按 blockingPriority 真源顺序叠放：审查 > 突发 > 择岗
     * （必办提示随后，见下）。各条入口都在，最高阻断排最前。 */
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

    var incs = incidentList(s);
    if (incs.length) {
      var bar = h('div', 'inc-bar');
      bar.appendChild(h('span', 'inc-dot'));
      var txt = h('div', 'inc-bar-txt');
      txt.appendChild(h('b', null, incs[0].suddenLabel || '突发事件'));
      txt.appendChild(h('div', 'muted', '共 ' + incs.length + ' 件 · 须先处置，不占本月亲办件数'));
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
    var reqN = requiredLeft(s);
    if (reqN > 0) {
      wrap.appendChild(h('div', 'ev-hint warn',
        '有 ' + reqN + ' 件必办须亲自定案，不能交办暂缓，不占亲办件数；定案前不能进入下月。'));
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
      hd.appendChild(h('span', 'inc-urg', (ev.suddenLabel || '突发事件') + '·须先处置'));
      pane.appendChild(hd);
      pane.appendChild(h('div', 'inc-body', cleanVisible(ev.body)));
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
        b.appendChild(h('span', 't', cleanVisible(o.text)));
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
      level: 'L4', form: 'popup',
      title: cleanVisible(ev.title),
      foot: function (foot) {
        /* 常驻文字：如实说明本窗为强制处置、未处置则阻断本月其余事务 */
        foot.appendChild(h('span', 'muted', '须先处置，处置前本月其余事务暂停办理；不占本月亲办件数，不能交办暂缓'));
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
        level: 'L4', form: 'popup',
        title: out.outcome === 'none' ? '审查结论：无处分' : cleanVisible('审查结论：' + out.name),
        foot: function (foot) {
          foot.appendChild(h('span', 'muted', out.outcome === 'none'
            ? '本次核查结案，无处分，不记入处分档案。'
            : '处分决定已下达并入档；已审结事实清账，未审结事项继续核查。'));
        }
      }, [
        { key: 'all', tab: '', build: function (pane) {
          pane.appendChild(h('div', 'inc-body',
            out.outcome === 'none'
              ? cleanVisible('经审查，' + out.note + '。本次无处分，不记入处分档案。')
              : cleanVisible('给予你' + out.name + '处分。' + out.note + '。' +
                (s.over ? '' : '处分期内不得晋升、不得评优；') +
                '处分记录可在个人 · 档案 · 处分中查看。')));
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
      level: 'L4', form: 'popup',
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
      level: 'L4', form: 'full',
      title: cleanVisible('本局结束：' + (e ? e.name : '职务终止')),
      foot: function (foot) {
        foot.appendChild(h('span', 'muted', '本局已结束。处分记录可在结局卡片中查看；开新局后即是新档案。'));
      }
    }, [
      { key: 'all', tab: '', build: function (pane) {
        pane.appendChild(h('div', 'inc-body', cleanVisible((e && e.phrase) ? e.phrase : '到点下车。')));
        var settle = s.over && s.over.settlement;
        if (s.over && s.over.fullTitle)
          pane.appendChild(h('div', 'inc-body', cleanVisible('终局职务：' + s.over.fullTitle +
            ' · 在职 ' + s.over.years + ' 年 · ' + s.age + ' 岁')));
        if (settle) {
          var by = settle.achievementByAccount || {};
          pane.appendChild(h('div', 'inc-body', '政绩分账：条线 ' + (by.line || 0) +
            ' · 班子 ' + (by.leadership || 0) + ' · 其他 ' + (by.other || 0) +
            '（合计 ' + settle.achievementTotal + '）'));
          (settle.projects || []).slice(0, 5).forEach(function (pr) {
            pane.appendChild(h('div', 'inc-body', cleanVisible('项目交接：' + pr.name + ' · ' +
              pr.status + ' · 已结算政绩 ' + pr.achievementCredited)));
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
    if (ev) {
      evSubTab = ev.isMeeting ? 'meetings' : 'events';
      if (cb) cb();
      openEventDrawer(s, ev, cb);
    }
  };

  /* 切页时收起撤销条，避免旧快照跨页生效（app.setTab 调用）。 */
  EV.enterPage = function () { userCollapsed = false; dismissUndo(); };
  EV.slotsLeft = slotsLeft;
  EV.pendingCount = pendingCount;
  EV.requiredLeft = requiredLeft;
  EV.dispositionOnly = dispositionOnly;
  EV.doneCount = doneCount;
  EV.incidentPending = incidentPending;
  EV.pendingAnnualSelfEval = pendingAnnualSelfEval;
  EV.blockingPriority = blockingPriority;
  EV.BLOCKING_ORDER = BLOCKING_ORDER;

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
