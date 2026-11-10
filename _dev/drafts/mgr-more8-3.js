/* ============================================================================
 * L5-content/lines/mgr-more8-3.js —— M 格（局长/正职）补厚第 3 组
 * mca+4 / agri+4 / health+2 / medins+3 / mem+4 = 17 条（roles:['M']，相位限 3/5/6）
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* ===== mca +4 ===== */
    {
      id: 'mca.M3.d', line: 'mca', phase: 3, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '行政区划调整后的地名冲突，「新路重名{amount}条」要归一口',
      body: '区划调整后新路命名撞车{amount}条：两个片区各自命名报批，「府前路」出现了三条。归口规则与已发证地址的变更成本，协调会{days}内定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '定「一地一名」总规则：历史老名优先保留、新重名限期更名，门牌变更费用政府与开发主体分担，公示征求意见后发布' },
        { tier: 'good', mods: {}, text: '重名的按建成时间定去留，余下限期改' },
        { tier: 'pass', mods: {}, text: '加方位词区分（东/西府前路）' },
        { tier: 'poor', mods: {}, text: '重名就重名，导航认得就行' }
      ]
    },
    {
      id: 'mca.M5.b', line: 'mca', phase: 5, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '养老服务补贴{amount}，「补机构」还是「补老人」',
      body: '养老补贴{amount}：补机构（床位补贴）被质疑「养懒院」，补老人（服务券）精准但监管难。{amount}家机构等米下锅。导向要你定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「补人头+评星级」挂钩：补贴按实际服务老人数核算，机构星级与补贴系数联动，刷床位的查实即退出，结果公开' },
        { tier: 'good', mods: {}, text: '六四开：人头上六、床位上四' },
        { tier: 'pass', mods: {}, text: '按床位继续补，明年再改' },
        { tier: 'poor', mods: {}, text: '给熟悉的几家机构，稳当' }
      ]
    },
    {
      id: 'mca.M6.b', line: 'mca', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '低保「人情保」倒查{amount}户，经办是自己的老同事',
      body: '倒查发现{amount}户低保存在人情因素，经办{person}是本单位老同事——都是「可怜见」的理由，可标准就是标准。处理{days}内要出。',
      slots: { amount: { kind: 'money' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '逐户复核：不符的停发并追缴，{person}按失职处理并调离经办岗，低保经办亲属回避制度立起来，复核结果公示' },
        { tier: 'good', mods: {}, text: '停发追缴，{person}诫勉调岗' },
        { tier: 'pass', mods: {}, text: '停发了就行，人不处理' },
        { tier: 'poor', mods: {}, text: '都是乡里乡亲，追什么缴' }
      ]
    },
    {
      id: 'mca.M6.d', line: 'mca', phase: 6, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 2, decay: 2, scope: 'external',
      flags: { frontline: true },
      title: '福利院虐老视频流出{days}，{amount}名家属围了院门',
      body: '护工推搡老人的视频流出{days}，{amount}名家属围院要「接人+退费+追责」。机构法定代表人避而不见。接管、处罚、追责三件事，{days}内要动。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '当日进场接管：老人安置与转院方案先落地，涉事护工移交公安，机构按协议顶格处罚直至撤销备案，家属代表每日通报' },
        { tier: 'good', mods: {}, text: '护工停职移交，机构限期整改' },
        { tier: 'pass', mods: {}, text: '约谈院长，让机构自己处理' },
        { tier: 'poor', mods: {}, text: '视频是断章取义，先辟谣再说' }
      ]
    },

    /* ===== agri +4 ===== */
    {
      id: 'agri.M3.e', line: 'agri', phase: 3, roles: ['M'], size: 1.5, cluster: 'agri_water',
      source: 'cross', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '灌溉用水「上游截流」，{dept}的闸和我们的田隔着{days}的旱情',
      body: '旱情{days}，上游{dept}按发电计划放水，灌区{amount}亩喊渴。调度权不在我们手里。会商方案{days}内要谈下来。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「生活保底、灌溉优先」要水：提请政府启动抗旱应急调度，错峰放水时段表三方签字，受旱损失核查作补偿依据' },
        { tier: 'good', mods: {}, text: '先争取错峰放水，损失另算' },
        { tier: 'pass', mods: {}, text: '发函商请，等对方回音' },
        { tier: 'poor', mods: {}, text: '水是人家管的，让乡镇自己打井' }
      ]
    },
    {
      id: 'agri.M5.e', line: 'agri', phase: 5, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '产业扶持资金{amount}，「扶大户」还是「普惠小户」',
      body: '产业扶持{amount}：扶龙头大户能出示范园，普惠小户能稳基本盘但出不了亮点。验收在{days}后。导向要你定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「大户带农户」结构化补贴：大户补贴与带动户数、订单收购挂钩，普惠部分直补到卡，带动协议不履行的追回资金' },
        { tier: 'good', mods: {}, text: '大户六小户四，带动条款写死' },
        { tier: 'pass', mods: {}, text: '按申报先后拨，报完为止' },
        { tier: 'poor', mods: {}, text: '全给示范园，亮点工程要紧' }
      ]
    },
    {
      id: 'agri.M6.e', line: 'agri', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'internal',
      flags: {},
      title: '动物检疫「隔空开证{amount}张」查实，站里人手不够是理由吗',
      body: '倒查发现{amount}张检疫证明未见畜禽就出证——站点只有{person}一人管{amount}个村。理由真实但违法属实。处理与补人方案{days}内要出。',
      slots: { amount: { kind: 'money' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '违法事实不因人手豁免：出证权限暂停、按程序处理，同步申报增编与协检员机制，检疫申报电子化减负，缺口期市监联动把关' },
        { tier: 'good', mods: {}, text: '暂停权限+书面检查，补人立项' },
        { tier: 'pass', mods: {}, text: '批评教育，维持现状' },
        { tier: 'poor', mods: {}, text: '都是熟人社会的行情，睁只眼' }
      ]
    },
    {
      id: 'agri.M6.f', line: 'agri', phase: 6, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 2, decay: 2, scope: 'external',
      flags: { frontline: true },
      title: '假种子坑了{amount}户，「鉴定难」卡在取样环节',
      body: '{amount}户买了假种子减产三成，鉴定机构说「取样要有对方在场」——卖家拒不配合{days}。农民的损失认定走不动。破局方案{days}内要出。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '依职权主动取证：执法抽样不依赖对方在场，留样封存+公证，鉴定结论直接作处罚与索赔依据，先行启动赔付调解' },
        { tier: 'good', mods: {}, text: '执法抽样送检，结果通报双方' },
        { tier: 'pass', mods: {}, text: '让农民去法院起诉' },
        { tier: 'poor', mods: {}, text: '买种子自己不看清楚？' }
      ]
    },

    /* ===== health +2 ===== */
    {
      id: 'health.M3.j', line: 'health', phase: 3, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'bureau', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '省厅「优质服务基层行」验收{days}后到，{amount}家卫生院「临时抱佛脚」',
      body: '验收{days}后进场，{amount}家卫生院连夜补台账、刷墙面——设备还是旧的、人还是走的。验收导向是「材料」还是「能力」，要你定调。',
      slots: { days: { kind: 'days' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '按实申报不粉饰：达标家数如实报，未达标列差距清单争取省厅整改期，把突击刷墙的钱转配设备，验收组看现场不看展板' },
        { tier: 'good', mods: {}, text: '达标的报，不达标的申请缓评' },
        { tier: 'pass', mods: {}, text: '连夜把台账补齐，先过再说' },
        { tier: 'poor', mods: {}, text: '抽调全局笔杆子帮卫生院「做材料」' }
      ]
    },
    {
      id: 'health.M6.o', line: 'health', phase: 6, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 2, decay: 2, scope: 'external',
      flags: { frontline: true },
      title: '体检报告「张冠李戴{amount}份」，老人按错的报告吃了{days}药',
      body: '体检机构发错报告{amount}份，{person}按别人的「高血压」吃了{days}降压药才查出来。机构说是外包检测的锅。处理{days}内要出。',
      slots: { amount: { kind: 'money' }, person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「机构负总责」处理：全部受检者复核排查，{person}健康损害评估与赔偿牵头兜底，外包环节责任内部追偿，报告双核对制度当月落地' },
        tier_placeholder(),
        { tier: 'pass', mods: {}, text: '重发报告致歉，药物损害走司法' },
        { tier: 'poor', mods: {}, text: '报告错了改过来就行，别声张' }
      ]
    },

    /* ===== medins +3 ===== */
    {
      id: 'medins.M3.k', line: 'medins', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '「医美贷」瞄准学生，{dept}说「金融的事不归我们」',
      body: '医美机构给学生办分期贷款的投诉{amount}件：医疗行为归卫健、放贷归金融、广告归市监——三家都说「先管好自己那段」。联合治理{days}内要立。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '三部门联合专项整治：医疗广告与资质审查从严、放贷线索移交处置、校园周边排查，治理结果三家联合公告' },
        { tier: 'good', mods: {}, text: '先查涉事机构资质，金融线索移交' },
        { tier: 'pass', mods: {}, text: '发警示公告，提醒学生别借贷' },
        { tier: 'poor', mods: {}, text: '愿打愿挨的合同，管不着' }
      ]
    },
    {
      id: 'medins.M5.f', line: 'medins', phase: 5, roles: ['M'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '基金监管专项经费{amount}，「查大医院」还是「抓小药店」',
      body: '监管经费{amount}：查大医院动它奶酪阻力大、案值也大；查小药店顺手、案值小。检查力量怎么摆，{days}内定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「风险金额双维度」排检查序：大医院数据筛查先行、疑点进场，小药店随机抽查保覆盖，检查计划公示防「选择性执法」质疑' },
        { tier: 'good', mods: {}, text: '大医院数据比对、小药店抽样' },
        { tier: 'pass', mods: {}, text: '查软柿子，出活又不得罪人' },
        { tier: 'poor', mods: {}, text: '经费留着，明年有专项再动' }
      ]
    },
    {
      id: 'medins.M6.j', line: 'medins', phase: 6, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '{person}的医保卡「被住院{days}」，冒名就医谁放的行',
      body: '{person}看病时发现自己医保卡「去年住院{days}」——有人冒名报销{amount}。定点医院入院核对形同虚设。追责与身份核验机制{days}内要出。',
      slots: { person: { kind: 'person' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '冒名就医立案+基金全额追回：涉事医院按协议处罚，入院人脸核验设备列入协议必备，{person}的记录更正并书面致歉' },
        { tier: 'good', mods: {}, text: '追回基金，医院限期整改' },
        { tier: 'pass', mods: {}, text: '追回基金，医院「加强管理」' },
        { tier: 'poor', mods: {}, text: '卡借给别人用是常态，别较真' }
      ]
    },

    /* ===== mem +4 ===== */
    {
      id: 'mem.M3.h', line: 'mem', phase: 3, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '危化品运输车「过境绕检」，{dept}的卡口形同虚设',
      body: '过境危化车{amount}辆绕开检查卡口走乡道，{dept}说卡口「只管本地车」。乡道沿线{amount}个村就贴着运输线。联合布控{days}内要定。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「卡口+动态临检+举报奖励」布网：卡口升格过境车必检，乡道流动抽检排班，举报属实奖励，{dept}不配合的提请政府督办' },
        { tier: 'good', mods: {}, text: '先设两处流动点，通报{dept}联动' },
        { tier: 'pass', mods: {}, text: '发协查函，等回音' },
        { tier: 'poor', mods: {}, text: '过境车出事也是过境的事' }
      ]
    },
    {
      id: 'mem.M5.g', line: 'mem', phase: 5, roles: ['M'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '执法装备采购{amount}，「配到人」还是「锁进柜」',
      body: '执法装备{amount}：配发到人用得勤、损耗快，集中保管完好率高、用时找不到。上季就因装备找不到误了{days}的现场处置。方案{days}内定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「领用登记+月度核查」：常用装备配到人、贵重设备中心保管随借随登，损耗按实际使用核销不追个人，缺装备耽误处置的倒查保管责任' },
        { tier: 'good', mods: {}, text: '常用配人、贵重入库' },
        { tier: 'pass', mods: {}, text: '全锁柜里，完好率好看' },
        { tier: 'poor', mods: {}, text: '先给领导层配齐，剩下的再说' }
      ]
    },
    {
      id: 'mem.M6.j', line: 'mem', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'internal',
      flags: {},
      title: '执法记录「选择性调取」，{person}的投诉牵出{amount}次缺失',
      body: '{person}投诉执法不公，调记录发现{amount}次执法无影像——设备「恰好」没开。记录缺失本身就是违规。追责与机制{days}内要出。',
      slots: { person: { kind: 'person' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「无记录即违规」处理：{amount}次缺失逐次倒查定责，{person}的投诉另行独立核查并当面答复，记录完整率纳入执法考核并公示' },
        { tier: 'good', mods: {}, text: '缺失追责，投诉件独立复查' },
        { tier: 'pass', mods: {}, text: '「设备故障」写说明了事' },
        { tier: 'poor', mods: {}, text: '记录是对着我们的枷锁，少用为妙' }
      ]
    },
    {
      id: 'mem.M6.k', line: 'mem', phase: 6, roles: ['M'], size: 1.5, cluster: 'livelihood',
      source: 'people', urgency: 2, priority: 2, decay: 2, scope: 'external',
      flags: { frontline: true },
      title: '市场顶棚坍塌{amount}人伤，「验收合格」的钢架谁签的字',
      body: '农贸市场顶棚坍塌{amount}人伤，验收记录「合格」、施工方资质存疑、巡查记录{days}空白。三方责任与伤亡善后{days}内要同步推进。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「善后+调查」双线即刻启动：伤员救治费用先行垫付，验收签字人停职接受调查，同类市场 structural 排查全辖区拉网，结果公开' },
        { tier: 'good', mods: {}, text: '救治先行，验收环节倒查' },
        { tier: 'pass', mods: {}, text: '让市场方先赔，我们等鉴定' },
        { tier: 'poor', mods: {}, text: '天灾人祸，别把签字人逼急了' }
      ]
    }

  ]);

  function tier_placeholder() {
    return { tier: 'good', mods: {}, text: '重发正确报告+机构书面致歉，{person}的复查费用机构承担' };
  }

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
