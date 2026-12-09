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
            { tier: 'great', mods: {}, decide: 'accomplish', text: "拟据实核账并提出追缴整改：按真实供餐记录填报，换供问题依法补审查，虚报部分提出追缴与线索移交意见；将拟办意见报主管负责人审定" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批核清异常拨付：先确认已核实供餐款，虚报与换供疑点单列复核，接受台账分次补报；将拟办意见报主管负责人审定" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "拟上报差额待财务复核：附两套账与缺失凭证，请主管负责人审定处理口径；将拟办意见报主管负责人审定" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "改平供餐账隐瞒虚报：把用餐天数改到能匹配拨付数，掩盖套取营养资金" }
          ]
        },
        'D': { affair: 'executive', phase: 5, size: 0.5,
          title: '营养改善计划资金台账，两所学校的供餐台账对不上拨付数',
          body: '营养改善计划季度对账：{amount}的拨付数与两所学校供餐台账对不上，一所是中标企业换供没备案，一所是虚报了用餐天数。台账{days}内要报出，报实数还是抹平差额，得你拿主意。',
          slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "分类核定差额并依法追缴：把差额按换供未备案、虚报天数两类分开，定一个核实与追缴的口径，超出权限的报上去" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开追缴与换供审查：先追回查实虚报款，换供是否违约另行核验，接受处理分两条线" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交差额口径会审：将资金与供餐证据报业务会议，待审定再报处理结果" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "改平供餐账隐瞒虚报：把用餐天数改到能匹配拨付数，掩盖套取营养资金" }
          ]
        },
        'E': { affair: 'executive', phase: 5, size: 0.5,
          title: '营养改善计划资金台账，两所学校的供餐台账对不上拨付数',
          body: '营养改善计划季度对账：{amount}的拨付数与两所学校供餐台账对不上，一所是中标企业换供没备案，一所是虚报了用餐天数。台账{days}内要报出，报实数还是抹平差额，得你拿主意。',
          slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "协调两账核验并跟踪追缴：牵头核对拨付与供餐两套账，先锁定可核实的差额，追缴与补手续分头督办，缺口如实报" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "统筹有效供餐保障：依法停用异常结算口径，保证真实供餐按合同支付，历史差额另核，接受双线对账成本" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "上报专项资金差额审查：附未备案换供与虚报线索，请有权部门审定追缴责任" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "授意改账掩盖差额：要求学校照拨付数重填天数，虚报专项资金使用" }
          ]
        },
        'M': { affair: 'executive', phase: 5, size: 0.5,
          title: '营养改善计划资金台账，两所学校的供餐台账对不上拨付数',
          body: '营养改善计划季度对账：{amount}的拨付数与两所学校供餐台账对不上，一所是中标企业换供没备案，一所是虚报了用餐天数。台账{days}内要报出，报实数还是抹平差额，得你拿主意。',
          slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "确定实报与分类追缴口径：定口径并担责：按实填报、差额分类处置，追缴与问责依据写进办理意见，本机关对数据真实性负责" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "实行供餐与追责分线办理：保障学生正常用餐，差额依法追缴、责任另查，接受问责结果较晚" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交专项资金问题集体审议：附真实账册和差额，待有权会议审定处理方案" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "压下虚报统一改账：为保机关数据面子，让学校补造与拨付一致的台账" }
          ]
        },
        'P': { affair: 'supervisory', phase: 3, size: 0.5,
          title: '营养改善计划资金台账，两所学校的供餐台账对不上拨付数',
          body: '营养改善计划季度对账：{amount}的拨付数与两所学校供餐台账对不上，一所是中标企业换供没备案，一所是虚报了用餐天数。台账{days}内要报出，报实数还是抹平差额，得你拿主意。',
          slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
          opts: [
            { tier: 'great', mods: {}, decide: 'accomplish', text: "将资金真实性纳入监督并跟踪整改：把专项资金台账真实性作为监督议题，要求按实核对并跟踪整改，不替部门处置个案" },
            { tier: 'good', mods: {}, decide: 'tradeoff', text: "聚焦虚报线索开展重点监督：先督促有权部门查清营养资金异常，换供管理作为制度整改跟进，接受监督范围分期展开" },
            { tier: 'pass', mods: {}, decide: 'procedural', text: "提交资金真实性监督议题：把异常事实交有关部门依法查处，待办理反馈后评价整改" },
            { tier: 'poor', mods: {}, decide: 'improper', text: "包庇虚报要求数据好看：以考核为由让部门抹平供餐差额，不再追查资金去向" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按查实问题依法限期整改：消防与教师资格分别列明法定要求，招生限制依权限与裁量审查，不因生源规模豁免" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分层整改保障在校生：消防危险先处置，教师资格按依法可适用期限补齐，接受招生计划与整改分步调整" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交年检不合格处置审核：附三校事实与招生影响，待法制或上级审定措施后实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改年检表照顾生源大户：把教师资质缺口删掉，让不合格学校虚假过关" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "核实照片造假并依规则处理：查原始活动记录和责任人说明，查实虚假申报后按评审规则取消资格并留诚信记录" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "退回争议材料专项复核：先暂停两份申报，核清照片来源与各人责任，接受评审结论延后" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交评审疑点审核：附同照片和时间冲突，请评审组织审定造假责任，不自行放行" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "袒护乡村骨干放过造假：明知材料失实仍留评审资格，把进城机会当免责理由" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "据实自评并提出补齐规划：按实数报并附差距台账与两年补齐规划，主动申请纳入省厅整建制帮扶名单" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按真实差距分期申报：先完善已具备条件项，未达标项申请后续评估，接受今年不争取通过" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定未达标整改时序：提交体育面积与轮岗实数，等待省厅确认帮扶或延期安排" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改丈量口径伪造达标：把不符合统计条件的场地计入面积，骗督导通过" }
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
        { tier: 'great', mods: {}, attr: { net: 0.5 }, decide: 'accomplish', text: "协同错峰停车与护学分流：拿「分流+共治」整体方案：错峰与临时停车区同步落地，公安设护学岗，家长志愿队排班，联席会定了就发文" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "实施错峰与护学岗：暂不新建停车区，组织家长分批接送，以时间安排成本换取较少设施投入" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交接送交通方案联席审议：附两家函与拥堵风险，待职责分工审定后实施" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推给公安拒绝学校配合：不调整接送组织，把校门口风险全说成路权责任" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按空额规则调剂并限时回复：当面向家长解释学位核定规则，符合条件的按序调剂到有空额学校并书面告知，压件{days}内逐件清理回复；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟扩大周边学校调剂范围：先为愿接受较远学校的家庭安排学位，保留其他件按序等待，接受通学距离增加；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交学位紧张件审查：核实空额与申请顺序，报主管负责人审定调剂安排后书面答复；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "让家长自己跑关系找学位：不核真实空额也不按序调剂，把正规申请变成私下请托" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按欺凌规程调查并保障受害学生：核实视频、伤情与责任，依查实情况组织处理和心理支持，不把家长发帖作为处置条件" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保护受害学生再分案查责：安排返校安全和心理支持，施害责任与学校失职依法另核，接受结论分期公布" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交欺凌线索正式调查：附视频与验伤单，要求学校按规定报送认定材料，局内待核不先定性" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "将欺凌说成玩笑压家长：明知掌掴与缺课仍要求班主任劝家长别追究" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
