/* _dev/gen-frames-own-mp.js —— 生成器框架库：own 来源 · M/P 格位（M3/M5/M6、P2/P3/P6 各 2）
 * 约束：M/P 禁 clerical；P 的 executive/service 为 brief（列席/把关视角）；P size ≥1.5。 */
module.exports = [

  { cell: 'M3', affair: 'deliberative', size: 1.5, scope: 'internal', u: 0, p: 2, d: 0,
    title: '{subject}的两个方案摆上会',
    body: '班子会研究{subject}，两个方案：一个花钱少见效慢，一个投入大但有亮点。分管领导各推各的，列席的科室长都不敢先表态。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '让两案把风险和钱数摆到桌面，按程序拍板，落选方案转入储备并说明理由' },
      { tier: 'good', mods: {}, text: '拍板其中一个，要求把另一案的可取处吸收进来' },
      { tier: 'pass', mods: {}, text: '再放一个月，让两案都补充论证' },
      { tier: 'poor', mods: {}, text: '按和自己走得近的那位领导的意见定' }
    ] },

  { cell: 'M3', affair: 'deliberative', size: 1.5, scope: 'internal', u: 0, p: 1, d: 0,
    title: '临时加塞的{subject}议题',
    body: '明天班子会的议程排定了，分管领导临时要求加{subject}的议题，材料今晚才送来。办公室问你怎么排。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '材料先发各位委员提前看，议题上会但把表决挪到下次，先把话说透' },
      { tier: 'good', mods: {}, text: '同意加议题，要求材料连夜补齐发出' },
      { tier: 'pass', mods: {}, text: '本次只听取不决策，下次再议' },
      { tier: 'poor', mods: {}, text: '照加，会上现看现定' }
    ] },

  { cell: 'M5', affair: 'deliberative', size: 1.5, scope: 'internal', u: 0, p: 2, d: 0,
    title: '{subject}的盘子怎么切，等你拍板',
    body: '{subject}的年度盘子摆上会：保障运转是刚性，创建亮点要加码，偿债支出不能拖。三块加起来超了收入一成。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '按「保刚性、压一般、缓亮点」定盘子，超支部分列明来源和责任再签批' },
      { tier: 'good', mods: {}, text: '先保刚性支出，亮点按七成安排' },
      { tier: 'pass', mods: {}, text: '按部门基数同比压缩一轮' },
      { tier: 'poor', mods: {}, text: '都答应下来，缺口往明年挪' }
    ] },

  { cell: 'M5', affair: 'executive', size: 1.5, scope: 'internal', u: 0, p: 2, d: 0,
    title: '{amount}的大额支出等你签批',
    body: '{subject}的一笔{amount}支出按规定要你签批。财务核了形式要件都齐，可你记得这笔事在班子会上没议过。',
    slots: { subject: { kind: 'word' }, amount: { kind: 'money' } },
    opts: [
      { tier: 'great', mods: {}, text: '先补上会程序再签，让办公室把议题列入下次班子会' },
      { tier: 'good', mods: {}, text: '签批，但要求把会议补充说明附在凭证后' },
      { tier: 'pass', mods: {}, text: '先签，口头跟班子成员通个气' },
      { tier: 'poor', mods: {}, text: '直接签了，程序的事没人追究' }
    ] },

  { cell: 'M6', affair: 'supervisory', size: 1.5, scope: 'internal', u: 0, p: 2, d: 0,
    title: '{subject}的问责名单，报上来三个人',
    body: '{subject}出了纰漏，{dept}报来的问责名单是三个基层经办。可你了解，方案是班子定的，经办只是照办。名单签不签？',
    slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
    opts: [
      { tier: 'great', mods: {}, text: '退回重报，按「谁决策谁担责」把责任分层，该上追的写明依据' },
      { tier: 'good', mods: {}, text: '要求把决策环节的责任一并说清再报' },
      { tier: 'pass', mods: {}, text: '按报来的名单批，加一句「举一反三」' },
      { tier: 'poor', mods: {}, text: '签了，基层担着，班子落个清静' }
    ] },

  { cell: 'M6', affair: 'supervisory', size: 1.5, scope: 'internal', u: 1, p: 1, d: 0,
    title: '督查组要来，{subject}是必看点',
    body: '上级督查组下周到，{subject}是必看点位。{dept}问要不要「把墙面先粉一粉」。你记得这块去年刚整过，问题还在。',
    slots: { subject: { kind: 'word' }, dept: { kind: 'dept' } },
    opts: [
      { tier: 'great', mods: {}, text: '按现状迎检，把整改中的事项和时限做成展板讲清楚' },
      { tier: 'good', mods: {}, text: '把能快速整改的三件事先落掉，其余如实说明' },
      { tier: 'pass', mods: {}, text: '让{dept}按常规准备，不特意布置' },
      { tier: 'poor', mods: {}, text: '连夜粉墙遮丑，台账按完成填' }
    ] },

  { cell: 'P2', affair: 'deliberative', size: 1.5, scope: 'internal', u: 0, p: 2, d: 0,
    title: '{subject}要上会，先过你这一关',
    body: '{subject}的方案按程序上会前送你把关。材料很厚，但核心的就一条：钱从哪来没落实。分管领导催着排议题。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '把资金缺口和两条替代路径写成一页纸退回，成熟再上会' },
      { tier: 'good', mods: {}, text: '要求补齐资金来源后再排议题' },
      { tier: 'pass', mods: {}, text: '同意上会，会上把资金问题摆到桌面' },
      { tier: 'poor', mods: {}, text: '照排，先议起来再说' }
    ] },

  { cell: 'P2', affair: 'deliberative', size: 2.0, scope: 'internal', u: 0, p: 2, d: 0,
    title: '{subject}的干军事，两位候选摆不平',
    body: '{subject}的负责人空缺，组织部门报来两个人选：一个资历老、稳；一个能力强、有争议。会前的意见已经分成两拨。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '把两人的实绩和反映逐条核实，按程序先议干部再定，争议点摆到桌面' },
      { tier: 'good', mods: {}, text: '按程序上会表决，会前逐一听取班子成员意见' },
      { tier: 'pass', mods: {}, text: '先明确一位主持工作，观察半年' },
      { tier: 'poor', mods: {}, text: '按谁活动得积极定谁' }
    ] },

  { cell: 'P3', affair: 'deliberative', size: 1.5, scope: 'internal', u: 0, p: 2, d: 0,
    title: '{subject}的议题，会上两种声音',
    body: '常委会审议{subject}，一种意见要抓紧干，一种意见要再等等看。分管领导讲完，大家都看你。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '拍板干，但把风险点和退出机制写进纪要，责任到人' },
      { tier: 'good', mods: {}, text: '拍板按稳妥方案干，先试点后推开' },
      { tier: 'pass', mods: {}, text: '再调研一个月，下次会定' },
      { tier: 'poor', mods: {}, text: '不表态，让分管领导自己担着干' }
    ] },

  { cell: 'P3', affair: 'deliberative', size: 2.0, scope: 'internal', u: 0, p: 2, d: 0,
    title: '上级来了新精神，{subject}要对表',
    body: '上级新精神下来，{subject}的既定安排有两条要调。班子会前，几位委员先来找你探口风。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '按新精神逐条对表，该调的调，调整理由和影响写清，会上统一后再发文' },
      { tier: 'good', mods: {}, text: '先把明显冲突的两条停了，其余照旧' },
      { tier: 'pass', mods: {}, text: '发个通知要求对表，具体由分管去办' },
      { tier: 'poor', mods: {}, text: '先按原安排干，等上级催了再说' }
    ] },

  { cell: 'P6', affair: 'supervisory', size: 1.5, scope: 'internal', u: 0, p: 2, d: 0,
    title: '{subject}的问责议题，材料送到你案头',
    body: '{subject}的问责材料按程序送你审：拟问责两人，其中一人是重要岗位的骨干。分管领导的意见是「往前追一追」。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '按事实和纪法定性，该谁的责任谁担，程序一步不缺' },
      { tier: 'good', mods: {}, text: '同意问责，但要求把事实部分再核一遍' },
      { tier: 'pass', mods: {}, text: '按分管意见办' },
      { tier: 'poor', mods: {}, text: '压下来不议，护一护骨干' }
    ] },

  { cell: 'P6', affair: 'supervisory', size: 1.5, scope: 'internal', u: 1, p: 1, d: 0,
    title: '督查汇报会，{subject}排在最后',
    body: '督查汇报会开了一上午，轮到{subject}时已过饭点。材料念得干巴巴，问题部分一句带过。你打断了汇报。',
    slots: { subject: { kind: 'word' } },
    opts: [
      { tier: 'great', mods: {}, text: '让汇报跳过成绩直接讲问题和整改，当场点名两件拖而未决的事定责任' },
      { tier: 'good', mods: {}, text: '要求补充问题部分，限期整改' },
      { tier: 'pass', mods: {}, text: '听完，批一句「抓好落实」' },
      { tier: 'poor', mods: {}, text: '早点散会，大家都体面' }
    ] }

];
