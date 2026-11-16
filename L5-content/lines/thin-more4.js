/* ==========================================================================
 * L5-content/lines/thin-more4.js
 * 说明：本文件头在「批量补槽位」脚本里被覆盖，此处补回 IIFE 与 addTemplates 外壳；
 *       模板正文只多了一处办理时限 {days}（用户 m18422「不应该一模一样」）。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var MORE4 = [
{
      id: 'samr.C1.d', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'supply',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '明年双随机抽查计划要报，抽查比例又涨了',
      body: '局里要报明年的双随机抽查计划，上级要求抽查比例再提高两个百分点，还要把新业态纳进清单。你手上只有去年的表，新增的校外托管、网络直播带货两块没人认领。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '把新增两块按企业数拆出抽查基数，比例按上限报，附一张按季度拆开的执行表' },
        { tier: 'good', mods: {}, text: '新增两块各报一个比例，其余沿用去年' },
        { tier: 'pass', mods: {}, text: '整份表照去年改个年份报上去' },
        { tier: 'poor', mods: {}, text: '把抽查比例报低一点，免得到时候完不成' }
      ]
    },
    {
      id: 'samr.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'supply',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '学校门口的小饭桌，家长群里在问哪家是备案的',
      body: '开学前一周，家长群里转了一张小饭桌红黑榜，说学校对面的家属院里有五家没备案的在营业。街道把单子转到所里，要求{days}内给答复。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '列明备案与未备案名单，未备案的当天上门核查、能整改的现场指导整改，结果反馈街道并公示' },
        { tier: 'good', mods: {}, text: '把已备案名单给街道，未备案的下周挨家去看' },
        { tier: 'pass', mods: {}, text: '回复「已关注，将加强巡查」' },
        { tier: 'poor', mods: {}, text: '让小饭桌自己去备案，先不动' }
      ]
    },
    {
      id: 'samr.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '罚没仓库堆到门口，去年扣的货还没处置',
      body: '仓库里去年扣的假冒白酒、过期食品堆到过道，处置要报批、要评估、要公开拍卖，处置费也要{money}。分管领导问你这些东西到底还剩多少、有没有到期必须销毁的。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, text: '盘一遍库存建台账，按「必须销毁/可拍卖/待结案」三类分开，随处置方案一并报批' },
        { tier: 'good', mods: {}, text: '先把过期的销毁掉，其余的等结案' },
        { tier: 'pass', mods: {}, text: '口头报个大数，说等年底统一处置' },
        { tier: 'poor', mods: {}, text: '让仓管自己看着办，别占过道' }
      ]
    },
    {
      id: 'samr.C7.d', affair: 'supervisory', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '季度立案数报上去，领导问为什么同比降了三成',
      body: '报表里立案数比去年同期少了三成，法制科说不是不办，是系统调整了统计口径。上级要一句能解释的话，还要看{place}的月度明细。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '调出新旧口径对照，把案件按类型拆开，说明哪些是口径差、哪些是真下降，附月度明细' },
        { tier: 'good', mods: {}, text: '写一条口径调整的说明，附上分月数字' },
        { tier: 'pass', mods: {}, text: '只写「受统计口径调整影响」' },
        { tier: 'poor', mods: {}, text: '把上月没录完的案子先补录进去，把数字拉上来' }
      ]
    },

    /* ==================== court 法院 ==================== */
    {
      id: 'court.C1.d', affair: 'clerical', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '全年庭审直播任务压到庭里，场次比去年多三成',
      body: '上级要求应播尽播，庭里分到的直播场次比去年多三成。书记员说设备只有一套，法警说押解任务排不开，排期表上已经撞了两场。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, attr: { sub: 0.5 }, text: '按案件类型排出可以直播的清单，设备排班与法警押解一并排进周计划，缺口写清报装备部门' },
        { tier: 'good', mods: {}, text: '先排出前两个月的场次，其余按月补' },
        { tier: 'pass', mods: {}, text: '按去年的场次往上加一成报上去' },
        { tier: 'poor', mods: {}, text: '把场次分给几个不常开庭的法官，反正没人查' }
      ]
    },
    {
      id: 'court.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'justice',
      source: 'people', urgency: 2, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '开庭当天证人没到，被告当庭改了口',
      body: '上午九点的庭，通知的三个证人只来了一个，被告当庭说自己之前是被逼的。审判长让你马上处理，{days}内要补上材料，不然只能延期。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '当面告知延期理由并记入笔录，向证人重新送达传票、同步说明不到庭的法律后果' },
        { tier: 'good', mods: {}, text: '先延期，让书记员重新通知证人' },
        { tier: 'pass', mods: {}, text: '给证人打电话催一催，看能不能下午来' },
        { tier: 'poor', mods: {}, text: '按现有证据继续开庭，缺的证人以后再说' }
      ]
    },
    {
      id: 'court.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '电子卷宗要随案生成，扫描积压了半年',
      body: '上级查电子卷宗随案生成，庭里还有一批没扫完，扫描外包要{money}，办公室说年中就把预算花完了。下周要抽查。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, text: '先扫在审案件和上诉案件，历史卷宗按年度分批，缺的经费写清工作量报办公室追加' },
        { tier: 'good', mods: {}, text: '先把在审的扫完，历史的往后排' },
        { tier: 'pass', mods: {}, text: '让书记员自己用手机拍，先应付抽查' },
        { tier: 'poor', mods: {}, text: '在系统里把状态标成已生成，等有钱再补' }
      ]
    },
    {
      id: 'court.C7.d', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '发改率被点名，要写一份情况说明',
      body: '上级通报我们庭的发回重审、改判率高于全市平均，要求说明原因。卷宗翻出来，一部分是二审新证据，一部分确实是我们自己裁判尺度不统一。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '逐案列出改判原因分类，承认尺度问题并提出类案检索和庭内研讨的办法' },
        { tier: 'good', mods: {}, text: '写明多数因新证据改判，附两条例外' },
        { tier: 'pass', mods: {}, text: '只写「案件疑难复杂、认识不一」' },
        { tier: 'poor', mods: {}, text: '把几件还没生效的从统计里剔出去，把数字压下来' }
      ]
    },

    /* ==================== culture 文旅 ==================== */
    {
      id: 'culture.C1.d', affair: 'service', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'culture',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '今年的惠民演出要采购，去年那家班子被村里投诉过',
      body: '全年要送三十场戏下乡，采购得走公开程序。去年中标的那个班子被村里投诉「来了一小时就散」，今年报价还是最低。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '把演出时长、剧目、演员人数写进采购需求，附考核扣款条款，去年履约情况作为评审依据' },
        { tier: 'good', mods: {}, text: '采购需求里补上时长和剧目要求' },
        { tier: 'pass', mods: {}, text: '照去年的需求文件再用一遍' },
        { tier: 'poor', mods: {}, text: '直接找去年那家谈，省事' }
      ]
    },
    {
      id: 'culture.C4.d', affair: 'supervisory', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'culture',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '突击检查撞上暑期，网吧包间里坐着穿校服的孩子',
      body: '联合执法查到{place}一家网吧，二楼包间里坐着四个穿校服的学生。老板说是进来躲雨的，监护人电话一时也打不通，{days}内要出处理意见。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '现场取证、登记身份并联系学校和家长接人，按接纳未成年人立案，同步查实名登记系统' },
        { tier: 'good', mods: {}, text: '当场责令停业整顿，通知家长来接' },
        { tier: 'pass', mods: {}, text: '把孩子劝走，警告老板一次' },
        { tier: 'poor', mods: {}, text: '说没查到，让老板把孩子从后门带走' }
      ]
    },
    {
      id: 'culture.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '文保单位屋顶漏雨，维修款卡在评审',
      body: '省级文保单位的大殿漏了两年，维修方案评过一次没通过，这次重报要{money}。文旅和住建在谁出这笔钱上互相推。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, text: '按评审意见改方案，把资金渠道拆成文保专项加属地配套，先做抢险支护' },
        { tier: 'good', mods: {}, text: '修改方案再报，同时申请一笔抢险经费' },
        { tier: 'pass', mods: {}, text: '继续等评审，先拿彩条布盖一下' },
        { tier: 'poor', mods: {}, text: '把漏雨部分直接抹上新灰，看着像修过了' }
      ]
    },
    {
      id: 'culture.C7.d', affair: 'clerical', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '人均文化消费支出要报，统计局说跟我们台账对不上',
      body: '上级要报人均文化消费支出，统计局给的口径和局里台账差了一截，宣传口催着要一个能自圆其说的数。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '把两边的口径差异列清楚，用抽样调查数据做校验，报一个区间并说明依据' },
        { tier: 'good', mods: {}, text: '按统计局口径报，附一句说明' },
        { tier: 'pass', mods: {}, text: '两个数取中间值报上去' },
        { tier: 'poor', mods: {}, text: '把去年基数往上抬一点，显得有增长' }
      ]
    },

    /* ==================== fsr 地方金融监管 ==================== */
    {
      id: 'fsr.C1.d', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '年度现场检查计划要报，两家公司已经联系不上',
      body: '全辖十一家融资担保公司要做年度现场检查，其中两家电话打不通、注册地是空的。计划表上还得填检查时间，{days}内报上去。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '失联两家单列「异常待核」，写入拟吊销建议，其余按风险等级排检查时间' },
        { tier: 'good', mods: {}, text: '失联的备注一下，其余按季度排' },
        { tier: 'pass', mods: {}, text: '全部填上年中检查，先把表报上去' },
        { tier: 'poor', mods: {}, text: '把失联的从名单里划掉，省得麻烦' }
      ]
    },
    {
      id: 'fsr.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'commerce_soe',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '街边门店又在送鸡蛋，门口排着几十个老人',
      body: '{place}一家门店连着三天早上送鸡蛋，屋里在讲年化八个点。属地街道打电话来问这算不算非法集资，你手上还没有现场证据。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '联合市场监管、公安和街道一起到场，固定宣传材料与收款凭证，纳入非法集资风险台账并告知老人子女' },
        { tier: 'good', mods: {}, text: '去现场看一次，把宣传单和讲课视频留存' },
        { tier: 'pass', mods: {}, text: '让街道先盯着，有情况再报' },
        { tier: 'poor', mods: {}, text: '没有资金凭证不好定性，先不管' }
      ]
    },
    {
      id: 'fsr.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '地方金融组织台账要重填，几百家企业对不上号',
      body: '上级要求把七类地方金融组织的台账重填一遍，{place}有几百条记录，一半的股东信息还是三年前的。填错一条要追责。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '按类分组、责任到人，先与市场监管的登记信息交叉比对，差异项逐条核实留痕' },
        { tier: 'good', mods: {}, text: '先填能核实的，存疑的标注待核' },
        { tier: 'pass', mods: {}, text: '把三年没变的部分照抄一遍，剩下的一年内补' },
        { tier: 'poor', mods: {}, text: '直接照上一版复制，反正没人逐条对' }
      ]
    },
    {
      id: 'fsr.C7.d', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '制造业贷款增速掉了，要写原因分析',
      body: '月度金融运行分析里，制造业中长期贷款增速掉到个位数，上级要解释是需求不足还是银行惜贷，数字明天上班前要。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '调出几家主要银行的分项数据，区分需求端与审批端，附上企业走访的佐证' },
        { tier: 'good', mods: {}, text: '按银行反馈写两条原因，附增速曲线' },
        { tier: 'pass', mods: {}, text: '写「受宏观经济影响，企业融资需求偏弱」' },
        { tier: 'poor', mods: {}, text: '把票据融资也算进中长期贷款，把数抬上去' }
      ]
    },

    /* ==================== housing 住建 ==================== */
    {
      id: 'housing.C1.d', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'urban',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '今年的保障房分配计划要报，轮候名单里有重复的',
      body: '分配计划按季度报，轮候名单导出后发现有人同时在两个区排队，还有一个名下已经有过房产。系统里的信息还是去年导入的。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '先做一轮资格复核，与不动产、社保数据比对，剔除重复与不符合条件的，名单公示后再报计划' },
        { tier: 'good', mods: {}, text: '把查出的几条剔掉，其余照报' },
        { tier: 'pass', mods: {}, text: '照名单报计划，等问题出来再说' },
        { tier: 'poor', mods: {}, text: '把可疑的往后排，先保证完成分配数' }
      ]
    },
    {
      id: 'housing.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'urban',
      source: 'people', urgency: 2, priority: 0, decay: 2,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '交房当天业主拉了横幅，说精装变简装',
      body: '{place}一个楼盘交房，业主在门口拉横幅，说样板间的地板和交付的不一样。开发商说合同里写了「同等档次」，现场已聚集几十人。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '到场核对样板间与交付标准，调取合同与备案的装修标准，牵头三方会谈并留下书面记录' },
        { tier: 'good', mods: {}, text: '让开发商先出面解释，我们在场记录' },
        { tier: 'pass', mods: {}, text: '转给市场监管，说这是合同纠纷' },
        { tier: 'poor', mods: {}, text: '让物业把横幅收了，别影响交房秩序' }
      ]
    },
    {
      id: 'housing.C5.d', affair: 'service', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'people', urgency: 0, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '维修资金账上趴着钱，小区修电梯却批不下来',
      body: '一个老小区电梯要大修，申请报告交上来三次都被退，理由是签字户数不够。业主说钱是自己交的，用起来却这么难，还要{money}才够。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, text: '按应急使用程序办理，街道和业委会共同确认后先修后补手续，同时把流程讲清楚' },
        { tier: 'good', mods: {}, text: '指导业委会补签字，走完程序再批' },
        { tier: 'pass', mods: {}, text: '退回让他们重新组织表决' },
        { tier: 'poor', mods: {}, text: '拖着不办，等业主自己找电梯公司' }
      ]
    },
    {
      id: 'housing.C7.d', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '商品房网签数据要报，中介说还有一批没进系统',
      body: '上级要月度网签数据，中介说还有一批「先签后补」的没进系统，月底还要冲量。你报上去的数，下个月一定被退回来。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '按系统实际数报，附未入系统的存量与原因，提出下月一并补录的口径' },
        { tier: 'good', mods: {}, text: '按系统数报，说明还有待补录的' },
        { tier: 'pass', mods: {}, text: '照系统导出的数报，不作说明' },
        { tier: 'poor', mods: {}, text: '把估计的补录数加进去，让数字好看些' }
      ]
    },

    /* ==================== hrss 人社 ==================== */
    {
      id: 'hrss.C1.d', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'livelihood',
      source: 'own', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '社保扩面任务分到街道，名单上的个体户大多不愿参保',
      body: '全年扩面任务按街道分解，名单上有几千户个体户。街道反馈说上门十家九家说交不起，还剩{days}就要报进度。',
      slots: { days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按行业和规模排出重点，联合税务比对用工数据，先做政策宣讲再逐户跟进' },
        { tier: 'good', mods: {}, text: '把任务按街道实际情况调一调，重点抓用工多的' },
        { tier: 'pass', mods: {}, text: '按原任务分解报进度，数字由街道自己填' },
        { tier: 'poor', mods: {}, text: '让街道报几个虚拟参保的先顶上' }
      ]
    },
    {
      id: 'hrss.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '工地门口来了二十多个工人，说三个月没发钱',
      body: '{place}一个在建项目停工，工人堵在门口要工资。总包说甲方没给钱，甲方说工程量没确认，工人只认政府。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '现场登记欠薪人数与金额，启动工资保证金先行垫付，同步核查实名制与专户流水' },
        { tier: 'good', mods: {}, text: '把三方叫到一起对账，先垫一部分生活费' },
        { tier: 'pass', mods: {}, text: '让工人走仲裁程序，先劝散' },
        { tier: 'poor', mods: {}, text: '通知公安到场维持秩序，别让堵路' }
      ]
    },
    {
      id: 'hrss.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '社保基金对账差了一笔，谁都不敢签字',
      body: '月度对账时发现支出户和收入户差出一笔，经办说是系统迁移丢的流水，银行说没收到过这笔。金额{money}，签字就是认账。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, text: '封存当期账目，逐笔调取银行回单和系统日志，形成书面核查报告后再签' },
        { tier: 'good', mods: {}, text: '让银行出一份对账说明，先挂账不签' },
        { tier: 'pass', mods: {}, text: '先签字过了这月，下月再查' },
        { tier: 'poor', mods: {}, text: '让经办做一笔调整分录把账抹平' }
      ]
    },
    {
      id: 'hrss.C7.d', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '城镇调查失业率要报，样本点说入户进不去',
      body: '月度劳动力调查要报数，两个样本小区换了物业，调查员连着三天进不去门。上级催得紧，说宁可少报不能空着。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '联系街道和物业协调入户，确实进不去的按规程做样本替换并留痕说明' },
        { tier: 'good', mods: {}, text: '请街道陪着入户，先把能进的做完' },
        { tier: 'pass', mods: {}, text: '按上月的户况估一个数报上去' },
        { tier: 'poor', mods: {}, text: '把失业人数往低压，免得被约谈' }
      ]
    },

    /* ==================== mee 生态环境 ==================== */
    {
      id: 'mee.C1.d', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '明年的执法检查计划要报，重点排污单位名单变了',
      body: '明年的执法检查计划要按新名单重排，重点排污单位新增了十几家，也有几家小厂去年就关了。计划里还要写清检查频次和责任人。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '按新名单重排并分级分类，新增的按风险定频次，关停的标注注销，责任人按中队落到人' },
        { tier: 'good', mods: {}, text: '新增的都排进去，关停的划掉' },
        { tier: 'pass', mods: {}, text: '按去年的计划把名单换一遍' },
        { tier: 'poor', mods: {}, text: '频次一律写每季度一次，实际去不去再说' }
      ]
    },
    {
      id: 'mee.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'agri_water',
      source: 'people', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '河道返黑返臭，村民说去年刚清过淤',
      body: '{place}一条河返黑，沿岸村民说去年刚清过淤。监测数据显示氨氮超标，上游有两家养殖场和一处工地排口，{days}内要出处置方案。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '沿河溯源、分段取样，锁定排口后分别下达整改，养殖场限期建粪污设施，工地排口立即封堵' },
        { tier: 'good', mods: {}, text: '先查工地排口，养殖场下整改通知' },
        { tier: 'pass', mods: {}, text: '取一次水样送检，等结果再说' },
        { tier: 'poor', mods: {}, text: '让乡镇自己处理，我们只备案' }
      ]
    },
    {
      id: 'mee.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '空气自动站运维合同到期，设备已超期未校准',
      body: '三个空气自动站的运维合同上个月到期，新合同还在走流程，校准台账空了两栏。第三方说再不续约就要停机，一年运维费{money}。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, text: '先签短期延期保住运行，同步补齐校准，把停机导致的数据缺失风险写进报批材料' },
        { tier: 'good', mods: {}, text: '催采购流程，让第三方先维持运行' },
        { tier: 'pass', mods: {}, text: '等新合同，数据缺失就按缺测处理' },
        { tier: 'poor', mods: {}, text: '让运维方把校准记录日期往前填' }
      ]
    },
    {
      id: 'mee.C7.d', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 1, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '断面水质达标率要报，两个断面连续三个月超标',
      body: '上级考核断面水质达标率，{place}有两个断面连续三个月超标。数据是自动站传的，改也改不了，只能写原因。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '把两个断面的超标因子、上游污染源和已采取的工程措施一并写清，附整改时限' },
        { tier: 'good', mods: {}, text: '写明超标因子和主要来源，附整改计划' },
        { tier: 'pass', mods: {}, text: '写「受汛期面源污染影响」' },
        { tier: 'poor', mods: {}, text: '把超标月份的个别数据标成无效，说仪器故障' }
      ]
    },

    /* ==================== natres 自然资源 ==================== */
    {
      id: 'natres.C1.d', affair: 'executive', phase: 1, roles: ['C', 'D'], size: 0.5, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 1, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '年度土地供应计划要报，几个地块还在征拆',
      body: '明年的供地计划要报，列入的地块里有三个还没拆完，一个还涉及基本农田调整。报上去就要按时间供地，供不出来要问责。 这件事的办理时限是{days}。',
      slots: { days: { kind: 'days' },},
      opts: [
        { tier: 'great', mods: {}, text: '按征拆进度把地块分成可供应、待征拆两档，只把能落地的列入年度计划，其余列后备' },
        { tier: 'good', mods: {}, text: '把没拆完的往后排，先报能供的' },
        { tier: 'pass', mods: {}, text: '照去年的框架把所有地块都报上' },
        { tier: 'poor', mods: {}, text: '把基本农田那块先报上去，等批了再调规划' }
      ]
    },
    {
      id: 'natres.C4.d', affair: 'service', phase: 4, roles: ['C', 'D'], size: 0.5, cluster: 'agri_water',
      source: 'people', urgency: 0, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: true },
      title: '巡查发现地里起了房，村里说「批过的」',
      body: '卫片图斑显示{place}一块耕地上新起了三间房，村干部说宅基地是批过的，但镇里查不到手续。{days}内要定性上报。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '调阅宅基地审批卷宗与用地现状，未批的先停工并下达责令改正，同步核查村级是否存在虚假证明' },
        { tier: 'good', mods: {}, text: '先让镇里把手续找出来，找不到就停工' },
        { tier: 'pass', mods: {}, text: '按「历史遗留」填报，等下一轮再说' },
        { tier: 'poor', mods: {}, text: '让村里补一份证明，把手续做齐' }
      ]
    },
    {
      id: 'natres.C5.d', affair: 'executive', phase: 5, roles: ['C', 'D', 'E'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 1,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '登记中心积压件清不完，档案室已经堆到走廊',
      body: '不动产登记积压上千件，一半是历史遗留问题，档案室堆到走廊。要清就得加人，加人就要{money}，编办那边还没松口。',
      slots: { money: { kind: 'money', size: 0.5 } },
      opts: [
        { tier: 'great', mods: {}, text: '把积压件按类型和成因分类，历史遗留的报专班研究，能办的开设专窗限时清零，人员经费写清需求' },
        { tier: 'good', mods: {}, text: '先开一个专窗清简单的，难的挂起' },
        { tier: 'pass', mods: {}, text: '让窗口按先来后到慢慢办' },
        { tier: 'poor', mods: {}, text: '把难办的状态改成「补正材料」，先退出积压统计' }
      ]
    },
    {
      id: 'natres.C7.d', affair: 'executive', phase: 7, roles: ['C'], size: 0.5, cluster: 'statistics',
      source: 'bureau', urgency: 1, priority: 0, decay: 0,
      flags: { overreach: false, corrupt: false, frontline: false },
      title: '批而未供土地处置率要报，我们排在末位',
      body: '上级通报批而未供土地处置率，{place}排在末位。原因写「征拆未完成」，但同一批地块里有两块其实是企业没交出让金。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐宗说明原因，把企业欠缴的单列并启动催缴，征拆未完成的给出节点，附处置时间表' },
        { tier: 'good', mods: {}, text: '分类说明，承诺下季度提高处置率' },
        { tier: 'pass', mods: {}, text: '统一写「受征拆进度影响」' },
        { tier: 'poor', mods: {}, text: '把两块欠缴的从分母里剔掉，把率算高' }
      ]
    }
  ];

  MORE4.forEach(function (t) {
    if (!t || t.line) return;
    var m = /^([a-z][a-z0-9]*)\./.exec(t.id || '');
    if (m) t.line = m[1];
  });
  ST.content.addTemplates(MORE4);
})(window.ST);
