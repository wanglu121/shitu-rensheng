/* _dev/gen-frames-own-e.js —— 生成器框架库：own 来源 · E 格位（E2/E3/E5/E7 各 2 变体）
 * 约束：E 格（内设机构负责人）禁 clerical；size 1.0~2.0。 */
module.exports = [

  { cell: 'E2', affair: 'executive', size: 1.0, scope: 'internal', u: 0, p: 1, d: 0,
    title: '上会材料会前一天还没齐',
    body: '明天上会研究{subject}，材料还缺{dept}的那部分。对方说经办出差了，材料「周五前给」。会期改不得，主要领导等着要结论。',
    slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
    opts: [
      { tier: 'great', mods: {}, text: '催经办远程传材料，缺的部分先按已有材料拟底稿，会前送到各位委员手上' },
      { tier: 'good', mods: {}, text: '催到材料再上会，会期顺延半天' },
      { tier: 'pass', mods: {}, text: '材料不齐也上会，会上口头补充' },
      { tier: 'poor', mods: {}, text: '取消议题，下次再说' }
    ] },

  { cell: 'E2', affair: 'executive', size: 1.0, scope: 'internal', u: 0, p: 0, d: 0,
    title: '两个会撞在同一天上午',
    body: '{subject}的专题会和上级的视频会排在同一天上午，主要领导两个都要出席。办公室把排期的矛盾推给了你。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '和上级联系调整视频会时间；调不动就提出「领导出席视频会、专题会委托主持」的方案' },
      { tier: 'good', mods: {}, text: '把专题会改到下午，通知相关人员' },
      { tier: 'pass', mods: {}, text: '两个会都按原时间开，领导自己取舍' },
      { tier: 'poor', mods: {}, text: '让两个会都改期，谁催改谁的' }
    ] },

  { cell: 'E3', affair: 'deliberative', size: 1.0, scope: 'internal', u: 0, p: 1, d: 0,
    title: '科务会上为{subject}吵起来了',
    body: '科务会研究{subject}，两位老科员意见相反：一个说按惯例办，一个说按新规定办。新规定是去年发的，惯例是十年的。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '按新规定办，把新旧差异和过渡安排写清，报分管领导备案' },
      { tier: 'good', mods: {}, text: '按新规定办，老办法涉及的存量个案单独理出来' },
      { tier: 'pass', mods: {}, text: '存量按惯例、增量按新规' },
      { tier: 'poor', mods: {}, text: '搁置，等领导表态' }
    ] },

  { cell: 'E3', affair: 'executive', size: 1.0, scope: 'internal', u: 0, p: 0, d: 0,
    title: '{subject}的活没人想接',
    body: '{subject}来了件不大不小的活，费时不出彩。科里两个人互相推：一个说手头有报表，一个说马上要下点。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '你先接住，按轻重分给两人搭手，完成后在周例会上把分工说清' },
      { tier: 'good', mods: {}, text: '指定一人主办、一人配合，限期完成' },
      { tier: 'pass', mods: {}, text: '自己先干着，下不为例' },
      { tier: 'poor', mods: {}, text: '谁也不派，压到自己手上慢慢拖' }
    ] },

  { cell: 'E5', affair: 'executive', size: 1.0, scope: 'internal', u: 1, p: 0, d: 0,
    title: '三个人五摊活，{subject}的活没人干',
    body: '科里三个人五摊活，{subject}的经办休产假，活全压在剩下的人身上。加班到晚上十点，还是漏了一件急件。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '把五摊活按重要度理出清单，申请借调一人，过渡期分工和时限明确到人' },
      { tier: 'good', mods: {}, text: '先借调一人顶岗，把急件优先排掉' },
      { tier: 'pass', mods: {}, text: '让大家轮流兼着，能扛几天扛几天' },
      { tier: 'poor', mods: {}, text: '把不急的活往后压，出了问题再说' }
    ] },

  { cell: 'E5', affair: 'executive', size: 1.0, scope: 'internal', u: 0, p: 1, d: 0,
    title: '{subject}的经费科目超了',
    body: '半年还没过完，{subject}的经费科目已经用了八成。财务说超支要写说明，科室说后半年还有三件事等着花钱。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '把已用和待支逐笔列出，该停的停、该调的调科目，说明提前写好报财务' },
      { tier: 'good', mods: {}, text: '先压后半年非急支出，向财务报调剂申请' },
      { tier: 'pass', mods: {}, text: '按进度花钱，超支说明年底一起写' },
      { tier: 'poor', mods: {}, text: '把今年剩的活记到明年头上，今年先平账' }
    ] },

  { cell: 'E7', affair: 'executive', size: 1.0, scope: 'internal', u: 0, p: 0, d: 1,
    title: '{subject}的台账入账晚了两个月',
    body: '{subject}的台账按月该入账，四月起的还没录。经办说「忙忘了」，现在月报要用，历史数和报表对不上。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '连夜把欠账补录，注明补录原因和时间，以后每月月底固定核一次' },
      { tier: 'good', mods: {}, text: '把欠的两个月补录，备注原因' },
      { tier: 'pass', mods: {}, text: '只补本月，历史差异写说明' },
      { tier: 'poor', mods: {}, text: '按报表数倒填台账，先对上再说' }
    ] },

  { cell: 'E7', affair: 'executive', size: 1.0, scope: 'internal', u: 0, p: 1, d: 0,
    title: '{subject}的年度总结，两个科室抢功劳',
    body: '年度总结里{subject}的亮点该归谁？两个科室各写了一版，都说自己是主责。你看了原始分工，其实两家都只干了一半。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '按原始分工写实，主责配合都列上，总结里把协作机制写一句' },
      { tier: 'good', mods: {}, text: '按分工写，主责在前、配合在后' },
      { tier: 'pass', mods: {}, text: '写成「相关科室共同完成」' },
      { tier: 'poor', mods: {}, text: '谁先报的按谁的写' }
    ] }

];
