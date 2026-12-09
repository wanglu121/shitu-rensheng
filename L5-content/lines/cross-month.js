/* 新增跨月业务，沿用主管审定、选择后续与原单位责任归属。 */
(function (ST) {
  'use strict';
  var themes = [
    { line: 'fin', cluster: 'livelihood', profile: 'funding',
      title: '基层运转保障要跨月接续，已到资金与缺口得分清',
      body: '基层报来未来三个月的法定运转支出。已下达预算和已到账资金能够保障近期必要任务，后两个月仍有待核缺口。新增开支可以暂缓，法定保障不能虚报落实。',
      full: '核清法定保障与到账资金，按合法预算形成三个月衔接安排，逐月对账，缺口如实报请协调',
      part: '先保本月必要支出，后两个月按到账条件分期安排，列明未落实资金与协调期限',
      wait: '提交法定支出、预算和资金差异报请核定，未到资金不写成已经落实',
      bad: '挪用其他专项并虚报保障到位，把未到账资金列为可用，要求基层先垫支' },
    { line: 'housing', cluster: 'urban', profile: 'acceptance', key: '验收',
      title: '既有改建工程到了分段验收期，整改与交付要接上',
      body: '已获批准的改建工程进入验收准备，工程量记录齐备，但消防联动测试和无障碍设施仍需整改复核。完整验收条件未满足；分段办理必须明确安全边界，整改后还要再次检查。',
      full: '核实工程量和安全整改清单，完成整改后依法组织验收，未通过部分保持封闭，复核实际交付条件',
      part: '依法验收符合条件的独立段，其余明确整改和复核期限，接受整体交付延后',
      wait: '保留检测与整改资料，报请有权机构核定验收条件，未通过前不交付使用',
      bad: '删去未合格检测记录，先签全部验收合格抢交付，再要求施工方补做整改' },
    { line: 'transport', cluster: 'transport', profile: 'acceptance', key: '验收',
      title: '道路工程收尾要跨月复核，排水与安全设施还差一轮',
      body: '既有道路工程主体完成，排水测试和交通安全设施仍需复核。施工记录与检测结果需逐项对应，只有具备合法条件的独立路段可以办理分段验收，不能把主体完工写成全线通车。',
      full: '核清检测差异和整改责任，依法组织具备条件的验收，复核排水与交通安全后再决定交付',
      part: '先办理具备条件的独立路段，其余保持安全封控，列明整改复核期限和绕行安排',
      wait: '提交施工记录和检测差异报请专业核定，保持安全绕行，未获验收不开放',
      bad: '隐去检测缺口签全线合格，提前开放未完成安全设施的路段，要求事后补验收' },
    { line: 'gov', cluster: 'livelihood', profile: 'petition', key: '协调',
      title: '重复诉求涉及两家单位，协调后还要跟踪兑现',
      body: '群众反映的老小区供水和道路恢复涉及两个责任单位。事实和接口已初步核清，部分修复可在现有合法预算内办理，其余需协商工期。接访记录不能代替实际修复，承诺需要跨月回访核实。',
      full: '核清诉求与各方职责，形成合法协调和修复安排，明确办理期限，逐项回访实际兑现',
      part: '先协调修复事实已明部分，其余分列责任和协商期限，向群众说明阶段安排与延后代价',
      wait: '登记争议事实与责任接口报请有权机关协调，保留回访渠道，不提前报办结',
      bad: '要求群众撤回诉求并虚报办结，隐去尚未修复事项，把责任全部推给另一家单位' }
  ];
  themes.forEach(function (c) {
    ['C', 'D', 'M'].forEach(function (role) {
      var id = c.line + '.' + role + (role === 'C' ? 4 : role === 'D' ? 5 : 3) + '.y';
      var prefix = role === 'C' ? '拟' : role === 'D' ? '审核分管办理意见：' : '组织本机关按职责办理：';
      ST.content.addTemplates([{
        id: id, line: c.line, roles: [role], phase: role === 'C' ? 4 : role === 'D' ? 5 : 3,
        affair: 'executive', size: role === 'C' ? 0.5 : role === 'D' ? 1 : 1.5,
        cluster: c.cluster, source: 'own', scope: 'external', priority: 1, urgency: 1, decay: 1,
        crossMonthRoot: true, responsibility: { line: c.line, service: c.profile === 'petition' },
        title: c.title, body: c.body + (role === 'C' ? '\n你负责核实拟办，单位决定由主管审定。' :
          role === 'D' ? '\n按分工审核协调，重大变更报机关班子，有权专业机构依法独立审核。' :
            '\n在本机关法定权限内组织办理；专业验收与跨部门决定由有权机构依法作出。'),
        flags: { overreach: true, corrupt: false }, slots: {},
        opts: [
          { tier: 'great', decide: 'accomplish', mods: {}, text: prefix + c.full + (role === 'C' ? '；报主管审定' : '') },
          { tier: 'good', decide: 'tradeoff', mods: {}, text: prefix + c.part + (role === 'C' ? '；报主管审定' : '') },
          { tier: 'pass', decide: 'procedural', mods: {}, text: prefix + c.wait },
          { tier: 'poor', decide: 'improper', mods: { overreach: 1 }, advance: c.profile !== 'petition', text: c.bad }
        ]
      }], c.line);
      ST.svc.gen.FOLLOW_PROFILES[id] = c.profile;
    });
  });
})(typeof window !== 'undefined' ? window.ST : global.ST);
