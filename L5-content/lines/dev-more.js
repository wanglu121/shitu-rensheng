/* ============================================================================
 * L5-content/lines/dev-more.js —— 条线「发改」补充模板（24 张）
 * ----------------------------------------------------------------------------
 * C 角色位 14 张：C1×3、C4×4、C5×4、C7×3
 * D 角色位 10 张：D1×2、D2×2、D4×2、D5×2、D6×2
 * 场景口径：项目立项备案、投资计划、概算调整、指标争取、规划编制、
 *           以工代赈、节能审查、价格监测、项目调度。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* ======================= C1 动议酝酿（摸底、起草、汇总）======================= */
    {
      id: 'dev.C1.c', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '明年的项目盘子要往上报，各科室凑了十七个',
      body: '中央预算内投资的申报通知下来了，各科室报上来的项目凑了十七个，真正手续齐的不到一半。主任说先按「能落地」筛一遍，可砍掉哪一个，{dept}都得来问。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐个项目过手续，缺什么、多久能补逐条列出，按能落地程度排出报批顺序，报班子会定' },
        { tier: 'good', mods: {}, text: '十七个逐个过手续，缺件的标出来，能补的列补办时限' },
        { tier: 'pass', mods: {}, text: '按往年上报的数量挑前八个，其余先进储备库' },
        { tier: 'poor', mods: {}, text: '都报上去，让上面替我们砍' }
      ]
    },
    {
      id: 'dev.C1.d', affair: 'clerical', phase: 1, roles: ['C'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '「十五五」基本思路要报，先得把「十四五」的账摸清',
      body: '市里要基本思路，篇幅不长，可每个数都得站得住。{dept}报上来的完成情况里，有三项指标差得远，电话里说「能不能按预计完成写」。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '把三项差得远的指标逐项核到项目，原因和补救办法写成清单，报数前再跟{dept}当面核一遍' },
        { tier: 'good', mods: {}, text: '三项按实际数写，把没完成的原因和下一步办法一并写进去' },
        { tier: 'pass', mods: {}, text: '按{dept}报的数写，后面加「预计」两个字' },
        { tier: 'poor', mods: {}, text: '挑能看的指标写，完不成的换个说法带过去' }
      ]
    },
    {
      id: 'dev.C1.e', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'agri_water',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '以工代赈的项目储备，乡镇报上来的都是修路修渠',
      body: '政策要求「应用尽用」当地群众务工，报来的项目总投资{amount}，可多数是机械施工，用不了几个工。乡镇说「不修路修渠还能干啥」。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '把能用人工的环节逐项拆出来，按工时折算用工量，指导乡镇把务工组织写进方案再报' },
        { tier: 'good', mods: {}, text: '把能用人工的环节挑出来单列，按工时算清用工量再报' },
        { tier: 'pass', mods: {}, text: '照乡镇报的报上去，附一句「务工组织另行落实」' },
        { tier: 'poor', mods: {}, text: '用工数按比例填上，反正验收看台账' }
      ]
    },

    /* ======================= C4 审批执行（具体办结）======================= */
    {
      id: 'dev.C4.c', affair: 'clerical', phase: 4, roles: ['C'], size: 1.0, cluster: 'commerce_soe',
      source: 'cross', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: { overreach: true },
      title: '企业来办项目备案，建设内容和执照对不上',
      body: '{org}的人带着材料来备案，建设内容写的是「年产若干」，可营业执照的经营范围里没有这一项。对方说执照正在变更，窗口排队要一个月，项目下个月就得开工。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, text: '把建设内容和执照的差异当面讲清，先出补正清单，指导他同步变更，变更到位再受理备案' },
        { tier: 'good', mods: {}, text: '把缺的经营范围列清楚，让他先去变更，备案走承诺补正' },
        { tier: 'pass', mods: {}, text: '先受理，出一份材料补正通知，让他边改边等' },
        { tier: 'poor', mods: { overreach: 1 }, text: '把建设内容按执照上的写，帮他把备案先出了' }
      ]
    },
    {
      id: 'dev.C4.d', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'tech',
      source: 'cross', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '节能审查报告退回两次，企业的电话一天三个',
      body: '报告里的能耗测算把辅助设备漏了，第三方机构说「按惯例不算」。补上就要重算，重算就可能过不了能耗门槛；不补，{dept}那边天天催着要批件。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '让第三方把漏的辅助设备补进测算重报，同步向{dept}说明能耗门槛，指标缺口摸清再定批不批' },
        { tier: 'good', mods: {}, text: '把漏的部分指出来让他重算，同时先把能耗指标情况跟上级通个气' },
        { tier: 'pass', mods: {}, text: '退回补正，附一份书面意见，把责任说清楚' },
        { tier: 'poor', mods: {}, text: '按第三方报的批了，反正评审意见上有他们的签字' }
      ]
    },
    {
      id: 'dev.C4.e', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '项目库里的进度两个月没动，系统标了红灯',
      body: '中央预算内投资的项目要在库里按月报进度，{dept}的两个项目从八月起就没更新，系统里已经是红灯。打电话过去，对方说工地停了，「报了不好看」。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '下工地核实，按停工写实，原因、复工条件和时间一并上报，同步申请调整年度计划' },
        { tier: 'good', mods: {}, text: '按实际停工写清原因和复工时间，另附一份情况说明' },
        { tier: 'pass', mods: {}, text: '先按上月数填上，备注「待核实」' },
        { tier: 'poor', mods: {}, text: '照计划进度填，反正月底就过去了' }
      ]
    },
    {
      id: 'dev.C4.f', affair: 'executive', phase: 4, roles: ['C'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '可研批复下周上会，投资估算被评审说高了',
      body: '专家评审意见里有一条：{amount}的估算，征地拆迁是按最高标准算的。编制单位说「宁可估高」，砍下去万一不够，后面还得调概算。批复文号已经排好，下周就要上会。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '让编制单位按实际拆迁量重算，把评审意见和调整过程写进批复说明，上会时一并讲清' },
        { tier: 'good', mods: {}, text: '让编制单位按实际拆迁量重算，把调整依据附进批复' },
        { tier: 'pass', mods: {}, text: '批复按原估算，附评审意见并注明下阶段据实核定' },
        { tier: 'poor', mods: {}, text: '先按原数批,超了再走概算调整' }
      ]
    },

    /* ======================= C5 要素与资金配置（报账、核拨）======================= */
    {
      id: 'dev.C5.c', affair: 'clerical', phase: 5, roles: ['C'], size: 1.0, cluster: 'agri_water',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '以工代赈的劳务报酬，台账算下来不到三成',
      body: '政策要求劳务报酬占中央资金的比例不低于三成，{dept}报来的台账算下来只有一成八。对方说「工资照发了，就是没单独记账」，现在要补，就得重新造表。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '把发放凭证、签收单和用工记录逐笔对上台账，差的从后续工程量里补足，补不动就调减额度' },
        { tier: 'good', mods: {}, text: '把发放凭证和签收单收上来重算，不够的从后续工程量里补足' },
        { tier: 'pass', mods: {}, text: '让他们出个说明，承诺竣工前补到比例' },
        { tier: 'poor', mods: {}, text: '把台账按比例调一调，反正验收看总数' }
      ]
    },
    {
      id: 'dev.C5.d', affair: 'executive', phase: 5, roles: ['C'], size: 0.5, cluster: 'supply',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: true },
      title: '钱下来了，项目单位报的账户和批复的不一致',
      body: '{amount}的中央资金已经下了文，拨款单上的开户行和批复里写的不一样。项目单位说原来的账户销了，新账户是基本户，「钱打旧账户要退回来」。财务让发改出个确认。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '让他们出书面说明并附开户资料，按程序办变更后再拨，拨前跟财政把账户信息核一遍' },
        { tier: 'good', mods: {}, text: '让他们出书面说明并附开户资料，按程序报变更后再拨' },
        { tier: 'pass', mods: {}, text: '先按新账户拨，变更材料同步报上去' },
        { tier: 'poor', mods: { overreach: 1 }, text: '在拨款单上改个账号，批复回头一起换' }
      ]
    },
    {
      id: 'dev.C5.e', affair: 'clerical', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '涉企收费清单要更新，两家报上来的依据是内部文件',
      body: '清单每年更新一次，这次{dept}报来两项收费，依据一份是五年前的批复，一份是「内部文件」不给看。清单要挂网公示，公示出去就是要被问的。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '把两项收费的依据原件调出来逐条核，没有公开依据的从清单里撤下，撤不掉的写清理由报上级' },
        { tier: 'good', mods: {}, text: '要他们把依据原件调出来，没有公开依据的先从清单里拿掉' },
        { tier: 'pass', mods: {}, text: '照报，在备注里写「依据由收费单位提供」' },
        { tier: 'poor', mods: {}, text: '照去年的清单发，改不改明年再说' }
      ]
    },
    {
      id: 'dev.C5.f', affair: 'executive', phase: 5, roles: ['C'], size: 1.0, cluster: 'transport',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '专项债的额度只下来一半，六个项目要砍',
      body: '报了六个项目，额度只够三个。财政那边让发改先拿方案，{dept}的项目前期都花了钱，谁被砍谁不服。领导只说「按成熟度排」。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '按手续完备、开工条件、收益覆盖逐项打分排序，方案报班子会定，砍下来的转下年度储备' },
        { tier: 'good', mods: {}, text: '按手续完备、开工条件、收益覆盖逐项打分，排出顺序' },
        { tier: 'pass', mods: {}, text: '按上报时间先后取前三个，其余转下一年度' },
        { tier: 'poor', mods: {}, text: '让财政先砍，砍完发改再认' }
      ]
    },

    /* ======================= C7 结果回写（台账、数据、总结）======================= */
    {
      id: 'dev.C7.c', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'bureau', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '重点项目月报要交，工地上两个月没动静',
      body: '{project}的形象进度这一栏，上个月填的是「正常推进」。实际情况是主体停了，施工队在等材料款。表今天下班前要汇总报市里。',
      slots: { project: { kind: 'project' } },
      opts: [
        { tier: 'great', mods: {}, text: '到工地核实，按实际停工填报，原因、复工时间和要协调的事一并报市里' },
        { tier: 'good', mods: {}, text: '按停工写实，把原因、复工时间和要协调的事一并报' },
        { tier: 'pass', mods: {}, text: '填「推进缓慢」，具体在备注里写一句' },
        { tier: 'poor', mods: {}, text: '照上月的数往后推一格，别惹事' }
      ]
    },
    {
      id: 'dev.C7.d', affair: 'executive', phase: 7, roles: ['C'], size: 1.0, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '中期评估要交，二十三项指标一半完不成',
      body: '规划里的指标，能按期完成的一半多点。{dept}把材料写成了「总体符合预期」，可附表里的数对不上。评估报告要报本级民大常委会。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '没完成的指标逐项核到数据和项目，原因和调整建议写进报告，附表明细一并送审' },
        { tier: 'good', mods: {}, text: '没完成的逐项说明原因，附调整建议，实话实说' },
        { tier: 'pass', mods: {}, text: '按「总体符合预期、部分指标需加力」的口径写，数据照附表' },
        { tier: 'poor', mods: {}, text: '把指标口径调一调，让完成率好看些' }
      ]
    },
    {
      id: 'dev.C7.e', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '价格监测的采价点关门了，日报还得报',
      body: '菜市场的采价点这周装修，摊主都搬到马路对面去了。日报每天上午十点前要报，缺一天就是断档，{days}内补不齐还得书面说明原因。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '到对面摊位重新定点采价，变更情况一并报备，当天数据不断档' },
        { tier: 'good', mods: {}, text: '去对面摊位重新定点采价，把变更情况一并报上去' },
        { tier: 'pass', mods: {}, text: '先按上周均价报，备注「采价点调整」' },
        { tier: 'poor', mods: {}, text: '照昨天的数抄一遍，反正浮动不大' }
      ]
    },

    /* ======================= D1 动议酝酿（分管：报什么、编什么）======================= */
    {
      id: 'dev.D1.c', affair: 'clerical', phase: 1, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '明年的项目库报上来，一半是打捆的',
      body: '科室汇总的项目库里，打捆的占了一半，{project}这种一个包里塞着七八个村的工程。真往上争，拆不开、审不过；不报，明年的盘子就这么多。',
      slots: { project: { kind: 'project' } },
      opts: [
        { tier: 'great', mods: {}, text: '打捆的拆到单体逐项审，手续齐的先入库，不齐的列前期推进清单，按月调度' },
        { tier: 'good', mods: {}, text: '打捆的拆到单体，够条件的先报，不够的列前期' },
        { tier: 'pass', mods: {}, text: '照报，在备注里写「打捆申报、分项实施」' },
        { tier: 'poor', mods: {}, text: '先凑数报上去，争下来再说怎么分' }
      ]
    },
    {
      id: 'dev.D1.d', affair: 'executive', phase: 1, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0, scope: 'internal',
      flags: {},
      title: '专项规划是自己编还是委托第三方',
      body: '{amount}的编制费，委托出去省事，可内容都攥在第三方手里，改一句话要等一周。自己编，科室就两个人，手上还压着一堆报表。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '自己搭框架定思路，数据分析和图表委托出去，成果和数据留在科室，逐章自己把关' },
        { tier: 'good', mods: {}, text: '自己搭框架、出思路，只把数据分析和图表委托出去' },
        { tier: 'pass', mods: {}, text: '整体委托，但要求驻点办公、数据自己核' },
        { tier: 'poor', mods: {}, text: '全委托，验收时看看厚不厚' }
      ]
    },

    /* ======================= D2 审批执行（分管：卡口上签字）======================= */
    {
      id: 'dev.D2.c', affair: 'clerical', phase: 2, roles: ['D'], size: 0.5, cluster: 'commerce_soe',
      source: 'cross', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '备案该即办，窗口把人推到你这里',
      body: '{org}来办备案，窗口说材料不全不能受理，企业说同一个园区别人上周就办下来了。人坐在你办公室不走，说「今天不给个说法就往上反映」。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, text: '当场把缺件列清，能承诺补正的先受理并明确时限，办不了的把依据和路径讲明白' },
        { tier: 'good', mods: {}, text: '把缺的件列成清单，能承诺补正的先受理，办不了的讲清依据' },
        { tier: 'pass', mods: {}, text: '让窗口出一份书面不予受理告知，理由写清' },
        { tier: 'poor', mods: {}, text: '打个电话让窗口先收下，后面再说' }
      ]
    },
    {
      id: 'dev.D2.d', affair: 'deliberative', phase: 2, roles: ['D'], size: 1.0, cluster: 'transport',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: { overreach: true },
      title: '概算调整的报告压在你这里，超了{amount}',
      body: '项目超概算{amount}，原因是钢材涨价加设计变更，可变更程序当时没走。现在要调概算，等于让程序倒着补。项目单位说停工一天亏一天，等着签字的人都在门外。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '先把变更程序补起来，该追的责追到位，再按程序上会研究调概算' },
        { tier: 'good', mods: {}, text: '先把变更程序补起来，该追的责追，再谈调概算' },
        { tier: 'pass', mods: {}, text: '调概算照报，把变更未履行的情况写进说明一并上会' },
        { tier: 'poor', mods: { overreach: 1 }, text: '先签了，变更手续让他们边施工边补' }
      ]
    },

    /* ======================= D4 审批执行（分管：分工与现场）======================= */
    {
      id: 'dev.D4.c', affair: 'clerical', phase: 4, roles: ['D'], size: 0.5, cluster: 'urban',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '项目稽查要下工地，科里没人愿意去',
      body: '市里要来稽查{project}，要提前看现场、对台账。科里两个人，一个说在赶报表，一个说车派不出来。真去了，工地上那些事谁都清楚，看了就得写。',
      slots: { project: { kind: 'project' } },
      opts: [
        { tier: 'great', mods: {}, text: '自己带队下工地，对照台账拉问题清单，能当场定的当场定，定不了的报分管领导' },
        { tier: 'good', mods: {}, text: '自己带队下去，把问题清单先列出来，该改的当场定' },
        { tier: 'pass', mods: {}, text: '让经办去，回来口头汇报，问题写进稽查准备材料' },
        { tier: 'poor', mods: {}, text: '让项目单位自己拍几张照片发过来' }
      ]
    },
    {
      id: 'dev.D4.d', affair: 'executive', phase: 4, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0, scope: 'internal',
      flags: {},
      title: '一份批复要过三个科室的章，谁也不肯先签',
      body: '项目批复的会签单转了一圈，规划科说「先看用地」，投资科说「先看资金」，产业科说「等前两家」。文件在你桌上放了{days}，项目单位天天来问。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '定会签顺序和时限，卡住的写明意见，超时视为无意见，超期报分管领导' },
        { tier: 'good', mods: {}, text: '定个会签顺序和时限，谁卡住谁写意见，超时视为同意' },
        { tier: 'pass', mods: {}, text: '先让主办科室签，其余两家后补，注明已征求意见' },
        { tier: 'poor', mods: {}, text: '自己代签，反正内容都看过' }
      ]
    },

    /* ======================= D5 要素与资金（分管：钱怎么分）======================= */
    {
      id: 'dev.D5.c', affair: 'deliberative', phase: 5, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '前期费只有{amount}，三个项目都要做可研',
      body: '三个项目都想进明年的盘子，一份可研要几万，前期费加起来只够做一份半。谁先做谁就占了先手，两个乡镇已经来问过两回。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '按成熟度排，先做最可能落地的可研，其余做简本，方案报班子会定' },
        { tier: 'good', mods: {}, text: '按成熟度排，先做最可能落地的，其余做简本' },
        { tier: 'pass', mods: {}, text: '三家平分，各做一份简本先报' },
        { tier: 'poor', mods: {}, text: '让乡镇自己先垫钱做，做完了再补' }
      ]
    },
    {
      id: 'dev.D5.d', affair: 'deliberative', phase: 5, roles: ['D'], size: 1.0, cluster: 'supply',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { corrupt: true },
      title: '以奖代补的{amount}，两个乡镇都来打过招呼',
      body: '这笔钱给项目推进快的乡镇，评分还没出来，两个乡镇的负责人都找过你。一个说「我们去年垫的钱还没报」，一个说「领导也关心这个项目」。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '按评分办法逐项算分，结果报班子会定，过程留痕，打招呼一律不认' },
        { tier: 'good', mods: {}, text: '按评分办法把分算出来，报班子会定，过程留痕' },
        { tier: 'pass', mods: {}, text: '按项目投资额排序，把理由写进会议材料' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '给打过招呼的那家，评分表上把协调配合那项调高些' }
      ]
    },

    /* ======================= D6 结果回写（分管：考核与总结）======================= */
    {
      id: 'dev.D6.b', affair: 'clerical', phase: 6, roles: ['D'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 2, decay: 0, scope: 'external',
      flags: {},
      title: '高质量发展考核掉了一位，说明材料要得急',
      body: '发改牵头的两项拖了后腿：固定资产投资增速和民间投资占比。市里的通报已经出了，县里要一份说明，{days}内报。领导说「别光解释，要有措施」。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把掉位原因拆到项目和数上，措施写成能考核、有责任人的动作，报领导审定' },
        { tier: 'good', mods: {}, text: '掉位的原因拆到项目和数上，措施写成能考核的动作' },
        { tier: 'pass', mods: {}, text: '按「客观因素＋下步举措」两段写，数据照统计口径' },
        { tier: 'poor', mods: {}, text: '把口径换成对我们有利的那种，重新算一遍' }
      ]
    },
    {
      id: 'dev.D6.c', affair: 'executive', phase: 6, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '科室的年度总结，功劳都写在自己名下',
      body: '总结报上来，{project}的成绩全归了牵头的那个人，配合的两个科室一个字没提。那两家来找你，说「以后这种事别叫我们」。',
      slots: { project: { kind: 'project' } },
      opts: [
        { tier: 'great', mods: {}, text: '把分工和贡献写清，牵头和配合都挂上名，会上一并说明' },
        { tier: 'good', mods: {}, text: '把分工和贡献写清，该挂名的挂上，会上一并说明' },
        { tier: 'pass', mods: {}, text: '加一句「有关科室配合完成」，其余不动' },
        { tier: 'poor', mods: {}, text: '都是为一个单位干活，别计较这些' }
      ]
    },

    /* ---- 补池 2026-11-14：people（原 2 张撑不起月度民生配额轮换）---- */
    {
      id: 'dev.P6.d', affair: 'service', phase: 6, roles: ['P'], size: 1, cluster: 'urban',
      source: 'people', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '供水管网改造停了两个月，居民把指挥部的门堵了',
      body: '{place}老工业区供水管网改造停了两个月，{count}户吃水靠消防车送。施工方说变更签证没批，监理说计量有争议，{dept}的复函还在走文。居民代表下午要来，这已经是第二次堵门。',
      slots: { place: { kind: 'place' }, count: { kind: 'count' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '先恢复应急供水并公告时限，把签证、计量争议拉单列表，一周内逐项销号，责任单位签字背书' },
        { tier: 'good', mods: {}, text: '当天约施工、监理、专班三方现场办公，先定临时供水方案，争议按合同走仲裁' },
        { tier: 'pass', mods: {}, text: '让{dept}先去现场解释，把居民情绪稳住再说' },
        { tier: 'poor', mods: { overreach: 1 }, text: '让公安先把门守住，别让居民进院，工程的事以后再议' }
      ]
    },
    {
      id: 'dev.M5.d', affair: 'deliberative', phase: 5, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '加装电梯的两封联名信，都递到了你桌上',
      body: '{place}老旧小区加装电梯试点，高层住户说老人下楼难等不起，低层六户联名反对，说挡光又贬值。专项补贴{money}怎么分摊到户，方案{days}内要报。',
      slots: { place: { kind: 'place' }, money: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '补贴标准连同采光补偿办法一起上会，异议户单独听证并记录在案，试点楼栋先公示后施工' },
        { tier: 'good', mods: {}, text: '先按低档补贴推试点，采光异议户一户一议' },
        { tier: 'pass', mods: {}, text: '补贴就高不就低，先把试点搞起来，矛盾留给街道' },
        { tier: 'poor', mods: {}, text: '谁闹得凶听谁的，方案推翻再改一遍，评审会往后拖' }
      ]
    }

  ], 'dev');

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
