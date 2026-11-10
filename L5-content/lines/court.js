/* ============================================================================
 * L5-content/lines/court.js —— 条线「法院」（人民法院）
 * ----------------------------------------------------------------------------
 * 依据 P0323：审判机关承担案件审理、执行攻坚、涉诉信访化解；坚持不告不理，
 * 不代替行政机关作出决策。属「核心」档（终局性权力，错一件就是错一案）。
 *
 * 本线的味道：判的是别人的输赢，担的是自己的审限。行政的招呼、当事人的眼泪、
 * 执行不了的判决书，都得在「依法」两个字里找出一条能走的路。
 * 八张覆盖：C1 立案窗口／C4 审限与鉴定／C7 卷宗与文书上网／
 * D1 执行攻坚方案／D5 涉诉信访化解／M3 与行政机关联席／
 * M6 领导批示干预个案／P3 专业法官会议。
 * 口径：正文不写具体数值，时限用 {days}，金额用 {amount}。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'court',
    name: '法院',
    tier: '核心',
    depts: ['人民法院', '法院'],
    clusters: ['justice', 'office_affairs', 'statistics'],
    note: '审判机关：案件审理、执行攻坚、涉诉信访化解；不告不理，不代替行政机关作决策，终局权力最怕一步走错'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：立案窗口）--- */
    {
      id: 'court.C1.a', affair: 'supervisory', phase: 1, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '窗口来了个当事人，材料不全却要当场立案',
      body: '起诉材料缺主体证明和一份关键证据，当事人说跑了三趟，情绪上来了，站在窗口不走。立案登记制下材料不全怎么处理，得当场说清。 审限压到{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '一次性书面告知补正事项和期限，先出具接收凭证，符合条件的一次办结' },
        { tier: 'good', mods: {}, text: '出具接收凭证，列清补正清单，约好下次来办的时间' },
        { tier: 'pass', mods: {}, text: '让他回去把材料补齐再来，解释一下规定' },
        { tier: 'poor', mods: {}, text: '找理由推给别的庭室，让他去那边问' }
      ]
    },

    /* --- C4 审批执行（科员：审限临近）--- */
    {
      id: 'court.C4.a', affair: 'executive', phase: 4, roles: ['C'], size: 1, cluster: 'justice',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '审限只剩几天，鉴定报告卡在机构那边',
      body: '一件案子等鉴定意见，机构说还要再等一阵。审限只剩{days}，系统里的红灯已经亮了，法官问你怎么办。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '依法办理扣除审限或延长手续并告知当事人，同时书面催办鉴定机构' },
        { tier: 'good', mods: {}, text: '先办延长手续把程序走正，再催鉴定' },
        { tier: 'pass', mods: {}, text: '跟法官说先挂着，等报告到了再动' },
        { tier: 'poor', mods: {}, text: '把立案日期往后改一改，让系统看着正常' }
      ]
    },

    /* --- C7 总结评估（科员：文书上网）--- */
    {
      id: 'court.C7.a', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '判决书要上网，当事人要求把姓名隐掉',
      body: '一份判决生效，按规定应公开。当事人来找，说孩子还小，能不能不写全名、不写单位。审管办催着{days}内完成上网。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按公开规定做隐名处理，该公开的部分照常公开，不符合条件的不上网并说明依据' },
        { tier: 'good', mods: {}, text: '按标准隐名后上网，另把当事人的诉求记录在案' },
        { tier: 'pass', mods: {}, text: '先不上网，说系统有问题，拖一拖' },
        { tier: 'poor', mods: {}, text: '整份文书都不上网，当没这回事' }
      ]
    },

    /* --- D1 动议酝酿（分管副职：执行攻坚）--- */
    {
      id: 'court.D1.a', affair: 'clerical', phase: 1, roles: ['D'], size: 1, cluster: 'justice',
      source: 'bureau', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '执行积案压了一堆，方案要报上去',
      body: '上级部署执行攻坚，局里积案多，涉企涉民的都有。有被执行人确实没钱，也有财产被藏起来的。方案里怎么分类，得先定。 审限压到{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '按有无财产、履行能力分类施策，无财产的依法终本并做好释明，有履行能力的集中查控' },
        { tier: 'good', mods: {}, text: '先排查财产线索，能执的集中执一批，其余列台账' },
        { tier: 'pass', mods: {}, text: '照往年方案改一改，数字往上加一点' },
        { tier: 'poor', mods: {}, text: '把难案都做成终本，结案率好看就行' }
      ]
    },

    /* --- D5 监督检查（分管副职：涉诉信访）--- */
    {
      id: 'court.D5.a', affair: 'service', phase: 5, roles: ['D'], size: 1.5, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '一位当事人反复来访，说要见院长',
      body: '案子已经审结，当事人认为判得不公，几乎每周来一次，坐在大厅不走。上级转来的信访件压在手上，要求{days}内化解。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '安排判后答疑并当面释明，告知救济途径，符合再审条件的引导依法申请，按期书面答复' },
        { tier: 'good', mods: {}, text: '组织一次当面答疑，把答复意见书面送达，同时报上级备案' },
        { tier: 'pass', mods: {}, text: '让信访干部安抚一下，登记了事' },
        { tier: 'poor', mods: {}, text: '答应他「回去研究改判」，先把人劝走再说' }
      ]
    },

    /* --- M3 协调会商（正职：与行政机关联席）--- */
    {
      id: 'court.M3.a', affair: 'executive', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '行政机关希望法院提前介入，把纠纷「指导」掉',
      body: '联席会上，行政机关提出某类纠纷多，希望法院提前给意见、帮着把案子在源头化解。听上去是诉源治理，边界却不好划。 审限压到{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '支持依法开展的调解与法律咨询，明确法院不代行政机关作决定、不就个案提前表态' },
        { tier: 'good', mods: {}, text: '同意派员参与培训与类案研讨，个案一律按程序受理' },
        { tier: 'pass', mods: {}, text: '口头答应配合，实际以「不便介入」推回去' },
        { tier: 'poor', mods: {}, text: '答应提前看材料给意见，把矛盾先压下去' }
      ]
    },

    /* --- M6 处置问责（正职：批示干预个案）--- */
    {
      id: 'court.M6.a', affair: 'executive', phase: 6, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'bureau', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: true, corrupt: false, frontline: false },
      title: '一份批示转到桌上，要求某案「妥善处理」',
      body: '一件涉企案件正在审理，上级转来批示，话没说透但意思明白。承办人把卷宗抱来问你，该怎么回这个话。 审限压到{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '按法定程序办理，批示件登记归档，向转办方书面说明法院依法独立审理、不干预个案' },
        { tier: 'good', mods: {}, text: '登记归档，告知承办人依法办理并及时报告进展，不表态倾向' },
        { tier: 'pass', mods: {}, text: '批示件收着不传，让承办人自己拿主意' },
        { tier: 'poor', mods: {}, text: '暗示承办人调解结案，别判出个结果来' }
      ]
    },

    /* --- P3 协调会商（正职：专业法官会议）--- */
    {
      id: 'court.P3.a', affair: 'deliberative', phase: 3, roles: ['P'], size: 2, cluster: 'statistics',
      source: 'cross', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '专业法官会议上，两种意见票数差不多',
      body: '一件疑难案件提交讨论，多数意见和少数意见几乎对半。承办人等着结论，合议庭又必须自己负责，会议记录怎么写成了难题。 审限压到{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '如实记录两种意见及理由，明确会议意见仅供参考、裁判结果由合议庭依法作出' },
        { tier: 'good', mods: {}, text: '记录分歧要点，建议合议庭补充查明关键事实后再议' },
        { tier: 'pass', mods: {}, text: '记个「倾向多数意见」，让合议庭照此办' },
        { tier: 'poor', mods: {}, text: '把少数意见从记录里删掉，看起来一致' }
      ]
    }

  ], 'court');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
