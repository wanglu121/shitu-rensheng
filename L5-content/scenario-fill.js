/* 同一业务模板的事实条件填充。四轴改变证据、可办范围和核验动作；
 * 不增加模板、不改变角色权限，不把姓名、金额或来件渠道算作独立情境。
 * seed + uid 独立派生，不推进存档随机流；后续保留原条件及实际补证。
 * 2026-12-11 用户反馈「事件很空、重复概率高」：题材档案的事实句（defect）
 * 原来每题材只有一句，六个状态、各层级、各月份反复引用同一句话。现支持
 * 每题材多句具体事实（profile.defects），作为第五轴参与条件组合与去重——
 * 同一题材的同一条件组合五年内不重现的既有口径，对事实句同样生效。 */
(function (ST) {
  'use strict';
  var C = ST.content, F = C.scenarioFill = {};
  var axes = F.axes = {
    evidence:['complete','originalMissing','versionsConflict','partVerified'],
    scope:['independent','sharedPrerequisite','criticalFirst','unitInterface'],
    resource:['available','limited','continuousService','reviewLate'],
    method:['originals','crossCheck','sampleExpand','separateAnomaly'],
    defect:['v0','v1','v2']
  };
  var names = Object.keys(axes);
  var decisions = ['accomplish','tradeoff','procedural','improper'];
  F.core = function (tpl) { return tpl.id.replace(/(\.F4\.\d+)\.\d+$/,'$1'); };
  /* 题材档案：functionKey（部门职能 FN）与条线题材（F4）两个来源 */
  F.profileOf = function (tpl) {
    var meta = tpl.factFill;
    return meta.functionKey ? C.departmentFunctions[meta.functionKey].scene
      : C.sectorScenarios[meta.line][meta.index];
  };
  /* 该题材是否启用多事实句（只有写了多句的题材才参与第五轴） */
  F.multiDefect = function (profile) {
    return !!(profile && profile.defects && profile.defects.length > 1);
  };
  F.select = function (tpl, s, uid, saved) {
    var stored = (s.pool || []).concat(s.monthEvents && s.monthEvents.items || [])
      .filter(function(it){return it.uid===uid && it.tplId===tpl.id;})[0];
    saved = saved || stored && stored.caseFacts;
    var rng = ST.svc.rng.at(s.seed, 'casefacts:' + tpl.id + ':' + uid), facts = {};
    var multi = F.multiDefect(F.profileOf(tpl));
    names.forEach(function (key) {
      /* 单句题材不进第五轴：键与旧档完全一致，指纹不因无意义的变体位松动 */
      if (key === 'defect' && !multi) return;
      var value = saved && saved[key];
      facts[key] = axes[key].indexOf(value) >= 0 ? value : rng.pick(axes[key]);
    });
    return facts;
  };
  F.key = function (facts) {
    return names.map(function (key) { return facts && facts[key] || ''; }).join('|');
  };
  /* 仅创建新事务时调用。避开同题材五年内已露面的条件与池内预约，
   * 选定值随 uid 落盘；展示、存读档和既有未办事项不会重新挑选。 */
  F.allocate = function (tpl,s,uid) {
    var initial=F.select(tpl,s,uid),core=F.core(tpl),used={};
    var now=ST.svc.pool.monthIndex(s);
    var multi = F.multiDefect(F.profileOf(tpl));
    Object.keys(s.caseFactShown || {}).forEach(function(key) {
      if(key.indexOf(core+'|')===0 && now-s.caseFactShown[key]<60) used[key]=true;
    });
    (s.pool || []).forEach(function(it) {
      if(it.caseFacts && it.uid!==uid && F.core({id:it.tplId})===core)
        used[core+'|'+F.key(it.caseFacts)]=true;
    });
    if(!used[core+'|'+F.key(initial)])return initial;
    var keys = multi ? names : names.filter(function(k){return k!=='defect';});
    var space = 1;
    keys.forEach(function(k){ space *= axes[k].length; });
    var numbers=[],rng=ST.svc.rng.at(s.seed,'case-reserve:'+tpl.id+':'+uid);
    for(var n=0;n<space;n++)numbers.push(n);
    rng.shuffle(numbers);
    for(var i=0;i<numbers.length;i++) {
      var x=numbers[i],candidate={};
      keys.forEach(function(key) {candidate[key]=axes[key][x%axes[key].length];x=Math.floor(x/axes[key].length);});
      if(!used[core+'|'+F.key(candidate)])return candidate;
    }
    return initial; // 条件确已耗尽时仍供给事务，验收照实计重复。
  };
  F.mark = function (tpl,s,facts) {
    (s.caseFactShown=s.caseFactShown || {})[F.core(tpl)+'|'+F.key(facts)]=ST.svc.pool.monthIndex(s);
  };
  function pending(facts) {
    var out = [];
    if (facts.evidence === 'originalMissing') out.push('原件补核');
    if (facts.evidence === 'versionsConflict') out.push('版本差异复核');
    if (facts.evidence === 'partVerified') out.push('未覆盖部分补证');
    if (facts.scope === 'sharedPrerequisite') out.push('共用前置核定');
    if (facts.resource === 'limited') out.push('完整复核排期');
    if (facts.resource === 'reviewLate') out.push('专业复核意见');
    if (facts.method === 'sampleExpand') out.push('扩大核验范围');
    return out;
  }
  F.result = function (facts, decision, remaining) {
    var todo = (remaining || pending(facts)).slice();
    if (decision === 'tradeoff' && todo.indexOf('本期未覆盖余项') < 0) todo.push('本期未覆盖余项');
    if (decision === 'procedural' && todo.indexOf('有权环节复核') < 0) todo.push('有权环节复核');
    return { status:decision === 'improper' ? 'improper' : todo.length ? 'pending' : 'verified',
      pending:todo, caseFacts:Object.assign({},facts) };
  };
  // 存档里的条件键保持稳定，给玩家看的说明用日常说法。
  F.pendingText = function (items) {
    var labels = {'原件补核':'补齐原件','版本差异复核':'弄清两版差异',
      '未覆盖部分补证':'补上剩下的证明','共用前置核定':'确认共同前提',
      '完整复核排期':'安排剩下的检查','专业复核意见':'等专业意见',
      '扩大核验范围':'多查一些异常','本期未覆盖余项':'做完剩下的工作',
      '有权环节复核':'等负责人回复'};
    return items.map(function (key) { return labels[key] || key; }).join('、');
  };
  F.outcome = function (result) {
    return result.status === 'improper' ? '事情没查清就被算成完成，问题和这次选择都记下了'
      : result.pending.length ? '这次先做到这里，还要' + F.pendingText(result.pending) + '。事情还没全部解决。'
      : '该查的已经查清，接下来由相应负责人继续处理。';
  };
  F.fill = function (tpl, s, uid, saved) {
    if (!tpl.factFill) return tpl;
    var meta = tpl.factFill, profile = F.profileOf(tpl);
    var band = ST.svc.inst.bandOf(s), scene = tpl.bandScenes[band];
    var facts = F.select(tpl,s,uid,saved), e = axes.evidence.indexOf(facts.evidence),
      q = axes.scope.indexOf(facts.scope), r = axes.resource.indexOf(facts.resource),
      m = axes.method.indexOf(facts.method);
    /* 事实句按第五轴取变体；单句题材照旧。facts.defect 缺失（旧档、直测）
     * 时回落到第一句，不出 undefined。变体里的 {place} 等槽位
     * 由 build 的槽位渲染统一填充（槽位声明见 foundation-events 注册处）。 */
    var defect = profile.defect;
    if (F.multiDefect(profile)) {
      var di = axes.defect.indexOf(facts.defect);
      defect = profile.defects[(di < 0 ? 0 : di) % profile.defects.length];
    }
    var evidence = profile.evidence;
    var body = [
      '这周就要答复，却发现',
      '新一轮工作要开始了，却发现',
      '对方又来追问，事情还没解决：',
      '合作双方谈不拢，问题出在',
      '本来想沿用上次的结果，却发现',
      '有人说已经办完，你却发现'
    ][meta.kind] + defect + '。\n' +
      ['原件都找齐了。','手里只有汇总表，关键原件还没送来。',
        '两份原件对不上，还不知道谁在什么时候改过。','只有一部分有证明，剩下的还没查清。'][e] +
      ['各部分可以分开做。','大家都卡在同一个前提上，拆开做也绕不过去。',
        '有些事比较急，可以先做，其余稍后。','交接涉及两家单位，双方都得确认。'][q] + '\n' +
      ['人手和时间都够。','这次人手只够查一部分。',
        '查问题时，正在提供的服务也不能停，交接要记清。','专业意见来不及赶上期限，现在只能说清已知和未知的情况。'][r] +
      ['可以照着原件逐项查看。','几处说法要对照着看。',
        '抽查发现异常，还得多查一些。','异常得单独看，不能用平均数盖过去，也别当成所有地方都一样。'][m] +
      '\n依据：' + evidence + '。\n边界：' + C.sceneBoundary(meta.line,band,meta.internal);
    var extra = [
      ['', '补齐原件', '查两版差异', '分清哪些还缺证明'][e],
      ['', '弄清共同前提', '急事先做', '双方确认交接'][q],
      ['', '另约时间查剩下的', '服务不停，记清交接', '等专业意见'][r],
      ['', '对照几处说法', '再查异常', '单独查异常'][m]
    ].filter(Boolean).join('；');
    var actions = [profile.remedy + (extra ? '；' + extra : ''),
      '', '带上原件和不同意见，请负责人拿主意，先等回复',
      scene.actions[3]];
    actions[1] = (q === 1 ? '前提没弄清，先不分开做；把材料交负责人' : profile.partial) +
      '；剩下的约好谁来做、什么时候做';
    var copy = Object.assign({},tpl,{variants:null,body:body,caseFacts:facts});
    var oldBody = String(tpl.body || ''), last = oldBody.lastIndexOf('\n');
    if (last >= 0 && /^(?:职责：|你负责|你审核|你需要|你审定|你组织|你只协调)/.test(oldBody.slice(last+1)))
      copy.body += oldBody.slice(last);
    var head = ST.svc.office.describe(s).govHead &&
      ['D','E'].indexOf(ST.svc.inst.roleOf(s)) >= 0;
    copy.opts = tpl.opts.map(function (o) {
      var n = decisions.indexOf(o.decide), text = String(o.text);
      if (head) {
        if (n !== 3) text = '请负责部门：' + actions[n];
      } else text = text.indexOf(scene.actions[n]) >= 0 ?
        text.replace(scene.actions[n],actions[n]) : actions[n];
      return Object.assign({},o,{text:text,factResult:F.result(facts,o.decide)});
    });
    return copy;
  };
  /* 后续材料的到达由独立子流确定，写出实际新增凭据；选择不能凭空补齐证据。
   * 两环后仍缺的条件留在档案中，不冒充业务已经完成。 */
  F.review = function (fw, s) {
    var previous = fw.parent && fw.parent.choice && fw.parent.choice.factResult;
    if (!previous) return null;
    var rng = ST.svc.rng.at(s.seed,'case-review:' + fw.originUid + ':' + fw.ring);
    var supplied = [], remaining = [];
    previous.pending.forEach(function (key) {
      (rng.chance(fw.ring >= 2 ? 0.8 : 0.6) ? supplied : remaining).push(key);
    });
    var notes = {
      '原件补核':'关键原件送来了',
      '版本差异复核':'两版资料的修改时间和原因找到了',
      '未覆盖部分补证':'之前缺的证明补上了',
      '共用前置核定':'共同前提有了负责人的答复',
      '完整复核排期':'有人手来查剩下的工作了',
      '专业复核意见':'专业意见回来了',
      '扩大核验范围':'异常的补充记录送来了，还得逐项查看',
      '本期未覆盖余项':'上次没做完的工作有了进展',
      '有权环节复核':'负责人回复了意见'
    };
    return { facts:previous.caseFacts, remaining:remaining,
      body:'这次有了新消息：' + (supplied.length ? supplied.map(function(k){return notes[k];}).join('；') : '之前要的材料还没来') +
        '。\n接下来还要' + (remaining.length ? F.pendingText(remaining) : '看看实际结果是否解决了问题') + '。' };
  };
})(typeof window !== 'undefined' ? window.ST : global.ST);
