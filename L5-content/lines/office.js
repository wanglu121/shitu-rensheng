/* ============================================================================
 * L5-content/lines/office.js —— 条线「办公厅」（委员会办公厅／委员会常委会办公厅）
 * ----------------------------------------------------------------------------
 * 依据 P0317：办公厅为委员会常委会综合协调与日常运转中枢（主持办公、统筹督查督办、
 * 重要文稿服务），属委员会工作序列中的要职主干，核心度取核心档。
 *
 * 本线的味道：什么都没有，什么都要管。文稿、会务、督办、值班、接待，
 * 事事都要经手，事事都不在自己名下；出了成绩是别人的，出了纰漏第一个问办公厅。
 * 八张覆盖：C1 起草／C4 会务／C7 归档／D1 督办立规／D5 迎检／M3 协调僵局／
 * M6 接待超标处置／P3 议题把关。
 * 口径：正文不写具体数值，时限用 {days}，地点用 {place}。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'office',
    name: '办公厅',
    tier: '核心',
    depts: ['委员会办公厅', '委员会常委会办公厅'],
    clusters: ['office_affairs', 'archive', 'statistics'],
    note: '委员会综合服务口：重要文稿起草、专项督查督办、会议组织、综合协调与日常运转，权限不大而事务最杂'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：受命起草、摸底）--- */
    {
      id: 'office.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '领导明天的讲话稿，只给了一句提示',
      body: '分管丢下一句「就讲讲基层减负」，限{days}内出稿。翻出去年的存档，通篇是别的题目，手头一个能用的数都没有。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '先跑两个基层单位听原话，按问题、原因、办法搭架子，数据标出处，成稿送分管先过一遍' },
        { tier: 'good', mods: {}, text: '照往年框架搭起来，把减负这块换成今年的新提法，能找的数据先填上' },
        { tier: 'pass', mods: {}, text: '把去年的稿子改改年份和提法，先把明早的会应付过去' },
        { tier: 'poor', mods: {}, text: '从网上找一篇同类讲话稿，改个地名和人名报上去' }
      ]
    },

    /* --- C4 审批执行（科员：具体把会开出来）--- */
    {
      id: 'office.C4.a', affair: 'executive', phase: 4, roles: ['C'], size: 1, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '会议通知发下去，两家回执说时间撞了',
      body: '会议定在{place}，参会回执陆续上来，两家说同一时段另有上级的会。议程上他们都要发言，材料已经印好装袋了。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐个电话核冲突，能调议程顺序的调，实在来不了的改书面发言并留记录' },
        { tier: 'good', mods: {}, text: '把这两家的发言调到后半段，先跟他们通气，能赶就赶' },
        { tier: 'pass', mods: {}, text: '照原议程开，来不了的位子空着，材料放桌上' },
        { tier: 'poor', mods: {}, text: '把他们从议程里划掉，会照开，事后再说' }
      ]
    },

    /* --- C7 总结评估（科员：归档与留痕）--- */
    {
      id: 'office.C7.a', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'archive',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '密件和普通件混在一个柜子里，抽查抽到了',
      body: '档案室抽查，翻出一份该单独存放的文件夹在普通卷里。签收单上是你经手，登记本那一页缺了一行，限{days}内补正。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把近三年的签收登记逐页对一遍，错放归位、缺行补记并说明原因，限{days}内报档案室' },
        { tier: 'good', mods: {}, text: '先把翻出来的几份归位，登记本补齐，写一份自查说明' },
        { tier: 'pass', mods: {}, text: '把夹错的那份抽出来放回去，别的先不动' },
        { tier: 'poor', mods: {}, text: '跟档案室说这卷不是自己经手，让他们再查一遍' }
      ]
    },

    /* --- D1 动议酝酿（分管副职：给督办立规矩）--- */
    {
      id: 'office.D1.a', affair: 'supervisory', phase: 1, roles: ['D'], size: 1, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '督查事项越攒越多，谁都说自己那件最急',
      body: '督办台账一季度积了几十件，各科室报进展一律写「正在推进」。上级要一份销号情况，主任让你先定个规矩。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '按上级考核口径分档，明确办结标准和销号条件，超期的单列红榜，规则报主任审定后发各科室' },
        { tier: 'good', mods: {}, text: '先定三条硬杠：有时限、有结果、有回访，按这三条把台账清一遍' },
        { tier: 'pass', mods: {}, text: '让各科室自己报个完成时间，汇总成表报上去' },
        { tier: 'poor', mods: {}, text: '把台账里难办的几件先删掉，剩下的都好销号' }
      ]
    },

    /* --- D5 监督检查（分管副职：迎检与回头看）--- */
    {
      id: 'office.D5.a', affair: 'supervisory', phase: 5, roles: ['D'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '督查组回头看，上次报的整改只落了一半',
      body: '上轮督查提的意见，报上去说全部整改到位。这次回头看点了两个点位，现场还是老样子，组里已经拍照登记。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '把未落地的逐条列出，写清卡在哪、谁负责、什么时候完成，当面跟督查组说明，不遮掩' },
        { tier: 'good', mods: {}, text: '两个点位先应急处置，其余列时间表，另报一份补充说明' },
        { tier: 'pass', mods: {}, text: '把点位现场临时整理一下，说明材料补一补' },
        { tier: 'poor', mods: {}, text: '解释上次报的是「阶段性完成」，责任往下面推' }
      ]
    },

    /* --- M3 协调会商（正职：跨部门僵局）--- */
    {
      id: 'office.M3.a', affair: 'deliberative', phase: 3, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'cross', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '协调会上两家顶住，议题卡在谁牵头',
      body: '一件跨部门的事，两家都认自己该配合、不该牵头。会开到后半场，材料摊在桌上没人动，都在等你表态。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, text: '按法定职责判牵头单位，牵头边界和配合清单当场写进纪要，有异议的会后书面提' },
        { tier: 'good', mods: {}, text: '先指定一家牵头试行，明确配合单位的具体任务和时限，一个月后复盘' },
        { tier: 'pass', mods: {}, text: '让两家各自回去研究，下次会再议' },
        { tier: 'poor', mods: {}, attr: { net: -1 }, text: '谁也不定，让事情先在两家之间来回转' }
      ]
    },

    /* --- M6 处置问责（正职：接待超标被翻出来）--- */
    {
      id: 'office.M6.a', affair: 'executive', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 2, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '接待超标的账单被翻出来，有人求你压一下',
      body: '一份接待清单被审计抽查到，酒水和陪同人数都超了。经办人连夜来找你，说家里孩子还小，能不能内部处理。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '按接待管理规定如实认定，超支部分个人退赔，责任按程序处理，同时把接待审批流程补严' },
        { tier: 'good', mods: {}, text: '先把超支退赔到位，责任人作书面检查，情况报上级备案' },
        { tier: 'pass', mods: {}, text: '让经办人把钱补上，账做平，口头批评一次' },
        { tier: 'poor', mods: {}, text: '把清单抽出来还给他，说下不为例' }
      ]
    },

    /* --- P3 协调会商（委员会正职：上会议题把关）--- */
    {
      id: 'office.P3.a', affair: 'deliberative', phase: 3, roles: ['P'], size: 2, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '上会议题排了满满一页，程序齐的没几个',
      body: '离会议只剩{days}，报上来的议题排了满满一页，其中几项征求意见没走完，材料也没按格式来。办公室等你的排序意见。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「程序完备的先上、缺件的补完再上」排序，缺件议题当面通知起草单位，纪要写清缓议理由' },
        { tier: 'good', mods: {}, text: '程序齐的排前面，缺件的放最后，会上说明情况' },
        { tier: 'pass', mods: {}, text: '按报送顺序排，缺件的让他们在会上口头补充' },
        { tier: 'poor', mods: {}, text: '全都排上去，反正最后是集体研究，出事大家一起担' }
      ]
    }

  ], 'gov');
  /* 归属说明（m11677 核查）：本文件是「委员会办公厅」条线，但游戏里 post.sys 只有 gov/police，
   * 委员会系统不进岗位；且 deptprofiles.js:328 已把 office/policy 的内容统一并入 gov 线，
   * 所以模板必须注册到 'gov'，否则玩家永远抽不到这 8 张。条目 28 的覆盖由 gov 线共同承担。 */
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
