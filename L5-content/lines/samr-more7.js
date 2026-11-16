/* ============================================================================
 * L5-content/lines/samr-more7.js —— 市场监管线补写 11 张（基准批 4:1:1:2，21→32 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'samr'。
 * 本批构成：own 5 / bureau 1 / cross 2 / people 3。
 * 本线味道：秤上有星，锅里有油，电梯里站着人——监管的手，得伸得到这三处。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：电梯定检台账）--- */
    {
      id: 'samr.C1.e', affair: 'supervisory', line: 'samr', phase: 1, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '电梯定检台账，{amount}台「带病运行」过了个检',
      body: '电梯定检台账复核：{amount}台电梯检验报告「合格」，可维保记录里同一批维保签字出自同一支笔。{place}小区物业还欠着维保费。台账{days}内要出复核意见。',
      slots: { amount: { kind: 'count' }, place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按台账启动监督抽查复检，代签维保单位立案查处，欠费小区电梯列入重点监管并函告住建联动' },
        { tier: 'good', mods: {}, text: '疑点电梯逐台复检，维保单位约谈' },
        { tier: 'pass', mods: {}, text: '检验报告是特检机构出的，以报告为准' },
        { tier: 'poor', mods: {}, text: '电梯天天都在用，没出事就是没病' }
      ]
    },

    /* --- C5 要素与资金配置（own：食品抽检经费台账）--- */
    {
      id: 'samr.C5.c', affair: 'clerical', line: 'samr', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '抽检经费台账，{amount}批次压着「机构不肯降价」',
      body: '年度食品抽检{amount}批次的招标卡住：唯一有资质的检测机构报价超预算三成，撂话「爱检不检」。经费台账{days}内要定采购方案，拖下去全年任务泡汤。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '拆分标包引入竞争并向上级申请资质机构名录支持，高风险品类保量足额，一般品类调整频次并公示调整理由' },
        { tier: 'good', mods: {}, text: '按预算砍一般品类保重点品类，先签再谈价' },
        { tier: 'pass', mods: {}, text: '按机构报价追加预算申请，批不批再说' },
        { tier: 'poor', mods: {}, text: '让这家机构把台账「配合」着做完，数据好看' }
      ]
    },

    /* --- D4 审批执行（own：企业信用修复审批）--- */
    {
      id: 'samr.D4.c', affair: 'executive', line: 'samr', phase: 4, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '信用修复申请，{person}的公司罚单还差{amount}没缴',
      body: '{person}的公司申请信用修复，罚单尾款{amount}滞纳金比本金还多，公司说「资金链断了缓一缓」。修复通过就能参与政府项目投标。批不批，{days}内要答复。',
      slots: { person: { kind: 'person' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按修复规则执行：罚款未缴清不予修复并书面告知，附分期缴纳罚款的申请指引，别堵合法救济的门' },
        { tier: 'good', mods: {}, text: '同意分期缴纳后受理修复申请' },
        { tier: 'pass', mods: {}, text: '先收件不表态，让经办慢慢审' },
        { tier: 'poor', mods: {}, text: '认识的人打招呼了，尾款记账上先批了' }
      ]
    },

    /* --- D5 处置（own：食品案件处罚裁量）--- */
    {
      id: 'samr.D5.c', affair: 'clerical', line: 'samr', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '老字号卖过期酱菜案值{amount}，「首违不罚」适用吗',
      body: '{place}老字号售卖过期酱菜案值{amount}，货值小、是初犯、主动下架。处罚裁量会两派：一派按「首违不罚」教育了事，一派说食品安全没有小事。裁量意见{days}内要出。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '依法裁量并说理：符合首违条件从轻但非不罚，责令整改+小额罚款+公开承诺，裁量理由全程留痕可复核' },
        { tier: 'good', mods: {}, text: '从轻处罚并限期整改，台账记入首违' },
        { tier: 'pass', mods: {}, text: '口头警告了事，毕竟卖了三十年' },
        { tier: 'poor', mods: {}, text: '顶格罚，杀鸡儆猴立威要紧' }
      ]
    },

    /* --- M6 处置问责（own：特种设备隐患挂牌督办）--- */
    {
      id: 'samr.M6.c', affair: 'supervisory', line: 'samr', phase: 6, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 1, priority: 0, decay: 2, scope: 'internal',
      flags: {},
      title: '游乐设施隐患第三次复查没过，{dept}催着「给条活路」',
      body: '{place}游乐场大型设施隐患{days}前责令停用，复查两次没过，经营者托人传话「停一天亏一天，给条活路」。检验记录显示维保长期缺项。解封、继续封、还是封加罚，要你拍板。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '不复查合格坚决不解封：维保缺项立案处罚，限期整改并逐项复验，整改期间协助其申请停业损失评估走保险' },
        { tier: 'good', mods: {}, text: '维持查封，{days}内复验，合格一台解一台' },
        { tier: 'pass', mods: {}, text: '让他签个安全承诺书先开业一部分' },
        { tier: 'poor', mods: {}, text: '查封到期自动解封，检验报告补一份' }
      ]
    },

    /* --- E2 方案与部署（bureau：年报与双随机数据报送）--- */
    {
      id: 'samr.E2.b', affair: 'executive', line: 'samr', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '省局双随机数据核查{days}后到，抽查台账是「纸上随机」',
      body: '省局{days}后核查双随机执行情况，自查发现辖区抽查对象名单三年没更新过——注销企业还在被「随机」抽中。核查方案与整改台账{days}内要报。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '据实报告并立即重抽：名单与登记库实时同步，重新生成的抽查记录全部附检查影像，问题原因说明到人' },
        { tier: 'good', mods: {}, text: '先更新名单重抽一轮，台账重做' },
        { tier: 'pass', mods: {}, text: '把台账的日期改到最近一季' },
        { tier: 'poor', mods: {}, text: '抽查本来就是为了留痕，改改应付过去' }
      ]
    },

    /* --- M3 跨部门协调（cross：校园周边食品安全）--- */
    {
      id: 'samr.M3.c', affair: 'executive', line: 'samr', phase: 3, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '校园门口的「五毛零食」，三家都说不归自己管',
      body: '{place}小学门口流动摊贩卖三无零食，家长举报到三家：市监说无证摊贩归城管，城管说食品问题归市监，学校说校门外管不了。{days}内三方要给家长一个答复，联席会你牵头。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '定「定点定时+一摊一档」共治方案：城管管秩序、市监管食品、学校管放学时段巡查，抽检结果进校门公示' },
        { tier: 'good', mods: {}, text: '联合执法先清一轮，长效机制限期建立' },
        { tier: 'pass', mods: {}, text: '函告两家各按职责办，家长那边拖一拖' },
        { tier: 'poor', mods: {}, text: '五毛钱的东西吃不死人，别小题大做' }
      ]
    },

    /* --- M5 要素与资金配置（cross：农村假冒伪劣联合行动）--- */
    {
      id: 'samr.M5.c', affair: 'executive', line: 'samr', phase: 5, roles: ['M'], size: 1.5, cluster: 'agri_water',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '农村假冒伪劣食品专项经费{amount}，{dept}想「搭车刷标语」',
      body: '农村假冒伪劣食品专项经费{amount}，{dept}申请拿一半「配套做宣传」——实际是想刷自己的横幅。专项要抽检、要下乡、要办案，钱花在标语上就空转了。分配方案要你定。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '经费按「抽检为主、办案为要」分配：宣传只留小比例并要求绑定具体抽检公告，拒绝搭车项目书面说明理由' },
        { tier: 'good', mods: {}, text: '抽检占大头，宣传经费单列限额审批' },
        { tier: 'pass', mods: {}, text: '各让一步，给{dept}留三成面子上好看' },
        { tier: 'poor', mods: {}, text: '会哭的孩子有奶吃，给{dept}一半换人情' }
      ]
    },

    /* --- C4 审批执行（people：餐饮后厨投诉）--- */
    {
      id: 'samr.C4.g', affair: 'supervisory', line: 'samr', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '{person}投诉外卖店后厨「老鼠爬过」，店里说「恶意差评」',
      body: '{person}点外卖吃出异物，拍到了后厨视频，店里反手举报他「恶意差评敲诈」。视频{days}内上了同城热搜。窗口今天两拨人都要答复，先查谁？',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '视频即查：突击检查后厨留痕，确有问题的立案并责令整改，涉敲诈部分同步核实，处置结果双线公开' },
        { tier: 'good', mods: {}, text: '先查后厨再评差评纠纷，两案分办' },
        { tier: 'pass', mods: {}, text: '让双方先自行协商，谈崩了再查' },
        { tier: 'poor', mods: {}, text: '热搜期间别添乱，等风头过了再查' }
      ]
    },

    /* --- D5 处置（people：预付卡跑路）--- */
    {
      id: 'samr.D5.f', affair: 'supervisory', line: 'samr', phase: 5, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 0, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '健身房卷款跑路，{amount}人手里的卡成了废纸',
      body: '{place}健身房一夜清空，{amount}名会员的预付卡作废，单笔最高{amount}。场地租金也欠着，老板失联。登记、追偿、移送的顺序，{days}内要定。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '当日立案核查资金流水，涉嫌合同诈骗的移送公安，会员损失登记造册，同步推动辖区预付费资金存管规则出台' },
        { tier: 'good', mods: {}, text: '登记造册+约谈关联方，追偿线索移交' },
        { tier: 'pass', mods: {}, text: '发消费提醒公告，让大家走法律途径' },
        { tier: 'poor', mods: {}, text: '跑路的年年有，登记个名单存档' }
      ]
    },

    /* --- M6 处置问责（people：电梯困人家属讨说法）--- */
    {
      id: 'samr.M6.d', affair: 'supervisory', line: 'samr', phase: 6, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { frontline: true },
      title: '电梯困人{days}后老人走了，家属抬着维保记录来局里',
      body: '{place}小区电梯困人{days}前有维保「合格」记录，可五方通话按了{days}没人应——{person}老人被抬出来时已不行了。家属把维保记录、监控刻成盘送到局里。调查与追责双线，要你盯。',
      slots: { place: { kind: 'place' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '立即成立调查组：维保真实性倒查、物业应急责任倒查、检验机构核查三线并进，结论依法公开，家属全程告知' },
        { tier: 'good', mods: {}, text: '调查组进驻，涉事单位先封存记录' },
        { tier: 'pass', mods: {}, text: '等特检机构的鉴定结论再说' },
        { tier: 'poor', mods: {}, text: '老人年纪大了本来就有病，让物业谈赔偿' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
