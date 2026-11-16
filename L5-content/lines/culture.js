/* ============================================================================
 * L5-content/lines/culture.js —— 条线「文化和旅游」（含广电、体育）
 * ----------------------------------------------------------------------------
 * 依据 P0313：文化旅游体育广电口承担景区客流与旅游秩序、文物保护、乡村
 * 旅游带动、演出票务与广播电视管理，属「重要」档（节假日一忙就出事）。
 *
 * 本线的味道：节前忙到脚不沾地，节后一堆投诉和通报。管的是热闹场面里的安全，
 * 求的是淡季里的流量；文物在土里，票务在网上，出了事都来找文旅局。
 * 八张覆盖：C1 乡村旅游申报摸底／C4 票务投诉／C7 文物巡查记录／
 * D2 最大承载量核定／D5 旅游市场整治／M3 修缮资金协调／
 * M6 文物事故问责／E5 节前安全检查。
 * 口径：正文不写具体数值，金额用 {amount}，时段用 {days}。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'culture',
    name: '文化和旅游',
    tier: '重要',
    depts: ['文化和旅游局', '文旅局', '广播电视局', '体育局'],
    clusters: ['culture', 'urban', 'office_affairs'],
    note: '文旅体广口：景区客流安全、旅游市场整治、文物保护事故、乡村旅游、演艺票务，节假日一忙就出纰漏'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：乡村旅游申报摸底）--- */
    {
      id: 'culture.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'culture',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '乡村旅游示范点报上来一片，实地没去过几个',
      body: '上级要报一批示范点，各村镇都报了名，材料写得花团锦簇。离截止只剩{days}，名单要签字上报了。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '随机抽几个点实地核一遍，看停车、厕所、接待能力，不达标的退回并说明原因' },
        { tier: 'good', mods: {}, text: '先按硬条件筛一遍，能核的核，其余附说明报上去' },
        { tier: 'pass', mods: {}, text: '照申报材料汇总排序，签字上报' },
        { tier: 'poor', mods: {}, text: '挑材料写得最漂亮的几家报，反正验收还早' }
      ]
    },

    /* --- C4 审批执行（科员：票务投诉）--- */
    {
      id: 'culture.C4.a', affair: 'supervisory', phase: 4, roles: ['C'], size: 1, cluster: 'urban',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '演出退票投诉堆了十几件，主办方是本地的',
      body: '一场演出临时改期，观众要求退票，平台说要扣手续费。投诉打到局里，主办方是本地纳税大户，电话已经打过来。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '按合同法与票务规则逐件核，不合理的费用责令退还，把处理结果书面答复投诉人' },
        { tier: 'good', mods: {}, text: '约谈主办方要求全额退改，其余争议引导走调解' },
        { tier: 'pass', mods: {}, text: '让主办方自己跟观众解释，局里只做记录' },
        { tier: 'poor', mods: {}, text: '跟投诉人说演出票售出不退，让他们别再打了' }
      ]
    },

    /* --- C7 总结评估（科员：文物巡查记录）--- */
    {
      id: 'culture.C7.a', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'culture',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '文物巡查表上每次都「未见异常」',
      body: '季度巡查表填了几年，结论一栏全是「正常」。这次去，发现偏殿的瓦掉了半片，记录里从没写过维修。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '如实记录损毁情况并上报，申请抢修，同时把巡查表改成逐项填写带照片' },
        { tier: 'good', mods: {}, text: '把问题记上并上报，附现场照片和维修建议' },
        { tier: 'pass', mods: {}, text: '记录里添一句「局部需维护」，报上去等批复' },
        { tier: 'poor', mods: {}, text: '这次还填「正常」，等下次检查再说' }
      ]
    },

    /* --- D2 调研论证（分管副职：最大承载量核定）--- */
    {
      id: 'culture.D2.a', affair: 'executive', phase: 2, roles: ['D'], size: 1, cluster: 'culture',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '景区最大承载量要重核，报小的怕伤客流',
      body: '按新要求重新核定承载量，测算下来比现在低一截。景区说一压就影响营收，应急疏散又确实没有把握。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '按核定规范重算并组织专家论证，同步做分时预约和单向游线，压量不等于压营收' },
        { tier: 'good', mods: {}, text: '按规范核定，先试行一个旺季，边试边调' },
        { tier: 'pass', mods: {}, text: '按现有量报，注明「逐步优化」' },
        { tier: 'poor', mods: {}, text: '照景区意见往高里报，出事再说' }
      ]
    },

    /* --- D5 监督检查（分管副职：旅游市场整治）--- */
    {
      id: 'culture.D5.a', affair: 'service', phase: 5, roles: ['D'], size: 1, cluster: 'urban',
      source: 'people', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '联合检查抓到无证导游，旅行社当场翻脸',
      body: '旅游旺季联合检查，在景区门口查到一名带团无证讲解的人。旅行社说人是临时帮忙的，转身就说要找关系反映。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '固定现场证据依法处理，把该社近期团队台账一并调阅，纳入专项整治名单' },
        { tier: 'good', mods: {}, text: '依法处理当事人，对旅行社书面警示，纳入重点监管' },
        { tier: 'pass', mods: {}, text: '现场警告一次，记个名，让他下次注意' },
        { tier: 'poor', mods: {}, text: '看在旺季的份上放过去，别影响旅游氛围' }
      ]
    },

    /* --- E5 监督检查（常务副职：节前安全检查）--- */
    {
      id: 'culture.E5.a', affair: 'executive', phase: 5, roles: ['E'], size: 1.5, cluster: 'culture',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '节前检查发现索道检验过期，票已经卖出去了',
      body: '离假期只剩{days}，景区索道检验合格证过期，票务平台却照常预售。景区说停运一天损失{amount}，让你通融。',
      slots: { days: { kind: 'days' }, amount: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, text: '立即停运并公告退票，协调检验机构加急，督促景区改步行线路并做好分流指引' },
        { tier: 'good', mods: {}, text: '停运整改，同步协调加急检验，期间开放替代线路' },
        { tier: 'pass', mods: {}, text: '限期整改，假期先运行，让人盯着现场' },
        { tier: 'poor', mods: {}, text: '让他们自己看着办，别在假期出新闻就行' }
      ]
    },

    /* --- M3 协调会商（正职：修缮资金协调）--- */
    {
      id: 'culture.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'culture',
      source: 'cross', urgency: 0, priority: 1, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '文物本体开裂要抢修，钱的口子谁也不认',
      body: '一处市级文保单位梁架开裂，专家说再拖就有险情。修缮要{amount}，财政说要项目库，街道说要你牵头，会开成了问谁出钱。',
      slots: { amount: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, text: '先做应急支护保住本体，同时按项目程序报抢修方案，把责任分工写进纪要，同步报请上级支持' },
        { tier: 'good', mods: {}, text: '先应急支护，修缮分批立项，街道承担属地巡查' },
        { tier: 'pass', mods: {}, text: '报个方案上去，钱的事等有了指标再说' },
        { tier: 'poor', mods: {}, text: '让街道先垫钱，垫不出来就再等等' }
      ]
    },

    /* --- M6 处置问责（正职：文物事故）--- */
    {
      id: 'culture.M6.a', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'culture',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '施工挖断了文物本体，通报稿要不要写实',
      body: '一处古建旁施工，把台基挖断了一截，施工方说图纸上没标。上级要处置报告，有人建议写成「轻微擦碰」。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '如实报告损毁范围和责任，责令停工、组织修复，对监管失职一并追责' },
        { tier: 'good', mods: {}, text: '如实报告，停工整改，责任按程序认定' },
        { tier: 'pass', mods: {}, text: '报告写「局部受损已控制」，把追责往施工方推' },
        { tier: 'poor', mods: {}, text: '按「轻微擦碰」上报，赶在修复后拍几张照片' }
      ]
    }

  ], 'culture');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
