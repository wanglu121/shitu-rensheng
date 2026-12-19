/* ============================================================================
 * L4-view / narrative.js —— 叙事层：档案读数 → 叙述文本（DESIGN-AI）
 * ----------------------------------------------------------------------------
 * 真源：DESIGN-AI §1.1 可溯源 / §3 结局评语规格 / §4 无 AI 兜底（硬要求）
 *       / §4.2 AI 润色（可选层，失败静默回落）。
 * 2026-12-19 挂账 B 落地。
 *
 * 分层（真源 DESIGN-AI §2 三层结构）：
 *   档案(record) → 叙事(narrative.js) → 展示(UI)
 *
 * 核心信条（真源开篇）：**AI 只能解释，不能改命。**
 *   叙述**不得**创造任何新事实、新数值、新因果。它只做三件事：
 *     ① 解释——把已发生的机制变化翻译成人话；
 *     ② 回响——让玩家看见过去选择留下的痕迹；
 *     ③ 视角——从当事人之外的角度看一眼这件事。
 *
 * 硬约束（守四句准则 + DESIGN-AI §1.1）：
 *   · **输入只有档案**：只读 record 投影（ledger/career/annual）与结局档位，
 *     不读 attrs 全量、不读引擎内部状态——让叙述层看到全部状态，它就会开始"编"；
 *   · **纯函数**：不写 state、不改数值，叙述只是"解释已发生的事"；
 *   · **兜底必须完整**：没有 AI 服务时，模板版也要产出三段完整评语（真源硬要求）；
 *   · **AI 失败静默回落**：润色抛错/超时/未配置 → 用回模板版，玩家看不出区别。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var V = ST.view = ST.view || {};
  V.narrative = V.narrative || {};

  var N = V.narrative;

  /* ---- 档案属性 → 中文（只用于叙述措辞，不改数值） ---- */
  var ATTR_WORD = {
    pol: '政绩', rep: '口碑', sub: '僚属', net: '人脉',
    risk: '风险', health: '身体'
  };
  /* 属性方向：risk（风险暴露）越高越坏，其余越高越好。
     故"代价"那一笔的取法与措辞要分属性：
     risk 取**正** delta（风险上升才是坏事），其余取**负** delta（变少才是代价）。 */
  var ATTR_INVERT = { risk: true };

  function num(v) { return (typeof v === 'number' && isFinite(v)) ? v : 0; }
  function r1(v) { return Math.round(num(v) * 10) / 10; }
  function ymText(y, m) { return y + '年' + m + '月'; }

  /* ======================================================================
   * 档案读数：把 record 投影成叙述层唯一允许看到的输入。
   * 真源 §1.1：让 AI 看到全部状态，它就会开始"编"。
   * ==================================================================== */
  N.readArchive = function (s) {
    if (!s) return null;
    var R = ST.svc.record;

    /* 账本：只取近若干条（叙述只需要"最近发生了什么"） */
    var ledger = [];
    if (R && R.trace) {
      try {
        /* record.trace(s, attr, lens, limit) —— 按属性取账本近 N 条。
         * 六个属性各取近 3 条，够"解释最近的事"，又不至于把整本账塞给叙述层。 */
        var attrs = ['pol', 'rep', 'sub', 'net', 'risk', 'health'];
        for (var i = 0; i < attrs.length; i++) {
          var rows = R.trace(s, attrs[i], null, 3) || [];
          rows.forEach(function (r) {
            ledger.push({
              attr: r.attr || attrs[i],
              delta: num(r.delta),
              y: num(r.y), m: num(r.m),
              lens: r.lens || 'local',
              source: r.source || null,
              note: r.note || null,
              tier: r.tier || null
            });
          });
        }
      } catch (e) { ledger = []; }
    }
    ledger.sort(function (a, b) { return (b.y * 12 + b.m) - (a.y * 12 + a.m); });

    /* 任职区间 */
    var career = [];
    if (R && R.career) {
      try {
        career = (R.career(s) || []).map(function (c) {
          return {
            startY: num(c.startY), startM: num(c.startM),
            endY: num(c.endY), endM: num(c.endM),
            lv: num(c.lv), title: c.title || '', dept: c.dept || '',
            chief: !!c.chief, current: !!c.current
          };
        });
      } catch (e) { career = []; }
    }

    /* 年度节点（第三方视角的依据） */
    var annual = [];
    if (R && R.annualOf) {
      try {
        annual = (R.annualOf(s) || []).map(function (a) {
          return { year: num(a.year), kind: a.kind || '', band: a.band || a.tier || null,
            score: (typeof a.score === 'number' ? a.score : null), note: a.note || null };
        });
      } catch (e) { annual = []; }
    }

    /* 结局档位（定调的依据） */
    var ending = (s.over && s.over.ending) ? {
      key: s.over.ending.key, name: s.over.ending.name || '',
      phrase: s.over.ending.phrase || ''
    } : null;

    return {
      ledger: ledger,
      career: career,
      annual: annual,
      ending: ending,
      cvLog: (s.cvLog || []).length,
      punishN: (s.punish || []).length,
      fallenN: (s.people || []).filter(function (p) { return p && p.fallen; }).length,
      peopleN: (s.people || []).length
    };
  };

  /* ======================================================================
   * 兜底模板版：档案读数 → 三段评语（真源 §3 规格 + §4.1 示例）
   * 顺序固定：定调(1句) → 履历回响(2~3句) → 关系落点(1~2句)
   * ==================================================================== */
  N.template = function (s) {
    var A = N.readArchive(s);
    if (!A) return null;
    var lines = [];
    var src = { tone: [], echo: [], cost: [] };   /* 每句的档案出处（可溯源） */

    /* ---- 段一 定调（依据：结局档位） ---- */
    var tone = '';
    var e = A.ending;
    if (e && e.phrase) {
      tone = e.phrase;
      src.tone.push('ending.phrase');
    } else if (e && e.name) {
      tone = '这一局，止于「' + e.name + '」。';
      src.tone.push('ending.name');
    } else {
      tone = '这一局，到此为止。';
      src.tone.push('ending.none');
    }
    lines.push({ seg: 'tone', text: tone, src: src.tone });

    /* ---- 段二 履历回响（依据：record.career + cvLog） ---- */
    var echo = [];
    var care = A.career;
    if (care.length) {
      var first = care[0], last = care[care.length - 1];
      /* 时长口径：**不用 career 的 endY/endM 算**——record.career 里 end 是
       * 「本段起始月」（只有相邻同岗合并时才被更新），拿它减 start 恒得 0。
       * 正确口径用局内年：s.date.y 是**局内序号年**（1 = 第 1 年），
       * 而 cal.baseOf 是**公历年基准**（2026），两者不可直接相减
       * （公历年 = base + (date.y - 1)），故在職年数 = 局内年。
       * 与旧 UI「在职 N 年」同一真源，两处显示一致。 */
      var endY = (s.over && s.over.y) ? num(s.over.y) : num(s.date && s.date.y);
      var yrs = Math.max(0, endY - 1);
      var place = (last && last.dept) || (first && first.dept) || '';
      var lv0 = first ? first.lv : 0, lv1 = last ? last.lv : 0;
      var s1 = '你在' + (place || '任上') + '待了' + yrs + '年';
      if (lv1 > lv0) s1 += '，从' + lv0 + '级做到' + lv1 + '级';
      s1 += '。';
      echo.push({ text: s1, src: ['record.career', 'date.y'] });

      /* 办结数量（依据：cvLog 计数） */
      if (A.cvLog > 0) {
        echo.push({
          text: '这些年经你手办结的事，档上记着' + A.cvLog + '件。',
          src: ['cvLog']
        });
      }
    } else {
      echo.push({ text: '你的履历很短，短到县里的档案还没来得及记下什么。', src: ['record.career'] });
    }
    /* 年度节点（第三方视角） */
    var ann = A.annual.filter(function (a) { return a.kind === 'appraisal'; });
    if (ann.length) {
      var lastA = ann[ann.length - 1];
      echo.push({
        text: lastA.year + '年，组织对你的评价是「' +
          ({ fail: '不合格', pass: '合格', good: '良好', excellent: '优秀' }[lastA.band] || '合格') + '」。',
        src: ['record.annual']
      });
    }
    echo.forEach(function (x) { lines.push({ seg: 'echo', text: x.text, src: x.src }); });

    /* ---- 段三 关系落点（依据：record.ledger 近条 + people 状态） ---- */
    var cost = [];
    /* 取账本里变化最大的一条，做"解释"——真源 §3.3「走到这一步你付出了什么代价」。
     * note 是账本原文（多为中文短语，如"项目链·已结算"），此处加引号引用；
     * note 缺失或不像人话（纯 id/英文/过长）时降级为不引原文，只说属性变化——
     * 叙述宁可朴素，也不该把内部标记甩给玩家。 */
    var top = null;
    for (var j = 0; j < A.ledger.length; j++) {
      var r = A.ledger[j];
      var inv = !!ATTR_INVERT[r.attr];
      /* inv（risk）：正 delta 才是代价；其余：负 delta 才是代价 */
      var isCost = inv ? (r.delta > 0) : (r.delta < 0);
      if (!isCost) continue;
      if (!top) { top = r; continue; }
      var topInv = !!ATTR_INVERT[top.attr];
      /* 同一属性比幅度，跨属性比绝对值 */
      var worse = (top.attr === r.attr)
        ? (inv ? (r.delta > top.delta) : (r.delta < top.delta))
        : (Math.abs(r.delta) > Math.abs(top.delta));
      if (worse) top = r;
    }
    if (top) {
      var w = ATTR_WORD[top.attr] || top.attr;
      var inv2 = !!ATTR_INVERT[top.attr];
      var note = (top.note || '').trim();
      var readable = note && note.length <= 24 && /[\u4e00-\u9fa5]/.test(note);
      /* 措辞随方向：正向属性变少 = 少了一截；risk 变多 = 多了一截 */
      cost.push({
        text: '档案里压得最重的一笔，是' + ymText(top.y, top.m) + '那' +
          (readable ? '「' + note + '」' : '一件事') + '——' + w +
          (inv2 ? '多了一截。' : '少了一截。'),
        src: ['record.ledger']
      });
    }
    if (A.fallenN > 0) {
      cost.push({
        text: '当初替你说话的人，如今有' + A.fallenN + '个已经不在那个位置上了。',
        src: ['people.fallen']
      });
    } else if (A.peopleN > 0) {
      cost.push({
        text: '这些年留在你身边的，还有' + A.peopleN + '个人。',
        src: ['people']
      });
    }
    if (A.punishN > 0) {
      cost.push({
        text: '处分记录留了' + A.punishN + '条，那是你带走的。',
        src: ['punish']
      });
    }
    if (!cost.length) {
      cost.push({ text: '这一局，你没欠谁什么，也没留下什么。', src: ['record.ledger'] });
    }
    cost.forEach(function (x) { lines.push({ seg: 'cost', text: x.text, src: x.src }); });

    return { lines: lines, segments: { tone: 1, echo: echo.length, cost: cost.length },
      basedOn: 'template' };
  };

  /* ======================================================================
   * AI 润色层（真源 §4.2，可选）
   *   接口契约：polish(draft, archive) → { lines } 或 null
   *   失败静默回落：抛错/超时/未配置/返回非法 → 一律用模板版，玩家看不出区别。
   * 本项目**不内置任何 AI 服务**（无 fetch/XHR 基础、无 key 存储方案落地），
   * 故这里提供的是**可插拔接口位**而非具体实现：外部注册 polisher 即可启用，
   * 未注册时恒走模板版。注册方须自行保证"只读传入的 archive、不得改数值"。
   * ==================================================================== */
  var polisher = null;

  N.setPolisher = function (fn) { polisher = (typeof fn === 'function') ? fn : null; };
  N.hasPolisher = function () { return !!polisher; };

  /* AI 润色入口：永远是"包在 try 里"的，任何异常都不外泄。 */
  N.polish = function (s) {
    var draft = N.template(s);
    if (!draft || !polisher) return draft;         /* 无 AI → 模板版 */
    var A = N.readArchive(s);
    var out = null;
    try {
      out = polisher(draft, A);
    } catch (e) {
      out = null;                                  /* 抛错 → 静默回落 */
    }
    if (!out || !Array.isArray(out.lines) || !out.lines.length) return draft;
    /* 校验：每段必须有内容，且不得凭空多出段落（润色只改写，不该改结构） */
    var segs = { tone: 0, echo: 0, cost: 0 };
    for (var i = 0; i < out.lines.length; i++) {
      var ln = out.lines[i];
      if (!ln || typeof ln.text !== 'string' || !ln.text.trim()) return draft;
      if (!segs.hasOwnProperty(ln.seg)) return draft;
      segs[ln.seg]++;
    }
    if (!segs.tone || !segs.echo || !segs.cost) return draft;
    return { lines: out.lines, segments: segs, basedOn: 'ai' };
  };

  /* 结局评语入口（供 UI 调用）：
   * 拿不到叙述（异常/未结束）时返回 null，UI 自行处理——不让叙述层抛到界面层。 */
  N.endingNarrative = function (s) {
    try {
      return N.polish(s);
    } catch (e) {
      try { return N.template(s); } catch (e2) { return null; }
    }
  };

  /* 单行文本（UI 方便直接铺）：三段用空行隔开 */
  N.endingText = function (s) {
    var n = N.endingNarrative(s);
    if (!n) return '';
    var segs = { tone: [], echo: [], cost: [] };
    n.lines.forEach(function (ln) { if (segs[ln.seg]) segs[ln.seg].push(ln.text); });
    var out = [];
    if (segs.tone.length) out.push(segs.tone.join(''));
    if (segs.echo.length) out.push(segs.echo.join(''));
    if (segs.cost.length) out.push(segs.cost.join(''));
    return out.join('\n\n');
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
