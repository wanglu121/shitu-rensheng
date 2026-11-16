/* ============================================================================
 * L5-content/lines/edu-more7.js —— 教育线补写 7 张（基准批 4:1:1:2，25→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'edu'。
 * 本批构成：own 3 / bureau 1 / cross 1 / people 2。
 * 本线味道：课表排得再满，也堵不住一笔糊涂账——孩子的事，拖一天大一天。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C5 要素与资金配置（own：营养改善计划资金台账）--- */
    {
      id: 'edu.C5.c', affair: 'supervisory', line: 'edu', phase: 5, roles: ['C', 'D', 'E', 'M', 'P'], size: 0.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      /* 顶层 title/body 保留为 C 档原文：变体族生效时读变体，但模板校验器（checkmore7）
       * 与不识别变体的工具仍读顶层字段，缺了会被 String(undefined) 误判成英文残留。 */
      title: '营养改善计划资金台账，两所学校的供餐台账对不上拨付数',
      body: '营养改善计划季度对账：{amount}的拨付数与两所学校供餐台账对不上，一所是中标企业换供没备案，一所是虚报了用餐天数。台账{days}内要报出，报实数还是抹平差额，得你拿主意。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      /* 变体族（升官差异）：同一件营养餐对账，科员按实填报、分管定追缴口径、主官定口径并担责。 */
      variants: {
        'C': { affair: 'supervisory', phase: 5, size: 0.5,
          title: '营养改善计划资金台账，两所学校的供餐台账对不上拨付数',
          body: '营养改善计划季度对账：{amount}的拨付数与两所学校供餐台账对不上，一所是中标企业换供没备案，一所是虚报了用餐天数。台账{days}内要报出，报实数还是抹平差额，得你拿主意。',
          slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '按实填报并附差异说明，换供未备案的责令补手续、虚报天数的启动追缴与问责程序' },
            { tier: 'good', mods: {}, text: '先核清差额性质再报，虚报部分单独列示并附处理意见' },
            { tier: 'pass', mods: {}, text: '备注「结算差异、下季度冲抵」，按拨付数报出' },
            { tier: 'poor', mods: {}, text: '把供餐台账照着拨付数改平，反正没人一碗碗数' }
          ]
        },
        'D': { affair: 'executive', phase: 5, size: 0.5,
          title: '营养改善计划资金台账，两所学校的供餐台账对不上拨付数',
          body: '营养改善计划季度对账：{amount}的拨付数与两所学校供餐台账对不上，一所是中标企业换供没备案，一所是虚报了用餐天数。台账{days}内要报出，报实数还是抹平差额，得你拿主意。',
          slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '把差额按换供未备案、虚报天数两类分开，定一个核实与追缴的口径，超出权限的报上去' },
            { tier: 'good', mods: {}, text: '先核清差额性质再报，虚报部分单独列示并附处理意见' },
            { tier: 'pass', mods: {}, text: '备注「结算差异、下季度冲抵」，按拨付数报出' },
            { tier: 'poor', mods: {}, text: '把供餐台账照着拨付数改平，反正没人一碗碗数' }
          ]
        },
        'E': { affair: 'executive', phase: 5, size: 0.5,
          title: '营养改善计划资金台账，两所学校的供餐台账对不上拨付数',
          body: '营养改善计划季度对账：{amount}的拨付数与两所学校供餐台账对不上，一所是中标企业换供没备案，一所是虚报了用餐天数。台账{days}内要报出，报实数还是抹平差额，得你拿主意。',
          slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '牵头核对拨付与供餐两套账，先锁定可核实的差额，追缴与补手续分头督办，缺口如实报' },
            { tier: 'good', mods: {}, text: '先核清差额性质再报，虚报部分单独列示并附处理意见' },
            { tier: 'pass', mods: {}, text: '备注「结算差异、下季度冲抵」，按拨付数报出' },
            { tier: 'poor', mods: {}, text: '把供餐台账照着拨付数改平，反正没人一碗碗数' }
          ]
        },
        'M': { affair: 'executive', phase: 5, size: 0.5,
          title: '营养改善计划资金台账，两所学校的供餐台账对不上拨付数',
          body: '营养改善计划季度对账：{amount}的拨付数与两所学校供餐台账对不上，一所是中标企业换供没备案，一所是虚报了用餐天数。台账{days}内要报出，报实数还是抹平差额，得你拿主意。',
          slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '定口径并担责：按实填报、差额分类处置，追缴与问责依据写进办理意见，本机关对数据真实性负责' },
            { tier: 'good', mods: {}, text: '先核清差额性质再报，虚报部分单独列示并附处理意见' },
            { tier: 'pass', mods: {}, text: '备注「结算差异、下季度冲抵」，按拨付数报出' },
            { tier: 'poor', mods: {}, text: '把供餐台账照着拨付数改平，反正没人一碗碗数' }
          ]
        },
        'P': { affair: 'supervisory', phase: 3, size: 0.5,
          title: '营养改善计划资金台账，两所学校的供餐台账对不上拨付数',
          body: '营养改善计划季度对账：{amount}的拨付数与两所学校供餐台账对不上，一所是中标企业换供没备案，一所是虚报了用餐天数。台账{days}内要报出，报实数还是抹平差额，得你拿主意。',
          slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, text: '把专项资金台账真实性作为监督议题，要求按实核对并跟踪整改，不替部门处置个案' },
            { tier: 'good', mods: {}, text: '先核清差额性质再报，虚报部分单独列示并附处理意见' },
            { tier: 'pass', mods: {}, text: '备注「结算差异、下季度冲抵」，按拨付数报出' },
            { tier: 'poor', mods: {}, text: '把供餐台账照着拨付数改平，反正没人一碗碗数' }
          ]
        }
      }
    },

    /* --- D2 方案与部署（own：民办学校年检处置）--- */
    {
      id: 'edu.D2.b', affair: 'executive', line: 'edu', phase: 2, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '民办学校年检三家不合格，一家是生源大户',
      body: '年检结果：三所民办学校不合格，两所是场地消防问题，一所是{place}的生源大户——教师资质缺口大，家长却认它的升学率。整改方案、招生计划核减还是网开一面，你要定调。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '一律限期整改并核减下年度招生计划，教师缺口列出补齐时限，逾期不合格的依法停止招生并向社会公告' },
        { tier: 'good', mods: {}, text: '三所限期整改，生源大户的核减幅度从轻，附整改承诺' },
        { tier: 'pass', mods: {}, text: '年检结果内部通报，招生照旧，明年再看' },
        { tier: 'poor', mods: {}, text: '升学率是硬道理，年检表改几栏让它过关' }
      ]
    },

    /* --- D5 处置（own：职称评审材料疑点）--- */
    {
      id: 'edu.D5.c', affair: 'clerical', line: 'edu', phase: 5, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '职称评审材料抽查，两份公开课证明是同一张照片',
      body: '职称评审材料抽查发现两份「公开课证明」用的是同一张现场照片，拍摄时间却差了半年。其中一人是乡下骨干、就差这一评能调进城。处理意见{days}内要出。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '材料造假一票否决，两人本年度评审作废并记入诚信档案，评审组织流程同步补漏洞' },
        { tier: 'good', mods: {}, text: '两份材料退回重审，本人书面说明后再定' },
        { tier: 'pass', mods: {}, text: '照片是拍摄方的问题，让学校补个证明就算过' },
        { tier: 'poor', mods: {}, text: '乡下教师不容易，睁只眼闭只眼，评审季过了再说' }
      ]
    },

    /* --- E2 方案与部署（bureau：优质均衡督导数据报送）--- */
    {
      id: 'edu.E2.b', affair: 'executive', line: 'edu', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '省厅义务教育优质均衡督导，三组指标有两组够不上',
      body: '省厅部署优质均衡督导评估，{days}内报自评数据。三组指标里，「每百名学生拥有体育场馆面积」和「骨干教师交流轮岗比例」明显够不上。报实数可能今年过不了关，报美化数督导组一核就穿。分管要你拿方案。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按实数报并附差距台账与两年补齐规划，主动申请纳入省厅整建制帮扶名单' },
        { tier: 'good', mods: {}, text: '实数上报，够不上的指标注明客观原因和整改时序' },
        { tier: 'pass', mods: {}, text: '边缘指标按「基本达标」口径填，先过今年再说' },
        { tier: 'poor', mods: {}, text: '督导组来之前突击把场地丈量口径改一改，数字好看了就行' }
      ]
    },

    /* --- M3 跨部门协调（cross：校门口交通安全）--- */
    {
      id: 'edu.M3.b', affair: 'service', line: 'edu', phase: 3, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '校门口接送车把路堵死，公安说治标要靠学校错峰',
      body: '{place}实验小学门口早晚高峰堵成停车场，家长横穿马路险象环生。公安交通部门函复：路是你们的上学放学造成，建议学校错峰；学校回函：错峰了家长更骂。两份函都在你桌上，联席会要你先拿方案。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, text: '拿「分流+共治」整体方案：错峰与临时停车区同步落地，公安设护学岗，家长志愿队排班，联席会定了就发文' },
        { tier: 'good', mods: {}, text: '先推错峰与护学岗两项硬措施，家长工作分头去做' },
        { tier: 'pass', mods: {}, text: '把两份函转发两家，让他们再商量个意见上来' },
        { tier: 'poor', mods: {}, text: '路权是公安的事，学校只管上课，函退回去' }
      ]
    },

    /* --- C4 审批执行（people：转学插班窗口）--- */
    {
      id: 'edu.C4.c', affair: 'service', line: 'edu', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '转学插班窗口排长队，材料齐了学校说没学位',
      body: '秋季转学窗口开了，{person}带着齐全材料来办，窗口收了件，学校却回「学位已满」。家长在窗口急了：手续我们都符合，你们收了件又不办。类似件还压着{amount}件。',
      slots: { person: { kind: 'person' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '当面向家长解释学位核定规则，符合条件的按序调剂到有空额学校并书面告知，压件{days}内逐件清理回复' },
        { tier: 'good', mods: {}, text: '联系周边学校调剂学位，一周内给家长答复' },
        { tier: 'pass', mods: {}, text: '让家长等学校反馈，收件不承诺时限' },
        { tier: 'poor', mods: {}, text: '学位就是没有，让他们自己找关系去问' }
      ]
    },

    /* --- D6 处置问责（people：校园欺凌家长讨说法）--- */
    {
      id: 'edu.D6.b', affair: 'supervisory', line: 'edu', phase: 6, roles: ['D'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '学生被堵厕所掌掴视频流出，家长到局里讨说法',
      body: '{place}中学学生被堵厕所掌掴的视频在家长群传开，被打孩子两天没来上学。校方先说「同学间玩笑」，家长带着验伤单到局里：要么给说法，要么发到网上。事情已过{days}，越拖越烫手。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按学生欺凌处置规程立案认定，当面告知处理结果与心理疏导安排，学校分管负责人约谈问责，家长回访留痕' },
        { tier: 'good', mods: {}, text: '成立调查组进校，{days}内出认定结论并向双方家长通报' },
        { tier: 'pass', mods: {}, text: '让学校自行处理，局里等学校的报告' },
        { tier: 'poor', mods: {}, text: '孩子打架大人别掺和，让班主任去做被打家长工作' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
