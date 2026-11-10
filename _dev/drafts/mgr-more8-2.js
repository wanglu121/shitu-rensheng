/* ============================================================================
 * L5-content/lines/mgr-more8-2.js —— M 格（局长/正职）补厚第 2 组
 * edu+5 / hrss+4 / org+3 / polaff+3 / pub+1 / dev+1 / fin+1 = 18 条（roles:['M']，相位限 3/5/6）
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* ===== edu +5 ===== */
    {
      id: 'edu.M3.c', line: 'edu', phase: 3, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '新建小区配建学校「建好了没移交」，{dept}和我局踢了{days}',
      body: '小区配建学校竣工验收{days}，开发商说是代建、{dept}说移交要件不全，孩子开学没教室。移交责任与期限，协调会你牵头定。',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按规划条件硬口径：配建学校移交是出让条件，限期移交逾期申请法院强制，过渡期先借址开学并公布时间表' },
        { tier: 'good', mods: {}, text: '先借址开学，移交程序并联推进' },
        { tier: 'pass', mods: {}, text: '发函两家限期「协商一致」' },
        { tier: 'poor', mods: {}, text: '历史遗留问题，等下个学期再说' }
      ]
    },
    {
      id: 'edu.M3.d', line: 'edu', phase: 3, roles: ['M'], size: 1.0, cluster: 'justice',
      source: 'bureau', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '省厅「双减」交叉检查{days}后到，培训机构的账要「先自纠」',
      body: '省厅交叉检查{days}后进场，自查发现{amount}家机构预收费超限、隐形变异培训{amount}起。自纠到什么程度、检查口径怎么对，要你定。',
      slots: { days: { kind: 'days' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, text: '自查问题{days}内自纠到位并留痕：超限预收费进监管户，隐形变异培训立案查处，检查口径如实报告不打埋伏' },
        { tier: 'good', mods: {}, text: '先退费整改，变异培训列观察名单' },
        { tier: 'pass', mods: {}, text: '检查组来了再「配合整改」' },
        { tier: 'poor', mods: {}, text: '培训机构也不容易，自查表写「基本规范」' }
      ]
    },
    {
      id: 'edu.M5.b', line: 'edu', phase: 5, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '义务教育经费{amount}，「保运转」还是「补短板」',
      body: '公用经费{amount}分配：乡村小规模学校按生均就是不够烧，城区名校想拿钱建创客教室。经费导向就是办学导向，方案{days}内要定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「保基本+补短板」双清单：小规模学校设保底拨款，短板项目（取暖、食堂、寄宿）优先立项，创客教室等锦上添花项目一律往后排' },
        { tier: 'good', mods: {}, text: '乡村足额保障，城区项目砍半' },
        { tier: 'pass', mods: {}, text: '按生均公式分，谁的难谁自己想办法' },
        { tier: 'poor', mods: {}, text: '名校出成绩，经费向名校倾斜' }
      ]
    },
    {
      id: 'edu.M5.c', line: 'edu', phase: 5, roles: ['M'], size: 1.0, cluster: 'livelihood',
      source: 'bureau', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '教师周转房项目{amount}，「分给急需」还是「排资历」',
      body: '教师周转房{amount}套分房方案：新入职乡村教师没房最急，老教师按资历排队也有理。分房规则{days}内要公示，定不好两头骂。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「急需度+服务年限」复合打分：边远任教、双教师家庭、无房刚需加权，规则公示异议期，分房全程留痕可查' },
        { tier: 'good', mods: {}, text: '乡村新教师优先，其余排队' },
        { tier: 'pass', mods: {}, text: '按工龄排，老规矩稳当' },
        { tier: 'poor', mods: {}, text: '先给管理层和中层，稳定要紧' }
      ]
    },
    {
      id: 'edu.M6.c', line: 'edu', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'internal',
      flags: {},
      title: '校长{person}被举报「收教材回扣」，查实{amount}怎么处理',
      body: '举报查实：校长{person}在教辅征订中收受{amount}，时间跨{days}。教学骨干、学校口碑好、马上要评特级。处理意见{days}内要报。',
      slots: { person: { kind: 'person' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按纪律和刑责标准办：收受款项定性报纪检，达标准移送，教辅征订改为阳光平台统一采购，特级评审材料如实标注' },
        { tier: 'good', mods: {}, text: '报纪检处理，征订流程即改' },
        { tier: 'pass', mods: {}, text: '退了款免职了事，别报上去' },
        { tier: 'poor', mods: {}, text: '口碑要紧，让他悄悄退钱留任' }
      ]
    },

    /* ===== hrss +4 ===== */
    {
      id: 'hrss.M3.b', line: 'hrss', phase: 3, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'cross', urgency: 0, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '新业态劳动者社保「两头都不管」，{dept}说「平台用工归人社」',
      body: '外卖骑手工伤保障会议：{dept}说平台用工归人社，我们说平台注册地在外地管不着。骑手{amount}人在跑，出了事故没保障。责任线{days}内要划清。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按属地用工事实定责：平台分支机构参保义务明确，职业伤害保障试点争取纳入，争议个案先受理再移交，不让骑手空转' },
        { tier: 'good', mods: {}, text: '先推职业伤害保障试点，个案专人跟' },
        { tier: 'pass', mods: {}, text: '发个政策汇编，让他们自己看' },
        { tier: 'poor', mods: {}, text: '平台在外地，我们管不了' }
      ]
    },
    {
      id: 'hrss.M3.c', line: 'hrss', phase: 3, roles: ['M'], size: 1.0, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '省厅劳动监察交叉执法，{amount}件「久拖案」要过筛子',
      body: '省厅交叉执法{days}后到，要求本地超{days}未结的{amount}件案件全部过筛。抽调人手还是如实报结案率，要你定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '据实报台账并附积案成因：人手缺口、企业失联分类说明，交叉组到场前清结一批能结的，绝不临时「办结」凑数' },
        { tier: 'good', mods: {}, text: '能结的先结，其余如实报' },
        { tier: 'pass', mods: {}, text: '把台账「技术处理」一下' },
        { tier: 'poor', mods: {}, text: '让他们查，查到哪件办哪件' }
      ]
    },
    {
      id: 'hrss.M5.b', line: 'hrss', phase: 5, roles: ['M'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '就业补助资金{amount}，「补贴企业」还是「补贴个人」',
      body: '就业补助{amount}：企业吸纳补贴能撬岗位但被质疑「给老板送钱」，个人培训补贴精准但见效慢。资金导向{days}内要定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「新增就业人头」核补企业、个人补贴保兜底培训：企业补贴与稳岗承诺挂钩，资金绩效按就业留存率评估并公示' },
        { tier: 'good', mods: {}, text: '企业补贴七、个人三，严格核验' },
        { tier: 'pass', mods: {}, text: '对半分，报表都好看' },
        { tier: 'poor', mods: {}, text: '给几家大户企业，好交代' }
      ]
    },
    {
      id: 'hrss.M6.h', line: 'hrss', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'internal',
      flags: {},
      title: '社保窗口{person}「编造流水办退休」，内部审出的怎么处理',
      body: '内部审计发现窗口经办{person}帮{amount}人「补造」缴费流水办提前退休，涉及基金{amount}。人情局、群众得实惠的说法在内部有市场。定性{days}内要出。',
      slots: { person: { kind: 'person' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按基金欺诈定性：违规退休金全额追回，{person}报纪检移送，办退审核双人复核+公示制度立起来，通报全区基金安全警示' },
        { tier: 'good', mods: {}, text: '追回基金，人报纪检，流程即改' },
        { tier: 'pass', mods: {}, text: '追回钱了事，人调岗冷处理' },
        { tier: 'poor', mods: {}, text: '群众确实困难，下不为例吧' }
      ]
    },

    /* ===== org +3 ===== */
    {
      id: 'org.M3.g', line: 'org', phase: 3, roles: ['M'], size: 1.0, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 0, scope: 'external',
      flags: {},
      title: '上级要干部「挂职名单{amount}人」，单位都想塞「要提拔的」',
      body: '上级挂职锻炼计划要{amount}人：本意是压担子，各单位报上来的全是「马上要提拔的镀金名单」。名单把关{days}内要报。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「有潜力缺历练」重立标准：退回镀金名单，优先选业务骨干与年轻干部，标准随文说明，挂职期满考核结果反馈原单位' },
        { tier: 'good', mods: {}, text: '名单打回一半重报，附标准' },
        { tier: 'pass', mods: {}, text: '各单位报谁是谁，别得罪人' },
        { tier: 'poor', mods: {}, text: '谁的关系硬谁去，这还用说' }
      ]
    },
    {
      id: 'org.M5.f', line: 'org', phase: 5, roles: ['M'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '干部谈心谈话全覆盖，「走形式」还是「走进心」',
      body: '年度谈心谈话要求全覆盖{amount}人：现状是一年一次「填表式」谈话，记录千篇一律。方案{days}内要定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「分层分类+问题导向」改法：班子成员谈分管骨干、科室谈一线，谈话必带实际问题（诉求、困难、苗头），记录留痕但可申请不进档案' },
        { tier: 'good', mods: {}, text: '重点岗位全覆盖，一般干部抽谈' },
        { tier: 'pass', mods: {}, text: '按老办法填表，全覆盖就行' },
        { tier: 'poor', mods: {}, text: '让各科室自己抄一抄完成指标' }
      ]
    },
    {
      id: 'org.M6.g', line: 'org', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'internal',
      flags: {},
      title: '干部人事档案「三龄两历一身份」造假{amount}处，追责往上追吗',
      body: '档案专项审核发现{amount}处出生日期/工龄造假，改档案的经办有、盖章的领导也有，最久跨{days}。追责到哪一层，{days}内要定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按「谁改谁负责、谁签谁担责」往上追：造假本人处分、审核签字人连带，档案管理双人双锁复核立规，整改结果报上级备案' },
        { tier: 'good', mods: {}, text: '经办与签字人各打板子，向上报告' },
        { tier: 'pass', mods: {}, text: '认定「历史遗留」，改回来就完' },
        { tier: 'poor', mods: {}, text: '改都改了，将错就错别动它' }
      ]
    },

    /* ===== polaff +3 ===== */
    {
      id: 'polaff.M3.h', line: 'polaff', phase: 3, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'bureau', urgency: 1, priority: 1, decay: 0, scope: 'external',
      flags: {},
      title: '上级督办涉黑案「打伞破网」，{amount}条线索要「一条一销号」',
      body: '上级督办涉黑案件「打伞」：{amount}条保护伞线索要逐条核查销号，涉及多名在职干警。销号标准与核查力量{days}内要定。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「一案一专班+异地交叉核查」：在职干警线索回避本地核查，销号标准对表上级要求逐条报备，保护伞不查清不销号' },
        { tier: 'good', mods: {}, text: '分批核查，重点线索先办' },
        { tier: 'pass', mods: {}, text: '让各单位自查自报销号' },
        { tier: 'poor', mods: {}, text: '形式销号交差，别把队伍查散了' }
      ]
    },
    {
      id: 'polaff.M5.f', line: 'polaff', phase: 5, roles: ['M'], size: 1.0, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 1, decay: 0, scope: 'internal',
      flags: {},
      title: '政法跨部门大数据办案平台{amount}，「建系统」还是「改流程」',
      body: '办案平台立项{amount}：买系统容易，推动法检监三家用同一套流程难——都嫌「改流程麻烦」。{days}内要报建设方案。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '「流程先行、系统跟上」：先以政法委名义定电子卷宗与流转标准，系统按标准招标，试点两卷全流程跑通再铺开' },
        { tier: 'good', mods: {}, text: '先买系统，流程边用边改' },
        { tier: 'pass', mods: {}, text: '按上级模板立项，落地再说' },
        { tier: 'poor', mods: {}, text: '三家不愿用就各建各的，钱花完交差' }
      ]
    },
    {
      id: 'polaff.M6.h', line: 'polaff', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 2, decay: 2, scope: 'external',
      flags: { frontline: true },
      title: '{person}的案子「卷宗丢了{days}」，监控还原了谁经手',
      body: '{person}申诉案卷宗失踪{days}，倒查监控发现是办案人私自外借未登记。当事人已往省里寄申诉材料。追责与补救{days}内要给说法。',
      slots: { person: { kind: 'person' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '先补救后追责：卷宗追回或依法重建立卷，当事人书面致歉并告知补正进度，外借不登记的责任按程序处理，卷宗管理上锁上链' },
        { tier: 'good', mods: {}, text: '追回卷宗，责任人检查+通报' },
        { tier: 'pass', mods: {}, text: '让办案单位「重建」一份' },
        { tier: 'poor', mods: {}, text: '拦住申诉信，别让事情捅上去' }
      ]
    },

    /* ===== pub +1 ===== */
    {
      id: 'pub.M6.d', line: 'pub', phase: 6, roles: ['M'], size: 1.5, cluster: 'justice',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'internal',
      flags: {},
      title: '民警{person}办案「吃拿卡要」查实{amount}，处理要过硬',
      body: '督察查实民警{person}在办案中收受当事人{amount}，时间跨{days}、涉及{amount}名当事人。队伍教育整顿刚过又出事。处理意见{days}内要报。',
      slots: { person: { kind: 'person' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '零容忍顶格办：移送纪检与司法，当事人逐一致歉退款，办案全程录音录像制度复查，全局以案促改大会' },
        { tier: 'good', mods: {}, text: '报纪检，先停职，退款致歉' },
        { tier: 'pass', mods: {}, text: '退钱+内部处分，不上报' },
        { tier: 'poor', mods: {}, text: '老民警了，批评几句调岗算了' }
      ]
    },

    /* ===== dev +1 ===== */
    {
      id: 'dev.M6.d', line: 'dev', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'internal',
      flags: {},
      title: '政府投资项目「未批先建{amount}」，谁批的谁负责对得上人',
      body: '审计反映{project}未批先建投入{amount}：手续倒着走、会议纪要当批文。追责链条上，签字的、默许的、拍板的都在。定责方案{days}内要报。',
      slots: { project: { kind: 'project' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按决策链条逐环定责：拍板的、签批的、默许的分清主次，损失评估作附件，整改（补办手续或依法处置）与追责同步报政府' },
        { tier: 'good', mods: {}, text: '先补办手续止损，责任认定随后' },
        { tier: 'pass', mods: {}, text: '写「程序意识不强」，集体检讨' },
        { tier: 'poor', mods: {}, text: '项目办成了就是功，别翻旧账' }
      ]
    },

    /* ===== fin +1 ===== */
    {
      id: 'fin.M6.d', line: 'fin', phase: 6, roles: ['M'], size: 1.5, cluster: 'office_affairs',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'internal',
      flags: {},
      title: '预算执行审计揪出「存款搬家{amount}」，绕开审批的资金要追责',
      body: '审计发现财政资金{amount}以「协议存款」名义绕开集体决策存到指定银行，收益与市场利率差{amount}。谁的授意、谁的操作，{days}内要定责。',
      slots: { amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, text: '按资金审批链定责：授意者从重、操作者按知情程度划分，利差损失追缴，存款银行比选机制重建，结果报政府与纪检' },
        { tier: 'good', mods: {}, text: '先追利差，责任上报纪检研判' },
        { tier: 'pass', mods: {}, text: '写「利率择优考虑不周」' },
        { tier: 'poor', mods: {}, text: '钱没丢就没事，改回正规渠道' }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
