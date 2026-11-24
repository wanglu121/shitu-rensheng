/* ============================================================================
 * L5-content/lines/gov.js —— 条线「政府综合」（政府办／综合协调口）
 * ----------------------------------------------------------------------------
 * 19 格 × 2 变体 = 38 个模板（M2-6 首批，供试手感）。
 * 格号＝3.5.14 角色位字母 + 阶段号：C1＝科员/经办·动议酝酿，M5＝政府正职·要素与资金配置…
 * 口径：模板不写数值，只写「谁、在哪一段、办什么事、三个选项分别是什么档」。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'gov',
    name: '政府综合',
    tier: '核心',
    depts: ['县人民政府办公室', '市人民政府办公室', '省人民政府办公厅'],
    clusters: ['agri_water', 'transport', 'commerce_soe', 'tech', 'livelihood', 'justice',
      'culture', 'urban', 'supply', 'office_affairs'],
    note: '政府办口：承上启下、协调左右、兜底督办；本线不主办涉刑与特大资金，遇之转政法与财政条线'
  });

  ST.content.addTemplates([

    /* ======================= C 科员／经办 ======================= */

    /* --- C1 动议酝酿（科员：摸底、起草、汇总）--- */
    {
      id: 'gov.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上级要报{subject}的试点意向，让先摸底',
      body: '上级下来个函，问我们有没有意愿申报{subject}试点。主任把函转给你：先摸个底，报个数，能不能干、干得起来干不起来，得有个说法。',
      slots: { subject: { kind: 'word' }, unit: { kind: 'unit' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把{unit}拉上实地过一遍，能不能干、缺什么，一并写清报上去' },
        { tier: 'good', mods: {}, text: '把{unit}都问一遍，把底数和困难一并写清' },
        { tier: 'pass', mods: {}, text: '按函里的口径填个表先报上去' },
        { tier: 'poor', mods: {}, text: '先应下来，说我们有意愿，细节以后再谈' }
      ]
    },
    {
      id: 'gov.C1.b', affair: 'service', phase: 1, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{place}的老问题反映了好几年，要不要往上报',
      body: '一份材料转了几道手，落到你桌上。{place}群众为{subject}的事年年反映，历年的答复都差不多。主任说：你看着办，要么拟个建议，要么就按老样子回。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '下去跑两天，把症结写成一页纸的建议报上去' },
        { tier: 'good', mods: {}, text: '把历年的答复和反映调出来，理清症结再拟个意见' },
        { tier: 'pass', mods: {}, text: '按往年口径答复，补一句「已列入关注」' },
        { tier: 'poor', mods: {}, text: '材料转给{dept}，让他们自己答复' }
      ]
    },

    /* --- C4 审批执行（科员：具体办结）--- */
    {
      id: 'gov.C4.a', affair: 'clerical', phase: 4, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}的整改要销号，材料还得补齐',
      body: '上季度检查发现的问题，{dept}报了整改完成。销号要过你这道手：现场照片、整改台账、验收签字，缺一样都过不去。他们催得急，说月底要交差。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '到现场照台账逐项核，不合格的不销号，把缺项如实报上去' },
        { tier: 'good', mods: {}, text: '缺什么退什么，把验收台账一项项对完再销号' },
        { tier: 'pass', mods: {}, text: '先销号，缺的材料让他们下月补' },
        { tier: 'poor', mods: {}, text: '都是熟人，签个字就过了' }
      ]
    },
    {
      id: 'gov.C4.b', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{person}的转办件超期了，系统里红着',
      body: '{person}反映{subject}，转办到{dept}已经过了承诺的期限。系统里这条记录标红了，月底要通报超期率。{dept}那边说人手不够，让你再宽几天。',
      slots: { person: { kind: 'person' }, subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '把{person}和{dept}叫到一处，当场定谁办、几时办结，超期缘由如实报' },
        { tier: 'good', mods: {}, text: '盯到办结为止，超期理由写成书面说明入卷' },
        { tier: 'pass', mods: {}, text: '给{person}回个电话说明情况，先挂「办理中」' },
        { tier: 'poor', mods: {}, text: '直接办结，理由填「已答复」' }
      ]
    },

    /* --- C5 要素与资金配置（科员：报账、核拨材料）--- */
    {
      id: 'gov.C5.a', affair: 'clerical', phase: 5, roles: ['C'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{subject}专项{amount}的报账资料对不上',
      body: '{dept}报来{amount}的支出凭证，其中几笔的发票日期在合同签订之前。经办人说是赶工期先干的活，手续后补。这笔钱月底前不报出去就要被收回。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '把每笔凭证和实物的进度逐一对上，该补的补、该退的退，按实际重排再报' },
        { tier: 'good', mods: {}, text: '退回补齐手续，同步向上说明进度，申请延期' },
        { tier: 'pass', mods: {}, text: '让{dept}出个情况说明，附在凭证后面报上去' },
        { tier: 'poor', mods: { overreach: 1 }, text: '先把票换了，把账做平再说' }
      ]
    },
    {
      id: 'gov.C5.b', affair: 'clerical', phase: 5, roles: ['C'], size: 1.0, cluster: 'transport',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}的钱拨不下去，卡在你这道手续',
      body: '{amount}的{subject}资金已经下了文，但拨付需要本级配套的证明材料。{dept}催了三次，说工期等不起，工人的钱也拖不得了。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '当天把材料清单拉出来，缺的陪着{dept}一起补' },
        { tier: 'good', mods: {}, text: '把材料清单一次交代清，缺的盯着{dept}补齐再走拨付' },
        { tier: 'pass', mods: {}, text: '按流程走，催一次办一步' },
        { tier: 'poor', mods: {}, text: '放在手里等，反正不是我这道卡住的' }
      ]
    },

    /* --- C7 结果回写（科员：台账、数据、总结）--- */
    {
      id: 'gov.C7.a', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '台账和系统里的数对不上，差{amount}',
      body: '月度台账汇总时，{subject}这项的纸面数和系统里差{amount}。{dept}说是统计口径不一样，往年也这么报的。上级这个月要抽查数据一致性。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '两个口径都列出来，差额逐笔说明后一并上报' },
        { tier: 'good', mods: {}, text: '让{dept}把差额的来由逐笔说明，核清了再定报哪个数' },
        { tier: 'pass', mods: {}, text: '按系统的数报，纸面台账同步改过来' },
        { tier: 'poor', mods: {}, text: '按往年的报法，抽查到再说' }
      ]
    },
    {
      id: 'gov.C7.b', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'culture',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '年终总结要报亮点，{dept}报上来的数字太漂亮',
      body: '{dept}交来的材料里，{subject}的增长写着三位数。你翻了下原始报表，实际增幅不到两位数。这篇总结要挂到政府网站上。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '按原始报表重算，亮点改用能查证的做法，核过{dept}再送审' },
        { tier: 'good', mods: {}, text: '退回去按原始报表改，亮点靠写法不靠编数' },
        { tier: 'pass', mods: {}, text: '把三位数改成一个模糊的说法' },
        { tier: 'poor', mods: {}, text: '照发，反正年年如此' }
      ]
    },

    /* ======================= D 分管副职 ======================= */

    /* --- D1 动议酝酿（分管：要不要立项）--- */
    {
      id: 'gov.D1.a', affair: 'executive', line: 'gov', phase: 1, roles: ['C', 'D', 'E', 'M', 'P'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      /* 变体族（升官差异）：同一件专项整治立项，科员登记台账、分管查根子定立项、主官定口径并担责。 */
      variants: {
        'C': { affair: 'executive', phase: 1, size: 1.0,
          title: '{subject}要不要单独立项整治',
          body: '分管口子里{subject}的问题反复出现，下面报了两回，都是「发现—整改—再发现」。现在{dept}提议搞一次为期三个月的专项整治，要人、要钱、要发文。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, text: '把反复出现的问题按时间、地点、处置结果登记成台账，附上报材料清册，供上面判断' },
            { tier: 'good', mods: {}, text: '同意立项，但压缩到一个月，先试一轮' },
            { tier: 'pass', mods: {}, text: '不立项，让{dept}按日常监管办' },
            { tier: 'poor', mods: {}, text: '立个大项，把声势做出来' }
          ]
        },
        'D': { affair: 'executive', phase: 1, size: 1.0,
          title: '{subject}要不要单独立项整治',
          body: '分管口子里{subject}的问题反复出现，下面报了两回，都是「发现—整改—再发现」。现在{dept}提议搞一次为期三个月的专项整治，要人、要钱、要发文。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, text: '先查清反复出现的根子在哪，再决定要不要立项' },
            { tier: 'good', mods: {}, text: '同意立项，但压缩到一个月，先试一轮' },
            { tier: 'pass', mods: {}, text: '不立项，让{dept}按日常监管办' },
            { tier: 'poor', mods: {}, text: '立个大项，把声势做出来' }
          ]
        },
        'E': { affair: 'executive', phase: 5, size: 1.0,
          title: '{subject}要不要单独立项整治',
          body: '分管口子里{subject}的问题反复出现，下面报了两回，都是「发现—整改—再发现」。现在{dept}提议搞一次为期三个月的专项整治，要人、要钱、要发文。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, text: '把专项整治的人力、财力与时序算清楚，与其他专项排重，可行的列进计划，缺口如实上报' },
            { tier: 'good', mods: {}, text: '同意立项，但压缩到一个月，先试一轮' },
            { tier: 'pass', mods: {}, text: '不立项，让{dept}按日常监管办' },
            { tier: 'poor', mods: {}, text: '立个大项，把声势做出来' }
          ]
        },
        'M': { affair: 'executive', phase: 5, size: 1.0,
          title: '{subject}要不要单独立项整治',
          body: '分管口子里{subject}的问题反复出现，下面报了两回，都是「发现—整改—再发现」。现在{dept}提议搞一次为期三个月的专项整治，要人、要钱、要发文。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, text: '定口径并担责：立项与否按问题根子和成本收益定，周期、牵头、经费写进纪要，本级政府负总责' },
            { tier: 'good', mods: {}, text: '同意立项，但压缩到一个月，先试一轮' },
            { tier: 'pass', mods: {}, text: '不立项，让{dept}按日常监管办' },
            { tier: 'poor', mods: {}, text: '立个大项，把声势做出来' }
          ]
        },
        'P': { affair: 'deliberative', phase: 2, size: 1.0,
          title: '{subject}要不要单独立项整治',
          body: '分管口子里{subject}的问题反复出现，下面报了两回，都是「发现—整改—再发现」。现在{dept}提议搞一次为期三个月的专项整治，要人、要钱、要发文。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, text: '把专项整治的方向与必要性作为议题提出，要求先查根子、防止层层加码，不直接批钱批项' },
            { tier: 'good', mods: {}, text: '同意立项，但压缩到一个月，先试一轮' },
            { tier: 'pass', mods: {}, text: '不立项，让{dept}按日常监管办' },
            { tier: 'poor', mods: {}, text: '立个大项，把声势做出来' }
          ]
        }
      }
    },
    {
      id: 'gov.D1.b', affair: 'deliberative', phase: 1, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'cross', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{org}的诉求要不要摆到议事桌上',
      body: '{org}通过{dept}递了材料，说{subject}办不下来，投产要往后推。这事涉及三个部门，谁都说不归自己。企业说再拖就转去邻县。',
      slots: { org: { kind: 'org' }, subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 1, net: 1 }, text: '召集三方现场办公，一次把卡点拆开' },
        { tier: 'good', mods: {}, text: '上会讨论，把责任分工定下来' },
        { tier: 'pass', mods: {}, text: '让{dept}先协调，协调不动再说' },
        { tier: 'poor', mods: {}, attr: { sub: -1, net: -1 }, text: '这不是我们口子的事，转出去了事' }
      ]
    },

    /* --- D2 前置把关（分管：给主席把关）--- */
    {
      id: 'gov.D2.a', affair: 'deliberative', line: 'gov', phase: 2, roles: ['C', 'D', 'E', 'M', 'P'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      /* 变体族（升官差异）：同一件上会材料把关，科员对照新旧文件、分管附新依据、主官定口径并担责。 */
      variants: {
        'C': { affair: 'clerical', phase: 4, size: 1.0,
          title: '上会材料里的政策依据是旧的',
          body: '{dept}报来{subject}的方案，引用的还是两年前的文件，新政策已经把这类事项的审批权收回去了。材料明早上会，主席要你先看一眼。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, text: '把新旧文件逐条对照，标出审批权限变化与受影响条款，做成一页附表随材料报上' },
            { tier: 'good', mods: {}, text: '让{dept}换成新依据，把新旧差异标出来一并交上去' },
            { tier: 'pass', mods: {}, text: '让{dept}连夜换掉依据，先上会再说' },
            { tier: 'poor', mods: {}, text: '不吭声，反正主席不一定细看' }
          ]
        },
        'D': { affair: 'deliberative', phase: 2, size: 1.0,
          title: '上会材料里的政策依据是旧的',
          body: '{dept}报来{subject}的方案，引用的还是两年前的文件，新政策已经把这类事项的审批权收回去了。材料明早上会，主席要你先看一眼。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, text: '把新文件附在后面，会上直接说明变化与影响' },
            { tier: 'good', mods: {}, text: '让{dept}换成新依据，把新旧差异标出来一并交上去' },
            { tier: 'pass', mods: {}, text: '让{dept}连夜换掉依据，先上会再说' },
            { tier: 'poor', mods: {}, text: '不吭声，反正主席不一定细看' }
          ]
        },
        'E': { affair: 'executive', phase: 3, size: 1.0,
          title: '上会材料里的政策依据是旧的',
          body: '{dept}报来{subject}的方案，引用的还是两年前的文件，新政策已经把这类事项的审批权收回去了。材料明早上会，主席要你先看一眼。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, text: '把新政策对审批权限的影响核清，材料退回补齐依据，会上按统一口径说明，不替会上拍板' },
            { tier: 'good', mods: {}, text: '让{dept}换成新依据，把新旧差异标出来一并交上去' },
            { tier: 'pass', mods: {}, text: '让{dept}连夜换掉依据，先上会再说' },
            { tier: 'poor', mods: {}, text: '不吭声，反正主席不一定细看' }
          ]
        },
        'M': { affair: 'deliberative', phase: 3, size: 1.0,
          title: '上会材料里的政策依据是旧的',
          body: '{dept}报来{subject}的方案，引用的还是两年前的文件，新政策已经把这类事项的审批权收回去了。材料明早上会，主席要你先看一眼。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, text: '定口径并担责：依据以现行文件为准，会上说明权限变化与后续办理路径，纪要如实记录分歧' },
            { tier: 'good', mods: {}, text: '让{dept}换成新依据，把新旧差异标出来一并交上去' },
            { tier: 'pass', mods: {}, text: '让{dept}连夜换掉依据，先上会再说' },
            { tier: 'poor', mods: {}, text: '不吭声，反正主席不一定细看' }
          ]
        },
        'P': { affair: 'deliberative', phase: 2, size: 1.0,
          title: '上会材料里的政策依据是旧的',
          body: '{dept}报来{subject}的方案，引用的还是两年前的文件，新政策已经把这类事项的审批权收回去了。材料明早上会，主席要你先看一眼。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, text: '把政策依据的时效性与审批权限变更作为前置把关要点，要求补充论证后依程序上会，不替行政定个案' },
            { tier: 'good', mods: {}, text: '让{dept}换成新依据，把新旧差异标出来一并交上去' },
            { tier: 'pass', mods: {}, text: '让{dept}连夜换掉依据，先上会再说' },
            { tier: 'poor', mods: {}, text: '不吭声，反正主席不一定细看' }
          ]
        }
      }
    },
    {
      id: 'gov.D2.b', affair: 'executive', phase: 2, roles: ['D'], size: 1.5, cluster: 'agri_water',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '方案和上级文件顶着来，要不要提出来',
      body: '{subject}的方案要占{amount}的耕地指标，但省里的文件明确这类项目不得占用。{dept}说指标可以「先占后补」。这份方案已经走到会前最后一步。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '明确指出违规，请{dept}另找{amount}的替代方案' },
        { tier: 'good', mods: {}, text: '提出风险，建议会上先议不定' },
        { tier: 'pass', mods: {}, text: '把风险写成附注，签「请审示」' },
        { tier: 'poor', mods: { overreach: 1 }, text: '同意了，反正出了事是集体决策' }
      ]
    },

    /* --- D4 审批执行（分管：签批、审核）--- */
    {
      id: 'gov.D4.a', affair: 'executive', line: 'gov', phase: 4, roles: ['C', 'D', 'E', 'M', 'P'], size: 1.0, cluster: 'transport',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: true, frontline: false },
      /* 变体族（升官差异）：同一件核查结论签批，科员核卷宗、分管回绝从轻、主官定口径并担责。
       * corrupt 档随顶层 flags 保留、poor 涉腐选项各档一致，结算零改动。 */
      variants: {
        'C': { affair: 'executive', phase: 4, size: 1.0,
          title: '经办报上来的核查结论，就等你一支笔',
          body: '关于{subject}的核查，经办写的结论是「基本属实、建议限期整改」。{dept}的负责人昨天来找过你，说整改要停业半个月，能不能「从轻认定」。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, text: '把核查卷宗、现场记录与整改期限逐项核对登记，发现口径不一的如实标注上报，不替领导认定' },
            { tier: 'good', mods: {}, text: '按核查结论签，整改期限由{dept}提、你定' },
            { tier: 'pass', mods: {}, text: '签「同意」，把整改期限放长一倍' },
            { tier: 'poor', mods: { corrupt: 1 }, text: '改成「情况复杂、建议再核」压下来' }
          ]
        },
        'D': { affair: 'executive', phase: 4, size: 1.0,
          title: '经办报上来的核查结论，就等你一支笔',
          body: '关于{subject}的核查，经办写的结论是「基本属实、建议限期整改」。{dept}的负责人昨天来找过你，说整改要停业半个月，能不能「从轻认定」。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, text: '当面回绝从轻，把卷宗和现场再核一遍，期限按实情定死' },
            { tier: 'good', mods: {}, text: '按核查结论签，整改期限由{dept}提、你定' },
            { tier: 'pass', mods: {}, text: '签「同意」，把整改期限放长一倍' },
            { tier: 'poor', mods: { corrupt: 1 }, text: '改成「情况复杂、建议再核」压下来' }
          ]
        },
        'E': { affair: 'executive', phase: 5, size: 1.0,
          title: '经办报上来的核查结论，就等你一支笔',
          body: '关于{subject}的核查，经办写的结论是「基本属实、建议限期整改」。{dept}的负责人昨天来找过你，说整改要停业半个月，能不能「从轻认定」。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, text: '把整改停业的影响面与替代方案算清楚，期限由核查结论定，涉及多部门的报主官协调' },
            { tier: 'good', mods: {}, text: '按核查结论签，整改期限由{dept}提、你定' },
            { tier: 'pass', mods: {}, text: '签「同意」，把整改期限放长一倍' },
            { tier: 'poor', mods: { corrupt: 1 }, text: '改成「情况复杂、建议再核」压下来' }
          ]
        },
        'M': { affair: 'executive', phase: 5, size: 1.0,
          title: '经办报上来的核查结论，就等你一支笔',
          body: '关于{subject}的核查，经办写的结论是「基本属实、建议限期整改」。{dept}的负责人昨天来找过你，说整改要停业半个月，能不能「从轻认定」。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, text: '定口径并担责：认定与期限以核查事实为准，回绝从轻，纪要写明依据与责任，本级对执行负总责' },
            { tier: 'good', mods: {}, text: '按核查结论签，整改期限由{dept}提、你定' },
            { tier: 'pass', mods: {}, text: '签「同意」，把整改期限放长一倍' },
            { tier: 'poor', mods: { corrupt: 1 }, text: '改成「情况复杂、建议再核」压下来' }
          ]
        },
        'P': { affair: 'supervisory', phase: 3, size: 1.0,
          title: '经办报上来的核查结论，就等你一支笔',
          body: '关于{subject}的核查，经办写的结论是「基本属实、建议限期整改」。{dept}的负责人昨天来找过你，说整改要停业半个月，能不能「从轻认定」。',
          slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
          opts: [
            { tier: 'great', mods: {}, text: '把依法依规整改作为监督要点提出，要求不得从轻变通，跟踪整改落实，不干预具体个案' },
            { tier: 'good', mods: {}, text: '按核查结论签，整改期限由{dept}提、你定' },
            { tier: 'pass', mods: {}, text: '签「同意」，把整改期限放长一倍' },
            { tier: 'poor', mods: { corrupt: 1 }, text: '改成「情况复杂、建议再核」压下来' }
          ]
        }
      }
    },
    {
      id: 'gov.D4.b', affair: 'executive', phase: 4, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 2, priority: 2, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{place}的隐患整改方案，签了就得停水停电',
      body: '{place}的{subject}问题被列为重大隐患，方案要求限期断水断电整改，涉及几十户居民和两家小厂。方案送到你这里，签下去明天就得罪一片人。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' }, subject: { kind: 'word' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: { frontline: 1 }, text: '到现场看一遍，把停水停电的时间和补救措施定细' },
        { tier: 'good', mods: {}, text: '签，但要求分片实施、先保居民用水' },
        { tier: 'pass', mods: {}, text: '签，让{dept}去做工作' },
        { tier: 'poor', mods: {}, text: '先不签，等上级来催再说' }
      ]
    },

    /* --- D5 要素与资金（分管：配置、口径）--- */
    {
      id: 'gov.D5.a', affair: 'executive', phase: 5, roles: ['D'], size: 1.5, cluster: 'tech',
      source: 'cross', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false, chainStarter: true },  /* 大项目立项：科级也摸得到 */
      title: '两个口子抢同一笔{amount}的专项',
      body: '{dept}和另一个口子都报了{subject}的用款计划，加起来超出{amount}的上限一倍。两边都有领导打过招呼，都说是急事。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '按项目成熟度和绩效目标排序，公开说明取舍依据' },
        { tier: 'good', mods: {}, text: '各砍一半，剩下的让他们自己找配套' },
        { tier: 'pass', mods: {}, text: '报上去请常务定，不自己拍' },
        { tier: 'poor', mods: {}, attr: { sub: -1, net: 1 }, text: '先给打招呼更硬的那一边' }
      ]
    },
    {
      id: 'gov.D5.b', affair: 'executive', phase: 5, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{amount}的资金能不能用在{subject}上',
      body: '{dept}问：专项{amount}的钱，能不能挪一部分用于{subject}的配套。文件写的是「专款专用」，但实际操作里往年都这么调过。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '按文件执行，确实需要就按程序申请调整用途' },
        { tier: 'good', mods: {}, text: '先不挪，让{dept}把调整用途的申请和依据报上来再议' },
        { tier: 'pass', mods: {}, text: '让他们先动，下月报个调整说明补上' },
        { tier: 'poor', mods: { overreach: 1 }, text: '点头，但别留书面痕迹' }
      ]
    },

    /* --- D6 监督问责（分管：问责建议）--- */
    {
      id: 'gov.D6.a', affair: 'supervisory', phase: 6, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{dept}有人上班时间不在岗，被拍到了',
      body: '暗访组拍到{dept}三名工作人员上班时间在附近茶馆，其中一人是科里的负责人。片子已经交到你手上，纪检那边问要不要立案。',
      slots: { dept: { kind: 'dept' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '如实移送，同时把该单位的考勤制度一并整改' },
        { tier: 'good', mods: {}, text: '移交纪检，单位内部先作检查、通报' },
        { tier: 'pass', mods: {}, text: '让{dept}内部处理，给个书面检讨' },
        { tier: 'poor', mods: {}, text: '压下来，让暗访组「再核实」' }
      ]
    },
    {
      id: 'gov.D6.b', affair: 'executive', phase: 6, roles: ['D'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{place}的隐患去年就报过，今年出了事',
      body: '{place}的{subject}去年检查就提过，整改报告也交过，写着「已完成」。今年出了事故，虽然没有伤人，但责任链条一路查到分管。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '主动向组织说明，把去年的整改报告调出来一并交' },
        { tier: 'good', mods: {}, text: '配合调查，同时启动全口径隐患排查' },
        { tier: 'pass', mods: {}, text: '按程序走，问什么答什么' },
        { tier: 'poor', mods: {}, text: '把责任往{dept}那边推，说验收是他们签的' }
      ]
    },

    /* ======================= E 常务副职 ======================= */

    /* --- E2 前置把关（常务：会前协调、财力可行）--- */
    {
      id: 'gov.E2.a', affair: 'executive', phase: 2, roles: ['E'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '三个方案都要钱，财力只够一个',
      body: '明早的会要议三件事：{subject}、另一个口子的改造、还有一笔到期债务的周转。账上能动的钱只够一件。三个分管都以为自己的能过。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '会前分别谈，把排序和代价讲清楚，会上一次定' },
        { tier: 'good', mods: {}, text: '先保到期债务，其余两个给时间表' },
        { tier: 'pass', mods: {}, text: '都上会，让主席定' },
        { tier: 'poor', mods: {}, text: '各给一点，谁也不得罪，缺口以后再说' }
      ]
    },
    {
      id: 'gov.E2.b', affair: 'executive', phase: 2, roles: ['E'], size: 1.0, cluster: 'transport',
      source: 'cross', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '两个部门的方案互相打架',
      body: '{subject}这件事，{dept}和另一个部门各报了一个方案，一个要「限期关停」，一个要「限期达标」。两个方案都写进了各自的会上材料。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 1, net: 1 }, text: '会前把两家叫到一起，合成一个分阶段方案' },
        { tier: 'good', mods: {}, text: '定「先达标、后关停」，两家都能接受' },
        { tier: 'pass', mods: {}, text: '两个都上会，让会上吵' },
        { tier: 'poor', mods: {}, attr: { sub: -1, net: -1 }, text: '挑一个报上去，另一个先压着' }
      ]
    },

    /* --- E3 决策拍板（常务：上会、把关）--- */
    {
      id: 'gov.E3.a', affair: 'deliberative', phase: 3, roles: ['E'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上会议题排了九项，只有两项能真议',
      body: '这次会议的议题单有九项，其中{subject}涉及{amount}，需要真讨论；其余多是程序性事项。主席只给了一个半小时。',
      slots: { subject: { kind: 'word' }, amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '程序性事项书面传阅，把时间全留给{subject}' },
        { tier: 'good', mods: {}, text: '压缩到五项，重要的先议' },
        { tier: 'pass', mods: {}, text: '按单子念完，超时就超时' },
        { tier: 'poor', mods: {}, text: '把争议最大的那项挪到下次，避开' }
      ]
    },
    {
      id: 'gov.E3.b', affair: 'executive', phase: 3, roles: ['E'], size: 1.0, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '主席要政府先出个意见，明天就要',
      body: '关于{subject}，委员会常委会要听政府这边的意见。分管出去学习了，材料只有{dept}报来的一页纸。明天上午就要。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '当晚把{dept}叫来把底数问清，意见写成三条' },
        { tier: 'good', mods: {}, text: '按现有材料出「原则同意、具体再议」' },
        { tier: 'pass', mods: {}, text: '把{dept}的材料改个抬头交上去' },
        { tier: 'poor', mods: {}, text: '拖着，等分管回来再说' }
      ]
    },

    /* --- E5 要素与资金（常务：调度）--- */
    {
      id: 'gov.E5.a', affair: 'service', phase: 5, roles: ['E'], size: 2.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false, chainStarter: true },  /* 特大项目立项 */
      title: '账上还够发两个月工资，{amount}的项目还上不上',
      body: '{subject}的项目已经开工，后续{amount}的资金没有着落。民生支出和工资是硬支出，项目的钱一旦停，工地就要散。审计上半年刚提过政府债务率。',
      slots: { subject: { kind: 'word' }, org: { kind: 'org' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 1 }, text: '先保工资与民生，项目按进度分期、同步报上级争取资金' },
        { tier: 'good', mods: {}, text: '压减其他支出腾出{amount}，项目不停' },
        { tier: 'pass', mods: {}, text: '让{org}先垫资，年底再结' },
        { tier: 'poor', mods: { overreach: 1 }, text: '通过平台公司再借一笔，把眼前的洞先补上' }
      ]
    },
    {
      id: 'gov.E5.b', affair: 'executive', phase: 5, roles: ['E'], size: 1.5, cluster: 'transport',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{amount}的要素保障，三个部门各缺一环',
      body: '{subject}要落地，卡在三件事：用地指标、能耗指标、还有{amount}的配套资金。三个部门都说自己那一环没问题，是别人的问题。',
      slots: { subject: { kind: 'word' }, amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 1, net: 1 }, text: '开一次要素保障会，三张清单当场对，缺的定人定时' },
        { tier: 'good', mods: {}, text: '先解决资金，用地和能耗报省里争取' },
        { tier: 'pass', mods: {}, text: '让{dept}牵头协调，每周报进度' },
        { tier: 'poor', mods: {}, text: '先把项目开工仪式办了，要素慢慢补' }
      ]
    },

    /* --- E7 结果回写（常务：指标、考核）--- */
    {
      id: 'gov.E7.a', affair: 'executive', phase: 7, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '考核指标被上级质疑，要个说法',
      body: '上报的{subject}指标比上年增长明显，上级统计部门来函要求说明。{dept}的解释是口径调整，但你翻了下，调整前后的数差得有点多。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '按新旧两个口径各算一遍，差额说明白再回函' },
        { tier: 'good', mods: {}, text: '承认口径调整，主动核减后重报' },
        { tier: 'pass', mods: {}, text: '让{dept}出说明，原样回函' },
        { tier: 'poor', mods: {}, text: '先拖一拖，等对方不再问' }
      ]
    },
    {
      id: 'gov.E7.b', affair: 'supervisory', phase: 7, roles: ['E'], size: 1.0, cluster: 'urban',
      source: 'bureau', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '督查反馈了{subject}的问题，整改报告怎么写',
      body: '上级督查反馈{subject}存在三方面问题，要求一个月内报整改情况。实际情况是其中两条短期内改不完，第三条是督查组理解有偏差。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '改得完的写时限，改不完的写阶段目标，理解有偏的附材料说明' },
        { tier: 'good', mods: {}, text: '三条都写「正在整改」，附进度表' },
        { tier: 'pass', mods: {}, text: '按督查组的原话逐条写「已整改」' },
        { tier: 'poor', mods: {}, text: '让{dept}写，写完直接报' }
      ]
    },

    /* ======================= M 政府正职 ======================= */

    /* --- M3 决策拍板（正职：签发、总责）--- */
    {
      id: 'gov.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0,   /* 特大项目：签订即起一条四阶段项目链 */
      flags: { overreach: true, corrupt: false, frontline: false, chainStarter: true },
      title: '{amount}的项目，签还是不签',
      body: '{org}要在{place}投{amount}建{subject}，条件是政府先承诺配套的道路和用地。招商部门的意见是「先签下来再说」，财政和自然资源都说配套拿不出来。',
      slots: { org: { kind: 'org' }, place: { kind: 'place' }, subject: { kind: 'project' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '先谈条件：配套分两年到位，投资分期、违约可退' },
        { tier: 'good', mods: {}, text: '签框架协议，具体条款再谈' },
        { tier: 'pass', mods: {}, text: '让分管先谈，谈成了再报' },
        { tier: 'poor', mods: { overreach: 1 }, text: '全答应下来，先把项目落地数字拿到手' }
      ]
    },
    {
      id: 'gov.M3.b', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '这份文件签下去，程序上是缺的',
      body: '{dept}报来的{subject}事项，需要你签发。但按规定应当先经合法性审查，材料里没有这道手续。今天不签，{amount}的资金这个月就拨不出去。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '让法制口当天出审查意见，程序走完再签，资金另行协调' },
        { tier: 'good', mods: {}, text: '签「请法制审核后办理」，把责任落回去' },
        { tier: 'pass', mods: {}, text: '签，让{dept}补审查手续' },
        { tier: 'poor', mods: { overreach: 1 }, text: '直接签，程序是形式' }
      ]
    },

    /* --- M5 要素与资金（正职：举债、卖地、上项目）--- */
    {
      id: 'gov.M5.a', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '差{amount}：举债、卖地，还是压支出',
      body: '年底缺口{amount}。三条路：一是通过平台公司举债，债务率要破线；二是出让{place}的一块地，地价正低，卖了吃亏；三是压减各部门支出，明年的活就别干了。',
      slots: { amount: { kind: 'money' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '压支出为主、卖地补缺，举债只做周转并报上级备案' },
        { tier: 'good', mods: {}, text: '先卖地补上，压减支出同步做' },
        { tier: 'pass', mods: {}, text: '三样各来一点，先过了这个年' },
        { tier: 'poor', mods: { overreach: 1 }, text: '让平台公司举债，账做在表外' }
      ]
    },
    {
      id: 'gov.M5.b', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'urban',
      source: 'bureau', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '{project}的用地指标从哪儿挤',
      body: '{project}列入省重点，需要{amount}的用地指标，本级的指标池早就分完了。省里说「先开工、指标后补」，但上一轮督察刚通报过未批先建。',
      slots: { project: { kind: 'project' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '按程序报省申请追加指标，开工时序相应后移，风险写清' },
        { tier: 'good', mods: {}, text: '先用存量批而未供的地块置换，同步报批' },
        { tier: 'pass', mods: {}, text: '让{dept}去省里跑，跑到就开工' },
        { tier: 'poor', mods: { overreach: 1 }, text: '先开工，出了督察问题再说' }
      ]
    },

    /* --- M6 监督问责（正职：问责与保护）--- */
    {
      id: 'gov.M6.a', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 2, priority: 2, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{place}出了事故，问责名单上有三个人',
      body: '{place}的{subject}出了事故，调查组建议对三名干部问责，其中一位是刚提上来半年的{person}。名单要经你这一道。',
      slots: { place: { kind: 'place' }, subject: { kind: 'word' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '按责任大小分别处理，同时把制度漏洞一并改' },
        { tier: 'good', mods: {}, text: '同意问责建议，另对当事人作教育帮助' },
        { tier: 'pass', mods: {}, text: '照调查组意见全部同意' },
        { tier: 'poor', mods: {}, text: '只处理最下面那个，其余免了' }
      ]
    },
    {
      id: 'gov.M6.b', affair: 'service', phase: 6, roles: ['M'], size: 1.0, cluster: 'office_affairs',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '有人匿名举报{person}，材料转到你手上',
      body: '举报信说{person}在{subject}这件事上「打招呼」。信里没有具体证据，但提到了两处细节，看起来不是凭空编的。{person}是你一手带起来的。',
      slots: { person: { kind: 'person' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '按规定报纪检，主动说明与{person}的过往关系、申请回避' },
        { tier: 'good', mods: {}, text: '移交纪检，不打招呼不表态' },
        { tier: 'pass', mods: {}, text: '找{person}谈一次，让他注意影响' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '把信压下来，告诉他以后小心点' }
      ]
    },

    /* ======================= P 委员会中央主席 ======================= */

    /* --- P2 前置把关（主席：议方案、议干部）--- */
    {
      id: 'gov.P2.a', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '干部任用方案上会前，先到你这儿',
      body: '这次拟调整{dept}的{person}，提名材料写着「群众公认、实绩突出」。你听到的说法是，这个人选在单位内部争议不小。',
      slots: { dept: { kind: 'dept' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '让组织部门补一份考察情况，把争议点写清再上会' },
        { tier: 'good', mods: {}, text: '同意上会，会上把不同意见摆出来' },
        { tier: 'pass', mods: {}, text: '按材料走程序' },
        { tier: 'poor', mods: {}, text: '直接压下去，换个人选' }
      ]
    },
    {
      id: 'gov.P2.b', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{amount}的方案上会前，方向得先定',
      body: '{subject}的方案已经改了三稿。政府那边希望你上会前给个方向，免得会上再推翻。但方案的核心是「先花钱还是先改革」，两边都不让步。',
      slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '定方向不定细节：先试点、后推开，钱跟着试点走' },
        { tier: 'good', mods: {}, text: '把两个方案都上会，会上比较' },
        { tier: 'pass', mods: {}, text: '让他们自己再统一，统不下来再上会' },
        { tier: 'poor', mods: {}, text: '按你个人倾向定一个，别开会了' }
      ]
    },

    /* --- P3 决策拍板（主席：委员会常委会拍板）--- */
    {
      id: 'gov.P3.a', affair: 'deliberative', phase: 3, roles: ['P'], size: 2.0, cluster: 'transport',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '两个方案摆在委员会常委会上，票数差不多',
      body: '{subject}的两个方案都过了前置关，一个见效快要花{amount}，一个见效慢但省。会上意见分成两派，最后都要看你的态度。',
      slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '取「分两步走」：先上见效快的部分，同步推省钱的机制' },
        { tier: 'good', mods: {}, text: '按票数多的一边定，记录少数意见' },
        { tier: 'pass', mods: {}, text: '先议不定，下次再议' },
        { tier: 'poor', mods: {}, text: '按自己的偏好拍，不再讨论' }
      ]
    },
    {
      id: 'gov.P3.b', affair: 'deliberative', phase: 3, roles: ['P'], size: 1.5, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 2, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{place}的事要你定调，定错了要担责',
      body: '{place}的{subject}牵扯两类群众，一边要保生产、一边要保安全，两边都在等委员会常委会的态度。气象预报说{place}下个月进主汛期。',
      slots: { place: { kind: 'place' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '安全优先，同步定补偿与安置方案，汛前完成' },
        { tier: 'good', mods: {}, text: '定「安全优先、分片实施」，具体由政府细化' },
        { tier: 'pass', mods: {}, text: '让政府定，委员会常委会事后听汇报' },
        { tier: 'poor', mods: {}, text: '先保生产，安全问题等汛期过了再说' }
      ]
    },

    /* --- P6 监督问责（主席：巡察整改、监督）--- */
    {
      id: 'gov.P6.a', affair: 'supervisory', phase: 6, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '巡察反馈了{dept}的问题，整改责任压到谁头上',
      body: '巡察反馈{dept}存在{subject}问题，其中一条涉及前任负责人。整改报告要由现任牵头，现任说「有些事不是我任内的」。',
      slots: { dept: { kind: 'dept' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '任内问题分类：能改的现任改，历史问题说清并建制度' },
        { tier: 'good', mods: {}, text: '现任牵头整改，历史问题单列说明' },
        { tier: 'pass', mods: {}, text: '按反馈原文逐条写「已整改」' },
        { tier: 'poor', mods: {}, text: '把责任划到前任，整改就写「已说明」' }
      ]
    },
    {
      id: 'gov.P6.b', affair: 'service', phase: 6, roles: ['P'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}的事群众反复告，问的是一把手',
      body: '{subject}的问题群众告了两年，答复一直在部门之间转。这次信直接寄到你这里，问的是「一把手到底知不知道」。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '亲自听一次汇报，定责任单位和时限，公开答复' },
        { tier: 'good', mods: {}, text: '交办{dept}限期办结，办完报结果' },
        { tier: 'pass', mods: {}, text: '按程序转办，定期限' },
        { tier: 'poor', mods: {}, text: '批示「请依法处理」，转回去' }
      ]
    },

    /* ================= M2-6 补厚：E/M/P 三档各补一变体 ================= */

    {
      id: 'gov.E2.d', affair: 'service', phase: 2, roles: ['E'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}的名单要过会，两家口径对不上',
      body: '{dept}把{subject}的补贴名单报上来了。财政核出来一批重复申报，比上报的少了一截；民政说删了这些人就要闹。两家都不肯先签字，明天上会必须定一个版本。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '会前把两家的底数并到一张表上，差异逐条列出，谁改谁签字' },
        { tier: 'good', mods: {}, text: '按{dept}的名单先过，财政的差异意见附在后面' },
        { tier: 'pass', mods: {}, text: '两个版本都上会，会上再定' },
        { tier: 'poor', mods: {}, text: '挑一版报上去，差异不提' }
      ]
    },
    {
      id: 'gov.E3.d', affair: 'executive', phase: 3, roles: ['E'], size: 1.5, cluster: 'urban',
      source: 'cross', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '两条街同时报上来，钱只排得下一个',
      body: '一条是{place}的管网，一条是学校门口那段路。都写进了明年的盘子，可财力只够动一处。两个街道的人都来找过你，都说自己那条更急。',
      slots: { place: { kind: 'place' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '按施工窗口和影响人数排个序，把理由写成会前说明' },
        { tier: 'good', mods: {}, text: '先动学校门口，管网排到下半年，时间表定死' },
        { tier: 'pass', mods: {}, text: '两处都报上去，让上面排' },
        { tier: 'poor', mods: {}, text: '谁催得紧先动谁' }
      ]
    },
    {
      id: 'gov.E5.d', affair: 'executive', phase: 5, roles: ['E'], size: 2.0, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '汛前查出三处隐患，限期整改',
      body: '{dept}在{place}查出三处堤段有问题，两处是去年就该修的。整改要钱要人，钱只能从应急口子里挪，挪了别处的计划就得往后放。汛期说来就来。',
      slots: { dept: { kind: 'dept' }, place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '最险的两处立即上人上料，钱走应急口子，其余排进汛后计划' },
        { tier: 'good', mods: {}, text: '三处一起报，先做应急加固，专项下来再补' },
        { tier: 'pass', mods: {}, text: '按检查单原样转办，定{dept}限期整改' },
        { tier: 'poor', mods: {}, text: '写一份情况说明报上去，先不决策' }
      ]
    },
    {
      id: 'gov.E7.d', affair: 'executive', phase: 7, roles: ['E'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '年终材料里，{subject}这组数不好看',
      body: '统计口径今年调过一次，按新口径这组数比去年低了一截。写材料的人问你怎么办：按新口径如实写，还是沿用能对上的旧口径。数字一上会就有人问。',
      slots: { subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '按新口径写，另附一段口径调整说明，把原因讲透' },
        { tier: 'good', mods: {}, text: '正文用新口径，脚注注明与上年不可比' },
        { tier: 'pass', mods: {}, text: '按往年写法照旧' },
        { tier: 'poor', mods: {}, text: '把两年都调成同一个口径，别让它降' }
      ]
    },
    {
      id: 'gov.M5.d', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'transport',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}这个盘子，交给谁做',
      body: '{dept}报了方案，总投资{amount}。另一家国企愿意接，条件是要连带把{place}一起开发。你手上没有第三份方案，开会前也没人给你算过两家的账。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' },
        amount: { kind: 'money' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '让两家各报一份带条件的方案，比完再定，附风险评估' },
        { tier: 'good', mods: {}, text: '交{dept}做，开发条件写进协议，分期验收' },
        { tier: 'pass', mods: {}, text: '按报上来的方案走程序' },
        { tier: 'poor', mods: {}, text: '谁先来定谁，别拖' }
      ]
    },
    {
      id: 'gov.M6.d', affair: 'service', phase: 6, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '{place}的人围到政府门口了',
      body: '来了二十几个人，说的是{subject}的补偿没到位。分管的还在外地，公安在边上等着你表态。人群里有人放话，今天见不到人就不走。',
      slots: { place: { kind: 'place' }, subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '出去见，当场听诉求，定下答复时间和责任人，把人请进会议室' },
        { tier: 'good', mods: {}, text: '让分管和{dept}先接，你当晚听汇报定方案' },
        { tier: 'pass', mods: {}, text: '按信访程序登记，安排明天接访' },
        { tier: 'poor', mods: {}, text: '让公安先清场，回头再谈' }
      ]
    },
    {
      id: 'gov.P2.d', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'justice',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '一件要「依法强制」的事，上会前得问一句',
      body: '{dept}报来一个处置方案，写着依法强制推进。你问了一句有没有胜诉把握，没人答得上来。上会时间已经定了，通知也发了。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '让法制口和法院那边先出个意见，方案改成两手准备再上会' },
        { tier: 'good', mods: {}, text: '照常上会，但把法律风险写在方案第一页' },
        { tier: 'pass', mods: {}, text: '按报的方案上会' },
        { tier: 'poor', mods: {}, text: '先拍板强推，出了问题再说' }
      ]
    },
    {
      id: 'gov.P3.d', affair: 'executive', phase: 3, roles: ['P'], size: 2.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '{subject}的盘子，会上有两种声音',
      body: '一边主张把{amount}一次投进去，抢时间；一边主张分期，先看一期效果。两边都拿出数据，听着都有道理。今天必须拍。',
      slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '分期投，一期定死考核指标，达标记继续' },
        { tier: 'good', mods: {}, text: '一次投，但把进度和验收节点写进决议' },
        { tier: 'pass', mods: {}, text: '按政府报的方案定' },
        { tier: 'poor', mods: {}, text: '先不定，让两家再吵一轮' }
      ]
    },
    {
      id: 'gov.P6.d', affair: 'executive', phase: 6, roles: ['P'], size: 1.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '考核报表出来了，{dept}排末位',
      body: '按这份报表{dept}排在最末。分管说数据有问题，是口径把新上的项目算进了基数。改数据要动上个月的报表，不改就要在会上点名。',
      slots: { dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '数据不追改，会上把口径问题单独讲，明年的算法当场定' },
        { tier: 'good', mods: {}, text: '让统计部门出一份口径说明，随报表一起发' },
        { tier: 'pass', mods: {}, text: '按报表通报，回头再改口径' },
        { tier: 'poor', mods: {}, text: '让他们把报表改一版，别在会上难看' }
      ]
    },

    /* ============================================================================
     * 2026-11-24 补写：省级 M/P 体系视角与制度设计模板（Task #287-289）
     * 用户口径「忠于设定」：同一件事各级都有，但看的东西不同——
     *   省级政府正职（M）看体系搭建、机制运转；
     *   省级委员会主席（P）看制度设计、把关定向；
     *   全国委员会主席（P）看制度顶层设计。
     * bandGate 限定层级，确保体系视角模板只出现在对应层级，不被基层抽到。
     * 注：变体字母避开 gen-gov.js 已占用的 gov.M3.e/f、gov.M5.e/f/g、
     *     gov.P3.e/f、gov.P6.e~k，从空闲字母起编。
     * ========================================================================== */

    /* ======================= 省级 M 政府正职·体系视角 ======================= */

    /* --- M3 决策拍板（省级正职：体系搭建的决策）--- */
    {
      id: 'gov.M3.g', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '民生诉求年年有，该建个体系了',
      body: '各类民生诉求源源不断：有热线工单，有来信来访，有网络留言，各去各的部门，各办各的，成效参差。你觉得该建一个统一的民生体系，但建体系要定职责、要配资源，各部门各有各的主张。',
      slots: { subject: { kind: 'word', words: ['民生诉求体系', '热线工单体系', '民生反馈机制', '诉求办理机制', '民生服务体系'] } },
      opts: [
        { tier: 'great', mods: {}, text: '统一入口、统一督办、统一反馈，先定职责分工，把民生体系立起来' },
        { tier: 'good', mods: {}, text: '先在几个领域试点，体系成型后再推开' },
        { tier: 'pass', mods: {}, text: '各部门照旧各办，政府办只做统筹协调' },
        { tier: 'poor', mods: {}, text: '建个名义上的体系，多开个会、多发个文就算' }
      ]
    },
    {
      id: 'gov.M3.h', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'commerce_soe',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '改革试点要推开，制度得先立起来',
      body: '改革试点方案即将全省推开。试点好做，但试点之后如何转化为常态制度、如何界定权责边界、如何防止试点成了一次性动作，这些得在推开前先立好。',
      slots: { subject: { kind: 'word', words: ['改革试点制度', '审批改革体系', '营商环境机制', '政务服务体系', '监管改革机制'] } },
      opts: [
        { tier: 'great', mods: {}, text: '先设计转化机制，定好试点退出标准与转化后的制度安排，再推开' },
        { tier: 'good', mods: {}, text: '边推试点边起草制度转化方案，同步推进' },
        { tier: 'pass', mods: {}, text: '先把试点推开，制度等试点结束再说' },
        { tier: 'poor', mods: {}, text: '直接推开，制度以后再补' }
      ]
    },
    {
      id: 'gov.M3.i', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '乡村振兴是长期的事，不能靠一阵风',
      body: '乡村振兴工作干了一段时间，但多是运动式：检查来了一阵风，检查过了又散了。你觉得该建一个长效机制，但农村情况复杂，各村条件不一，统一模式不好设计。',
      slots: { subject: { kind: 'word', words: ['乡村振兴体系', '乡村治理机制', '产业帮扶体系', '驻村帮扶机制', '乡村建设体系'] } },
      opts: [
        { tier: 'great', mods: {}, text: '建长效机制，定常态投入与考核标准，一年接着一年干' },
        { tier: 'good', mods: {}, text: '先建体系框架，再按各村条件分类完善' },
        { tier: 'pass', mods: {}, text: '继续运动式推进，补一个常态安排' },
        { tier: 'poor', mods: {}, text: '先放一放，检查来了再抓' }
      ]
    },
    {
      id: 'gov.M3.j', affair: 'executive', phase: 3, roles: ['M'], size: 2.0, cluster: 'commerce_soe',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '项目监管不能靠人盯着人',
      body: '全省重点项目不少，监管一直靠人到现场去看，效率不高，也容易掺进人为因素。你觉得该建一个项目监管体系，但建体系要定标准、定流程、定责任，会动到一些人的奶酪。',
      slots: { subject: { kind: 'word', words: ['项目监管体系', '重点项目机制', '工程督办体系', '项目审批机制', '项目调度体系'] } },
      opts: [
        { tier: 'great', mods: {}, text: '建全过程监管体系，标准、流程、责任一并立起来，靠体系管项目' },
        { tier: 'good', mods: {}, text: '先建监管台账与流程，逐步向体系化过渡' },
        { tier: 'pass', mods: {}, text: '继续靠人监管，补一个台账安排' },
        { tier: 'poor', mods: {}, text: '不建体系，照旧人盯人' }
      ]
    },

    /* --- M5 要素与资金（省级正职：体系运转的投入）--- */
    {
      id: 'gov.M5.h', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '热线工单越积越多，该建体系了',
      body: '热线工单一年比一年多，现在办理靠各部门自觉，有的工单被转来转去，有的办了没回音，群众对热线的信任在磨损。你觉得该建一个热线体系，但建体系要经费、要人员、要定职责。',
      slots: { subject: { kind: 'word', words: ['热线体系建设', '工单督办体系', '热线办理机制', '诉求反馈体系', '热线运行机制'] } },
      opts: [
        { tier: 'great', mods: {}, text: '建闭环热线体系，定工单督办、反馈、问责，经费人员一并落实' },
        { tier: 'good', mods: {}, text: '先建督办与反馈机制，体系逐步完善' },
        { tier: 'pass', mods: {}, text: '各部门照旧办理，补一个督办机制' },
        { tier: 'poor', mods: {}, text: '建个名义体系，多开一条热线就算' }
      ]
    },
    {
      id: 'gov.M5.i', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'supply',
      source: 'own', urgency: 2, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '应急处置不能每次都靠临时动员',
      body: '上一轮应急处置，靠临时动员顶上去，物资、人员、指挥都打了折扣。你觉得该建一个常态应急体系，但建体系要经费投物资储备、要人员训练、要定指挥机制。',
      slots: { subject: { kind: 'word', words: ['应急体系', '应急处置机制', '应急储备体系', '应急指挥机制', '应急救援体系'] } },
      opts: [
        { tier: 'great', mods: {}, text: '建常态应急体系，定物资储备、人员备勤、指挥流程，经费落实' },
        { tier: 'good', mods: {}, text: '先建物资储备与人员备勤，体系逐步完善' },
        { tier: 'pass', mods: {}, text: '继续临时动员，补一个储备方案' },
        { tier: 'poor', mods: {}, text: '不建体系，出事再说' }
      ]
    },
    {
      id: 'gov.M5.j', affair: 'executive', phase: 5, roles: ['M'], size: 2.0, cluster: 'tech',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '数字政府不能只是多一个系统',
      body: '各种系统建了不少，但彼此不打通，数据散在各部门，想摸清全貌得一个个部门去问。你觉得该建一个统一的数字政府体系，但建体系要打破部门壁垒，数据标准不好定。',
      slots: { subject: { kind: 'word', words: ['数字政府体系', '数据共享机制', '政务服务系统', '数字治理体系', '数据协同机制'] } },
      opts: [
        { tier: 'great', mods: {}, text: '建统一数字体系，定数据标准与共享机制，打破壁垒' },
        { tier: 'good', mods: {}, text: '先建数据共享机制，逐步走向统一体系' },
        { tier: 'pass', mods: {}, text: '各系统照旧运行，补一个协同机制' },
        { tier: 'poor', mods: {}, text: '不建统一体系，各干各的' }
      ]
    },
    {
      id: 'gov.M5.k', affair: 'executive', phase: 5, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '民生体系要运转，钱得跟上',
      body: '民生体系建起来了，但运转经费没着落，体系有而不行，工单依旧积压。得把经费安排下去，但财政紧张，钱得花在最需要的地方。',
      slots: { subject: { kind: 'word', words: ['民生体系运转', '热线运行经费', '诉求办理经费', '民生服务运转', '体系运维经费'] }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '按体系运转需要安排经费，定投入优先级，确保体系转起来' },
        { tier: 'good', mods: {}, text: '分步安排经费，先保最关键的运转需求' },
        { tier: 'pass', mods: {}, text: '安排有限经费，体系能转多少算多少' },
        { tier: 'poor', mods: {}, text: '不安排经费，体系搁着' }
      ]
    },

    /* --- M6 监督问责（省级正职：体系运转的监督）--- */
    {
      id: 'gov.M6.e', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '工单督办得制度化',
      body: '工单督办一直靠催、靠压，紧的时候部门动得快，松的时候就滑过去。你觉得该把督办制度化，但制度化要定督办标准、督办流程、督办责任，有的部门会觉得不自在。',
      slots: { subject: { kind: 'word', words: ['工单督办机制', '督办制度', '工单办理督办', '诉求督办体系', '督办运转机制'] } },
      opts: [
        { tier: 'great', mods: {}, text: '督办制度化，定标准、流程、责任，靠制度督办' },
        { tier: 'good', mods: {}, text: '先建督办台账与定期通报，逐步制度化' },
        { tier: 'pass', mods: {}, text: '继续靠催办，补一个常态安排' },
        { tier: 'poor', mods: {}, text: '不制度化，照旧催' }
      ]
    },
    {
      id: 'gov.M6.f', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '数据有了，却没用来研判',
      body: '各种数据天天报，但多是报了就算，少有人分析，更少有人用来研判。出了问题，还是靠报表和检查才发现。你觉得该建一个数据分析研判机制，但数据散在各部门，口径不一。',
      slots: { subject: { kind: 'word', words: ['数据分析研判', '数据研判机制', '数据监测体系', '数据研判分析', '数据预警机制'] } },
      opts: [
        { tier: 'great', mods: {}, text: '建数据分析研判机制，汇总数据、定研判标准，用数据辅助决策与监督' },
        { tier: 'good', mods: {}, text: '先建数据汇总与分析机制，逐步走向研判' },
        { tier: 'pass', mods: {}, text: '继续报表式，补一个简单分析' },
        { tier: 'poor', mods: {}, text: '不建机制，数据照报' }
      ]
    },
    {
      id: 'gov.M6.g', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '监督不能靠一阵风',
      body: '监督工作一直靠一阵风：领导关注时严，领导不关注时松。你觉得该建一个机制化监督体系，但制度化要定监督主体、监督对象、监督流程，需要长期运转。',
      slots: { subject: { kind: 'word', words: ['机制化监督', '监督机制', '常态监督体系', '监督运转机制', '监督闭环机制'] } },
      opts: [
        { tier: 'great', mods: {}, text: '建机制化监督体系，定主体、对象、流程，靠机制运转' },
        { tier: 'good', mods: {}, text: '先建监督机制框架，在运转中完善' },
        { tier: 'pass', mods: {}, text: '继续一阵风式，补一个常态安排' },
        { tier: 'poor', mods: {}, text: '不建机制，靠一阵风' }
      ]
    },
    {
      id: 'gov.M6.h', affair: 'supervisory', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '政策落地得有制度来督',
      body: '各项政策出了不少，落地却参差：有的快、有的慢、有的名义上落地。你觉得该建一个政策落地监督体系，但制度化要定落地标准、监督流程、问责安排。',
      slots: { subject: { kind: 'word', words: ['政策落地监督', '政策落实机制', '政策督办体系', '落地监督机制', '政策执行监督'] } },
      opts: [
        { tier: 'great', mods: {}, text: '建政策落地监督体系，定标准、流程、问责，确保落地' },
        { tier: 'good', mods: {}, text: '先建落地台账与监督机制，逐步制度化' },
        { tier: 'pass', mods: {}, text: '继续靠推进，补一个常态监督' },
        { tier: 'poor', mods: {}, text: '不建体系，各落地各的' }
      ]
    },

    /* ======================= 省级 P 委员会主席·制度设计 ======================= */

    /* --- P2 前置把关（省级主席：制度方向把关）--- */
    {
      id: 'gov.P2.e', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '制度设计方案上来前，先过你这一关',
      body: '这次制度设计方案已经拟好，上会前先到你这儿把关。方案涉及制度的方向：建什么、怎么建、职责怎么定。方向对了，后面顺；方向偏了，整个都得返工。',
      slots: { subject: { kind: 'word', words: ['制度设计方案', '体系建设方案', '机制设计方案', '制度框架方案', '体系设计方案'] } },
      opts: [
        { tier: 'great', mods: {}, text: '把关方向，定制度目标与职责边界，确保方向正' },
        { tier: 'good', mods: {}, text: '审阅方案，提出方向性修改意见' },
        { tier: 'pass', mods: {}, text: '同意方案，上会' },
        { tier: 'poor', mods: {}, text: '不审，直接上会' }
      ]
    },
    {
      id: 'gov.P2.f', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'commerce_soe',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '改革试点框架上来前，方向得先把关',
      body: '这次改革试点框架已经拟好，上会前先到你这儿把关。框架涉及改革的方向：怎么试、权责边界怎么定、如何防止试点成了一次性动作。',
      slots: { subject: { kind: 'word', words: ['改革试点框架', '改革方案', '试点制度框架', '改革设计框架', '试点方案'] } },
      opts: [
        { tier: 'great', mods: {}, text: '把关方向，定试点目标与边界，确保方向正' },
        { tier: 'good', mods: {}, text: '审阅框架，提出方向性修改意见' },
        { tier: 'pass', mods: {}, text: '同意框架，上会' },
        { tier: 'poor', mods: {}, text: '不审，直接上会' }
      ]
    },
    {
      id: 'gov.P2.g', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '热线体系制度框架上来前，方向得先把关',
      body: '这次热线体系制度框架已经拟好，上会前先到你这儿把关。框架涉及热线体系的方向：职责怎么定、督办流程怎么定、闭环怎么保证。',
      slots: { subject: { kind: 'word', words: ['热线体系框架', '热线制度设计', '热线体系方案', '热线机制框架', '热线制度框架'] } },
      opts: [
        { tier: 'great', mods: {}, text: '把关方向，定体系目标与职责，确保方向正' },
        { tier: 'good', mods: {}, text: '审阅框架，提出方向性修改意见' },
        { tier: 'pass', mods: {}, text: '同意框架，上会' },
        { tier: 'poor', mods: {}, text: '不审，直接上会' }
      ]
    },

    /* --- P3 议事定案（省级主席：制度设计议定）--- */
    {
      id: 'gov.P3.g', affair: 'deliberative', phase: 3, roles: ['P'], size: 1.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '民生体系制度设计，委员会得议一议',
      body: '民生体系制度设计已经拟好，该委员会议定。制度设计涉及职责划分、资源配置、体系成效，委员们各有看法，有的强调投入，有的强调职责，有的强调落地。',
      slots: { subject: { kind: 'word', words: ['民生体系制度', '民生制度设计', '民生服务体系', '诉求办理制度', '民生机制设计'] } },
      opts: [
        { tier: 'great', mods: {}, text: '深入议定，平衡各方意见，形成可落地的制度设计' },
        { tier: 'good', mods: {}, text: '议定制度设计，提出修改意见' },
        { tier: 'pass', mods: {}, text: '同意制度设计，推进' },
        { tier: 'poor', mods: {}, text: '不议，直接通过' }
      ]
    },
    {
      id: 'gov.P3.h', affair: 'deliberative', phase: 3, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '监督机制制度设计，委员会得议一议',
      body: '监督机制制度设计已经拟好，该委员会议定。制度设计涉及监督主体、监督对象、监督流程，委员们各有看法，有的强调从严，有的强调可行，有的强调长期运转。',
      slots: { subject: { kind: 'word', words: ['监督机制制度', '监督制度设计', '监督体系设计', '督办制度设计', '监督机制设计'] } },
      opts: [
        { tier: 'great', mods: {}, text: '深入议定，平衡各方意见，形成可落地的制度设计' },
        { tier: 'good', mods: {}, text: '议定制度设计，提出修改意见' },
        { tier: 'pass', mods: {}, text: '同意制度设计，推进' },
        { tier: 'poor', mods: {}, text: '不议，直接通过' }
      ]
    },

    /* --- P6 监督（省级主席：制度落实监督）--- */
    {
      id: 'gov.P6.l', affair: 'supervisory', phase: 6, roles: ['P'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '制度设计发了文，落实得督',
      body: '制度设计已经发文，但落实参差：有的部门认真落地，有的部门流于形式。你觉得委员会得督制度落实，但督导要定督导标准、督导流程。',
      slots: { subject: { kind: 'word', words: ['制度落实', '制度执行监督', '制度落地', '制度督导', '制度实施监督'] } },
      opts: [
        { tier: 'great', mods: {}, text: '督导制度落实，定标准、流程，确保制度落地' },
        { tier: 'good', mods: {}, text: '建立督导机制，常态化督导落实' },
        { tier: 'pass', mods: {}, text: '各部门自行落实，补一个督导' },
        { tier: 'poor', mods: {}, text: '不督，随它去' }
      ]
    },
    {
      id: 'gov.P6.m', affair: 'supervisory', phase: 6, roles: ['P'], size: 1.0, cluster: 'statistics',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['province'],
      title: '制度成效得评一评，委员会得督',
      body: '体系运转了一段时间，成效却不清楚：有的体系真见效，有的名义上运转，有的还藏着问题。你觉得委员会得督制度成效评估，但评估要定评估标准、评估流程。',
      slots: { subject: { kind: 'word', words: ['制度成效评估', '体系成效评价', '制度效果评估', '成效评价机制', '制度评估'] } },
      opts: [
        { tier: 'great', mods: {}, text: '督导成效评估，定标准、流程，以成效促改进' },
        { tier: 'good', mods: {}, text: '建立成效评估机制，常态化评估' },
        { tier: 'pass', mods: {}, text: '各部门自行评估，补一个督导' },
        { tier: 'poor', mods: {}, text: '不评，体系照转' }
      ]
    },

    /* ======================= 全国 P 委员会主席·制度顶层设计 ======================= */

    /* --- P2 前置把关（全国主席：顶层设计方向把关）--- */
    {
      id: 'gov.P2.h', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['national'],
      title: '顶层设计方案上来前，方向得先把关',
      body: '这次全国层面制度顶层设计方案已经拟好，上会前先到你这儿把关。顶层设计决定制度的总体方向：建什么、怎么建、各层级职责怎么定。方向对了，全国照着走；方向偏了，代价很大。',
      slots: { subject: { kind: 'word', words: ['顶层设计方案', '顶层制度设计', '总体制度方案', '顶层体系设计', '制度顶层设计'] } },
      opts: [
        { tier: 'great', mods: {}, text: '把关方向，定顶层设计目标与职责，确保方向正' },
        { tier: 'good', mods: {}, text: '审阅方案，提出方向性修改意见' },
        { tier: 'pass', mods: {}, text: '同意方案，上会' },
        { tier: 'poor', mods: {}, text: '不审，直接上会' }
      ]
    },
    {
      id: 'gov.P2.i', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'commerce_soe',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['national'],
      title: '全国改革框架上来前，方向得先把关',
      body: '这次全国层面改革框架已经拟好，上会前先到你这儿把关。框架涉及改革的总体方向：怎么推进、权责边界怎么定、如何统筹顶层设计与基层灵活。',
      slots: { subject: { kind: 'word', words: ['全国改革框架', '顶层改革方案', '改革顶层设计', '改革总体框架', '顶层改革设计'] } },
      opts: [
        { tier: 'great', mods: {}, text: '把关方向，定改革目标与边界，确保方向正' },
        { tier: 'good', mods: {}, text: '审阅框架，提出方向性修改意见' },
        { tier: 'pass', mods: {}, text: '同意框架，上会' },
        { tier: 'poor', mods: {}, text: '不审，直接上会' }
      ]
    },

    /* --- P3 议事定案（全国主席：顶层制度议定）--- */
    {
      id: 'gov.P3.i', affair: 'deliberative', phase: 3, roles: ['P'], size: 1.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['national'],
      title: '全国体系制度设计，委员会得议一议',
      body: '全国层面体系制度设计已经拟好，该委员会议定。制度设计涉及中央与地方职责划分、资源配置、体系成效，委员们各有看法，有的强调顶层设计，有的强调基层灵活，有的强调落地。',
      slots: { subject: { kind: 'word', words: ['全国体系制度', '顶层制度设计', '全国制度设计', '顶层体系制度', '全国制度框架'] } },
      opts: [
        { tier: 'great', mods: {}, text: '深入议定，平衡各方意见，形成可落地的制度设计' },
        { tier: 'good', mods: {}, text: '议定制度设计，提出修改意见' },
        { tier: 'pass', mods: {}, text: '同意制度设计，推进' },
        { tier: 'poor', mods: {}, text: '不议，直接通过' }
      ]
    },
    {
      id: 'gov.P3.j', affair: 'deliberative', phase: 3, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['national'],
      title: '全国监督体系制度设计，委员会得议一议',
      body: '全国层面监督体系制度设计已经拟好，该委员会议定。制度设计涉及全国层面监督主体、监督对象、监督流程，委员们各有看法，有的强调从严，有的强调可行，有的强调长期运转。',
      slots: { subject: { kind: 'word', words: ['全国监督体系', '顶层监督制度', '监督体系设计', '全国监督制度', '顶层监督设计'] } },
      opts: [
        { tier: 'great', mods: {}, text: '深入议定，平衡各方意见，形成可落地的制度设计' },
        { tier: 'good', mods: {}, text: '议定制度设计，提出修改意见' },
        { tier: 'pass', mods: {}, text: '同意制度设计，推进' },
        { tier: 'poor', mods: {}, text: '不议，直接通过' }
      ]
    },

    /* --- P6 监督（全国主席：顶层制度落实监督）--- */
    {
      id: 'gov.P6.n', affair: 'supervisory', phase: 6, roles: ['P'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['national'],
      title: '顶层设计发了文，各地落实得督',
      body: '顶层设计已经发文，但各地落实参差：有的地区认真落地，有的地区流于形式。你觉得委员会得督各地制度落实，但督导要定督导标准、督导流程。',
      slots: { subject: { kind: 'word', words: ['各地落实', '制度落实监督', '顶层落实', '落实督导', '制度实施监督'] } },
      opts: [
        { tier: 'great', mods: {}, text: '督导各地落实，定标准、流程，确保制度落地' },
        { tier: 'good', mods: {}, text: '建立督导机制，常态化督导落实' },
        { tier: 'pass', mods: {}, text: '各地自行落实，补一个督导' },
        { tier: 'poor', mods: {}, text: '不督，随它去' }
      ]
    },

    /* ============================================================================
     * 2026-11-25 补写：县级 / 市级主官体系视角模板（Task #298①）
     * 用户「忠于设定」分层口径：同一件事各级都有，但看的东西不同——
     *   县级政府正职（M）看县乡联动、具体办理率与处理率（12315 热线县乡看接线率）；
     *   县级委员会书记（P）看基层治理体系、干部梯队与县域全局；
     *   市级政府正职（M）看市区统筹、反馈通畅与跨区协同（市级看反馈通畅）；
     *   市级委员会书记（P）看党建引领、干部规划与区域协同制度。
     * 与省级（体系建设）/全国（制度顶层设计）拉开层次：县市两层更贴办理与统筹。
     * bandGate 限定层级，id 避开主文件+扩展+gen-gov 三方占用。
     * ========================================================================== */

    /* ======================= 县级 M 政府正职·县乡联动 ======================= */
    {
      id: 'gov.M3.l', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['county'],
      title: '热线工单转下去就没人管，县里得有个说法',
      body: '县里的热线工单转给乡镇和部门后，有的办了没回音，有的被转来转去。群众盯的是接线率和处理率——号码打得通、事有人办、办完有回话。你要把这套闭环在全县立起来。',
      slots: { subject: { kind: 'word', words: ['热线办理闭环', '工单转办机制', '诉求回访制度', '县乡联动办理', '接诉即办机制'] } },
      opts: [
        { tier: 'great', mods: {}, text: '定县乡两级办理时限与回访规则，接线率、处理率按月通报，久拖工单提级督办' },
        { tier: 'good', mods: {}, text: '先把回访和通报建起来，办理时限分步明确' },
        { tier: 'pass', mods: {}, text: '给乡镇和部门发个文，让他们自己抓' },
        { tier: 'poor', mods: {}, text: '建个台账应付检查，工单照旧转来转去' }
      ]
    },
    {
      id: 'gov.M3.m', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'agri_water',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['county'],
      title: '涉农资金撒在十几个口子，凑不成一件事',
      body: '涉农资金分布在农业、水利、交通、扶贫等多个口子，各管一摊、各记一本账。村里的路和渠要一起修，钱却凑不到一处。你要定一个县里统筹的办法，让资金跟着项目走。',
      slots: { subject: { kind: 'word', words: ['涉农资金统筹', '资金跟着项目走', '县级资金整合', '涉农项目整合机制', '支农资金协同'] } },
      opts: [
        { tier: 'great', mods: {}, text: '定统筹规则：按项目归集资金、统一台账、联合验收，先选两个乡镇试点再铺开' },
        { tier: 'good', mods: {}, text: '先建共享台账，明确归集口径，逐步统筹' },
        { tier: 'pass', mods: {}, text: '各口子照旧管，补一张汇总表' },
        { tier: 'poor', mods: {}, text: '资金先放着，谁要谁再单独申请' }
      ]
    },
    {
      id: 'gov.M5.n', affair: 'executive', phase: 5, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['county'],
      title: '群众办事还是要跑好几趟，县里该理一理',
      body: '群众办一件事，还是要村、乡、县跑好几趟，材料重复交、证明来回开。你想把县乡村三级的办事环节理顺，但每个环节都牵着部门和乡镇的事权。',
      slots: { subject: { kind: 'word', words: ['县乡村三级代办', '办事环节精简', '一次性告知', '就近办机制', '办事流程再造'] } },
      opts: [
        { tier: 'great', mods: {}, text: '梳理高频事项，定县乡村三级职责与代办清单，一窗受理、内部流转' },
        { tier: 'good', mods: {}, text: '先挑几件高频事做流程精简，跑通再扩' },
        { tier: 'pass', mods: {}, text: '让各部门自己简化，县里做统筹' },
        { tier: 'poor', mods: {}, text: '挂个代办牌子，流程照旧' }
      ]
    },

    /* ======================= 县级 P 委员会书记·基层治理制度 ======================= */
    {
      id: 'gov.P2.j', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['county'],
      title: '基层治理靠突击，得定个常态的规矩',
      body: '县里的基层治理多是运动式：检查来了抓一阵，过后又散。村里的事、网格的事、矛盾调解的事，各干各的。你觉得委员会得定一套常态治理的制度框架。',
      slots: { subject: { kind: 'word', words: ['基层治理体系', '网格化治理机制', '县乡村治理框架', '常态治理制度', '矛盾化解机制'] } },
      opts: [
        { tier: 'great', mods: {}, text: '定县级治理框架：明责、赋能、考核一体，先试点再推广' },
        { tier: 'good', mods: {}, text: '先定职责清单与议事规则，制度逐步完善' },
        { tier: 'pass', mods: {}, text: '发个方案让乡镇自己落实' },
        { tier: 'poor', mods: {}, text: '照旧突击抓，检查来了再说' }
      ]
    },
    {
      id: 'gov.P2.k', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['county'],
      title: '乡镇班子配不齐，后备干部得成体系',
      body: '几个乡镇的班子岗位空缺，临时抽调顶上，懂农村工作的干部越来越少。选人用人不能临时抱佛脚，后备干部的选、育、用得有个长远安排。',
      slots: { subject: { kind: 'word', words: ['后备干部梯队', '乡镇干部培养', '干部选育用机制', '基层干部储备', '年轻干部锻炼'] } },
      opts: [
        { tier: 'great', mods: {}, text: '建后备干部库与培养锻炼机制，缺岗从梯队里有序补充' },
        { tier: 'good', mods: {}, text: '先摸清缺口、建立后备名单，培养逐步跟上' },
        { tier: 'pass', mods: {}, text: '缺岗临时抽调，名单先记着' },
        { tier: 'poor', mods: {}, text: '谁方便派谁，梯队以后再说' }
      ]
    },
    {
      id: 'gov.P3.l', affair: 'deliberative', phase: 3, roles: ['P'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['county'],
      title: '县域发展路径会上争起来，方向得先定',
      body: '县里的发展思路分成两派：一派要上工业项目，一派要保生态农业。两个方案都能说出道理，部门各站一边。作为书记，你要先把方向定下来，再让政府去出方案。',
      slots: { subject: { kind: 'word', words: ['县域发展定位', '产业方向', '发展与保护取舍', '县域功能定位', '主导产业选择'] } },
      opts: [
        { tier: 'great', mods: {}, text: '定功能区与发展底线：宜工则工、宜农则农，把方向写清再让政府细化方案' },
        { tier: 'good', mods: {}, text: '两个方案都上会充分议，议定方向后再细化' },
        { tier: 'pass', mods: {}, text: '让政府先拿个折中方案' },
        { tier: 'poor', mods: {}, text: '按你个人倾向拍一个，不必再议' }
      ]
    },

    /* ======================= 市级 M 政府正职·市区统筹 ======================= */
    {
      id: 'gov.M3.o', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['city'],
      title: '市区两级权责说不清，一件事两头推',
      body: '市里和区里的权责边界模糊：有的事两个都要管，有的事两个都不管。群众和企业办事，被在市区之间推来推去。你要把两级的事权和责任划清楚。',
      slots: { subject: { kind: 'word', words: ['市区事权划分', '两级权责清单', '市区分工机制', '权责边界厘清', '属地责任清单'] } },
      opts: [
        { tier: 'great', mods: {}, text: '定市区两级权责清单，一件事一个责任主体，配套转移支付与考核' },
        { tier: 'good', mods: {}, text: '先厘清争议最多的事项，清单逐步覆盖' },
        { tier: 'pass', mods: {}, text: '让两方自己协商，市里做协调' },
        { tier: 'poor', mods: {}, text: '维持现状，谁碰到谁办' }
      ]
    },
    {
      id: 'gov.M3.p', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['city'],
      title: '城市更新零敲碎打，得有个整体机制',
      body: '各区都在做城市更新，但各干各的：路修到区界就断了，管网改造各定各的标准。你想把全市的更新统筹起来，但涉及各区的利益和既有的项目安排。',
      slots: { subject: { kind: 'word', words: ['城市更新统筹', '更新项目协同机制', '市区更新衔接', '整体更新规划', '基础设施一体推进'] } },
      opts: [
        { tier: 'great', mods: {}, text: '定全市更新一张图，标准统一、项目衔接、时序协同，区里按框架实施' },
        { tier: 'good', mods: {}, text: '先统一标准与接口，项目统筹分步推进' },
        { tier: 'pass', mods: {}, text: '各区照旧更新，市里补个规划' },
        { tier: 'poor', mods: {}, text: '不统筹，各区自己报项目' }
      ]
    },
    {
      id: 'gov.M5.q', affair: 'executive', phase: 5, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['city'],
      title: '各区热线各接各的，全市反馈对不上',
      body: '市民诉求分散在各区各局的热线里，同一类问题各区口径不一、办结标准不同。市里想摸清全市的办理情况，报上来的数对不上。反馈是否通畅，成了市里要抓的事。',
      slots: { subject: { kind: 'word', words: ['全市热线统筹', '诉求反馈机制', '跨区工单协同', '统一办理口径', '市民诉求闭环'] } },
      opts: [
        { tier: 'great', mods: {}, text: '建全市统一受理与反馈口径，工单跨区流转、办理结果统一回告' },
        { tier: 'good', mods: {}, text: '先统一分类与办结标准，反馈平台逐步打通' },
        { tier: 'pass', mods: {}, text: '各区继续自办，市里做汇总' },
        { tier: 'poor', mods: {}, text: '汇总一下数字就行，口径不强求' }
      ]
    },

    /* ======================= 市级 P 委员会书记·党建引领与区域协同 ======================= */
    {
      id: 'gov.P2.m', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['city'],
      title: '党建引领基层治理，制度怎么落到区里',
      body: '市里提出党建引领基层治理，但各区理解不一：有的停留在挂牌子，有的真把组织和资源沉下去了。你要定一个可落地的制度框架，让引领不流于形式。',
      slots: { subject: { kind: 'word', words: ['党建引领治理机制', '基层组织体系建设', '治理资源下沉', '党建引领制度', '市区联动治理'] } },
      opts: [
        { tier: 'great', mods: {}, text: '定引领机制与考核标准：组织覆盖、资源下沉、事项认领一体推进' },
        { tier: 'good', mods: {}, text: '先明确职责与试点区，制度逐步推开' },
        { tier: 'pass', mods: {}, text: '发个指导意见，各区自己落实' },
        { tier: 'poor', mods: {}, text: '挂牌子、补材料，算落实了' }
      ]
    },
    {
      id: 'gov.P2.n', affair: 'deliberative', phase: 2, roles: ['P'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['city'],
      title: '全市干部一盘棋，得有个长远规划',
      body: '市直和区县的干部流动不畅：市直不愿下、区县上不来，专业干部和综合干部各成一块。干部资源要统筹，选育用的规划得先立起来。',
      slots: { subject: { kind: 'word', words: ['干部统筹规划', '干部交流机制', '市县干部流动', '干部梯队建设', '选育用体系'] } },
      opts: [
        { tier: 'great', mods: {}, text: '定全市干部规划：常态交流、梯队培养、专业与综合干部统筹使用' },
        { tier: 'good', mods: {}, text: '先建交流机制和后备名单，规划逐步完善' },
        { tier: 'pass', mods: {}, text: '按缺岗情况个别调配' },
        { tier: 'poor', mods: {}, text: '各管各的，规划以后再说' }
      ]
    },
    {
      id: 'gov.P3.o', affair: 'deliberative', phase: 3, roles: ['P'], size: 1.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      bandGate: ['city'],
      title: '相邻市县各画各的圈，区域协同没人牵头',
      body: '周边的市县在产业、交通、环保上各有规划，接壤地带的项目对不上、标准不统一。单个地方都解决不了，需要市里牵头把协同的机制搭起来。',
      slots: { subject: { kind: 'word', words: ['区域协同机制', '跨区域议事', '毗邻地区协作', '都市圈协同', '流域治理协同'] } },
      opts: [
        { tier: 'great', mods: {}, text: '牵头建跨区域议事与协同机制，先易后难推产业、交通、环保对接' },
        { tier: 'good', mods: {}, text: '先与毗邻地区建立会商，议题逐步扩展' },
        { tier: 'pass', mods: {}, text: '由各部门自行对接' },
        { tier: 'poor', mods: {}, text: '各画各的圈，协同以后再说' }
      ]
    }

  ], 'gov');

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
