/* _dev/gen-frames-cross.js —— 生成器框架库：cross 来源（M3/D5/P3/E5 各 2 变体）
 * 跨部门转交/协调：牵头推诿、联合行动、配套资金、重复检查、联席机制、配合函、借人。 */
module.exports = [

  { cell: 'M3', affair: 'deliberative', size: 1.5, scope: 'external', u: 0, p: 2, d: 0,
    title: '{subject}的牵头权，两个部门都不要',
    body: '关于{subject}的整治任务，文件里写「相关部门按职责配合」，可真到分工时，两个部门都说主责在对方。任务眼看要砸在手里，只能上会定。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '按职权法定原则当场定牵头单位，配合事项逐条写进纪要，定不了的报上级明确' },
      { tier: 'good', mods: {}, text: '指定牵头单位，配套责任写清' },
      { tier: 'pass', mods: {}, text: '成立联合专班，两家共担' },
      { tier: 'poor', mods: {}, text: '先不明确，等上级点名' }
    ] },

  { cell: 'M3', affair: 'executive', size: 1.5, scope: 'external', u: 1, p: 1, d: 0,
    title: '{subject}联合行动，进驻名单把不准',
    body: '{subject}的联合行动定了日子，两家单位的进驻名单对不上：一家要全面查，一家只查重点。行动前一晚，方案还没合成一份。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '按「名单合并、重点优先」合成一份，权限内当场定，越权事项一律砍掉' },
      { tier: 'good', mods: {}, text: '按重点清单合成方案，两家签字确认' },
      { tier: 'pass', mods: {}, text: '各查各的，行动后互通结果' },
      { tier: 'poor', mods: {}, text: '按对方给的名单走，出事再说' }
    ] },

  { cell: 'D5', affair: 'executive', size: 1.0, scope: 'external', u: 1, p: 1, d: 0,
    title: '{subject}的配套资金，财政和主管部门在等对方',
    body: '{subject}的上级资金已到，可配套部分财政说「先看部门意见」，主管部门说「先看财政盘子」。项目单位两项材料都交了{days}，工等不起。',
    slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
    opts: [
      { tier: 'great', mods: {}, text: '把两家的口径和资金余量摆到一张表，提请分管领导拍个头，配套方案书面明确' },
      { tier: 'good', mods: {}, text: '分别约谈两家，一周内给配套意见' },
      { tier: 'pass', mods: {}, text: '让项目单位先垫资，手续后补' },
      { tier: 'poor', mods: {}, text: '继续等，反正急的又不是你' }
    ] },

  { cell: 'D5', affair: 'executive', size: 0.5, scope: 'external', u: 0, p: 1, d: 0,
    title: '{org}一个月被查了四回，投诉到了你这里',
    body: '{org}把投诉信转到了你手上：一个月里四拨人上门检查{subject}，各部门都有依据。企业说「厂门快被查穿了」。',
    slots: { org: { kind: 'org' }, subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '把四家单位的检查依据和频次核一遍，推行「综合查一次」，结果互认' },
      { tier: 'good', mods: {}, text: '约四家单位协调，同类事项合并检查' },
      { tier: 'pass', mods: {}, text: '给企业回个电话，说明各部门职权' },
      { tier: 'poor', mods: {}, text: '回一句「都有手续」，让企业配合' }
    ] },

  { cell: 'P3', affair: 'deliberative', size: 1.5, scope: 'external', u: 0, p: 2, d: 0,
    title: '{subject}的建议案，两个部门各答各的',
    body: '关于{subject}的建议案转来两份答复：主管部门说「条件不成熟」，协办部门说「建议很好」。代表那边已经第二次催问办理结果。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '把两份答复捏成一份，明确「哪条办、哪条缓、哪条不办」和理由，约代表当面答复' },
      { tier: 'good', mods: {}, text: '退回两部门合出一份答复，限期重报' },
      { tier: 'pass', mods: {}, text: '按两份答复的口径综合后转代表' },
      { tier: 'poor', mods: {}, text: '把两份都转给代表，让代表自己看' }
    ] },

  { cell: 'P3', affair: 'deliberative', size: 2.0, scope: 'external', u: 0, p: 1, d: 0,
    title: '{subject}的联席机制空转半年',
    body: '{subject}的联席会议制度挂了牌，半年只开过一次会，纪要上的三项任务一项没动。牵头单位说「约不齐人」，你决定在常委会上把这事提一提。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '把联席机制运行情况列入常委会议题，定召集频次和追责口径，纪要任务逐项销号' },
      { tier: 'good', mods: {}, text: '批转牵头单位限期整改，季度报运行情况' },
      { tier: 'pass', mods: {}, text: '会上提一句要求，不作决定' },
      { tier: 'poor', mods: {}, text: '机制的事就这样，别把关系搞僵' }
    ] },

  { cell: 'E5', affair: 'executive', size: 1.0, scope: 'external', u: 0, p: 1, d: 0,
    title: '{dept}的配合函到了，要人要数据',
    body: '{dept}发来配合函：{subject}的专项要借你科里一人、还要三年内的全套数据，{days}内回函。人本来就紧，数据里还有两块涉敏的。',
    slots: { dept: { kind: 'dept' }, subject: { kind: 'word' }, days: { kind: 'days' } },
    opts: [
      { tier: 'great', mods: {}, text: '人按程序借，数据按「能共享的共享、涉敏的脱敏」，回函把边界写清' },
      { tier: 'good', mods: {}, text: '借一人，数据先给非敏部分' },
      { tier: 'pass', mods: {}, text: '回函说明困难，商量缩范围' },
      { tier: 'poor', mods: {}, text: '拖着不回，等他们来催' }
    ] },

  { cell: 'E5', affair: 'executive', size: 1.0, scope: 'external', u: 1, p: 0, d: 0,
    title: '{subject}的活被摊到科里，没商量',
    body: '{subject}的专项整治分解表里，你科里多了三项任务，是牵头部门按「谁相关谁参与」摊来的。科里人手本来就满。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '按职责把三项理一遍：该接的接，不该接的书面说明依据，别闷头全吞' },
      { tier: 'good', mods: {}, text: '接两项，推一项，向分管领导报告' },
      { tier: 'pass', mods: {}, text: '全接了，加班干' },
      { tier: 'poor', mods: {}, text: '应付着填表，反正台账能对上' }
    ] }

];
