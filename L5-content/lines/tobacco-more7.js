/* ============================================================================
 * L5-content/lines/tobacco-more7.js —— 烟草线补写 7 张（基准批 4:1:1:2，25→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'tobacco'。
 * 本批构成：own 3 / bureau 1 / cross 1 / people 2。
 * 本线味道：专卖的柜子是铁的，市场的水是活的——管得死，假货就活。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：卷烟物流扫码台账）--- */
    {
      id: 'tobacco.C1.f', affair: 'supervisory', line: 'tobacco', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '物流环节扫码台账，两车货的码段在系统里「重生」',
      body: '卷烟物流扫码台账月度核对：两车货的码段在三个月前已扫过一次，这回又出现在另一条配送线。要么是设备重读，要么有窜烟。核查意见{days}内要报。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按码段倒查两条线的分拣记录，调车载视频核实，确系窜烟的按流向管理规定立案' },
        { tier: 'good', mods: {}, text: '先核设备日志排除重读，存疑批次暂停配送待查' },
        { tier: 'pass', mods: {}, text: '备注「设备偶发异常」，按正常台账报出' },
        { tier: 'poor', mods: {}, text: '货没少就行，台账把那两行删了' }
      ]
    },

    /* --- C5 要素与资金配置（own：专卖许可延续窗口积压）--- */
    {
      id: 'tobacco.C5.c', affair: 'executive', line: 'tobacco', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 1, scope: 'external',
      flags: {},
      title: '专卖许可延续窗口积压{amount}件，证到期店就得关门',
      body: '延续办理积压{amount}件，最早的一件距许可证到期只剩{days}——证一过期店就断货。积压原因是新系统换库后历史证照调不出来。窗口要个说法。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '开辟到期件绿色通道按「先受理后补库」办理，系统问题上报并公开办理进度，到期前未办结的书面说明责任在机关' },
        { tier: 'good', mods: {}, text: '到期件优先人工调档先办，其余按序消化' },
        { tier: 'pass', mods: {}, text: '让申请人等系统修好，到时候自然快了' },
        { tier: 'poor', mods: {}, text: '让零售户自己想办法找关系插队办' }
      ]
    },

    /* --- D5 处置（own：假烟窝点案件定性）--- */
    {
      id: 'tobacco.D5.c', affair: 'executive', line: 'tobacco', phase: 5, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '城中村捣毁假烟窝点{amount}件，货主咬定「不知情」',
      body: '查获假烟{amount}件，案值不小。租客咬定替人代存不知情，可屋里搜出分装工具和记账本，账上记着三家零售店的代号。刑事移送还是行政处罚，定性意见{days}内要报。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按案值与工具达到刑事标准的口径移送公安，账本代号循线核三家零售户，全链条打掉' },
        { tier: 'good', mods: {}, text: '主案移送，三家零售户先按程序核查再定' },
        { tier: 'pass', mods: {}, text: '行政罚款了事，账本上的代号查不动就算了' },
        { tier: 'poor', mods: {}, text: '货收了罚点款，账本别写进卷宗，省得惹麻烦' }
      ]
    },

    /* --- E2 方案与部署（bureau：市场秩序专项部署）--- */
    {
      id: 'tobacco.E2.b', affair: 'executive', line: 'tobacco', phase: 2, roles: ['E'], size: 1.0, cluster: 'justice',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '省局市场秩序专项{days}后交叉互查，我们的人手还差一半',
      body: '省局部署卷烟市场秩序专项交叉互查，{days}后外市检查组进驻。辖区零售户{amount}家，稽查人手只够覆盖一半。迎检方案要你定：报实情要人，还是硬着头皮排班。',
      slots: { days: { kind: 'days' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '如实上报人手缺口并申请增援，自查按风险分级覆盖：高档场所全查、普通户抽样，不搞纸面覆盖' },
        { tier: 'good', mods: {}, text: '申请增援同时按风险分级先行自查，重点户先行' },
        { tier: 'pass', mods: {}, text: '按在岗人手排班，覆盖到哪算哪' },
        { tier: 'poor', mods: {}, text: '检查台账做厚一点，覆盖比例填好看些' }
      ]
    },

    /* --- M3 跨部门协调（cross：邮寄渠道假烟）--- */
    {
      id: 'tobacco.M3.b', affair: 'supervisory', line: 'tobacco', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '快递件里查出假烟{amount}条，寄递企业说「开箱验视难」',
      body: '情报倒查发现经寄递渠道流入假烟{amount}条。约谈{dept}，企业叫苦：逐件开箱验视成本高、客户流失。可台账显示同一寄件人三个月寄了{amount}单。数据共享和开箱查验的责任线怎么划，联席会等你拿方案。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '拿「数据共享+高风险件查验」方案：寄件大数据比对筛高风险单，寄递企业落地验视并留痕，公安同步介入立案' },
        { tier: 'good', mods: {}, text: '先与寄递企业建高危名单联合布控，一案一验' },
        { tier: 'pass', mods: {}, text: '把线索函告寄递行业主管部门，等他们回复' },
        { tier: 'poor', mods: {}, text: '寄件是人家商业行为，我们管好店堂就得了' }
      ]
    },

    /* --- C4 审批执行（people：零售户货源投诉）--- */
    {
      id: 'tobacco.C4.f', affair: 'service', line: 'tobacco', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 2, scope: 'external',
      flags: { frontline: true },
      title: '零售户投诉紧俏烟「都给了关系户」',
      body: '{person}的店在车站旁，客流量大，紧俏货源却月月低于隔壁同类店。他查了公开的货源投放政策后来局里问：同一档位，为何差别投放？窗口答不上来，他又去了信访口。',
      slots: { person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '调取投放规则与执行记录当面答复，确有偏差的当月纠偏，投放规则在辖区公示接受监督' },
        { tier: 'good', mods: {}, text: '核对后如实说明政策口径，下月按规则调整' },
        { tier: 'pass', mods: {}, text: '答复「按系统算法投放」，让他理解一下' },
        { tier: 'poor', mods: {}, text: '私下给他调一档平息，别声张' }
      ]
    },

    /* --- D6 处置问责（people：取缔无证经营纠缠）--- */
    {
      id: 'tobacco.D6.b', affair: 'service', line: 'tobacco', phase: 6, roles: ['D'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '取缔无证烟摊，摊主一家老小住进了店不肯走',
      body: '{place}的无证烟摊依法取缔，摊主一家搬进铺子里吃住，扬言「要饭也要在这条街要」。周边持证户联名投诉他抢生意，可他家确实困难、罚没款也交不出。处置意见{days}内要定。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '依法处置不变，同步启动困难帮扶：联系民政与就业部门核情，符合条件的协助申请救助与公益岗位，处置全程留痕' },
        { tier: 'good', mods: {}, text: '限期清场，缓交罚没款，帮其申请正规办证' },
        { tier: 'pass', mods: {}, text: '暂缓执行，让村里先去做工作' },
        { tier: 'poor', mods: {}, text: '把货还给他先卖着，等风头过了再说' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
