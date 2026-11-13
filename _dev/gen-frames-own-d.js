/* _dev/gen-frames-own-d.js —— 生成器框架库：own 来源 · D 格位（D1/D2/D4/D5/D6 各 2 变体）
 * 约束：D 格 deliberative 为 brief（只提方案不拍板）；size ≤1.5。 */
module.exports = [

  { cell: 'D1', affair: 'executive', size: 1.0, scope: 'internal', u: 0, p: 1, d: 0,
    title: '领导点了{subject}，科室报来两个思路',
    body: '主要领导在会上点了{subject}，科室连夜报来两个思路：一个求稳，按既有政策打磨；一个求亮点，要出新提法。两个都能写，预算差着一大截。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '两个思路各写一页利弊和钱数，附上你的倾向，一并报主要领导定' },
      { tier: 'good', mods: {}, text: '让科室把两个思路的成本和风险写清，先报分管碰一下' },
      { tier: 'pass', mods: {}, text: '按求稳的思路往前推，亮点明年再说' },
      { tier: 'poor', mods: {}, text: '顺着领导最后一句的语气定，领导说啥就是啥' }
    ] },

  { cell: 'D1', affair: 'executive', size: 0.5, scope: 'internal', u: 0, p: 1, d: 0,
    title: '{dept}的请示放了你三天',
    body: '{dept}请示{subject}的文在你桌上放了三天：按政策能办，但今年口径收了，批了就是开先例。催办的电话已经打到办公室。',
    slots: { dept: { kind: 'dept' }, subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '把政策依据和今年口径的变化写成两行纸，提出「个案从严、面上从紧」的意见报主要领导' },
      { tier: 'good', mods: {}, text: '签「按现行口径暂缓」，把理由说清退回' },
      { tier: 'pass', mods: {}, text: '电话里先稳住，让{dept}补一份情况说明' },
      { tier: 'poor', mods: {}, text: '先批了，口径的事以后再说' }
    ] },

  { cell: 'D2', affair: 'executive', size: 1.0, scope: 'internal', u: 0, p: 2, d: 0,
    title: '{subject}的两个方案，两位分管意见相左',
    body: '{subject}的两个方案分别得了两位分管领导的认可：一个要快，先干起来；一个要稳，把程序走足。协调会开到一半，谁也没说服谁。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '把两案的差异点、风险、钱数列成对照表，提请主要领导上会定' },
      { tier: 'good', mods: {}, text: '先按程序足的方案推，快方案做前期' },
      { tier: 'pass', mods: {}, text: '拼一个折中方案，两边都不得罪' },
      { tier: 'poor', mods: {}, text: '谁级别高听谁的，材料按领导口径改' }
    ] },

  { cell: 'D2', affair: 'executive', size: 0.5, scope: 'internal', u: 0, p: 1, d: 0,
    title: '{subject}的方案里有一条踩了线',
    body: '{subject}的方案总体可行，但其中一条补助口径越了现行政策半步。起草科室说「别的地方都这么干」。签还是不签？',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '把越线那一条改成合规口径，附政策依据退回修改，其余部分先过' },
      { tier: 'good', mods: {}, text: '要求删改越线条款后再上会' },
      { tier: 'pass', mods: {}, text: '照报，把风险写进请示里' },
      { tier: 'poor', mods: {}, text: '签了，出了事再说' }
    ] },

  { cell: 'D4', affair: 'executive', size: 0.5, scope: 'internal', u: 1, p: 1, d: 1,
    title: '一份会签单在你这里卡了{days}',
    body: '{subject}的会签单在两个科室之间来回踢了{days}：一个说要先看资金，一个说要先看用地。眼看节点要过，谁也不肯先落笔。',
    slots: { subject: { kind: 'word' }, days: { kind: 'days' } },
    opts: [
      { tier: 'great', mods: {}, text: '定会签顺序和时限，超时视为无意见，把规矩立成科室间的流程' },
      { tier: 'good', mods: {}, text: '当面把两个科室叫到一起，当场定顺序' },
      { tier: 'pass', mods: {}, text: '让主办科室先签，其余后补' },
      { tier: 'poor', mods: { overreach: 1 }, text: '你替他们都签了，先把事办了' }
    ] },

  { cell: 'D4', affair: 'supervisory', size: 1.0, scope: 'external', u: 0, p: 1, d: 1,
    title: '现场核查和{dept}报的台账对不上',
    body: '去现场核查{subject}，台账上写「已完成」，现场还是半拉子。{dept}的陪同人员一直打圆场，说「下个月肯定完」。',
    slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
    opts: [
      { tier: 'great', mods: {}, text: '按现场实况写核查记录，要求限期整改并列入下月回头看' },
      { tier: 'good', mods: {}, text: '现场指出问题，限期整改' },
      { tier: 'pass', mods: {}, text: '记录在案，让{dept}出书面进度承诺' },
      { tier: 'poor', mods: {}, text: '把「已完成」改成「基本完成」，大家都好看' }
    ] },

  { cell: 'D5', affair: 'executive', size: 1.0, scope: 'internal', u: 0, p: 2, d: 0,
    title: '{amount}的资金，三个单位都伸了手',
    body: '{subject}的{amount}资金盘子就这么多，三个单位报的需求加起来超了一倍。都说是刚需，都有文件依据。',
    slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
    opts: [
      { tier: 'great', mods: {}, text: '按政策刚性、绩效、进度三项打分排序，方案上会，过程留痕' },
      { tier: 'good', mods: {}, text: '按轻重缓急拟分配方案报领导' },
      { tier: 'pass', mods: {}, text: '按申报比例匀着切' },
      { tier: 'poor', mods: {}, text: '谁跟得紧给谁，剩下的下次再补' }
    ] },

  { cell: 'D5', affair: 'deliberative', size: 1.0, scope: 'internal', u: 0, p: 1, d: 0,
    title: '{subject}的指标不够分，得先拿方案',
    body: '{subject}的年度指标缺口两成：按老办法切，两个重点单位明显不够；按新办法排，又怕别的单位有意见。方案得你先拿出来。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '拟「保重点+保基本」两档方案，把取舍标准写清，提请班子会定' },
      { tier: 'good', mods: {}, text: '按「保重点」拟方案，附基本盘说明' },
      { tier: 'pass', mods: {}, text: '按老办法切，谁有意见会上说' },
      { tier: 'poor', mods: {}, text: '先按关系远近私下沟通好了再上会' }
    ] },

  { cell: 'D6', affair: 'supervisory', size: 1.0, scope: 'internal', u: 1, p: 2, d: 1,
    title: '{subject}被点了名，整改报告{days}内要报',
    body: '上级督查把{subject}点了名，整改报告{days}内要报。{dept}的初稿全是「高度重视、立行立改」，具体措施一条没有。',
    slots: { subject: { kind: 'word' }, days: { kind: 'days' }, dept: { kind: 'dept' } },
    opts: [
      { tier: 'great', mods: {}, text: '逐条对问题列整改措施，每条有责任人和时限，销号标准写清' },
      { tier: 'good', mods: {}, text: '把措施落到事和人，时限明确' },
      { tier: 'pass', mods: {}, text: '按「高度重视+若干措施」的通用写法报' },
      { tier: 'poor', mods: {}, text: '把问题改个说法，写成「个别现象」' }
    ] },

  { cell: 'D6', affair: 'executive', size: 0.5, scope: 'internal', u: 1, p: 1, d: 0,
    title: '考核排名掉了，{subject}是短板',
    body: '季度考核排名掉了两位，{subject}是主要短板。主要领导要求写说明，{dept}想按「客观因素」写，你看了觉得站不住。',
    slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
    opts: [
      { tier: 'great', mods: {}, text: '把短板拆到具体事项和数，措施写成能考核的动作，报领导审定' },
      { tier: 'good', mods: {}, text: '把短板原因和改进措施写实' },
      { tier: 'pass', mods: {}, text: '按「客观因素+下步举措」两段写' },
      { tier: 'poor', mods: {}, text: '把排名口径再核一遍，换个算法规避' }
    ] }

];
