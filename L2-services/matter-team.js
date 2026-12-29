/* 事务核心拆分文件：班子层与分工口块 [MC-09]。
 * 与 matter-core.js 同属 MC 命名空间，私有符号经 MC._i（下文 I）共享；
 * 加载顺序见 index.html（原 [MC] 区块序），勿单独调序。 */
(function (ST) {
  'use strict';
  var MC = ST.svc.matterCore = ST.svc.matterCore || {};
  var I = MC._i = MC._i || {};
  /* ===== [MC-09] 班子层与分工口块 ===== */
  /* ---- 班子层一期（县级先行，市/省同机制放大）----
   * 班子成员是实体：姓名、职务、分管口、诉求立场、与玩家关系账。
   * 常委会/政府常务会是 Matter 子记录：议题按成员分管利害+立场+
   * 关系投票，会前沟通能改变结果，硬推能输；结论进后果队列与账本。
   * 书记/县长/专职副书记/常委/副县长供给来自条线请示升级、成员
   * 诉求、会议议题、督查回报与突发，不把条线事项换称谓。 */
  I.bandInfo = function bandInfo(band) {
    return {
      town: { place: '临湖镇', party: '镇委', gov: '镇政府', sec: '镇委书记', head: '镇长',
        deputySec: '镇委副书记', exec: '常务副镇长', vice: '副镇长', upper: '县委', upperGov: '县政府' },
      county: { place: '临湖县', party: '县委', gov: '县政府', sec: '县委书记', head: '县长',
        deputySec: '县委副书记', exec: '常务副县长', vice: '副县长', upper: '市委', upperGov: '市政府' },
      city: { place: '临湖市', party: '市委', gov: '市政府', sec: '市委书记', head: '市长',
        deputySec: '市委副书记', exec: '常务副市长', vice: '副市长', upper: '省委', upperGov: '省政府' },
      street: { place: '临湖街道', party: '街道工委', gov: '街道办事处', sec: '街道工委书记', head: '街道主任',
        deputySec: '街道工委副书记', exec: '街道副主任', vice: '街道副主任', upper: '县委', upperGov: '县政府' },
      province: { place: '临湖省', party: '省委', gov: '省政府', sec: '省委书记', head: '省长',
        deputySec: '省委副书记', exec: '常务副省长', vice: '副省长', upper: '中央', upperGov: '政务院' },
      central: { place: '全国', party: '中央委员会', gov: '政务院', sec: '中央委员会主席', head: '总理',
        deputySec: '中央办公厅主任', exec: '副总理', vice: '副总理', upper: '中央委员会', upperGov: '政务院' }
    }[band] || I.bandInfo('county');
  }
  MC.bandInfo = I.bandInfo;
  /* 班子成员名走统一实体生成器+生涯已用账（旧28人固定池在636月生涯
   * 里每人平均重复9次）：同属地同班子重建拿回原名，换属地/升层级/
   * 进中央拿新名且不与生涯已见任何人重名。中央名册同理。 */
  I.TEAM_TRAITS = ['保项目','争资金','护下属','避责任','抢政绩','守程序','保民生','稳队伍'];
  I.teamKind = function teamKind(profile) {
    if (!profile) return 'county';
    if (/临江省委书记/.test(String(profile.title || '')) ||
        (profile.gaopei && profile.gaopei.key === 'centralLinjiang')) return 'central';
    if (profile.platform === 'street' || profile.band === 'street') return 'street';
    if (profile.platform === 'township' || profile.band === 'town') return 'town';
    return profile.band || 'county';
  }
  MC.teamKind = I.teamKind;
  /* 中央任期口径（wang 2026-12-19 定）：副国级及以上（lv11/12/13，
   * 主席、政议局常委、委员、非委员副国、临江高配）5年一个任期，
   * 正式60月。参照现实政治局委员很少轮换：任期届满默认连任或
   * 按晋升/分工调整，特例轮换只留接口、低概率事件口径，不做
   * 惯例轮岗。调动系统未做，此处不发明完整轮换规则。 */
  MC.CENTRAL_TERM_MONTHS = 60;
  MC.CENTRAL_TERM_POLICY = { termMonths: 60, minLv: 11,
    termEndDefault: 'renew-or-promotion-or-portfolio-adjustment',
    rotation: 'exceptional-only', rotationIsConvention: false };
  I.teamRoleDefs = function teamRoleDefs(band, scenario) {
    var b = I.bandInfo(band);
    if (band === 'central') return [
      /* F11中央名册 + 2026-12-15 政议局扩编（posts.js centralSeats
       * 已落地，DESIGN-FOUNDATION 正文未同步）：政议局常委5席
       * （主席lv13 + 总理/民大常委会主任/中纪委书记/中央办公厅
       * 主任lv12）+ 委员10人（副总理4、组织/宣传/统战/政法4、
       * 民大常委会副主任第一席兼组委会副书记、临江省委书记
       * 高配入局lv11）。其余lv11（监察委员会主任、政务委员兼
       * 政务院秘书长、政务委员兼公安部部长、两高主官、民大
       * 副主任其余3席）不是委员。政务委员参考现实国务委员
       * （wang 2026-12-19）：政务委员是主身份、副国级来源，
       * 同时是政务院组委会成员（对应国务院组委会成员），兼任
       * 政务院秘书长/公安部组委会书记、部长——不是部长兼
       * 政务委员。兼任的秘书长/部长本职正部级（lv10），
       * 职位包就高记副国级lv11。政务院常务会按现实国务
       * 委员口径：总理、副总理、政务委员为常务会成员表决
       * ——秘书长现实列席，但本作是政务委员兼秘书长，故以
       * 政务委员身份参会表决，不再列席。常委委员都有
       * 分工。副总理4席按2026-12-29 wang定版现实整口分工并列
       * （发改财政生态/金融商务/农业水利民生/工业应急市场，
       * 旧2026-12-20四分工作废），不设常务副总理、不分排名。
       * 民大副主任四席分工同日定版：代表工作与监督议题协调/
       * 法治监督/财政经济监督/民生生态社会。无军队席位。 */
      { role: 'chairman', title: '中央委员会主席', lv: 13, portfolio: '国家元首，全国方向、人事布局与最终决策', lines: ['*'], party: true, standing: true, bureau: true },
      { role: 'premier', title: '政议局常委兼总理', lv: 12, portfolio: '政务院全面工作：宏观调控、财政金融与重大工程排序', lines: ['gov','fin','dev'], party: true, gov: true, standing: true, bureau: true, govMember: true },
      { role: 'npcChair', title: '政议局常委兼全国民大常委会主任', lv: 12, portfolio: '民大常委会立法与监督议程', lines: ['npc'], party: true, standing: true, bureau: true },
      { role: 'superv', title: '政议局常委兼中央纪委书记', lv: 12, portfolio: '监督执纪、巡视与问责底线', lines: ['superv'], party: true, standing: true, bureau: true },
      { role: 'office', title: '政议局常委兼中央办公厅主任', lv: 12, portfolio: '委员会事务常务：日常协调、议程与督查', lines: ['office','policy'], party: true, standing: true, bureau: true },
      { role: 'vp1', title: '政议局委员兼副总理', lv: 11, portfolio: '分管发展改革、财政、生态、教育科技、税务统计', lines: ['dev','fin','tax','audit','edu','tech','data','mee'], party: true, gov: true, bureau: true, govMember: true },
      { role: 'vp2', title: '政议局委员兼副总理', lv: 11, portfolio: '分管金融、商务、自然资源、住建交通与海关', lines: ['fsr','natres','housing','transport'], party: true, gov: true, bureau: true, govMember: true },
      { role: 'vp3', title: '政议局委员兼副总理', lv: 11, portfolio: '分管农业水利、卫生健康与民生保障', lines: ['agri','water','health','mca','hrss','culture','tobacco'], party: true, gov: true, bureau: true, govMember: true },
      { role: 'vp4', title: '政议局委员兼副总理', lv: 11, portfolio: '分管工业、应急、国资与市场监管', lines: ['tech','mem','power','data'], party: true, gov: true, bureau: true, govMember: true },
      { role: 'org', title: '政议局委员兼中央组织部部长', lv: 11, portfolio: '干部、编制与考核', lines: ['org','hrss'], party: true, bureau: true },
      { role: 'prop', title: '政议局委员兼中央宣传部部长', lv: 11, portfolio: '宣传、舆情与意识形态', lines: ['prop','culture','cyber'], party: true, bureau: true },
      { role: 'united', title: '政议局委员兼中央统战部部长', lv: 11, portfolio: '统战、民族宗教与民营经济', lines: ['united'], party: true, bureau: true },
      { role: 'polaff', title: '政议局委员兼中央政法委书记', lv: 11, portfolio: '政法、平安与信访稳定（中央政法委不设副职）', lines: ['polaff','pub','justice'], party: true, bureau: true },
      { role: 'npcVice', title: '政议局委员兼全国民大常委会副主任', lv: 11, portfolio: '代表工作与监督议题协调', lines: ['npc'], party: true, bureau: true },
      { role: 'linjiang', title: '政议局委员兼临江省委书记', lv: 11, portfolio: '经济大省高配入局：临江省全面工作兼省民大常委会主任', lines: ['*'], party: true, bureau: true },
      { role: 'supervVice', title: '中央纪委第一副书记兼国家监察委员会主任', lv: 11, portfolio: '监察调查与纪委日常（列席政议局）', lines: ['superv'], party: true, attendee: true },
      { role: 'govSecGen', title: '政务委员、政务院组委会成员兼政务院秘书长', lv: 11, baseLv: 10, mainIdentity: '政务委员、政务院组委会成员', concurrentPost: '政务院秘书长', govGroup: true, portfolio: '主身份政务委员（副国级）、政务院组委会成员，兼政务院秘书长（正部级）：政务院日常运转、常务会议程与部委协调', lines: ['govOffice'], gov: true, govMember: true },
      { role: 'police', title: '政务委员、政务院组委会成员兼公安部组委会书记、部长', lv: 11, baseLv: 10, mainIdentity: '政务委员、政务院组委会成员', concurrentPost: '公安部组委会书记、部长', govGroup: true, portfolio: '主身份政务委员（副国级）、政务院组委会成员，兼公安部组委会书记、部长（正部级）：公安部全面工作与政法口协调', lines: ['pub'], gov: true, govMember: true },
      { role: 'court', title: '最高人民法院院长', lv: 11, portfolio: '最高人民法院审判工作（列席）', lines: ['court'], attendee: true },
      { role: 'proc', title: '最高人民检察院检察长', lv: 11, portfolio: '最高人民检察院检察工作（列席）', lines: ['proc'], attendee: true },
      { role: 'npcVice2', title: '全国民大常委会副主任', lv: 11, portfolio: '法治监督：宪法法律、监察司法与备案审查', lines: ['npc'], attendee: true },
      { role: 'npcVice3', title: '全国民大常委会副主任', lv: 11, portfolio: '财政经济监督：预决算、国资债务与审计整改', lines: ['npc'], attendee: true },
      { role: 'npcVice4', title: '全国民大常委会副主任', lv: 11, portfolio: '民生生态社会：教科文卫、环资、农业农村与社会建设', lines: ['npc'], attendee: true }
    ].map(function (d) { d.termMonths = MC.CENTRAL_TERM_MONTHS; return d; });
    if (band === 'town') return [
      /* F7九职位包：书记兼民代会主席、副书记兼镇长、副书记兼政法委员、
       * 委员兼副镇长x2、组织兼宣传委员、统战委员兼武装部长、
       * 纪委书记兼监察室主任、委员兼派出所所长。 */
      { role: 'secretary', title: '镇委书记', portfolio: '全镇方向、村干部人事与镇委会议，兼民代会主席', lines: ['*'], party: true, standing: true },
      { role: 'head', title: '镇长', portfolio: '镇政府全面工作、镇财政与征地项目，镇委副书记兼', lines: ['gov','fin','dev'], party: true, gov: true, standing: true, govMember: true },
      { role: 'deputySec', title: '镇委副书记', portfolio: '政法委员：平安建设、信访调解与执法队', lines: ['polaff','pub','justice'], party: true, standing: true },
      { role: 'exec', title: '副镇长', portfolio: '委员会委员：经济发展、农业农村与集镇建设', lines: ['agri','water','dev','housing'], party: true, gov: true, standing: true, govMember: true },
      { role: 'viceSocial', title: '副镇长', portfolio: '委员会委员：社会事务、便民服务与安全生产', lines: ['mca','edu','health','mem'], party: true, gov: true, standing: true, govMember: true },
      { role: 'org', title: '组织委员兼宣传委员', portfolio: '村干部与换届、宣传舆情与文明创建', lines: ['org','prop','culture'], party: true, standing: true },
      { role: 'united', title: '统战委员兼武装部长', portfolio: '统战民族宗教、民兵与征兵', lines: ['united'], party: true, standing: true },
      { role: 'superv', title: '镇纪委书记', portfolio: '村级监督、扶贫与集体资产，兼监察室主任', lines: ['superv'], party: true, standing: true },
      { role: 'police', title: '派出所所长', portfolio: '委员会委员：治安、平安建设办公室', lines: ['pub'], party: true, standing: true }
    ];
    if (band === 'street') return [
      /* F5补充/F8（2026-12-23 wang批准）：四办一队、班子9人与乡镇同构；
       * 书记兼民大工委主任（正科）、副书记兼主任、副书记兼政法委员。 */
      { role: 'secretary', title: '街道工委书记', portfolio: '街道方向、社区书记人事与工委会议，兼民大工委主任', lines: ['*'], party: true, standing: true },
      { role: 'head', title: '街道主任', portfolio: '办事处全面工作、经费盘子与辖区协调，工委副书记兼', lines: ['gov','fin'], party: true, gov: true, standing: true, govMember: true },
      { role: 'deputySec', title: '街道工委副书记', portfolio: '政法委员：平安建设办公室、综合行政执法队与信访调解', lines: ['polaff','pub','justice'], party: true, standing: true },
      { role: 'exec', title: '街道副主任', portfolio: '工委委员：城市管理办公室，老旧小区改造与商圈秩序', lines: ['housing','transport','mem'], party: true, gov: true, standing: true, govMember: true },
      { role: 'viceSocial', title: '街道副主任', portfolio: '工委委员：社会事务办公室，民政救助、社区与物业协调', lines: ['mca','hrss','health'], party: true, gov: true, standing: true, govMember: true },
      { role: 'org', title: '组织委员兼宣传委员', portfolio: '综合治理办公室：组织人事、宣传与综合协调', lines: ['org','prop','office'], party: true, standing: true },
      { role: 'united', title: '统战委员', portfolio: '统战、民族宗教与侨台', lines: ['united'], party: true, standing: true },
      { role: 'superv', title: '街道纪工委书记', portfolio: '社区监督、救助与物业廉洁（上级纪委派出）', lines: ['superv'], party: true, standing: true },
      { role: 'police', title: '派出所所长', portfolio: '工委委员：治安、平安建设协同', lines: ['pub'], party: true, standing: true }
    ];
    /* F8县级：常委9席（书记、县长、专职副书记兼政法委书记、组织、
     * 纪委、常务、宣传、统战、常委副县长）；政府班子另含公安副县长、
     * 副县长x3与政府办主任（组委会成员、列席常务会不投票）；
     * 县委办主任不入常（2026-11-14裁定），列席常委会。市/省设秘书长入常，
     * 办公厅主任由副秘书长兼、列席；政府秘书长口径见posts.js。 */
    var roster = [
      { role: 'secretary', title: b.sec, portfolio: '全' + (band === 'county' ? '县' : band === 'city' ? '市' : '省') + '方向、干部人事与常会议程，兼民大常委会主任', lines: ['*'], party: true, standing: true },
      { role: 'head', title: b.head, portfolio: '政府全面工作与财政盘子，副书记兼', lines: ['gov','fin','dev'], party: true, gov: true, standing: true, govMember: true },
      { role: 'deputySec', title: b.deputySec, portfolio: '专职副书记兼政法委书记：政法、平安与信访稳定', lines: ['polaff','pub','justice'], party: true, standing: true },
      { role: 'org', title: b.party + '组织部部长', portfolio: '干部、编制与考核', lines: ['org','hrss'], party: true, standing: true },
      { role: 'superv', title: b.party.replace('委','') + '纪委书记', portfolio: '监督执纪与问责，兼监察委员会主任', lines: ['superv'], party: true, standing: true },
      { role: 'exec', title: b.exec, portfolio: band === 'county' ? '综合政务、发改、财政金融与应急' :
          '综合政务、发展改革、财政金融、人力资源与应急管理', lines: band === 'county' ? ['fin','dev','fsr','tax','govOffice'] : ['fin','dev','fsr','tax','govOffice','hrss','mem'], party: true, gov: true, standing: true, govMember: true },
      { role: 'prop', title: b.party + '宣传部部长', portfolio: '宣传、舆情与意识形态', lines: ['prop','culture','cyber'], party: true, standing: true },
      { role: 'united', title: b.party + '统战部部长', portfolio: '统战、民族宗教与民营经济', lines: ['united'], party: true, standing: true },
      { role: 'viceStanding', title: b.vice, portfolio: band === 'province' ?
          '常委副职：交通运输、工业、生态环境、自然资源与城建' :
          '常委副职：自然资源、城建、交通、生态环境与产业招商',
        lines: ['housing','transport','natres','mee','tech'], party: true, gov: true, standing: true, govMember: true },
      { role: 'policeVice', title: b.vice, portfolio: '分管政法公安，兼' +
          (band === 'province' ? '省公安厅厅长' : band === 'city' ? '市公安局局长' : '县公安局局长'),
        lines: ['pub','justice'], gov: true, govMember: true },
      { role: 'viceAgri', title: b.vice, portfolio: band === 'county' ? '农业农村与水利' :
          band === 'city' ? '农业农村与民政' : '涉农：农业农村、水利与乡村振兴',
        lines: band === 'city' ? ['agri','water','mca'] : ['agri','water'], gov: true, govMember: true },
      { role: 'viceSocial', title: b.vice, portfolio: band === 'county' ? '教体、卫生与民政' :
          '教科文卫：教体、科技、文化旅游与卫生健康',
        lines: band === 'county' ? ['edu','health','mca','hrss'] : ['edu','health','culture','tech'], gov: true, govMember: true },
      { role: 'viceUrban', title: b.vice, portfolio: band === 'county' ? '应急、住建与城市运行' :
          band === 'city' ? '工业商贸：产业、商贸流通、市场秩序与数据' :
          '财经商贸：金融国资、商贸流通与市场秩序',
        lines: band === 'county' ? ['mem','housing','transport'] : ['dev','fsr','data','tax'],
        gov: true, govMember: true }
    ];
    if (band === 'city' || band === 'province')
      roster.push({ role: 'secGen', title: b.party + '秘书长', portfolio: '常委：办公厅与常会议程统筹', lines: ['office'], party: true, standing: true });
    roster.push(
      { role: 'office', title: band === 'county' ? '县委办公室主任' :
          band === 'city' ? '市委副秘书长兼办公室主任' : '省委副秘书长兼办公厅主任',
        portfolio: '书记日程、常委会议程排期、文稿与督查（列席不投票）', lines: ['office','policy'], party: true, attendee: true },
      { role: 'govOffice', title: band === 'county' ? '县政府办公室主任' :
          band === 'city' ? '市政府秘书长兼办公室主任' : '省政府秘书长',
        portfolio: (band === 'county' ? '县长' : band === 'city' ? '市长' : '省长') +
          '日程、文件流转、政府督办与信息报送，政府组委会成员（列席不投票）',
        lines: ['govOffice'], gov: true, attendee: true });
    if (band === 'province')
      roster.push({ role: 'govDeputySec', title: '省政府副秘书长兼办公厅主任',
        portfolio: '省政府办公厅日常、常务会议程与文件流转（列席不投票，与省政府秘书长分设）',
        lines: ['govOffice'], gov: true, attendee: true });
    /* 分工移交场景（高配占席/分管收窄，及后续横向章节的班子分工
     * 调整）：被让出的分工口不消失，按 MC.reassignPortfolios 的
     * 就近+负载规则移到其他副职身上，名册人数与席位总数不变。 */
    if ((band === 'city' || band === 'province') && MC.applyPortfolioScenario) {
      if (scenario) return MC.applyPortfolioScenario(band, roster, scenario);
      /* 无场景也标注口块归属，分工对照与横向章节调分工有据可查。 */
      roster.forEach(function (d) {
        d.portfolioBlocks = MC.portfolioBlocksFor(band, d.role);
        d.transferredBlocks = [];
      });
      roster.portfolioTransfers = [];
      roster.portfolioMap = {};
      roster.forEach(function (d) {
        d.portfolioBlocks.forEach(function (b) {
          roster.portfolioMap[b.key] = { label: b.label, lines: b.lines.slice(),
            ownerRole: d.role, ownerTitle: d.title };
        });
      });
    }
    return roster;
  }
  MC.teamRoleDefs = I.teamRoleDefs;
  /* ---- 分工口块与移交规则（通用接口）----
   * 副职分管拆成可移交的“口块”：高配占席、副职高配分管收窄，
   * 以及后续横向章节（市/省治理章节）做班子分工调整时，让出的
   * 口都走同一规则移到其他副职身上，不许消失、不用写死高配。
   * 规则：公安口锁定不动（policeVice 不接、不让）；常务已管综合
   * 政务/发改/财政金融/应急，原则上不接新口（负载罚分最高，
   * 仅当其他副职全部满载时才可能接一个轻口）；其余副职按
   * 口块亲和顺序（就近）+当前负载选接手人，负载以口块数计。
   * plan = { vacatedRole, retainedBlockKeys:[], replacement:{role,
   * title,portfolio,standing,govMember,party,gov}, reason }；
   * replacement 为 null 时只移交分工、不换席位（横向章节调分工）。
   * plan.mode='standingContest'（常委高配，wang 2026-12-19 纠正语义）：
   * 同级别不存在原来是常委、后来不是常委。常委席位空缺考察时，
   * 分管副职与重点下级书记同为候选人，二选一：副职胜出入常
   * （常态名册的常委副职），或下级书记晋升并直接入常（高配）。
   * 本场景是后者：落选副职从未入常，保持普通副职、原分工口
   * 全部保留、不产生分工移交；高配者职级实打实提升一格入常。
   * 常委总数与副职总数均不变，班子人数 +1（多一位下级书记）。 */
  I.PORTFOLIO_BLOCKS = {
    city: {
      viceStanding: [
        { key: 'city-construction', label: '自然资源与城建', lines: ['housing','natres'], weight: 2, affinity: ['viceUrban','viceSocial','viceAgri'] },
        { key: 'city-transport', label: '交通运输', lines: ['transport'], weight: 1, affinity: ['viceUrban','viceAgri','viceSocial'] },
        { key: 'city-ecology', label: '生态环境', lines: ['mee'], weight: 1, affinity: ['viceAgri','viceUrban','viceSocial'] },
        { key: 'city-industry', label: '产业招商', lines: ['tech'], weight: 1, affinity: ['viceUrban','viceSocial','viceAgri'] }
      ],
      viceUrban: [
        { key: 'city-park-industry', label: '产业园区与招商（与属地园区相关）', lines: ['dev'], weight: 1, light: true, affinity: ['viceSocial','viceAgri'] },
        { key: 'city-commerce', label: '商贸流通与市场秩序', lines: ['dev'], weight: 2, affinity: ['viceSocial','viceAgri','exec'] },
        { key: 'city-data', label: '数据与政务数字化', lines: ['data'], weight: 1, affinity: ['viceSocial','exec','viceAgri'] },
        { key: 'city-finance-tax', label: '金融国资与税务协调', lines: ['fsr','tax'], weight: 1, affinity: ['exec','viceSocial','viceAgri'] }
      ],
      viceAgri: [
        { key: 'city-agri', label: '农业农村', lines: ['agri'], weight: 2, affinity: ['viceSocial','viceUrban'] },
        { key: 'city-water', label: '水利', lines: ['water'], weight: 1, affinity: ['viceUrban','viceSocial'] },
        { key: 'city-civil', label: '民政', lines: ['mca'], weight: 1, affinity: ['viceSocial','viceUrban'] }
      ],
      viceSocial: [
        { key: 'city-edu', label: '教体', lines: ['edu'], weight: 1, affinity: ['viceAgri','viceUrban'] },
        { key: 'city-tech', label: '科技', lines: ['tech'], weight: 1, affinity: ['viceUrban','viceAgri'] },
        { key: 'city-culture', label: '文化旅游', lines: ['culture'], weight: 1, affinity: ['viceAgri','viceUrban'] },
        { key: 'city-health', label: '卫生健康', lines: ['health'], weight: 1, affinity: ['viceAgri','viceUrban'] }
      ]
    },
    province: {
      viceStanding: [
        { key: 'prov-transport', label: '交通运输', lines: ['transport'], weight: 1, affinity: ['viceUrban','viceAgri','viceSocial'] },
        { key: 'prov-industry', label: '工业', lines: ['tech'], weight: 2, affinity: ['viceUrban','viceSocial','viceAgri'] },
        { key: 'prov-ecology', label: '生态环境', lines: ['mee'], weight: 1, affinity: ['viceAgri','viceUrban','viceSocial'] },
        { key: 'prov-natres', label: '自然资源', lines: ['natres'], weight: 1, affinity: ['viceAgri','viceUrban','viceSocial'] },
        { key: 'prov-construction', label: '城建', lines: ['housing'], weight: 1, affinity: ['viceUrban','viceSocial','viceAgri'] }
      ],
      viceUrban: [
        { key: 'prov-regional-industry', label: '区域产业协作（与属地产业相关）', lines: ['dev'], weight: 1, light: true, affinity: ['viceSocial','viceAgri'] },
        { key: 'prov-finance', label: '金融国资', lines: ['fsr'], weight: 2, affinity: ['exec','viceSocial','viceAgri'] },
        { key: 'prov-commerce', label: '商贸流通与市场秩序', lines: ['dev'], weight: 1, affinity: ['viceSocial','viceAgri','exec'] },
        { key: 'prov-data-tax', label: '数据与税务协调', lines: ['data','tax'], weight: 1, affinity: ['viceSocial','exec','viceAgri'] }
      ],
      viceAgri: [
        { key: 'prov-agri', label: '农业农村与乡村振兴', lines: ['agri'], weight: 2, affinity: ['viceSocial','viceUrban'] },
        { key: 'prov-water', label: '水利', lines: ['water'], weight: 1, affinity: ['viceUrban','viceSocial'] }
      ],
      viceSocial: [
        { key: 'prov-edu', label: '教体', lines: ['edu'], weight: 1, affinity: ['viceAgri','viceUrban'] },
        { key: 'prov-tech', label: '科技', lines: ['tech'], weight: 1, affinity: ['viceUrban','viceAgri'] },
        { key: 'prov-culture', label: '文化旅游', lines: ['culture'], weight: 1, affinity: ['viceAgri','viceUrban'] },
        { key: 'prov-health', label: '卫生健康', lines: ['health'], weight: 1, affinity: ['viceAgri','viceUrban'] }
      ]
    }
  };
  MC.portfolioBlocksFor = function (band, role) {
    return I.clone((I.PORTFOLIO_BLOCKS[band] || {})[role] || []);
  };
  MC.reassignPortfolios = function (band, roster, plan) {
    var defs = roster.map(function (d) { return I.clone(d); });
    var blocksByRole = {};
    defs.forEach(function (d) {
      d.portfolioBlocks = MC.portfolioBlocksFor(band, d.role);
      d.transferredBlocks = [];
      blocksByRole[d.role] = d.portfolioBlocks.slice();
    });
    var vacated = defs.filter(function (d) { return d.role === plan.vacatedRole; })[0];
    if (!vacated) return { defs: defs, transfers: [], portfolioMap: {} };
    if (plan.mode === 'standingContest') {
      /* 考察竞争落选：vacated 是同为候选人的分管副职，从未入常，
       * 不是被去掉常委。保持普通副职与原分工，只记考察结果。 */
      vacated.standing = false;
      vacated.standingContestLoser = true;
      vacated.standingContest = { outcome: 'lost', neverStanding: true,
        winnerRole: plan.replacement ? plan.replacement.role : null,
        winnerTitle: plan.replacement ? plan.replacement.title : '',
        seat: '常委席位' };
      vacated.portfolio = vacated.portfolio.replace('常委副职：', '副职分管：') +
        '（常委席位考察候选人，席位由高配书记晋升入常，本人保持副职、分工不变）';
      if (plan.replacement) {
        var rep0 = Object.assign({}, plan.replacement);
        rep0.portfolioBlocks = []; rep0.transferredBlocks = []; rep0.lines = [];
        defs.splice(defs.indexOf(vacated) + 1, 0, rep0);
      }
      var map0 = {};
      defs.forEach(function (d) {
        (d.portfolioBlocks || []).forEach(function (b) {
          map0[b.key] = { label: b.label, lines: b.lines.slice(),
            ownerRole: d.role, ownerTitle: d.title };
        });
      });
      defs.portfolioTransfers = [];
      defs.portfolioMap = map0;
      return { defs: defs, transfers: [], portfolioMap: map0, retained: vacated.portfolioBlocks };
    }
    var retainedKeys = plan.retainedBlockKeys || [];
    var retained = vacated.portfolioBlocks.filter(function (b) {
      return retainedKeys.indexOf(b.key) >= 0; });
    var surrendered = vacated.portfolioBlocks.filter(function (b) {
      return retainedKeys.indexOf(b.key) < 0; });
    var load = {};
    defs.forEach(function (d) {
      load[d.role] = d.portfolioBlocks.reduce(function (a, b) { return a + (b.weight || 1); }, 0) +
        (d.role === 'exec' ? 6 : 0); /* 常务原有综合口按重载计 */
    });
    var transfers = [];
    surrendered.forEach(function (block) {
      var candidates = defs.filter(function (d) {
        return d.govMember && d.role !== plan.vacatedRole &&
          d.role !== 'head' && d.role !== 'policeVice' && !d.attendee;
      }).map(function (d) {
        var aff = block.affinity.indexOf(d.role);
        var score = (aff < 0 ? 40 : aff * 10) + (load[d.role] || 0) * 6 +
          (d.role === 'exec' ? 45 : 0); /* 常务不超载：罚分最高，原则上不接新口 */
        return { def: d, score: score };
      }).sort(function (a, b2) { return a.score - b2.score; });
      var receiver = candidates[0].def;
      receiver.transferredBlocks.push(block);
      receiver.portfolioBlocks.push(block);
      block.lines.forEach(function (l) {
        if (receiver.lines.indexOf(l) < 0) receiver.lines.push(l);
      });
      receiver.portfolio += '；接手' + block.label + '（原' + vacated.title + '分工移交）';
      load[receiver.role] += block.weight || 1;
      transfers.push({ blockKey: block.key, label: block.label, lines: block.lines.slice(),
        fromRole: plan.vacatedRole, fromTitle: vacated.title,
        toRole: receiver.role, toTitle: receiver.title, reason: plan.reason || '' });
    });
    if (plan.replacement) {
      var idx = defs.indexOf(vacated);
      var rep = Object.assign({}, plan.replacement);
      rep.portfolioBlocks = retained;
      rep.transferredBlocks = [];
      rep.lines = retained.reduce(function (a, b) {
        b.lines.forEach(function (l) { if (a.indexOf(l) < 0) a.push(l); }); return a;
      }, []);
      defs[idx] = rep;
    } else {
      vacated.portfolioBlocks = retained;
      vacated.lines = retained.reduce(function (a, b) {
        b.lines.forEach(function (l) { if (a.indexOf(l) < 0) a.push(l); }); return a;
      }, vacated.lines.filter(function (l) {
        return retained.some(function (b) { return b.lines.indexOf(l) >= 0; });
      }));
    }
    var portfolioMap = {};
    defs.forEach(function (d) {
      (d.portfolioBlocks || []).forEach(function (b) {
        portfolioMap[b.key] = { label: b.label, lines: b.lines.slice(),
          ownerRole: d.role, ownerTitle: d.title };
      });
    });
    defs.portfolioTransfers = transfers;
    defs.portfolioMap = portfolioMap;
    return { defs: defs, transfers: transfers, portfolioMap: portfolioMap, retained: retained };
  };
  MC.applyPortfolioScenario = function (band, roster, scenario) {
    if (scenario.standingContestPending) {
      /* 常委席位空缺、考察进行中：分管副职只是候选人，未入常，
       * 常委暂缺一席；考察结果二选一（副职入常或下级书记晋升入常）。 */
      var pending = roster.map(function (d) { return I.clone(d); });
      pending.forEach(function (d) {
        d.portfolioBlocks = MC.portfolioBlocksFor(band, d.role);
        d.transferredBlocks = [];
        if (d.role === 'viceStanding') {
          d.standing = false;
          d.standingContestCandidate = true;
          d.portfolio = d.portfolio.replace('常委副职：', '副职分管：') +
            '（常委席位空缺考察候选人，尚未入常）';
        }
      });
      pending.portfolioTransfers = [];
      pending.portfolioMap = {};
      pending.forEach(function (d) {
        d.portfolioBlocks.forEach(function (b) {
          pending.portfolioMap[b.key] = { label: b.label, lines: b.lines.slice(),
            ownerRole: d.role, ownerTitle: d.title };
        });
      });
      return pending;
    }
    if (scenario.gaopeiKey) {
      var g0 = MC.gaopeiFor({ title: '', gaopei: { key: scenario.gaopeiKey } });
      if (!g0 || g0.upperBand !== band) return roster;
    }
    var plan = scenario.portfolioPlan ||
      (scenario.gaopeiKey && MC.gaopeiPortfolioPlan ?
        MC.gaopeiPortfolioPlan(scenario.gaopeiKey) : null);
    if (!plan) return roster;
    return MC.reassignPortfolios(band, roster, plan).defs;
  };
  MC.teamScenarioFor = function (profile) {
    if (!profile) return null;
    var g = MC.gaopeiFor ? MC.gaopeiFor(profile) : null;
    if (g) return { gaopeiKey: g.key };
    if (profile.teamScenario) return I.clone(profile.teamScenario);
    if (profile.portfolioPlan) return { portfolioPlan: I.clone(profile.portfolioPlan) };
    return null;
  };
  /* 高配=纵向双重身份（F9/F10 单列职位包）：上级班子席位+下级
   * 主官。市委常委/副市长兼县委书记（lv7）、省委常委/副省长兼
   * 市委书记（lv9）；高配不选常态包，下级民大主任岗不出。
   * 高配是晋升（wang 2026-12-19）：县委书记 lv6→lv7、市委书记
   * lv8→lv9，职级实打实提升一格，待遇口径随 lv 走，不是只换
   * 称谓。常委高配的席位来自空缺考察竞争：分管副职与下级书记
   * 同为候选人，下级书记胜出晋升入常，副职落选、从未入常。 */
  MC.gaopeiFor = function (profile) {
    if (!profile) return null;
    var title = String(profile.title || '');
    var g = profile.gaopei;
    /* 真实落岗优先按 highConfig/seat 判定（审计阻断1）：裸标题
     * “书记”+highConfig{localBand,seat} 才是高配四座位真源，
     * 临江靠 seat=province-linjiang-chief/hats 政议局委员；
     * 复合标题正则只作合成座位输入的兼容回落。 */
    var hc = profile.highConfig;
    var key = g && g.key ? g.key :
      hc && hc.localBand === 'county' ?
        (hc.seat === 'standing' ? 'cityStandingCounty' : 'cityViceCounty') :
      hc && hc.localBand === 'city' ?
        (hc.seat === 'standing' ? 'provStandingCity' : 'provViceCity') :
      I.postSeatOf(profile) === 'province-linjiang-chief' ? 'centralLinjiang' :
      profile.prov === '临江省' && (profile.hats || []).indexOf('政议局委员') >= 0 ?
        'centralLinjiang' :
      /市委常委.*县委书记/.test(title) ? 'cityStandingCounty' :
      /副市长.*县委书记/.test(title) ? 'cityViceCounty' :
      /省委常委.*市委书记/.test(title) ? 'provStandingCity' :
      /副省长.*市委书记/.test(title) ? 'provViceCity' :
      /临江省委书记/.test(title) ? 'centralLinjiang' : null;
    if (!key) return null;
    var defs = {
      cityStandingCounty: { upperBand: 'city', lowerBand: 'county', standing: true,
        upperTitle: '市委常委', lowerTitle: '临河县委书记', place: '临河县',
        fromTitle: '县委书记', fromLv: 6, toLv: 7,
        fromRank: '正处级', toRank: '副厅级',
        upperSec: '市委书记', upperHead: '市长', lowerHead: '县长', peers: '其他区县书记',
        upperMeeting: '市委常委会', lowerMeeting: '县委常委会' },
      cityViceCounty: { upperBand: 'city', lowerBand: 'county', standing: false,
        upperTitle: '副市长', lowerTitle: '临河县委书记', place: '临河县',
        fromTitle: '县委书记', fromLv: 6, toLv: 7,
        fromRank: '正处级', toRank: '副厅级',
        upperSec: '市委书记', upperHead: '市长', lowerHead: '县长', peers: '其他区县书记',
        upperMeeting: '市政府常务会', lowerMeeting: '县委常委会' },
      provStandingCity: { upperBand: 'province', lowerBand: 'city', standing: true,
        upperTitle: '省委常委', lowerTitle: '临河市委书记', place: '临河市',
        fromTitle: '市委书记', fromLv: 8, toLv: 9,
        fromRank: '正厅级', toRank: '副省部级',
        upperSec: '省委书记', upperHead: '省长', lowerHead: '市长', peers: '其他地市书记',
        upperMeeting: '省委常委会', lowerMeeting: '市委常委会' },
      provViceCity: { upperBand: 'province', lowerBand: 'city', standing: false,
        upperTitle: '副省长', lowerTitle: '临河市委书记', place: '临河市',
        fromTitle: '市委书记', fromLv: 8, toLv: 9,
        fromRank: '正厅级', toRank: '副省部级',
        upperSec: '省委书记', upperHead: '省长', lowerHead: '市长', peers: '其他地市书记',
        upperMeeting: '省政府常务会', lowerMeeting: '市委常委会' },
      /* 经济大省高配（2026-12-15 政议局扩编，posts.js）：临江省
       * 书记 lv10→11 挂政议局委员、兼省民大常委会主任。委员席
       * 是扩编新增，不占常委席、无考察落选者；晋升语义同市省
       * 高配（职级实打实提升一格，无降格）。 */
      centralLinjiang: { upperBand: 'central', lowerBand: 'province', standing: false, bureau: true,
        role: 'linjiang',
        upperTitle: '政议局委员', lowerTitle: '临江省委书记', place: '临江省',
        fromTitle: '省委书记', fromLv: 10, toLv: 11,
        fromRank: '正省部级', toRank: '副国级',
        upperSec: '中央委员会主席', upperHead: '总理', lowerHead: '临江省省长', peers: '其他省委书记',
        upperMeeting: '政议局全体会议', lowerMeeting: '临江省委常委会' }
    };
    var d = defs[key];
    if (!d) return null;
    var lightBlock = d.standing ? null :
      MC.portfolioBlocksFor(d.upperBand, 'viceUrban').filter(function (b) { return b.light; })[0];
    var result = Object.assign({ key: key, role: d.role || (d.standing ? 'gaopeiStanding' : 'gaopeiVice'),
      bureau: !!d.bureau, meetingParty: !!(d.standing || d.bureau),
      title: title || (d.upperTitle + '兼' + d.lowerTitle),
      /* 占席口径（wang 2026-12-19 两轮裁定）：常委高配是空缺席位
       * 考察竞争的结果——分管副职与下级书记同为候选人，下级书记
       * 晋升入常，副职落选、从未入常、保持普通副职与原分工，
       * 常务必须入常不动；不存在原来是常委、后来被去掉。
       * 副职高配占一个副职席且分管收窄为与属地相关的轻口，
       * 主抓属地，收件箱属地4/上级2/交叉2，让出的分工口走
       * MC.reassignPortfolios 移交其他副职。
       * promotion：高配即晋升，fromLv→toLv 实打实提升一格。 */
      contestRivalRole: d.standing ? 'viceStanding' : null,
      vacatedRole: d.standing ? 'viceStanding' : 'viceUrban',
      promotion: { isPromotion: true, fromTitle: d.fromTitle,
        toTitle: d.upperTitle + '兼' + d.lowerTitle,
        fromLv: d.fromLv, toLv: d.toLv, lvDelta: d.toLv - d.fromLv,
        fromRank: d.fromRank, toRank: d.toRank,
        note: '高配是晋升：职级由' + d.fromRank + '（lv' + d.fromLv + '）提升为' +
          d.toRank + '（lv' + d.toLv + '），待遇口径随职级走' },
      lightPortfolio: lightBlock ? lightBlock.label : '',
      lightBlockKey: lightBlock ? lightBlock.key : null,
      mix: d.standing || d.bureau ? { upper: 3, lower: 3, cross: 2 } :
        { upper: 2, lower: 4, cross: 2 } }, d);
    /* 真实落岗属地覆盖样本属地（临河县/临河市只是合成座位样本）：
     * 下级标题与晋升标题随真实县/市名走，不串样本名。 */
    if (g && g.place && g.place !== d.place) {
      result.place = g.place;
      result.lowerTitle = g.place + '委书记';
      result.promotion = Object.assign({}, result.promotion,
        { toTitle: result.upperTitle + '兼' + result.lowerTitle });
      if (!title) result.title = result.upperTitle + '兼' + result.lowerTitle;
    }
    return result;
  };
  MC.gaopeiPortfolioPlan = function (key) {
    var g = MC.gaopeiFor({ title: '', gaopei: { key: key } });
    if (!g) return null;
    return { vacatedRole: g.vacatedRole,
      mode: g.standing ? 'standingContest' : 'transfer',
      retainedBlockKeys: g.lightBlockKey ? [g.lightBlockKey] : [],
      reason: g.standing ? '常委席位空缺考察：分管副职与下级书记同为候选人，下级书记晋升入常，副职落选保持普通副职、分工不变、不移交' :
        '副职高配分管收窄，让出口移交',
      promotion: I.clone(g.promotion),
      replacement: { role: g.role, title: g.upperTitle + '兼' + g.lowerTitle,
        lv: g.toLv, rank: g.toRank, promotion: I.clone(g.promotion),
        portfolio: g.standing ?
          '高配兼' + g.place + '委书记：考察胜出晋升入常（' + g.fromRank + '升' + g.toRank + '），上级班子与下级主官双重身份' :
          '高配兼' + g.place + '委书记：晋升占副职席（' + g.fromRank + '升' + g.toRank + '），分管收窄为' + g.lightPortfolio + '，主抓属地',
        party: true, gov: !g.standing, standing: !!g.standing,
        govMember: !g.standing, attendee: false, lines: [] } };
  };
  /* 常委席位空缺考察竞争（wang 2026-12-19 纠正语义）：候选人是
   * 分管副职（城建口副市长/副省长）与重点下级书记，二选一。
   * winner='vice'：副职胜出入常，即常态名册的常委副职，
   *   职级不变（副职本身已是 lv7/lv9，入常是政治地位不是升格），
   *   下级书记保持常态包（县委书记 lv6 / 市委书记 lv8）。
   * winner='gaopei'：下级书记胜出，晋升一格并直接入常（高配），
   *   副职落选、从未入常，保持普通副职与原分工。
   * 不存在原来是常委、后来被去掉常委的路径。 */
  MC.standingContestFor = function (band, winner) {
    var key = band === 'province' ? 'provStandingCity' : 'cityStandingCounty';
    var g = MC.gaopeiFor({ title: '', gaopei: { key: key } });
    var viceTitle = band === 'province' ? '副省长' : '副市长';
    var candidates = [
      { role: 'viceStanding', title: viceTitle, kind: 'vice',
        lv: g.toLv, rank: g.toRank,
        note: '分管副职候选人：胜出入常为常委' + viceTitle + '，职级不变' },
      { role: g.role, title: g.lowerTitle, kind: 'lowerSecretary',
        lv: g.fromLv, rank: g.fromRank,
        note: '下级书记候选人：胜出晋升为' + g.toRank + '并直接入常（高配）' }
    ];
    if (winner === 'vice') {
      var defsVice = I.teamRoleDefs(band, null);
      return { band: band, seat: '常委席位', winner: 'vice', candidates: candidates,
        defs: defsVice, promotion: null,
        outcome: viceTitle + '考察胜出入常，下级书记保持常态任职' };
    }
    var defsGaopei = I.teamRoleDefs(band, { gaopeiKey: key });
    return { band: band, seat: '常委席位', winner: 'gaopei', candidates: candidates,
      defs: defsGaopei, promotion: I.clone(g.promotion),
      outcome: g.lowerTitle + '考察胜出，晋升' + g.toRank + '并直接入常；' +
        viceTitle + '落选，保持普通副职、分工不变' };
  };
  MC.playerTeamRole = function (profile) {
    if (!profile) return null;
    var gaopei = MC.gaopeiFor(profile);
    if (gaopei) return gaopei.role;
    var kind0 = I.teamKind(profile);
    if (kind0 === 'central') {
      var ct = String(profile.title || '');
      var cdefs = I.teamRoleDefs('central', null);
      /* 席位真源优先（seat/seatNo/hats/sys/dept），标题正则只作
       * 合成复合标题输入的回落：副总理2/3/4席、民大副主任2/3/4席、
       * 监察委员会主任、两高主官、民大主任都靠席位分，不靠裸标题猜。 */
      var seatRole = I.centralRoleOf(profile);
      if (seatRole && cdefs.some(function (d) { return d.role === seatRole; }))
        return seatRole;
      if (profile.teamRole && cdefs.some(function (d) { return d.role === profile.teamRole; }))
        return profile.teamRole;
      if (/中央委员会主席/.test(ct)) return 'chairman';
      if (/副总理/.test(ct)) {
        var areas0 = (profile.areas || []).join('、') + ' ' + String(profile.portfolio || '');
        if (/金融|商务|自然资源|住建|交通|海关/.test(areas0)) return 'vp2';
        if (/农业|水利|卫生|民生|民政|人力|文化|文旅/.test(areas0)) return 'vp3';
        if (/工业|工信|应急|国资|市场/.test(areas0)) return 'vp4';
        return 'vp1';
      }
      if (/总理/.test(ct)) return 'premier';
      if (/民大常委会主任/.test(ct) && !/副主任/.test(ct)) return 'npcChair';
      if (/民大常委会副主任/.test(ct))
        return (profile.hats || []).indexOf('政议局委员') >= 0 ||
          profile.seatNo === 1 ? 'npcVice' :
          'npcVice' + (profile.seatNo >= 2 && profile.seatNo <= 4 ? profile.seatNo : 2);
      if (/中央纪委第一副书记|国家监察委员会主任/.test(ct)) return 'supervVice';
      if (/中央纪委书记/.test(ct)) return 'superv';
      if (/中央办公厅主任/.test(ct)) return 'office';
      if (/中央组织部部长/.test(ct)) return 'org';
      if (/中央宣传部部长/.test(ct)) return 'prop';
      if (/中央统战部部长/.test(ct)) return 'united';
      if (/中央政法委书记/.test(ct)) return 'polaff';
      if (/政务院秘书长/.test(ct)) return 'govSecGen';
      if (/公安部.*部长/.test(ct)) return 'police'; /* 政务委员兼公安部组委会书记、部长 */
      if (/最高人民法院院长/.test(ct)) return 'court';
      if (/最高人民检察院检察长/.test(ct)) return 'proc';
      if (profile.line === 'court' && profile.kind === 'chief') return 'court';
      if (profile.line === 'proc' && profile.kind === 'chief') return 'proc';
      if (profile.sys === 'supervisory' && profile.kind === 'chief') return 'supervVice';
      if (profile.line === 'org' && profile.kind === 'chief') return 'org';
      if (profile.line === 'prop' && profile.kind === 'chief') return 'prop';
      if (profile.line === 'united' && profile.kind === 'chief') return 'united';
      if (profile.line === 'polaff' && profile.kind === 'chief') return 'polaff';
      if (profile.line === 'npc' && profile.kind === 'chief' &&
          !/工作委员会|专门委员会/.test(String(profile.deptName ||
            profile.dept || ''))) return 'npcChair';
      if (profile.line === 'superv' && profile.kind === 'chief') return 'superv';
      if (profile.line === 'office' && profile.kind === 'chief') return 'office';
      return null;
    }
    var title = String(profile.title || '');
    var areas = (profile.areas || []).join('、') + ' ' + String(profile.portfolio || '');
    var hats = (profile.hats || []).join('、');
    var defs = I.teamRoleDefs(kind0, MC.teamScenarioFor(profile));
    if (profile.teamRole && defs.some(function (d) { return d.role === profile.teamRole; }))
      return profile.teamRole;
    if (kind0 === 'town' || kind0 === 'street') {
      /* 专线班子成员先于属地主官判定（审计阻断1）：镇纪委书记/
       * 派出所所长/街道纪工委书记/街道民大工委主任的 seat 曾被
       * 压成 territorial-chief，按 sys/hats/title 先认专线席。 */
      if (profile.sys === 'disc' || profile.sys === 'supervisory' ||
          /纪委书记|纪工委书记|监察室主任/.test(title + hats)) return 'superv';
      if (profile.sys === 'police' || /派出所所长/.test(title + hats)) return 'police';
      /* 书记兼民大工委主任（2026-12-23）：先认工委书记，不被兼任帽子带偏；
       * 旧档独立民大工委主任席已并入书记，落书记席。 */
      if (/工委书记/.test(title)) return 'secretary';
      if (profile.sys === 'peoplecongress' || /民大工委主任/.test(title + hats))
        return kind0 === 'street' ? 'secretary' : null;
      if (profile.seat === 'territorial-chief')
        return profile.system === 'party' ? 'secretary' : 'head';
      if (/组织委员|宣传委员/.test(title + hats)) return 'org';
      if (/统战委员/.test(title + hats)) return 'united';
      if (/副书记/.test(title)) return 'deputySec';
      if (I.postSeatOf(profile) === 'town-economy') return 'exec';
      if (I.postSeatOf(profile) === 'town-society') return 'viceSocial';
      /* seat=territorial-deputy 同时承载乡镇/街道内设机构负责人
       * （社会事务办公室主任、综合行政执法队队长等 kind=inner）与
       * 真正的班子副职（副镇长/街道副主任 kind=deputy）。内设负责人
       * 不是班子成员，不能因 seat 名被认成副镇长双重身份。 */
      var territorialDeputy = /副镇长|街道副主任|办事处副主任/.test(title) ||
        ((profile.seat === 'territorial-deputy' || /副主任/.test(title)) &&
         profile.kind !== 'inner' && profile.kind !== 'staff' &&
         profile.kind !== 'clerk');
      if (territorialDeputy) {
        if (kind0 === 'town')
          return /经济|农业|集镇|城建|水利/.test(areas) ? 'exec' : 'viceSocial';
        return /城市管理|城管|老旧小区|商圈/.test(areas) ? 'exec' : 'viceSocial';
      }
      return null;
    }
    if (profile.seat === 'party-chief') return 'secretary';
    if (profile.seat === 'gov-chief') return 'head';
    /* 市/省委秘书长是常委席 secGen（审计阻断1），与列席的
     * 副秘书长兼办公厅主任 office 分开：裸标题秘书长+office 线
     * +市/省层级即 secGen，不再误认办公厅主任。 */
    if ((kind0 === 'city' || kind0 === 'province') && profile.line === 'office' &&
        /^(市委|省委)?秘书长$/.test(title)) return 'secGen';
    if (profile.line === 'office' && (profile.seat === 'party-dept-chief' || /办公室主任|办公厅主任/.test(title)))
      return 'office';
    if (profile.line === 'govOffice' && kind0 === 'province' && /副秘书长兼办公厅主任/.test(title))
      return 'govDeputySec';
    /* 政府秘书长是政府班子席位（govOffice），不是无班子部门正职；
     * 省政府秘书长与副秘书长兼办公厅主任是两个人。 */
    if ((profile.line === 'gov' || profile.line === 'govOffice') &&
        /秘书长/.test(title) && !/副秘书长兼/.test(title))
      return 'govOffice';
    if (profile.line === 'govOffice' && (/办公室主任|秘书长/.test(title) || profile.seat === 'department-chief'))
      return 'govOffice';
    if (profile.seat === 'party-deputy') return 'deputySec';
    if (profile.seat === 'gov-exec') return 'exec';
    if (profile.line === 'pub' && (profile.standing || /副县长|副市长|副省长/.test(title + hats) ||
        (profile.requires && /副县长|副市长|副省长/.test(profile.requires.post || ''))))
      return 'policeVice';
    if (profile.line === 'superv' && (profile.standing || profile.seat === 'discipline-chief'))
      return 'superv';
    if (profile.standing && ['org','prop','united'].indexOf(profile.line) >= 0)
      return profile.line;
    if (profile.line === 'polaff' && profile.standing) return 'deputySec';
    if (profile.seat === 'gov-deputy' || profile.seat === 'standing-member') {
      /* 常委副职占常委副职席，不因分管农业等口子掉到普通副职席。 */
      if (profile.standing) return 'viceStanding';
      if (/工业|商贸|财经|金融国资|数据/.test(areas + title) && kind0 !== 'county') return 'viceUrban';
      if (/农业|农村|水利|涉农/.test(areas + title)) return 'viceAgri';
      if (/应急|住建|城市运行|城管/.test(areas + title)) return 'viceUrban';
      if (/城建|交通|生态|工信|招商/.test(areas + title)) return profile.standing ? 'viceStanding' : 'viceUrban';
      return 'viceSocial';
    }
    return null;
  };
  /* 双重身份：班子成员兼条线主官/分管口时，座位同时挂班子身份与
   * 条线身份。书记/县长/镇书记/镇长/街道书记/主任是全局座位，
   * 不套双重配比；其余班子成员（含两办主任列席）都是双重身份。
   * 配比 6 格收件箱=条线3/班子2/交叉1，注意力与箱量不变。 */
  MC.dualIdentityFor = function (profile) {
    var role = MC.playerTeamRole(profile);
    if (!role || role === 'secretary' || role === 'head' ||
        role === 'chairman' || role === 'premier') return null;
    var g0 = MC.gaopeiFor && MC.gaopeiFor(profile);
    if (g0) return null; /* 高配走纵向双重供给（上级/下级/交叉），不套条线双重配比 */
    var kind = I.teamKind(profile);
    var def = I.teamRoleDefs(kind, MC.teamScenarioFor(profile))
      .filter(function (d) { return d.role === role; })[0];
    if (!def) return null;
    var lines = (profile.portfolioLines && profile.portfolioLines.length ?
      profile.portfolioLines : def.lines).filter(function (l) { return l !== '*'; });
    if (!lines.length) return null;
    return { role: role, teamKind: kind, title: def.title, portfolio: def.portfolio,
      portfolioBlocks: I.clone(def.portfolioBlocks || []),
      transferredBlocks: I.clone(def.transferredBlocks || []),
      standingContestLoser: !!def.standingContestLoser,
      standingContest: def.standingContest ? I.clone(def.standingContest) : null,
      lines: lines.slice(), primaryLine: lines[0],
      standing: !!def.standing, attendee: !!def.attendee, govMember: !!def.govMember,
      baseLv: def.baseLv || null, mainIdentity: def.mainIdentity || null,
      concurrentPost: def.concurrentPost || null, govGroup: !!def.govGroup,
      party: !!def.party, gov: !!def.gov,
      /* 中央双重身份均为副国及以上（4 件事务，wang 2026-12-25
       * 纠正口径）：双重配比条线2/班子1/交叉1，会议另计 4 场。 */
      mix: kind === 'central' ? { line: 2, team: 1, cross: 1 }
        : { line: 3, team: 2, cross: 1 },
      mixShare: kind === 'central'
        ? { line: 0.5, team: 0.25, cross: 0.25 }
        : { line: 0.5, team: 0.33, cross: 0.17 } };
  };
  MC.applyDualIdentityProfile = function (profile) {
    var dual = MC.dualIdentityFor(profile);
    if (!dual) return profile;
    var adjusted = I.clone(profile);
    adjusted.dualIdentity = dual;
    adjusted.teamRole = dual.role;
    /* 分管口座位（常务/副县长/专职副书记）原 profile 是泛化政府/
     * 委员会副职，条线身份落到分管条线后，专线处境与旧种子才
     * 按分管口进箱；乡镇/街道保留属地平台，条线走基层落点池。 */
    if (['town','street'].indexOf(dual.teamKind) < 0) {
      adjusted.line = dual.primaryLine;
      adjusted.lines = dual.lines.slice();
      var lp = MC.LINE_PROFILES && MC.LINE_PROFILES[dual.primaryLine];
      if (lp) { adjusted.lineName = lp.name; adjusted.evaluation = lp.toolbox.evaluation; }
    } else {
      adjusted.portfolioLines = dual.lines.slice();
    }
    return adjusted;
  };
  MC.identityClassOf = function (core, matter) {
    if (!matter) return 'line';
    if (matter.identityClass) return matter.identityClass;
    if (/^team-cross/.test(matter.source || '')) return 'cross';
    if (/^team-/.test(matter.source || '')) return 'team';
    if (matter.source === 'project-node' && core && core.projects) {
      var p = core.projects.filter(function (x) { return x.id === matter.projectId; })[0];
      if (p && (p.leadership || String(p.id).indexOf('leadership-') === 0)) return 'team';
    }
    if (matter.interrupt) return 'team';
    return 'line';
  };
  MC.isLeadershipProfile = function (profile) { return !!MC.playerTeamRole(profile); };
  MC.ensureTeam = function (core, profile) {
    var role = MC.playerTeamRole(profile);
    if (!role) return null;
    var band = I.teamKind(profile);
    var gaopei = MC.gaopeiFor(profile);
    var scenario = MC.teamScenarioFor(profile);
    var scenarioKey = scenario ? JSON.stringify(scenario) : null;
    /* 班子属地键：同层级调到另一个县/市/街道必须换班子，
     * 不能旧班子人名残留到新座位。中央班子属地恒定。 */
    var teamPlace = band === 'central' ? '中央'
      : band === 'street'
        ? (String(profile.deptName || '').match(/^(.*街道)/) || [])[1] ||
          profile.place || ''
        : profile.place || '';
    var teamKey = band + '|' + teamPlace + '|' + (scenarioKey || '');
    if (!core.team || core.team.band !== band ||
        (core.team.scenarioKey || null) !== scenarioKey ||
        (core.team.key && core.team.key !== teamKey) ||
        (!core.team.key && core.team.place && teamPlace &&
         core.team.place !== teamPlace)) {
      /* 班子性格/关系种子带属地：旧 seedBase 只有种子+层级，
       * 同层级调到另一个县/市/街道，班子换了人却整套同性格
       * 同关系。teamPlace 与 teamKey 同源，换属地必换键。
       * core.seed=0 合法，!= null 判断不吞。 */
      var seedBase = (core.seed != null ? core.seed : 20261218) +
        '|' + band + '|' + teamPlace;
      var roleDefs = I.teamRoleDefs(band, scenario);
      core.team = { band: band, playerRole: role, meetingSeq: 0, meetings: [], relationLog: [],
        portfolioTransfers: I.clone(roleDefs.portfolioTransfers || []),
        portfolioMap: I.clone(roleDefs.portfolioMap || {}),
        members: roleDefs.map(function (d, i) {
          var claimPlace = MC.placeProfileFor(profile, null, core.seed).place;
          if (ST.svc.entity && claimPlace) ST.svc.entity.reservePlace(core, claimPlace);
          var name = d.role === role && core.playerName ? core.playerName
            : ST.svc.entity
            ? ST.svc.entity.claimPerson(core,
                'team|' + band + '|' + teamPlace + '|' + d.role)
            : '班子成员' + (i + 1);
          return { id: 'team-' + band + '-' + d.role, role: d.role, name: name, title: d.title,
            portfolio: d.portfolio, lines: d.lines,
            portfolioBlocks: I.clone(d.portfolioBlocks || []),
            transferredBlocks: I.clone(d.transferredBlocks || []),
            standingContestLoser: !!d.standingContestLoser,
            standingContest: d.standingContest ? I.clone(d.standingContest) : null,
            party: !!d.party, gov: !!d.gov, lv: d.lv || null, bureau: !!d.bureau,
            baseLv: d.baseLv || null, mainIdentity: d.mainIdentity || null,
            concurrentPost: d.concurrentPost || null, govGroup: !!d.govGroup,
            standing: !!d.standing, govMember: !!d.govMember, attendee: !!d.attendee,
            trait: I.TEAM_TRAITS[Math.floor(I.hash(seedBase + '|trait|' + d.role) * I.TEAM_TRAITS.length)],
            /* || 0 归一 -0（core.seed 生效后哈希可落 -0，存档深比对判不等） */
            relation: Math.round(I.hash(seedBase + '|rel|' + d.role) * 26 - 10) || 0,
            stance: '中立', isPlayer: false };
        }) };
      core.team.gaopeiKey = scenario && scenario.gaopeiKey || null;
      /* 高配晋升账：职级提升一格记入班子记录，座位切换时可核对。 */
      core.team.promotion = gaopei ? I.clone(gaopei.promotion) : null;
      core.team.standingContest = gaopei && gaopei.standing ?
        { seat: '常委席位', winnerRole: gaopei.role,
          rivalRole: gaopei.contestRivalRole,
          note: '空缺席位考察竞争：下级书记晋升入常，分管副职落选、从未入常' } : null;
      core.team.scenarioKey = scenarioKey;
      core.team.place = profile.place || teamPlace;
      core.team.key = teamKey;
      /* 高配占席与分工移交已在 teamRoleDefs 场景里完成：常委高配
       * 是空缺席位考察竞争的结果（下级书记晋升入常，落选副职
       * 从未入常、保持普通副职与原分工，常务入常不动）；副职
       * 高配分管收窄，让出的口移到其他副职。 */
      if (gaopei) {
        var slot = core.team.members.filter(function (m) { return m.role === gaopei.role; })[0];
        if (slot && profile.title) slot.title = profile.title;
      }
    }
    core.team.playerRole = role;
    core.team.members.forEach(function (m) {
      m.isPlayer = m.role === role;
      if (m.isPlayer && core.playerName) m.name = core.playerName;
      /* 同班子内换座位（总理→主席、县长→书记等）：旧席此前写的是
       * 玩家名，玩家离席后必须恢复继任者人名，否则三页出现两个
       * 玩家名、旧席被同名过滤吞掉。继任者按建班子同一认领键
       * 生成，玩家日后回该席再离席仍是同一继任者。 */
      if (!m.isPlayer && core.playerName && m.name === core.playerName) {
        m.name = ST.svc.entity
          ? ST.svc.entity.claimPerson(core,
              'team|' + band + '|' + teamPlace + '|' + m.role)
          : '继任者';
        m.relation = Math.round(
          I.hash((core.seed != null ? core.seed : 20261218) + '|' + band +
            '|' + teamPlace + '|rel|' + m.role) * 26 - 10) || 0;
      }
      m.stance = m.isPlayer ? '本人' : m.relation >= 12 ? '支持' : m.relation <= -8 ? '掣肘' : '中立';
    });
    return core.team;
  };
  I.teamMember = function teamMember(core, role) {
    return core.team && core.team.members.filter(function (m) { return m.role === role; })[0] || null;
  }
  MC.teamMember = I.teamMember;
  I.memberLabel = function memberLabel(m) { return m ? m.title + m.name : '班子成员'; }
  /* 关系边际递减（审计残余2）：越接近顶格/底格，同等示好/
   * 得罪的实际增量越小但不归零，顶格后仍保留区分；配合月度
   * 分档衰减，关系不再全员顶格失去信息。 */
  MC.relationDelta = function (current, delta) {
    if (!delta) return 0;
    var factor;
    if (delta > 0) factor = current >= 38 ? 0.12 : current >= 30 ? 0.25 :
      current >= 20 ? 0.45 : current >= 10 ? 0.65 : current >= 0 ? 0.85 : 1;
    else factor = current <= -38 ? 0.2 : current <= -30 ? 0.4 :
      current <= -20 ? 0.65 : current <= -10 ? 0.85 : 1;
    return Math.round(delta * factor * 100) / 100;
  };
  MC.adjustRelation = function (core, role, delta, reason, matter) {
    var m = I.teamMember(core, role);
    if (!m || m.isPlayer || !delta) return null;
    var before = m.relation;
    delta = MC.relationDelta(m.relation, delta);
    m.relation = I.clamp(Math.round((m.relation + delta) * 100) / 100, -50, 50);
    m.stance = m.relation >= 12 ? '支持' : m.relation <= -8 ? '掣肘' : '中立';
    core.team.relationLog.push({ month: Math.max(1, core.month || 1), role: role,
      title: m.title, name: m.name, delta: m.relation - before, relation: m.relation,
      reason: reason || '', matterId: matter && matter.id || null });
    if (core.team.relationLog.length > 240) core.team.relationLog.splice(0, 60);
    return m;
  };
  MC.applyTeamEffects = function (core, matter, option) {
    (option.teamEffects || []).forEach(function (e) {
      MC.adjustRelation(core, e.role, e.delta, matter.title + '：' + option.label, matter);
    });
  };
  I.DOMAIN_STAKES = {
    personnel: { org: 2, deputySec: 1, secretary: 1, superv: -1, head: 0, office: 0, chairman: 1, premier: 0, npcVice: 1, linjiang: -1 },
    fiscal: { exec: 2, head: 1, viceAgri: -1, viceIndustry: -1, viceSocial: -1, viceUrban: -1, superv: 0, premier: 1, vp1: 2, vp2: -1, vp3: -1, vp4: -1, linjiang: -1 },
    project: { head: 2, exec: 1, viceStanding: 2, viceIndustry: 2, viceUrban: 1, superv: -1, prop: 0, secretary: 1, govOffice: 0, premier: 1, vp4: 2, vp1: 1, linjiang: 2 },
    discipline: { superv: 2, org: -1, deputySec: 0, secretary: 1, head: -1, supervVice: 2, chairman: 1, premier: -1 },
    stability: { deputySec: 2, polaff: 2, police: 2, policeVice: 2, prop: 1, secretary: 1, head: 0, superv: 0, chairman: 1 },
    livelihood: { viceSocial: 2, head: 1, exec: -1, prop: 1, viceAgri: 1, vp3: 2, vp1: 1, premier: 1, vp4: -1 },
    propaganda: { prop: 2, secretary: 1, united: 1, head: 0, chairman: 1 },
    reform: { deputySec: 1, org: 1, exec: 1, head: 1, superv: -1, office: 0, chairman: 1, premier: 1, npcChair: 1, linjiang: -1 },
    emergency: { head: 2, deputySec: 1, police: 1, policeVice: 1, viceUrban: 1, exec: 0, secretary: 1, govOffice: 1, premier: 2, vp3: 1, govSecGen: 1 }
  };
  I.traitScore = function traitScore(member, topic) {
    var d = topic.domain, t = member.trait, own = (I.DOMAIN_STAKES[d] || {})[member.role] > 0;
    if (t === '保项目') return d === 'project' ? 1 : d === 'fiscal' ? -0.4 : 0;
    if (t === '争资金') return own && (d === 'fiscal' || d === 'project' || d === 'livelihood') ? 1 :
      d === 'fiscal' ? -0.8 : 0;
    if (t === '护下属') return d === 'personnel' || d === 'discipline' ? -1 : 0;
    if (t === '避责任') return topic.risk >= 60 ? -1 : d === 'emergency' || d === 'discipline' ? -0.6 : 0.2;
    if (t === '抢政绩') return d === 'project' || d === 'livelihood' || d === 'propaganda' ? 0.9 : 0;
    if (t === '守程序') return topic.quality < 0 ? -1 : d === 'personnel' || d === 'fiscal' ? 0.4 : 0;
    if (t === '保民生') return d === 'livelihood' ? 1.1 : d === 'fiscal' ? -0.5 : 0;
    if (t === '稳队伍') return d === 'personnel' || d === 'stability' ? 0.8 : d === 'discipline' ? -0.4 : 0;
    return 0;
  }
  MC.teamVote = function (core, profile, topic, negotiation, voteOpts) {
    voteOpts = voteOpts || {};
    var team = MC.ensureTeam(core, profile);
    if (!team) return { votes: [], outcome: 'adopted', counts: {} };
    var voters = team.members.filter(function (m) { return !(voteOpts.excludePlayer && m.isPlayer); }).filter(function (m) {
      return topic.meeting === 'gov' ? (m.govMember || (m.gov && !m.attendee)) :
        topic.meeting === 'bureau' ? !!(m.standing || m.bureau) :
        (m.standing || (m.party && !m.attendee && !team.members.some(function (x) { return x.standing; })));
    });
    var attendees = team.members.filter(function (m) { return m.attendee && voters.indexOf(m) < 0; });
    var scored = voters.map(function (m) {
      if (m.isPlayer) return { member: m, score: 2, position: 'support', reason: topic.proposerRole === m.role ? '议题提出人，坚持原方案' : '本人表态支持原方案' };
      var stake = (I.DOMAIN_STAKES[topic.domain] || {})[m.role] || 0;
      var score = m.relation / 18 + stake * 0.5 + I.traitScore(m, topic) -
        (topic.risk >= 65 && (m.role === 'superv' || m.role === 'exec') ? 0.55 : 0) +
        (topic.quality || 0) + (I.hash(topic.key + '|' + m.role) - 0.5) * 0.7;
      if (topic.proposerRole === m.role) score += 1.2;
      if (stake < 0) score -= 0.35; /* 诉求冲突：动了谁的盘子谁反对 */
      if (negotiation === 'robust') score += 0.45;
      if (negotiation === 'harmonious') score += 0.35;
      if (negotiation === 'aggressive') score -= 0.75;
      return { member: m, score: Math.round(score * 100) / 100, position: null, reason: '' };
    });
    if (negotiation === 'robust') {
      scored.filter(function (v) { return !v.member.isPlayer; })
        .sort(function (a, b) { return a.score - b.score; }).slice(0, team.band === 'central' ? 2 : voters.length >= 8 ? 4 : 3)
        .forEach(function (v) { v.score += 0.7; v.conceded = true; });
    }
    scored.forEach(function (v) {
      if (v.position) return;
      var modifyFloor = negotiation === 'harmonious' ? -1.1 : -0.45;
      v.position = v.score >= 0.95 ? 'support' : v.score >= modifyFloor ? 'modify' :
        v.score >= -1.5 ? 'defer' : 'reject';
      var pf = v.member.portfolio || v.member.title || '分管工作';
      v.reason = v.conceded && (v.position === 'support' || v.position === 'modify') ?
        '会前沟通已吸收其关于' + pf + '的意见，附条件支持' :
        v.position === 'support' ? pf + '与方案方向一致' :
        v.position === 'modify' ? '原则同意，但' + pf + '的范围或资金来源要先补清' :
        v.position === 'defer' ? pf + '的材料与责任边界未清，主张缓议' :
        '触及' + pf + '的红线或程序风险，反对上会通过';
    });
    if (negotiation === 'delay') scored.forEach(function (v) {
      v.position = 'defer'; v.reason = '议题暂缓，未进入表决';
    });
    var counts = { support: 0, modify: 0, defer: 0, reject: 0 };
    scored.forEach(function (v) { counts[v.position] += 1; });
    var outcome;
    if (negotiation === 'delay') outcome = 'deferred';
    else if (counts.support > voters.length / 2 && (voters.length > 5 || counts.modify === 0)) outcome = 'adopted';
    else if (counts.reject > counts.support) outcome = 'rejected';
    else if (counts.support + counts.modify > voters.length / 2 && counts.modify >= 1) outcome = 'modified';
    else outcome = 'deferred';
    return { attendees: attendees.map(function (m) { return { role: m.role, name: m.name, title: m.title, portfolio: m.portfolio }; }), votes: scored.map(function (v) {
      return { role: v.member.role, name: v.member.name, title: v.member.title,
        portfolio: v.member.portfolio, trait: v.member.trait, relation: v.member.relation,
        score: v.score, position: v.position, reason: v.reason, conceded: !!v.conceded,
        isPlayer: !!v.member.isPlayer };
    }), outcome: outcome, counts: counts, voters: voters.length };
  };
  I.MEETING_TOPICS = [
    { key: 'cadre-batch', domain: 'personnel', meeting: 'party', title: '一批干部调整方案', risk: 55,
      body: '组织部报来乡镇和部门一批干部调整，两个岗位有程序异议，{head}担心新任干部接不住项目。' },
    { key: 'fiscal-plate', domain: 'fiscal', meeting: 'gov', title: '财政盘子与项目排序', risk: 65,
      body: '刚性支出、到期债务和在建项目三笔账撞在一起，财政只能保两项，各分管副职都来争。' },
    { key: 'park-project', domain: 'project', meeting: 'party', title: '产业园二期上马', risk: 70,
      body: '产业园二期要新增举债和用地指标，招商对象催签约，纪委提醒承诺边界不能越。' },
    { key: 'inspect-rectify', domain: 'discipline', meeting: 'party', title: '巡视整改与问责名单', risk: 60,
      body: '巡视反馈整改到期，纪委提出问责名单，涉事部门主官托人说明情况。' },
    { key: 'petition-risk', domain: 'stability', meeting: 'party', title: '重点信访积案化解', risk: 62,
      body: '三件信访积案串联上访，政法委主张包案化解，财政说补偿口子不能开。' },
    { key: 'livelihood-list', domain: 'livelihood', meeting: 'gov', title: '民生实事清单定版', risk: 40,
      body: '十件民生实事要定版，学位、床位、道路养护争同一笔钱，群众代表等着公示。' },
    { key: 'debt-swap', domain: 'fiscal', meeting: 'gov', title: '到期债务置换安排', risk: 78,
      body: '平台公司一笔债务下月到期，置换要压减项目，银行要求政府明确还款来源。' },
    { key: 'reform-pilot', domain: 'reform', meeting: 'party', title: '改革试点扩面', risk: 50,
      body: '试点一年数据好看但基层负担加重，扩面要动部门利益，两个部门明确反对。' },
    { key: 'safety-campaign', domain: 'emergency', meeting: 'gov', title: '安全生产集中整治', risk: 72,
      body: '两处隐患整改逾期，应急部门主张停产整顿，企业说订单违约要索赔。' },
    { key: 'publicity-plan', domain: 'propaganda', meeting: 'party', title: '重大宣传与舆情应对', risk: 45,
      body: '重点项目宣传口径与群众感受对不上，宣传部要定调，业务部门怕被追问细节。' },
    { key: 'land-quota', domain: 'project', meeting: 'gov', title: '用地指标分配', risk: 58,
      body: '新增用地指标只够两个项目，园区、学校、道路三个口子都说等不起。' },
    { key: 'talent-policy', domain: 'personnel', meeting: 'gov', title: '人才引进待遇兑现', risk: 42,
      body: '引进人才待遇承诺到期，编制和补助名额不够，兑现顺序要上会定。' },
    { key: 'cadre-exchange', domain: 'personnel', meeting: 'party', title: '乡镇与部门干部交流', risk: 48,
      body: '干部交流方案涉及十几个岗位，部门主官不愿放骨干，乡镇书记盼着换血。' },
    { key: 'budget-adjust', domain: 'fiscal', meeting: 'gov', title: '预算调整与预备费动用', risk: 62,
      body: '半年预算执行过半，预备费动用要上常务会，财政局长把账算到个位数。' },
    { key: 'school-seats', domain: 'livelihood', meeting: 'gov', title: '学位供给与学校布局', risk: 52,
      body: '城区学位缺口两千，扩建与新建争同一笔钱，家长代表等着公示。' },
    { key: 'petition-package', domain: 'stability', meeting: 'party', title: '信访积案领导包案', risk: 66,
      body: '五件积案要分给班子成员包案，谁包最难的吵了一轮，政法委书记拿名单等定。' },
    { key: 'project-stop', domain: 'project', meeting: 'party', title: '低效项目停缓调撤', risk: 68,
      body: '三个低效项目要停缓，承建方索赔，分管副县长说停了政绩难看。' },
    { key: 'audit-rectify', domain: 'discipline', meeting: 'gov', title: '审计整改责任清单', risk: 58,
      body: '审计整改清单到期，两个部门整改不到位，政府办主任督办记录摆在桌上。' },
    { key: 'united-economy', domain: 'reform', meeting: 'party', title: '民营经济扶持政策', risk: 46,
      body: '民营企业反映融资与账款拖欠，统战部拟了扶持政策，财政说兑现要真金白银。' },
    { key: 'emergency-plan', domain: 'emergency', meeting: 'gov', title: '防汛抗旱物资储备', risk: 60,
      body: '汛期物资储备缺口四成，应急局要追加，财政说去年储备还没用完。' }
  ];

  /* 市级议题：决策对象是区县与市直部门，钱与指标在市级盘子里分。 */
  I.CITY_MEETING_TOPICS = [
    { key: 'city-cadre-county', domain: 'personnel', meeting: 'party', title: '区县主要领导调整', risk: 62,
      body: '三个区县正职要调整，组织部方案里一个县委书记人选被省委组织部提醒有函询，市长担心换人影响项目。' },
    { key: 'city-fiscal-transfer', domain: 'fiscal', meeting: 'gov', title: '市对区县转移支付分配', risk: 66,
      body: '转移支付盘子只够保基本运转，两个财政困难县来市里要倾斜，财政局说公式一动全市都要重算。' },
    { key: 'city-industry-park', domain: 'project', meeting: 'party', title: '市级产业园区整合', risk: 68,
      body: '五个区县园区同质竞争，整合要砍两个，涉及区县书记政绩与企业搬迁，招商局催定方案。' },
    { key: 'city-inspect', domain: 'discipline', meeting: 'party', title: '省委巡视整改与问责', risk: 64,
      body: '省委巡视反馈整改到期，纪委提出问责名单，两个市直局长托常委说明情况。' },
    { key: 'city-petition', domain: 'stability', meeting: 'party', title: '进京访与积案包案', risk: 66,
      body: '三件积案有进京访苗头，政法委主张市领导包案，涉事区县说补偿标准市里不定他们没法谈。' },
    { key: 'city-livelihood', domain: 'livelihood', meeting: 'gov', title: '全市民生实事定版', risk: 44,
      body: '十件民生实事要定版，学位、床位、老旧小区改造争同一笔钱，各区县等着市级配套。' },
    { key: 'city-debt', domain: 'fiscal', meeting: 'gov', title: '市级平台债务与区县隐债', risk: 78,
      body: '市级平台一笔债务到期，两个区县隐性债务被审计点名，银行要求市政府明确还款来源。' },
    { key: 'city-reform', domain: 'reform', meeting: 'party', title: '开发区体制改革试点', risk: 54,
      body: '开发区去行政化试点一年，干部身份与薪酬吵翻，扩面要动三个区县利益。' },
    { key: 'city-safety', domain: 'emergency', meeting: 'gov', title: '化工园区安全整治', risk: 74,
      body: '化工园区两家企业隐患逾期，应急局主张停产，园区所在区说税收与就业扛不住。' },
    { key: 'city-publicity', domain: 'propaganda', meeting: 'party', title: '城市形象宣传与舆情', risk: 46,
      body: '网红事件把城市推上热搜，宣传部要定调，文旅局怕游客锐减，业务部门怕被追问细节。' },
    { key: 'city-land', domain: 'project', meeting: 'gov', title: '全市用地指标切分', risk: 60,
      body: '省级下达用地指标只够保重点项目，各区县书记轮流来市里争，学校医院项目也在排队。' },
    { key: 'city-talent', domain: 'personnel', meeting: 'gov', title: '市级人才政策兑现', risk: 44,
      body: '人才引进承诺到期，区县配套跟不上，兑现顺序与市级补助盘子要上会定。' },
    { key: 'city-cadre-exchange', domain: 'personnel', meeting: 'party', title: '市直与区县干部交流', risk: 50,
      body: '干部交流涉及二十几个岗位，市直局长不愿放骨干，区县书记盼着换血。' },
    { key: 'city-budget', domain: 'fiscal', meeting: 'gov', title: '市级预算调整', risk: 62,
      body: '半年预算执行过半，土地出让收入不及预期，预备费动用与项目压减要上常务会。' },
    { key: 'city-school', domain: 'livelihood', meeting: 'gov', title: '城区学位与教师编制', risk: 54,
      body: '主城区学位缺口五千，扩建与新建争钱，教师编制市里统筹还是区里自筹吵了一轮。' },
    { key: 'city-assessment', domain: 'reform', meeting: 'party', title: '区县考核指标体系', risk: 56,
      body: '区县考核指标要瘦身，市直部门都想保自己的指标进考核，区县书记联名反映负担重。' },
    { key: 'city-project-stop', domain: 'project', meeting: 'party', title: '市级低效项目清理', risk: 68,
      body: '四个市级项目停缓调撤，承建方索赔，分管副市长说停了影响全市投资数据。' },
    { key: 'city-audit', domain: 'discipline', meeting: 'gov', title: '审计整改与区县责任', risk: 58,
      body: '审计整改清单到期，两个区县整改不到位，市政府办督办记录摆在桌上。' },
    { key: 'city-private', domain: 'reform', meeting: 'party', title: '民营经济与账款清欠', risk: 48,
      body: '民营企业反映政府账款拖欠，统战部拟了清欠方案，财政说兑现要真金白银。' },
    { key: 'city-flood', domain: 'emergency', meeting: 'gov', title: '流域防汛与物资统筹', risk: 64,
      body: '汛期流域物资缺口四成，应急局要市级统筹储备，区县说去年储备还没用完。' }
  ];
  /* 省级议题：决策对象是地市与省直厅局，政策与分配公式在省级定。 */
  I.PROVINCE_MEETING_TOPICS = [
    { key: 'prov-cadre-city', domain: 'personnel', meeting: 'party', title: '地市主要领导调整', risk: 66,
      body: '两个地市正职要调整，组织部方案里一个市委书记人选中央组织部有提醒，省长担心换人影响全省项目。' },
    { key: 'prov-fiscal-transfer', domain: 'fiscal', meeting: 'gov', title: '省对市转移支付公式', risk: 68,
      body: '转移支付公式要改，财政困难市来省里要倾斜，财政厅说公式一动十几个市都要重算。' },
    { key: 'prov-strategy', domain: 'project', meeting: 'party', title: '全省产业布局与园区整合', risk: 70,
      body: '各地市园区同质招商，省级整合要定主导产业分工，两个市委书记公开表示不服。' },
    { key: 'prov-inspect', domain: 'discipline', meeting: 'party', title: '中央巡视整改问责', risk: 68,
      body: '中央巡视反馈整改到期，纪委提出问责名单，涉事厅长与地市正职托常委说明情况。' },
    { key: 'prov-stability', domain: 'stability', meeting: 'party', title: '全省信访形势与包案', risk: 66,
      body: '进京访量全省排名靠后，政法委主张省领导包案，涉事地市说政策口子省里不定没法化解。' },
    { key: 'prov-livelihood', domain: 'livelihood', meeting: 'gov', title: '全省民生实事与配套', risk: 46,
      body: '十件民生实事要定版，省级配套比例各地市不一样，困难市等着省里多担。' },
    { key: 'prov-debt', domain: 'fiscal', meeting: 'gov', title: '全省债务风险化解', risk: 80,
      body: '两个地市平台债务到期，财政厅说省级不能兜底，银行要求省政府明确态度。' },
    { key: 'prov-reform', domain: 'reform', meeting: 'party', title: '省级改革试点扩面', risk: 56,
      body: '改革试点在三个市数据好看，扩面到全省要动厅局审批权，两个厅长明确反对。' },
    { key: 'prov-safety', domain: 'emergency', meeting: 'gov', title: '全省安全生产督查', risk: 74,
      body: '矿山与化工隐患督查逾期，应急厅主张停产整顿，产煤市说税收与就业扛不住。' },
    { key: 'prov-publicity', domain: 'propaganda', meeting: 'party', title: '省级重大宣传与舆情', risk: 48,
      body: '全省重大活动宣传口径与群众感受对不上，宣传部要定调，厅局怕被追问细节。' },
    { key: 'prov-land-energy', domain: 'project', meeting: 'gov', title: '用地能耗指标省级切分', risk: 62,
      body: '中央下达用地能耗指标只够保重大项目，各地市书记轮流来省里争。' },
    { key: 'prov-talent', domain: 'personnel', meeting: 'gov', title: '省级人才政策评估', risk: 46,
      body: '人才政策花了大钱引进效果被审计质疑，兑现承诺与政策瘦身要上会定。' },
    { key: 'prov-cadre-exchange', domain: 'personnel', meeting: 'party', title: '省直与地市干部交流', risk: 52,
      body: '干部交流涉及厅局与地市三十几个岗位，厅长不愿放骨干，地市盼着换血。' },
    { key: 'prov-budget', domain: 'fiscal', meeting: 'gov', title: '省级预算调整', risk: 64,
      body: '半年预算执行过半，土地出让与税收双降，省级项目压减清单要上常务会。' },
    { key: 'prov-education', domain: 'livelihood', meeting: 'gov', title: '全省学位床位统筹', risk: 56,
      body: '省会学位床位挤爆、困难市闲置，省级统筹调剂方案各地市意见对立。' },
    { key: 'prov-assessment', domain: 'reform', meeting: 'party', title: '地市考核指标体系', risk: 58,
      body: '地市考核要瘦身，厅局都想保自己的指标进考核，市委书记们联名反映负担重。' },
    { key: 'prov-project-stop', domain: 'project', meeting: 'party', title: '省级重大项目排序', risk: 70,
      body: '省级重大项目盘子装不下，停缓调撤清单涉及三个地市，分管副省长说停了影响全省数据。' },
    { key: 'prov-audit', domain: 'discipline', meeting: 'gov', title: '审计整改省级责任', risk: 60,
      body: '审计整改清单到期，两个厅局与一个地市整改不到位，省政府办督办记录摆在桌上。' },
    { key: 'prov-private', domain: 'reform', meeting: 'party', title: '民营经济省级政策', risk: 50,
      body: '民营企业反映融资难与账款拖欠，统战部拟了省级扶持政策，财政厅说兑现要真金白银。' },
    { key: 'prov-emergency', domain: 'emergency', meeting: 'gov', title: '跨市流域防汛统筹', risk: 66,
      body: '流域汛情跨三个市，物资与泄洪调度要省级统筹，下游市说上游泄洪没打招呼。' }
  ];
  /* 中央议题：决策对象是全国规则、部委与省份排序、人事布局、
   * 改革授权与风险底线。party=政议局常委会（常委5人表决），
   * bureau=政议局全体会议（常委+委员15人表决），
   * gov=政务院常务会议（总理、副总理与公安部长表决）。 */
  I.CENTRAL_MEETING_TOPICS = [
    { key: 'cen-cadre-layout', domain: 'personnel', meeting: 'party', title: '省部级干部布局方案', risk: 70,
      body: '组织部报来一批省部级调整：两个省委书记、三个部长要换，纪委对一人有函询，临江省书记去留牵动全局。' },
    { key: 'cen-reform-auth', domain: 'reform', meeting: 'party', title: '改革授权清单', risk: 66,
      body: '三个省申请突破现行规则试点，部委怕口子一开全国跟风，试点省说不授权就没法干。' },
    { key: 'cen-risk-bottom', domain: 'fiscal', meeting: 'party', title: '地方债务风险底线', risk: 82,
      body: '两个省债务到期兑付吃紧，财政部说中央不能兜底，省里说不救就要停发工资。底线划在哪，常委会定。' },
    { key: 'cen-inspect', domain: 'discipline', meeting: 'party', title: '中央巡视反馈与问责', risk: 72,
      body: '巡视反馈涉及两个部委、三个省，纪委提出问责名单，涉事部长托常委说明情况。' },
    { key: 'cen-assessment', domain: 'reform', meeting: 'party', title: '省级考核指标体系', risk: 60,
      body: '省级考核要瘦身，部委都想保自己的指标，省委书记们联名反映考核压得基层喘不过气。' },
    { key: 'cen-stability', domain: 'stability', meeting: 'party', title: '全国信访形势研判', risk: 68,
      body: '进京访量反弹，政法委主张压实属地责任，民政部说退役军人等群体诉求源头在政策口径。' },
    { key: 'cen-direction', domain: 'project', meeting: 'party', title: '国家重大战略排序', risk: 74,
      body: '区域协调、产业升级、粮食能源安全三项战略争同一批政策资源，排序不定部委各干各的。' },
    { key: 'cen-publicity', domain: 'propaganda', meeting: 'party', title: '重大政策宣传口径', risk: 56,
      body: '重大政策出台在即，宣传部拟的口径与群众感受对不上，业务部委怕被追问执行细节。' },
    { key: 'cen-bureau-cadre', domain: 'personnel', meeting: 'bureau', title: '中央委员人选酝酿', risk: 68,
      body: '中央委员空缺人选酝酿，组织部名单里部委与省份各占一半，委员们对排序意见对立。' },
    { key: 'cen-bureau-reform', domain: 'reform', meeting: 'bureau', title: '机构改革方案', risk: 76,
      body: '机构改革涉及六个部委职能划转，编制总量不增，部长们都说自己口子不能削。' },
    { key: 'cen-bureau-region', domain: 'project', meeting: 'bureau', title: '区域协调与省份排序', risk: 70,
      body: '转移支付与重大项目向中西部倾斜，沿海省委书记说贡献大却排后面，临江省在会上要说法。' },
    { key: 'cen-bureau-livelihood', domain: 'livelihood', meeting: 'bureau', title: '全国民生底线标准', risk: 58,
      body: '救助、养老、医保全国底线标准要统一，财政部算账说一步到位要多花三成，省份配套跟不上。' },
    { key: 'cen-bureau-safety', domain: 'emergency', meeting: 'bureau', title: '全国安全生产督查', risk: 74,
      body: '矿山化工隐患督查逾期，产煤省说停产影响能源保供，应急部主张全国一盘棋停产整顿。' },
    { key: 'cen-bureau-private', domain: 'reform', meeting: 'bureau', title: '民营经济全国政策', risk: 60,
      body: '民营企业反映融资难与账款拖欠，统战部拟了全国扶持政策，财政部说兑现要真金白银。' },
    { key: 'cen-bureau-data', domain: 'discipline', meeting: 'bureau', title: '统计数据真实性整治', risk: 66,
      body: '三个省经济数据被核查出水分，统计口径要全国统一复核，省委书记怕排名下滑。' },
    { key: 'cen-bureau-united', domain: 'stability', meeting: 'bureau', title: '民族宗教工作部署', risk: 62,
      body: '民族宗教领域风险排查要全国部署，统战部主张分类施策，有委员担心一刀切伤感情。' },
    { key: 'cen-gov-budget', domain: 'fiscal', meeting: 'gov', title: '中央预算与转移支付盘子', risk: 72,
      body: '中央预算盘子装不下：转移支付、重大工程、民生底线三笔账撞车，副总理们各保分管口。' },
    { key: 'cen-gov-macro', domain: 'fiscal', meeting: 'gov', title: '宏观调控工具排序', risk: 70,
      body: '经济下行压力加大，减税、发债、降息三样工具先用哪样，财政与金融口意见对立。' },
    { key: 'cen-gov-project', domain: 'project', meeting: 'gov', title: '国家重大工程排序', risk: 74,
      body: '跨省高铁、水利、能源基地争开工指标，部委与省份轮流来政务院争，盘子只够保两项。' },
    { key: 'cen-gov-debt', domain: 'fiscal', meeting: 'gov', title: '地方债务置换额度', risk: 80,
      body: '债务置换额度切分，各省都报最高需求，财政部说额度给了不等于风险没了，要挂钩整改。' },
    { key: 'cen-gov-livelihood', domain: 'livelihood', meeting: 'gov', title: '医保养老全国统筹', risk: 64,
      body: '医保基金结余省份与亏空省份吵翻，全国统筹调剂比例定多少，政务院常务会定。' },
    { key: 'cen-gov-food-energy', domain: 'emergency', meeting: 'gov', title: '粮食能源保供调度', risk: 76,
      body: '迎峰度夏用电与粮食收购撞期，产粮省要收购资金，工业省要保电指标，调度顺序要定。' },
    { key: 'cen-gov-market', domain: 'reform', meeting: 'gov', title: '全国统一市场规则', risk: 62,
      body: '地方保护与市场分割被点名，统一市场规则要砍各省土政策，贸易和市场监管口与省份意见对立。' },
    { key: 'cen-gov-audit', domain: 'discipline', meeting: 'gov', title: '审计整改全国责任清单', risk: 60,
      body: '审计整改清单涉及九个部委，两个部整改不到位，政务院秘书长督办记录摆在桌上。' }
  ];
  /* 中央部门会议议题（部委负责人6+1的1场办公会用此池）：
   * 部委内设/正副职/科员的会议是本部办公会、司处务会，决策对象
   * 是全国规则文本、省份汇总排序、督查通报与部内分工，不套政议局
   * /政务院议题。 */
  I.CENTRAL_DEPT_MEETING_TOPICS = [
    { key: 'cdept-rule-draft', domain: 'reform', meeting: 'dept', title: '全国性规则文本审议', risk: 62,
      body: '规则文本送审稿摆在桌上，三个省反馈执行口径不一，法制司说再改要误了出台窗口。' },
    { key: 'cdept-province-rank', domain: 'coordination', meeting: 'dept', title: '各省推进情况汇总排序', risk: 55,
      body: '各省汇总数据到了，排名靠后的两个省报的完成率与抽查结果对不上，通报口径要定。' },
    { key: 'cdept-inspect-notice', domain: 'discipline', meeting: 'dept', title: '督查通报点名尺度', risk: 64,
      body: '督查发现四个省同类问题，通报点名到省还是只点问题，业务司与办公厅意见对立。' },
    { key: 'cdept-budget-exec', domain: 'fiscal', meeting: 'dept', title: '部本级预算执行进度', risk: 58,
      body: '预算执行过半，两个司支出进度垫底，财务司主张收回额度调给重点项目。' },
    { key: 'cdept-cadre-vacancy', domain: 'personnel', meeting: 'dept', title: '司处级空缺补齐顺序', risk: 52,
      body: '司处级空缺积了几个，后备名单与各司推荐人选对不上，补齐顺序会上定。' },
    { key: 'cdept-policy-eval', domain: 'evaluation', meeting: 'dept', title: '已出台政策效果评估', risk: 57,
      body: '政策出台一年，省份汇总显示效果不及预期，评估结论写不写实、要不要调整口径。' },
    { key: 'cdept-cross-ministry', domain: 'coordination', meeting: 'dept', title: '跨部委协调事项清单', risk: 60,
      body: '与兄弟部委交叉的事项积了几件，对方回函口径与本部主张不一致，协调层级要定。' },
    { key: 'cdept-petition', domain: 'stability', meeting: 'dept', title: '信访转办件办理质量', risk: 59,
      body: '转办到省里的信访件办结率上去了，群众满意率没跟上，复核范围要定。' },
    { key: 'cdept-data-caliber', domain: 'evaluation', meeting: 'dept', title: '统计汇总口径统一', risk: 63,
      body: '各省报送口径五花八门，汇总数年年对不上，口径统一要不要追溯重报。' },
    { key: 'cdept-pilot', domain: 'reform', meeting: 'dept', title: '试点省份扩围评估', risk: 56,
      body: '试点省效果分化，扩围名单加几个、摘牌条件定多严，业务司主张稳、办公厅催进度。' },
    { key: 'cdept-fund-alloc', domain: 'fiscal', meeting: 'dept', title: '专项资金切分方案', risk: 68,
      body: '专项资金切分到省，因素法与项目法比例吵了一轮，欠发达省联名要求保底。' },
    { key: 'cdept-safety', domain: 'emergency', meeting: 'dept', title: '本系统安全风险排查', risk: 70,
      body: '本系统风险隐患清单汇总到部，两个省整改逾期，约谈还是通报先行。' },
    { key: 'cdept-assessment', domain: 'evaluation', meeting: 'dept', title: '对省考核指标瘦身', risk: 54,
      body: '对省考核指标要瘦身，各司都想保自己的，砍哪几项会上定。' },
    { key: 'cdept-publicity', domain: 'propaganda', meeting: 'dept', title: '政策解读口径审定', risk: 50,
      body: '政策解读稿与基层执行感受对不上，宣传口径与业务口径要对齐再发。' },
    { key: 'cdept-archive', domain: 'discipline', meeting: 'dept', title: '巡视审计整改销号', risk: 61,
      body: '巡视审计整改清单到期，两个问题销号证据不足，纪检组说不能带病销号。' },
    { key: 'cdept-livelihood', domain: 'livelihood', meeting: 'dept', title: '民生诉求集中事项研判', risk: 58,
      body: '群众诉求集中的事项汇总到部，源头在政策口径还是执行走样，研判结论要定。' }
  ];
  I.meetingTopicsFor = function meetingTopicsFor(kind) {
    return kind === 'town' ? I.TOWN_MEETING_TOPICS : kind === 'street' ? I.STREET_MEETING_TOPICS :
      kind === 'city' ? I.CITY_MEETING_TOPICS : kind === 'province' ? I.PROVINCE_MEETING_TOPICS :
      kind === 'central' ? I.CENTRAL_MEETING_TOPICS :
      kind === 'central-dept' ? I.CENTRAL_DEPT_MEETING_TOPICS : I.MEETING_TOPICS;
  }
  MC.meetingTopicsFor = I.meetingTopicsFor;
  I.meetingNameFor = function meetingNameFor(profile, meeting) {
    var kind = I.teamKind(profile), b = I.bandInfo(kind);
    if (kind === 'town') return meeting === 'gov' ? '镇长办公会' : '镇委会会议';
    if (kind === 'street') return meeting === 'gov' ? '街道主任办公会' : '街道工委会议';
    if (kind === 'central') return meeting === 'gov' ? '政务院常务会议' :
      meeting === 'bureau' ? '政议局全体会议' : '政议局常委会会议';
    return meeting === 'gov' ? b.gov + '常务会议' : b.party + '常委会会议';
  }
  I.TOWN_MEETING_TOPICS = [
    { key: 'town-village-cadres', domain: 'personnel', meeting: 'party', title: '村干部调整与换届人选', risk: 62,
      body: '三个村书记人选有争议，宗族能人放话不选他就带人上访，组织委员说程序不能让步。' },
    { key: 'town-land', domain: 'project', meeting: 'party', title: '征地拆迁补偿方案', risk: 74,
      body: '产业园扩园要征两个村的地，补偿标准县里定了上限，村民要求按邻镇标准，镇长担心签不下来。' },
    { key: 'town-fiscal', domain: 'fiscal', meeting: 'gov', title: '镇财政盘子与村级运转', risk: 66,
      body: '镇财政只够保工资和村级运转，集镇路灯、河道清淤、敬老院维修三件事只能先办一件。' },
    { key: 'town-petition', domain: 'stability', meeting: 'party', title: '信访积案包案化解', risk: 64,
      body: '两件信访积案串联，县里考核压到镇里，政法委员主张包案，纪委提醒补偿口子不能乱开。' },
    { key: 'town-safety', domain: 'emergency', meeting: 'gov', title: '安全生产与小作坊整治', risk: 72,
      body: '集镇小作坊消防隐患逾期未改，县应急局要停产，业主是村里就业大户，副镇长怕一停全镇闹。' },
    { key: 'town-industry', domain: 'project', meeting: 'gov', title: '特色产业与扶贫车间', risk: 55,
      body: '扶贫车间订单到期，企业要镇里续补贴才留，脱贫户工资不能断，财政说补贴没出处。' },
    { key: 'town-environment', domain: 'livelihood', meeting: 'gov', title: '人居环境整治排序', risk: 46,
      body: '县里人居环境考核下月到，改厕、污水、村道三项钱只够两项，各村书记都来争。' },
    { key: 'town-discipline', domain: 'discipline', meeting: 'party', title: '村级集体资产清查问责', risk: 60,
      body: '清查发现两个村集体资产低价出租，纪委提出问责名单，涉事村书记托人说明情况。' },
    { key: 'town-assessment', domain: 'reform', meeting: 'party', title: '县级考核指标分解', risk: 52,
      body: '县里二十项考核压到镇里，指标分解到村引发反弹，副书记说再压村干部要撂挑子。' },
    { key: 'town-water', domain: 'emergency', meeting: 'gov', title: '防汛与河道清淤安排', risk: 68,
      body: '汛期将至，两处堤段要清淤加固，县水利局只给一半钱，沿河村要求先保自家段。' },
    { key: 'town-village-funds', domain: 'fiscal', meeting: 'gov', title: '村级运转经费分配', risk: 58,
      body: '村级运转经费按人口还是按考核分，八个村书记意见对立，镇财政等着方案。' },
    { key: 'town-election', domain: 'personnel', meeting: 'party', title: '村级换届工作方案', risk: 64,
      body: '换届方案要定时间表与资格审查口径，宗族势力强的村被县委组织部点名。' },
    { key: 'town-road', domain: 'project', meeting: 'gov', title: '村道硬化项目排序', risk: 50,
      body: '村道指标只够三个村，排序方案上镇长办公会，落选村书记放话要上访。' },
    { key: 'town-clan', domain: 'stability', meeting: 'party', title: '宗族矛盾调解安排', risk: 62,
      body: '两姓宗族为祖坟地界冲突，派出所所长说再拖要械斗，镇委要定调解班子。' },
    { key: 'town-workshop', domain: 'livelihood', meeting: 'gov', title: '扶贫车间补贴续约', risk: 54,
      body: '扶贫车间补贴续约要上会，纪委提醒补贴与就业人数挂钩不能虚报。' },
    { key: 'town-armed', domain: 'reform', meeting: 'party', title: '征兵与民兵整组', risk: 44,
      body: '征兵任务压到镇里，武装部长说适龄青年外出多，村干部动员难度大。' },
    { key: 'town-market', domain: 'project', meeting: 'gov', title: '集镇市场改造', risk: 56,
      body: '集镇市场改造要商户分摊，商户联名反对，改造钱县里只给一半。' },
    { key: 'town-relief', domain: 'livelihood', meeting: 'party', title: '低保复核与动态调整', risk: 52,
      body: '低保复核要清退不符合的，村干部怕得罪人，纪委说关系保必须清。' },
    { key: 'town-fire', domain: 'emergency', meeting: 'gov', title: '森林防火与秸秆禁烧', risk: 66,
      body: '防火期巡查人手不够，秸秆禁烧村民抵触，县里考核一票否决压到镇里。' },
    { key: 'town-assets', domain: 'discipline', meeting: 'party', title: '集体资产清查结果运用', risk: 60,
      body: '清查结果出来，低价出租合同要不要追责，涉事村书记是换届热门人选。' }
  ];
  I.STREET_MEETING_TOPICS = [
    { key: 'street-community-cadres', domain: 'personnel', meeting: 'party', title: '社区书记与网格员调整', risk: 56,
      body: '两个社区书记人选有争议，居民代表联名推荐老书记，工委副书记说换届程序不能变通。' },
    { key: 'street-old-community', domain: 'project', meeting: 'gov', title: '老旧小区改造方案', risk: 64,
      body: '老旧小区改造要加装电梯，低层住户反对出资，住建局钱已下达，街道没有执法权只能协调。' },
    { key: 'street-property', domain: 'stability', meeting: 'gov', title: '物业纠纷与业委会组建', risk: 60,
      body: '小区物业撤场在即，业委会组建卡在业主投票，居民堵街道办事处要求先接管。' },
    { key: 'street-relief', domain: 'livelihood', meeting: 'gov', title: '救助初审与困难群众名单', risk: 50,
      body: '救助初审名单公示后有人举报关系户，民政局等街道复核意见，社区书记怕得罪人。' },
    { key: 'street-safety', domain: 'emergency', meeting: 'gov', title: '安全生产与九小场所整治', risk: 70,
      body: '九小场所消防隐患逾期，街道无执法权，县应急局要联合整治，商铺业主集体来谈。' },
    { key: 'street-petition', domain: 'stability', meeting: 'party', title: '信访积案与网格化解', risk: 62,
      body: '三件信访积案在网格里串联，县人民政府办公室信访室压街道包案，副书记说源头在县级部门。' },
    { key: 'street-business', domain: 'project', meeting: 'gov', title: '商圈秩序与占道经营', risk: 54,
      body: '商圈占道经营整治，城管执法要街道配合，商户说一整治就关门，居民投诉天天打。' },
    { key: 'street-units', domain: 'reform', meeting: 'party', title: '辖区单位共建与资源开放', risk: 44,
      body: '辖区单位停车场、活动室要不要向居民开放，单位怕担责任，社区等着街道协调。' },
    { key: 'street-discipline', domain: 'discipline', meeting: 'party', title: '社区监督与救助廉洁', risk: 58,
      body: '纪工委查到社区救助初审有人情分，提出问责，社区书记说人手不够才走捷径。' },
    { key: 'street-grid', domain: 'reform', meeting: 'party', title: '网格划分与考核分解', risk: 48,
      body: '县里网格考核指标分解到社区，网格员说一人对八百户干不完，副主任主张合并事项。' },
    { key: 'street-elevator', domain: 'project', meeting: 'gov', title: '加装电梯推进方案', risk: 58,
      body: '加装电梯表决通过率卡在七成，低层补偿方案要上主任办公会定。' },
    { key: 'street-parking', domain: 'stability', meeting: 'gov', title: '小区停车收费听证', risk: 56,
      body: '停车收费听证结果对立，业委会与物业各执一词，街道要定调。' },
    { key: 'street-relief-list', domain: 'livelihood', meeting: 'gov', title: '救助名单复核结果', risk: 54,
      body: '救助复核清退名单公示，举报关系户的居民等着街道答复。' },
    { key: 'street-units-open', domain: 'reform', meeting: 'party', title: '辖区单位资源开放清单', risk: 46,
      body: '辖区单位资源开放清单要签，单位怕担责任，工委要定协调口径。' },
    { key: 'street-fire', domain: 'emergency', meeting: 'gov', title: '老旧小区消防整治', risk: 68,
      body: '老旧小区消防通道堵死，街道无执法权，县消防大队要联合整治。' },
    { key: 'street-election', domain: 'personnel', meeting: 'party', title: '社区换届工作方案', risk: 60,
      body: '社区换届方案定时间表与资格口径，居民推举与工委意图不一致的社区被点名。' },
    { key: 'street-business-fee', domain: 'fiscal', meeting: 'gov', title: '商圈管理经费分担', risk: 52,
      body: '商圈保洁秩序经费，商户、物业、街道三方分担比例吵了一轮。' },
    { key: 'street-grid-staff', domain: 'livelihood', meeting: 'party', title: '网格员待遇与考核', risk: 50,
      body: '网格员工资拖欠与考核加码同时来，工委要定保人方案。' },
    { key: 'street-noise', domain: 'stability', meeting: 'gov', title: '广场舞噪音与夜市扰民', risk: 48,
      body: '广场舞与夜市扰民投诉串联，派出所说街道先协调，居民要求取缔。' },
    { key: 'street-supervise', domain: 'discipline', meeting: 'party', title: '社区账目公开督查', risk: 56,
      body: '纪工委督查发现两个社区账目公开走过场，问责尺度要上工委会。' }
  ];
  I.fillText = function fillText(text, core, profile, extra) {
    var b = I.bandInfo(I.teamKind(profile));
    var map = { place: b.place, party: b.party, gov: b.gov, sec: b.sec, head: b.head,
      deputySec: b.deputySec, exec: b.exec, vice: b.vice, upper: b.upper, upperGov: b.upperGov };
    Object.keys(extra || {}).forEach(function (k) { map[k] = extra[k]; });
    return String(text).replace(/\{(\w+)\}/g, function (_, k) { return map[k] || ''; });
  }
  I.teamOptions = function teamOptions(kind, ctx) {
    if (kind === 'meeting') {
      /* 会议选项按议题领域分化（2026-12-25 wang：中央件质量
       * 优先，4 场会议/月不能件件同一套会前沟通骨架）：选项是
       * 议题本身的决策分歧，不是上会程序；最优位按议题打散。 */
      /* 每领域两套决策句按议题哈希轮换（2026-12-29 wang 子集B：
       * 常务会不同政策议题共用同一套四选项）——同领域不同议题
       * 不再同句，议题名再前置织入（见下方 subject 回落）。 */
      var byDomain = {
        fiscal: [['先保工资运转，项目投入分期排', '重点支出全额保障，缺口举债补',
          '各口子同比例压减，保底线不保增量', '排序暂缓，下月盘子明了再定'],
          ['刚性支出先足额，增量按绩效排序', '盘子全开保重点，债务限额内补缺口',
          '保运转压项目，低效支出先砍一轮', '缓议，等收入入库数据核清再排']],
        personnel: [['按空缺紧迫程度分批考察补齐', '名单整体一次表决，不再逐个酝酿',
          '先补关键岗位，其余进后备名单', '补齐暂缓，人选再酝酿一轮'],
          ['成熟一个补一个，考察结果逐个过', '整批一次定完，空缺不再拖',
          '关键岗先行，一般岗进梯队名单', '缓议，人选争议核清再上会']],
        reform: [['先试点后扩围，授权边界写清', '全面推开，统一节点统一验收',
          '分档推进，条件成熟的先行', '暂缓推进，等评估结论出来'],
          ['试点扩围但设退出条件，评估定去留', '一步推开，执行口径全域统一',
          '分批授权，先行地区先交账', '缓议，基层负担评估做完再定']],
        discipline: [['点名通报，限期整改并回头看', '只通报问题不点名，内部督办',
          '约谈主要负责人，整改与问责挂钩', '通报暂缓，先内部核实清楚'],
          ['整改清单逐项销号，逾期问责', '问责名单同步公布，不留缓冲',
          '先约谈提醒，整改不到位再通报', '缓议，线索核实清楚再定尺度']],
        stability: [['包案到人，限期化解并回访', '压实属地责任，集中攻坚清仓',
          '分类施策，先难后易逐件销号', '暂缓定案，等属地报告上来'],
          ['领导包案最难件，其余属地清仓', '集中攻坚一个月，积案逐件销号',
          '先化解串联风险，个案分类处置', '缓议，源头政策口径先核清']],
        project: [['保续建停缓新开工，盘子先紧后松', '重点项目全额保障，其余让路',
          '分期建设缩规模，保功能不保排场', '排序暂缓，投入测算重做再议'],
          ['续建优先，新开工逐个论证再排', '集中财力保标志性项目，其余缓建',
          '缩规模保投用，配套工程分期补', '缓议，投入产出测算重做再上会']],
        livelihood: [['先保底线标准，配套资金分级担', '统一标准一步到位，财政兜底',
          '分档过渡，低标准地区先补差', '暂缓定标，等财政测算结果'],
          ['底线先兑现，提标看财力分步走', '标准拉平，缺口由财政统筹补',
          '困难地区先补差，面上分档过渡', '缓议，配套资金来源核清再定']],
        emergency: [['停产整改，督办到隐患清零', '边生产边整改，限期复查',
          '分类停限，高风险先停', '暂缓处置，等排查复核结论'],
          ['隐患逐处销号，未清零不停产令', '全面停产整顿，复查合格再复工',
          '高风险先停限，一般隐患限期改', '缓议，排查底数摸清再处置']],
        propaganda: [['口径与执行细节一并发布', '先发口径，执行细则随后补',
          '分受众解读，基层口径单独拟', '暂缓发布，口径再对一轮'],
          ['发布稿与问答口径同步备齐再发', '先定调发布，细节问题逐个答',
          '基层先培训口径，再对外发布', '缓议，群众感受摸清再定调']],
        coordination: [['按统一口径通报排序，附抽查说明', '只通报问题不排名，逐个督办',
          '分档通报，靠后的约谈说明', '暂缓通报，数据复核后再发'],
          ['排序与抽查结果一并通报', '点名逾期事项，牵头单位说明',
          '分档约谈，靠后的限期赶上', '缓议，数据口径对齐再通报']],
        evaluation: [['评估结论如实写，口径同步调整', '结论先行，调整方案随后跟上',
          '分项评估，成熟的先调不成熟的再看', '暂缓结论，样本扩围再评估'],
          ['评估与调整方案一并上会定', '结论先公布，调整随后跟上',
          '分项下结论，不搞一刀切', '缓议，样本扩围核实再评估']]
      };
      /* 链条会议选项按阶段×领域写、带决策对象 {s}（主题）：
       * 审议定的是文件范围/口径，督查定的是整改/问责，立项定
       * 规模投入，验收定转运营——此前全走 byDomain 通用四句，
       * 政策件 domain 恒 reform，总理 60 月同选项 183 次。 */
      var chainByStage = {
        review: {
          reform: ['{s}先试点后扩围，授权清单随文印发',
            '{s}全面推开，统一节点统一验收',
            '{s}分档推进，条件成熟的先行',
            '{s}暂缓印发，等评估结论出来'],
          fiscal: ['{s}先保刚性支出，增量分期排进盘子',
            '{s}全额保障，缺口举债补齐',
            '{s}各口子同比例压减，保底线不保增量',
            '{s}暂缓定版，下月盘子明了再议'],
          discipline: ['{s}点名通报与限期整改一并写入',
            '{s}通报问责同步启动，不留缓冲期',
            '{s}只通报问题不点名，内部督办整改',
            '{s}暂缓印发，先内部核实清楚'],
          evaluation: ['{s}口径统一后印发，历史数据同步重报',
            '{s}新口径立即切换，排名当月公布',
            '{s}新旧口径双轨一季，再并轨',
            '{s}暂缓定版，样本扩围再评估'],
          coordination: ['{s}牵头单位与逾期责任逐项写清后印发',
            '{s}由牵头单位统一调度，各口子限期报到',
            '{s}先专题协调缩小分歧，再印发',
            '{s}暂缓印发，等各口子意见对齐'],
          livelihood: ['{s}先保底线标准，配套资金分级担',
            '{s}统一标准一步到位，财政兜底',
            '{s}分档过渡，低标准地区先补差',
            '{s}暂缓定标，等财政测算结果'],
          emergency: ['{s}隐患分级处置写入，停产整改有据可依',
            '{s}全面排查同步停产整改，限期清零',
            '{s}高风险先停，其余边改边查',
            '{s}暂缓印发，等排查复核结论'],
          personnel: ['{s}按岗位空缺紧迫程度分批安排',
            '{s}全员覆盖一次排满，不再分批',
            '{s}先补关键岗位，其余进后备名单',
            '{s}暂缓印发，人选再酝酿一轮']
        },
        inspect: {
          reform: ['{s}督查结论如实通报，扩围按评估结果再定',
            '{s}执行偏差点名问责，扩围同步提速',
            '{s}只通报偏差不点名，限期整改复核',
            '{s}督查暂缓，等下级自查报告上来'],
          fiscal: ['{s}资金拨付与考核落实逐项对账，偏差限期纠正',
            '{s}拨付不到位的收回额度，考核当场扣分',
            '{s}先约谈提醒，整改后复核拨付',
            '{s}督查暂缓，等财政对账结果'],
          discipline: ['{s}整改销号逐项核验，带病销号退回重办',
            '{s}问责名单同步公布，整改与处分挂钩',
            '{s}内部督办整改，销号证据补齐再核',
            '{s}督查暂缓，先内部核实清楚'],
          evaluation: ['{s}数据口径抽查复核，虚报的追溯重报',
            '{s}排名与问责同步公布，口径偏差当场纠正',
            '{s}先通报口径问题，整改后复核排名',
            '{s}督查暂缓，样本扩围再核'],
          coordination: ['{s}逾期事项逐项销号，牵头单位说明责任',
            '{s}逾期责任直接问责，调度权上收牵头单位',
            '{s}专题协调逾期事项，重新排节点',
            '{s}督查暂缓，等各口子报告上来'],
          livelihood: ['{s}诉求办结逐件回访，未办结的包案到人',
            '{s}集中攻坚清仓，办结率与问责挂钩',
            '{s}分类施策，先难后易逐件销号',
            '{s}督查暂缓，等属地报告上来'],
          emergency: ['{s}隐患整改逐处复查，未清零的停产续改',
            '{s}逾期隐患直接停产，责任人同步问责',
            '{s}高风险先停限，其余限期复查',
            '{s}督查暂缓，等排查复核结论'],
          personnel: ['{s}培训到岗与空缺补齐逐项核验，缺口限期补',
            '{s}未到岗的通报问责，补齐节点提前',
            '{s}先补关键岗位缺口，其余排后备',
            '{s}督查暂缓，等组织部门报告']
        },
        approval: { project: ['{s}按论证规模立项，投入分期排、节点验收',
          '{s}扩大规模一次立项，抢进度保投用',
          '{s}收缩规模先保核心功能，余项二期再议',
          '{s}暂缓立项，论证材料补齐再上会'] },
        acceptance: { project: ['{s}验收通过转运营，遗留问题限期整改销号',
          '{s}验收通过并扩大运营规模，回收提前排',
          '{s}附条件验收，整改复验后转运营',
          '{s}暂缓验收，复验材料补齐再议'] }
      };
      /* 议题名织入选项：状态议题带具体对象，定额会议 subject
       * 为空时回落议题标题短名——此前回落缺失，常务会不同议题
       * 选项只剩领域通用句、件件同文。 */
      var subject = ctx.subject
        ? (I.shortNounText ? I.shortNounText(ctx.subject, 16) : ctx.subject)
        : (ctx.object && I.shortNounText
          ? I.shortNounText(ctx.object, 12) : '');
      var chainLabels = ctx.chainStage && chainByStage[ctx.chainStage]
        ? chainByStage[ctx.chainStage][ctx.domain] : null;
      var domainSets = byDomain[ctx.domain];
      var domainLabels = domainSets
        ? domainSets[Math.floor((I.hash ? I.hash(String(ctx.object || '') +
            '|' + ctx.domain) : 0) * domainSets.length) % domainSets.length]
        : null;
      var staffNoun = { fiscal: '账目核对结果', personnel: '人选材料',
        discipline: '整改台账', stability: '积案台账', project: '项目进度表',
        livelihood: '群众诉求清单', emergency: '隐患排查表',
        reform: '试点数据', propaganda: '口径稿' }[ctx.domain] || '核对结果';
      var labels = ctx.tier === 'staff' ? [
        '汇报' + staffNoun + '，请示办理口径', '按上次口径先行办理并留痕',
        '拟两种口径对照' + (subject ? '（' + subject + '）' : '') + '，报主管定',
        '等主管指示明确再办']
        : chainLabels
        ? chainLabels.map(function (label) {
            return label.replace('{s}', subject || '本议题');
          })
        : (domainLabels || [
        '会前逐个沟通，吸收意见后上会', '不沟通，直接上会表决',
        '先专题协调，缩小范围再上会', '暂缓上会，材料补齐再议'])
          .map(function (label) {
            return subject && label.indexOf(subject) < 0
              ? subject + '，' + label : label;
          });
      var strategies = [
        { strategy: 'robust',
          effects: { perf: 86, trust: 1, team: 1, rep: 1, risk: -2 } },
        { strategy: 'aggressive',
          effects: { perf: 74, trust: 1, team: -3, rep: 0, risk: 3 } },
        { strategy: 'harmonious',
          effects: { perf: 80, trust: 1, team: 2, rep: 0, risk: -1 } },
        { strategy: 'delay',
          effects: { perf: 50, trust: -2, team: 0, rep: -2, risk: 4,
            riskEntry: ctx.object + '议题暂缓' } }];
      /* 财政/项目/民生议题选项带面板效应（2026-12-29 双向审计：
       * 此前会议正文摆财政盘子真数字、选项定排序，定案财政账
       * 纹丝不动）。量级档与场景件同口径，表决后按 outcome
       * 缩放入账（adopted 全额/modified 六成/缓议否决不扣）。 */
      var panelByDomain = {
        fiscal: [{ balance: 1, debt: -1, mag: 3 },
          { balance: -2, debt: 2, mag: 3 },
          { balance: 1, mag: 3 }, null],
        project: [{ balance: -1, mag: 3 },
          { balance: -3, debt: 2, mag: 3 },
          { balance: -1, mag: 3 }, null],
        livelihood: [{ balance: -1, mag: 3 },
          { balance: -2, debt: 1, mag: 3 },
          { balance: -1, mag: 3 }, null]
      };
      var panelFx = ctx.tier === 'staff' ? null
        : panelByDomain[ctx.domain] || null;
      var opts = labels.map(function (label, i) {
        return { label: label, strategy: strategies[i].strategy,
          effects: strategies[i].effects,
          panelEffect: panelFx ? panelFx[i] : null };
      });
      var rot = I.hash ? I.hash(String(ctx.object || '')) % 4 : 0;
      return opts.slice(rot).concat(opts.slice(0, rot));
    }
    /* 班子选项带本事项对象：督办/成员通用句（书记督办：逐项核…)
     * 每月原文重复，话题前置对象短题后每件不同。 */
    var shortObj = I.shortNounText(ctx.object || '', 10);
    function weave(label) {
      label = String(label || '');
      if (shortObj && label.indexOf(shortObj) < 0 &&
          label.indexOf(String(ctx.object || '')) < 0)
        return shortObj + '，' + label;
      return label;
    }
    return [
      { label: weave(ctx.robust), strategy: 'robust', effects: { perf: 87, trust: 2, team: 1, rep: 3, risk: -2 },
        teamEffects: ctx.robustTeam || [] },
      { label: weave(ctx.aggressive), strategy: 'aggressive', effects: { perf: 76, trust: 1, team: -3, rep: 1, risk: 3 },
        teamEffects: ctx.aggressiveTeam || [] },
      { label: weave(ctx.harmonious), strategy: 'harmonious', effects: { perf: 79, trust: 0, team: 3, rep: 1, risk: 1 },
        teamEffects: ctx.harmoniousTeam || [] },
      { label: weave(ctx.delay), strategy: 'delay', effects: { perf: 48, trust: -3, team: -1, rep: -3, risk: 6,
        riskEntry: ctx.object + '拖延' }, teamEffects: ctx.delayTeam || [] }
    ];
  }
  /* 会议票型呈现（审计残余7）：逐成员票向+理由，供回执/UI。 */
  MC.meetingVoteText = function (votes) {
    return (votes || []).map(function (v) {
      return (v.isPlayer ? '你' : v.title + v.name) +
        { support: '赞成', modify: '附条件赞成', defer: '主张缓议', reject: '反对' }[v.position] +
        (v.reason ? '（' + v.reason + '）' : '');
    }).join('；');
  };
  MC.resolveTeamMeeting = function (core, matter, option) {
    /* 部门主官单位会议（局长办公会等）没有班子，走单位表决。 */
    if (matter.meeting && matter.meeting.unit && MC.resolveUnitMeeting)
      return MC.resolveUnitMeeting(core, matter, option);
    var profile = core.seatProfile || MC.seatProfileFor(core.seatProfileId);
    MC.applyEffects(core, matter, option);
    var topic = matter.meeting.topic;
    /* 组织提名议题：人选适配进票型质量（常委看人选成色投票，
     * 不是只看提出人关系）；缺席时组织部排序第一人选上会。 */
    if (matter.org) {
      var orgCand = matter.org.candidates.filter(function (x) {
        return x.id === option.orgCandidateId; })[0] ||
        matter.org.candidates.slice().sort(function (a, b) {
          return b.fit - a.fit; })[0];
      if (orgCand) topic.quality = (orgCand.fit - 65) / 35;
    }
    var vote = MC.teamVote(core, profile, topic, option.strategy,
      { excludePlayer: !!(option && option.excludePlayer) });
    var outcome = vote.outcome;
    /* 财政/家业账按表决结果入账（定案时 applyEffects 已延后）：
     * 通过全额、附条件六成、缓议/否决不扣。 */
    if (option.panelEffect && MC.queuePanelEffectScaled)
      MC.queuePanelEffectScaled(core, matter, option,
        outcome === 'adopted' ? 1 : outcome === 'modified' ? 0.6 : 0);
    if (MC.applyProjectVoteEffect)
      MC.applyProjectVoteEffect(core, matter, option, outcome);
    if (MC.resolveChainMeeting) MC.resolveChainMeeting(core, matter, outcome);
    var month = Math.max(1, core.month || 1);
    matter.choice = { label: option.label, strategy: option.strategy || null, month: month };
    matter.meeting.result = outcome; matter.meeting.votes = vote.votes;
    matter.meeting.counts = vote.counts; matter.meeting.decidedMonth = month;
    matter.meeting.negotiation = option.strategy;
    if (core.team) core.team.meetings.push({ month: month, matterId: matter.id, title: topic.title,
      meeting: topic.meeting, outcome: outcome, counts: vote.counts, negotiation: option.strategy });
    var outcomeText = { adopted: '表决通过', modified: '附条件通过，范围收缩',
      deferred: '缓议，补齐条件后重议', rejected: '表决未通过' }[outcome];
    var voteText = MC.meetingVoteText(vote.votes);
    matter.history.push({ month: month, from: matter.status, to: matter.status,
      reason: matter.meeting.name + outcomeText + '：' + voteText });
    MC.applyLedger(core, { matterId: matter.id, source: 'team-meeting-vote',
      reason: matter.meeting.name + '审议' + topic.title + '：' + outcomeText,
      effects: { adopted: { trust: 0.8, team: 0.6, rep: 0.3, risk: -0.3 },
        modified: { trust: 0.4, team: 0.8, rep: 0, risk: -0.4 },
        deferred: { trust: -0.7, team: -0.3, rep: -0.4, risk: 0.7 },
        rejected: { trust: -1.2, team: -0.8, rep: -0.6, risk: 0.8 } }[outcome],
      /* 任命不刷绩效：组织议题绩效只记选项小权重，质量半年后
       * 核验进政绩长期账。 */
      perf: matter.org ? null
        : { score: { adopted: 88, modified: 82, deferred: 58, rejected: 52 }[outcome],
          weight: 1.5, label: topic.title },
      riskEntry: outcome === 'rejected' ? topic.title + '上会未通过，议程受挫' :
        outcome === 'deferred' ? topic.title + '缓议' : null });
    vote.votes.forEach(function (v) {
      if (v.isPlayer) return;
      var delta = 0;
      if (v.conceded) delta += 3;
      if (outcome === 'adopted' || outcome === 'modified') {
        if (v.position === 'support') delta += 1;
        if (v.position === 'reject' && option.strategy === 'aggressive') delta -= 3;
        if (v.position === 'defer') delta -= 1;
      } else if (outcome === 'rejected') {
        if (v.position === 'support') delta -= 1;
        if (v.position === 'reject') delta += 1;
      } else if (option.strategy === 'delay' && v.position === 'support') delta -= 2;
      MC.adjustRelation(core, v.role, delta, topic.title + outcomeText, matter);
    });
    if (matter.org && MC.afterOrgMeeting) {
      var orgAppt = MC.afterOrgMeeting(core, matter, option, outcome);
      MC.transition(core, matter, 'monitoring',
        orgAppt && orgAppt.recommended
          ? '推荐意见已报' + (orgAppt.superior || '上级') +
            '审批，批复前不生效'
          : orgAppt && orgAppt.division ? '常委分工调整落定，进入监测'
          : orgAppt ? orgAppt.name + '任命落定，进入监测'
          : '提名未过，空缺保留再考察');
      MC.scheduleConsequence(core, { originMatterId: matter.id,
        kind: 'org-matter-close', dueMonth: month + 1,
        payload: { transitionMatterId: matter.id, to: 'closed' } });
    } else if (outcome === 'adopted' || outcome === 'modified') {
      matter.scopeFactor = outcome === 'modified' ? 0.6 : 1;
      MC.transition(core, matter, 'implementing', outcomeText + '，交承办单位实施');
      if (outcome === 'modified' || I.hash(topic.key + '|followup') < 0.45)
        /* 督办后果到期时原会议事项同步转监测：此前只派生督办件、原事项
         * 永远停在 implementing 不归档（300 个月积压 111 件/约 0.55MB）。 */
        MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'team-meeting-followup',
          dueMonth: month + 2, payload: { transitionMatterId: matter.id, to: 'monitoring',
            teamFollowup: { kind: 'implementation', title: topic.title, place: profile.place,
            outcome: outcome, domain: topic.domain, meeting: topic.meeting,
            proposerRole: topic.proposerRole, scopeFactor: matter.scopeFactor } } });
      else MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'team-meeting-close',
        dueMonth: month + 2, payload: { transitionMatterId: matter.id, to: 'monitoring' } });
    } else if (outcome === 'deferred') {
      MC.transition(core, matter, 'escalated', '缓议，补齐条件后重议');
      MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'team-meeting-retry',
        dueMonth: month + 1, payload: { teamFollowup: { kind: 'retry', title: topic.title, place: profile.place,
          topicKey: topic.key, domain: topic.domain, meeting: topic.meeting, risk: topic.risk,
          quality: (topic.quality || 0) + 0.45, proposerRole: topic.proposerRole,
          retryOf: matter.id } } });
    } else {
      MC.transition(core, matter, 'closed', '表决未通过，议题关闭并留痕');
      MC.scheduleConsequence(core, { originMatterId: matter.id, kind: 'team-meeting-fallout',
        dueMonth: month + 1, payload: { teamFollowup: { kind: 'fallout', title: topic.title, place: profile.place,
          domain: topic.domain, meeting: topic.meeting, proposerRole: topic.proposerRole } } });
    }
    var lp = core.projects.filter(function (x) { return x.leadership && x.status === 'active'; })[
      topic.domain === 'livelihood' ? 1 : topic.domain === 'project' || topic.domain === 'fiscal' ? 0 : 2];
    if (lp) {
      var boost = outcome === 'adopted' ? 6 : outcome === 'modified' ? 3 :
        outcome === 'rejected' ? -5 : -2;
      lp.momentum = I.clamp((lp.momentum || 50) + boost, 0, 100);
      lp.political = I.clamp(lp.political + boost * 0.7, 0, 100);
      if (outcome === 'adopted') lp.progress = I.clamp(lp.progress + 1.2, 0, 100);
    }
    core.resultLog = core.resultLog || [];
    core.resultLog.push({ month: month, matterId: matter.id, seedId: matter.seedId,
      title: topic.title, outcome: 'meeting-' + outcome,
      label: matter.org && matter.org.outcome === 'recommended'
        ? '推荐已上报' + (matter.org.superior || '上级') + '审批'
        : matter.org && matter.org.outcome === 'division-adjusted'
        ? matter.org.appointedName + '分工调整落定'
        : matter.org && matter.org.outcome === 'dismissed'
        ? matter.org.appointedName + '免职，' + matter.org.vacancy.post + '空出'
        : matter.org && matter.org.appointedName
        ? matter.org.appointedName + '任' + matter.org.vacancy.post
        : matter.meeting.name + outcomeText,
      detail: voteText });
    return { ok: true, matter: matter, option: option, vote: vote, outcome: outcome };
  };
  MC.createTeamFollowup = function (core, spec) {
    var profile = core.seatProfile || MC.seatProfileFor(core.seatProfileId);
    if (!profile || !MC.isLeadershipProfile(profile)) return null;
    /* 离任交接：旧属地会议决定督办不跟人平调到新属地 */
    if (spec.place && profile.place && spec.place !== profile.place) return null;
    var team = MC.ensureTeam(core, profile), b = I.bandInfo(profile.band || 'county');
    var proposer = I.teamMember(core, spec.proposerRole) || team.members[0];
    var month = Math.max(1, core.month || 1);
    if (spec.kind === 'retry') {
      var origin = spec.retryOf && MC.findMatter(core, spec.retryOf);
      if (origin && origin.status === 'escalated') MC.transition(core, origin, 'closed', '缓议议题补齐条件，重新上会');
      return MC.createTeamMeetingMatter(core, profile, {
        key: spec.topicKey + '-retry-' + month, domain: spec.domain, meeting: spec.meeting,
        title: spec.title + '（重议）', risk: spec.risk, quality: spec.quality,
        proposerRole: spec.proposerRole,
        body: '上次缓议后承办单位补了资金来源和责任清单，' + I.memberLabel(proposer) +
          '仍担心落地打折。这次再不过，' + b.upper + '督查就要点名。' });
    }
    var isFallout = spec.kind === 'fallout';
    var matter = MC.createMatter(core, {
      seedId: 'team-followup-' + spec.kind + '-' + month + '-' + Math.floor(I.hash(spec.title + month) * 997),
      title: isFallout ? '议题未过后的收拾：' + spec.title : '会议决定督办：' + spec.title,
      body: isFallout ?
        spec.title + '上会未过，' + I.memberLabel(proposer) + '情绪不小，承办单位等着新口径。' +
          '不收拾，下次议题更难过。' :
        spec.title + (spec.outcome === 'modified' ? '附条件通过' : '表决通过') +
          '两个月，承办单位报完成，' + I.memberLabel(proposer) + '说关键节点还差一截。',
      source: 'team-followup', kind: 'matter', weight: 2, urgency: isFallout ? 84 : 76, impact: 68,
      seatProfileId: profile.id, seat: { line: profile.line, band: profile.band, kind: 'chief', scope: profile.scope },
      seedLine: profile.line, inboxSourceKind: 'team-followup', attentionCost: 1,
      resources: { attention: 1 }, deadlineMonth: month + 2,
      actors: [{ role: 'team-member', name: I.memberLabel(proposer) }],
      context: { object: spec.title, opponent: I.memberLabel(proposer), resource: '会议决定',
        sticking: isFallout ? '议题未过的后续口径' : '会议决定落实打折', deadlineText: '本月内',
        decisionObject: '后续怎么办' },
      team: { kind: spec.kind, memberRole: spec.proposerRole },
      options: I.teamOptions('member', { object: spec.title,
        robust: isFallout ? '亲自与' + proposer.title + '谈，改方案后重新上会' :
          MC.playerTeamRole(profile) === 'chairman' ? '主席督办：逐项核政议局决定，差一项约谈部长省委书记' :
          MC.playerTeamRole(profile) === 'premier' ? '总理督办：全国盘子与进度逐项对表，差一项停拨一项' :
          MC.playerTeamRole(profile) === 'secretary' ? '书记督办：逐项核常委会决定，差一项约谈一项' :
          MC.playerTeamRole(profile) === 'head' ?
            (I.bandInfo(I.teamKind(profile)).head + '督办：钱与进度逐项对表，差一项停拨一项') :
          '逐项核会议决定，差一项通报一项',
        aggressive: isFallout ? '通报承办单位准备不力，议题强行再上' : '约谈承办单位负责人，逾期问责',
        harmonious: isFallout ? '先缩小议题范围，保住无争议部分' : '接受已办部分，剩余限期补齐',
        delay: isFallout ? '议题先放一放，等风向变了再说' : '等承办单位自查报告到了再核',
        robustTeam: [{ role: spec.proposerRole, delta: 3 }],
        aggressiveTeam: [{ role: spec.proposerRole, delta: -3 }],
        harmoniousTeam: [{ role: spec.proposerRole, delta: 2 }],
        delayTeam: [{ role: spec.proposerRole, delta: -2 }] })
    });
    MC.transition(core, matter, 'active', '会议后果到期进入收件箱');
    I.recordRepetition(core, matter);
    return matter;
  };
  I.meetingOptionsFor = function meetingOptionsFor(profile, topicDef, proposer, month) {
    /* 会议选项分化（残留清理）：原四句按座位写死，60月最高频
     * 80+次。按议题领域决策对象（钱/人/问责/时限）+提出人+
     * 月份轮换整句尾巴，策略语义与效果不变，最高频大幅下降。 */
    var domainNoun = { fiscal: '钱从哪来', personnel: '人选名单',
      stability: '稳定风险', livelihood: '群众得失', project: '工期与资金',
      discipline: '问责尺度', emergency: '处置时限', reform: '规则边界',
      propaganda: '口径与舆情' }[topicDef.domain] || '责任清单';
    var proposerShort = proposer && proposer.title ? proposer.title : '提出人';
    function meetTail(strategy) {
      var tails = {
        robust: ['，' + domainNoun + '先对表再上会',
          '，请' + proposerShort + '把' + domainNoun + '讲清',
          '，' + domainNoun + '的争议先摆桌面'],
        aggressive: ['，' + domainNoun + '会上定死不留尾巴',
          '，' + domainNoun + '不服从的留痕算账',
          '，' + domainNoun + '责任当场认领'],
        harmonious: ['，' + domainNoun + '先保无争议部分',
          '，' + domainNoun + '分两步走',
          '，' + domainNoun + '争议项单列再议'],
        delay: ['，' + domainNoun + '补齐再议',
          '，等' + domainNoun + '底数摸清再上会',
          '，' + domainNoun + '下月专题议'] }[strategy];
      return tails[Math.floor(I.hash(topicDef.key + '|' + (month || 0) +
        '|' + strategy) * tails.length)];
    }
    function meetOpts(labels, delayRisk) {
      var strategies = ['robust', 'aggressive', 'harmonious', 'delay'];
      var effects = [{ perf: 86, trust: 1, team: 1, rep: 1, risk: -2 },
        { perf: 74, trust: 1, team: -3, rep: 0, risk: 3 },
        { perf: 80, trust: 1, team: 2, rep: 0, risk: -1 },
        delayRisk || { perf: 50, trust: -2, team: 0, rep: -2, risk: 4,
          riskEntry: topicDef.title + '议题暂缓' }];
      var shortT = I.shortNounText(topicDef.title || '', 10);
      return labels.map(function (label, i) {
        /* 会议选项带议题：原靠尾巴轮换防重复，但长标签尾巴被
         * 38 字截断吃掉，robust 句每月原文相同。话题前置议题。 */
        var woven = shortT && label.indexOf(shortT) < 0 &&
          label.indexOf(topicDef.title || '') < 0 ? shortT + '，' + label : label;
        return { label: woven + meetTail(strategies[i]),
          strategy: strategies[i], effects: effects[i] };
      });
    }
    var role = MC.playerTeamRole(profile), kind = I.teamKind(profile);
    var P = I.memberLabel(proposer), T = topicDef.title;
    var sets = {
      secretary: ['先与' + (kind === 'street' ? '主任' : kind === 'town' ? '镇长' : '县长') + '通气，再逐个找常委谈，定调后上会',
        '书记定调，' + T + '直接表决，不服从的会后谈', '先开书记专题会缩小范围，再上常委会',
        '议题撤下，' + P + '补齐材料再报书记审'],
      head: ['先让财政把账算清，再找分管副职逐个对表后上常务会',
        '县长拍板，' + T + '直接上常务会表决', '先专题协调分钱顺序，缩小范围再上会',
        '暂缓上会，等财政收入入库再议'],
      townSecretary: ['先与镇长通气，再逐个找委员谈，村里风向摸清后上镇委会议',
        '书记定调，' + T + '直接表决，村干部不服从的换届算账', '先开书记办公会缩小范围，再上镇委会议',
        '议题撤下，' + P + '先去村里摸底再报'],
      townHead: ['先把镇财政账算清，再找副镇长与村书记对表后上镇长办公会',
        '镇长拍板，' + T + '直接上镇长办公会表决', '先与村里协商分担，缩小范围再上会',
        '暂缓上会，等县里拨款到账再议'],
      streetSecretary: ['先与主任通气，再逐个找工委委员谈，社区风向摸清后上工委会',
        '书记定调，' + T + '直接表决，社区不服从的换届算账', '先开书记专题会缩小范围，再上工委会',
        '议题撤下，' + P + '先去社区摸底再报'],
      streetHead: ['先把经费账算清，再找副主任与社区书记对表后上主任办公会',
        '主任拍板，' + T + '直接上主任办公会表决', '先与居民代表协商，缩小范围再上会',
        '暂缓上会，等县局口径明确再议'],
      citySecretary: ['先与市长通气，再逐个找常委谈，区县风向摸清后上常委会',
        '书记定调，' + T + '直接表决，区县不服从的考核算账', '先开书记专题会缩小范围，再上常委会',
        '议题撤下，' + P + '补齐区县意见再报书记审'],
      cityHead: ['先让市财政把账算清，再找分管副市长逐个对表后上常务会',
        '市长拍板，' + T + '直接上常务会表决', '先专题协调区县分钱顺序，缩小范围再上会',
        '暂缓上会，等省级转移支付到账再议'],
      provSecretary: ['先与省长通气，再逐个找常委谈，地市风向摸清后上常委会',
        '书记定调，' + T + '直接表决，地市不服从的考核算账', '先开书记专题会缩小范围，再上常委会',
        '议题撤下，' + P + '补齐地市意见再报书记审'],
      provHead: ['先让省财政厅把账算清，再找分管副省长逐个对表后上常务会',
        '省长拍板，' + T + '直接上常务会表决', '先专题协调地市分配公式，缩小范围再上会',
        '暂缓上会，等中央转移支付到账再议'],
      chairman: ['先与总理通气，再逐个找常委谈，省份风向摸清后上会定调',
        '主席定调，' + T + '直接表决，部委省份不服从的考核算账', '先开主席专题会缩小范围，再上政议局会议',
        '议题撤下，' + P + '补齐部委省份意见再报主席审'],
      premier: ['先让财政部把全国账算清，再找副总理逐个对表后上常务会',
        '总理拍板，' + T + '直接上政务院常务会表决', '先专题协调部委省份分配公式，缩小范围再上会',
        '暂缓上会，等税收入库与数据核清再议']
    };
    var key = kind === 'central' ? (role === 'premier' ? 'premier' : 'chairman') :
      kind === 'town' ? (role === 'secretary' ? 'townSecretary' : 'townHead') :
      kind === 'street' ? (role === 'secretary' ? 'streetSecretary' : 'streetHead') :
      kind === 'city' ? (role === 'secretary' || role === 'deputySec' ? 'citySecretary' : 'cityHead') :
      kind === 'province' ? (role === 'secretary' || role === 'deputySec' ? 'provSecretary' : 'provHead') :
      role === 'secretary' || role === 'deputySec' ? 'secretary' : 'head';
    var gaopei = MC.gaopeiFor ? MC.gaopeiFor(profile) : null;
    if (gaopei) {
      var chairTitle = gaopei.meetingParty ? gaopei.upperSec : gaopei.upperHead;
      var GL = topicDef.proposerRole === gaopei.role ? [
        '亲自汇报' + gaopei.place + '方案，汇报后回避表决并留痕',
        '汇报并参加表决，力主通过，责任我担',
        '先请分管领导汇报，自己只补充辖区情况',
        '议题撤下，改由分管领导下月汇报'] : [
        '会前向' + chairTitle + '汇报' + gaopei.place + '立场，再与相关常委通气',
        '会上坚持意见，不接受临时改口径',
        '先专题协调争议点，缩小范围再表决',
        '主张缓议，补齐资金与责任清单再上会'];
      return meetOpts(GL, { perf: 58, trust: -1, team: 0, rep: -1, risk: 1 });
    }
    var dual = MC.dualIdentityFor ? MC.dualIdentityFor(profile) : null;
    if (dual) {
      var chair = topicDef.meeting === 'gov' ?
        (kind === 'central' ? '总理' : kind === 'town' ? '镇长' : kind === 'street' ? '主任' :
         kind === 'city' ? '市长' : kind === 'province' ? '省长' : '县长') :
        (kind === 'central' ? '主席' : kind === 'town' ? '镇委书记' : kind === 'street' ? '工委书记' :
         kind === 'city' ? '市委书记' : kind === 'province' ? '省委书记' : '县委书记');
      var L2 = dual.attendee ? [
        '列席前把材料与风险点送' + chair + '，会上只补程序口径',
        '会上直接提醒议题材料缺口，不等表决后补',
        '先协调提出人缩小议题，再列席记录决定',
        '材料不齐，建议撤下议题下月再报'] : [
        '会前向' + chair + '汇报分管意见，再找相关成员通气',
        '会上坚持分管方案，不接受临时改口径',
        '先专题协调争议点，缩小范围再表决',
        '主张缓议，补齐资金与责任清单再上会'];
      return meetOpts(L2);
    }
    /* 常务会/常委会选项按议题领域定决策分歧（2026-12-29 wang
     * 子集B：不同政策议题共用同一套四选项——此前只按座位写
     * 「财政算账/拍板表决/分钱顺序/等收入」程序话术，教育、
     * 安全、宣传议题也套分钱句）。每领域两套按议题轮换，
     * 座位套只作未知领域回落；策略语义与效果不变。 */
    var domainDecision = {
      fiscal: [['先保工资运转与到期债务，项目投入分期排',
        '重点支出全额保障，缺口在债务限额内补',
        '各口子同比例压减，保底线不保增量',
        '缓议，等收入入库与盘子数据核清'],
        ['刚性支出足额保，增量按绩效排序进盘子',
        '盘子全开保重点，其余口子让路',
        '保运转压项目，低效支出先砍一轮',
        '缓议，财政把账算到分项再上会']],
      personnel: [['按岗位空缺紧迫程度分批考察补齐',
        '名单整体一次表决，不再逐个酝酿',
        '先补关键岗位，其余进后备名单',
        '缓议，人选争议核清再上会'],
        ['成熟一个补一个，考察结果逐个过',
        '整批一次定完，空缺不再拖',
        '关键岗先行，一般岗排梯队等下一批',
        '缓议，程序异议核实清楚再议']],
      project: [['保续建停缓新开工，投入分期排',
        '重点项目全额保障，其余项目让路',
        '分期建设缩规模，保功能不保排场',
        '缓议，投入产出测算重做再上会'],
        ['续建优先，新开工逐个论证再排',
        '集中财力保标志性项目，其余缓建',
        '缩规模保投用，配套工程分期补',
        '缓议，用地与资金来源核清再定']],
      discipline: [['点名通报，限期整改并回头看',
        '问责名单同步公布，不留缓冲期',
        '约谈主要负责人，整改与问责挂钩',
        '缓议，线索核实清楚再定尺度'],
        ['整改清单逐项销号，逾期问责',
        '通报问责一并启动，责任到人',
        '先内部督办整改，销号证据补齐再核',
        '缓议，涉事单位说明材料齐了再议']],
      stability: [['包案到人，限期化解并回访',
        '压实属地责任，集中攻坚清仓',
        '分类施策，先难后易逐件销号',
        '缓议，源头政策口径先核清'],
        ['领导包案最难件，其余属地清仓',
        '集中攻坚一个月，积案逐件销号',
        '先化解串联风险，个案分类处置',
        '缓议，属地化解报告上来再定']],
      livelihood: [['先保底线标准，配套资金分级担',
        '统一标准一步到位，财政兜底',
        '分档过渡，困难地区先补差',
        '缓议，配套资金来源核清再定'],
        ['底线先兑现，提标看财力分步走',
        '标准拉平，缺口由财政统筹补',
        '先补最困难一批，其余排队公示',
        '缓议，群众诉求摸清再定版']],
      reform: [['先试点后扩围，授权边界写清',
        '全面推开，统一节点统一验收',
        '分档推进，条件成熟的先行',
        '缓议，评估结论出来再定'],
        ['试点扩围但设退出条件，评估定去留',
        '一步推开，执行口径全域统一',
        '分批授权，先行地区先交账',
        '缓议，基层负担评估做完再议']],
      emergency: [['停产整改，督办到隐患清零',
        '全面停产整顿，复查合格再复工',
        '分类停限，高风险先停',
        '缓议，排查底数摸清再处置'],
        ['隐患逐处销号，未清零不解除停产令',
        '边生产边整改的口子一律收紧',
        '高风险先停限，一般隐患限期改',
        '缓议，物资与力量调度方案齐了再定']],
      propaganda: [['口径与执行细节一并发布',
        '先发口径定调，执行细则随后补',
        '分受众解读，基层口径单独拟',
        '缓议，口径与群众感受对齐再发'],
        ['发布稿与问答口径同步备齐再发',
        '先定调发布，细节问题逐个答',
        '基层先培训口径，再对外发布',
        '缓议，舆情风险评估做完再议']],
      coordination: [['按统一口径通报排序，附抽查说明',
        '点名逾期事项，牵头单位说明责任',
        '分档通报，靠后的约谈限期赶上',
        '缓议，数据口径对齐再通报'],
        ['排序与抽查结果一并通报',
        '逾期责任直接问责，调度权上收',
        '专题协调分歧，缩小范围再通报',
        '缓议，各口子意见对齐再议']],
      evaluation: [['评估结论如实写，口径同步调整',
        '结论先行公布，调整方案随后跟上',
        '分项评估，成熟的先调不成熟的再看',
        '缓议，样本扩围再评估'],
        ['评估与调整方案一并上会定',
        '结论先公布，调整随后跟上',
        '分项下结论，不搞一刀切',
        '缓议，数据复核清楚再下结论']]
    };
    var domSets = domainDecision[topicDef.domain];
    if (domSets)
      return meetOpts(domSets[Math.floor(I.hash(topicDef.key + '|' +
        (month || 0)) * domSets.length) % domSets.length]);
    return meetOpts(sets[key]);
  }
  MC.createTeamMeetingMatter = function (core, profile, topicDef) {
    var team = MC.ensureTeam(core, profile), b = I.bandInfo(profile.band || 'county');
    var month = Math.max(1, core.month || 1);
    var meetingName = I.meetingNameFor(profile, topicDef.meeting);
    var proposer = I.teamMember(core, topicDef.proposerRole);
    var topic = { key: topicDef.key + '-' + month, title: topicDef.title, domain: topicDef.domain,
      meeting: topicDef.meeting, risk: topicDef.risk || 55,
      quality: topicDef.quality == null ? I.hash(topicDef.key + '|' + month) * 3.2 - 2.3 -
        (I.teamKind(profile) === 'central' ? 0.35 : 0) : topicDef.quality,
      proposerRole: topicDef.proposerRole };
    var matter = MC.createMatter(core, {
      seedId: 'team-meeting-' + topicDef.key + '-' + month,
      title: meetingName + '：' + topicDef.title,
      body: I.fillText(topicDef.body, core, profile) + '提出人是' + I.memberLabel(proposer) +
        '，会前不沟通，班子意见还没统一。',
      source: topicDef.identityClass === 'cross' ? 'team-cross-meeting' : 'team-meeting',
      identityClass: topicDef.identityClass || 'team',
      dualRole: MC.playerTeamRole(profile), portfolioLine: topicDef.portfolioLine || null,
      kind: 'matter', weight: 3, urgency: 90, impact: 82,
      seatProfileId: profile.id, seat: { line: profile.line, band: profile.band, kind: 'chief', scope: profile.scope },
      seedLine: profile.line, inboxSourceKind: topicDef.identityClass === 'cross' ? 'team-cross' : 'team-meeting', attentionCost: 2,
      resources: { attention: 2 }, deadlineMonth: month + 1,
      actors: [{ role: 'team-member', name: I.memberLabel(proposer) }],
      context: { object: topicDef.title, opponent: I.memberLabel(proposer), resource: '会议议程',
        sticking: '班子意见未统一', deadlineText: '本月内', decisionObject: '议题怎么过会' },
      team: { kind: 'meeting', memberRole: topicDef.proposerRole },
      meeting: { name: meetingName, topic: topic, result: null, votes: null,
        proposer: proposer ? { name: proposer.name, title: proposer.title, role: proposer.role } : null },
      options: I.meetingOptionsFor(profile, topicDef, proposer, month)
    });
    I.recordRepetition(core, matter);
    return matter;
  };
  /* 重大事项授权走班子投票：参与者是具名班子成员，不是通用角色。 */
  MC.teamAuthorization = function (core, matter, option) {
    var profile = core.seatProfile || MC.seatProfileFor(core.seatProfileId);
    if (!profile || !MC.isLeadershipProfile(profile)) return null;
    var team = MC.ensureTeam(core, profile), b = I.bandInfo(profile.band || 'county');
    var role = MC.playerTeamRole(profile);
    var meeting = (['head','exec','viceSocial','premier','vp1','vp2','vp3','vp4','police','govSecGen'].indexOf(role) >= 0) ? 'gov' :
      I.teamKind(profile) === 'central' && role !== 'chairman' ? 'bureau' : 'party';
    var domain = /干部|人事|任免|编制/.test(matter.title) ? 'personnel' :
      /资金|财政|债务|预算/.test(matter.title) ? 'fiscal' :
      /信访|稳定|安全|隐患/.test(matter.title) ? 'stability' :
      /民生|救助|养老|学位|床位/.test(matter.title) ? 'livelihood' : 'project';
    var topic = { key: 'auth-' + matter.id, title: matter.title, domain: domain, meeting: meeting,
      risk: matter.impact || 60, quality: option && option.strategy === 'aggressive' ? -0.4 : 0.15,
      proposerRole: role };
    var vote = MC.teamVote(core, profile, topic, option && option.strategy);
    return { id: 'authorization:' + matter.id, status: 'pending', route: meeting,
      meetingName: I.meetingNameFor(profile, meeting),
      access: null, teamMeeting: true, topic: topic,
      participants: vote.votes.map(function (v) {
        return { key: v.role, title: v.title + v.name, concern: v.portfolio,
          position: v.position, reason: v.reason, role: v.role, score: v.score };
      }),
      positions: vote.votes.map(function (v) {
        return { title: v.title + v.name, position: v.position, reason: v.reason };
      }),
      result: null, scopeFactor: 1, createdMonth: Math.max(1, core.month || 1), decidedMonth: null,
      proposal: option ? { label: option.label, strategy: option.strategy || null } : I.clone(matter.choice) };
  };
  MC.evaluateTeamAuthorization = function (core, matter, negotiation) {
    var auth = matter.authorization;
    var profile = core.seatProfile || MC.seatProfileFor(core.seatProfileId);
    if (negotiation && negotiation !== (auth.proposal && auth.proposal.strategy)) {
      var vote = MC.teamVote(core, profile, auth.topic, negotiation);
      auth.participants = vote.votes.map(function (v) {
        return { key: v.role, title: v.title + v.name, concern: v.portfolio,
          position: v.position, reason: v.reason, role: v.role, score: v.score };
      });
      auth.positions = auth.participants.map(function (x) {
        return { title: x.title, position: x.position, reason: x.reason }; });
      return vote.outcome;
    }
    var counts = { support: 0, modify: 0, defer: 0, reject: 0 };
    auth.participants.forEach(function (x) { counts[x.position] += 1; });
    if (counts.support > auth.participants.length / 2) return 'adopted';
    if (counts.reject > counts.support) return 'rejected';
    if (counts.support + counts.modify > auth.participants.length / 2) return 'modified';
    return 'deferred';
  };
  MC.afterTeamAuthorization = function (core, matter, result) {
    (matter.authorization.participants || []).forEach(function (x) {
      if (!x.role) return;
      var delta = (result === 'adopted' || result === 'modified') ?
        (x.position === 'support' ? 1 : x.position === 'reject' ? -2 : 0) :
        result === 'rejected' ? (x.position === 'support' ? -1 : x.position === 'reject' ? 1 : 0) : 0;
      MC.adjustRelation(core, x.role, delta, matter.title + '会议授权' + result, matter);
    });
    if (core.team) core.team.meetings.push({ month: Math.max(1, core.month || 1),
      matterId: matter.id, title: matter.title, meeting: matter.authorization.route,
      outcome: result, authorization: true });
  };
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
