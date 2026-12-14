/* 同一业务模板的事实条件填充。四轴改变证据、可办范围和核验动作；
 * 不增加模板、不改变角色权限，不把姓名、金额或来件渠道算作独立情境。
 * seed + uid 独立派生，不推进存档随机流；后续保留原条件及实际补证。
 * 2026-12-11 用户反馈「事件很空、重复概率高」：题材档案的事实句（defect）
 * 原来每题材只有一句，六个状态、各层级、各月份反复引用同一句话。现支持
 * 每题材多句具体事实（profile.defects），作为第五轴参与条件组合与去重——
 * 同一题材的同一条件组合五年内不重现的既有口径，对事实句同样生效。
 * 2026-12-11 重构第一步：正文组装、选项包装与结算说法迁往 L5-content/corpus.js
 * （语料渲染层，只读消费条件）；本文件保留条件的选择、指纹与结算状态。 */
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
  F.core = function (tpl) { return tpl.id.replace(/(\.F4\.\d+)\.\d+$/,'$1'); };
  /* 题材档案：functionKey（部门职能 FN）与条线题材（F4）两个来源。
     没有 factFill 的模板（普通模板，语料包外的老模板）没有题材档案，返回 null
     ——调用方据此走正文直出路径，不要在这里抛异常。 */
  F.profileOf = function (tpl) {
    var meta = tpl.factFill;
    if (!meta) return null;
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
  // 存档里的条件键保持稳定，给玩家看的说明用日常说法（措辞归语料层）。
  F.pendingText = function (items) { return C.corpus.pendingText(items); };
  F.outcome = function (result, uid) { return C.corpus.outcome(result, uid); };
  F.fill = function (tpl, s, uid, saved) {
    if (!tpl.factFill) return tpl;
    var facts = F.select(tpl,s,uid,saved);
    /* 正文、职责行后缀与选项文本由语料层渲染；结算状态在这里按条件附加。
     * 标题同月去重（2026-12-13 用户纠偏）：同题材同状态的卡共用
     * 「主题：状态短语」，同月多张必然撞题——按 uid 换状态短语变体，
     * 并对先于本条的同 kind 条目重放取用，同月后缀互不重复。 */
    var rendered = C.corpus.render(tpl, s, facts, null, null, uid);
    var copy = Object.assign({},tpl,{variants:null,body:rendered.body,caseFacts:facts,
      title:C.corpus.factTitle(tpl,s,uid)});
    copy.opts = rendered.opts.map(function (o) {
      return Object.assign({},o,{factResult:F.result(facts,o.decide)});
    });
    return copy;
  };
  /* 后续材料的到达由独立子流确定，写出实际新增凭据；选择不能凭空补齐证据。
   * 两环后仍缺的条件留在档案中，不冒充业务已经完成。
   * 选择驱动材料到位（2026-12-14 用户纠偏：后续卡选项与材料进度脱钩，
   * 选「请负责人拿主意」也走同一概率，玩家选什么都不影响进展，卡死在
   * 「材料还没来」循环里。现在报主管/负责人过问显著提高到位率——上级
   * 过问本来就是现实中最有效的催办手段；自行跟进维持原概率。 */
  F.review = function (fw, s) {
    var previous = fw.parent && fw.parent.choice && fw.parent.choice.factResult;
    if (!previous) return null;
    var rng = ST.svc.rng.at(s.seed,'case-review:' + fw.originUid + ':' + fw.ring);
    var decide = fw.parent.choice.decide;
    var chance = fw.ring >= 2 ? 0.8 : 0.6;
    if (decide === 'procedural') chance = Math.min(0.95, chance + 0.25);
    var supplied = [], remaining = [];
    previous.pending.forEach(function (key) {
      (rng.chance(chance) ? supplied : remaining).push(key);
    });
    return { facts:previous.caseFacts, supplied:supplied, remaining:remaining,
      bossPush:decide === 'procedural',
      body:C.corpus.reviewText(supplied, remaining, decide === 'procedural', fw.ring) };
  };
})(typeof window !== 'undefined' ? window.ST : global.ST);
