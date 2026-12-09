/* ============================================================================
 * L5-content/lines/natres-more4.js —— 自然资源线补写 14 张（基准批 4:1:1:2）
 * ----------------------------------------------------------------------------
 * 不 defineLine，只 addTemplates；每条对象自带 line:'natres'。
 * 基准（用户 2026-11-11）：各线 ≥30；来源 own:bureau:cross:people=4:1:1:2。
 * 本批：own 7 / people 4 / cross 2 / bureau 1。16→30 条。
 * 本线味道：一张图纸定了几十个亿的去向，一页地籍档案定了几代人的界。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.content.addTemplates([

    /* --- C1 动议酝酿（own：测绘资质信用台账）--- */
    {
      id: 'natres.C1.e', affair: 'supervisory', line: 'natres', phase: 1, roles: ['C'], size: 0.5, cluster: 'office_affairs',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '测绘资质单位信用台账，三家的成果合格率明显偏低',
      body: '年度信用台账核到{dept}辖区，三家测绘机构的成果一次性合格率不足七成，其余单位都在九成以上。台账{days}内归口上报，经办问：照实标注，还是先问一问情况？',
      slots: { dept: { kind: 'dept' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟据实标信用风险并提高复核比例：照实标注并附抽查记录，建议列入下年度重点监管名单，成果复核比例提高一档；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟约谈查因后定重点监管措施：照实标注，先约谈三家负责人了解原因再定监管措施；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交成果质量波动专项复核：台账如实记录待查，不先认定属正常；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "抹平成果合格率保护老关系：都是老关系单位，把数字抹平了报上去" }
      ]
    },

    /* --- C4 审批执行（own：闲置土地认定）--- */
    {
      id: 'natres.C4.e', affair: 'clerical', line: 'natres', phase: 4, roles: ['C'], size: 1.0, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '一宗地满一年未动工，闲置认定材料压着不报',
      body: '{place}一宗商住用地成交满一年未动工，按规程应启动闲置调查。企业递了情况说明：规划条件调整、市政配套没到位，算「政府原因」。调查报告写不写「疑似闲置」，出让人和企业都在等这句话。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟现场核因并分类认定闲置：现场勘查固定证据，政府原因与企业原因分段认定，各写各的，认定结论与处置建议一并上报；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟函询规划市政后集中核企业说明：先函询规划与市政部门核实企业所述，再出调查报告；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交疑似闲置调查审定：附成交与未开工事实，等有权机关认定原因；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "压住闲置报告等企业自行开工：报告压一压不报，等企业把方案调顺了自然就动工了" }
      ]
    },

    /* --- C5 要素与资金配置（own：出让金欠缴台账）--- */
    {
      id: 'natres.C5.e', affair: 'supervisory', line: 'natres', phase: 5, roles: ['C'], size: 0.5, cluster: 'commerce_soe',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'internal',
      flags: {},
      title: '土地出让金催缴台账，{amount}的欠款拖了{days}',
      body: '欠缴台账显示{dept}辖区{amount}的出让金逾期{days}，企业电话答应「月底一定」已经答应了三轮。按合同要收滞纳金并解除合同，可那宗地上的项目已经在售。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟依法催缴并审定滞纳与解约：依据合同计款，达到条件依法启动解约，网签限制依法函商住建；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟依法协商担保分期还款：不免法定违约责任，首款到账后按合法协议执行；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交出让金违约专项审查：如实列本金滞纳与在售风险，待主管审定解约；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借购房者风险无限挂欠款：不履行催缴和违约处理" }
      ]
    },

    /* --- C7 归档检查（own：矿产卫片图斑核销）--- */
    {
      id: 'natres.C7.e', affair: 'clerical', line: 'natres', phase: 7, roles: ['C'], size: 0.5, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 0, decay: 0, scope: 'internal',
      flags: {},
      title: '矿产卫片图斑要核销，三个采区的照片拍得像「证明」',
      body: '卫片执法整改核销材料里，{place}三个采区的现场照片角度雷同、看不出治理痕迹，与整改台账「已完成生态修复」的表述对不上。核销意见要你签。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "拟逐采区现场复验再核销：现场复查逐点拍照定位，未修复的退回重报并在核销台账注明，不替基层圆账；将拟办意见报主管负责人审定" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "拟分批复验成熟采区后核销：抽验不替代其他采区验收，未实核部分保留待办；将拟办意见报主管负责人审定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "拟提交照片与台账矛盾专项复核：暂缓核销并通知补充可定位材料；将拟办意见报主管负责人审定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "重拍角度照片掩盖未修复：核销拖着影响考核，照片的事让他们重拍几张补上" }
      ]
    },

    /* --- D1 方案与部署（own：占补平衡指标调剂）--- */
    {
      id: 'natres.D1.b', affair: 'executive', line: 'natres', phase: 1, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '耕地占补平衡指标缺口{amount}亩，调剂方案卡在价格上',
      body: '{dept}当年用地指标缺口{amount}亩，要向外县调剂。对方开价每亩高出市场指导价三成，还说「你们不买别人买」。本级财政只认指导价，项目等地开工。调剂方案要你定口径。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "内部挖潜并按合法价限保障指标：先内部挖潜：批而未供、闲置处置腾退一批，再按指导价上限商谈，方案里写清缺口保障的时限承诺" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "报请核准合理溢价长期调剂：财政批准后分期支付，不先承诺越预算交易" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报调剂价格争议请示协调：按指导价发函商谈，谈不拢就往上报，等上级协调" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "未落实合格占补指标便放行项目：先承诺指标把项目落了地，补充耕地的质量验收慢慢再补" }
      ]
    },

    /* --- D2 方案与部署（own：控规调整论证）--- */
    {
      id: 'natres.D2.a', affair: 'executive', line: 'natres', phase: 2, roles: ['D'], size: 1.5, cluster: 'urban',
      source: 'own', urgency: 0, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '开发商申请调高容积率，论证报告的依据「很新」',
      body: '{place}一宗居住用地申请容积率从 2.0 调到 2.8，论证报告引用的是去年某智库的「片区承载力研究」，没走公开程序。调整能多出{amount}货值，公示期内周边业主已经开始打听。论证材料要你把关。',
      slots: { place: { kind: 'place' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "退回并依法重论证公示：退回重做：论证须由有资质单位按规程编制并公示依据，组织部门联审与专家评审，调整方案重新公示" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "补承载专题后提交规划委审议：要求补充交通、配套承载力专题论证，先听规划委员会意见再定" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请复核容积率调整依据：附报告来源和业主意见，未按法定程序不放行" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "接受配建承诺免论证程序：企业应承配建幼儿园和道路，论证的事睁只眼闭只眼" }
      ]
    },

    /* --- P6 处置问责（own：违法用地问责名单）--- */
    {
      id: 'natres.P6.a', affair: 'supervisory', line: 'natres', phase: 6, roles: ['P'], size: 1.5, cluster: 'agri_water',
      source: 'own', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '违法占用耕地要问责，名单里有人是「为了招商引资」',
      body: '年度卫片执法发现{place}违法占用耕地{amount}亩，按规程要移送问责。名单里有两个乡镇负责人，辩称占地是「招商项目落地太急，是替全县办事」。纪检监察那边要你先出责任认定意见。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "督促按事实分层认定并移送：按事实认定：擅自占用就是违法，「招商急」写在背景里不写进免责，责任按决策与执行分层，意见如实移送" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "建议依法区分授意与执行责任：主责认定到决策人，执行层的从轻建议一并写入，供纪检监察参考" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交集体与个人责任材料审议：如实列各环节事实，由纪检监察依法认定" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借招商大局压住问责名单：招商引资是全县大局，意见里写「事出有因」，把名单压下来" }
      ]
    },

    /* --- D5 处置（people：继承登记公证前置）--- */
    {
      id: 'natres.D5.a', affair: 'service', line: 'natres', phase: 5, roles: ['D'], size: 1.0, cluster: 'office_affairs',
      source: 'people', urgency: 1, priority: 0, decay: 1, scope: 'external',
      flags: { frontline: true },
      title: '继承房产过户，窗口要求先做公证、律所说不必',
      body: '{person}办父亲遗留房产的过户，窗口说法定继承要提交继承权公证书，公证费几千块还要排一个月；他找了律师，律师说按新规法定继承可不强制公证。他把两边的说法各打印一份拍在窗口上，后面排队的跟着看。',
      slots: { person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "纠正强制公证并依法直接受理：当场核对新规程口径，可不经公证的直接受理并公示流程，同步组织窗口人员学习堵住口径不一" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按新规办理个案再整顿窗口：个案先按新规收件容缺办理，书面答复当事人口径依据" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交继承证明口径专项审查：登记申请，依法说明可用证据和期限" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "推当事人律师自行与窗口争论：让律师直接跟不动产登记中心理论去，规矩是窗口定的" }
      ]
    },

    /* --- D6 处置问责（people：宅基地界址纠纷）--- */
    {
      id: 'natres.D6.a', affair: 'service', line: 'natres', phase: 6, roles: ['D'], size: 1.0, cluster: 'agri_water',
      source: 'people', urgency: 1, priority: 0, decay: 2, scope: 'external',
      flags: { frontline: true },
      title: '两家为一堵墙的界址吵了三年，老地籍图对不上现状',
      body: '{place}两家相邻宅基地，{person}翻建时按老地基多占了半米，邻居拿一九八二年的手绘地籍图说事，那图与二〇一〇年的确权图对不上。两家从吵架升级到堵门，村里调解三轮都没用，点名要「上面来人量一量」。',
      slots: { place: { kind: 'place' }, person: { kind: 'person' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "依法实测界址并告知救济：带测绘队实地按确权图放样，组织两家现场指界签字，结果书面告知并给出救济途径，不和稀泥" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "按登记图出意见并协同调解：先按确权图出初步意见，协调司法所参与调解一次定分止争" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交界址争议法定处理程序：登记历史和确权图差异，按权限调查或告知司法路径" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "随意折半处分宅基地墙界：各打五十大板，让{person}把多占的拆一半，墙角留一半" }
      ]
    },

    /* --- M3 跨部门协调（people：历史遗留无证房办证）--- */
    {
      id: 'natres.M3.b', affair: 'service', line: 'natres', phase: 3, roles: ['M'], size: 1.5, cluster: 'urban',
      source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '小区住了十五年办不下证，历史遗留问题清单送到你手上',
      body: '{place}一个小区六百户住了十五年没有不动产权证，孩子落户、入学、转卖全卡住。成因是开发企业欠缴规费加手续缺项，按「证缴分离」政策可以先行办证、欠费另追——但住建、税务要各自认账，会议纪要等了你表态。',
      slots: { place: { kind: 'place' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按证缴分离办证并明确追费责任：拍板「证缴分离」：购房人无过错的先行办证，企业欠费依法追缴不设期限宽免，三家按纪要分工签认" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分批办无过错购房证再核追缴：先办无过错购房人的证，追缴方案限期让两家确认" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "上报历史遗留专班审定路径：把清单报上级化解专班，按专班意见再办" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "借企业欠费扣住居民办证：企业欠费没结清就不能办证，六百户再等等" }
      ]
    },

    /* --- P3 审议部署（people：征地补偿安置方案）--- */
    {
      id: 'natres.P3.a', affair: 'deliberative', line: 'natres', phase: 3, roles: ['P'], size: 1.5, cluster: 'urban',
      source: 'people', urgency: 1, priority: 1, decay: 2, scope: 'external',
      flags: {},
      title: '征地补偿安置方案上会，村民代表对社保安置条款有意见',
      body: '{place}连片征地{amount}亩的补偿安置方案要过会，货币补偿按最新区片价没争议，但社保安置名额按「承包面积」分，失地多的户反而名额少——村民代表提前递了联名意见，要求按「人头」核定。国土所和人社各执一词。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "督促依法分别核土地补偿与社保：根据适用政策重新听证公示，代表意见书面答复，不自造社保分配标准" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "依法设置社保安置过渡方案：在政策允许范围照顾失地困难户，公开系数后分期实施" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交社保名额争议政策复核：附两部门依据与代表意见，获审定后再过会" },
        { tier: 'poor', mods: {}, decide: 'improper', advance: true, text: "抢过会再让村里任意分名额：名额的事让村里自己分，方案先过会推进度" }
      ]
    },

    /* --- M5 要素与资金配置（cross：出让保证金对接）--- */
    {
      id: 'natres.M5.a', affair: 'executive', line: 'natres', phase: 5, roles: ['M'], size: 1.5, cluster: 'commerce_soe',
      source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '两宗地同日开拍，保证金与财政「收支两条线」对不上账',
      body: '{dept}两宗地同日出让，竞买保证金{amount}。财政要求保证金入专户、成交后转出让价款；税务说契税环节要前置核验竞得人缴款凭证。开拍前三天，三家的系统口径还没对齐，企业问「钱到底打给谁」。',
      slots: { dept: { kind: 'dept' }, amount: { kind: 'money' } },
      opts: [
        { tier: 'great', mods: {}, attr: { net: 0.5 }, decide: 'accomplish', text: "出联合缴款凭证流转告知：开拍前出联合告知书：保证金专户、凭证流转、契税核验流程一张纸说清，三家盖章对企公布" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "协调本次合法专户流程再固定机制：个案协调：本次保证金流程特事特办，同步推动三家口径制度化" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交保证金和契税流程会审：按公告列合法账户，未对清前不随意变更收款渠道" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "允许任意单位收竞买保证金：反正最后钱都到国库，谁收都一样，开完拍再说" }
      ]
    },

    /* --- E2 方案与部署（cross：地类认定打架）--- */
    {
      id: 'natres.E2.a', affair: 'executive', line: 'natres', phase: 2, roles: ['E'], size: 1.0, cluster: 'agri_water',
      source: 'cross', urgency: 1, priority: 1, decay: 1, scope: 'external',
      flags: {},
      title: '同一块地，卫片说是林地、国土库说是耕地',
      body: '卫片执法下发{place}图斑，林业按林地定性要林业执法，农业按耕地「非粮化」要农业介入，地籍库里又是未利用地。三家的系统口径各不一样，乡镇拿着三张「整改通知」不知道听谁的，{days}内要报处置结果。',
      slots: { place: { kind: 'place' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "按最新合法底版联合实地定性：以最新年度国土变更调查为统一底版，三部门现场联合定性，结论四方签字，一套处置意见对外" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "内部统一图层后出联合处置单：先行内部会商统一地类口径，再出联合处置单给乡镇" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "提交三库地类差异专项复核：争议图斑暂缓定性，保留已通知事项和现场证据" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "按先到通知随意定地类责任：谁的意见先到就按谁的处理，责任反正三家一起担" }
      ]
    },

    /* --- E5 要素与资金配置（bureau：督察进驻）--- */
    {
      id: 'natres.E5.a', affair: 'executive', line: 'natres', phase: 5, roles: ['E'], size: 1.5, cluster: 'office_affairs',
      source: 'bureau', urgency: 1, priority: 2, decay: 1, scope: 'external',
      flags: {},
      title: '国家自然资源督察进驻，第一批调卷清单里有两个项目',
      body: '督察组进驻{place}，首批调阅近三年{amount}宗土地出让卷宗，其中两宗的底价确定过程被单独标出。迎检专班连夜核卷：一宗的集体决策记录只有会议纪要摘要页，另一宗的评估报告出让人与评估机构有业务往来。{days}内要提交说明。',
      slots: { place: { kind: 'place' }, amount: { kind: 'count' }, days: { kind: 'days' } },
      opts: [
        { tier: 'great', mods: {}, decide: 'accomplish', text: "如实交卷并补调真实缺页：缺页说明原因，利益往来如实申报，不倒造纪要或评估" },
        { tier: 'good', mods: {}, decide: 'tradeoff', text: "分别说明争议两宗并加急调原档：两宗分别出专项说明，缺项限期补齐，主动约见督察组沟通" },
        { tier: 'pass', mods: {}, decide: 'procedural', text: "报请审定缺卷与回避处理：提交现有原卷及真实差异，按督察要求答复" },
        { tier: 'poor', mods: {}, decide: 'improper', text: "连夜伪造纪要评估补齐卷面：连夜把纪要和评估报告「补齐」了再交，卷面好看要紧" }
      ]
    }

  ]);

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
