/* ============================================================================
 * L5-content/lines/cyber-more.js —— 网信线补充（薄条线加卡 6 张）
 * ----------------------------------------------------------------------------
 * 原文件 cyber.js 8 张打底（另有 spec-gap.js 的 cyber.C5.a）；本文件只
 * addTemplates，不再 defineLine。原库写过：自来水异物视频、举报本地号
 * 造谣、转办闭环率、关基检查不配合、个人信息整治、系统被攻击定责、
 * 抢购谣言封号、公安调数据手续；本批写——AI换脸视频闹到家长群、政务
 * 号断链整改、闭环率全是100%的排名、医院数据事件定性之争、小区人脸
 * 门禁、本地号去留的口径会。
 * 6 张：C×3（C1/C4/C7）、D×2（D4/D5）、M×1（M5）。id 从 .e 起排。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：AI 换脸视频处置）--- */
    {
      id: 'cyber.C1.e', affair: 'service', line: 'cyber', phase: 1, roles: ['C'], size: 0.5,
      cluster: 'culture',
      source: 'people', urgency: 2, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '家长群疯传的视频，脸是合成的',
      body: '一段「{place}老师课堂扇学生耳光」的视频在家长群转开，{days}个群都炸了。教育局查监控说没这回事，视频是换脸合成的，可辟谣贴发出去没人信，原视频还在涨。平台投诉通道走不走、话术怎么写，先拿个章程。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '请网安出合成鉴定，同步向平台举报下架，教育局发监控时间线对比辟谣，找到首发账号依法处置并公布进展' },
        { tier: 'good', mods: {}, text: '先走平台举报下架，教育局出面辟谣附监控截图，家长群逐个发澄清' },
        { tier: 'pass', mods: {}, text: '让教育局自己辟谣，网信发一句「不信谣不传谣」' },
        { tier: 'poor', mods: {}, text: '把辟谣贴下面带节奏的全删了封了，眼不见为净' }
      ]
    },

    /* --- C4 审批执行（科员：政务新媒体整改核验）--- */
    {
      id: 'cyber.C4.f', affair: 'clerical', line: 'cyber', phase: 4, roles: ['C'], size: 0.5,
      cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: {},
      title: '整改报告说账号都活了，点开还是断链',
      body: '上级季度抽查政务新媒体，点名{dept}三个账号长期不更新、服务链接点不开。{days}后要报整改台账，{dept}的报来得很快：已整改。你拿手机挨个试，两个链接还是报错，有一个账号发的头一条就是这次的通知。台账报送栏等你勾「已核验」。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐账号逐链接实测留截图，不达标的退回重整，同时建议把没人维护的小账号并入主账号，报台账附实测清单' },
        { tier: 'good', mods: {}, text: '测出不达标的退回，注明断链位置和截图，限期{days}再验' },
        { tier: 'pass', mods: {}, text: '挑能打开的账号算通过，剩下的备注「持续整改」' },
        { tier: 'poor', mods: {}, text: '让{dept}把报错页面截图P成正常的，台账先交上去' }
      ]
    },

    /* --- C7 结果回写（科员：闭环率报表复核）--- */
    {
      id: 'cyber.C7.g', affair: 'supervisory', line: 'cyber', phase: 7, roles: ['C'], size: 0.5,
      cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '全县闭环率月月100%，回访却有回不来的人',
      body: '网络举报和民意转办的年度报表，各地上报的办结闭环率清一色100%。你按台账回访了一批件，有人根本不知道自己的件「已办结」，还有同一诉求转了三轮还在原地。汇总表{days}后报省里，{dept}催着你录数。',
      slots: { days: { kind: 'days' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '按回访和二次来访数据重算闭环率，虚报单位单列通报，「程序办结未解决」另设一栏，据实上报附核查方法' },
        { tier: 'good', mods: {}, text: '把抽中有问题的件退回重办，报表标注抽查修正数和方法' },
        { tier: 'pass', mods: {}, text: '按上报数录，附一句「部分件抽访核实中」' },
        { tier: 'poor', mods: {}, text: '让各单位把没回访的件补打电话，通话记录截进系统，闭环率就齐了' }
      ]
    },

    /* --- D4 协调处置（分管：医院数据事件定性）--- */
    {
      id: 'cyber.D4.h', affair: 'executive', line: 'cyber', phase: 4, roles: ['D'], size: 1.0,
      cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 2, decay: 2, scope: 'internal',
      flags: {},
      title: '医院系统被加密，是否上报扯了三天',
      body: '{place}医院挂号系统被勒索软件加密停摆一天。补报材料摆在桌上：报，就是网络安全事件，全院年度考核要受影响；不报，说病毒已清除、影响就是「内部故障」。卫健讲体制内自查自纠，公安问要不要立案。三方电话都到你这里。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '该报就报：按预案向公安和上级网信报备，事件定级按实际影响算，考核可申诉但隐瞒没得商量，同步全县医疗系统查同类漏洞' },
        { tier: 'good', mods: {}, text: '要求医院如实补报并请公安介入，别替单位扛隐瞒的责任' },
        { tier: 'pass', mods: {}, text: '让医院写详细说明自己上报，你只留个电话记录' },
        { tier: 'poor', mods: {}, text: '医院交钱解密算了，写成「系统维护」，报上去大家都难看' }
      ]
    },

    /* --- D5 要素把关（分管：小区人脸门禁）--- */
    {
      id: 'cyber.D5.i', affair: 'supervisory', line: 'cyber', phase: 5, roles: ['D'], size: 1.0,
      cluster: 'statistics',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '小区刷脸上楼，业主问脸存在哪台机器',
      body: '{place}几个新交付小区门禁全靠人脸，没有替代通道。有人投诉到网上，问人脸照片存在哪、谁能查，物业答不出，说设备是开发商送的。集中投诉往上报的话，全县物业都得挨个查。{days}内要拿处置口径。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '发清单式提示：人脸采集须明示告知、提供刷卡等替代方式、存储和访问责任到主体，责令物业限期补方案，逾期联合住建查处并公布' },
        { tier: 'good', mods: {}, text: '约谈物业限期给出告知文本、替代通道和存储说明，书面回投诉人' },
        { tier: 'pass', mods: {}, text: '让物业发个「妥善保管」的公告，把投诉引导到住建' },
        { tier: 'poor', mods: {}, text: '教物业把投诉人说成「不懂政策」，群里带几句话就过去了' }
      ]
    },

    /* --- M5 全局统筹（正职：本地账号去留口径）--- */
    {
      id: 'cyber.M5.j', affair: 'supervisory', line: 'cyber', phase: 5, roles: ['M'], size: 1.0,
      cluster: 'culture',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '本地大V摊上事了，罚到什么程度定不下来',
      body: '{person}是县里粉丝最多的本地号，这次发了条「{place}要拆迁」被查处置。宣传部有人记得它帮忙辟过谣、带过农货；执法这边说造谣就得罚。开协调会，去留、罚到什么程度，两拨人都等你定调。',
      slots: { person: { kind: 'person' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '定「违法必罚、守法给路」：该案依法处理并公示，同步开沟通会把涉拆迁、政策类信息的核实渠道和辟谣协作机制定下来，账号整改合规后正常经营' },
        { tier: 'good', mods: {}, text: '依法处罚，同时约谈教育，给一条「转载官方来源为先」的整改路子' },
        { tier: 'pass', mods: {}, text: '罚是罚了别声张，私下让它以后「发东西先问一声」' },
        { tier: 'poor', mods: {}, text: '罚单改成「提醒告诫」，让它发几条正面内容将功补过' }
      ]
    }

  ]);

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
