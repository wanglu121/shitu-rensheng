/* 语料渲染层（事件系统重构第一步：收拢，行为完全不变）。
 * 职责：给定模板、岗位存档与条件（caseFacts），产出正文、选项文本与结算说法。
 * 只读消费条件：不挑选条件、不落盘、不推进存档随机流；条件的选择、指纹与
 * 结算状态（select/allocate/mark/key/result）仍归调度侧 scenario-fill。
 * canon（设定档）参数为第三步预留：当前传入不影响输出。
 * 迁移自 scenario-fill 的组装与结算文案；后续 foundation-events 的职责行、
 * 选项包装与 instantiate 的槽位渲染入口陆续并入本模块。 */
(function (ST) {
  'use strict';
  var C = ST.content;
  var corpus = C.corpus = {};
  var decisions = ['accomplish', 'tradeoff', 'procedural', 'improper'];

  /* —— 待核事项与结算的日常说法 —— */
  var pendingLabels = {
    '原件补核': '补齐原件', '版本差异复核': '弄清两版差异',
    '未覆盖部分补证': '补上剩下的证明', '共用前置核定': '确认共同前提',
    '完整复核排期': '安排剩下的检查', '专业复核意见': '等专业意见',
    '扩大核验范围': '多查一些异常', '本期未覆盖余项': '做完剩下的工作',
    '有权环节复核': '等负责人回复'
  };
  corpus.pendingText = function (items) {
    return items.map(function (key) { return pendingLabels[key] || key; }).join('、');
  };
  /* 回执扩池（2026-12-13 第二轮）：回执 = 宣布文本 + 结算说法，两段原来
   * 都是固定句，每张卡的回执一字不差。各状态备几个变体，按「uid+状态+待核」
   * 哈希确定性取用（回执进 history/cvLog 是持久记录，必须重建稳定）。
   * 待核句保留固定尾巴「事情还没全部解决」，测试与玩家口径都认这句。 */
  corpus.outcome = function (result, uid) {
    var h = textHash(String(uid || '') + ':' + result.status + ':' + (result.pending || []).join(','));
    function pick(pool) { return pool[h % pool.length]; }
    if (result.status === 'improper') return pick([
      '事情没查清就被算成完成，问题和这次选择都记下了',
      '没核完就按办结处理，问题与这次的选择都留了记录',
      '查清之前就销号，问题登记在案，这次处理方式也记下了'
    ]);
    if (result.pending.length) return pick([
      '这次先做到这里，还要' + corpus.pendingText(result.pending) + '。事情还没全部解决。',
      '本轮先办到这里，接下来还要' + corpus.pendingText(result.pending) + '。事情还没全部解决。',
      '能核的先核了，剩下还要' + corpus.pendingText(result.pending) + '。事情还没全部解决。'
    ]);
    return pick([
      '该查的已经查清，接下来由相应负责人继续处理。',
      '该核的都核清了，后续由相应负责人接着办。',
      '能核实的都核实了，剩下的事交给相应负责人跟进。'
    ]);
  };

  /* —— 月度形势的说法（第四步：来源配额主题化）——
   * 主题的抽取与配额数值在 supply.S.THEMES / themeOf，这里只放玩家可见文案。
   * label 显示在月待办标题旁；note 是一句形势引子，让配额波动「有事可指」。 */
  corpus.monthThemes = {
    normal:      { label: '常规推进', note: '' },
    bureauPush:  { label: '上级专项', note: '上面盯得紧，专项任务压下来了' },
    peopleFocus: { label: '民生集中', note: '近期民意反映集中，群众身边的事优先办' },
    yearEnd:     { label: '年底收官', note: '年底了，手头的事要收好尾' }
  };

  /* —— 同月撞题去重（2026-12-13 用户纠偏：同月多卡同款标题、同款开场）——
   * 标题后缀与开场句原来只按 kind 六选一，同月同 kind 的卡必然撞车。
   * 各备几个变体，按「模板id+uid」哈希取用：确定性选择，不进指纹、
   * 不动随机流（与槽值同一口径）。{person} 槽全量模板都有（目录组装期
   * 按框句自动追加），只有原句式用槽的 kind 继续用槽。 */
  function textHash(str) {
    var h = 0, str2 = String(str || '');
    for (var i = 0; i < str2.length; i++) h = (h * 31 + str2.charCodeAt(i)) >>> 0;
    return h;
  }
  corpus.factTitles = [
    ['说法对不上', '两份资料对不上', '口径不一致', '记录对不拢'],
    ['先做哪一部分', '从哪头做起', '先办哪一头', '这一轮怎么分'],
    ['事情还没解决', '问题没有办结', '答复没有兑现', '这事还没了'],
    ['双方谈不拢', '两家谈不拢', '分歧没有化解', '两边僵住了'],
    ['又查出了问题', '复查有新发现', '旧事有新情况', '又冒出新问题'],
    ['现在能算办完吗', '能算办完了吗', '可以销号吗', '真办完了吗']
  ];
  /* 标题 = 题材主题 + 状态短语；主题保留原题（含档位改写），只换后缀。
   * 同月去重（2026-12-13 第二轮）：后缀按「先于本条的同 kind 条目」重放
   * 取用过程选未用变体——实例惰性构建（monthEvents 定稿后才 build），
   * items 顺序持久化，重放与实取用同一算法，多卡链式去重也不错位。 */
  corpus.factTitle = function (tpl, s, uid) {
    var meta = tpl && tpl.factFill, title = String((tpl && tpl.title) || '');
    if (!meta || !title) return title;
    var pool = corpus.factTitles[meta.kind];
    if (!pool || !pool.length) return title;
    var cut = title.lastIndexOf('：');
    if (cut < 0) return title;
    var used = replayKindUsed(s, uid, function (t) {
      return t.factFill && t.factFill.kind === meta.kind;
    }, pool.length);
    return title.slice(0, cut + 1) + pool[pickVariant(used, textHash(tpl.id + ':' + uid), pool.length)];
  };
  /* 模板 id → 模板 的惰性映射（性能）：replayKindUsed 逐条目查模板，
   * 原实现 C.all().filter(...)[0] 是全库线性扫描，月度渲染 O(条目²×全库)。 */
  var byIdCache = null;
  function tplById(id) {
    if (!byIdCache) {
      byIdCache = {};
      (C.all ? C.all() : []).forEach(function (t) { if (t && t.id) byIdCache[t.id] = t; });
    }
    return byIdCache[id] || null;
  }
  /* 同月同款变体重放：遍历月度条目，对先于本条（uid 首次出现前）的同款
   * 模板重放「哈希取变体 + 撞用让位」过程，得到已用变体集合。uid 不在
   * 条目里（直测、池内预览）时全部同款都算已用，保守错开。 */
  function replayKindUsed(s, uid, kindOf, poolLen) {
    var used = {};
    if (!poolLen || !s || !s.monthEvents || !s.monthEvents.items) return used;
    for (var i = 0; i < s.monthEvents.items.length; i++) {
      var it = s.monthEvents.items[i];
      if (!it || !it.tplId) continue;
      if (uid != null && it.uid === uid) break;
      var t = tplById(it.tplId);
      if (t && kindOf(t)) {
        var idx = textHash(t.id + ':' + it.uid) % poolLen, bump = 0;
        while (used[idx] && bump++ < poolLen) idx = (idx + 1) % poolLen;
        used[idx] = 1;
      }
    }
    return used;
  }
  function pickVariant(used, h, poolLen) {
    var idx = h % poolLen, bump = 0;
    while (used[idx] && bump++ < poolLen) idx = (idx + 1) % poolLen;
    return idx;
  }
  corpus.openings = [
    ['{person}送来的材料这周就要答复，却发现', '{person}催着要答复，动手核材料时却发现',
      '答复期限就在这两天，{person}送来的材料里却发现'],
    ['新一轮工作要开始了，却发现', '刚要铺开这一轮安排，先冒出一个问题：', '分工还没定，先卡在一件事上：'],
    ['{person}又来追问，事情还没解决：', '{person}又找上门来，说的还是这件事：',
      '{person}在回访里反映，上次的答复没有兑现：'],
    ['{person}和合作方谈不拢，问题出在', '两家单位各执一词，分歧出在', '{person}和对方又谈崩了，卡点还是'],
    ['本来想沿用上次的结果，却发现', '照上次的口径往下走，这回却发现', '上次办过一轮，这次复查又发现'],
    ['{person}说已经办完，你却发现', '{person}报称已经办完，可材料里看到的却是', '销号材料说已经办完，实际情况却是']
  ];

  /* —— 实情层（2026-12-13 言之有物验收口径）——
   * 设计稿承诺 origin/state 是骨架字段、逐包从现有正文抽、人名从存档人物取。
   * 迁移前的正文本身无实数实人，「从正文抽」抽不出不存在的东西；迁移后
   * 篇幅裁剪又把仅有的分量先砍掉（实测正文含来历句仅 3%、分量句 26%、
   * 含具体数字仅 14%）。现按轴值×变体池重建实情句：数字与句式索引由
   * 「模板id+uid」哈希确定（同 uid 稳定重建），选取结果落池条目 subFacts
   * （与 caseFacts 同一处落盘链），同月按句面去重换索引。 */
  var SUB_SPECIAL = { follow: 1, derive: 1, trap: 1, crisis: 1, link: 1 };
  /* 数字档：n(2..9) 次数/笔数、m(2..13) 份数、d(3..15) 工作日。哈希派生，
   * 不进随机流、不进指纹；{n}/{m}/{d} 在选取时替换为字面量，不占槽位。
   * 发牌制（2026-12-13 第二轮）：同卡内同槽位数字不重复——n 给
   * origin/scope/resource/method 各发一个互异值，d 给 origin/resource/stake
   * 各发一个互异值，杜绝「等6个工作日…还要等6个工作日」式撞车。 */
  function subDeal(tpl, uid, salts, min, span) {
    var used = {}, out = [];
    salts.forEach(function (salt) {
      var v = min + textHash(tpl.id + ':' + uid + ':nums:' + salt) % span, guard = 0;
      while (used[v] && guard++ < span) v = min + (v - min + 1) % span;
      if (used[v]) { for (var x = min; x < min + span; x++) if (!used[x]) { v = x; break; } }
      used[v] = 1; out.push(v);
    });
    return out;
  }
  function subNums(tpl, uid) {
    var n4 = subDeal(tpl, uid, ['origin', 'scope', 'resource', 'method'], 2, 8);
    var d3 = subDeal(tpl, uid, ['origin', 'resource', 'stake'], 3, 13);
    var m = 2 + textHash(tpl.id + ':' + uid + ':nums:m') % 12;
    function view(n, d) { return { n: n, m: m, d: d }; }
    return { origin: view(n4[0], d3[0]), scope: view(n4[1], m),
      resource: view(n4[2], d3[1]), method: view(n4[3], m), stake: view(m, d3[2]) };
  }
  function subFill(sent, nums) {
    return String(sent).replace(/\{n\}/g, nums.n).replace(/\{m\}/g, nums.m)
      .replace(/\{d\}/g, nums.d);
  }
  /* 来历句：按证据轴取值分池（事实填充路径） */
  var SUB_ORIGIN = {
    complete: ['{person}把{n}份原件一次送齐，没有缺页', '{n}份材料都有原件可对，{person}当面点交',
      '这已经是{person}第{n}次报齐材料', '{person}补送的最后{n}页原件也到了'],
    originalMissing: ['缺的那页原件还要等{d}个工作日', '{person}催了{n}回，原件还压在档案室',
      '这是第{n}次报来，缺的还是同一页', '{person}说原件调不出来，只能再等{d}个工作日'],
    versionsConflict: ['两份材料有{n}处数字对不上', '{person}改过{n}处，没留修改记录',
      '两个版本差{n}项，谁改的没人认', '{person}承认其中{n}处是他改的'],
    partVerified: ['{n}项里还有几项没附证明', '{person}先送了{n}项的证明，其余在补',
      '证明只够覆盖一半，{person}答应{d}个工作日内补齐', '剩下{n}项的证明，{person}说下周送来']
  };
  /* 实情句：可办范围 / 人手时限 / 核验动作，各轴值多变体（取代原四轴套话）。
   * 变体数按同月约 8 卡 × 轴值分布配置，配合逐句去重保证同月不撞。 */
  var SUB_SCOPE = {
    independent: ['各部分可以分开做', '这几件互不牵扯，单独办就行', '各办各的，互不耽误', '几件事各走各的流程'],
    sharedPrerequisite: ['几件事卡在同一个前提上', '都要先等同一个批复下来', '前提没定，谁也动不了', '共同前提没落地，先都停着'],
    criticalFirst: ['其中{n}项时限紧，要先办', '急的先做，其余的排队', '时限紧的那{n}项先动手', '先办要紧的，缓的往后排'],
    unitInterface: ['交接涉及两家单位，双方都得确认', '要跟对方单位对好口径再动', '两家先碰一头，再各自铺开', '得等对方单位回话才能动']
  };
  var SUB_RESOURCE = {
    available: ['人手和时间都够', '科里排得开人手', '人手现成，随时能开工', '人手充裕，按部就班来'],
    limited: ['人手只够先查{n}份材料', '这个月只能挤出{d}天办这件事', '抽得开的人手只够查{n}份材料', '手上还有{n}份材料压着，只能排队'],
    continuousService: ['窗口的服务不能停，只能挤时间查', '在办的业务不能断，交接要记清', '柜台照常开，只能抽空查', '手头业务放不下，只能见缝插针'],
    reviewLate: ['专业意见还要等{d}个工作日', '等专业意见回来才能下结论', '专业意见没回来，只能先记账', '专业意见最迟{d}个工作日到']
  };
  var SUB_METHOD = {
    originals: ['可以照着原件逐项查看', '一份一份对照原件核', '逐页核对原件就能见分晓', '对着原件逐项过一遍'],
    crossCheck: ['几处说法要对照着看', '把{n}份材料摆在一起对', '两边材料对着看才看得出来', '几份材料交叉着核对'],
    sampleExpand: ['抽查出了疑点，下一轮要扩面查', '抽出的{n}笔里有问题，得扩面再查', '抽查出了问题，下一轮要扩面', '抽查有疑点，得多抽几笔看看'],
    separateAnomaly: ['异常得单独看，不能用平均数盖过去', '那几笔异常要单独建卷核查', '异常的几笔要一笔一笔过', '异常部分单独立卷，不混在总数里']
  };
  /* 分量句：拖着不办的后果。带金额槽的模板可用 {amount} 变体。
   * 池深按同月 8 卡全走同一池配置（去重后仍不撞）。 */
  var SUB_STAKE = ['拖着，下一轮安排就要重新排队', '逾期会自动转督办',
    '办砸了要倒查签字的人', '{person}那头再等就要往上反映', '时限只剩{d}个工作日',
    '再拖，{person}那边的期限就过了', '拖过这个月就要重新立项',
    '再不动，{person}那头要往上反映了', '逾期记录会跟着台账走', '这轮再办不完，年底考核要挂账'];
  var SUB_STAKE_MONEY = ['{amount}的资金出了差错要倒查', '这{amount}盯着的人不少，拖不得',
    '{amount}的口径要对好再报', '{amount}的账拖久了审计要过问'];
  /* 普通包（语料包路径）的来历句：事项从哪来、拖了多久 */
  var SUB_ORIGIN_PLAIN = ['{person}那件事拖到第{d}天才有回音', '这是{person}第{n}次来催问',
    '材料在{person}手里压了{d}天', '上一轮办到一半换了人，{person}接手后重新理',
    '{person}隔了{d}天又把材料送了回来', '这事{person}已经问过{n}回'];
  /* 片段种子导出（2026-12-14 片段级改写）：生成脚本按这里的原句做改写基准，
   * 运行时 llm-frags.js 的片段池缺失时回落到这些种子。 */
  corpus.fragSeeds = { origin: SUB_ORIGIN, scope: SUB_SCOPE, resource: SUB_RESOURCE,
    method: SUB_METHOD, stake: SUB_STAKE, stakeMoney: SUB_STAKE_MONEY,
    originPlain: SUB_ORIGIN_PLAIN, openings: corpus.openings };

  function subPick(tpl, s, uid, facts, off) {
    off = off || {};
    var nums = subNums(tpl, uid);
    var hi = textHash(tpl.id + ':' + uid);
    var out = {};
    /* 片段级 LLM 池（2026-12-14）：factFill 实情句优先取 llm-frags 的轴值池，
     * 池缺失或轴值未覆盖时回落种子池；选取口径（哈希+偏移去重）不变。 */
    var FR = corpus.llmFrags && corpus.llmFrags.sub;
    function fragPool(seedPool, name, axisVal, fb) {
      var f = FR && FR[name];
      var arr = axisVal == null ? (f || null) : (f && f[axisVal]);
      if (arr && arr.length) return arr;
      return (axisVal != null && seedPool[axisVal]) || fb;
    }
    if (tpl.factFill) {
      var opool = fragPool(SUB_ORIGIN, 'origin', facts && facts.evidence, SUB_ORIGIN.complete);
      out.origin = subFill(opool[(hi + (off.origin || 0)) % opool.length], nums.origin);
      var sp = fragPool(SUB_SCOPE, 'scope', facts && facts.scope, SUB_SCOPE.independent),
        rp = fragPool(SUB_RESOURCE, 'resource', facts && facts.resource, SUB_RESOURCE.available),
        mp = fragPool(SUB_METHOD, 'method', facts && facts.method, SUB_METHOD.originals);
      out.midC = [
        subFill(sp[(hi + (off.scope || 0)) % sp.length], nums.scope),
        subFill(rp[(hi + (off.resource || 0)) % rp.length], nums.resource),
        subFill(mp[(hi + (off.method || 0)) % mp.length], nums.method)
      ];
      var st = (tpl.slots && tpl.slots.amount) ?
        fragPool(SUB_STAKE_MONEY, 'stakeMoney', null, SUB_STAKE_MONEY) :
        fragPool(SUB_STAKE, 'stake', null, SUB_STAKE);
      out.stake = subFill(st[(hi + (off.stake || 0)) % st.length], nums.stake);
    } else if (tpl.facts) {
      out.origin = subFill(SUB_ORIGIN_PLAIN[(hi + (off.origin || 0)) % SUB_ORIGIN_PLAIN.length], nums.origin);
      var st2 = (tpl.slots && tpl.slots.amount) ? SUB_STAKE_MONEY : SUB_STAKE;
      out.stake = subFill(st2[(hi + (off.stake || 0)) % st2.length], nums.stake);
    }
    return out;
  }
  /* 选取结果统一成 {origin, mid, stake}：mid 由三个组件句拼装 */
  function subOf(pick) {
    if (!pick) return pick;
    var out = { origin: pick.origin, stake: pick.stake };
    if (pick.midC) out.mid = pick.midC.join('。');
    return out;
  }
  /* 选取：池条目/月度条目已存的 subFacts 优先（同 uid 稳定重建的锚点），
   * 没有才按哈希现取（直测、突发等不入池路径）。 */
  corpus.substance = function (tpl, s, uid, facts) {
    var stored = null;
    if (s.monthEvents && s.monthEvents.items) {
      stored = s.monthEvents.items.filter(function (it) {
        return it && it.uid === uid && it.tplId === tpl.id && it.subFacts;
      })[0];
    }
    if (!stored) {
      stored = (s.pool || []).filter(function (it) {
        return it.uid === uid && it.tplId === tpl.id && it.subFacts;
      })[0];
    }
    if (stored) return stored.subFacts;
    return subOf(subPick(tpl, s, uid, facts, null));
  };
  /* 仅在月度投放定稿后调用（generate.monthly）：对上台面条目逐条重分配，
   * used 集合由调用方累积传入——池里 90+ 条候补若在创建时就分句，
   * 会把句池耗光、去重 guard 失效；去重只对台面 8 条做才有意义。
   * 结果交调用方落池条目 subFacts——重建、存读档都读同一份。
   * 去重粒度是单个句子：实情句的三个组件各自比对，不只比整段。 */
  corpus.substanceAllocate = function (tpl, s, uid, facts, usedExt) {
    if (!tpl.factFill && !tpl.facts) return null;
    if (!tpl.factFill && SUB_SPECIAL[tpl.line]) return null;
    var used = usedExt || {};
    if (!usedExt) {
      (s.pool || []).forEach(function (it) {
        if (it.subFacts && it.uid !== uid && it.born &&
            it.born.y === s.date.y && it.born.m === s.date.m) {
          if (it.subFacts.origin) used[it.subFacts.origin] = 1;
          if (it.subFacts.stake) used[it.subFacts.stake] = 1;
          if (it.subFacts.mid) it.subFacts.mid.split('。').forEach(function (x) { if (x) used[x] = 1; });
        }
      });
    }
    var off = { origin: 0, scope: 0, resource: 0, method: 0, stake: 0 };
    var pick = subPick(tpl, s, uid, facts, off);
    function sentOf(key) {
      if (!pick.midC) return pick[key];
      return key === 'scope' ? pick.midC[0] : key === 'resource' ? pick.midC[1]
        : key === 'method' ? pick.midC[2] : pick[key];
    }
    ['origin', 'scope', 'resource', 'method', 'stake'].forEach(function (key) {
      var sent = sentOf(key);
      if (!sent) return;
      var guard = 0;
      while (used[sent] && guard++ < 12) {
        off[key]++;
        pick = subPick(tpl, s, uid, facts, off);
        sent = sentOf(key);
      }
      if (sent) used[sent] = 1;
    });
    return subOf(pick);
  };
  /* 普通包运行时重组：目录期静态正文只有一套框句与套话来历/分量，
   * 改为按 uid 现组——框句取变体、实情句走实情层；档位场景的首句
   * 适配（sceneIssue）与职责行保留。特殊五线维持原样。 */
  corpus.instBody = function (tpl, vv, s, uid) {
    if (tpl.factFill) return vv ? vv.body : tpl.body;
    if (!tpl.facts || SUB_SPECIAL[tpl.line]) return vv ? vv.body : tpl.body;
    /* LLM 语料变体池（2026-12-13 水务线整批改写）：正文由生成期大模型按档位
     * 写好，运行时按「模板id+uid」哈希确定性取用（同 uid 稳定重建，不进
     * 指纹、不动随机流），同月同卡重放去重；池缺失或档位未覆盖时回落
     * 原组装路径。职责行仍从岗位变体正文提取，权限口径不变。 */
    var llmPool = corpus.llmBodies && corpus.llmBodies[tpl.id];
    if (llmPool) {
      var llmBand = ST.svc.inst.bandOf(s);
      var llmArr = llmPool[llmBand] || llmPool._default || null;
      if (llmArr && llmArr.length) {
        var usedLlm = replayKindUsed(s, uid, function (t) { return t.id === tpl.id; }, llmArr.length);
        var llmTxt = llmArr[pickVariant(usedLlm, textHash(tpl.id + ':' + uid), llmArr.length)];
        var llmDuty = '', llmVb = (vv && vv.body) || '';
        var llmDm = /\n职责：[^\n]*$/.exec(llmVb);
        if (llmDm) llmDuty = llmDm[0];
        return llmTxt + llmDuty;
      }
    }
    var parts = ST.styleRender.parts(tpl);
    var sub = corpus.substance(tpl, s, uid, null);
    var issue = (vv && vv.sceneIssue) || parts.issue;
    var composed = ST.styleRender.compose(tpl, issue, sub.origin || '', sub.stake || '', uid);
    var duty = '', vb = (vv && vv.body) || '';
    var dm = /\n职责：[^\n]*$/.exec(vb);
    if (dm) duty = dm[0];
    var startArr = corpus.starts[tpl.source] || [];
    if (Array.isArray(startArr) && startArr.length) {
      /* 普通包开场句同月去重（2026-12-13 第二轮顺手修）：同来源的多张卡
       * 不再共用同一句「手头又有一件事」。 */
      var usedStart = replayKindUsed(s, uid, function (t) {
        return !t.factFill && t.facts && !SUB_SPECIAL[t.line] && t.source === tpl.source;
      }, startArr.length);
      var startTxt = startArr[pickVariant(usedStart, textHash(tpl.id + ':' + uid), startArr.length)];
      return startTxt + '\n' + composed + duty;
    }
    return String(startArr || '') + '\n' + composed + duty;
  };

  corpus.body = function (tpl, s, facts, uid) {
    var F = C.scenarioFill, meta = tpl.factFill;
    /* 普通模板没有题材档案，正文直出（与 scenario-fill.fill 对普通模板的返回一致） */
    if (!meta) return String(tpl.body || '');
    var profile = F.profileOf(tpl);
    var band = ST.svc.inst.bandOf(s);
    /* 事实句按第五轴取变体；单句题材照旧。facts.defect 缺失（旧档、直测）
     * 时回落到第一句，不出 undefined。变体里的 {place} 等槽位
     * 由 build 的槽位渲染统一填充（槽位声明见 foundation-events 注册处）。 */
    var defect = profile.defect;
    var defectIdx = 0;
    if (F.multiDefect(profile)) {
      var di = F.axes.defect.indexOf(facts.defect);
      defectIdx = (di < 0 ? 0 : di) % profile.defects.length;
      defect = profile.defects[defectIdx];
    }
    /* 层级切面卡点句（A工程波2）：bandLayer.bodyFrag 按模板×档位写全五档时
     * 整体替换缺陷句；多缺陷题材存与 profile.defects 平行的数组，按第五轴
     * 取位。高频类型逐模板，长尾类型按题材档案族级。命中后不再走片段级
     * LLM 变体（层级口径已由生成期锁定），缺失回落原路径。 */
    var blBody = C.bandLayer;
    if (blBody && (blBody.bodyFrag || blBody.famBodyFrag)) {
      var bf = blBody.bodyFrag && blBody.bodyFrag[tpl.id + '|' + band];
      if (!bf && blBody.famBodyFrag) {
        var bpk = meta.functionKey ? 'fn|' + meta.functionKey : meta.line + '|' + meta.index;
        bf = blBody.famBodyFrag[bpk + '|' + band];
      }
      if (bf) defect = F.multiDefect(profile) ? bf[defectIdx % bf.length] : bf;
    }
    var evidence = profile.evidence;
    /* 片段级 LLM 变体（2026-12-14）：缺陷句/依据句按原句键取变体，开场句按
     * kind 取整池换血；同句同月重放去重（保守按「档案含此句」归组），
     * 池缺失回落原句。选取仍是「模板id+uid」哈希，不进指纹、不动随机流。 */
    function fragVariant(bankName, sentence, groupOf) {
      var bank = corpus.llmFrags && corpus.llmFrags[bankName];
      var pool = bank && bank[sentence];
      if (!pool || !pool.length) return sentence;
      var used = replayKindUsed(s, uid, groupOf, pool.length);
      return pool[pickVariant(used, textHash(tpl.id + ':' + uid), pool.length)];
    }
    defect = fragVariant('defect', defect, function (t) {
      if (!t.factFill) return false;
      var p = F.profileOf(t);
      return (p.defects || [p.defect]).indexOf(defect) >= 0;
    });
    evidence = fragVariant('evidence', evidence, function (t) {
      return t.factFill && F.profileOf(t).evidence === evidence;
    });
    /* 开场句落到具体人（2026-12-13 用户纠偏：「有人是谁？对方是谁？」）：
     * {person} 槽模板已声明、vals 已填，句式必须消费它——正文不再出现
     * 「对方」「有人」这类无处对证的泛指。槽值不进指纹，改句式不动随机流。
     * 同月同 kind 不再共用同一句开场：按「模板id+uid」哈希在变体池里取，
     * 并对先于本条的同 kind 条目重放取用过程，选未用变体（2026-12-13 第二轮）。 */
    var opens = (corpus.llmFrags && corpus.llmFrags.open && corpus.llmFrags.open[meta.kind]) ||
      corpus.openings[meta.kind] || [];
    var open = '';
    if (opens.length) {
      var usedOpen = replayKindUsed(s, uid, function (t) {
        return t.factFill && t.factFill.kind === meta.kind;
      }, opens.length);
      open = opens[pickVariant(usedOpen, textHash(tpl.id + ':' + uid), opens.length)];
    }
    /* 实情层（2026-12-13 言之有物验收）：来历/实情/分量三句进正文，
     * 取代原四轴套话句——套话句全库只有 4×4 种，实情句按轴值×变体池
     * 组合，数字与人名随 uid 落池条目，同月不撞句。 */
    /* 实情段整卡池（2026-12-15 试点：govOffice 机关安保题材）：实情段由生成期
     * 大模型按「模板×档位×事实轴组合」整段写好（细节长在题材上、数字互相咬合），
     * 运行时按「模板id+uid」哈希取变体、同月同模板重放去重；{n}/{m}/{d} 仍走
     * 数字发牌（同 uid 稳定重建，不进指纹、不动随机流），{person} 由槽位填充。
     * 池缺失或该事实组合未覆盖时回落片段拼装原路径。 */
    var fbPool = corpus.llmFactBodies && corpus.llmFactBodies[tpl.id];
    if (fbPool && facts) {
      var fbBand = fbPool[band];
      var fbKey = [facts.evidence, facts.scope, facts.resource, facts.method].join('|');
      var fbArr = fbBand && fbBand[fbKey];
      if (fbArr && fbArr.length) {
        var usedFb = replayKindUsed(s, uid, function (t) { return t.id === tpl.id; }, fbArr.length);
        var fbTxt = fbArr[pickVariant(usedFb, textHash(tpl.id + ':' + uid), fbArr.length)];
        var fbNums = subNums(tpl, uid);
        return open + defect + '。\n' +
          subFill(fbTxt, { n: fbNums.scope.n, m: fbNums.scope.m, d: fbNums.resource.d })
            .replace(/。+$/, '') +
          '。\n依据：' + evidence + '。\n边界：' + C.sceneBoundary(meta.line, band, meta.internal);
      }
    }
    var sub = corpus.substance(tpl, s, uid, facts);
    return open + defect + '。\n' +
      [sub.origin, sub.mid, sub.stake].filter(Boolean).join('。') + '。' +
      '\n依据：' + evidence + '。\n边界：' + C.sceneBoundary(meta.line, band, meta.internal);
  };

  /* —— 补办动作与后续材料回执的说法 —— */
  corpus.actions = function (tpl, s, facts, uid) {
    var F = C.scenarioFill, meta = tpl.factFill;
    /* 普通模板没有事实轴，没有可改写的动作说法 */
    if (!meta) return [];
    var band = ST.svc.inst.bandOf(s);
    /* 层级切面（A工程波1）：bandLayer 按模板×档位写全五档选项时直接采用；
     * 高频类型逐模板，长尾类型按题材档案族级。缺失走原组装。 */
    var bl = C.bandLayer;
    if (bl) {
      var per = bl.opts && bl.opts[tpl.id + '|' + band];
      if (!per && bl.famOpts) {
        var pk = meta.functionKey ? 'fn|' + meta.functionKey : meta.line + '|' + meta.index;
        per = bl.famOpts[pk + '|' + band];
      }
      if (per) {
        /* B工程实据轴（2026-12-15）：optsEv0 键=模板id|档位|evidence，按实情取
         * 首选项替换 per[0]——「怎么办」随实情档位走（complete 办实、partVerified
         * 先补未覆盖部分），其余三档（请示/部分推进/搁置）保持波1档位差异。
         * 缺失回落波1原句。 */
        var ev0 = bl.optsEv0 && bl.optsEv0[tpl.id + '|' + band + '|' + facts.evidence];
        if (ev0) { per = per.slice(); per[0] = ev0; }
        return per;
      }
    }
    var profile = F.profileOf(tpl);
    var scene = tpl.bandScenes[band];
    var e = F.axes.evidence.indexOf(facts.evidence),
      q = F.axes.scope.indexOf(facts.scope), r = F.axes.resource.indexOf(facts.resource),
      m = F.axes.method.indexOf(facts.method);
    var extra = [
      ['', '补齐原件', '查两版差异', '分清哪些还缺证明'][e],
      ['', '弄清共同前提', '急事先做', '双方确认交接'][q],
      ['', '另约时间查剩下的', '服务不停，记清交接', '等专业意见'][r],
      ['', '对照几处说法', '再查异常', '单独查异常'][m]
    ].filter(Boolean).join('；');
    /* 程序性选项扩池（2026-12-13 第二轮）：「带上原件和不同意见…」原来
     * 每张卡一字不差，按「模板id+uid」哈希取变体（不进指纹、不动随机流）。 */
    var askPool = [
      '带上原件和不同意见，请负责人拿主意，先等回复',
      '把各方意见和原件整理好，报请负责人定夺',
      '列明分歧和依据，请负责人召集各方定方案',
      '整理两种意见连同原件，送负责人裁决，先不自行推进'
    ];
    /* 分步选项尾巴扩池（2026-12-15）：「剩下的约好谁来做、什么时候做」原来
     * 每张卡一字不差（用户录屏纠偏），按「模板id+uid」哈希取变体
     * （不进指纹、不动随机流）；原句已入闸门禁用表，池内不放原句。 */
    var tailPool = [
      '余下部分定好承办人和完成时限',
      '没办完的列张清单，写明谁接手、何时交',
      '剩余事项排好先后，责任落到具体的人',
      '剩下的分期推进，每期定死时限',
      '未完成部分约好交接时间和经办人',
      '余项立台账，逐项写明责任人和节点'
    ];
    var actions = [profile.remedy + (extra ? '；' + extra : ''),
      '', askPool[textHash(tpl.id + ':' + uid) % askPool.length],
      scene.actions[3]];
    actions[1] = (q === 1 ? '前提没弄清，先不分开做；把材料交负责人' : profile.partial) +
      '；' + tailPool[textHash(tpl.id + ':' + uid + ':tail') % tailPool.length];
    return actions;
  };
  corpus.reviewText = function (supplied, remaining, bossPush, ring) {
    var notes = {
      '原件补核': '关键原件送来了',
      '版本差异复核': '两版资料的修改时间和原因找到了',
      '未覆盖部分补证': '之前缺的证明补上了',
      '共用前置核定': '共同前提有了负责人的答复',
      '完整复核排期': '有人手来查剩下的工作了',
      '专业复核意见': '专业意见回来了',
      '扩大核验范围': '异常的补充记录送来了，还得逐项查看',
      '本期未覆盖余项': '上次没做完的工作有了进展',
      '有权环节复核': '负责人回复了意见'
    };
    /* 兜底句按环数轮换（2026-12-14 用户纠偏：连续两环都落同一句
     * 「之前要的材料还没来」，重复感比缺材料本身更伤）。 */
    var emptyPool = ['之前要的材料还没来', '催过的材料仍没有回音', '材料还压在对方手里，没有报上来'];
    var empty = emptyPool[((ring || 0) - 1 + emptyPool.length * 99) % emptyPool.length];
    var lead = bossPush ? '负责人过问之后，情况有了动静：' : '这次有了新消息：';
    return lead + (supplied.length ? supplied.map(function (k) { return notes[k]; }).join('；') : empty) +
      '。\n接下来还要' + (remaining.length ? corpus.pendingText(remaining) : '看看实际结果是否解决了问题') + '。';
  };

  /* —— 开场句与职责行（迁移自 foundation-events） ——
   * 开场句数组化（2026-12-13 实情层）：普通包运行时重组按 uid 取变体，
   * 目录期静态正文（buildVariants）仍取 [0]，与旧目录逐字一致。 */
  corpus.starts = {
    own: ['手头又有一件事要处理。', '案头又多了一件要办的事。', '这周又排来一件新事项。'],
    people: ['{person}想知道，这件事到底解决了没有。', '{person}来问结果，事情还没有回音。',
      '{person}等着一个答复，事情还挂着。'],
    bureau: ['主管在等你的答复。', '主管催问这件事的进展。', '这件事主管已经问过一次。'],
    cross: ['合作单位正等你拿个主意。', '对方单位在等你的回话。', '两家单位都等你表态。'],
    key: ['这件事被重点催办，进展怎么样？', '这件事挂了督办，得有个说法。', '重点催办的事项又到了节点。']
  };
  corpus.dutyLines = {
    'C.staff': ['职责：你来查清情况、提建议，涉及钱和权利的决定要交主管。'],
    'C.inner': ['职责：你先替科室把关，最后由机关作决定。'],
    D: ['职责：你替分管工作把关，超出权限的事要向负责人说明情况。'],
    E: ['职责：你来协调内部配合，大事要一起商量。'],
    M: ['职责：你能决定本机关的工作，但不能替其他机关或集体拍板。'],
    P: ['职责：你主持讨论，业务决定仍由相应负责人或会议作出。'],
    'D.head': ['职责：你负责协调，审批、执法和案件交负责部门处理。'],
    'E.head': ['职责：你协调钱、人手和进度，超出分工的大事要集体商量。']
  };
  /* 跨月后续环节按岗位追加的职责行（迁移自 generate.js）。 */
  corpus.followDuty = function (staff) {
    return staff ? '\n职责：你负责核实、拟办和报送；方案与权限外处置报主管审定。'
      : '\n职责：你按分工和授权核实办理，权限外事项报审。';
  };

  /* —— 选项文本规范化与首长包装（迁移自 foundation-events） —— */
  corpus.cleanOption = function (text) {
    return String(text).replace(/^(?:完整办理|实质办理|分步办理|分期办理|程序性办理|程序合规|违规强推|违规取利|不当操作)[：:]\s*/,
      '').replace(/^(?:利益输送|违纪行为|处分风险)[：:]\s*/, '');
  };
  corpus.actionText = function (o) {
    // 角色版本保留该题实质动作，剥离旧稿的拟办/档位标签和重复的报审尾句。
    var text = corpus.cleanOption(o.text).replace(/；(?:将拟办意见报主管负责人审定|报主管审定)$/, '');
    var first = text.indexOf('：');
    if (!o.advance && first > 0 && first < 25 && text.length - first > 12) text = text.slice(first + 1);
    return text.replace(/^拟(?:建议|组织|提出|安排|核查)?/, '').replace(/科员自行/g, '未经授权')
      .replace(/[。；]+$/, '');
  };
  /* 首长（D.head/E.head）视角的选项包装：本部门办理与跨机关协调的权限不同，
   * 协调者不发放本部门的款项、不启动项目——权限收敛仍归调用方，这里只管措辞。 */
  corpus.headOption = function (name, o, k) {
    var head = name === 'D.head' || name === 'E.head';
    var text = corpus.actionText(o);
    return Object.assign({}, o, { text: k === 3 || !head ? text : '请负责部门：' + text });
  };
  /* 首长视角 band 场景的固定选项文案。 */
  corpus.headBandTexts = ['查清问题再处理，我来协调人手和配合',
    '先做条件够的部分，剩下的再约时间',
    '带上各方意见，请政府一起商量分工和资源',
    '为赶协调进度，向职责外单位直接下达业务结论，并删除主责机关的不同意见'];

  /* ---- 填一个槽位 ---- */
  corpus.fillSlot = function (s, rng, kind, meta, size, cluster, affair) {
    var I = ST.svc.inst, SL = ST.cfg.slot;
    switch (kind) {
      case 'word': {
        /* 模板自带专属词表（2026-11-18 用户语料纠偏）：语义敏感的框架
         * （征补定档、补贴名单）由框架直接给定 subject 词表，不再从簇池/
         * 风味池抽词——「粮食烘干仓储设施的补偿标准」这类错配从根上断掉。 */
        if (meta && meta.words && meta.words.length) return rng.pick(meta.words);
        var cl = null, arr = SL.clusters || [];
        for (var i = 0; i < arr.length; i++) if (arr[i].key === (meta && meta.cluster)) cl = arr[i];
        if (!cl) cl = arr[Math.floor(rng.next() * arr.length)];
        /* 条线专属词表（2026-11-25 治本，用户裁定「所有部门都应该对齐」）：
         * gen 框架的 {subject} 先查 lineWords[条线][簇]——组织部的「两个方案」
         * 说的是干部档案，不是机关事务，更不是草原防火。 */
        var lwTab = (ST.content.lineWords) ? ST.content.lineWords[I.lineOf(s)] : null;
        var lw = (lwTab && meta && meta.cluster) ? lwTab[meta.cluster] : null;
        if (lw && lw.length) return rng.pick(lw);
        /* 地方风味语料（用户 2026-11-10）：word 槽生成时结合地区风味取词。
         * 2026-11-25 补 flavorFit 闸门，兑现 flavorwords.js 注释的原设计——
         * 词表只对风味契合条线（flavorFit）启用，其余条线保持中性：
         * 组织部不在 grassland 契合名单里，本就不该吃到「草原防火值班物资」。 */
        var fw = (ST.content.flavorWords && s.worldAxis && s.worldAxis.flavor)
          ? ST.content.flavorWords[s.worldAxis.flavor] : null;
        var fwl = null;
        if (fw && meta && meta.cluster) {
          var CO = ST.cfg && ST.cfg.econ && ST.cfg.econ.coupling;
          var fit = CO && CO.flavorFit && CO.flavorFit[s.worldAxis.flavor];
          if (!fit || fit.indexOf(I.lineOf(s)) >= 0) fwl = fw[meta.cluster];
        }
        if (fwl && fwl.length) return rng.pick(fwl);
        return rng.pick(cl.words || ['专项事务']);
      }
      case 'external': {
        /* 外部协作部门：真实部门名，按玩家所在层级取（同级 80% / 上级对口 20%），
         * 排除本机关，避免「县财政局找县财政局」。
         * ④ 用户 m08530：跨部门必须合理——事件带 cluster 时，从 PEERS 里按领域簇
         * 筛同口部门（工程→住建/发改/交通/自然资源），抽不到才回退全池。 */
        var pb = (s.post && s.post.band) || 'county';
        var me = (s.post && s.post.deptName) || '';
        if (ST.content.pickExternal) return ST.content.pickExternal(rng, pb, me, cluster).name;
        return '上级对口部门';
      }
      case 'dept':
        /* 模板自带专属部门词表（2026-11-20 用户语料纠偏）：教育等线「报数/
         * 摸底/整改初稿」语境的对口方是本系统下属单位，不是同级委办局——
         * 「县民政局报来的数」这类错配在槽位层断掉。 */
        if (meta && meta.words && meta.words.length) return rng.pick(meta.words);
        /* {dept} 在模板里语义是「协作/对口方」，不是本机关自己。
         * 改为真实同级/上级部门名（排除本机关）→ 同一模板 × 16 个部门 = 16 种事务（用户 m03320 的核心）
         * ④ 同样带 cluster 过滤（用户 m08530）。 */
        if (ST.content.pickExternal) return ST.content.pickExternal(rng, (s.post && s.post.band) || 'county', (s.post && s.post.deptName) || '', cluster).name;
        return ST.content.pickDept(rng, (s.post && s.post.band) || 'county');
      case 'subunit': {
        /* 下属企事业单位（用户 m15062）：城投、自来水、公交这类。
         * 「下属单位来人盖章」原来只能写死「下属单位一名同志」，现在能落到具体一家。
         * 第三步起从设定档取名：一局一套稳定的下属单位，跨月引用同一实体。 */
        var cs = ST.content.canonSubunits ? ST.content.canonSubunits(s) : null;
        if (cs && cs.length) return rng.pick(cs);
        return rng.pick(ST.content.names.subunit || ['城投公司', '自来水公司', '公交集团']);
      }
      case 'projName': {
        /* 项目名槽位（第五步第二层：分支事件）：{name} 落到触发状态的那个
         * 项目上——闸门（supply RULES.projState）与填充取同一个 stateFor，
         * 保证「卡上说的项目」和「放行条件的项目」是同一件。 */
        var pj = ST.svc.project ? ST.svc.project.stateFor(s, meta && meta.state, meta && meta.family) : null;
        if (pj) return pj.name;
        return '重点项目';   /* 闸门失效兜底，正常不出现 */
      }
      case 'unit': {
        if (meta && meta.ownOffice && ST.svc.office) {
          var office = ST.svc.office.describe(s);
          return [office.dept, office.inner].filter(Boolean).join('·');
        }
        /* 本机关内部单位（科室/中心/下属事业单位）。
         * 用户 m12979：机关事务类事项的对象是自己单位的科室，不是外部委办局
         * —— 「内部资产管理摸底盘」原来配出「到镇司法所实地走一趟」。 */
        return rng.pick(ST.content.names.unit || ['办公室', '财务科', '资产管理科', '后勤服务中心',
          '人事科', '信息中心', '督查科', '下属事业单位']);
      }
      case 'meeting': {
        /* 会议 = 系统口 × 会议类型 × 本级辖区（用户 2026-11-11 四维组合）。
         * 只产出**本级**会议，上级会议永远不会由这里生成；确需上级语境的
         * 只能是「列席／汇报／报送材料」，由 fitness.meetingFits 静态把关。 */
        var F = ST.cfg && ST.cfg.fitness;
        var P = ST.cfg && ST.cfg.posts;
        if (!F || !F.meetingBySys) return '本级会议';
        var mtype = (meta && meta.meeting) || 'standing';
        var sysc = I.sysClsOf(s);
        if (ST.svc.meeting && (sysc === 'party' || sysc === 'gov'))
          return ST.svc.meeting.name(s,sysc);
        var row = F.meetingBySys[sysc] || F.meetingBySys.gov;
        var mname = row[mtype] || row.standing;
        var bd = I.bandOf(s);
        var pp = s.post || {};
        var place = bd === 'central' ? '中央'
          : bd === 'town' ? (pp.town || '本级')
          : bd === 'province' ? (pp.prov || '本省')
          : bd === 'city' ? (pp.city || '本市') : (pp.county || '本县');
        var bare = String(place).replace(/(省|市|县|区|镇|乡)$/, '');
        /* 机关名按系统口区分（本作架空命名沿用 posts.js 的委员会/政府称谓）：
         *   委员会口 → 河东县委常委会 / 河东县委全会 / 河东县委组委会
         *   政府口   → 河东县政府常务会议 / 河东县政府全体会议
         *   民大口   → 河东县民大常委会 / 河东县民众代表大会
         *   法检监   → 河东县人民法院审判委员会
         * 「谁参加什么会」由系统口决定，不能混。 */
        var cmt = (P && P.cmtLabel) ? P.cmtLabel(bd) : '';
        if (bd === 'central') return sysc === 'party' ? '政议局会议' : sysc === 'gov' ? '政务院常务会' : '中央' + mname;
        if (sysc === 'party') {
          if (mtype === 'plenary') return bare + cmt + '全体会议';
          return bare + cmt + mname;
        }
        if (sysc === 'gov') {
          if (mtype === 'bureau') return bare + cmt.replace(/委$/, '') + '政府组委会';
          return place + '政府' + mname;
        }
        if (sysc === 'npc') {
          if (mtype === 'plenary') return place + '民众代表大会';
          return place + '民大' + mname;
        }
        if (sysc === 'legal') {
          var organ = (P && P.sysOrganLabel) ? P.sysOrganLabel(sysc === 'legal' ? 'court' : 'court', bd) : '人民法院';
          return place + organ + (mtype === 'standing' ? '审判委员会' : mname);
        }
        return place + mname;
      }
      case 'org': {
        /* 第三步起从设定档取名：一局一套稳定的企业名单，跨月引用同一实体。 */
        var cc = ST.content.canonCorps ? ST.content.canonCorps(s) : null;
        if (cc && cc.length) return rng.pick(cc);
        return rng.pick(ST.content.names.corp) || '宏远实业';
      }
      case 'person':
        return I.person(s, rng);
      case 'cadre':
        return I.person(s, rng);
      case 'place': {
        /* 地名一律是玩家自己的辖区（用户 m12812：「邻县的作用是警示自己自查自纠的，
         * 不是用来给邻县办事的」）。玩家手上的活只能落在自己管的地方。
         * 事件里出现别的地名只有一种合法情形：当警示参照 —— 用 refplace 槽。 */
        var pb2 = (s.post && s.post.band) || 'county';
        var p = s.post || {};
        var own = pb2 === 'town' ? (p.town || '澄江镇')
          : pb2 === 'city' ? (p.city || '临水市')
          : (pb2 === 'province' || pb2 === 'central') ? (p.prov || '岳湾省')
          : (p.county || '随云县');
        if (pb2 === 'town' && rng.chance(0.45)) return own + '某村';
        return own;
      }
      case 'juris': {
        /* 本级辖区通名（镇里／县里／市里／省里／部里）：模板要表达「来到玩家
         * 所在的这一级」时用，不能把乡镇语境的「镇里」硬套给县直机关
         * （用户 2026-11-14：人在县委办，事件却写「要来镇里看」。 */
        var pbj = (s.post && s.post.band) || 'county';
        return pbj === 'town' ? '镇里'
          : pbj === 'city' ? '市里'
          : pbj === 'province' ? '省里'
          : pbj === 'central' ? '部里'
          : '县里';
      }
      case 'refplace': {
        /* 只作参照：邻县××被通报了、邻市××出了事，我们据此自查自纠。
         * 永不等于本辖区，也永远不该出现在「你去把这个事办了」的位置上。 */
        var pb3 = (s.post && s.post.band) || 'county';
        var p3 = s.post || {};
        var ownNames = [p3.town, p3.county, p3.city, p3.prov].filter(function (x) { return !!x; });
        var pool3, prefix3;
        if (pb3 === 'town' || pb3 === 'county') {
          pool3 = (ST.content.names.county || []).slice();
          prefix3 = '邻县';
        } else if (pb3 === 'city') {
          pool3 = (ST.content.names.city || []).slice();
          prefix3 = '邻市';
        } else {
          pool3 = (ST.content.names.prov || []).slice();
          prefix3 = '邻省';
        }
        pool3 = pool3.filter(function (n) { return ownNames.indexOf(n) < 0; });
        return prefix3 + (pool3.length ? rng.pick(pool3) : '河东');
      }
      case 'money': {
        /* 机关事务簇（采购/办公/接待/装备）一律按小额算 */
        var base = (meta && meta.base) || (cluster === 'office_affairs' ? 'petty' : null);
        return I.money(s, rng, size, base).text;
      }
      case 'count':
        return I.count(s, rng, size);
      case 'days':
        /* 办理时限按事项性质分档；affair 从当前模板取（不按 band 放大） */
        return I.days(s, rng, size, affair) + '个工作日';
      case 'soon':
        /* 未来时点专用（2026-11-24）：「听证会N天后开」「验收N天后开始」用短周期。
         * 与 kind:'days'（办理时限，省级可到60工作日）分开——同一 I.days 基准
         * 套到「{days}后开」会得出 39 个工作日（约两个月）才开听证会的荒谬文本。
         * 固定 3~12 工作日：既留出准备时间，又不至于未卜先知提前半年。 */
        return (3 + (rng.int ? rng.int(0, 9) : Math.floor(rng.next() * 10))) + '个工作日';
      case 'date': {
        /* 3.5.11 date 槽：落在当月或下月的某个自然日（突发与节点都要有日期感） */
        var dm = (s.date && s.date.m) || 6;
        var dd = rng.int ? rng.int(1, 28) : (1 + Math.floor(rng.next() * 28));
        var md = dm + (rng.next() < 0.5 ? 0 : 1);
        if (md > 12) md -= 12;
        return md + '月' + dd + '日';
      }
      case 'project': {
        /* 项目名要贴本部门口：教育局不能出现「装备制造项目」（用户 m05689 ②）。
         * 第三步起项目名落设定档：每条线登记一小批稳定项目名，跨月引用同一实体；
         * 未铺词表的条线保持原逻辑（项目链名 / 产业+项目）。 */
        var cp = ST.content.canonProjects ? ST.content.canonProjects(s, I.lineOf(s)) : null;
        if (cp && cp.length) return rng.pick(cp) + '项目';
        return (s.chains && s.chains[0] && s.chains[0].name) ||
               (rng.pick(ST.content.names.sector) || '产业') + '项目';
      }
      default:
        return '';
    }
  };


  /* ---- 把 {key} 替换成具体值 ---- */
  corpus.renderSlots = function (str, vals) {
    return String(str || '').replace(/\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g, function (m0, k) {
      return vals[k] != null ? vals[k] : m0;
    });
  };


  /* —— 统一渲染入口：corpus.render(tpl, s, caseFacts, canon?) →
   * {body, opts, actions, head}。opts 为纯文本包装（不含 factResult，
   * 结算状态由调度侧附加）；传入 result 时附带 outcome 结算说法。 */
  /* 正文尾部的职责行（若有）并入正文 */
  corpus.appendDutyLine = function (tpl, body) {
    var oldBody = String(tpl.body || ''), last = oldBody.lastIndexOf('\n');
    if (last >= 0 && /^(?:职责：|你负责|你审核|你需要|你审定|你组织|你只协调)/.test(oldBody.slice(last + 1)))
      body += oldBody.slice(last);
    return body;
  };
  /* 案情插槽：把「案情」与「依据/边界」拆开。
     案情永远取模板原案（tpl.body 去掉依据/边界两行），依据与边界按岗位档位
     取自 bandScenes——这样中央级玩家看到的是中央口径的边界，而案情不被改写。 */
  corpus.splitCase = function (body) {
    var keep = [], evidence = '', boundary = '';
    String(body || '').split('\n').forEach(function (l) {
      if (/^\s*依据[：:]/.test(l)) { evidence = l; return; }
      if (/^\s*边界[：:]/.test(l)) { boundary = l; return; }
      keep.push(l);
    });
    return { caseText: keep.join('\n'), evidence: evidence, boundary: boundary };
  };
  corpus.render = function (tpl, s, facts, canon, result, uid) {
    var F = C.scenarioFill;
    /* 普通模板（没有 factFill 的那批，语料包外的老模板）没有题材档案，
       走正文直出路径：正文与选项按模板原文返回，不做事实句改写。
       此前这里会因 profileOf 读空 meta 抛异常——统一入口不该对四成模板炸。 */
    if (!tpl.factFill) {
      /* 案情插槽：模板自带具体案情，正文与选项按岗位档位取自 bandScenes。
       * 顶层 body/opts 只是「县级版」的硬编码副本——直接用它会让中央级玩家
       * 看到「乡镇落实按县级分工衔接」这种县级口径。带 bandScenes 的模板
       * 按玩家档位取对应场景；没有 bandScenes 的普通模板维持正文直出。 */
      var band = ST.svc.inst.bandOf(s);
      var scene = (tpl.bandScenes || {})[band];
      var plainOut;
      if (scene) {
        /* 案情插槽（2026-12-12 呈现机制接线后）：场景正文即档位口径全文
         * （首句按档位改写，依据/边界行按篇幅红线不再进正文），
         * 直接采用场景正文；场景缺失时回退顶层原案。选项保留原案措辞
         * ——普通模板没有五轴动作可换，用语料层的通用决策语替换反而丢案情。 */
        var mine = corpus.splitCase(tpl.body);
        var theirs = corpus.splitCase(scene.body);
        var body2 = theirs.caseText || mine.caseText;
        var ev = theirs.evidence || mine.evidence;
        var bd = theirs.boundary || mine.boundary;
        if (ev) body2 += '\n' + ev;
        if (bd) body2 += '\n' + bd;
        plainOut = {
          body: corpus.appendDutyLine(tpl, body2),
          opts: (tpl.opts || []).map(function (o) { return Object.assign({}, o); }),
          actions: scene.actions || [], head: false, plain: true, scene: true
        };
      } else {
        plainOut = {
          body: corpus.appendDutyLine(tpl, String(tpl.body || '')),
          opts: (tpl.opts || []).map(function (o) { return Object.assign({}, o); }),
          actions: [], head: false, plain: true, scene: false
        };
      }
      if (result) plainOut.outcome = corpus.outcome(result, uid);
      return plainOut;
    }
    var body = corpus.appendDutyLine(tpl, corpus.body(tpl, s, facts, uid));
    var head = ST.svc.office.describe(s).govHead &&
      ['D', 'E'].indexOf(ST.svc.inst.roleOf(s)) >= 0;
    var scene = (tpl.bandScenes || {})[ST.svc.inst.bandOf(s)];
    var actions = corpus.actions(tpl, s, facts, uid);
    var opts = tpl.opts.map(function (o) {
      var n = decisions.indexOf(o.decide), text = String(o.text);
      if (head) {
        if (n !== 3) text = '请负责部门：' + actions[n];
      } else text = (scene && text.indexOf(scene.actions[n]) >= 0) ?
        text.replace(scene.actions[n], actions[n]) : actions[n];
      return Object.assign({}, o, { text: text });
    });
    var out = { body: body, opts: opts, actions: actions, head: head };
    if (result) out.outcome = corpus.outcome(result, uid);
    return out;
  };

  /* —— 岗位视图（变体）重建（第二波：原事件目录构建期的派生逻辑归语料层）——
   * 输入是收割后的基座模板（含 vkeys/vbuild），输出与旧构建逐字段一致；
   * 往返校验见 _dev/harvest-events.js。daily：通用承办/审批类，按角色×系统建席；
   * special：follow/derive/trap/crisis/link 五条事件种类线，首层场景打底。 */
  corpus.buildVariants = function (t) {
    var K = ['accomplish', 'tradeoff', 'procedural', 'improper'];
    var job = corpus.dutyLines, starts = corpus.starts;
    function choice(name, actions) {
      return actions.map(function (o) {
        var k = K.indexOf(o.decide);
        var out = corpus.headOption(name, o, k);
        /* 本部门办理与跨机关协调的权限不同，协调者不发放本部门的款项、不启动项目。 */
        if (name === 'D.head' || name === 'E.head') {
          delete out.startProject;
          delete out.policy;
          out.advance = false;
        }
        if (name !== 'M') delete out.startProject;
        return out;
      });
    }
    function dailyVariant(key) {
      var p = key.split('@'), role = p[0][0], suffix = p[1] || '';
      var name = role + (suffix.indexOf('.') >= 0 ? '.' + suffix.split('.')[1] : '');
      var startArr = starts[t.source] || [];
      var startTxt = Array.isArray(startArr) ? startArr[0] : String(startArr || '');
      var body = startTxt + '\n' + t.body;
      var result = { title: t.title, body: body + '\n' + job[name][0], source: t.source,
        slots: t.slots || {}, phase: role === 'C' ? 4 : 5,
        affair: role === 'C' ? 'executive' : 'supervisory',
        size: role === 'C' ? 0.5 : role === 'D' ? 1 : 1.5,
        flags: Object.assign({}, t.flags), opts: choice(name, t.opts) };
      if (t.bandScenes) {
        result.bandViews = {};
        Object.keys(t.bandScenes).forEach(function (band) {
          var scene = t.bandScenes[band];
          var opts = scene.actions.map(function (text, n) {
            return Object.assign({}, t.opts[n], { text: text });
          });
          if (name === 'D.head' || name === 'E.head') opts = opts.map(function (o, n) {
            return Object.assign({}, o, { text: corpus.headBandTexts[n] });
          });
          result.bandViews[band] = Object.assign({}, result, scene, {
            body: scene.body + '\n' + job[name][0], opts: choice(name, opts), slots: t.slots || {} });
          delete result.bandViews[band].actions;
          delete result.bandViews[band].bandViews;
        });
      }
      return result;
    }
    function specialVariant(role) {
      var first = t.bandScenes[t.bandGate[0]];
      var v = Object.assign({}, first, {
        phase: role === 'C' ? 4 : 5, affair: role === 'C' ? 'executive' : 'supervisory',
        size: role === 'C' ? 0.5 : role === 'D' ? 1 : Math.max(1.5, t.size),
        flags: t.flags, slots: t.slots, opts: t.opts, bandViews: {} });
      delete v.actions;
      var scope = t.ownerScope;
      t.bandGate.forEach(function (band) {
        var scene = t.bandScenes[band];
        var opts = t.opts.map(function (o, n) {
          return Object.assign({}, o, { text: scene.actions[n] });
        });
        var roleName = role === 'C' ? 'C.staff' : role;
        var body = scene.body;
        if (t.line !== 'trap' && scope !== 'personal') {
          opts = choice(roleName, opts);
          body += '\n' + job[roleName][0];
        }
        v.bandViews[band] = Object.assign({}, v, scene, { opts: opts, body: body });
        delete v.bandViews[band].actions;
        delete v.bandViews[band].bandViews;
      });
      return v;
    }
    var views = {};
    (t.vkeys || []).forEach(function (key) {
      views[key] = t.vbuild === 'special' ? specialVariant(key) : dailyVariant(key);
    });
    return views;
  };
})(typeof window !== 'undefined' ? window.ST : global.ST);
