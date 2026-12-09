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
      body: '一段「{place}老师课堂扇学生耳光」的视频在家长群转开，{cnt}个群都炸了。教育局查监控说没这回事，视频是换脸合成的，可辟谣贴发出去没人信，原视频还在涨。平台投诉通道走不走、话术怎么写，先拿个章程。',
      slots: { place: { kind: 'place' }, cnt: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟核验合成视频并联动澄清：请有权技术部门鉴别，向平台提交证据依规处置，教育部门发布可核实时间线，依法处理造假线索；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟集中平台标注与家长群澄清：先用核实监控推动平台提示和群内说明，源头追查另行开展，接受追责晚于澄清；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报送视频核查请示：固定传播范围与教育局说明，请值班负责人确定技术核查与发布口径；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "扩大删封到全部质疑评论：不区分合理疑问与违法内容，把辟谣下的批评全封掉" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐项实测整改并建议账号整合：逐账号逐链接实测留截图，不达标的退回重整，同时建议把没人维护的小账号并入主账号，报台账附实测清单；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批验收保留有效服务：能通过的链接先销号，失败项退回限期整改，接受台账暂时不全部完成；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请复核整改报告：附断链截图与单位自报差异，申请负责人审查后确认验收栏；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "伪造正常页面截图：让{dept}把报错图修成正常页面，虚报已核验" }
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
      slots: { days: { kind: 'soon' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟按回访重算真实闭环率：按回访和二次来访数据重算闭环率，虚报单位单列通报，「程序办结未解决」另设一栏，据实上报附核查方法；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟单列程序办结与实质解决：保留合法办结统计，同时另报回访未解决件，接受指标不再统一好看；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟报请复核闭环口径：提交抽访证据与单位报数，请统计负责人审定修正方式后录数；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "制造通话记录冒充解决：只补打电话截图，不处理诉求却将未解决件标为闭环" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实上报安全事件并联动处置：该报就报：按预案向公安和上级网信报备，事件定级按实际影响算，考核可申诉但隐瞒没得商量，同步全县医疗系统查同类漏洞" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "恢复服务再分项整改：依法同步报告并保存证据，保障挂号替代通道，高风险漏洞先补，接受全面检查分期完成" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "移交事件定级审查：提交停摆时长与影响，报公安和上级网信依程序核定，不自行写成普通故障" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "隐瞒勒索事件保护考核：私下付钱解密并写系统维护，阻断应有上报与调查" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "明确最小采集与替代通道要求：发清单式提示：人脸采集须明示告知、提供刷卡等替代方式、存储和访问责任到主体，责令物业限期补方案，逾期联合住建查处并公布" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "保留自愿刷脸并增设刷卡：先落实替代方式与告知，存储责任逐项整改，接受物业维护两套通道的成本" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "转交人脸采集投诉审查：固定告知缺失与无替代通道事实，请住建及有权部门依法核定处置" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "污名化投诉业主：帮物业编造政策强制刷脸说法，在群内打压合法隐私质疑" }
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
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法查处并建立核实渠道：定「违法必罚、守法给路」：该案依法处理并公示，同步开沟通会把涉拆迁、政策类信息的核实渠道和辟谣协作机制定下来，账号整改合规后正常经营" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分开处罚与整改扶持：本案依法处理，合规经营后允许继续参与公共信息服务，接受账号保持运营但不以合作抵处罚" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交违法定性审核：固定原帖和事实核查记录，报法制审核决定措施，不用粉丝数量先定罚度" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "改罚为提醒交换正面宣传：以发宣传内容为条件免去应有处罚，徇私放水" }
      ]
    }

  ]);

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
