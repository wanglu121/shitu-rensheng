/* _dev/gen-frames-bureau.js —— 生成器框架库：bureau 来源（C1/D2/E2 各 2 变体）
 * 上级交办：要数要表、限时报送、督办件、预警函、迎检、汇报材料。 */
module.exports = [

  { cell: 'C1', affair: 'executive', size: 0.5, scope: 'internal', u: 0, p: 1, d: 0,
    title: '上级要{subject}的数，两个口径打架',
    body: '上级业务口要{subject}的年报数，上级综合口要的口径不一样。{dept}问按哪个报。你翻了翻，两个文件都是红头的。',
    slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
    opts: [
      { tier: 'great', mods: {}, text: '把两个口径的差异列出来，分别按各自口径出数，附说明留痕' },
      { tier: 'good', mods: {}, text: '先按业务口口径报，综合口的去电说明' },
      { tier: 'pass', mods: {}, text: '按去年的报法报，口径不变' },
      { tier: 'poor', mods: {}, text: '哪个催得急按哪个报，另一边装没看见' }
    ] },

  { cell: 'C1', affair: 'clerical', size: 0.5, scope: 'internal', u: 1, p: 1, d: 0,
    title: '上级的表{days}内要，还差三个单位',
    body: '上级布置的{subject}报表{days}内要报，{dept}等三个单位到现在没交。电话催了两轮，都说「在核」。你盯着倒计时。',
    slots: { subject: { kind: 'word' }, days: { kind: 'days' }, dept: { kind: 'dept' } },
    opts: [
      { tier: 'great', mods: {}, text: '把三个单位的经办人和分管都催到，今天下班前交不上来的列名单报分管领导' },
      { tier: 'good', mods: {}, text: '再催一轮，交不上来的先用旧数代替并备注' },
      { tier: 'pass', mods: {}, text: '有多少报多少，缺的说明原因' },
      { tier: 'poor', mods: {}, text: '替他们把数估了填上' }
    ] },

  { cell: 'D2', affair: 'executive', size: 1.0, scope: 'internal', u: 1, p: 2, d: 0,
    title: '上级督办件：{subject}的责任要说明',
    body: '上级督办件下来，要就{subject}问题说明责任和整改，{days}内报。初稿把责任写成「经办人个人疏失」，可你看过流程，卡点其实在审批环节。',
    slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
    opts: [
      { tier: 'great', mods: {}, text: '按流程逐环节还原责任，整改措施对应到环节，实事求是上报' },
      { tier: 'good', mods: {}, text: '把审批环节的问题补进说明，整改写实' },
      { tier: 'pass', mods: {}, text: '按初稿报，加一句「举一反三」' },
      { tier: 'poor', mods: {}, text: '把责任都推给已调走的经办人' }
    ] },

  { cell: 'D2', affair: 'executive', size: 1.0, scope: 'internal', u: 1, p: 1, d: 1,
    title: '{subject}的预警函到了',
    body: '上级发来关于{subject}的预警函，点了两类风险。函上要求「举一反三、自查自纠」。{dept}说「我们这没有这类事」。',
    slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
    opts: [
      { tier: 'great', mods: {}, text: '按函点风险逐类自查，查实即改，查不实的也留自查记录，书面回复上级' },
      { tier: 'good', mods: {}, text: '组织一轮自查，把结果报上级' },
      { tier: 'pass', mods: {}, text: '转发{dept}自查，收个回执' },
      { tier: 'poor', mods: {}, text: '回函「经查无此类问题」，不查' }
    ] },

  { cell: 'E2', affair: 'executive', size: 1.0, scope: 'internal', u: 0, p: 1, d: 0,
    title: '上级要来查{subject}，台账先自查一遍',
    body: '上级要来查{subject}，办公室组织先自查。翻台账发现：两年前的记录缺了半年，签字栏有三处代签。距检查还有{days}。',
    slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
    opts: [
      { tier: 'great', mods: {}, text: '缺的半年按原始凭证补台账并注明补录，代签的找本人补认，形成自查报告' },
      { tier: 'good', mods: {}, text: '能补的补，补不了的写情况说明' },
      { tier: 'pass', mods: {}, text: '把台账「理顺」再说，字迹统一些' },
      { tier: 'poor', mods: {}, text: '连夜补签，日期都写当年的' }
    ] },

  { cell: 'E2', affair: 'executive', size: 1.0, scope: 'internal', u: 0, p: 0, d: 0,
    title: '汇报材料第三稿被打回',
    body: '关于{subject}的汇报材料打到第三稿，上级联络员说「成绩太多，问题太少」。{dept}坚持「问题写多了影响考核」。',
    slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
    opts: [
      { tier: 'great', mods: {}, text: '问题部分按自查清单写实，成绩数据逐个核对，第四稿送主要领导定稿' },
      { tier: 'good', mods: {}, text: '把问题部分扩充，删两处虚的成绩' },
      { tier: 'pass', mods: {}, text: '问题部分加一段「存在不足」，各打五十大板' },
      { tier: 'poor', mods: {}, text: '原稿再报一次，赌他们忘了说过什么' }
    ] }

];
