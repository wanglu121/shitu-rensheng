/* 同一业务模板的事实条件填充。四轴改变证据、可办范围和核验动作；
 * 不增加模板、不改变角色权限，不把姓名、金额或来件渠道算作独立情境。
 * seed + uid 独立派生，不推进存档随机流；后续保留原条件及实际补证。 */
(function (ST) {
  'use strict';
  var C = ST.content, F = C.scenarioFill = {};
  var axes = F.axes = {
    evidence:['complete','originalMissing','versionsConflict','partVerified'],
    scope:['independent','sharedPrerequisite','criticalFirst','unitInterface'],
    resource:['available','limited','continuousService','reviewLate'],
    method:['originals','crossCheck','sampleExpand','separateAnomaly']
  };
  var names = Object.keys(axes);
  var decisions = ['accomplish','tradeoff','procedural','improper'];
  F.core = function (tpl) { return tpl.id.replace(/(\.F4\.\d+)\.\d+$/,'$1'); };
  F.select = function (tpl, s, uid, saved) {
    var stored = (s.pool || []).concat(s.monthEvents && s.monthEvents.items || [])
      .filter(function(it){return it.uid===uid && it.tplId===tpl.id;})[0];
    saved = saved || stored && stored.caseFacts;
    var rng = ST.svc.rng.at(s.seed, 'casefacts:' + tpl.id + ':' + uid), facts = {};
    names.forEach(function (key) {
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
    Object.keys(s.caseFactShown || {}).forEach(function(key) {
      if(key.indexOf(core+'|')===0 && now-s.caseFactShown[key]<60) used[key]=true;
    });
    (s.pool || []).forEach(function(it) {
      if(it.caseFacts && it.uid!==uid && F.core({id:it.tplId})===core)
        used[core+'|'+F.key(it.caseFacts)]=true;
    });
    if(!used[core+'|'+F.key(initial)])return initial;
    var numbers=[],rng=ST.svc.rng.at(s.seed,'case-reserve:'+tpl.id+':'+uid);
    for(var n=0;n<256;n++)numbers.push(n);
    rng.shuffle(numbers);
    for(var i=0;i<numbers.length;i++) {
      var x=numbers[i],candidate={};
      names.forEach(function(key) {candidate[key]=axes[key][x%4];x=Math.floor(x/4);});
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
  F.outcome = function (result) {
    return result.status === 'improper' ? '未核事实被不当报作完成，原条件与责任记录保留'
      : result.pending.length ? '已记录本期办理范围，仍待核：' + result.pending.join('、') + '；未作整体完成结论'
      : '本期条件与实际结果已逐项核验，原业务决定仍按有权程序办理';
  };
  F.fill = function (tpl, s, uid, saved) {
    if (!tpl.factFill) return tpl;
    var meta = tpl.factFill, profile = meta.functionKey ? C.departmentFunctions[meta.functionKey].scene :
      C.sectorScenarios[meta.line][meta.index];
    var band = ST.svc.inst.bandOf(s), scene = tpl.bandScenes[band];
    var facts = F.select(tpl,s,uid,saved), e = axes.evidence.indexOf(facts.evidence),
      q = axes.scope.indexOf(facts.scope), r = axes.resource.indexOf(facts.resource),
      m = axes.method.indexOf(facts.method);
    var evidence = profile.evidence;
    var body = [
      '本周报结果。',
      '需安排本期工作。',
      '反馈与原回复不符。',
      '协作意见尚未对齐。',
      '本周报专项结果。',
      '申请销号，待复验。'
    ][meta.kind] + '问题：' + profile.defect + '。\n' +
      '材料：' + ['原件与索引齐全。','仅有汇总件，关键原件待补。',
        '两版原件冲突，时点与改动待核。','证据只覆盖部分，余项待补证。'][e] +
      '范围：' + ['各部分独立。','共用前置待核，不可拆分绕过。',
        '紧急部分优先，常规部分后排。','跨单位交接，须双向回执。'][q] + '\n' +
      '资源：' + ['人员与时间已落实。','本期只够核验部分，余项待排期。',
        '合法服务须持续，留交接与值守记录。','专业意见晚于期限，仅报已核与待核。'][r] +
      '核验：' + ['逐项对照原件。','不同来源交叉印证。',
        '抽查异常须扩查，不推定整体。','异常单列，不以平均值抵消或外推整体。'][m] +
      '\n依据：' + evidence + '。\n边界：' + C.sceneBoundary(meta.line,band,meta.internal);
    var extra = [
      ['', '补原件', '核对两版', '分列缺证'][e],
      ['', '先核前置', '急项优先', '双向回执'][q],
      ['', '排期复核', '服务不停并留交接', '待专业意见'][r],
      ['', '交叉印证', '扩查异常', '异常单列'][m]
    ].filter(Boolean).join('；');
    var actions = [profile.remedy + (extra ? '；' + extra : ''),
      '', '保留原件与异议，将未核条件和权限问题报审',
      scene.actions[3]];
    actions[1] = (q === 1 ? '整理材料报审，前置未核定时不拆分实施' : profile.partial) +
      '；余项列明责任与期限';
    var copy = Object.assign({},tpl,{variants:null,body:body,caseFacts:facts});
    var oldBody = String(tpl.body || ''), last = oldBody.lastIndexOf('\n');
    if (last >= 0 && /^(?:职责：|你负责|你审核|你需要|你审定|你组织|你只协调)/.test(oldBody.slice(last+1)))
      copy.body += oldBody.slice(last);
    var head = ST.svc.office.describe(s).govHead &&
      ['D','E'].indexOf(ST.svc.inst.roleOf(s)) >= 0;
    copy.opts = tpl.opts.map(function (o) {
      var n = decisions.indexOf(o.decide), text = String(o.text);
      if (head) {
        if (n !== 3) text = '商请主责机关：' + actions[n];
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
      '原件补核':'关键原件及对应索引已补到，可按原件核验',
      '版本差异复核':'版本形成时点及改动依据已补到，可逐项核对差异',
      '未覆盖部分补证':'先前未覆盖部分已提供原始凭据，可继续查证',
      '共用前置核定':'共用前置的有权审查记录已到，可核对适用范围',
      '完整复核排期':'补充复核人员和排期已落实，可开展未覆盖范围的核验',
      '专业复核意见':'专业复核意见已到，可核对其依据和适用条件',
      '扩大核验范围':'异常所涉范围的补充记录已到，可逐项复核，不推定个案实体结论',
      '本期未覆盖余项':'前期余项已有实际办理回执，可核验履行与剩余问题',
      '有权环节复核':'有权环节已回复审查意见，可按原程序核验'
    };
    return { facts:previous.caseFacts, remaining:remaining,
      body:'本轮新增材料：' + (supplied.length ? supplied.map(function(k){return notes[k];}).join('；') : '原补证要求尚无新的凭据') +
        '。\n仍未具备：' + (remaining.length ? remaining.join('、') : '原待核条件已有对应材料，仍须核验实际结果') + '。' };
  };
})(typeof window !== 'undefined' ? window.ST : global.ST);
