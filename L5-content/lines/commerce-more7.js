/* ============================================================================
 * L5-content/lines/commerce-more7.js —— 商务线补写 15 张（基准批 4:1:1:2，17→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'commerce'。
 * 本批构成：own 7 / bureau 2 / cross 2 / people 4。
 * 本线味道：商引人来，市因信聚——把客商吓跑一句话，请回来要跑一年。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：促消费资金台账）--- */
    {
      id: 'commerce.C1.f', affair: 'clerical', line: 'commerce', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '促消费资金台账，{amount}的补贴「发完了效果没影」',
      body: '促消费资金台账：{amount}补贴发放完毕，可核销率、拉动率两项评估指标一片空白——券是发出去了，商家说「没见着客人」。评估报告{days}内要出。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「核销率+带动交易额」实评并公示，效果差的品类不再续发，评估方法与商家反馈原样上报' },
        { tier: 'good', mods: {}, text: '抽样商家回访问效果，报告据实写' },
        { tier: 'pass', mods: {}, text: '按发放量写「成效显著」' },
        { tier: 'poor', mods: {}, text: '评估表让商户「配合」填好就行' }
      ]
    },

    /* --- C5 要素与资金配置（own：外贸补贴拨付台账）--- */
    {
      id: 'commerce.C5.f', affair: 'executive', line: 'commerce', phase: 5, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '外贸补贴{amount}压着，{cnt}家企业的报关单「对不上货」',
      body: '外贸补贴拨付台账：{cnt}家企业申报材料的报关单与物流单对不上——有拼柜混报的，有同一票货两家重复申报的。{days}内要出拨付名单。',
      slots: { amount: { kind: 'money' }, cnt: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '疑点企业逐票核查再定名单：拼柜的拆分认定，重复申报的取消资格并追回已发部分，名单公示' },
        { tier: 'good', mods: {}, text: '合规企业先拨，疑点企业暂缓核查' },
        { tier: 'pass', mods: {}, text: '按申报数拨，海关那边不会细对' },
        { tier: 'poor', mods: {}, text: '都在申报说明关系硬，照单全发' }
      ]
    },

    /* --- D2 方案与部署（own：消费促进月部署）--- */
    {
      id: 'commerce.D2.e', affair: 'service', line: 'commerce', phase: 2, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '消费促进月方案，「满减大集」还是「真金白银」',
      body: '消费促进月方案两版：一版满减促销搭台唱戏热闹，一版直接发消费券但财政只想出{amount}。商圈嫌券「力度不够不来人」。方案{days}内要定稿。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「券+场景」组合：{amount}聚焦餐饮与民生品类定向发，配套以旧换新等真让利场景，效果评估与发放绑定，不搞纯剪彩式大集' },
        { tier: 'good', mods: {}, text: '券按预算发，商圈活动商户共担' },
        { tier: 'pass', mods: {}, text: '按满减促销版走，政府花小钱撑场面' },
        { tier: 'poor', mods: {}, text: '把去年的方案改个日期再用' }
      ]
    },

    /* --- D4 审批执行（own：外资项目落地服务）--- */
    {
      id: 'commerce.D4.e', affair: 'executive', line: 'commerce', phase: 4, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '外资项目落地卡在「用地指标」，{person}问「承诺还算不算」',
      body: '外资项目{amount}落地卡在用地指标，招商时承诺的「两个月供地」过了{days}。{person}拿着签约仪式的照片来问：承诺还算不算？部门之间函来函往{days}了。',
      slots: { person: { kind: 'person' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '与自然资源部门联合会诊：能调剂指标{days}内落地的给明确时间表，确有困难的主动协商调整选址方案，绝不拖着不答复' },
        { tier: 'good', mods: {}, text: '牵头开协调会，给投资方书面进度' },
        { tier: 'pass', mods: {}, text: '答复「正在积极协调」，再等等' },
        { tier: 'poor', mods: {}, text: '地是国土的事，让他自己找人问去' }
      ]
    },

    /* --- D5 处置（own：外商投诉处置）--- */
    {
      id: 'commerce.D5.g', affair: 'service', line: 'commerce', phase: 5, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '外商投诉「检查太频繁」，{person}说「一个月被查{cnt}次」',
      body: '外商{person}投诉：所属{place}的工厂一个月被{amount}个部门上门检查{cnt}次，正常生产被打断，扬言把扩产项目挪到邻市。检查台账一翻，各家的检查都「合规」。怎么办，{days}内要答复。',
      slots: { person: { kind: 'person' }, place: { kind: 'place' }, amount: { kind: 'count' }, cnt: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '牵头「综合查一次」改革：多部门检查合并计划一次进场，检查频次公示，既不放松监管也不重复打扰，处理结果书面答复{person}' },
        { tier: 'good', mods: {}, text: '约相关部门排联合检查计划' },
        { tier: 'pass', mods: {}, text: '解释「各部门依法履职」，让他理解' },
        { tier: 'poor', mods: {}, text: '外资企业也要守规矩，查是应该的' }
      ]
    },

    /* --- D6 处置问责（own：展会安全责任）--- */
    {
      id: 'commerce.D6.e', affair: 'supervisory', line: 'commerce', phase: 6, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 2, scope: 'external',
      flags: {},
      title: '展台坍塌{amount}人受伤，主办方说「搭台的是外包」',
      body: '促消费展会展台坍塌{amount}人受伤，主办方甩锅搭建外包，外包公司注册{days}不足、连资质都存疑。责任链条与后续展会门槛，{days}内要给各方交代。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '责任链条据实认定：主办方审查失职+外包无资质双线追责，展会搭建资质与结构验收列入本地办展前置条件并公示' },
        { tier: 'good', mods: {}, text: '先医疗救治与赔偿兜底，责任按程序认定' },
        { tier: 'pass', mods: {}, text: '让主办方与外包公司自行协商' },
        { tier: 'poor', mods: {}, text: '展会是政绩，受伤的事私下安抚别声张' }
      ]
    },

    /* --- M6 处置问责（own：专项资金绩效问责）--- */
    {
      id: 'commerce.M6.j', affair: 'executive', line: 'commerce', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '专项资金绩效评价{amount}打「低分」，科室不服要「解释空间」',
      body: '专项资金绩效评价{amount}得低分：资金趴账{days}、拉动为零。经办科室申请「考虑客观因素调档」。评价报告{days}内要报政府，调不调，要你定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '评价结论不调档：低分原因据实上报，资金收回或调整使用方向报政府决定，经办科室问题在内部会上说明' },
        { tier: 'good', mods: {}, text: '保留低分，附客观因素说明段' },
        { tier: 'pass', mods: {}, text: '调成中档，大家面子上过得去' },
        { tier: 'poor', mods: {}, text: '评价是自家人打的分，改改就是了' }
      ]
    },

    /* --- E2 方案与部署（bureau：省厅外贸数据报送）--- */
    {
      id: 'commerce.E2.c', affair: 'executive', line: 'commerce', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '省厅外贸月度调度，{amount}降幅「怎么写」成了难题',
      body: '省厅外贸调度会{days}后开，本地出口降幅{amount}排在全区末位。报实数要在会上作说明，改口径又怕被复核打回。数据与说明材料{days}内要报。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '实数上报并备好分析：降幅主因、企业订单变化、下一步稳外贸措施三段式说明，把「末位」变成「有底数的困难」' },
        { tier: 'good', mods: {}, text: '实数上报，说明材料从简' },
        { tier: 'pass', mods: {}, text: '把部分订单「调整」到下月报' },
        { tier: 'poor', mods: {}, text: '让企业配合「匀一匀」报关时间' }
      ]
    },

    /* --- E5 要素与资金配置（bureau：经开区考核迎检）--- */
    {
      id: 'commerce.E5.f', affair: 'executive', line: 'commerce', phase: 5, roles: ['E'], size: 1.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 2, decay: 0, scope: 'external',
      flags: {},
      title: '经开区考核迎检，{amount}的「空置厂房」要讲个故事',
      body: '上级交办经开区综合考核迎检：{amount}的空置厂房是硬伤，检查组要看「去化方案」。现编一套还是如实报现状与盘活计划，{days}内要定材料口径。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '如实报空置率并附真实盘活路径：已谈意向企业逐家列明、租金调整政策一并说明，宁可分数难看不编「已入驻」' },
        { tier: 'good', mods: {}, text: '空置如实报，盘活计划细化到季度' },
        { tier: 'pass', mods: {}, text: '材料里把空置厂房写成「在建配套」' },
        { tier: 'poor', mods: {}, text: '检查当天租几辆车「工人进场」摆样子' }
      ]
    },

    /* --- M3 跨部门协调（cross：直播电商治理）--- */
    {
      id: 'commerce.M3.h', affair: 'executive', line: 'commerce', phase: 3, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'cross', urgency: 0, priority: 2, decay: 0, scope: 'external',
      flags: {},
      title: '直播基地要挂牌，{dept}说「先立规矩再挂牌」',
      body: '本地直播电商基地拟挂牌，{dept}提醒：{amount}个入驻主播里刷单、虚假宣传的高发，出了事基地就是放大器。扶持政策与治理规则谁先走，联席会{days}内定。',
      slots: { amount: { kind: 'count' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「挂牌+承诺+黑白名单」同步落地：基地运营方承担首查责任，违规主播退出机制写进入驻协议，扶持资金与合规记录挂钩' },
        { tier: 'good', mods: {}, text: '先挂牌，治理规则{days}内出台' },
        { tier: 'pass', mods: {}, text: '先扶起来再说，出了事再管' },
        { tier: 'poor', mods: {}, text: '电商是新业态别管太死，挂牌照办' }
      ]
    },

    /* --- M5 要素与资金配置（cross：口岸物流衔接）--- */
    {
      id: 'commerce.M5.g', affair: 'executive', line: 'commerce', phase: 5, roles: ['M'], size: 1.5, cluster: 'transport',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '出口企业「压港」{days}，{dept}说「运力调度不归我们」',
      body: '出口旺季集装箱压港{days}，{dept}说场站运力调度不归自己管，交通说场站是企业行为。{amount}的货压在港口，违约金一天天涨。联席协调{days}内要出机制。',
      slots: { days: { kind: 'days' }, amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, text: '建立「外贸物流保畅专班」机制：压港信息直报、场站企业与交通运力联动调度，本次压港企业损失个案协调减免' },
        { tier: 'good', mods: {}, text: '先协调本次压港，机制文件随后' },
        { tier: 'pass', mods: {}, text: '发函两家各按职责「加强保障」' },
        { tier: 'poor', mods: {}, attr: { net: -0.5 }, text: '港口企业的事，企业自己协调去' }
      ]
    },

    /* --- C4 审批执行（people：企业咨询窗口）--- */
    {
      id: 'commerce.C4.h', affair: 'service', line: 'commerce', phase: 4, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '{person}办进出口资质，「跑{days}趟、听{amount}种说法」',
      body: '{person}的小厂想接外贸订单，办进出口资质跑了{days}趟：窗口说要备案、科室说要许可、热线说「网上就能办」——网上入口他找了{days}没找到。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '帮办代办一次办结：材料清单一次性书面告知，网上入口当面演示，{days}内办结并把同类事项办事指南挂网修订' },
        { tier: 'good', mods: {}, text: '一次性告知全部材料，专人跟进' },
        { tier: 'pass', mods: {}, text: '把办事指南打印给他自己照着办' },
        { tier: 'poor', mods: {}, text: '小厂做什么外贸，别折腾了' }
      ]
    },

    /* --- D5 处置（people：菜市场改造投诉）--- */
    {
      id: 'commerce.D5.h', affair: 'supervisory', line: 'commerce', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '菜市场「智慧化改造」后，{amount}户老摊主要被清退',
      body: '{place}菜市场智慧化改造后租金翻倍，{amount}户经营几十年的老摊主要被清退——改造补贴{amount}是政府出的，可补贴成了涨租理由。老人在办公室哭了：摊子就是饭碗。{days}内要答复。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「财政补贴的菜场不得变相涨租清退」约谈运营方：老摊主回迁优先、租金补贴直接抵扣，改造验收与摊主满意度挂钩' },
        { tier: 'good', mods: {}, text: '约谈运营方暂缓清退，补贴改直补摊主' },
        { tier: 'pass', mods: {}, text: '市场化行为，让摊主与运营方协商' },
        { tier: 'poor', mods: {}, text: '智慧化是趋势，跟不上就淘汰' }
      ]
    },

    /* --- M6 处置问责（people：消费券套现追责）--- */
    {
      id: 'commerce.M6.k', affair: 'service', line: 'commerce', phase: 6, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '消费券被「虚列交易」套走{amount}，实名举报到了纪委',
      body: '消费券被商家与内部人员合谋虚列交易套走{amount}，{person}实名举报并附交易流水截图——同一家店{days}内核销{amount}笔「整数交易」。追责与资金追回{days}内要动。',
      slots: { amount: { kind: 'count' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '数据比对+逐笔追缴+线索移送三步走：涉公职人员的报纪委，商家取消资格追回资金，风控规则（整数、同设备、同IP）当场加固' },
        { tier: 'good', mods: {}, text: '先冻结待发批次，疑点交易逐笔核' },
        { tier: 'pass', mods: {}, text: '下轮活动改规则，这次的算了' },
        { tier: 'poor', mods: {}, text: '内部人的事内部消化，别闹大' }
      ]
    },

    /* --- E3 跨部门协调（people：老字号街区诉求）--- */
    {
      id: 'commerce.E3.d', affair: 'service', line: 'commerce', phase: 3, roles: ['E'], size: 1.0, cluster: 'culture',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '老字号街区改造调研，{amount}户商户「要活路不要展馆」',
      body: '老字号街区改造调研会：方案里{amount}户商户的铺面要改成「文化展陈」，商户联名说「要活路不要展馆」——手艺传了几代，改完没地方经营。意见{days}内要报政府。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「前店后坊」保留经营业态报方案：展陈只占公共区域不占经营铺面，过渡期租金与回迁优先权书面承诺，商户代表参与方案评审' },
        { tier: 'good', mods: {}, text: '保留一半铺面，其余过渡安排' },
        { tier: 'pass', mods: {}, text: '按原方案报，商户安置「后续研究」' },
        { tier: 'poor', mods: {}, text: '改造是政府定的，商户服从大局' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
