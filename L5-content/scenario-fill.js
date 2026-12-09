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
    var topic = scene.title.split('：')[0], evidence = profile.evidence;
    var body = [
      '本机关正在核验' + topic + '，需要核清差异与办理条件。',
      topic + '进入下一期安排，本期范围与余项需要分别确定。',
      topic + '的反馈与原回复不符，需要核清实际处理结果。',
      topic + '的协作意见尚未对齐，需要核清事实和职责接口。',
      '本级专项部署要求复核' + topic + '，本周据实报送已核与待核内容。',
      topic + '提出销号申请，需要核验完成条件和未办责任。'
    ][meta.kind] + '\n已发现的问题：' + profile.defect + '。\n核验依据：' + evidence + '。\n' +
      ['原始资料与索引齐全，可以逐项查证差异。',
        '汇总件已到，但关键原件未到；承办方已确认仍需补交，不能用汇总件替代。',
        '原件已有两个有效留存版本，形成时点和改动依据尚未复核，暂不能择一认定。',
        '已有证据只覆盖部分内容，其余仅有承办说明；已查实部分与待补证部分必须分列。'][e] + '\n' +
      ['各部分条件独立，可分别核验和办理。',
        '各部分共用同一项前置条件，该条件尚待核定；拆分数量不能绕过整体前置。',
        '时间敏感部分已标明优先顺序，常规部分可以后排，但须保留完整任务清单。',
        '本机关与协作单位各有一段交接责任，交出与接收记录需要对应，单方回复不能代表全链完成。'][q] + '\n' +
      ['复核人员与本期时间均已落实，可按完整范围开展核验。',
        '本期承办力量只能复核已列明的部分，完整复核尚待排期，须先登记未覆盖范围。',
        '必要服务不能中断，核验必须与维持既有合法服务并行，并留交接与值守记录。',
        '专业复核意见晚于本次报送期限，意见尚未形成；本周只能报送已核事实与待核清单。'][r] + '\n' +
      ['按原件逐项对照，结论须能追溯到对应记录。',
        '须将不同来源的记录互相印证，单一汇总数据不能支持整体结论。',
        '分层抽查已发现异常，尚须扩大核验；样本结果不能直接推定全部合格或责任归属。',
        '异常记录与常态记录分别核验，不能用平均值抵消异常，也不将异常外推到全部。'][m] + '\n' +
      C.sceneBoundary(meta.line,band,meta.internal);
    var extra = [
      ['逐项核对原件和索引','催补关键原件，缺证部分继续待核','复核版本时点与改动依据，保留差异','分别记录已查实与未补证范围'][e],
      ['分别确认各部分独立条件','先报共用前置核定，未核定部分不实施','优先核验时间敏感部分并保留后排清单','逐段对齐交出与接收记录，不代替协作机关作决定'][q],
      ['按已落实的人员和时间完成复核','登记本期覆盖范围并排定完整复核','维持既有合法服务，同时核对交接与值守','如实报送已核事实，专业意见到达后续审'][r],
      ['每项结论对应原件','交叉印证不同来源的记录','扩大核验异常所涉范围，不以抽查替代个案证据','单列异常的依据与处置，常态部分另作结论'][m]
    ].join('；');
    var actions = scene.actions.slice();
    actions[0] += '；' + extra;
    actions[1] = (q === 1 ? '先整理事实与报审材料，共用前置未核定前不拆分实施' : profile.partial) +
      '；' + extra + '；本期未覆盖部分单列责任和期限，不计作整体完成';
    actions[2] += '；' + extra + '；未核条件保留在办';
    actions[3] += '，并把缺证、范围与复核条件隐去';
    var copy = Object.assign({},tpl,{variants:null,body:body,caseFacts:facts});
    var oldBody = String(tpl.body || ''), last = oldBody.lastIndexOf('\n');
    if (last >= 0 && /你负责|你审核|你需要|你审定|你组织|你只协调/.test(oldBody.slice(last+1)))
      copy.body += oldBody.slice(last);
    var head = ST.svc.office.describe(s).govHead &&
      ['D','E'].indexOf(ST.svc.inst.roleOf(s)) >= 0;
    copy.opts = tpl.opts.map(function (o) {
      var n = decisions.indexOf(o.decide), text = String(o.text);
      if (head) {
        text += n === 3 ? '；隐去上述核验条件' :
          '；商请主责机关按以下条件核验，政府仅协调职责、资源和衔接：' + actions[n];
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
