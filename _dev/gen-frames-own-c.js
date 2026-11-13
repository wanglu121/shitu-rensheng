/* _dev/gen-frames-own-c.js —— 生成器框架库：own 来源 · C 格位（C1/C4/C5/C7 各 2 变体）
 * 字段：cell/affair/size/scope/u(rgency)/p(riority)/d(ecay)/title/body/slots/opts
 * 约束：C 格 affair 禁 deliberative；C 格 size ≤1.0；占位符须在 slots 声明。 */
module.exports = [

  { cell: 'C1', affair: 'executive', size: 0.5, scope: 'internal', u: 0, p: 1, d: 0,
    title: '{subject}摸底表两边的数对不上',
    body: '上级要的{subject}摸底表下班前要报。{dept}报来的数和台账差了一截，经办人说台账是去年的，今年新增的还没录进去。表上还有两个空栏，问就是「不好填」。',
    slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
    opts: [
      { tier: 'great', mods: {}, text: '把差数逐项对到台账和底册，空栏打电话问清再填，重报前留一份底稿' },
      { tier: 'good', mods: {}, text: '差数按台账改，空栏问清补上，下班前报出去' },
      { tier: 'pass', mods: {}, text: '按报来的数先报，备注「数据由{dept}提供」' },
      { tier: 'poor', mods: {}, text: '照上年的表改个日期报上去' }
    ] },

  { cell: 'C1', affair: 'clerical', size: 0.5, scope: 'internal', u: 0, p: 0, d: 0,
    title: '{subject}的初稿被圈了三处',
    body: '你起草的{subject}初稿转到主任手里，圈了三处：一处要加数，一处要删说法，一处批了「再想想」。下午要报分管领导，改不完就得带着红圈去。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '三处逐条改，拿不准的那处写两个方案供选，改完先请老同事过一眼再送' },
      { tier: 'good', mods: {}, text: '三处按批注改完，送主任复核后再报分管' },
      { tier: 'pass', mods: {}, text: '能改的改，改不动的原文保留，附一句情况说明' },
      { tier: 'poor', mods: {}, text: '把批注当成没看见，原稿再送一遍' }
    ] },

  { cell: 'C4', affair: 'executive', size: 0.5, scope: 'internal', u: 1, p: 1, d: 0,
    title: '{subject}的材料缺了两样，电话催到第三回',
    body: '{org}来办{subject}的手续，材料缺了必备的两样。对方说「跑了两趟了」，电话里已经带了火气。窗口按规定退件，人却不走，非要个准话。',
    slots: { subject: { kind: 'word' }, org: { kind: 'org' } },
    opts: [
      { tier: 'great', mods: {}, text: '缺件写成一次性告知单，能网上补的教他补，补齐当天优先受理' },
      { tier: 'good', mods: {}, text: '出一次性告知单，把补齐的路径和时限说清' },
      { tier: 'pass', mods: {}, text: '按规定退件，附告知单' },
      { tier: 'poor', mods: {}, text: '先收下再说，缺的让他们回头自己想办法' }
    ] },

  { cell: 'C4', affair: 'clerical', size: 0.5, scope: 'internal', u: 0, p: 0, d: 1,
    title: '{subject}的台账和系统对不上',
    body: '月底对账，{subject}的纸质台账、业务系统、财务报表三个数不一样。系统里有两笔是重复录入，台账上有一笔漏登。谁先错的已经说不清。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '三本账逐笔核对，把重复和漏登的更正留痕，顺手写一条月度对账的流程建议' },
      { tier: 'good', mods: {}, text: '把差异逐笔找出来更正，备注原因' },
      { tier: 'pass', mods: {}, text: '按系统数为准，台账补登' },
      { tier: 'poor', mods: {}, text: '把台账数字改成和报表一致，先糊弄过这个月' }
    ] },

  { cell: 'C5', affair: 'clerical', size: 0.5, scope: 'internal', u: 0, p: 1, d: 0,
    title: '{amount}的报销单压了一周',
    body: '一张{amount}的差旅报销单在你手里压了一周：票据有一张连号，住宿标准超了半档。经办的同事说「大家都这么报」，财务说「你签了字才能过」。',
    slots: { amount: { kind: 'money' } },
    opts: [
      { tier: 'great', mods: {}, text: '超标部分按标准核减，连号票据让经办写说明，当天的数当天结清' },
      { tier: 'good', mods: {}, text: '按标准核减超标部分，其余照报' },
      { tier: 'pass', mods: {}, text: '退回让经办自己找财务说明' },
      { tier: 'poor', mods: {}, text: '睁只眼闭只眼签了，反正不是自己的钱' }
    ] },

  { cell: 'C5', affair: 'executive', size: 1.0, scope: 'internal', u: 0, p: 1, d: 1,
    title: '{subject}的指标只剩三分之一，两边都在催',
    body: '今年的{subject}指标只剩三分之一，{dept}说重点项目不能停，另一边说民生部分一条不能减。两头都有道理，谁也不肯让。',
    slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
    opts: [
      { tier: 'great', mods: {}, text: '把指标余量和两个口子的刚性需求列在同一张表上，按轻重缓急排方案报领导定' },
      { tier: 'good', mods: {}, text: '列出余量和需求，按轻重缓急拟分配方案' },
      { tier: 'pass', mods: {}, text: '按上报先后各分一半，先保眼前' },
      { tier: 'poor', mods: {}, text: '谁催得凶先给谁，剩下的下月再说' }
    ] },

  { cell: 'C7', affair: 'executive', size: 0.5, scope: 'internal', u: 1, p: 1, d: 0,
    title: '{subject}的月报要报，数还没核',
    body: '{subject}的月报下午四点前要报。{dept}报上来的数比上月猛增一截，电话问，对方说「按领导要求调的」。你核还是不核？',
    slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
    opts: [
      { tier: 'great', mods: {}, text: '让{dept}把增量构成逐项列出来，异常的写清原因，核完再报' },
      { tier: 'good', mods: {}, text: '把异常增量问清原因，书面留痕后再报' },
      { tier: 'pass', mods: {}, text: '按报来的数报，备注「数据来源{dept}」' },
      { tier: 'poor', mods: {}, text: '照报，月报嘛，下月再调回来就是' }
    ] },

  { cell: 'C7', affair: 'clerical', size: 0.5, scope: 'internal', u: 0, p: 0, d: 0,
    title: '年终归档，{subject}的卷宗缺了三页',
    body: '年终归档，{subject}的卷宗翻出来缺了三页签批单。经手人换了两茬，谁也说不清在哪。档案室说缺页的卷宗验收不过。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '按经办记录逐笔补齐复印件并注明补档原因，写进归档说明' },
      { tier: 'good', mods: {}, text: '能补的补，补不到的列清单说明' },
      { tier: 'pass', mods: {}, text: '卷宗里夹一张缺页说明，先过关' },
      { tier: 'poor', mods: {}, text: '抽掉目录里对应条目，装作没有这三页' }
    ] }

];
