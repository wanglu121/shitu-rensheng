/* ============================================================================
 * L5-content/lines/united-more5.js —— 统战线补写 14 张（基准批 4:1:1:2）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'united'。
 * 本批：own 7 / people 4 / cross 2 / bureau 1。16→30 条。
 * 本线味道：统战是把朋友搞得多多的——但政策一条是一条，感情归感情。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：党外代表人士政治安排台账）--- */
    {
      id: 'united.C1.e', affair: 'clerical', line: 'united', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '党外代表人士安排台账，{amount}个名额「定向」了三个',
      body: '换届前夕的政治安排台账，名单里{amount}个名额有三个被单位「定向推荐」，其中一人的政治面貌是「群众」——按规程党外人士安排应有身份依据。台账{days}内报部务会。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按政策口径退回三份定向推荐并书面说明依据要求，台账按合规名单上报，不替人圆场' },
        { tier: 'good', mods: {}, text: '先电话沟通推荐单位补依据，台账暂缓一日报送' },
        { tier: 'pass', mods: {}, text: '台账照报，身份问题让考察组自己把关' },
        { tier: 'poor', mods: {}, text: '都是领导打过招呼的，把面貌一栏改成党外' }
      ]
    },

    /* --- C4 审批执行（own：宗教场所财务监督）--- */
    {
      id: 'united.C4.e', affair: 'executive', line: 'united', phase: 4, roles: ['C'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '宗教场所财务监督，{place}功德箱收入没有账',
      body: '场所财务监督检查：{place}一处场所香火功德箱收入未入账，支出全凭负责人一支笔。教职人员内部已有怨言，有人放话「要往上反映」。检查记录怎么写，要你拿口径。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '如实记录并下达整改通知：建立财务账目与公开制度，设民主管理小组监督，限期建立后复查' },
        { tier: 'good', mods: {}, text: '下发整改通知并约定帮助建账，复查前不扩大知情范围' },
        { tier: 'pass', mods: {}, text: '宗教场所财务有传统做法，口头提醒即可' },
        { tier: 'poor', mods: {}, text: '钱是信众捐的又不进国库，别去碰这根线' }
      ]
    },

    /* --- C5 要素与资金配置（own：民族团结创建经费）--- */
    {
      id: 'united.C5.e', affair: 'service', line: 'united', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '创建经费分配，{amount}的示范点「升级改造」买的是LED屏',
      body: '民族团结进步示范点创建经费{amount}，某乡镇的支出明细里七成是LED显示屏和展板——群众文化活动没开展一场。票据齐全，验收材料要你签。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '验收不予通过：创建经费须用于群众可感可及的活动与服务，责令重新申报支出方案，已购设备转为文化活动使用' },
        { tier: 'good', mods: {}, text: '暂缓验收，要求补充文化活动开展情况后再报' },
        { tier: 'pass', mods: {}, text: '票据合规就验收，硬件也是创建的一部分' },
        { tier: 'poor', mods: {}, text: '迎接检查就是要展示，屏买都买了，签了' }
      ]
    },

    /* --- C7 归档检查（own：侨情普查归档）--- */
    {
      id: 'united.C7.b', affair: 'clerical', line: 'united', phase: 7, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '侨情普查数据归档，{amount}条联系方式是「村委会座机」',
      body: '侨情普查收尾，抽查发现{amount}条海外侨胞联系方式填的是村委会座机或空号——基层图省事应付填报。归档后这套数据要用十年。{days}内要定处理口径。',
      slots: { amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '退回重采：明确填报责任与抽查比例，归档前完成二次核实，数据质量纳入乡镇考核' },
        { tier: 'good', mods: {}, text: '抽查发现的问题条目退回补采，其余标注可信度分级归档' },
        { tier: 'pass', mods: {}, text: '普查数据大体可用，空号让村里慢慢更新' },
        { tier: 'poor', mods: {}, text: '归档归档，反正十年内没人真去打电话' }
      ]
    },

    /* --- D2 方案与部署（own：宗教场所安全检查方案）--- */
    {
      id: 'united.D2.b', affair: 'clerical', line: 'united', phase: 2, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '宗教场所安全检查方案，消防「一家查一家躲」',
      body: '宗教活动场所消防检查方案要过会：{dept}辖区{amount}处场所，多为老建筑木质结构。以往检查是「提前打招呼」，整改都是「纸面完成」。这次方案怎么定，宗教界代表人士盯着呢。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, text: '「四不两直」+帮助整改并行：不打招呼直插现场，问题清单当场反馈，财政划出整改补助引导资金，检查与帮扶两条线公布' },
        { tier: 'good', mods: {}, text: '抽查不打招呼，整改设缓冲期并给技术指导' },
        { tier: 'pass', mods: {}, text: '沿用惯例提前通知，场所配合度好效率高' },
        { tier: 'poor', mods: {}, text: '宗教问题敏感，安全检查点 到为止，别惹麻烦' }
      ]
    },

    /* --- D6 处置问责（own：民族资金违规追责）--- */
    {
      id: 'united.D6.b', affair: 'executive', line: 'united', phase: 6, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '少数民族发展资金{amount}被挪去修政府院子，乡里求「下不为例」',
      body: '审计移交：{place}把少数民族发展任务资金{amount}挪用于政府院落修缮，项目台账写的「文化广场」，实地是院内绿化。乡里解释「资金在账上转了一圈，广场明年真修」。处理意见要你出。',
      /* 2026-11-25 金额修复：挪用资金为巨额语义，显式走 govInvest 档（见 superv.P2.a 同口径） */
      slots: { place: { kind: 'place' }, amount: { kind: 'money', base: 'govInvest' } },
      opts: [
        { tier: 'great', mods: {}, text: '按虚报项目套取资金定性：追回资金、原项目限期真实实施，责任人员线索移送纪检监察，处理结果报上级备案' },
        { tier: 'good', mods: {}, text: '追回资金并责令文化广场限期开工，责任人诫勉建议一并提出' },
        { tier: 'pass', mods: {}, text: '资金回补就行，把台账改成「前期费用」' },
        { tier: 'poor', mods: {}, text: '乡里也不容易，审计那头打个招呼，内部消化' }
      ]
    },

    /* --- P6 处置问责（own：创建考核造假）--- */
    {
      id: 'united.P6.a', affair: 'service', line: 'united', phase: 6, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '创建迎检材料「注水」，{place}的群众访谈是被安排的',
      body: '示范创建迎检核查：{place}的材料里「群众满意度问卷」回收率百分百，实地走访却找不到问卷上的人；访谈对象是提前安排好的村干部亲戚。创建若通过，全市挂示例牌；若据实上报，{place}主要领导要担组织责任。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '据实上报核查情况：材料作废、重新创建，弄虚作假责任如实认定——牌子可以不要，诚信不能不要' },
        { tier: 'good', mods: {}, text: '暂缓上报，给{place}两个月重新做实群众工作再评估' },
        { tier: 'pass', mods: {}, text: '材料瑕疵写进备注，创建照报，实地的事睁只眼' },
        { tier: 'poor', mods: {}, text: '全市的牌子不能丢，问卷的事到此为止' }
      ]
    },

    /* --- D1 动议酝酿（people：用工歧视投诉）--- */
    {
      id: 'united.D1.a', affair: 'supervisory', line: 'united', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 1, scope: 'external',
      flags: {},
      title: '{person}投诉开发区企业「某某族不要」，企业说是口误',
      body: '{person}到{dept}反映：开发区一企业招聘公告写明限制某民族应聘，企业解释是「经办人口误，已改」。{person}问：改了公告，那已经错过的人怎么办?截图已经在他手机里存着，也在网络论坛发了。',
      slots: { person: { kind: 'person' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '约谈企业核实并责令公开更正致歉，涉事岗位重新组织报名，同步在开发区开展用工平等专项提示，处理结果答复发帖人' },
        { tier: 'good', mods: {}, text: '责令企业更正公告并书面检查，帮助{person}重新投递应聘' },
        { tier: 'pass', mods: {}, text: '企业已改正就不再追究，答复投诉人「已处理」' },
        { tier: 'poor', mods: {}, text: '让{person}去找人社的劳动监察，这不是统战的事' }
      ]
    },

    /* --- D5 处置（people：教职人员社保难）--- */
    {
      id: 'united.D5.b', affair: 'service', line: 'united', phase: 5, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '宗教教职人员社保参保卡在「无用人单位」，{person}跑了半年',
      body: '{person}是备案教职人员，年过五十想参保养老——人社说要有用人单位或灵活就业身份，场所不是法人、没有工资流水。同类情况全{dept}辖区有{amount}人。文件有政策，落地没接口。',
      slots: { person: { kind: 'person' }, dept: { kind: 'dept' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, text: '与人社专题会商，按「场所代缴+个人自付」打通参保路径，形成操作指引下发各场所，{person}的申请首办跟踪' },
        { tier: 'good', mods: {}, text: '个案先协调人社按灵活就业受理，面上的机制写报告请示' },
        { tier: 'pass', mods: {}, text: '政策有原则没细则，答复「等上级明确」' },
        { tier: 'poor', mods: {}, text: '宗教人员参保本来就特殊，不办最稳妥' }
      ]
    },

    /* --- M3 跨部门协调（people：侨胞祖坟迁移纠纷）--- */
    {
      id: 'united.M3.b', affair: 'service', line: 'united', phase: 3, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '项目施工挖到侨胞祖坟，海外来信加了@每一个人',
      body: '{place}市政项目施工波及一户海外侨胞三代祖坟，侨胞从海外来信并在乡友群@了多位领导，措辞激烈。民政说按殡葬法规迁葬，住建说工期不等人，{person}代表家族提出「原址保留」。三方会开了两次没结果。',
      slots: { place: { kind: 'place' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '定「尊重为先、程序到位」：与侨胞家族视频沟通道歉，提供原址保护论证或高规格迁葬安放两案选一，全程留痕并请侨联见证' },
        { tier: 'good', mods: {}, text: '先停工该点位，委托侨联出面协调家族代表再定' },
        { tier: 'pass', mods: {}, text: '按殡葬法规公告迁葬，海外意见转交民政处理' },
        { tier: 'poor', mods: {}, text: '施工进度要紧，坟迁了赔点钱，海外的人回不来' }
      ]
    },

    /* --- P3 审议部署（people：民族乡项目安排）--- */
    {
      id: 'united.P3.a', affair: 'deliberative', line: 'united', phase: 3, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '民族乡发展资金上会，两个乡为一条路「吵到了饭桌」',
      body: '民族乡发展资金{amount}，两个民族乡各报各的：甲乡报产业路（带动{amount}户增收），乙乡报村道硬化（受益面广但不带产业）。乙乡说「凭什么产业路优先」，甲乡说「输血不如造血」。方案要定调上会。',
      slots: { amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, text: '资金切块双轨：产业路按绩效给大头，村道硬化给基本盘，两个项目都进年度计划分年实施，评审标准当场公布' },
        { tier: 'good', mods: {}, text: '今年保乙乡村道（民生优先），明年资金甲乡产业路优先' },
        { tier: 'pass', mods: {}, text: '按上报顺序批，先来的先得' },
        { tier: 'poor', mods: {}, text: '谁跟得紧给谁，平衡的艺术就是会哭的孩子有奶吃' }
      ]
    },

    /* --- M5 要素与资金配置（cross：商会招商联动）--- */
    {
      id: 'united.M5.b', affair: 'executive', line: 'united', phase: 5, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '商会牵线{amount}的返乡项目，招商政策「谁的口子谁说了算」',
      body: '工商联商会牵线一返乡投资项目{amount}，企业提的条件涉及税收分成、用地价格——招商部门说按通用政策，商会说「承诺书都给企业家看过草稿了」。政策口径统一前，项目在观望。联席会要你先定调。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, text: '联席会定「政策一口出」：优惠条件由招商部门按现行政策出具书面承诺，商会协助对接不代作承诺，项目落地按纪要执行' },
        { tier: 'good', mods: {}, text: '个案审议：政策内条款快速兑现，超政策的报市里裁定' },
        { tier: 'pass', mods: {}, text: '让商会和企业直接跟招商部门谈，谈成什么样算什么样' },
        { tier: 'poor', mods: {}, text: '先把企业哄落地，政策承诺的事先答应下来再说' }
      ]
    },

    /* --- E2 方案与部署（cross：境外渗透排查边界）--- */
    {
      id: 'united.E2.a', affair: 'executive', line: 'united', phase: 2, roles: ['E'], size: 1.0, cluster: 'office_affairs',
      source: 'cross', urgency: 0, priority: 2, decay: 0, scope: 'external',
      flags: {},
      title: '境外渗透线索排查，公安要「连坐了解」统战部门要「讲政策」',
      body: '上级转来境外宗教渗透线索：{place}一场所近半年多次接收境外「捐赠」。公安提议对捐赠人、受赠人全面摸排并谈话；统战口径提醒宗教内部事务不宜扩大化，防止伤害信众感情。联合排查方案两稿互不相让，{days}内要报。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '两稿合一：资金流向依法核查由公安主导，场所正常宗教活动不打扰；统战部门同步做教职人员工作、争取主动报告，方案按职责分章会签' },
        { tier: 'good', mods: {}, text: '先查资金往来账目，谈话环节等确有必要再启动' },
        { tier: 'pass', mods: {}, text: '两稿都报上级，谁批按谁的来' },
        { tier: 'poor', mods: {}, text: '信众的事闹大了更难办，线索先压一压再说' }
      ]
    },

    /* --- E5 要素与资金配置（bureau：民族宗教工作督查）--- */
    {
      id: 'united.E5.b', affair: 'supervisory', line: 'united', phase: 5, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '上级民族宗教工作督查进驻，抽查{place}场所台账「三本对不上」',
      body: '上级督查组进驻{place}，抽查场所管理台账：{dept}的工作台账、场所自查表、现场实际三本对不上——台账里「每月巡查」的记录，现场问教职人员「没见过人来」。{days}内要提交书面说明。',
      slots: { place: { kind: 'place' }, dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '如实说明并同步整改：巡查制度重签责任到人，台账改为现场留痕拍照上传，「纸面巡查」责任如实认定不遮掩' },
        { tier: 'good', mods: {}, text: '说明中承认巡查流于形式，附立即启动的实地巡查记录' },
        { tier: 'pass', mods: {}, text: '台账按格式是齐的，解释为「记录方式不同」' },
        { tier: 'poor', mods: {}, text: '让经办连夜把签名补上，督查组不会挨家去问' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
