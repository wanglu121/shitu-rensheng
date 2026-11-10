/* ============================================================================
 * L5-content/lines/mca.js —— 条线「民政」
 * ----------------------------------------------------------------------------
 * 依据 P0294（民政：社会救助、社区治理、社会组织、养老服务、婚姻收养、
 *        慈善捐助、基层换届选举指导）＋ L0-config/deptprofiles.js 第 5 条。
 *
 * 本线的味道：事项碎、对象弱、责任重。
 *   ① 每一件都落在具体的人身上：低保户、独居老人、来补证的老两口、
 *      住在未备案养老院里的那些老人。
 *   ② 钱不多但不能错，名单一错就是「错保」「漏保」，村里都看得见。
 *   ③ 上级要的是台账和时限，群众要的是当场一个说法，两头都在窗口排队。
 *
 * 8 张：C1／C4／C7（科员）＋ D4／D6（分管）＋ M3／M5（正职）＋ E5（常务）。
 * 口径：金额用 {amount}、时限用 {days}，正文不写具体数字。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.defineLine({
    key: 'mca',
    name: '民政',
    tier: '重要',
    depts: ['民政局', '民政厅', '民政部'],
    clusters: ['livelihood', 'urban', 'office_affairs'],
    note: '民政口：救助名单、社区治理、养老与社会组织、婚姻收养与换届指导，事碎人弱，一件办错全村都知道'
  });

  ST.content.addTemplates([

    /* --- C1 动议酝酿（科员：先摸底，再回话）--- */
    {
      id: 'mca.C1.a', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '低保名单要复核，上面要一份入户记录',
      body: '上级要抽查低保对象的实际情况，主任让你先跑一趟{place}。名单上有几户，家里什么状况、有没有车、有没有人出去打工，都得当面问清，{days}内要回话。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按名单逐户进门，见人见物见房，务工、车辆、赡养情况都记在入户表上，签完字再回来' },
        { tier: 'good', mods: {}, text: '电话先问一遍，说不清的几家上门看，明显不符的先标出来' },
        { tier: 'pass', mods: {}, text: '照村里报上来的材料抄一遍，抽两户看看' },
        { tier: 'poor', mods: {}, text: '跟村干部通个电话问「有没有问题」，没问题的先报上去' }
      ]
    },

    /* --- C4 审批执行（科员：窗口具体办结）--- */
    {
      id: 'mca.C4.a', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '来补办结婚证的老两口，材料缺一份',
      body: '两位老人来补证，房产过户要用。当年的登记档案在{place}的老库里，一时翻不到；老人说都过了几十年，谁还记得那张纸。窗口后面还排着一串人。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '先查电子档案和婚姻登记信息库，实在查不到就调纸质卷，按规定出证明并启动老档案补扫' },
        { tier: 'good', mods: {}, text: '按告知承诺先补发，写明档案待核，给她一个领证时间' },
        { tier: 'pass', mods: {}, text: '让她回原籍开一份婚姻状况证明，齐了再来' },
        { tier: 'poor', mods: {}, text: '说系统里查不到、办不了，让她自己去想办法' }
      ]
    },

    /* --- C7 结果回写（科员：数字要能对上）--- */
    {
      id: 'mca.C7.a', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '低保边缘户和救助件数对不上，报表要报',
      body: '季度台账要报，{place}报上来的低保边缘户数和临时救助件数对不上，问下去说是有一批件在系统里没走完流程。{days}内要报，主任让你说明白哪边是对的。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把没走完流程的件逐笔列出来，做一张差异表随报表报，写明口径和进度' },
        { tier: 'good', mods: {}, text: '先按系统出数，把差异项在备注里说明' },
        { tier: 'pass', mods: {}, text: '按上季度的口径把数抹平，先报了再说' },
        { tier: 'poor', mods: {}, text: '把报表压着，等系统里的件走完了再报' }
      ]
    },

    /* --- D4 审批执行（分管：准入与条件）--- */
    {
      id: 'mca.D4.a', affair: 'service', phase: 4, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '养老机构的备案材料压着，床位已经住满了',
      body: '一家{org}办的养老院来备案，消防手续差一项，可院里已经住了不少老人，家属天天打电话来问。负责人说手续正在补、停不得；执法人员说没备案就不能营业。',
      slots: { org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, text: '按容缺备案先办，把消防补正期限、责任人和暂缓收住的房间写进告知书，同步抄告消防' },
        { tier: 'good', mods: {}, text: '先给临时备案，限制新增收住，补齐手续再换正式' },
        { tier: 'pass', mods: {}, text: '退回去让他们补齐再来，期间睁一只眼闭一只眼' },
        { tier: 'poor', mods: {}, text: '先压着不办，等他们自己把关系跑通' }
      ]
    },

    /* --- D6 监督问责（分管：群众举报）--- */
    {
      id: 'mca.D6.a', affair: 'service', phase: 6, roles: ['D'], size: 1.0, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '有人举报低保户家里买了车，村里都知道了',
      body: '举报信转到局里，说{place}一户低保对象家里有车、儿子在城里开店。核查的同志回来说车是亲戚的，可邻居的说法不一样。{days}内要回话，村里人都在看这事怎么办。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '调车辆登记、工商登记和入户记录逐项核，事实写进核查报告，该停保的停保并公示' },
        { tier: 'good', mods: {}, text: '先停保复核，核查结果在村里公示，接受监督' },
        { tier: 'pass', mods: {}, text: '让乡镇再核一遍，报个结论上来' },
        { tier: 'poor', mods: {}, text: '回一句「查无实据」，把举报信归档了事' }
      ]
    },

    /* --- M3 决策拍板（正职：定方向、不替街道定人）--- */
    {
      id: 'mca.M3.a', affair: 'service', phase: 3, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'key', urgency: 0, priority: 2, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '社区换届的候选人名单，两个街道报的不一样',
      body: '换届在即，{place}两个社区报上来的候选人有争议：一个是干了多年的老主任、群众熟，一个是上面看好的年轻人。组织口把两种意见都摆给你了，会上等你开口。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '资格条件逐项核，定原则不定人，程序上的事交民政指导组，按选举规程重新报' },
        { tier: 'good', mods: {}, text: '把年龄、学历、群众测评的权重统一，让街道按程序重报' },
        { tier: 'pass', mods: {}, text: '让两个街道自己协调，报上来再议' },
        { tier: 'poor', mods: {}, text: '直接点名让老主任退、年轻人上，打个电话给街道' }
      ]
    },

    /* --- M5 要素与资金配置（正职：款物怎么分）--- */
    {
      id: 'mca.M5.a', affair: 'deliberative', phase: 5, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'key', urgency: 0, priority: 2, decay: 2,
      flags: { overreach: false, corrupt: true, frontline: false },
      title: '一笔捐赠款物怎么分，几家都打了招呼',
      body: '慈善会转来一批捐赠款物，折{amount}，指定用于困难群体。名单还没定，{person}就打来电话，说某个{place}的养老院条件差、能不能多给点。分配方案还在你桌上。',
      slots: { amount: { kind: 'money' }, person: { kind: 'person' }, place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '按捐赠人意向和困难程度排序，方案上会、公示，分配过程全程留痕' },
        { tier: 'good', mods: {}, text: '按{place}报的困难台账分，方案公示，打招呼的那家按标准给' },
        { tier: 'pass', mods: {}, text: '让慈善会自己定，局里只出个指导意见' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '给打招呼那家多分一点，理由写「特殊情况」，账上抹平' }
      ]
    },

    /* --- E5 要素与资金配置（常务：跨部门兜底）--- */
    {
      id: 'mca.E5.a', affair: 'executive', phase: 5, roles: ['E'], size: 1.5, cluster: 'livelihood',
      source: 'cross', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '救助站要腾地方，几个部门都不愿接',
      body: '寒潮要来，救助站的床位不够，得临时借用{place}一处闲置用房。房产权属在{dept}，改造的钱谁出、取暖设备谁配，几家在会上都往后退。街道说人已经到门口了。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '当场把三件事分清：房子由{dept}出、改造钱从救助经费列支、取暖设备从应急物资调，各签一份交办单' },
        { tier: 'good', mods: {}, text: '先把房借下来把人安置住，改造和设备的事边走边协调' },
        { tier: 'pass', mods: {}, text: '让街道先想办法找个地方，局里随后补手续' },
        { tier: 'poor', mods: {}, text: '说经费没有预算，让救助站自己挤一挤，把人往邻县送' }
      ]
    }

  ], 'mca');
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
