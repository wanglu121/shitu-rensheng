/* ============================================================================
 * L5-content/lines/cyber-more3.js —— 网信线补写 8 张（基准批 4:1:1:2）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'cyber'。
 * 本批构成：own 4 / people 2 / cross 1 / bureau 1。
 * 本线味道：网上七秒钟，线下七天功；舆情退潮后，留在滩上的都是手续。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C5 要素与资金配置（own：政务网站巡检）--- */
    {
      id: 'cyber.C5.b', affair: 'supervisory', line: 'cyber', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: {},
      title: '政府网站季度巡检，{dept}的页面上还挂着五年前的政策',
      body: '季度巡检扫出{dept}网站十六个死链、三篇已废止文件仍挂在「办事指南」首位，还有一篇的领导姓名没更新。整改通知发了，回话说人手紧{days}内改。巡检通报要你签发。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '通报点名到单位到栏目，限{days}整改并复核销号，死链整改情况纳入年度考核台账' },
        { tier: 'good', mods: {}, text: '通报点单位不点人，限期整改，逾期下季通报加粗' },
        { tier: 'pass', mods: {}, text: '问题清单私下发给各家，通报里只写总体情况' },
        { tier: 'poor', mods: {}, text: '网站嘛能打开就行，这些陈年旧账不值得点名' }
      ]
    },

    /* --- D2 方案与部署（own：政务新媒体通报整改）--- */
    {
      id: 'cyber.D2.b', affair: 'supervisory', line: 'cyber', phase: 2, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '政务号“僵尸化”检查通报下来，关停还是激活你来定',
      body: '上级通报{dept}辖区{amount}个政务新媒体，半年更新不到三条的有九个，还有一个账号的留言区积压了{days}的咨询没人回。处置方案要你定：是压数量关停一批，还是定人定责激活?',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '“关停并转”一揽子方案：确无运营能力的注销，保留的定人定责并清空留言积压，结果报上级备案' },
        { tier: 'good', mods: {}, text: '九个僵尸号先关五个，留四个给年轻干部轮值激活' },
        { tier: 'pass', mods: {}, text: '发个通知要求“加强更新”，具体怎么办让他们自己报' },
        { tier: 'poor', mods: {}, text: '号多显得热闹，检查来了突击发几条就过关' }
      ]
    },

    /* --- D4 审批执行（own：数据出境评估材料）--- */
    {
      id: 'cyber.D4.i', affair: 'clerical', line: 'cyber', phase: 4, roles: ['D'], size: 1.0, cluster: 'tech',
      source: 'own', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '本地企业的数据出境评估报上来，字段表少了一页',
      body: '{dept}一家跨境电商申报数据出境安全评估，材料形式审查过关，可字段清单最后一页复印件缺角，恰恰是用户地址类字段那页。经办电话过去，企业法务说“不影响实质”，催着{days}内出受理意见。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '退回补正并明确“缺页不受理”，同步提示地址类字段属于重点评估项，让她按清单重报' },
        { tier: 'good', mods: {}, text: '电话约企业经办现场核验原件，确认无误后在复印件上签注后受理' },
        { tier: 'pass', mods: {}, text: '按现状受理，评估环节让专家再去把关' },
        { tier: 'poor', mods: {}, text: '少一角而已，让人补盖个章就算齐了' }
      ]
    },

    /* --- E5 要素与资金配置（own：关基等保测评）--- */
    {
      id: 'cyber.E5.a', affair: 'executive', line: 'cyber', phase: 5, roles: ['E'], size: 1.5, cluster: 'tech',
      source: 'own', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '关键信息基础设施等保测评报价差了{amount}，中标价低的那家资历浅',
      body: '政务云等保三级测评采购，两家机构投标：报价高的是老机构，测评师经验足；报价低{amount}的新机构资历浅但响应快。{dept}经办倾向低价中标，可去年邻市就有测评机构“走过场”被通报的前车之鉴。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '按评审办法综合打分定标，报价分设上限，测评师资质与案例分值拉开差距，评标记录全程留痕' },
        { tier: 'good', mods: {}, text: '低价中标但合同里写明整改复查条款，测评报告抽查复核' },
        { tier: 'pass', mods: {}, text: '谁价低用谁，程序合规就行' },
        { tier: 'poor', mods: {}, text: '跟熟的那家打招呼走个过场，报告好看就行' }
      ]
    },

    /* --- C1 动议酝酿（people：未成年人充值）--- */
    {
      id: 'cyber.C1.f', affair: 'supervisory', line: 'cyber', phase: 1, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '孩子拿老人手机充值{amount}，家长退款被平台踢皮球',
      body: '{person}家十岁的孩子用奶奶手机给手游充值{amount}，找平台客服，客服要“未成年人身份+充值时段+监护人关系”三样证明；证明凑齐了又说“无法证实是孩子操作”。家长把聊天记录发到网上，评论区已经有人教“怎么闹才退得多”。',
      slots: { person: { kind: 'person' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '约谈平台按未成年人保护条款先行全额退款，同类申诉口径一并规范，处理结果答复发帖家长' },
        { tier: 'good', mods: {}, text: '帮助家长完成申诉材料补齐，督办平台{days}内给出书面处理' },
        { tier: 'pass', mods: {}, text: '告知家长走消协调解或司法途径，登记备案' },
        { tier: 'poor', mods: {}, text: '充值自愿平台有协议，管不了企业的经营行为' }
      ]
    },

    /* --- D5 处置（people：直播带货虚假宣传）--- */
    {
      id: 'cyber.D5.j', affair: 'supervisory', line: 'cyber', phase: 5, roles: ['D'], size: 1.0, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '本地主播卖“产地直采”苹果，买家收到的箱子上是外省发货单',
      body: '{place}主播直播间喊了半个月“自家果园直采”，{amount}多个买家晒图：箱底发货单是外省的批发市场。评论区从质疑变成辱骂，有人@了网信和市监。主播辩称“合作果园直采”，拿不出协议。平台说管辖在注册地。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '固定直播录屏和订单证据，函商市场监管按虚假宣传立案，约谈主播公开回应并先行赔付' },
        { tier: 'good', mods: {}, text: '转市场监管查货源协议，网信同步监测舆情，要求主播暂停相关宣传' },
        { tier: 'pass', mods: {}, text: '线索转市监一家处理，网信只盯舆情别发酵' },
        { tier: 'poor', mods: {}, text: '帮主播把“合作果园”的说法圆过去，删删评论就算了' }
      ]
    },

    /* --- M3 跨部门协调（cross：网约车数据接口）--- */
    {
      id: 'cyber.M3.b', affair: 'executive', line: 'cyber', phase: 3, roles: ['M'], size: 1.5, cluster: 'statistics',
      source: 'cross', urgency: 2, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '网约车监管数据接口，交通要数据、平台说隐私、司机怕曝光',
      body: '交通局要接{dept}辖内网约车平台的订单与轨迹数据做合规监管，平台以“用户隐私”为由只肯给聚合统计；司机群里流传“跑了单数据就进信用档案”，三天退车{amount}辆。两家的技术方案都压在你桌上，要定接口的边界。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, text: '定“最小必要”字段清单并会签，明文字段脱敏、轨迹按需调取留痕，同步发文辟谣信用档案说法' },
        { tier: 'good', mods: {}, text: '先接聚合统计数据保监管底线，明细接口分步谈' },
        { tier: 'pass', mods: {}, text: '让两家技术团队自己对接，达成什么算什么' },
        { tier: 'poor', mods: {}, text: '数据就是权力，先全量接入再说，司机闹一闹就过去了' }
      ]
    },

    /* --- D1 动议酝酿（bureau：上级转办清单）--- */
    {
      id: 'cyber.D1.a', affair: 'clerical', line: 'cyber', phase: 1, roles: ['D'], size: 1.0, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '上级转办网络乱象清单，{amount}条线索{days}内报处置',
      body: '上级转来本地网络乱象线索{amount}条：标题党、摆拍卖惨、涉企黑稿混在一起，每条要“核查—定性—处置—反馈”四步留痕。有几条明显是外省服务器，管辖够不着；有几条一看就是同行互黑。{days}内要报处置台账。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按管辖与性质分类建账：本地的逐条处置，外地的函告有管辖权的属地说明，台账如实标注不凑数' },
        { tier: 'good', mods: {}, text: '能处置的先处置，够不着的在台账备注理由并建议移交' },
        { tier: 'pass', mods: {}, text: '统一回复“已核查，未发现违法情形”批量销号' },
        { tier: 'poor', mods: {}, text: '挑几条有账号的下架了事，台账好看就行' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
