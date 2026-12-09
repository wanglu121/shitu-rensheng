/* ============================================================================
 * L5-content/lines/audit-more7.js —— 审计线补写 10 张（基准批 4:1:1:2，22→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'audit'。
 * 本批构成：own 5 / bureau 1 / cross 1 / people 3。
 * 本线味道：账本不会说谎，但会把真话藏到第几百页——审计的笔，得比它更沉。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：年度审计项目台账）--- */
    {
      id: 'audit.C1.e', affair: 'service', line: 'audit', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '年度项目计划台账，{amount}个项目只够人手一半',
      body: '年度审计项目计划台账：安排{amount}个项目，人手只够一半——全员全年排班连轴转也要压缩三分之一。砍哪个、留哪个，台账意见{days}内要报。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按资金量与风险拟定项目取舍：按资金量与风险度排序砍留：大额资金与民生项目优先，删除项写明理由报政府备案，不搞平均主义；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟合并小额同类项目统筹审计：保留大额与民生项目独立审查，以减少单项目深查换取覆盖更多资金领域；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请计划会议裁定人力缺口：附可执行排班和项目优先序，获得批准前不承诺全部完成；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "虚列全部项目冒充审计覆盖：只在报告写已关注，隐瞒实际上未审" }
      ]
    },

    /* --- C5 要素与资金配置（own：整改台账销号）--- */
    {
      id: 'audit.C5.c', affair: 'supervisory', line: 'audit', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '整改台账销号核对，{amount}条「已整改」附不上证据',
      body: '整改台账{days}内核对：{amount}条标了「已完成整改」，要证据时发来的是「情况说明」——没有一份制度文本、一笔退缴凭证。销号还是打回，意见要你出。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按证据要求提出不予销号意见：无证据一律不予销号并退回，附整改证据清单模板，虚假整改线索单独登记移交；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分项核验并分批销号：证据充分部分先确认，缺证部分限期补查，以延后整体销号换取区分真实完成与待核事项；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟退回整改说明补交佐证：列制度文本、退缴凭证等缺件，待材料齐备后审查；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "凭单位口头承诺虚假销号：把无证据的情况说明当作全部整改完成" }
      ]
    },

    /* --- D4 审批执行（own：经济责任审计进点）--- */
    {
      id: 'audit.D4.c', affair: 'executive', line: 'audit', phase: 4, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '离任经济责任审计进点，对方说「人都要走了查什么」',
      body: '{person}调任在即，经济责任审计进点会上对方一脸不悦：「调令都下了，审计能不能简化？」进点要查{amount}笔往来账，简化就是放水。审计范围与方式要你定。',
      slots: { person: { kind: 'person' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法执行离任经济责任审计方案：按审计方案全口径执行：往来账逐笔核查，重大事项延伸审计，明确告知「离任不免审计」，时限倒排不打折" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按风险抽样审计非重点科目：重点往来与重大事项必查，其他依审计抽样规则处理，以减少全量核查换取期限内查明主要风险" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审计业务会议审定范围争议：列调任时间和取证计划，未获批准不自行缩减法定内容" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "放水出具离任审计报告：不查往来账就写任期内无重大问题" }
      ]
    },

    /* --- D5 处置（own：政府投资项目核减争议）--- */
    {
      id: 'audit.D5.c', affair: 'supervisory', line: 'audit', phase: 5, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '项目送审核减{amount}，施工方带着律师函来了',
      body: '政府投资项目送审核减{amount}，施工方聘请律师函告「审计越权、侵犯合同权利」，扬言起诉。核减依据是现场勘验记录与签证单比对。硬扛、协商、还是退回重来，{days}内要答复。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按勘验证据回应核减并依法复核合同争议：核减依据逐条函复并附勘验影像与签证原件，主张依合同争议条款协商复核，绝不因吓唬松口也不乱扣" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "共同复核争议部分再结算：无争议核减维持，律师指出的项目由三方对账，以增加复核时间换取结算依据共同可验" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请法制审查审计权限与合同条款：附勘验和签证原件，结论明确前暂不调整金额" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "怕诉讼就撤掉核减：把真实超报改成误差，放弃有证据的审计结论" }
      ]
    },

    /* --- M6 处置问责（own：整改不力约谈）--- */
    {
      id: 'audit.M6.c', affair: 'supervisory', line: 'audit', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: {},
      title: '同一问题第三次出现在台账上，{dept}负责人该约谈了',
      body: '整改回头看：{dept}的「公车私用费用混入运行费」问题第三次出现——前两次都签了「已整改」。约谈要{dept}负责人当面说清：是改不了，还是没想改。纪要{days}内出。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核实重复违规并依法启动整改问责：约谈留痕并限期再整改，逾期启动问责程序报政府，同类问题在辖区审计通报中点名" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "将费用追缴与制度整改分开督办：先追回已查实私用费用，审批制度限期改造，以较晚系统销号换取具体损失先纠正" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请问责机构审查虚假整改责任：附三次台账和私用凭证，待认定后确定责任处理" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "徇情篡改整改台账：继续写已改，不披露公车私用再次发生" }
      ]
    },

    /* --- E2 方案与部署（bureau：上级统一组织项目）--- */
    {
      id: 'audit.E2.b', affair: 'service', line: 'audit', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '上级统一组织民生资金审计，{days}内报实施方案',
      body: '上级统一组织民生资金审计，覆盖{amount}类资金，{days}内报实施方案。人手要抽调一半参加上级集中办公，本地项目全停。方案怎么排，要你定。',
      slots: { days: { kind: 'days' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "统筹上级集中审计与本地项目延期安排：抽人保上级项目，本地项目排序公示「延期告知」，方案附数据先行的远程分析安排，两头不空转" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "集中骨干承担上级项目：本地仅保远程数据比对和必要节点，其他依法延期，以较慢本地进度换取上级专项审查质量" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定抽调和本地延期计划：附人员负荷及项目节点，获得批准后再确定派出名单" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用实习生冒充专业骨干凑抽调：不满足审计岗位要求，虚报可投入人员" }
      ]
    },

    /* --- M3 跨部门协调（cross：问题线索移送衔接）--- */
    {
      id: 'audit.M3.c', affair: 'supervisory', line: 'audit', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '审计发现涉嫌违纪线索{amount}条，移送材料「不够立案」',
      body: '审计发现{amount}条涉嫌违纪线索，首次移送被退回：材料是审计底稿语言，「证据指向性不足」。{dept}回话说要「先有初核再有移送」。移送标准与文书口径，联席会要你谈。',
      slots: { amount: { kind: 'count' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按线索标准重制证据清单并联合研判：按线索移送标准重制文书：审计证据转化为证据清单附证明目的，与{dept}商定「审计初核+联合研判」机制并会签" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批移送证据已充分的线索：争议部分依法补核，以延后全量移送换取已达到标准事项尽快进入调查" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提请接收部门书面明确补正要求：列证明目的与现有证据，口径确认后重新移送" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "迁就接收部门放弃移送：压住已发现违纪疑点，不补证也不作整改跟踪" }
      ]
    },

    /* --- C4 审批执行（people：群众举报村账）--- */
    {
      id: 'audit.C4.f', affair: 'service', line: 'audit', phase: 4, roles: ['C'], size: 0.5, cluster: 'agri_water',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '{person}举报村账「十年没公开」，附了糊成一团的照片',
      body: '{person}举报村里账目十年未公开，照片糊得认不出字。窗口按流程转乡镇，乡镇回「村里账是村务不是审计对象」。{person}又来问：那我找谁？',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟提出按村务监督权限联合核查方案：当面讲清受理边界，转入村务监督与农业农村部门联合核查，审计力量按「村账乡管」规定介入抽查，{days}内回音；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟按村账乡管机制先查公开义务：由农业农村和乡镇核村务公开，账目资金疑点另行移送，以分渠道处理换取诉求人有明确承办单位；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟依规转交有权部门并告知路径：登记材料，书面明确村务监督受理机关，实体调查由其开展；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "用村账不归本局打发举报人：拒绝登记和移送，让其再去问被举报村里" }
      ]
    },

    /* --- D5 处置（people：惠民资金冒领核查）--- */
    {
      id: 'audit.D5.d', affair: 'supervisory', line: 'audit', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '比对出{amount}条冒领疑点，卡在「村里人都知情人情」',
      body: '惠民资金比对出{amount}条疑似冒领：死亡继续领、多户重领集中在同一个经办人经手的村。入户核查组回来讲「村里没人愿意开口」。核查口径与移交线，{days}内要定。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "追踪资金流向固定冒领证据后依法移交：以资金流水倒查替代依赖口供：银行、发放记录逐笔固定，疑点集中的经办人线索按程序移交，不打草惊蛇先扫外围" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "换组核查并分开资金与资格证据：银行记录先核，入户情况依法补查，以增加跨组协调换取减少熟人关系干扰" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请联合核查疑点名单：附死亡、重复领取和经办集中情况，结论形成前暂不定性销号" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "掩盖尚无人证的冒领疑点：不查银行记录，统一当作数据误差结案" }
      ]
    },

    /* --- M6 处置问责（people：审计公示后围访）--- */
    {
      id: 'audit.M6.d', affair: 'service', line: 'audit', phase: 6, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '审计结果公示{days}，{place}群众围住公示栏要「下一步」',
      body: '{place}惠民资金审计结果公示{days}，群众看到「{amount}违规发放已认定」却没看到「谁来退、谁被查」，围住公示栏问下一步。处理进度怎么公开、退缴怎么落地，{days}内要给交代。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "公开处理节点并落实退缴跟踪：公开「处理进度表」：退缴到户时间、移交事项与责任单位逐项列明，现场设接访点当场登记诉求，办结一件销号一件" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分项公开已确认的退缴进度：待调查责任事项说明当前程序，以较少一次性定责信息换取可核验的资金处理先回应群众" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定公开范围与移交口径：登记群众诉求，实体定责由有权机构办理，审定后再发布" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "拒绝履行公示后续办理责任：不追缴也不反馈，把认定违规当成任务结束" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
