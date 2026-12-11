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
  corpus.outcome = function (result) {
    return result.status === 'improper' ? '事情没查清就被算成完成，问题和这次选择都记下了'
      : result.pending.length ? '这次先做到这里，还要' + corpus.pendingText(result.pending) + '。事情还没全部解决。'
      : '该查的已经查清，接下来由相应负责人继续处理。';
  };

  /* —— 正文组装：开场句 + 事实句（第五轴变体）+ 四轴句式 + 依据/边界 —— */
  corpus.body = function (tpl, s, facts) {
    var F = C.scenarioFill, meta = tpl.factFill, profile = F.profileOf(tpl);
    var band = ST.svc.inst.bandOf(s);
    var e = F.axes.evidence.indexOf(facts.evidence),
      q = F.axes.scope.indexOf(facts.scope), r = F.axes.resource.indexOf(facts.resource),
      m = F.axes.method.indexOf(facts.method);
    /* 事实句按第五轴取变体；单句题材照旧。facts.defect 缺失（旧档、直测）
     * 时回落到第一句，不出 undefined。变体里的 {place} 等槽位
     * 由 build 的槽位渲染统一填充（槽位声明见 foundation-events 注册处）。 */
    var defect = profile.defect;
    if (F.multiDefect(profile)) {
      var di = F.axes.defect.indexOf(facts.defect);
      defect = profile.defects[(di < 0 ? 0 : di) % profile.defects.length];
    }
    var evidence = profile.evidence;
    return [
      '这周就要答复，却发现',
      '新一轮工作要开始了，却发现',
      '对方又来追问，事情还没解决：',
      '合作双方谈不拢，问题出在',
      '本来想沿用上次的结果，却发现',
      '有人说已经办完，你却发现'
    ][meta.kind] + defect + '。\n' +
      ['原件都找齐了。', '手里只有汇总表，关键原件还没送来。',
        '两份原件对不上，还不知道谁在什么时候改过。', '只有一部分有证明，剩下的还没查清。'][e] +
      ['各部分可以分开做。', '大家都卡在同一个前提上，拆开做也绕不过去。',
        '有些事比较急，可以先做，其余稍后。', '交接涉及两家单位，双方都得确认。'][q] + '\n' +
      ['人手和时间都够。', '这次人手只够查一部分。',
        '查问题时，正在提供的服务也不能停，交接要记清。', '专业意见来不及赶上期限，现在只能说清已知和未知的情况。'][r] +
      ['可以照着原件逐项查看。', '几处说法要对照着看。',
        '抽查发现异常，还得多查一些。', '异常得单独看，不能用平均数盖过去，也别当成所有地方都一样。'][m] +
      '\n依据：' + evidence + '。\n边界：' + C.sceneBoundary(meta.line, band, meta.internal);
  };

  /* —— 补办动作与后续材料回执的说法 —— */
  corpus.actions = function (tpl, s, facts) {
    var F = C.scenarioFill, meta = tpl.factFill, profile = F.profileOf(tpl);
    var band = ST.svc.inst.bandOf(s), scene = tpl.bandScenes[band];
    var e = F.axes.evidence.indexOf(facts.evidence),
      q = F.axes.scope.indexOf(facts.scope), r = F.axes.resource.indexOf(facts.resource),
      m = F.axes.method.indexOf(facts.method);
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
    return actions;
  };
  corpus.reviewText = function (supplied, remaining) {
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
    return '这次有了新消息：' + (supplied.length ? supplied.map(function (k) { return notes[k]; }).join('；') : '之前要的材料还没来') +
      '。\n接下来还要' + (remaining.length ? corpus.pendingText(remaining) : '看看实际结果是否解决了问题') + '。';
  };

  /* —— 统一渲染入口：corpus.render(tpl, s, caseFacts, canon?) →
   * {body, opts, actions, head}。opts 为纯文本包装（不含 factResult，
   * 结算状态由调度侧附加）；传入 result 时附带 outcome 结算说法。 */
  corpus.render = function (tpl, s, facts, canon, result) {
    var F = C.scenarioFill;
    var body = corpus.body(tpl, s, facts);
    var oldBody = String(tpl.body || ''), last = oldBody.lastIndexOf('\n');
    if (last >= 0 && /^(?:职责：|你负责|你审核|你需要|你审定|你组织|你只协调)/.test(oldBody.slice(last + 1)))
      body += oldBody.slice(last);
    var head = ST.svc.office.describe(s).govHead &&
      ['D', 'E'].indexOf(ST.svc.inst.roleOf(s)) >= 0;
    var scene = tpl.bandScenes[ST.svc.inst.bandOf(s)];
    var actions = corpus.actions(tpl, s, facts);
    var opts = tpl.opts.map(function (o) {
      var n = decisions.indexOf(o.decide), text = String(o.text);
      if (head) {
        if (n !== 3) text = '请负责部门：' + actions[n];
      } else text = text.indexOf(scene.actions[n]) >= 0 ?
        text.replace(scene.actions[n], actions[n]) : actions[n];
      return Object.assign({}, o, { text: text });
    });
    var out = { body: body, opts: opts, actions: actions, head: head };
    if (result) out.outcome = corpus.outcome(result);
    return out;
  };
})(typeof window !== 'undefined' ? window.ST : global.ST);
