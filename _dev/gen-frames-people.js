/* _dev/gen-frames-people.js —— 生成器框架库：people 来源（C4/E5/D6/M5/P6 各 2 变体）
 * 民生诉求：群众/窗口/投诉/联名/接访/舆情。P 格为 brief（批示/听取，不亲自处置）。 */
module.exports = [

  { cell: 'C4', affair: 'service', size: 0.5, scope: 'external', u: 1, p: 1, d: 1,
    not: ['tech', 'archive', 'office_affairs', 'statistics'],
    title: '服务大厅为{subject}的事吵起来了',
    body: '上午十点，大厅里为{subject}的事吵了起来，{count}个号还没叫，队伍里先乱了。有人说「昨天就来过，白跑」。保安看着你，等你拿主意。',
    slots: { subject: { kind: 'word' }, count: { kind: 'count' } },
    opts: [
      { tier: 'great', mods: {}, text: '先到窗口安抚，把积压号逐个过，能当场办的办，办不了的发告知单并留联系方式' },
      { tier: 'good', mods: {}, text: '开临时窗口分流，把情绪大的几位请到接待室谈' },
      { tier: 'pass', mods: {}, text: '让保安维持秩序，按号正常叫' },
      { tier: 'poor', mods: {}, text: '拉下卷帘门「设备检修」，改天再来' }
    ] },

  { cell: 'C4', affair: 'service', size: 0.5, scope: 'external', u: 1, p: 0, d: 1,
    title: '{person}的投诉件在你这里超期了',
    body: '{person}反映{subject}问题的投诉件，按规定{days}内要答复。经办科室报来的答复稿是「已转有关部门研究」，没有结论也没有时限。',
    slots: { person: { kind: 'person' }, subject: { kind: 'word' }, days: { kind: 'days' } },
    opts: [
      { tier: 'great', mods: {}, text: '退回重拟，答复要有结论、依据和时限，先给{person}去个电话说明进度' },
      { tier: 'good', mods: {}, text: '让经办科室补齐结论再发，今天先电话回复当事人' },
      { tier: 'pass', mods: {}, text: '按「已受理、正在办理」先答复，别超期' },
      { tier: 'poor', mods: {}, text: '照原稿发出去，签收了就算办结' }
    ] },

  { cell: 'E5', affair: 'service', size: 1.0, scope: 'external', u: 2, p: 1, d: 1,
    not: ['tech', 'archive', 'office_affairs', 'statistics', 'culture'],
    title: '系统瘫了半小时，大厅堵了{count}人',
    body: '业务系统上午瘫了半小时，{subject}的窗口全停，大厅堵了{count}多人。有人拍桌子，有人录像，说「要发到网上去」。',
    slots: { subject: { kind: 'word' }, count: { kind: 'count' } },
    opts: [
      { tier: 'great', mods: {}, text: '一边联系技术抢修，一边开人工收件台，收下材料承诺系统恢复后优先录入' },
      { tier: 'good', mods: {}, text: '抢修系统，同时出公告说明原因和恢复时间' },
      { tier: 'pass', mods: {}, text: '让群众改天再来，大厅广播说明' },
      { tier: 'poor', mods: {}, text: '等系统自己恢复，谁闹谁优先' }
    ] },

  { cell: 'E5', affair: 'service', size: 1.0, scope: 'external', u: 1, p: 1, d: 1,
    only: ['agri_water', 'transport', 'livelihood', 'supply'],
    /* 专属词表（2026-11-18 语料纠偏）：补贴对象必须是「到人到户」的补贴项目，
     * 不再从簇池抽词——「粮食运输绿色通道的补贴」这类服务项目错配断掉。 */
    subjectWords: ['农机购置', '耕地地力保护', '退耕还林', '库区移民后期扶持', '生态公益林', '农村危房改造'],
    title: '{subject}的补贴发错了，{person}找上门',
    body: '{subject}的补贴名单出来，{person}发现自己比同村人少了一档，直接找到科里。一查，是{dept}报名单时把两个村的名字录串了。',
    slots: { subject: { kind: 'word' }, person: { kind: 'person' }, dept: { kind: 'dept' } },
    opts: [
      { tier: 'great', mods: {}, text: '当天核对原始名册，错了的更正补发，把名单来源和更正记录一并留档' },
      { tier: 'good', mods: {}, text: '让{dept}重新核实名单，错了的更正补发' },
      { tier: 'pass', mods: {}, text: '先给{person}解释口径，让村里重新报' },
      { tier: 'poor', mods: {}, text: '让他「下批次一起调」，先把人劝走' }
    ] },

  { cell: 'D6', affair: 'service', size: 1.0, scope: 'external', u: 1, p: 2, d: 1,
    title: '一封{count}人签名的联名信',
    body: '一封关于{subject}的联名信送到了你办公室，{count}个签名按了红手印。信里说「反映了三次，回音一次比一次短」。落款是{place}。',
    slots: { subject: { kind: 'word' }, count: { kind: 'count' }, place: { kind: 'place' }, dept: { kind: 'dept' } },
    opts: [
      { tier: 'great', mods: {}, text: '约前三位签名代表当面谈，把三次反映的办理记录逐条对，给出书面答复时限' },
      { tier: 'good', mods: {}, text: '安排专人核查三次反映的原始记录，一周内答复' },
      { tier: 'pass', mods: {}, text: '转{dept}核查，要求出书面情况' },
      { tier: 'poor', mods: {}, text: '按信访流程登记转办，走完程序即可' }
    ] },

  { cell: 'D6', affair: 'service', size: 1.0, scope: 'external', u: 1, p: 1, d: 0,
    not: ['office_affairs'],
    title: '12345工单排名，你分管的口垫了底',
    body: '月度12345工单满意率排名出来，你分管的{subject}口垫了底。主要领导批了四个字「说明原因」。{dept}说「工单里全是无理诉求」。',
    slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
    opts: [
      { tier: 'great', mods: {}, text: '抽二十条差评工单逐条回访，把能改的流程问题列出来，真无理的也写出解释口径' },
      { tier: 'good', mods: {}, text: '要求{dept}逐单回访差评，出整改清单' },
      { tier: 'pass', mods: {}, text: '写「诉求多元、解释到位率低」的情况说明' },
      { tier: 'poor', mods: {}, text: '让{dept}挨个给投诉人打电话改满意率' }
    ] },

  { cell: 'M5', affair: 'service', size: 1.5, scope: 'external', u: 1, p: 2, d: 0,
    only: ['agri_water', 'transport', 'urban'],
    /* 专属词表（2026-11-18 语料纠偏）：「补偿标准定档」只适配真的要给群众
     * 发补偿/安置的事——征地、征收、移民、退养、搬迁。此前从簇池抽词，
     * 抽到「粮食烘干仓储设施」「粮食运输绿色通道」这类为民服务项目，
     * 就成了「服务项目也要给群众分补偿款」的语义事故。 */
    subjectWords: ['征地拆迁', '房屋征收', '库区移民搬迁', '滩区居民迁建', '养殖场退养', '企业搬迁', '苗圃林木移栽'],
    title: '{subject}的补偿标准，两拨群众等信',
    body: '{subject}的补偿方案上会，{place}两拨群众的代表都在等信：按户籍算还是按实际居住算，差出一大截。会上两派意见僵住了。',
    slots: { subject: { kind: 'word' }, place: { kind: 'place' } },
    opts: [
      { tier: 'great', mods: {}, text: '按「户籍+实际居住」双条件定档，特殊情形单列听证，方案公示后再实施' },
      { tier: 'good', mods: {}, text: '先按多数意见定档，少数情形一户一议' },
      { tier: 'pass', mods: {}, text: '按户籍算，执行中再个案调整' },
      { tier: 'poor', mods: {}, text: '谁先闹得凶按谁的来' }
    ] },

  { cell: 'M5', affair: 'service', size: 1.5, scope: 'external', u: 2, p: 2, d: 1,
    title: '接访日，{count}拨群众堵在门口',
    body: '接访日一开门，{count}拨群众先后到：都是{subject}的事，诉求一条比一条急。{person}把一面锦旗和一封感谢信放在门口，说「上次的事办好了，这次再帮帮我们」。',
    slots: { subject: { kind: 'word' }, count: { kind: 'count' }, person: { kind: 'person' } },
    opts: [
      { tier: 'great', mods: {}, text: '逐拨登记造册，能定的当场定，定不了的给时限，安排专人一周内逐一回访' },
      { tier: 'good', mods: {}, text: '把诉求分类交办，明确牵头单位和时限' },
      { tier: 'pass', mods: {}, text: '按接访流程登记转办' },
      { tier: 'poor', mods: {}, text: '让办公室应付，自己从后门去开会' }
    ] },

  { cell: 'P6', affair: 'service', size: 1.5, scope: 'external', u: 1, p: 2, d: 1,
    title: '{subject}的积案，拖了{days}没结果',
    body: '{subject}的群众积案在台账上挂了{days}，两次督办都回了「正在协调」。你把三次办理记录调出来看，问题卡在两个部门互相等。',
    slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
    opts: [
      { tier: 'great', mods: {}, text: '定牵头单位和办结时限，把两个部门叫到一起当面分责任，办结前每周报进度' },
      { tier: 'good', mods: {}, text: '明确牵头单位，限期办结' },
      { tier: 'pass', mods: {}, text: '批转分管领导协调' },
      { tier: 'poor', mods: {}, text: '在台账上把「正在协调」改成「持续推进」' }
    ] },

  { cell: 'P6', affair: 'service', size: 2.0, scope: 'external', u: 2, p: 2, d: 1,
    title: '{place}的事传到网上了',
    body: '{place}群众为{subject}的事把现场视频发到了网上，评论区已经带起了节奏。宣传口把截图送来，问你「要不要回应」。',
    slots: { subject: { kind: 'word' }, place: { kind: 'place' } },
    opts: [
      { tier: 'great', mods: {}, text: '两小时内出第一次通报：讲事实、讲正在做的事、留反馈渠道，线下同步解决诉求' },
      { tier: 'good', mods: {}, text: '先出情况说明，线下加快处置' },
      { tier: 'pass', mods: {}, text: '让宣传口按流程监测，不轻易回应' },
      { tier: 'poor', mods: {}, text: '找人删帖压热度，线下装没事' }
    ] },

  /* ---- 第三变体：少簇线（dept/org 等）people 池容量补足 ---- */

  { cell: 'C4', affair: 'service', size: 0.5, scope: 'external', u: 0, p: 1, d: 0,
    not: ['tech', 'archive', 'office_affairs', 'statistics', 'commerce_soe'],
    title: '{person}来办{subject}，手机上怎么都弄不了',
    body: '{person}今年七十多，来办{subject}，子女教了三遍手机操作还是没弄成。老人把手机推过来：「你帮我弄弄，排队叫号的机器我看不懂。」',
    slots: { person: { kind: 'person' }, subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '全程帮办代办，顺手把「老年人优先窗口」的牌子立起来，办完留个回访电话' },
      { tier: 'good', mods: {}, text: '安排专人帮办，材料代收代录' },
      { tier: 'pass', mods: {}, text: '指引导办台协助，按流程办' },
      { tier: 'poor', mods: {}, text: '「这是自助的，回去让家里年轻人弄」' }
    ] },

  { cell: 'E5', affair: 'service', size: 1.0, scope: 'external', u: 0, p: 1, d: 0,
    only: ['agri_water', 'transport', 'livelihood', 'supply'],
    /* 专属词表（2026-11-18 语料纠偏）：发放名单只适配到人到户的补贴项目。 */
    subjectWords: ['农机购置', '耕地地力保护', '退耕还林', '库区移民后期扶持', '生态公益林', '农村危房改造'],
    title: '{subject}名单核到第三遍，还有重复',
    body: '{subject}的发放名单{dept}报了三版，每版都有重复户。电话里对方说「村里报的，我们也是照抄」。这批{count}户的钱下周要拨。',
    slots: { subject: { kind: 'word' }, dept: { kind: 'dept' }, count: { kind: 'count' } },
    opts: [
      { tier: 'great', mods: {}, text: '按身份证号去重核对，错版作废留痕，要求{dept}经办和分管签字后重报' },
      { tier: 'good', mods: {}, text: '让{dept}按身份证号去重重报，核完再拨' },
      { tier: 'pass', mods: {}, text: '先拨无争议部分，重复户缓拨' },
      { tier: 'poor', mods: {}, text: '照最近一版拨，多发下月扣回' }
    ] },

  { cell: 'D6', affair: 'service', size: 1.0, scope: 'external', u: 1, p: 1, d: 0,
    title: '同一人在问政平台连问三遍{subject}',
    body: '{person}在问政平台连发三帖问{subject}，措辞一次比一次急：「第一次说转办，第二次说研究，第三次请别再让我等。」平台把三条一并转了过来。',
    slots: { subject: { kind: 'word' }, person: { kind: 'person' } },
    opts: [
      { tier: 'great', mods: {}, text: '直接电话联系{person}，把政策边界和能办的事说透，办不了的也给书面依据' },
      { tier: 'good', mods: {}, text: '约{person}面谈一次，一次性答复到位' },
      { tier: 'pass', mods: {}, text: '平台回复办理进度，附时限承诺' },
      { tier: 'poor', mods: {}, text: '按模板再回一条「已收悉」，编号往后排' }
    ] },

  { cell: 'M5', affair: 'service', size: 1.5, scope: 'external', u: 0, p: 1, d: 0,
    only: ['agri_water', 'transport', 'urban', 'livelihood', 'justice'],
    title: '{subject}听证会报名超了一倍',
    body: '{subject}要开听证会，原定{place}会议室坐四十人，报名的报了九十多。有商户组团来，也有居民怕名额被占，电话打到办公室要「保证名额」。',
    slots: { subject: { kind: 'word' }, place: { kind: 'place' }, count: { kind: 'count' } },
    opts: [
      { tier: 'great', mods: {}, text: '换大场地并按利益相关方比例分配名额，报名截止后公示名单，听证全程记录公开' },
      { tier: 'good', mods: {}, text: '换场地、扩名额，按报名顺序定' },
      { tier: 'pass', mods: {}, text: '原场地加两排椅子，能进多少进多少' },
      { tier: 'poor', mods: {}, text: '内部定几个「群众代表」坐满场子' }
    ] },

  { cell: 'P6', affair: 'supervisory', size: 1.5, scope: 'external', u: 1, p: 2, d: 0,
    title: '{person}的来信摆上案头，批「查实处理」',
    body: '{person}的群众来信写到上级，转回来附了领导批示「请查实处理」。信里反映{subject}的事，{days}了还没动静。你把信看了三遍。',
    slots: { person: { kind: 'person' }, subject: { kind: 'word' }, days: { kind: 'days' } },
    opts: [
      { tier: 'great', mods: {}, text: '定专人专班核查，事实、责任、整改分开写，办结情况向批示领导书面报告' },
      { tier: 'good', mods: {}, text: '批转核查，明确时限和责任人' },
      { tier: 'pass', mods: {}, text: '按信访程序转办，跟踪结果' },
      { tier: 'poor', mods: {}, text: '回一份「情况基本属实、正在整改」了事' }
    ] }

];
