/* ============================================================================
 * L5-content/lines/superv-more6.js —— 监察院线补写 14 张（基准批 4:1:1:2）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'superv'。
 * 本批：own 7 / people 4 / cross 2 / bureau 1。16→30 条。
 * 架构口径：监察院与纪委合署办公、不设党组；文书用「×纪〔年〕n号」。
 * 本线味道：谈话室的灯不亮也不暗——线索在手里，是把尺子也是把刀。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：问题线索分办台账）--- */
    {
      id: 'superv.C1.e', affair: 'service', line: 'superv', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      line: 'superv', source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '问题线索分办台账，{amount}件线索里三件「无实质内容」',
      body: '季度线索分办台账：{amount}件线索里三件只有一句「该干部有问题」，无时间无事项。按规程可作了结，但其中一件的措辞与三年前一起已结案件雷同——是重复举报还是有人故意试探?分办意见要你出。',
      slots: { amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, text: '两件程序性了结，雷同件比对原案留痕并加筛——重复举报背后可能是新怨或旧账余温，了结意见书面归档可查' },
        { tier: 'good', mods: {}, text: '三件暂存待查，标注「无实质内容」定期复核' },
        { tier: 'pass', mods: {}, text: '按规定了结，台账闭环即可' },
        { tier: 'poor', mods: {}, text: '没内容的都烧掉，台账干净点好' }
      ]
    },

    /* --- C4 审批执行（own：谈话函询了结）--- */
    {
      id: 'superv.C4.e', affair: 'clerical', line: 'superv', phase: 4, roles: ['C'], size: 1.0, cluster: 'office_affairs',
      line: 'superv', source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '谈话函询了结材料，{person}的说明「与组织掌握的一致」',
      body: '{person}的函询说明回得很快，结论栏拟写「与组织掌握的情况一致」——可核对台账，组织掌握的到底是哪几件，说明里没对应清楚。了结材料要你审，签了就是背书。',
      slots: { person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '退回补正：说明须逐条对应组织掌握的线索事项，「一致」要有比对清单支撑，材料齐了再走了结程序' },
        { tier: 'good', mods: {}, text: '与经办核对掌握事项清单，补全对应关系后了结' },
        { tier: 'pass', mods: {}, text: '本人签字确认了，程序走到就行' },
        { tier: 'poor', mods: {}, text: '写一致就一致了，多问显得不信任干部' }
      ]
    },

    /* --- C5 要素与资金配置（own：留置场所保障）--- */
    {
      id: 'superv.C5.b', affair: 'executive', line: 'superv', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      line: 'superv', source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '留置场所保障经费，{amount}的安全设备「报修了一个季度」',
      body: '留置场所安全设备巡检：监控三处盲区、门禁磁力锁一组失灵，报修单挂了一个季度没修。{amount}的维修预算卡在「等集中采购」。场所安全无小事，经费单子推给你签。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '安全设备走紧急采购通道当日签批，盲区临时加人补位巡控并记录，集中采购规程同步完善「安全例外」条款' },
        { tier: 'good', mods: {}, text: '先修门禁与盲区（安全底线），其余并入选购批次' },
        { tier: 'pass', mods: {}, text: '留置还没启用，修不修等用了再说' },
        { tier: 'poor', mods: {}, text: '采购流程不能破例，等等吧——反正一直没出事' }
      ]
    },

    /* --- C7 归档检查（own：案件质量评查整改）--- */
    {
      id: 'superv.C7.e', affair: 'supervisory', line: 'superv', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      line: 'superv', source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '案件质量评查，{amount}份卷宗的「措施使用审批」后补了',
      body: '案件质量评查：{amount}份卷宗的措施使用审批表日期与实际采取措施日期不符——审批在后补。评查通报怎么写，写重了打击办案积极性，写轻了下次还敢。意见要你出。',
      slots: { amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, text: '通报如实写「先采取措施后补审批」，逐件倒查有无违法取证，情节重的移送处理，同步下放紧急情形的审批授权堵住补签动机' },
        { tier: 'good', mods: {}, text: '通报批评+倒查重点件，紧急审批授权纳入制度修订' },
        { tier: 'pass', mods: {}, text: '基层办案有实际困难，内部提醒即可' },
        { tier: 'poor', mods: {}, text: '都查清楚了没冤枉人，日期的事别写进通报' }
      ]
    },

    /* --- D1 方案与部署（own：线索排查会议计划）--- */
    {
      id: 'superv.D1.a', affair: 'deliberative', line: 'superv', phase: 1, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      line: 'superv', source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '线索排查会议计划，{place}的件「拖到了处置时限红线」',
      body: '线索排查会议计划排期：{place}集中交来的{amount}件线索按规程{days}内要有处置意见——现在离红线只剩一周，承办室还有两件没动。计划要你排：是合并开会快处理，还是分批严格走程序?',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '分批严程序：超时限的先办「逾期说明」担责，未超的按规程逐件过会——处置质量永远优先于台账好看，逾期原因如实记录' },
        { tier: 'good', mods: {}, text: '合并两场会快议，但每件独立表决独立留痕' },
        { tier: 'pass', mods: {}, text: '倒排加班处理，一周内全部过完' },
        { tier: 'poor', mods: {}, text: '到期了集体补签个日期，台账上过得去就行' }
      ]
    },

    /* --- D6 处置问责（own：主动投案处置）--- */
    {
      id: 'superv.D6.a', affair: 'executive', line: 'superv', phase: 6, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      line: 'superv', source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '{person}主动投案，交代到一半开始「挤牙膏」',
      body: '{person}主动投案交代了部分问题，但关键一笔避而不谈——投案是「自首情节」还是「避重就轻的策略」?宽严的尺子要你拿：宽了挫伤办案严肃性，严了堵了后面人的投案路。',
      slots: { days: { kind: 'days' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '按规程认定主动投案情节，但「主动性与彻底性」分开评价：如实告知其政策口径——不彻底的交代不影响自首认定、但影响量刑建议幅度，全程记录' },
        { tier: 'good', mods: {}, text: '给出{days}补充交代窗口并书面告知政策，逾期按拒不彻底认定' },
        { tier: 'pass', mods: {}, text: '交代多少算多少，按部分问题部分处理' },
        { tier: 'poor', mods: {}, text: '挤牙膏就查牙膏，把人往死里查，谁让他来投案' }
      ]
    },

    /* --- M6 处置问责（own：审理意见分歧）--- */
    {
      id: 'superv.M6.b', affair: 'deliberative', line: 'superv', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      line: 'superv', source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'internal',
      flags: {},
      title: '案件审理意见分歧，审查室与审理室「一个要严一个要宽」',
      body: '{person}案的定性，审查室主张按情节较重处分，审理室认为证据只能支撑较轻档——两室意见都写进了报告。按规程分歧要上会，可上会前分管领导暗示「倾向性意见先统一」。分歧处理要你定。',
      slots: { person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '分歧原样上会：两室意见并列呈现、各自陈述依据，按证据支撑度表决并记录反对意见——倾向性意见的暗示如实记录在案' },
        { tier: 'good', mods: {}, text: '先退回补充证据再上会，缺证据的档位不上会表决' },
        { tier: 'pass', mods: {}, text: '按审理室意见定（审理把关是规程），审查意见留档' },
        { tier: 'poor', mods: {}, text: '领导定了调，材料往那个方向改改就行' }
      ]
    },

    /* --- D5 处置（people：举报人要反馈）--- */
    {
      id: 'superv.D5.b', affair: 'supervisory', line: 'superv', phase: 5, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      line: 'superv', source: 'people', urgency: 1, priority: 0, decay: 2, scope: 'external',
      flags: {},
      title: '{person}实名举报三个月，来信问「查了吗」还是「没用我的名字查」',
      body: '{person}实名举报{place}一名干部收受红包，{days}后收到的回复只有「已按程序办理」。他第二次来信：要么告诉我查的结果，要么告诉我你们是不是用了我的名字去「核对」——实名举报人被反查的先例不是没有。',
      slots: { place: { kind: 'place' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '当面反馈+保护双落实：按规程向{person}通报办理结果（涉密部分适度告知），举报人身份信息专人专档隔离管理，泄密倒查承诺书面化' },
        { tier: 'good', mods: {}, text: '约定时间当面反馈办理情况，先声明身份保密纪律' },
        { tier: 'pass', mods: {}, text: '按格式再回一函「已办结」，内容依法不能透露' },
        { tier: 'poor', mods: {}, text: '把举报信复印一份发被举报单位核实——顺便看看谁在捣乱' }
      ]
    },

    /* --- D4 审批执行（people：打击报复举报人）--- */
    {
      id: 'superv.D4.a', affair: 'deliberative', line: 'superv', phase: 4, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      line: 'superv', source: 'people', urgency: 2, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '{person}举报后被调岗降薪，「巧了」还是报复?',
      body: '{person}实名举报{days}后，被单位以「机构调整」为由调离原岗、绩效降档——时间线太巧。{person}投诉打击报复，单位拿出「集体决策」记录。是巧合还是报复，核查方案要你定。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '报复线索与举报案件并案核查：调岗决策的动议、表决、依据逐环节倒查，查实打击报复的从严处理并恢复{person}待遇，结论书面答复' },
        { tier: 'good', mods: {}, text: '先调取决策记录初步核查，存疑的约谈决策人' },
        { tier: 'pass', mods: {}, text: '单位有决策程序就不算报复，答复{person}「无证据」' },
        { tier: 'poor', mods: {}, text: '机构调整的事谁说得清，让{person}适应新岗位' }
      ]
    },

    /* --- M3 跨部门协调（people：村干部问题对接）--- */
    {
      id: 'superv.M3.b', affair: 'service', line: 'superv', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      line: 'superv', source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '村民反映村干部吃拿卡要，镇纪委说「人手不够查不动」',
      body: '{place}多名村民联名反映村干部在低保申报中吃拿卡要，镇纪委收件两个月未动——「人手不够」。按管辖村级问题归镇纪委，{dept}直查要「提级办理」程序。村民已经{amount}人签字要去上访。',
      slots: { days: { kind: 'days' }, place: { kind: 'place' }, dept: { kind: 'dept' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, text: '启动提级办理：{dept}直查并指定专人，镇纪委配合取证，低保名单与收款记录一并调取，{days}内给村民阶段性反馈并公示渠道' },
        { tier: 'good', mods: {}, text: '督办镇纪委限期查结，{dept}派员指导，进度每周报' },
        { tier: 'pass', mods: {}, text: '按管辖转镇纪委并催办一次，剩下的等程序' },
        { tier: 'poor', mods: {}, text: '村干部是镇里的人，先问问镇里的意见再动' }
      ]
    },

    /* --- P2 审议部署（people：小官巨贪定处置）--- */
    {
      id: 'superv.P2.a', affair: 'deliberative', line: 'superv', phase: 2, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      line: 'superv', source: 'people', urgency: 1, priority: 2, decay: 2, scope: 'external',
      flags: {},
      title: '「小官巨贪」线索上会，{amount}的涉案金额在基会引起了安静',
      body: '排查发现{place}一名股级干部涉案金额{amount}——职位小、数字大。会上两种意见：快查快办回应民愤，还是先深挖「上面有没有人」?深挖会拖时间，村民那边的舆情已经起来了。处置基调要你定。',
      /* 2026-11-25 金额修复：涉案金额是巨额语义，不能因 cluster=office_affairs 被压成零星小额（几万块）；
       * 显式 base:'govInvest' 走项目投资档（县千万级/市亿级/省十亿级），符合「小官巨贪」。 */
      slots: { place: { kind: 'place' }, amount: { kind: 'money', base: 'govInvest' } },
      opts: [
        { tier: 'great', mods: {}, text: '「查人」与「挖网」并行：本案先按已掌握事实立案处置并对外通报稳舆情，关联线索另案深挖不设时限——两不耽误，全程保密分级' },
        { tier: 'good', mods: {}, text: '先立案控制人，深挖交给后续专项，对外统一口径' },
        { tier: 'pass', mods: {}, text: '按涉案金额定档处置，关联问题以后再说' },
        { tier: 'poor', mods: {}, text: '股级干部动他等于打自己的脸，先压着缓一缓' }
      ]
    },

    /* --- M5 要素与资金配置（cross：审计线索双向反馈）--- */
    {
      id: 'superv.M5.a', affair: 'executive', line: 'superv', phase: 5, roles: ['M'], size: 1.5, cluster: 'statistics',
      line: 'superv', source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '审计移送的{amount}件线索，反馈栏全是「已收悉」',
      body: '审计机关移送问题线索{amount}件，按双向反馈机制应通报查处结果——我们的反馈栏清一色「已收悉、办理中」。审计局长在联席会上直接问：「你们查了吗?」机制空转的名声落在两家头上，要你拿修复方案。',
      slots: { amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, text: '逐件补反馈并定「双向反馈时限+格式」新规：查结的报结果、在办的报阶段与预计时限，无法成案的书面说明理由，联席会上当面致歉' },
        { tier: 'good', mods: {}, text: '两个月内补齐全件反馈，新规会签后执行' },
        { tier: 'pass', mods: {}, text: '正在办的如实说，纪律机关的进度本来就要保密' },
        { tier: 'poor', mods: {}, text: '反馈什么内容凭什么告诉他，纪律机关不是审计的下级' }
      ]
    },

    /* --- E2 方案与部署（cross：监察与检察建议重复督办）--- */
    {
      id: 'superv.E2.a', affair: 'executive', line: 'superv', phase: 2, roles: ['E'], size: 1.0, cluster: 'office_affairs',
      line: 'superv', source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '同一案发单位，监察建议与检察建议「两张皮」',
      body: '{place}某系统窝案后，{dept}发了监察建议书、检察院发了检察建议书——整改要求交叉、时限不一，案发单位做了两套整改台账应付。案发领域「一人感冒两家开药」，用药还不一样。协作口径要你出。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, text: '与检察会签「建议协同」口径：同类问题联合制发或互认整改证据，整改台账一表双栏归口，督办同步开展，避免重复折腾基层' },
        { tier: 'good', mods: {}, text: '个案先对表：两份建议的整改项合并清单一次性验收' },
        { tier: 'pass', mods: {}, text: '各自的法定职权，单位多做事也是应该的' },
        { tier: 'poor', mods: {}, text: '建议书越多越显得我们都在干活，保持现状' }
      ]
    },

    /* --- E3 方案与部署（bureau：上级案件质量抽查）--- */
    {
      id: 'superv.E3.a', affair: 'supervisory', line: 'superv', phase: 3, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      line: 'superv', source: 'bureau', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '上级案件质量抽查，{place}一案的安全预案「纸面演练」被抓了现行',
      body: '上级对{place}留置案件质量抽查：安全预案演练记录齐全，抽查现场提问看护人员「火警处置流程」，两人答不出——记录是补的。抽查组要求书面说明，{days}内交，写「疏忽」还是「惯常做法」?',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '如实写明演练流于形式，全员重训并考核上岗，安全责任倒查到管理岗，说明附整改时限——安全问题上没有「给面子」三个字' },
        { tier: 'good', mods: {}, text: '承认演练不足，一周内实弹重演并全程录像报送' },
        { tier: 'pass', mods: {}, text: '写「个别人员业务不熟」，整体流程没问题' },
        { tier: 'poor', mods: {}, text: '抽查组都走了，说明写「演练已按计划完成」' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
