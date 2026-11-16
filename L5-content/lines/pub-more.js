/* ==========================================================================
 * L5-content/lines/pub-more.js
 * 说明：本文件头在「批量补槽位」脚本里被覆盖，此处补回 IIFE 与 addTemplates 外壳；
 *       模板正文只多了一处办理时限 {days}（用户 m18422「不应该一模一样」）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([
{
      id: 'pub.C1.c', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '夜间最低在岗人数要报，今晚就要',
      body: '上级下来摸底，要求各单位报一组「夜间最少在岗人数」。各所（分局）都说自己人不够，报少了怕显得不重视，报多了又怕以后就按这个数下指标、查在岗。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '把在岗、备勤、出警分开算，按上个月实际接处警量倒推一组数' },
        { tier: 'good', mods: {}, text: '把在岗、备勤分开报，按本局这两年实际排班填，备注写清口径' },
        { tier: 'pass', mods: {}, text: '按本局编制数的七成报，备注「含值班与备勤」' },
        { tier: 'poor', mods: {}, text: '各所报多少就填多少，加起来直接交上去' }
      ]
    },
    {
      id: 'pub.C1.d', affair: 'executive', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '执法记录仪要不要写进明年的项目盘子',
      body: '队里三十多台执法记录仪，电池撑不到一个班，有两台录到一半就黑屏。年底报项目库，写进去怕列上了也没钱，不写明年还是这些机器。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '把故障台数、影响过的案子和维护缺口算清，按执法规范论证，连备用机周转方案一起报' },
        { tier: 'good', mods: {}, text: '把坏的台数、故障月份、因为没录上出过问题的案子统计出来，附在申请后面' },
        { tier: 'pass', mods: {}, text: '先写进项目库，{amount}往低里报，能批多少算多少' },
        { tier: 'poor', mods: {}, text: '不报了，让各中队自己想办法凑' }
      ]
    },
    {
      id: 'pub.C1.e', affair: 'service', phase: 1, roles: ['C'], size: 0.5, cluster: 'urban',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '{place}那条街的乱点，要不要报成明年的整治项目',
      body: '{place}的{subject}问题，派出所一年出警几十趟，抓了放、放了抓。街道说要报个明年的整治项目，要人给钱；也有人说年年报、年年整，整完还是这样。',
      slots: { place: { kind: 'place' }, subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '先把{place}{subject}反复的根子摸清，定出打防措施和验收口径，再按需要报项目，不搞一次性突击' },
        { tier: 'good', mods: {}, text: '先把反复的原因摸清——谁在撑、为什么罚了还开，再决定报多大' },
        { tier: 'pass', mods: {}, text: '报个小项目，先整一个月，看效果再往上加' },
        { tier: 'poor', mods: {}, text: '报个「百日整治」，声势做足，年底总结也好写' }
      ]
    },

    /* --- C4 审批执行 --- */
    {
      id: 'pub.C4.c', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '行政案卷明天送评查，缺一份告知笔录',
      body: '一起{subject}的治安案件，处罚决定书、送达回证都在，就是当初的告知笔录没让当事人签。当事人已经回外县了，电话里说「你们自己看着办」。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '电话录音加邮寄补签，补不上的写情况说明连同录音一起入卷' },
        { tier: 'good', mods: {}, text: '让承办人补一份告知情况说明，把电话录音和邮寄回执附上，评查时如实讲' },
        { tier: 'pass', mods: {}, text: '让办案民警出一份情况说明，写明当时是口头告知' },
        { tier: 'poor', mods: {}, text: '把这份笔录抽出来不放卷，评查看的是目录' }
      ]
    },
    {
      id: 'pub.C4.d', affair: 'executive', phase: 4, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '执法记录仪的视频，硬盘满了导不进去',
      body: '队里的视频都存在一台旧电脑上，现在提示空间不足，新的导不进去。按规定要存满{days}，这台机器连一周的都装不下。谁也不敢删，删了万一有案子要调就说不清。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '写报告要存储，同时把涉案件视频先拷到移动硬盘，按案件号标清' },
        { tier: 'good', mods: {}, text: '先把涉案件的视频单独拷出来，日常巡逻的按{days}存满到期再删' },
        { tier: 'pass', mods: {}, text: '先删没有案件关联的日常巡逻视频，腾出地方' },
        { tier: 'poor', mods: {}, text: '挑最老的一批删了，反正没人真来查' }
      ]
    },
    {
      id: 'pub.C4.e', affair: 'executive', phase: 4, roles: ['C'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '人要不要送所，医院证明上写着「建议进一步检查」',
      body: '一起{subject}的行政拘留，手续都齐了，就差送所。拘留所先看了材料，说这份诊断证明是两天前开的，人现在还在办案区等着，家属在门外。',
      slots: { subject: { kind: 'word' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, text: '先不送所，让{person}尽快做正式检查，结果出来按程序定送所还是变更措施，全程录音录像留痕' },
        { tier: 'good', mods: {}, text: '让家属陪着去做一次正式检查，按结果决定送所还是变更措施，全程留痕' },
        { tier: 'pass', mods: {}, text: '先送所，让所里医生复检，按他们的意见办' },
        { tier: 'poor', mods: {}, text: '证明往卷里一塞，人先送进去，所里不收再说' }
      ]
    },
    {
      id: 'pub.C4.f', affair: 'service', phase: 4, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '{person}来办暂住登记，材料少一样',
      body: '{person}在城里干了三年活，来办暂住登记，租房合同是手写的，房东电话打不通。窗口后头排着二十来号人，对方说厂里明天就要这个证明，没有进不了门。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '让他写个居住情况说明，社区民警当天上门核一次，先把登记办了' },
        { tier: 'good', mods: {}, text: '让他补一份居住情况说明或水电票据，能证明就当场办，不能就给受理单' },
        { tier: 'pass', mods: {}, text: '让他补齐合同再来，先给一张受理单，说清要哪几样' },
        { tier: 'poor', mods: {}, text: '让他回去找房东重签一份，下回再来' }
      ]
    },

    /* --- C5 要素与资金配置 --- */
    {
      id: 'pub.C5.c', affair: 'clerical', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: { overreach: true },
      title: '协辅警的冬装到了，采购手续还没走完',
      body: '{amount}的协辅警冬装，厂家说货已经在路上，让先签收。采购单子还在走流程，签收单上没有验收人，财务说这样入不了账，货又没地方放。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '让厂家暂缓发货，把采购流程和验收人明确到位，签收、验收、入库三单齐了再入账' },
        { tier: 'good', mods: {}, text: '让厂家等两天，流程走完再签收，先把到货清单当面点清' },
        { tier: 'pass', mods: {}, text: '先签收点数入库，验收单等采购定了再补' },
        { tier: 'poor', mods: { overreach: 1 }, text: '先签收，验收人那一栏自己填个名字' }
      ]
    },
    {
      id: 'pub.C5.d', affair: 'clerical', phase: 5, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '值班室的空调坏了，修一下要{amount}',
      body: '值班室那台空调不制冷，值夜班的人都在走廊里坐着。修理报价{amount}，后勤说这笔得走维修基金，最快下个月。有人说先从值班费里垫上。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '走维修基金报，同时把几间屋的坏设备一起列清单，一次修完' },
        { tier: 'good', mods: {}, text: '走维修基金报，先修值班室这一台，其他屋的下批再说' },
        { tier: 'pass', mods: {}, text: '先修这一台，钱从科室公用经费里出' },
        { tier: 'poor', mods: {}, text: '让值班的自己带个风扇，反正也就热两个月' }
      ]
    },
    {
      id: 'pub.C5.e', affair: 'executive', phase: 5, roles: ['C'], size: 1.0, cluster: 'justice',
      source: 'own', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: { overreach: true },
      title: '扣押的车停在停车场，停车费已经{amount}',
      body: '一起{subject}的案子，扣押的三辆车停在指定停车场，{amount}的停车费没人认。停车场催了两回，说再不结就不让提车，案子的处理还没下来。',
      slots: { subject: { kind: 'word' }, amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '按涉案财物管理规定走，停车费列入办案经费，同时催办案期限，能返还的尽快返还止损' },
        { tier: 'good', mods: {}, text: '把停车费列入办案经费报，同时催案子尽快处理，别再往上滚' },
        { tier: 'pass', mods: {}, text: '先让停车场挂账，等案子结了从当事人那边追' },
        { tier: 'poor', mods: { overreach: 1 }, text: '让停车场把停车时间往前少记几个月，费用压下来先把车提了' }
      ]
    },
    {
      id: 'pub.C5.f', affair: 'clerical', phase: 5, roles: ['C'], size: 0.5, cluster: 'supply',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '办案的{amount}报销单，票和事对不上',
      body: '{dept}报来{amount}的办案支出，有几张油票的日期在出差单之前，还有两顿饭没有陪同人员。经办人说都是当时急，票是后来凑的。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐笔核出差审批和行程，票事不符的剔出来，让{dept}按实际重报，把报销审核环节补上' },
        { tier: 'good', mods: {}, text: '退回去按实际行程重报，凑不齐的如实说明，能报多少报多少' },
        { tier: 'pass', mods: {}, text: '让他们补一份情况说明附在凭证后面' },
        { tier: 'poor', mods: {}, text: '看着差不多就签了，反正总额没超' }
      ]
    },

    /* --- C7 结果回写 --- */
    {
      id: 'pub.C7.c', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'archive',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '去年的案卷还堆在地上，督察要看目录',
      body: '去年的{subject}案卷堆在档案室地上，卷宗号编到一半就断了。督察组下周来看执法规范化，要求「一案一号、有目录、调得出」。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按一案一号把{subject}案卷重排，缺号追到办案人补齐，做出调得出的目录并落实专人保管' },
        { tier: 'good', mods: {}, text: '按案件编号重排，缺号的找办案人补记，做一份真能查的目录' },
        { tier: 'pass', mods: {}, text: '先按年份装盒、编顺序号，目录用电子表打出来' },
        { tier: 'poor', mods: {}, text: '把近两年的挑出来摆好，其他先锁进里屋' }
      ]
    },
    {
      id: 'pub.C7.d', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '治安案件的月报数，两边对不上',
      body: '这个月报上去的{subject}案件数是系统导的，纸面台账多出十几起，是所里「先登记、后补录」留下的。上级要抽查数据一致性，法制让你先讲清楚。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '两套数逐案对，差额写明是补录还是漏录，一并报上去' },
        { tier: 'good', mods: {}, text: '以系统数为准，把纸面台账的差额逐条补录，改完再报' },
        { tier: 'pass', mods: {}, text: '以系统数为准，纸面台账同步改过来' },
        { tier: 'poor', mods: {}, text: '报个大概的整数，抽到再说' }
      ]
    },
    {
      id: 'pub.C7.e', affair: 'supervisory', phase: 7, roles: ['C'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '{person}投诉出警慢，三天内要答复',
      body: '{person}说派出所出警慢，打了三次电话才来人。出警记录上写的是「接警后十分钟到达」，对方说自己等了四十分钟，还拍了视频。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '调接警单、出警记录和记录仪视频逐项对时间，慢在哪一环写清楚，向{person}如实答复并问责到人' },
        { tier: 'good', mods: {}, text: '调出警记录和执法记录仪视频，按实际时间核，是慢了就认' },
        { tier: 'pass', mods: {}, text: '按程序答复，说明已核查并附记录' },
        { tier: 'poor', mods: {}, text: '回一句「经核查，出警符合规定」结案' }
      ]
    },

    /* ======================= D 分管副职 ======================= */
    {
      id: 'pub.D1.c', affair: 'executive', phase: 1, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1, scope: 'internal',
      flags: {},
      title: '要不要立个「接处警回访」的规矩',
      body: '群众对接处警不满意，多半是事后没人回话。有人提议搞回访，每起警情办完打个电话；也有人说警力本来就紧，再加一道活没人干得动。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '先挑一类警情试一个月，把回访记录和处警量一起看，再定铺不铺开' },
        { tier: 'good', mods: {}, text: '先写个回访办法，明确由谁回、多久回，先按这个跑起来' },
        { tier: 'pass', mods: {}, text: '先定下来，让本局内勤兼着做，做不动再改' },
        { tier: 'poor', mods: {}, text: '制度写进文件，实际谁有空谁做' }
      ]
    },
    {
      id: 'pub.D1.d', affair: 'service', phase: 1, roles: ['D'], size: 1.0, cluster: 'urban',
      source: 'people', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '{place}的乱点，要不要单独立项整治',
      body: '{place}的{subject}问题反复出现，派出所报了两回，都是「整治—好转—再反弹」。现在所里提议干三个月，要从{dept}抽人，还要一笔经费。',
      slots: { place: { kind: 'place' }, subject: { kind: 'word' }, dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '先把{place}{subject}反弹的根子查清，定出打防一体的措施和退出标准，再从{dept}抽人、按需报经费' },
        { tier: 'good', mods: {}, text: '先弄清反弹的根子——谁在撑、为什么罚了还开，再定整治从哪儿下刀' },
        { tier: 'pass', mods: {}, text: '同意整治，压到一个月先试，{amount}先给一半' },
        { tier: 'poor', mods: {}, text: '立个大项挂个名，声势先做出来，效果以后再说' }
      ]
    },
    {
      id: 'pub.D2.b', affair: 'executive', phase: 2, roles: ['D'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 0, decay: 1, scope: 'internal',
      flags: { overreach: true },
      title: '拘留审批表缺一份证据，人在办案区等着',
      body: '一起{subject}的案子，拘留审批表引用的一份证人证言还没做，办案民警说「人就在外头，签个字的事」。法制那边已经下班，人再不放就得变更措施。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '证言没做完不签，让民警立即补做并同步报法制审核；时限内做不完就依法变更措施，不拿审批换时间' },
        { tier: 'good', mods: {}, text: '让民警现在就把证言做完，做完再报；人该变措施就变' },
        { tier: 'pass', mods: {}, text: '先按现有材料报，缺的明天补进卷' },
        { tier: 'poor', mods: { overreach: 1 }, text: '先把审批签了，证言明天补上，反正补得上' }
      ]
    },
    {
      id: 'pub.D2.c', affair: 'executive', phase: 2, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { corrupt: true },
      title: '有人托关系来说{subject}这个案子',
      body: '一起{subject}的治安案件，处理意见还没定，就有人找上门，说当事人是{org}的，能不能「从轻处理」，愿意多赔钱、写谅解。卷里的伤情鉴定是轻微伤。',
      slots: { subject: { kind: 'word' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, text: '按伤情和情节定性，赔偿谅解只作从轻情节入卷，把说情情况向纪检报备，对{org}明确答复按法办' },
        { tier: 'good', mods: {}, text: '按伤情和情节定，赔偿谅解只作从轻情节写进卷，谁来说都不改定性' },
        { tier: 'pass', mods: {}, text: '让他们走正规调解，调解成了按调解结案' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '收了这顿酒和两条烟，处理往下压一档' }
      ]
    },
    {
      id: 'pub.D4.c', affair: 'executive', phase: 4, roles: ['D'], size: 0.5, cluster: 'justice',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '一个案子两种定性，两个中队谁也不让',
      body: '同一批{subject}的案子，一中队按治安案件办，二中队说够刑事。两边都把卷抱到你这里，各自的理由都站得住，谁先改口谁就等于认自己办错了。',
      slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, text: '把两中队的卷和证据一并送法制审核，按证据定性和管辖，该并案的并案，定完统一口径' },
        { tier: 'good', mods: {}, text: '把两边的卷摆一起，请法制一道过证据，按证据定' },
        { tier: 'pass', mods: {}, text: '先按治安办，够刑事的那部分另立一块' },
        { tier: 'poor', mods: {}, text: '让两边各让一步，先按治安结，后面再说' }
      ]
    },
    {
      id: 'pub.D4.d', affair: 'clerical', phase: 4, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'cross', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: { overreach: true },
      title: '这个案子该移送，还是自己罚了算',
      body: '一起{subject}的案子，往下查够得上刑事，但人已经拘了、材料也齐了。移送过去要重新走一遍，还得跟检察院对口径；所里说「罚一笔结了，省事」。',
      slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按够罪标准审证据，该移送的{days}内移完，移送清单和卷宗目录一次做齐，不移的写明理由经法制审核' },
        { tier: 'good', mods: {}, text: '该移就移，把移送清单、时限、卷宗目录一次做齐' },
        { tier: 'pass', mods: {}, text: '请法制先出个书面意见，按意见办，留好记录' },
        { tier: 'poor', mods: { overreach: 1 }, text: '按行政案件罚一笔结案，刑事那条线不碰' }
      ]
    },
    {
      id: 'pub.D5.c', affair: 'executive', phase: 5, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '经费只剩一半，加班补助还发不发',
      body: '年度经费剩{amount}，协辅警的加班补助按季发要两倍。有人说去年就答应过，不发人心就散；财务说超了得走特批，特批不一定批得下来。',
      slots: { amount: { kind: 'money' }, dept: { kind: 'dept' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 1 }, text: '先按实际班次核清应发数，保一线值班的，差额走特批并如实说明，把发放标准和账目向大家公开' },
        { tier: 'good', mods: {}, attr: { sub: 0.5 }, text: '先保一线值班的，按实际班次发，差额走特批并说明理由' },
        { tier: 'pass', mods: {}, text: '减半发，跟大家把情况讲清' },
        { tier: 'poor', mods: {}, text: '先口头答应着，等明年预算下来再补' }
      ]
    },
    {
      id: 'pub.D5.d', affair: 'executive', phase: 5, roles: ['D'], size: 1.0, cluster: 'supply',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: { corrupt: true },
      title: '{amount}的装备要定供应商，有人找上门',
      body: '{amount}的{subject}装备要定供应商，三家报价差得不多。其中一家托人带话，说「事成之后按老规矩」，还提了前年合作过的那个项目。',
      slots: { amount: { kind: 'money' }, subject: { kind: 'word' }, org: { kind: 'org' } },
      opts: [
        { tier: 'great', mods: {}, text: '按程序公开比价、参数不提前透露，把托人说情的情况报纪检，与{org}的接触一并记录在案' },
        { tier: 'good', mods: {}, text: '按程序比价、全程留痕，参数和报价一起报采购办' },
        { tier: 'pass', mods: {}, text: '走公开比价，谁中也别再多说' },
        { tier: 'poor', mods: { corrupt: 1 }, text: '给这家透个参数，让他把价压一点，事后再谢' }
      ]
    },
    {
      id: 'pub.D6.c', affair: 'executive', phase: 6, roles: ['D'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 0, scope: 'internal',
      flags: {},
      title: '值班的有人在备勤室睡着了，督察拍了照',
      body: '督察通报下来了，照片上是{dept}的一名民警，夜里两点躺在备勤室。所里说那天连着出了三个警，人实在撑不住；通报要求三天内报处理意见。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 1 }, text: '如实报当晚警情、排班和警力缺口，按规定处理到人，同时把{days}内的排班调整报上去，别让连班再出现' },
        { tier: 'good', mods: {}, text: '如实说明当晚警情和排班，该批评的批评，排班的问题一并报上去' },
        { tier: 'pass', mods: {}, text: '按通报要求处理，写份检查入卷' },
        { tier: 'poor', mods: {}, attr: { sub: -0.5 }, text: '说成「短暂休息、随时能出警」，把事糊过去' }
      ]
    },
    {
      id: 'pub.D6.d', affair: 'supervisory', phase: 6, roles: ['D'], size: 1.0, cluster: 'justice',
      source: 'people', urgency: 0, priority: 0, decay: 0, scope: 'external',
      flags: {},
      title: '一起执法投诉，所里想内部消化',
      body: '{person}投诉民警在{subject}的处置中动手，身上有抓痕照片。所里说现场没开执法记录仪，只有两个协辅警在场，问能不能在所里调解掉。',
      slots: { person: { kind: 'person' }, subject: { kind: 'word' } },
      opts: [
        { tier: 'great', mods: {}, text: '不压案，按程序报督察，调周边监控和证人，同步封存涉事民警的执法记录设备，该立案就立案' },
        { tier: 'good', mods: {}, text: '按程序报督察，调周边监控和证人，该立案调查就立案' },
        { tier: 'pass', mods: {}, text: '先让所里跟当事人谈，谈不下来再报' },
        { tier: 'poor', mods: {}, text: '让所里赔点钱私了，别往上捅' }
      ]
    }

  ], 'pub');

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
