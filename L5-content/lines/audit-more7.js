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
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按资金量与风险度排序砍留：大额资金与民生项目优先，删除项写明理由报政府备案，不搞平均主义' },
        { tier: 'good', mods: {}, text: '资金量大的先保，小项目合并打包审' },
        { tier: 'pass', mods: {}, text: '按去年清单照抄一份，能审几个算几个' },
        { tier: 'poor', mods: {}, text: '项目都列上，审计报告写「已关注」' }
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
        { tier: 'great', mods: {}, text: '无证据一律不予销号并退回，附整改证据清单模板，虚假整改线索单独登记移交' },
        { tier: 'good', mods: {}, text: '退回限期补证据，逾期未补的挂账通报' },
        { tier: 'pass', mods: {}, text: '情况说明也算一种证据，先销号' },
        { tier: 'poor', mods: {}, text: '人家说改了就是改了，台账别较真' }
      ]
    },

    /* --- D4 审批执行（own：经济责任审计进点）--- */
    {
      id: 'audit.D4.c', affair: 'executive', line: 'audit', phase: 4, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '离任经济责任审计进点，对方说「人都要走了查什么」',
      body: '{person}调任在即，经济责任审计进点会上对方一脸不悦：「调令都下了，审计能不能简化？」进点要查{amount}笔往来账，简化就是放水。审计范围与方式要你定。',
      slots: { person: { kind: 'person' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按审计方案全口径执行：往来账逐笔核查，重大事项延伸审计，明确告知「离任不免审计」，时限倒排不打折' },
        { tier: 'good', mods: {}, text: '重点科目必查，非重点抽样，{days}内结' },
        { tier: 'pass', mods: {}, text: '翻翻账面大数，程序走完出报告' },
        { tier: 'poor', mods: {}, text: '人都要走了，写个「任期内无重大问题」' }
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
        { tier: 'great', mods: {}, text: '核减依据逐条函复并附勘验影像与签证原件，主张依合同争议条款协商复核，绝不因吓唬松口也不乱扣' },
        { tier: 'good', mods: {}, text: '约谈三方对账，有争议部分共同复核' },
        { tier: 'pass', mods: {}, text: '各让一步，核减打对折结算息事宁人' },
        { tier: 'poor', mods: {}, text: '被起诉多难看，把核减金额改成「误差」' }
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
        { tier: 'great', mods: {}, text: '约谈留痕并限期再整改，逾期启动问责程序报政府，同类问题在辖区审计通报中点名' },
        { tier: 'good', mods: {}, text: '约谈并限期{days}整改，附书面承诺' },
        { tier: 'pass', mods: {}, text: '电话提醒负责人「这次动真格了」' },
        { tier: 'poor', mods: {}, text: '都是体制内同事，台账再改一遍算了' }
      ]
    },

    /* --- E2 方案与部署（bureau：上级统一组织项目）--- */
    {
      id: 'audit.E2.b', affair: 'service', line: 'audit', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '上级统一组织民生资金审计，{days}内报实施方案',
      body: '上级统一组织民生资金审计，覆盖{amount}类资金，{days}内报实施方案。人手要抽调一半参加上级集中办公，本地项目全停。方案怎么排，要你定。',
      slots: { days: { kind: 'days' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '抽人保上级项目，本地项目排序公示「延期告知」，方案附数据先行的远程分析安排，两头不空转' },
        { tier: 'good', mods: {}, text: '骨干外调，本地只留信息化比对' },
        { tier: 'pass', mods: {}, text: '方案报上去再说，抽不抽到时候看' },
        { tier: 'poor', mods: {}, text: '把新来的实习生填进抽调名单凑数' }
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
        { tier: 'great', mods: {}, text: '按线索移送标准重制文书：审计证据转化为证据清单附证明目的，与{dept}商定「审计初核+联合研判」机制并会签' },
        { tier: 'good', mods: {}, text: '对照立案标准补强材料后再次移送' },
        { tier: 'pass', mods: {}, text: '线索挂台账，等下次专项一起报' },
        { tier: 'poor', mods: {}, text: '人家不要就别硬塞，省得伤和气' }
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
        { tier: 'great', mods: {}, text: '当面讲清受理边界，转入村务监督与农业农村部门联合核查，审计力量按「村账乡管」规定介入抽查，{days}内回音' },
        { tier: 'good', mods: {}, text: '转农业农村部门与乡镇联合核查并留联系方式' },
        { tier: 'pass', mods: {}, text: '再转一次乡镇，让他们书面答复' },
        { tier: 'poor', mods: {}, text: '村账不归我们，让他去问村里' }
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
        { tier: 'great', mods: {}, text: '以资金流水倒查替代依赖口供：银行、发放记录逐笔固定，疑点集中的经办人线索按程序移交，不打草惊蛇先扫外围' },
        { tier: 'good', mods: {}, text: '换组入户+资料比对双线推进，限时办结' },
        { tier: 'pass', mods: {}, text: '把疑点名单发乡镇自查自纠' },
        { tier: 'poor', mods: {}, text: '查不出人证就当数据误差，结了' }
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
        { tier: 'great', mods: {}, text: '公开「处理进度表」：退缴到户时间、移交事项与责任单位逐项列明，现场设接访点当场登记诉求，办结一件销号一件' },
        { tier: 'good', mods: {}, text: '公示补充处理进展，指定专人接访' },
        { tier: 'pass', mods: {}, text: '让乡镇先把人群劝散，问题慢慢处理' },
        { tier: 'poor', mods: {}, text: '公示完了就是完事了，别再翻烧饼' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
