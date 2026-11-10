/* ============================================================================
 * L5-content/lines/court-more6.js —— 法院线补写 14 张（基准批 4:1:1:2）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'court'。
 * 本批：own 7 / people 4 / cross 2 / bureau 1。16→30 条。
 * 本线味道：判决书落笔是字，落地是款——执行不到位的正义，只算半张纸。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：执行案款到账台账）--- */
    {
      id: 'court.C1.e', affair: 'clerical', line: 'court', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      line: 'court', source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '执行案款到账台账，{amount}的「暂存款」躺了{days}',
      body: '执行案款台账核对：{amount}的案款到账后长期挂「暂存」，当事人来电催问{days}——按规程到账{days}内应发放。台账{days}内要出清理意见。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐笔核对发放条件，可发的{days}内发放到位，有争议的书面告知当事人缘由与救济途径，台账附清理清单' },
        { tier: 'good', mods: {}, text: '先发无争议部分，争议款提请执行裁决部门定' },
        { tier: 'pass', mods: {}, text: '按老节奏慢慢发，当事人催得紧的先处理' },
        { tier: 'poor', mods: {}, text: '躺着又不生利息纠纷，台账改个日期继续挂' }
      ]
    },

    /* --- C4 审批执行（own：上诉案件移送）--- */
    {
      id: 'court.C4.e', affair: 'executive', line: 'court', phase: 4, roles: ['C'], size: 1.0, cluster: 'justice',
      line: 'court', source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '上诉案件移送，卷宗里的{amount}页笔录缺了签名页',
      body: '{place}案件上诉移送中院，组卷时发现{amount}页庭审笔录缺当事人签名页——庭审录像在，可卷面不全就是程序瑕疵，中院可能发回。补签还是如实移送，{days}内要报出。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '如实移送并附情况说明：缺席签名页以庭审录像为证，办案人写出说明担责——卷面可以补正，程序不能造假' },
        { tier: 'good', mods: {}, text: '通知当事人{days}内补签，确实无法补签的附录像说明' },
        { tier: 'pass', mods: {}, text: '按现状移送，中院问起来再解释' },
        { tier: 'poor', mods: {}, text: '找人把签名描一份补上，卷面漂亮要紧' }
      ]
    },

    /* --- C5 要素与资金配置（own：司法救助资金）--- */
    {
      id: 'court.C5.b', affair: 'clerical', line: 'court', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      line: 'court', source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '司法救助资金台账，{amount}的救命钱卡在「证明困难」',
      body: '司法救助申请人{person}拿到胜诉判决却执行不到钱，重病等款救命。救助要「生活困难证明」——村委会开了、民政说要再核。{amount}的救助款{days}内要报审批。',
      slots: { amount: { kind: 'money' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '启动救助绿色通道：村委会证明+重病材料先行受理，报审批同时函告民政并联核查，宁可后补手续不拖救命钱' },
        { tier: 'good', mods: {}, text: '材料收齐即报，同时帮{person}催民政加快核查' },
        { tier: 'pass', mods: {}, text: '按规程等证明齐了再报，让申请人再等等' },
        { tier: 'poor', mods: {}, text: '救助资金一年就那些，报晚了下年还宽裕些' }
      ]
    },

    /* --- C7 归档检查（own：裁判文书上网筛查）--- */
    {
      id: 'court.C7.e', affair: 'executive', line: 'court', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      line: 'court', source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '裁判文书上网筛查，{amount}份文书藏着当事人隐私信息',
      body: '文书上网前筛查：{amount}份文书里的身份证号、家庭住址没有隐名处理，还有一份的当事人是未成年人母亲。隐私泄露与公开透明的平衡，筛查意见要你签。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '全部退回隐名重传，涉未成年人的一律不上网，筛查规则补进文书制作规范，已上网的立即下架整改' },
        { tier: 'good', mods: {}, text: '涉隐私的退回重传，其余标注提醒后上网' },
        { tier: 'pass', mods: {}, text: '系统自动隐名有时漏，上网了再改也行' },
        { tier: 'poor', mods: {}, text: '网上信息没人细看，筛什么筛，直接传' }
      ]
    },

    /* --- D1 方案与部署（own：长期未结案件清积）--- */
    {
      id: 'court.D1.b', affair: 'clerical', line: 'court', phase: 1, roles: ['D'], size: 1.0, cluster: 'justice',
      line: 'court', source: 'own', urgency: 0, priority: 1, decay: 2, scope: 'internal',
      flags: {},
      title: '长期未结案件清积方案，{amount}件压了{days}个月以上',
      body: '长期未结案件台账：{amount}件超{days}个月未结，其中{amount}件卡在鉴定、{amount}件卡在送达。清积要定「一案一策」，审管办要你先定总口径——快结优先还是质量优先。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '分类施策定口径：卡鉴定的督促鉴定机构并换可替代方式，卡送达的公告+电子送达并用，确需审慎的写明理由不硬压结案率' },
        { tier: 'good', mods: {}, text: '简单件限期速裁，复杂件延长审批从严把关' },
        { tier: 'pass', mods: {}, text: '按收案顺序倒排结案，各庭自己想办法' },
        { tier: 'poor', mods: {}, text: '结案率要紧，鉴定没出来的先按现有材料判' }
      ]
    },

    /* --- D2 方案与部署（own：类案裁判尺度）--- */
    {
      id: 'court.D2.a', affair: 'supervisory', line: 'court', phase: 2, roles: ['D'], size: 1.5, cluster: 'justice',
      line: 'court', source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '同类案件「同院不同判」，{place}两份判决差出一倍',
      body: '{place}两起同类人身损害案，赔偿额度差出一倍——两份判决都在裁量空间内，当事人拿着两份判决书来问「为什么」。类案检索与裁判尺度统一方案要过审委会，材料等你签。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '提交审委会：出台类案裁量细化参照，承办人偏离参照须说明并报庭长，两案当事人书面释明，方案公示接受监督' },
        { tier: 'good', mods: {}, text: '先内部通报两案差异，要求后续类案强制检索并留痕' },
        { tier: 'pass', mods: {}, text: '自由裁量是法定权力，答复当事人「个案有差异」' },
        { tier: 'poor', mods: {}, text: '判都判了，让维稳口去做当事人工作' }
      ]
    },

    /* --- P6 处置问责（own：执行款挪用追责）--- */
    {
      id: 'court.P6.a', affair: 'executive', line: 'court', phase: 6, roles: ['P'], size: 1.5, cluster: 'office_affairs',
      line: 'court', source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '执行款被挪{amount}周转，经办法官说「临时调度、已还上」',
      body: '审计发现执行专户{amount}被经办法官挪作个人周转{days}天，钱已还回、利息也补了。其辩称「临时调度未谋利」。当事人毫不知情——司法公信的账，还上钱还不清。处理意见要你出。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按挪用案款定性移送：违纪线索报纪检监察、涉嫌犯罪的依法移送，当事人逐案告知并致歉，专户管理制度同步重构' },
        { tier: 'good', mods: {}, text: '报纪检监察处理，本人调离执行岗位，当事人告知启动' },
        { tier: 'pass', mods: {}, text: '钱还了没造成损失，诫勉谈话加调岗内部消化' },
        { tier: 'poor', mods: {}, text: '老同事了，还上了就是没出事，台账改平' }
      ]
    },

    /* --- D5 处置（people：申请强制执行）--- */
    {
      id: 'court.D5.b', affair: 'supervisory', line: 'court', phase: 5, roles: ['D'], size: 1.0, cluster: 'justice',
      line: 'court', source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '赢了官司拿不到钱，{person}申请执行被告知「查无财产」',
      body: '{person}胜诉{days}后申请强制执行，网络查控反馈「被执行人名下无财产」。可他亲眼见对方开着新车住着新房——财产在亲属名下。{person}把判决书贴在了执行局门口。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '启动财产线索核查：接受{person}提供的线索逐条查证，对明显规避执行的依法采取限高、失信措施并约谈被执行人，进度书面反馈' },
        { tier: 'good', mods: {}, text: '约谈被执行人申报财产，限期不报即采取强制措施' },
        { tier: 'pass', mods: {}, text: '告知{person}提供财产线索，没有线索只能终本待发现恢复' },
        { tier: 'poor', mods: {}, text: '查无财产就是执行不能，把门口的判决书劝下来' }
      ]
    },

    /* --- D6 处置问责（people：送达难）--- */
    {
      id: 'court.D6.a', affair: 'service', line: 'court', phase: 6, roles: ['D'], size: 1.0, cluster: 'justice',
      line: 'court', source: 'people', urgency: 1, priority: 0, decay: 1, scope: 'external',
      flags: {},
      title: '被告「躲债」失联，开庭一拖再拖原告在窗口发火',
      body: '{person}起诉的借贷案，被告拒接电话、拒收邮件，开庭两次落空，原告在立案窗口发火：「他躲着我，法院也躲着我?」电子送达地址他签过确认书——送达路径其实没走完。',
      slots: { days: { kind: 'days' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '按已确认的电子送达地址依法送达并留痕，拒收的按规程公告送达，{person}的{days}焦虑用进度说明回 应——把「没走完的路」走完' },
        { tier: 'good', mods: {}, text: '电子送达与邮寄并行，公告送达预案备好，告知原告时限' },
        { tier: 'pass', mods: {}, text: '送达不了是被告的问题，让原告自己提供线索' },
        { tier: 'poor', mods: {}, text: '找不到人就让原告撤诉，等找到了再起诉' }
      ]
    },

    /* --- M3 跨部门协调（people：腾退对抗）--- */
    {
      id: 'court.M3.b', affair: 'supervisory', line: 'court', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      line: 'court', source: 'people', urgency: 2, priority: 2, decay: 2, scope: 'external',
      flags: {},
      title: '腾退现场对峙，被执行人扬言「同归于尽」还搬来了煤气罐',
      body: '{place}腾退执行现场：被执行人一家把煤气罐搬到屋顶，扬言同归于尽；申请执行人在楼下等了两年。公安到场布控，消防待命——强制执行还是暂缓谈判，现场意见指挥权在你。媒体已经拍到视频。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '安全优先暂停强执：公安控制危险源、就地组织调解给出分期腾退方案，设最后期限并书面告知拒不停后果，全程录像留痕' },
        { tier: 'good', mods: {}, text: '撤离直接强执改约谈，限期自动履行，逾期依法强制' },
        { tier: 'pass', mods: {}, text: '强执必须刚性，公安处置危险源后继续执行' },
        { tier: 'poor', mods: {}, text: '怕出人命就先撤，以后再说，申请执行人安抚两句' }
      ]
    },

    /* --- P3 审议部署（people：小额快审上会）--- */
    {
      id: 'court.P3.b', affair: 'deliberative', line: 'court', phase: 3, roles: ['P'], size: 1.5, cluster: 'justice',
      line: 'court', source: 'people', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '小额诉讼快审机制上会，快是快了「一口气没处说」',
      body: '涉民生小额诉讼快审机制上会：一审终审、{days}内审结。效率的数据好看，可{person}等当事人反映「一口气没处说」——简易程序连上诉机会都没了。快审的边界要你定调。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '快审与释明并行：适用前强制书面告知终审后果并确认，当事人明确异议的可转普通程序，机制运行季度回访抽查' },
        { tier: 'good', mods: {}, text: '小额快审照推，增加庭前释明专人与书面确认环节' },
        { tier: 'pass', mods: {}, text: '法律有明确规定，告知义务履行了就行' },
        { tier: 'poor', mods: {}, text: '效率指标要紧，一口气的事谁还在乎' }
      ]
    },

    /* --- M5 要素与资金配置（cross：拒执罪移送）--- */
    {
      id: 'court.M5.a', affair: 'supervisory', line: 'court', phase: 5, roles: ['M'], size: 1.5, cluster: 'justice',
      line: 'court', source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '拒执罪移送卡在公安「立案难」，{amount}件卷宗积压',
      body: '{amount}件拒执罪线索移送公安，立案率不足两成——公安说「证据标准不一，法院收集的笔录我们认不了」。申请执行人在法院与公安之间来回跑。两法衔接的口子要你谈。',
      slots: { amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '与公安、检察开证据标准对桌会：出台拒执案取证指引（法院按指引固证），未立案的逐件书面说明理由，抄送检察监督' },
        { tier: 'good', mods: {}, text: '逐件商请公安说明不予立案理由，重点件请检察介入监督' },
        { tier: 'pass', mods: {}, text: '按程序继续移送，立案不立案是公安的职权' },
        { tier: 'poor', mods: {}, text: '公安不立案自有道理，当事人那边多劝劝' }
      ]
    },

    /* --- E2 方案与部署（cross：网络查控对接）--- */
    {
      id: 'court.E2.a', affair: 'executive', line: 'court', phase: 2, roles: ['E'], size: 1.0, cluster: 'statistics',
      line: 'court', source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '网络查控系统反馈「无财产」，银行明细却对得上车贷',
      body: '网络查控反馈被执行人「无财产」，可原告提交的流水显示其每月还车贷——贷款银行不在查控覆盖范围。{days}内要扩大查控覆盖面，方案涉及与各家金融机构逐家对接。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '分级扩面：先接入已建对接的省级农商行与公积金、保险保单查控，逐家发对接函列时间表，未覆盖渠道用传统调查补位并告知当事人' },
        { tier: 'good', mods: {}, text: '针对个案定向查证该笔车贷的贷款银行，个案突破带动扩面' },
        { tier: 'pass', mods: {}, text: '查控系统是上级建的，我们只能等覆盖' },
        { tier: 'poor', mods: {}, text: '系统说没有就是没有，原告的流水不算官方数据' }
      ]
    },

    /* --- E5 要素与资金配置（bureau：发改案件评查）--- */
    {
      id: 'court.E5.a', affair: 'supervisory', line: 'court', phase: 5, roles: ['E'], size: 1.5, cluster: 'justice',
      line: 'court', source: 'bureau', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '上级法院发改案件评查，{place}的两案「事实认定不清」',
      body: '上级法院年度评查：{place}两起被发回重审案件，结论都是「事实认定不清」——一起是鉴定没等结果先判，一起是关键证人未出庭。评查意见{days}内要回，写「瑕疵」还是「差错」，直接影响办案人年度等次。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按评查规则如实认定：该定差错的定差错，两案重审由新组合议，差错原因形成类案警示通报全院，不因人而异' },
        { tier: 'good', mods: {}, text: '一案件程序瑕疵一案件认定差错分层认定，附整改措施' },
        { tier: 'pass', mods: {}, text: '写「存在不足、深刻反思」，定性模糊一点好过关' },
        { tier: 'poor', mods: {}, text: '办案人家里困难，评查意见写轻一点，抬头不见低头见' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
