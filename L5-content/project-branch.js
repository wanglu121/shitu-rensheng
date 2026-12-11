/* ============================================================================
 * L5-content/project-branch.js —— 项目状态分支事件（第五步第二层）
 * ----------------------------------------------------------------------------
 * 这些事件不是凭空抽的：项目被玩家办成什么样，世界就给什么反应。
 * 模板声明 projState（/projFamily），资格管道的 projState 闸门保证——
 * 当前部门没有匹配状态的项目，这些卡一律不出（全档位，兜底也不放行）。
 * {name} 槽位（kind=projName）落到触发状态的那个项目上，与闸门取同一项目。
 *
 * 状态 → 题材（2026-12-12 用户确认清单；gen 族为改道换线补齐，2026-12-11）：
 *   stagnant   停滞（打回≥2 次）：资金方观望(ind) / 施工方索赔(eng) /
 *              群众重复上门(liv) / 协同衔接断档(gen)；
 *   risky      冒进线：测算口径露馅(ind) / 变更签证堆积(eng) / 服务缩水被投诉(liv) /
 *              演示口径与实测两张皮(gen)；
 *   solid      稳妥线：上级调研来看做法 / 兄弟县区来取经（跨家族通用）；
 *   poorSettle 办砸：审计指出测算与实际两张皮（跨家族通用）；
 *   terminated 烂尾（第五步第三层）：清算追责（跨家族通用善后）。
 * 每条线注册一套副本（id 带 lineKey），事件只在本部门项目上触发，
 * 项目跟部门不跟人（2026-11-23 口径），换岗后原部门项目与玩家无关。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var C = ST.content;
  if (!C || !C.lineOrder || !C.lineOrder.length) return;

  var FLAGS = { overreach: false, corrupt: false, frontline: false };
  var ROLES = ['C', 'D', 'E', 'M', 'P'];

  /* 基础模板（不带 line/id，按条线克隆注册）。affair 统一 executive：
   * 分支事件都是「本机关要处置的项目后续」，不是文书也不是议事。 */
  var BASE = [
    /* ---- 停滞：资金方观望（产业/通用资金语境）---- */
    {
      projState: 'stagnant', projFamily: 'ind', cluster: 'commerce_soe',
      urgency: 1, priority: 1, decay: 0,
      slots: { name: { kind: 'projName', state: 'stagnant', family: 'ind' }, amount: { kind: 'money' } },
      title: '{name}：资金方要一个明确的时间表',
      body: '{name}的立项材料退回重核已经不止一轮，原定的社会资本方来函询问推进时间：资金按协议分批投放，长期没有节点，只能先按观望口径安排。再拖下去，前期谈好的投放节奏要重新谈。',
      opts: [
        { tier: 'great', decide: 'accomplish', mods: {},
          text: '牵头约谈资方，给出重核完成时限和分批投放的对应节点，书面纪要双方各执一份' },
        { tier: 'good', decide: 'tradeoff', mods: {},
          text: '先按已核清部分恢复小比例投放，剩余部分等重核结论出来再定' },
        { tier: 'pass', decide: 'procedural', mods: {},
          text: '由分管同志出面说明进展，请资方理解程序要求，时间表暂不承诺' },
        { tier: 'poor', decide: 'improper', mods: {},
          text: '口头安抚资方「快了」，不落书面，先把这一轮稳住再说' }
      ]
    },
    /* ---- 停滞：施工方索赔（工程语境）---- */
    {
      projState: 'stagnant', projFamily: 'eng', cluster: 'urban',
      urgency: 1, priority: 1, decay: 0,
      slots: { name: { kind: 'projName', state: 'stagnant', family: 'eng' }, amount: { kind: 'money' } },
      title: '{name}：施工方递交停待损失索赔函',
      body: '{name}因前次核验未通过处于停待状态，施工方来函主张停待期间的人员、机械窝工损失{amount}，要求明确复工时间，否则按合同启动索赔程序。',
      opts: [
        { tier: 'great', decide: 'accomplish', mods: {},
          text: '组织逐项核对窝工台账，属实的按合同认账，不属实的一次性说清，复工时间同步给出' },
        { tier: 'good', decide: 'tradeoff', mods: {},
          text: '先核清已发生损失，分期支付有依据的部分，索赔程序暂缓启动' },
        { tier: 'pass', decide: 'procedural', mods: {},
          text: '函复施工方：核验程序依法进行，损失认定待核验结论后一并处理' },
        { tier: 'poor', decide: 'improper', mods: {},
          text: '口头答应「复工就补」，让施工方先把函撤回去，账以后再算' }
      ]
    },
    /* ---- 停滞：群众重复上门（民生语境）---- */
    {
      projState: 'stagnant', projFamily: 'liv', cluster: 'livelihood',
      urgency: 1, priority: 1, decay: 0,
      slots: { name: { kind: 'projName', state: 'stagnant', family: 'liv' } },
      title: '{name}：受益群众代表第二次找上门',
      body: '{name}的方案退回重核后迟迟没有新消息，受益群众代表第二次到机关询问开工时间，并拿出上次的答复记录：「上次说一个月内有信，现在又过了一个月。」',
      opts: [
        { tier: 'great', decide: 'accomplish', mods: {},
          text: '当面把重核卡在哪一项、还差什么说清楚，给出可核查的答复时限，留书面回执' },
        { tier: 'good', decide: 'tradeoff', mods: {},
          text: '安排专人对接，按周通报进展，先把「没人管」的问题解决掉' },
        { tier: 'pass', decide: 'procedural', mods: {},
          text: '按信访程序登记转办，书面答复按程序时限办' },
        { tier: 'poor', decide: 'improper', mods: {},
          text: '让信访口按「已登记」口径答复，别把矛盾引到机关来' }
      ]
    },
    /* ---- 停滞：协同衔接断档（内务语境，改道换线补齐）---- */
    {
      projState: 'stagnant', projFamily: 'gen', cluster: 'office_affairs',
      urgency: 1, priority: 1, decay: 0,
      slots: { name: { kind: 'projName', state: 'stagnant', family: 'gen' } },
      title: '{name}：协同单位问衔接时间表',
      body: '{name}的方案退回重核已经不止一轮，按方案要对接的协同单位来问衔接安排：前期联合工作机制已经搭好，重核一直没有结论，月度调度会上这件事连续两次被点名。再拖下去，搭好的机制要先散。',
      opts: [
        { tier: 'great', decide: 'accomplish', mods: {},
          text: '逐项说明重核卡点，给出可核查的结论时限，联合工作机制按节点书面确认保留' },
        { tier: 'good', decide: 'tradeoff', mods: {},
          text: '先把已核清部分通知协同单位对表，剩余部分限期补齐后一并衔接' },
        { tier: 'pass', decide: 'procedural', mods: {},
          text: '函复协同单位：重核按程序进行，衔接安排待结论出来后另行通知' },
        { tier: 'poor', decide: 'improper', mods: {},
          text: '调度会上先应下「快有结论」，具体时限不落书面，先把点名应付过去' }
      ]
    },
    /* ---- 冒进线：测算口径露馅（产业）---- */
    {
      projState: 'risky', projFamily: 'ind', cluster: 'commerce_soe',
      urgency: 0, priority: 0, decay: 0,
      slots: { name: { kind: 'projName', state: 'risky', family: 'ind' }, amount: { kind: 'money' } },
      title: '{name}：当初的测算口径开始露馅',
      body: '{name}按上报的测算立下来推进了几个月，实际成本比上报数高出{amount}，收益兑现节点也要往后挪。当初按最好情形写的数字，现在一笔一笔对不上。',
      opts: [
        { tier: 'great', decide: 'accomplish', mods: {},
          text: '立即按实际数重编测算，向原审批渠道报告偏差，该调的调、该担的担' },
        { tier: 'good', decide: 'tradeoff', mods: {},
          text: '先冻结新增投入，组织第三方复核，按复核结论再定后续' },
        { tier: 'pass', decide: 'procedural', mods: {},
          text: '把偏差记入台账，等阶段结算时一并说明' },
        { tier: 'poor', decide: 'improper', mods: {},
          text: '把偏差摊进后续批次，报表上先不体现，年底统一口径' }
      ]
    },
    /* ---- 冒进线：变更签证堆积（工程）---- */
    {
      projState: 'risky', projFamily: 'eng', cluster: 'urban',
      urgency: 0, priority: 0, decay: 0,
      slots: { name: { kind: 'projName', state: 'risky', family: 'eng' }, amount: { kind: 'money' } },
      title: '{name}：变更签证越积越厚',
      body: '{name}推进很快，变更签证单已经积了厚厚一摞，结算口径和立项批复对不上的部分累计{amount}。再不整理，验收时就是一笔糊涂账。',
      opts: [
        { tier: 'great', decide: 'accomplish', mods: {},
          text: '立即组织逐单清理签证，区分有依据和无依据，无依据的停签并追到环节' },
        { tier: 'good', decide: 'tradeoff', mods: {},
          text: '先冻结无依据变更，已发生的按实结算，缺口另报调整概算' },
        { tier: 'pass', decide: 'procedural', mods: {},
          text: '要求施工方先补齐签证附件，验收前统一清理' },
        { tier: 'poor', decide: 'improper', mods: {},
          text: '验收时打包处理，先让工程往前赶，手续的事以后补' }
      ]
    },
    /* ---- 冒进线：服务缩水被投诉（民生）---- */
    {
      projState: 'risky', projFamily: 'liv', cluster: 'livelihood',
      urgency: 0, priority: 0, decay: 0,
      slots: { name: { kind: 'projName', state: 'risky', family: 'liv' } },
      title: '{name}：服务缩水的投诉先到了',
      body: '{name}按满负荷口径测算的服务量没能兑现，实际开放规模只有测算的六成，投诉件已经转到机关：当初承诺的服务时间去哪了。',
      opts: [
        { tier: 'great', decide: 'accomplish', mods: {},
          text: '如实公布实际服务能力和原因，给出补齐时间表，投诉件逐件书面回复' },
        { tier: 'good', decide: 'tradeoff', mods: {},
          text: '先按现有能力如实公示，测算偏差另行说明，不再按原口径宣传' },
        { tier: 'pass', decide: 'procedural', mods: {},
          text: '投诉件按程序转办，口径问题等审计对账时统一解释' },
        { tier: 'poor', decide: 'improper', mods: {},
          text: '先把投诉压下去，宣传口径维持原样，等运行稳定再说' }
      ]
    },
    /* ---- 冒进线：演示口径与实测两张皮（内务语境，改道换线补齐）---- */
    {
      projState: 'risky', projFamily: 'gen', cluster: 'office_affairs',
      urgency: 0, priority: 0, decay: 0,
      slots: { name: { kind: 'projName', state: 'risky', family: 'gen' }, amount: { kind: 'money' } },
      title: '{name}：演示数据顶了实测记录',
      body: '{name}推进很快，验收材料里拿演示数据代替实测记录的地方已经不止一处，与立项批复口径对不上的部分累计{amount}。系统真出一次故障就知道，纸面通畅和实际联通是两回事。',
      opts: [
        { tier: 'great', decide: 'accomplish', mods: {},
          text: '立即按实测重做验收材料，演示与实测分开列明，缺口部分如实报告' },
        { tier: 'good', decide: 'tradeoff', mods: {},
          text: '先冻结以演示代实测的做法，已交付部分补实测记录，缺口另报调整' },
        { tier: 'pass', decide: 'procedural', mods: {},
          text: '要求承办单位先补齐实测台账，验收前统一核对口径' },
        { tier: 'poor', decide: 'improper', mods: {},
          text: '验收时打包处理，先让系统往前上，记录的事以后补' }
      ]
    },
    /* ---- 稳妥线：上级调研来看做法（跨家族）---- */
    {
      projState: 'solid', cluster: 'office_affairs',
      urgency: 0, priority: 0, decay: 0,
      slots: { name: { kind: 'projName', state: 'solid' } },
      title: '{name}：上级调研组来看「重核后再报」的做法',
      body: '上级调研组到机关了解重点项目推进情况，点名要看{name}当初退回重核、把测算口径做实再推进的做法。材料是现成的，就怕平时没留痕。',
      opts: [
        { tier: 'great', decide: 'accomplish', mods: {},
          text: '把重核前后的测算对比、退回理由和核验记录整理成册，如实汇报，包括走过的弯路' },
        { tier: 'good', decide: 'tradeoff', mods: {},
          text: '按调研提纲准备材料，重点讲清程序价值和实际效果' },
        { tier: 'pass', decide: 'procedural', mods: {},
          text: '按常规汇报口径准备，不主动展开细节' },
        { tier: 'poor', decide: 'improper', mods: {},
          text: '把别的项目的做法包装到这个项目上，材料好看要紧' }
      ]
    },
    /* ---- 稳妥线：兄弟县区来取经（跨家族）---- */
    {
      projState: 'solid', cluster: 'office_affairs',
      urgency: 0, priority: 0, decay: 0,
      slots: { name: { kind: 'projName', state: 'solid' } },
      title: '{name}：兄弟县区来打听核算办法',
      body: '邻县对口部门来函，想了解{name}立项时把收益测算和资金口径重新核算的具体办法。稳妥线走出来的经验，第一次有人上门来取。',
      opts: [
        { tier: 'great', decide: 'accomplish', mods: {},
          text: '把核算口径、退回标准和核验流程整理成一份可复用的说明，如实交流' },
        { tier: 'good', decide: 'tradeoff', mods: {},
          text: '安排具体经办对口交流，把做实的过程讲清楚' },
        { tier: 'pass', decide: 'procedural', mods: {},
          text: '函复原则性意见，具体办法因县而异' },
        { tier: 'poor', decide: 'improper', mods: {},
          text: '以「内部资料不便提供」婉拒，别让人学了去' }
      ]
    },
    /* ---- 办砸：审计指出两张皮（跨家族）---- */
    {
      projState: 'poorSettle', cluster: 'office_affairs',
      urgency: 1, priority: 1, decay: 0,
      slots: { name: { kind: 'projName', state: 'poorSettle' } },
      title: '{name}：审计指出测算与实际两张皮',
      body: '审计进点{name}，指出立项测算与实际执行「两张皮」：测算按最好情形写，执行按另一样子走，差异部分没有说明和依据。整改通知已经到了。',
      opts: [
        { tier: 'great', decide: 'accomplish', mods: {},
          text: '按审计意见逐项整改，差异部分补充说明和依据，责任人该约谈约谈' },
        { tier: 'good', decide: 'tradeoff', mods: {},
          text: '先补齐差异说明和依据，整改台账建起来，按期报送' },
        { tier: 'pass', decide: 'procedural', mods: {},
          text: '书面说明原因，申请分步整改' },
        { tier: 'poor', decide: 'improper', mods: {},
          text: '先跟审计沟通「口径理解有偏差」，把整改范围往小了谈' }
      ]
    },
    /* ---- 烂尾：清算追责（跨家族，第五步第三层善后）---- */
    {
      projState: 'terminated', cluster: 'office_affairs',
      urgency: 1, priority: 1, decay: 0,
      slots: { name: { kind: 'projName', state: 'terminated' }, amount: { kind: 'money' } },
      title: '{name}：烂尾清算与责任倒查',
      body: '{name}按「已完成」口径签字报出后问题暴露，项目终止清算：已投入的{amount}要认定去向，当初未核的条件为什么没核，都要有个说法。清算组下周进点。',
      opts: [
        { tier: 'great', decide: 'accomplish', mods: {},
          text: '配合清算组逐笔对账，当初签字的经过如实说明，该担的责任不推' },
        { tier: 'good', decide: 'tradeoff', mods: {},
          text: '先自查投入去向和未核条件清单，形成报告主动报送清算组' },
        { tier: 'pass', decide: 'procedural', mods: {},
          text: '按程序提供台账资料，个人情况说明等清算组约谈时再交' },
        { tier: 'poor', decide: 'improper', mods: {},
          text: '把签字经过往「集体研究」上靠，台账先「理一理」再说' }
      ]
    }
  ];

  /* 按条线克隆注册：每条线一套副本，事件只在本部门项目上触发。
   * follow/derive/trap/crisis/link 是事件种类线，不是玩家岗位线，不注册。
   * 值班两条线的主责归属沿用存量口径（duty-personnel→org、duty-office→office）。
   * id 沿用「线.格.变体」格式（C5 格：全角色位、全层级阶段闸均合法）。
   * version=4（bandFix 之外的直渲染文案，层级中性）；bandGate 钉 county——
   * 与「县级手写个案不得扩大投放」的存量红线一致，高层级玩法待配分层视图后开放。 */
  var OWNER_OF = { 'duty-personnel': 'org', 'duty-office': 'office' };
  var SKIP = { follow: 1, derive: 1, trap: 1, crisis: 1, link: 1 };
  var SUFFIX = ['pjstag0', 'pjstag1', 'pjstag2', 'pjstag3', 'pjrisky0', 'pjrisky1', 'pjrisky2', 'pjrisky3', 'pjsolid0', 'pjsolid1', 'pjpoor0', 'pjabort0'];
  var out = [];
  C.lineOrder.forEach(function (lk) {
    if (SKIP[lk]) return;
    BASE.forEach(function (b, i) {
      var t = Object.assign({}, b, {
        id: lk.toLowerCase() + '.C5.' + SUFFIX[i],
        line: lk, ownerLine: OWNER_OF[lk] || lk,
        affair: 'executive', phase: 5, roles: ROLES.slice(), size: 1,
        source: 'own', flags: Object.assign({}, FLAGS),
        bandGate: ['county'], version: 4
      });
      out.push(t);
    });
  });
  C.addTemplates(out);
})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
