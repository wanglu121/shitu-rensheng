/* ============================================================================
 * L5-content/lines/xsys-more2.js —— 跨系统线补写 12 张（补足 30 条）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'xsys'，全部 cross 源。
 * 五组跨系统对：委员会-政府 / 民大-政府 / 民大-法检监 / 政府-法检监 / 委员会-法检监。
 * 架构口径：委员会（党委）、政府、民众代表大会（民大）、法检监四系统。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- J1 检法衔接（法检：量刑建议分歧）--- */
    {
      id: 'xsys.J1.c', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 1.0, cluster: 'justice',
      line: 'xsys', source: 'cross', urgency: 0, priority: 1, decay: 1,
      flags: {},
      sysGate: ['legal'],
      title: '量刑建议被「打折」，检察院的意见书与法院的判词对不上',
      body: '{place}一案，检察院提的量刑建议与法院最终判罚落差明显——认罪认罚案件量刑建议原则上应当采纳，判词里的理由只写了「综合考量」。两家的口径要统一，联络会谁都先低头?',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '联络会上摆个案：法院对不采纳的逐案书面说明理由，检察院对明显失衡的建议复核修正，机制写入两家联席纪要' },
        { tier: 'good', mods: {}, text: '个案先请法院补书面说明，检察院据此决定是否抗诉' },
        { tier: 'pass', mods: {}, text: '量刑是法院职权，建议归建议各司其职' },
        { tier: 'poor', mods: {}, text: '下次量刑建议报低一点，配合法院算了' }
      ]
    },

    /* --- J1 检法衔接（法检：抗诉准备调卷）--- */
    {
      id: 'xsys.J1.d', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 1.0, cluster: 'justice',
      line: 'xsys', source: 'cross', urgency: 1, priority: 1, decay: 1,
      flags: {},
      sysGate: ['legal'],
      title: '抗诉准备要调一审卷宗，法院档案室「按规定七个工作日」',
      body: '{place}一案检察院拟提抗诉，调一审卷宗遇阻：档案室按规程七个工作日调出——可抗诉期{days}内就到。办案人急，档案员也委屈。两家的程序都在理，时间对不上。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '检务联络专线解决：抗诉类调卷走「加急通道」当日出卷，一般调卷维持规程，通道写入两家协作纪要并留痕' },
        { tier: 'good', mods: {}, text: '个案先借电子卷宗应急，纸质卷按规程后补' },
        { tier: 'pass', mods: {}, text: '按程序排队，来不及是时限设计的问题' },
        { tier: 'poor', mods: {}, text: '让办案人自己去档案室磨，磨出来算他本事' }
      ]
    },

    /* --- J2 政府应诉（民大-政府：专题询问）--- */
    {
      id: 'xsys.J2.e', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 1.5, cluster: 'office_affairs',
      line: 'xsys', source: 'cross', urgency: 1, priority: 1, decay: 1,
      sysGate: ['gov'],   /* 被专题询问的是政府部门（用户 2026-11-25 裁定） */
      flags: {},
      title: '民大常委会专题询问定了题，{place}部门连夜「备标准答案」',
      body: '民大常委会就{subject}开展专题询问，{place}部门连夜准备「标准答案」——问什么答什么都排练好了。民大那边放出话来：本次询问「不预审答案」。口径要你定：是照稿念，还是如实说?',
      slots: { place: { kind: 'place' }, subject: { kind: 'word', cluster: 'office_affairs' , words: ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案']} },
      opts: [
        { tier: 'great', mods: {}, text: '定「数据真实、问题如实」口径：现场答不上的记录在案并承诺时限书面补充，备答材料里删掉粉饰表述——询问是监督不是走场' },
        { tier: 'good', mods: {}, text: '保留真实数据底线，敏感问题答「已在研究」并注明时限' },
        { tier: 'pass', mods: {}, text: '标准答案念完，追问的说「会后书面汇报」' },
        { tier: 'poor', mods: {}, text: '提前跟民大那边通个气，把尖锐问题筛掉' }
      ]
    },

    /* --- J2 政府应诉（民大-政府：议事日程冲突）--- */
    {
      id: 'xsys.J2.f', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 1.0, cluster: 'office_affairs',
      line: 'xsys', source: 'cross', urgency: 0, priority: 1, decay: 1,
      flags: {},
      seatGate: ['head'],   /* 主要领导日程统筹，政府班子/政府办视角 */
      sysGate: ['gov'],   /* 撞期的是政府常务会（用户 2026-11-25 裁定） */
      title: '政府常务会与民大常委会撞期，主要领导「分身乏术」',
      body: '{place}政府常务会与民大常委会审议同一议题撞在同一天上午——议题相关：政府要听汇报、民大要审议政府专项报告。两边办公室各发了通知，主要领导分身乏术，方案要你出。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '改「串联」为「并联」：常务会提前一日审议并形成报告稿，民大按期审议——向民大报告的法定程序不缩水，政府内部环节为它让路' },
        { tier: 'good', mods: {}, text: '与民大商请顺延半日，理由书面说明并致歉' },
        { tier: 'pass', mods: {}, text: '政府会照开，民大那边派副职参会报告' },
        { tier: 'poor', mods: {}, text: '政府是决策主体，让民大改时间' }
      ]
    },

    /* --- J3 监法衔接（监察-法检：退回补充调查）--- */
    {
      id: 'xsys.J3.c', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 1.0, cluster: 'justice',
      line: 'xsys', source: 'cross', urgency: 1, priority: 1, decay: 1,
      flags: {},
      sysGate: ['disc'],   /* F2.1 拆口：监察院办案组视角归纪检口（旧口径并党委口 party） */
      title: '案件第三次退回补充调查，检察机关的补证清单「越来越细」',
      body: '{place}职务犯罪案第三次被退回补充调查，补证清单细化到「每一笔款的流转轨迹」。办案组嘀咕「法院要的证据标准我们够不着了」，可清单上的缺口是实打实的。补证策略要你定。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '按清单逐项补证并主动约见承办检察官对表：能补的限期补，确实无法取得的书面说明取证过程与障碍，不硬凑证据链' },
        { tier: 'good', mods: {}, text: '先补关键三笔，其余在庭审质证中应对' },
        { tier: 'pass', mods: {}, text: '把卷宗再「完善」一遍报上去，退不退随他' },
        { tier: 'poor', mods: {}, text: '第三次退查就是不想接案，往上级反映他刁难' }
      ]
    },

    /* --- J3 监法衔接（监察-法检：判决后线索回溯）--- */
    {
      id: 'xsys.J3.d', affair: 'supervisory', phase: 1, roles: ['C', 'D'], size: 1.0, cluster: 'justice',
      line: 'xsys', source: 'cross', urgency: 0, priority: 1, decay: 1,
      flags: {},
      sysGate: ['disc'],   /* F2.1 拆口：监察院重启调查视角归纪检口（旧口径并党委口 party） */
      title: '判决书里的「行贿人未被追诉」，判决生效后线索回来了',
      body: '{place}受贿案判决生效，判决书里点名的行贿人却没被追诉——当时证据薄。判决后检方移送了新线索，监察院要不要重启对行贿人的调查?重启就是自我纠错，不重启就是判决书自己打脸。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '重启调查并评估新证据：够立案的依法立案，不够的书面说明留痕——自我纠错不是打脸，捂住才是，与检察机关会商后定' },
        { tier: 'good', mods: {}, text: '先线索核查不立案，达到标准再走立案程序' },
        { tier: 'pass', mods: {}, text: '判决生效了追诉时效要核，程序上先研究' },
        { tier: 'poor', mods: {}, text: '案子都判了，多一事不如少一事' }
      ]
    },

    /* --- X1 法规审议（民大-政府：草案送审）--- */
    {
      id: 'xsys.X1.e', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 1.5, cluster: 'office_affairs',
      line: 'xsys', source: 'cross', urgency: 0, priority: 2, decay: 1,
      sysGate: ['gov'],   /* 起草方是政府，被退回修改的也是政府（用户 2026-11-25 裁定） */
      flags: {},
      title: '政府起草的{subject}管理办法送民大审议，「罚则」写粗了',
      body: '政府起草的{subject}管理办法提请民大常委会审议，民大法工口反馈：罚则条款上位法依据不足、自由裁量幅度过大——「照这样通过，执行起来就是我们自己违法」。退回修改的意见要不要如实转，{days}内要答复。',
      slots: { subject: { kind: 'word', cluster: 'office_affairs' , words: ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案']}, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '如实转达并附法工口逐条意见，政府起草组按意见修改后再报——审议机关把住合法性关是帮政府挡住执行风险' },
        { tier: 'good', mods: {}, text: '转达意见，建议起草组与法工口当面沟通一轮再改' },
        { tier: 'pass', mods: {}, text: '把意见原文转发，改不改是起草组的事' },
        { tier: 'poor', mods: {}, text: '先过了审议再说，执行中的事执行时再调' }
      ]
    },

    /* --- X1 法规审议（民大-政府：报告修改）--- */
    {
      id: 'xsys.X1.f', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 1.0, cluster: 'office_affairs',
      line: 'xsys', source: 'cross', urgency: 1, priority: 1, decay: 1,
      sysGate: ['gov'],   /* 整改主体是政府承办部门（用户 2026-11-25 裁定） */
      flags: {},
      title: '民大审议意见「干货不少」，政府承办部门挑软的改',
      body: '民大常委会对{subject}专项报告的审议意见交办下来：{amount}条意见里三条涉及资金与考核调整。承办部门整改方案只认领了软性条款，硬的两条写「条件尚不成熟」。整改报告要你审。',
      slots: { subject: { kind: 'word', cluster: 'office_affairs' , words: ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案']}, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, text: '退回重报：审议意见是集体决定的监督事项，「不成熟」要附不成熟的具体依据与时限，重报前承办部门负责人到会说明' },
        { tier: 'good', mods: {}, text: '硬条款限期补方案，「成熟一条落实一条」分步认可' },
        { tier: 'pass', mods: {}, text: '认领多少算多少，整改报告如实转民大' },
        { tier: 'poor', mods: {}, text: '文字上把「不成熟」改成「正在积极推进」' }
      ]
    },

    /* --- P1 党委-法检（政法委定调边界）--- */
    {
      id: 'xsys.P1.d', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 1.5, cluster: 'office_affairs',
      line: 'xsys', source: 'cross', urgency: 1, priority: 2, decay: 1,
      flags: {},
      sysGate: ['party'],
      title: '政法专题会要「统一口径」，{place}案件还没判',
      body: '{place}一起社会关注案件开庭前，政法专题会提出「政法各家统一口径、稳妥处理」。法院院长会后私下说：判决还没合议，口径先定——这不是帮忙是伸手。会议纪要怎么写，{days}内要发。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '纪要只写「依法独立审判、各家按法定程序办理」，对个案定调的要求如实记录未采纳——按通行规则，协调不代替审判' },
        { tier: 'good', mods: {}, text: '纪要写「依法办理」，删去「统一口径」表述，口头提醒各家' },
        { tier: 'pass', mods: {}, text: '按会议原意写，各家看着办' },
        { tier: 'poor', mods: {}, text: '口径写死，判决往口径上靠，出了事集体担' }
      ]
    },

    /* --- P1 党委-监察（线索双向移交）--- */
    {
      id: 'xsys.P1.e', affair: 'supervisory', phase: 1, roles: ['C', 'D'], size: 1.0, cluster: 'office_affairs',
      line: 'xsys', source: 'cross', urgency: 1, priority: 1, decay: 1,
      flags: {},
      sysGate: ['party'],
      title: '党委督查室发现干部问题线索，涉案{amount}的是「顺手转来」的',
      body: '党委督查室在督查中发现了涉案{amount}的干部问题线索，随手打包转给监察院——没有正式移交手续，线索原始载体还在督查室的案卷里。按规程线索移交要正式程序与保密交接，{days}内补手续还是退回重转?',
      /* 2026-11-25 金额修复：涉案金额为巨额语义，显式走 govInvest 档（见 superv.P2.a 同口径） */
      slots: { amount: { kind: 'money', base: 'govInvest' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '补办正式移交：逐条登记造册、原始载体密封交接、专人签收入台账——程序补齐的同时向督查室通报规范移交要求，不退回不影响保密' },
        { tier: 'good', mods: {}, text: '先书面确认接收并隔离管理，手续限期补齐' },
        { tier: 'pass', mods: {}, text: '线索都转来了就先用，手续以后再说' },
        { tier: 'poor', mods: {}, text: '督查室转来的还挑什么，直接分办' }
      ]
    },

    /* --- C1 监察-基层（村级联络员直报）--- */
    {
      id: 'xsys.C1.d', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'office_affairs',
      line: 'xsys', source: 'cross', urgency: 1, priority: 0, decay: 2,
      flags: {},
      sysGate: ['disc'],   /* F2.1 拆口：纪委/监察员直报机制归纪检口（旧口径并党委口 party） */
      title: '村级监察联络员直报了{amount}条线索，乡镇「不满」越级',
      body: '村级监察联络员直报机制上线首月，{amount}条线索直达{dept}——乡镇纪委有意见：村的问题不经过我，我的台账空了；联络员委屈：直报是文件赋予的权利。机制要完善，关系要摆平。',
      slots: { amount: { kind: 'count' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '定「直报+抄送」双轨：线索直报{dept}的同时抄送镇纪委知悉，处置结果双向反馈——直报权不动，知情权补上，机制修订公开' },
        { tier: 'good', mods: {}, text: '与镇纪委座谈打通情绪，下月起实行双轨' },
        { tier: 'pass', mods: {}, text: '直报机制照跑，乡镇的意见记录在案' },
        { tier: 'poor', mods: {}, text: '先停直报安抚乡镇，机制白纸黑字改了再说' }
      ]
    },

    /* --- J2 司法建议（法检-政府：落实反馈）--- */
    {
      id: 'xsys.J2.g', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 1.0, cluster: 'office_affairs',
      line: 'xsys', source: 'cross', urgency: 1, priority: 1, decay: 2,
      sysGate: ['gov'],   /* 司法建议书的接收与催办落点在政府办（用户 2026-11-25 裁定） */
      flags: {},
      title: '法院司法建议书发到{dept}，{days}了回复还是「高度重视」',
      body: '法院就{subject}类案问题向{dept}发出司法建议书，{days}过去回复只有「高度重视、认真研究」四句套话——建议书要的是具体整改措施与时限。法院再发催办函，落款前把球踢给了政府办。',
      slots: { dept: { kind: 'dept' }, subject: { kind: 'word', cluster: 'office_affairs' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '退回承办部门重写：逐条对应建议给出措施、责任股室、完成时限，办不到的写明原因——「高度重视」四个字不算整改' },
        { tier: 'good', mods: {}, text: '先与法院沟通延长时限，整改方案限时重报' },
        { tier: 'pass', mods: {}, text: '按现在的回复函复法院，态度到了就行' },
        { tier: 'poor', mods: {}, text: '司法建议又不是判决，套话回回去就完了' }
      ]
    },

    /* --- D1 委员会-民大（人事安排选举衔接）--- */
    {
      id: 'xsys.D1.a', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 1.5, cluster: 'office_affairs',
      line: 'xsys', source: 'cross', urgency: 1, priority: 2, decay: 1,
      flags: {},
      sysGate: ['party', 'npc'],
      title: '委员会推荐的人选在民大选举「差了两票」，两边都在等口径',
      body: '{place}民大会议选举委员会推荐的人选，得票未过半——依法不能当选。组织部门提出「做工作重选」，民大那边认为「选举结果就是结果」。候选人是下去，还是依法再次提名重选，{days}内两边要一个共同口径。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '尊重选举结果：落选即落选，向委员会如实报告并分析原因，确需再提名的按法定程序另择人选——把「做工作重选」的口子当场堵死' },
        { tier: 'good', mods: {}, text: '按法定程序可再次提名同一人选，但先在民大代表中充分沟通说明' },
        { tier: 'pass', mods: {}, text: '两边各报上级，等上面的口径' },
        { tier: 'poor', mods: {}, text: '挨个找代表谈话，不投也要投出个过半' }
      ]
    },

    /* --- D2 委员会-民大（重大决策法定程序衔接）--- */
    {
      id: 'xsys.D2.a', affair: 'deliberative', phase: 2, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      line: 'xsys', source: 'cross', urgency: 0, priority: 2, decay: 1,
      flags: {},
      seatGate: ['head'],   /* 政府办汇报稿把关，政府班子/政府办视角 */
      sysGate: ['gov'],   /* 拟稿与被审议的都是政府（用户 2026-11-25 裁定） */
      title: '委员会定调的重大决策要「过民大」，政府办的汇报稿「避重就轻」',
      body: '委员会常委会定调的{subject}重大决策，按程序要经民大审议形成决议。政府办拟的汇报稿只讲成效不讲资金缺口与风险点——民大代表审议时问深了，政府答不上来更被动。汇报稿要你把关。',
      slots: { subject: { kind: 'word', cluster: 'office_affairs' , words: ['重大政策调整', '发展规划修订', '机构改革方案', '干部人事安排', '重大项目立项', '财政预算调整', '民生实事工程', '基层治理改革', '生态治理方案', '公共安全预案']}, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '汇报稿「实打实」：成效、缺口、风险、下一步四段全写，资金与风险附专页，先送委员会那边确认口径再报民大——向民大报告就是接受监督' },
        { tier: 'good', mods: {}, text: '缺口与风险如实写，表述上突出「可控」与应对安排' },
        { tier: 'pass', mods: {}, text: '按政府办惯例写法报送，代表问什么答什么' },
        { tier: 'poor', mods: {}, text: '委员会定了调的事，民大就是走程序，稿子越顺越好' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
