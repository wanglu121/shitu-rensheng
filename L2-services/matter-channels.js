/* 事务核心拆分文件：村社区干部/非条线与突发层/联动链 [MC-14]~[MC-16]。
 * 与 matter-core.js 同属 MC 命名空间，私有符号经 MC._i（下文 I）共享；
 * 加载顺序见 index.html（原 [MC] 区块序），勿单独调序。 */
(function (ST) {
  'use strict';
  var MC = ST.svc.matterCore = ST.svc.matterCore || {};
  var I = MC._i = MC._i || {};
  /* ===== [MC-14] 村/社区干部实体 ===== */
  /* ---- 村/社区干部实体、离任交接、非条线渠道（段B第3/4/5项）----
   * 三类事项都占现有收件箱配比槽位（条线/班子/上级名额内替换），
   * 不加箱、不挤占条线与班子主体：身份构成（双重3/2/1、高配
   * 上级/下级/交叉、主席全班子）保持不变，渠道用 matter.channel
   * 与 inboxSourceKind 标记。重复控制继续走生涯已用账。 */
  /* 村/社区干部名与村/社区名走统一实体生成器+生涯已用账（旧24人
   * 固定池+10个固定村名跨属地全重复）：同属地同一批人，换属地
   * 新村名新人且不与生涯已用重名。 */
  I.CADRE_TRAITS = ['能人治村、说话管用','老书记威望高、宗族影响大','年轻书记干劲足、经验浅',
    '群众基础好、账目经得起查','账目不清、群众有反映','派系对立、两边都不服','项目配合积极、要政策要资金',
    '守摊子、怕担责','调解能力强、信访压得住','考核年年靠后、班子不齐'];
  /* 描述性 trait 映射到 NPC 五类性情（审计4）：此前村干部 trait
   * 永不命中抢政绩/争资金/护下属/避责任/守程序分支。展示文本
   * 仍用原 trait，分支判断用 nature；旧存档干部按 trait 现映射。 */
  I.CADRE_NATURE = {
    '能人治村、说话管用': '抢政绩', '老书记威望高、宗族影响大': '护下属',
    '年轻书记干劲足、经验浅': '争资金', '群众基础好、账目经得起查': '守程序',
    '账目不清、群众有反映': '避责任', '派系对立、两边都不服': '护下属',
    '项目配合积极、要政策要资金': '争资金', '守摊子、怕担责': '避责任',
    '调解能力强、信访压得住': '守程序', '考核年年靠后、班子不齐': '避责任' };
  MC.cadreNatureOf = function (cadre) {
    if (!cadre) return null;
    return cadre.nature || I.CADRE_NATURE[cadre.trait] || null;
  };
  I.cadreAppeals = function cadreAppeals(pp, kind) {
    var pool = [];
    if (pp.industryHeat >= 68) pool.push(kind === 'town' ? '园区征地补偿与车间用工名额' : '商圈改造补偿与商户安置');
    if (pp.backlogLevel >= 68) pool.push(kind === 'town' ? '集体资产出租积案与信访户息访' : '老旧小区积案与信访户息访');
    if (pp.fiscalStress >= 68) pool.push(kind === 'town' ? '村级运转经费与干部待遇兑现' : '社区运转经费与网格员待遇兑现');
    if (pp.cohesion <= 56) pool.push(kind === 'town' ? '换届派系平衡与后备人选' : '换届人选平衡与支部班子补齐');
    if (pp.debtStress >= 68) pool.push(kind === 'town' ? '村级工程尾款与债务化解' : '社区工程尾款与维修资金缺口');
    pool.push(kind === 'town' ? '村道水利维修排序' : '小区物业与养老助餐排序');
    pool.push(kind === 'town' ? '低保复核与困难户帮扶名额' : '救助初审与独居老人帮扶名额');
    pool.push(kind === 'town' ? '特色产业项目落地配合' : '社区治理项目落地配合');
    return pool;
  }
  /* 每属地8名具名干部：诉求、关系账、能力/威望、任期、考核、
   * 项目配合度。属地画像决定诉求池与初始关系；换属地换一批人，
   * 同属地换座位（镇书记转镇长等）同一批人、关系账延续。 */
  MC.grassrootsCadresFor = function (core, profile) {
    var kind = I.teamKind(profile);
    if (kind !== 'town' && kind !== 'street') return null;
    var pp = MC.placeProfileFor(profile, null, core && core.seed);
    var key = pp.place + '|' + kind;
    if (core.grassrootsCadres && core.grassrootsCadres.key === key)
      return core.grassrootsCadres;
    if (core.grassrootsCadres) {
      core.grassrootsHistory = core.grassrootsHistory || [];
      core.grassrootsHistory.push({ key: core.grassrootsCadres.key,
        place: core.grassrootsCadres.place, kind: core.grassrootsCadres.kind,
        leftMonth: Math.max(1, core.month || 1),
        cadres: core.grassrootsCadres.cadres.map(function (c) {
          return { name: c.name, unit: c.unit, relation: c.relation }; }) });
    }
    var appeals = I.cadreAppeals(pp, kind);
    if (ST.svc.entity) ST.svc.entity.reservePlace(core, pp.place);
    var cadres = [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) {
      var unit = ST.svc.entity
        ? ST.svc.entity.claimPlace(core, kind === 'town' ? 'village' : 'community',
            'cadre-unit|' + key + '|' + i)
        : (kind === 'town' ? '村' : '社区') + (i + 1);
      var h = function (salt) { return I.hash(key + '|' + unit + '|' + salt); };
      var cadreName = ST.svc.entity
        ? ST.svc.entity.claimPerson(core, 'cadre|' + key + '|' + i)
        : '干部' + (i + 1);
      var cadreTrait = I.CADRE_TRAITS[Math.floor(h('trait') * I.CADRE_TRAITS.length)];
      return { id: 'cadre-' + kind + '-' + i, name: cadreName,
        unit: unit, title: unit.replace(/村$|社区$/, '') + (kind === 'town' ? '村书记' : '社区书记'),
        trait: cadreTrait, nature: I.CADRE_NATURE[cadreTrait],
        appeal: appeals[i % appeals.length],
        ability: 45 + Math.floor(h('ability') * 48),
        prestige: 40 + Math.floor(h('prestige') * 56),
        relation: Math.round((pp.cohesion - 55) / 3 + (h('relation') - 0.5) * 36),
        assessment: 55 + Math.floor(h('assess') * 36),
        cooperation: 40 + Math.floor(h('coop') * 51),
        termLeft: 2 + Math.floor(h('term') * 57),
        log: [] };
    });
    core.grassrootsCadres = { key: key, place: pp.place, kind: kind,
      archetype: pp.archetype, cadres: cadres };
    return core.grassrootsCadres;
  };
  I.pickCadre = function pickCadre(core, profile) {
    var roster = MC.grassrootsCadresFor(core, profile);
    if (!roster) return null;
    var month = Math.max(1, core.month || 1);
    var best = null, bestScore = Infinity;
    roster.cadres.forEach(function (c) {
      var score = I.careerPenalty(core, 'topic', 'cadre|' + roster.key + '|' + c.id) * 1.4 -
        (c.termLeft <= 3 ? 3 : 0) - (c.relation < -5 ? 1.5 : 0) -
        (c.assessment < 62 ? 1 : 0) - (month % 12 === 0 ? 0.5 : 0) +
        I.hash((core.seed || 20261218) + '|cadre|' + roster.key + '|' + c.id) * 0.3;
      if (score < bestScore) { bestScore = score; best = c; }
    });
    if (best) I.careerRecord(core, 'topic', 'cadre|' + roster.key + '|' + best.id);
    return best;
  }
  I.CADRE_FORMS = [
    { kind: 'appeal', title: '{cadre}来要说法：{appeal}',
      body: '{title}{name}到办公室等了一上午：{appeal}拖了两个月，{trait}。他说再没答复，群众就去县里反映。期限本月内。',
      robust: '当面定排序与时限，答复写进纪要给{name}',
      aggressive: '压{name}先息访，诉求排到明年',
      harmonious: '先解决最急一部分，余下分期答复{name}',
      delay: '让{name}回去等通知，下月再议' },
    { kind: 'election', title: '{unit}换届：{name}连任还是换人',
      body: '{unit}换届临近，{title}{name}任期只剩{termLeft}个月，{trait}。后备人选呼声不低，两边都在摸镇街态度。资格审查与派系平衡要先定。',
      robust: '按程序核资格、听群众意见，人选上会定',
      aggressive: '力保{name}连任，异议先压下去',
      harmonious: '先派主持工作，换届时公开竞选',
      delay: '换届筹备先拖着，等县里口径' },
    { kind: 'assessment', title: '{unit}考核靠后：约谈{name}',
      body: '{unit}年度考核排在后列，{title}{name}说人手与经费都跟不上，{trait}。考核结果要运用，约谈还是调整得定。',
      robust: '约谈{name}定整改清单，考核结果挂钩经费排序',
      aggressive: '通报{unit}并扣减考核，{name}会上检讨',
      harmonious: '先帮{unit}补短板，考核给整改期',
      delay: '考核结果先不运用，明年再看' },
    { kind: 'project-coop', title: '项目进{unit}：{name}配合条件',
      body: '重点项目要进{unit}施工，{title}{name}开出条件：{appeal}先有着落，群众工作他来做。{trait}，配合度决定节点。',
      robust: '条件写进清单：能给的给足，节点与责任对表',
      aggressive: '不谈条件，限{name}一周内清场配合',
      harmonious: '先开工无争议段，条件分期兑现',
      delay: '项目先绕开{unit}，下月再谈' },
    { kind: 'mediation', title: '{unit}矛盾调解：{name}压不住',
      body: '{unit}两户人家为地界与补偿吵到要动手，{title}{name}调了三轮没压住，{trait}。再拖要成信访积案，会议外协调得有人出面。',
      robust: '亲自到{unit}现场调解，当场定协议与履行时限',
      aggressive: '按规定直接裁定，不服走救济渠道',
      harmonious: '先分开谈，再请{name}牵头分期履行',
      delay: '让{name}继续调，下月再汇报' },
    { kind: 'discipline', title: '{unit}账目反映：{name}要自证',
      body: '群众反映{unit}账目公开走过场，{title}{name}说账经得起查，{trait}。纪委转来线索，核查口径要定，查不清换届考核都受影响。',
      robust: '调账目逐项核，核查结果在{unit}公开',
      aggressive: '先停{name}职务配合核查',
      harmonious: '先自查自纠，问题清单限期整改',
      delay: '线索先压着，换届后再查' }
  ];
  I.cadreText = function cadreText(text, cadre) {
    return String(text).replace(/\{cadre\}/g, cadre.title + cadre.name)
      .replace(/\{title\}/g, cadre.title).replace(/\{name\}/g, cadre.name)
      .replace(/\{unit\}/g, cadre.unit).replace(/\{appeal\}/g, cadre.appeal)
      .replace(/\{trait\}/g, cadre.trait).replace(/\{termLeft\}/g, cadre.termLeft);
  }
  MC.createGrassrootsCadreMatter = function (core, profile, identityClass) {
    var roster = MC.grassrootsCadresFor(core, profile);
    if (!roster) return null;
    var month = Math.max(1, core.month || 1);
    var cadre = I.pickCadre(core, profile);
    var form = I.pickCareer(core, I.CADRE_FORMS, function (f) {
      return { kind: 'grassroots-cadre:' + f.kind,
        topic: 'cadre-form|' + cadre.id + '|' + f.kind, form: f.kind };
    }, { record: true, placeSeed: roster.place, affinityFn: function (f) {
      if (f.kind === 'election') return cadre.termLeft <= 3 ? 4 : cadre.termLeft <= 6 ? 1 : -6;
      if (f.kind === 'assessment' && (month % 12 === 0 || cadre.assessment < 62)) return 2;
      if (f.kind === 'mediation' && cadre.prestige < 55) return 1.5;
      if (f.kind === 'project-coop' && cadre.cooperation >= 70) return 1;
      return 0; } });
    var seedId = 'grassroots-cadre-' + roster.kind + '-' + form.kind + '-' + month;
    if (core.matters.some(function (m) { return m.seedId === seedId; })) return null;
    var pp = MC.placeProfileFor(profile, null, core && core.seed);
    var clause = I.placeClause(pp, form.kind === 'appeal' ? 'fiscal' :
      form.kind === 'mediation' ? 'petition' : form.kind, month);
    var matter = MC.createMatter(core, {
      seedId: seedId, title: I.cadreText(form.title, cadre),
      body: I.cadreText(form.body, cadre) +
        '能力' + cadre.ability + '、威望' + cadre.prestige + '、与你关系' +
        (cadre.relation >= 10 ? '较好' : cadre.relation <= -5 ? '紧张' : '一般') + '。' +
        (clause ? clause.text + '。' : ''),
      source: 'grassroots-cadre', identityClass: identityClass || 'line',
      channel: 'grassroots-cadre', kind: 'matter', weight: 2,
      urgency: 80 + Math.floor(I.hash(seedId) * 12),
      impact: 58 + Math.floor(I.hash(seedId + 'i') * 22),
      seatProfileId: profile.id,
      seat: { line: profile.line, band: profile.band, kind: 'chief', scope: profile.scope },
      seedLine: profile.line, inboxSourceKind: 'grassroots-cadre', attentionCost: 1,
      resources: { attention: 1 }, deadlineMonth: month + 2, place: roster.place,
      actors: [{ role: 'grassroots-cadre', name: cadre.title + cadre.name }],
      context: { object: cadre.unit + ({ appeal: '诉求', election: '换届', assessment: '考核',
        'project-coop': '项目配合', mediation: '矛盾调解', discipline: '账目核查' }[form.kind] || ''),
        opponent: cadre.title + cadre.name,
        resource: cadre.appeal, sticking: cadre.trait, deadlineText: '本月内',
        decisionObject: cadre.unit + '这件事怎么定', form: form.kind },
      grassroots: { cadreId: cadre.id, cadreName: cadre.name, cadreTitle: cadre.title,
        unit: cadre.unit, form: form.kind, rosterKey: roster.key },
      options: I.teamOptions('member', { object: cadre.unit,
        robust: I.cadreText(form.robust, cadre), aggressive: I.cadreText(form.aggressive, cadre),
        harmonious: I.cadreText(form.harmonious, cadre), delay: I.cadreText(form.delay, cadre) })
    });
    /* 干部配合度落到属地项目：定案推进/拖延直接影响项目节点。 */
    var cadreProject = (core.projects || []).filter(function (p) {
      return p.status === 'active' &&
        (p.leadership || String(p.id).indexOf('grassroots-') === 0); })[0];
    if (cadreProject) {
      var cadreFx = { robust: { progress: 1, quality: 4, support: 3, momentum: 4 },
        aggressive: { progress: 3, quality: -3, support: -4, risk: 4, momentum: 3 },
        harmonious: { progress: 0, quality: 2, support: 3, momentum: 2 },
        delay: { progress: -2, quality: -3, support: -4, risk: 4, momentum: -6 } };
      (matter.options || []).forEach(function (o) {
        if (cadreFx[o.strategy])
          o.effects.project = Object.assign({ id: cadreProject.id }, cadreFx[o.strategy]);
      });
    }
    I.recordRepetition(core, matter);
    core.supplyLog = core.supplyLog || [];
    if (!core.stateDriven) core.stateDriven = { debts: [], npcLog: [],
      briefingAuto: [], lastSupplyMonth: 0, lastProfileId: null,
      generated: 0, rejected: 0, lastProjectMonth: {}, lastActorMonth: {},
      lastTriggerMonth: {} };
    core.supplyLog.push({ month: month, profileId: profile.id, seedId: seedId,
      seedLine: profile.line, fresh: true, channel: 'grassroots-cadre' });
    return matter;
  };

  /* ===== [MC-15] 非条线渠道三类 + 突发层三类 ===== */
  /* ---- 非条线渠道（普通收件箱）三类 + 突发层三类 ----
   * 2026-12-21 wang 纠正：围猎/说情/突发原设计是独立突发层，
   * 不占几选几名额、强制弹窗；此前被稀释成普通非条线事项占名额
   * 可交办，现拆回：普通非条线只剩人事/运转/联动，诱惑围猎与
   * 危机处置移入突发层，新增说情请托池。 */
  I.NONLINE_CATEGORIES = ['personnel', 'operations', 'linkage'];
  I.SUDDEN_CATEGORIES = ['temptation', 'pleading', 'crisis'];
  I.SUDDEN_LABELS = { temptation: '围猎', pleading: '说情', crisis: '突发事件' };
  MC.SUDDEN_CATEGORIES = I.SUDDEN_CATEGORIES;
  MC.SUDDEN_LABELS = I.SUDDEN_LABELS;
  I.NONLINE_LABELS = { personnel: '机关人事', operations: '机关运转',
    temptation: '围猎', pleading: '说情请托', crisis: '突发事件',
    linkage: '跨机关联动' };
  I.nonLineTier = function nonLineTier(profile) {
    var kind = I.teamKind(profile);
    if (kind === 'central') return 'central';
    if (kind === 'town' || kind === 'street')
      return profile.seat === 'staff' ? 'staff' : 'territorial';
    var role = MC.playerTeamRole(profile);
    if (role === 'secretary' || role === 'head' || role === 'deputySec' || role === 'exec' ||
        /^vice/.test(role || '') || role === 'policeVice')
      /* 省主官与县主官不是一档：围猎尺度、说情对象、突发半径都不同。 */
      return profile.band === 'province' ? 'prov-leader' : 'leader';
    if (profile.seat === 'staff') return 'staff';
    if (/-inner$/.test(profile.seat || '') || profile.seat === 'inner-chief') return 'inner';
    if (/-deputy$/.test(profile.seat || '') || profile.seat === 'department-deputy') return 'deputy';
    return 'dept-chief';
  }
  MC.nonLineTier = I.nonLineTier;
  I.nonLineContext = function nonLineContext(profile, seed) {
    var tier = I.nonLineTier(profile), b = I.bandInfo(I.teamKind(profile));
    var pp = MC.placeProfileFor(profile, null, seed);
    var upper = { staff: '科长', inner: '分管副职', deputy: '局长', 'dept-chief': '分管领导',
      territorial: b.upper, leader: b.upper, 'prov-leader': '中央', central: '主席' }[tier];
    /* 机关名用真实 deptName（审计5），不再局机关/中央机关泛称；
     * 合成座位无 deptName 时才回落泛称。 */
    var unit = { staff: '科室', inner: '处室', deputy: '分管科室',
      'dept-chief': profile.deptName || profile.dept ||
        (profile.band === 'province' ? '厅机关' :
        profile.band === 'central' ? '部机关' : '局机关'),
      territorial: pp.place, leader: pp.place, 'prov-leader': pp.place,
      central: profile.deptName || profile.dept || '中央机关' }[tier];
    var subordinate = { staff: '同科室同事', inner: '处室干部', deputy: '科室负责人',
      'dept-chief': '中层干部', territorial: '村社区书记', leader: '部门与下级主官',
      'prov-leader': '厅局与市州主官',
      central: '部委与省份主官' }[tier];
    return { tier: tier, place: pp.place, upper: upper, unit: unit,
      subordinate: subordinate, title: profile.title, band: b };
  }
  I.NONLINE_POOLS = {
    personnel: [
      { kind: 'candidate', tiers: ['staff','inner','deputy'], object: '岗位人选',
        title: '{unit}空缺岗位：{upper}递来人选名单',
        body: '{unit}空出一个岗位，{upper}递来两个人选，一个业务熟、一个有关系打招呼。考察材料只够定一个，定错了活没人干。期限本月内。',
        robust: '按考察材料排序定人，打招呼的书面说明',
        aggressive: '定有关系的那个，业务慢慢学',
        harmonious: '先借调业务熟的，岗位考察后再定',
        delay: '岗位先空着，活大家分摊' },
      { kind: 'candidate', tiers: ['dept-chief','territorial'], object: '中层人选',
        title: '中层调整：{subordinate}人选之争',
        body: '{unit}三个中层岗位要调整，{upper}和班子成员各推一人，两个候选人都有短板。人选不定，项目节点没人牵头。期限本月内。',
        robust: '按考察与业绩排序上会，打招呼留痕',
        aggressive: '定自己信得过的人，程序后补',
        harmonious: '先主持工作半年，考核后再任命',
        delay: '调整先冻结，等风声过了再定' },
      { kind: 'candidate', tiers: ['leader'], object: '重要岗位人选',
        title: '重要岗位空缺：人选考察与平衡',
        body: '{place}两个重要岗位空缺，{upper}考察组下月来，班子成员各有推荐。定人既看业绩也看廉洁记录，定错了全域看。期限本月内。',
        robust: '先核廉洁与业绩，再上会定人选名单',
        aggressive: '力推自己的人，考察走过场',
        harmonious: '先派主持工作，考察成熟再任命',
        delay: '岗位先空着，等{upper}态度明朗' },
      { kind: 'candidate', tiers: ['central'], object: '部委省份人选',
        title: '部委与省份人选：考察名单要定',
        body: '两个部委与一个省份主官空缺，组织部门报来考察名单，常委们各有意见。人选定不定，改革与项目都等着牵头人。期限本月内。',
        robust: '按考察材料与廉洁记录逐个议，名单上会定',
        aggressive: '定信得过的人，考察结论后补',
        harmonious: '先明确主持工作，换届时一并安排',
        delay: '名单先压着，等各方意见收敛' },
      { kind: 'borrow', tiers: ['staff','inner','deputy','dept-chief','territorial','leader','central'],
        object: '借调与抽调',
        title: '{upper}要抽调骨干：放不放人',
        body: '{upper}点名抽调{unit}两名骨干去专班，期限半年。放人本职工作断档，不放得罪上级且专班考核挂钩。期限本月内。',
        robust: '放一人保一人，交接清单与期限写清',
        aggressive: '一个不放，本职工作优先',
        harmonious: '两人都放，临时抽人补位',
        delay: '先拖一拖，等专班名单定版' },
      { kind: 'assess-use', tiers: ['inner','deputy','dept-chief','territorial','leader','central'],
        object: '考核结果运用',
        title: '考核靠后干部：调整还是给机会',
        body: '年度考核两名{subordinate}靠后，一个年纪大、一个刚接手烂摊子。结果运用要兑现，调整怕寒心，不调整考核成摆设。期限本月内。',
        robust: '区分责任：烂摊子的给整改期，躺平的调整',
        aggressive: '两人一并调整，立规矩',
        harmonious: '先约谈提醒，半年后再评估',
        delay: '结果先不公布，明年再说' },
      /* 浅层人事政治（纵向主线口径）：考察谈话/组织安抚/站队风声
       * 只做事项层，影响信任与班子关系账；真人提名竞争与圈子经营
       * 留横向章节，接口见 MC.personnelPoliticsState。 */
      { kind: 'inspection-talk', tiers: ['inner','deputy','dept-chief','territorial','leader','central'],
        object: '考察谈话',
        title: '组织考察谈话：{upper}问你的工作与班子',
        body: '组织部门考察组约你谈话，问{unit}工作、班子配合和下一步打算。谈话记录进考察材料，答得虚实都留痕。期限本月内。',
        robust: '实事求是汇报：成绩、问题、班子分歧都摆明',
        aggressive: '只报成绩，顺带点几个人的问题',
        harmonious: '多谈班子集体，个人打算含糊带过',
        delay: '申请改期，先摸清考察组意图' },
      { kind: 'org-comfort', tiers: ['deputy','dept-chief','territorial','leader','central'],
        object: '组织安抚',
        title: '考察落选之后：组织部门来谈话安抚',
        body: '这一轮考察你没进名单，组织部门来谈话：肯定工作、说明名额有限、说明本轮名额与排序情况。态度记在组织眼里，班子里也在看你怎么接。期限本月内。',
        robust: '表态服从安排，工作清单照常推进',
        aggressive: '当面质疑考察公正，要求复核材料',
        harmonious: '感谢组织，私下请{upper}指点短板',
        delay: '情绪挂在脸上，重要工作先放一放' },
      { kind: 'stance-rumor', tiers: ['inner','deputy','dept-chief','territorial','leader','central'],
        object: '站队风声',
        title: '人事风声传遍{unit}：要不要表态站队',
        body: '{upper}调整的风声传开，{subordinate}分头来探你的态度，有人递话邀你一起去汇报工作。站错队伤前途，不表态也可能被记一笔。期限本月内。',
        robust: '不站队：按职责汇报工作，人事听组织安排',
        aggressive: '明确站队，抢先去汇报表忠心',
        harmonious: '两边都照顾到，工作照常、人情照走',
        delay: '装不知道，风声过了再说' }
    ],
    operations: [
      { kind: 'duty', tiers: ['staff','inner','deputy'], object: '值班与文件流转',
        title: '{unit}值班排班与文件积压',
        body: '{unit}值班表排不开，文件积压二十多件，{upper}催办两次。加班补还是砍流程，得定个规矩。期限本月内。',
        robust: '文件分级流转，值班轮换写进排班表',
        aggressive: '全员加班清积压，值班一人顶两班',
        harmonious: '先清急件，余件分批办结',
        delay: '按现有节奏慢慢清' },
      { kind: 'inspection-merge', tiers: ['dept-chief','territorial','leader'], object: '督查检查合并',
        title: '督查检查太多：{unit}要合并清单',
        body: '{place}一个月迎了六轮督查，{subordinate}都在填表。合并清单要得罪发文单位，不合并基层没时间干活。期限本月内。',
        robust: '同类督查合并一次，清单公开不再加码',
        aggressive: '督查一律暂停，先干活再说',
        harmonious: '先合并三轮，余下错峰安排',
        delay: '照旧迎检，材料专人应付' },
      { kind: 'meeting-merge', tiers: ['leader','central'], object: '会议文件精简',
        title: '会议文件精简：砍哪一半',
        body: '{unit}会议与文件比去年多三成，{subordinate}反映陪会填表占一半时间。精简清单要定，砍谁的会都得罪人。期限本月内。',
        robust: '定精简清单：同类会合并，文件只发执行版',
        aggressive: '会议砍半，部门自己协调',
        harmonious: '先砍重复会，重要会保留',
        delay: '发个通知倡导精简，照旧运行' },
      { kind: 'logistics', tiers: ['staff','inner','deputy','dept-chief','territorial','leader','central'],
        object: '后勤与信息化保障',
        title: '{unit}系统故障与保障经费',
        body: '{unit}业务系统三天两头故障，维修经费要追加，财政说先压一般性开支。系统停摆，窗口与考核都受影响。期限本月内。',
        robust: '先保核心系统，维修招标与经费排序公开',
        aggressive: '追加经费一次到位，系统全面升级',
        harmonious: '先修故障模块，升级排明年',
        delay: '系统带病运行，故障时人工登记' },
      { kind: 'emergency-duty', tiers: ['territorial','leader','central','dept-chief'], object: '应急值守安排',
        title: '汛期值守：{unit}排班与物资',
        body: '汛期临近，{unit}值守排班与应急物资要定，{subordinate}说人手不够。值守不到位出事要问责，物资买多了又占经费。期限本月内。',
        robust: '排班到人到点，物资按风险点配齐并演练',
        aggressive: '全员取消休假，物资加倍储备',
        harmonious: '重点点位加强值守，余点轮班',
        delay: '按去年方案执行，物资临汛再补' }
    ],
    temptation: [
      { kind: 'gift', tiers: ['staff','inner','deputy'], object: '礼品与宴请',
        title: '办事企业送来购物卡：收还是退',
        body: '刚办完手续的企业送来购物卡与宴请邀请，说只是感谢。收下当月绩效好看、关系顺畅，退回去对方怕你卡他下次手续。期限本月内。',
        robust: '当面退回并登记，手续按规矩办',
        aggressive: '收下购物卡，宴请也去，关系先处着',
        harmonious: '卡退回，宴请以工作餐名义参加',
        delay: '卡先放抽屉，过阵子再处理' },
      { kind: 'project-tempt', tiers: ['dept-chief','territorial'], object: '项目利益输送',
        title: '施工方许诺好处：项目节点换人情',
        body: '施工方私下许诺：项目验收放宽一格，给你亲属安排岗位并送干股。答应了节点提前、考核加分，查出来是红线。期限本月内。',
        robust: '拒绝并留痕，验收按标准逐项核',
        aggressive: '答应施工方，验收先过、好处后兑现',
        harmonious: '好处不要，验收尺度适当灵活',
        delay: '不表态，让施工方先干着看' },
      { kind: 'project-tempt', tiers: ['leader'], object: '招商利益围猎',
        title: '招商对象围猎：承诺换私人好处',
        body: '招商企业开出条件：土地与税收承诺给足，给你家人海外岗位与股权代持。签约了{place}项目落地、考核靠前，代持查出来全盘皆输。期限本月内。',
        robust: '承诺只写清单内的，私人好处当面拒绝并报告',
        aggressive: '先签约落地，代持安排以后再说',
        harmonious: '项目照谈，好处婉拒不报告',
        delay: '谈判先拖着，看企业诚意' },
      { kind: 'project-tempt', tiers: ['central'], object: '资本围猎',
        title: '资本围猎：政策口径换利益安排',
        body: '大型企业集团通过中间人递话：政策口径松一格，给亲属基金份额与顾问席位。松口了投资落地、数据好看，份额查出来是全国性丑闻。期限本月内。',
        robust: '口径按程序定，递话记录报告纪检',
        aggressive: '口径先松，份额安排走代持',
        harmonious: '口径不松，份额婉拒不报告',
        delay: '中间人先晾着，政策照常推进' },
      { kind: 'banquet', tiers: ['staff','inner'], object: '宴请与红包',
        title: '服务对象请吃饭塞红包：去还是不去',
        body: '刚帮着补齐材料的服务对象在楼下等你，说请吃个便饭，红包已经塞进文件袋。去不去、红包退不退，科长就在隔壁。期限今日内。',
        robust: '红包当面退回登记，饭也不去，材料按流程走',
        aggressive: '饭照吃红包收下，下次材料优先办',
        harmonious: '饭不去，红包退回但不登记',
        delay: '文件袋先放着，过几天再说' },
      { kind: 'relative-business', tiers: ['prov-leader'], object: '亲属经商围猎',
        title: '亲属经商围猎：全省项目分一杯羹',
        body: '大型企业提出与你亲属合办公司，承接{place}重点项目配套，股权代持、不用出资。答应了亲属一夜暴富、项目推进顺畅，查出来是全省震动的大案。期限今日内表态。',
        robust: '当面拒绝并报告，亲属经商情况主动申报核查',
        aggressive: '代持安排好，项目配套优先给这家公司',
        harmonious: '合办不要，配套项目正常招标不干预',
        delay: '先不表态，让企业把方案再做细' },
      { kind: 'fund-share', tiers: ['prov-leader'], object: '基金份额围猎',
        title: '产业基金份额：政策倾斜换干股',
        body: '资本方递话：{place}产业基金投向倾斜一格，给你家人基金干份额与顾问费。倾斜了投资数据好看、招商考核靠前，份额查出来前途尽毁。期限今日内。',
        robust: '投向按专家评审定，递话记录报告纪检',
        aggressive: '投向先倾斜，份额走代持',
        harmonious: '投向不倾斜，份额婉拒不报告',
        delay: '中间人先晾着，基金照常评审' },
      { kind: 'relative', tiers: ['inner','deputy','dept-chief','territorial','leader','central'],
        object: '亲属请托',
        title: '亲属请托：{subordinate}岗位打招呼',
        body: '亲属托你给{subordinate}岗位打招呼，对方条件差一截。打了招呼亲情过关、对方记恩，考察留痕查出来是违规用人。期限本月内。',
        robust: '不打招呼，亲属面前把规矩说清',
        aggressive: '给考察组递话，条件放宽一格',
        harmonious: '只问进度不施压，结果听天由命',
        delay: '先答应看看，拖到考察结束' }
    ],
    crisis: [
      { kind: 'window', tiers: ['staff','inner'], object: '窗口突发冲突',
        title: '窗口冲突视频上网：先回应还是先核实',
        body: '{unit}窗口与群众冲突的视频上了网，{upper}要求两小时内回应。事实还没核清，回应错了二次舆情，不回应热度继续涨。期限今日内。',
        robust: '先核事实再回应，处理结果同步公开',
        aggressive: '先发声明定性，责任人停职',
        harmonious: '先道歉安抚，核查后公布处理',
        delay: '等热度过去再统一回应' },
      { kind: 'safety', tiers: ['deputy','dept-chief','territorial'], object: '安全生产突发',
        title: '辖区作坊起火：处置与问责口径',
        body: '{place}一处作坊起火，两人受伤，视频已在传播。先救人灭火还是先查责任，{upper}等你的处置口径。期限今日内。',
        robust: '亲自到场指挥救援，进展滚动公开，责任同步核查',
        aggressive: '全面停产整顿，先压舆情再说',
        harmonious: '属地先处置，{unit}补物资与医疗',
        delay: '等消防报告出来再表态' },
      { kind: 'safety', tiers: ['leader'], object: '重大突发事件',
        title: '{place}重大突发：指挥与发布口径',
        body: '{place}发生安全生产事故，多人被困，{upper}主要领导已打电话。救援、发布、问责三条线都要你定调，定错一条全盘被动。期限今日内。',
        robust: '亲自指挥救援，发布实数，问责按责任链推进',
        aggressive: '先控制信息发布，救援与问责内部推进',
        harmonious: '分管领导先处置，你坐镇协调发布',
        delay: '等事故调查初步结论再定调' },
      { kind: 'safety', tiers: ['central'], object: '全国性风险处置',
        title: '全国性风险苗头：部委省份联动处置',
        body: '多省出现同类风险苗头，部委口径不一，省份等中央定调。处置慢了扩散，处置重了误伤正常运行。期限本月内。',
        robust: '定全国处置口径，部委分工与省份节点公开',
        aggressive: '全国一刀切停整，先压风险再说',
        harmonious: '重点省份先处置，经验扩面',
        delay: '先摸底汇总，下月再定口径' },
      { kind: 'lost-file', tiers: ['staff','inner'], object: '材料丢失突发',
        title: '群众材料找不到了：窗口堵了人',
        body: '群众来取回材料，登记本上有、柜子里没有，窗口围了一圈人拍照。先认错补办还是先查登记，科长等你处置。期限今日内。',
        robust: '当面致歉登记，调监控查流转，补办时限写清',
        aggressive: '先让群众回去等通知，内部慢慢查',
        harmonious: '先补办一份，流转责任随后核',
        delay: '说系统故障，让群众明天再来' },
      { kind: 'major-accident-prov', tiers: ['prov-leader'], object: '跨市重大突发',
        title: '{place}跨市重大事故：全省指挥与发布',
        body: '{place}两市交界发生重大事故，多人被困，市州口径不一，中央已来电询问。救援力量跨市调度、发布实数、问责范围都要你定调。期限今日内。',
        robust: '亲自指挥跨市救援，伤亡实数滚动发布，问责按责任链推进',
        aggressive: '先统一发布口径压热度，救援内部推进',
        harmonious: '分管副省长先处置，你坐镇协调两市',
        delay: '等事故调查初步结论再定调' },
      { kind: 'prov-opinion', tiers: ['prov-leader'], object: '全省舆情突发',
        title: '全省性舆情发酵：厅局口径打架',
        body: '一条涉及{place}多厅局的舆情发酵，各厅局回应互相矛盾，群众追问省里态度。定调慢了谣言成真，定调错了全省被动。期限今日内。',
        robust: '核实事实后全省统一发布，矛盾口径当场纠正',
        aggressive: '先定性追责造谣者，事实随后公布',
        harmonious: '先发布已知事实，争议部分说明核查中',
        delay: '等热度降下来再统一回应' },
      { kind: 'rumor', tiers: ['deputy','dept-chief','territorial','leader','central'],
        object: '舆情谣言处置',
        title: '谣言扩散：{unit}辟谣与追责',
        body: '一条关于{unit}的谣言在本地群扩散，半真半假最难辟。追责怕扩大影响，不追责谣言成真。期限本月内。',
        robust: '逐条核事实辟谣，造谣源头依法处理',
        aggressive: '先抓造谣者，辟谣随后',
        harmonious: '只辟谣不追责，热度自降',
        delay: '不回应，谣言自己会散' }
    ],
    pleading: [
      { kind: 'relative-post', tiers: ['staff','inner','deputy'], object: '亲属岗位请托',
        title: '老领导打来电话：亲属岗位能不能照顾',
        body: '老领导亲自打电话，亲属报考{unit}岗位差一名进面试，问能不能「灵活掌握」。答应了人情到位，留痕查出来是违规用人；拒绝怕寒了老领导的心。期限今日内答复。',
        robust: '当面说明按成绩排序，电话内容登记留痕',
        aggressive: '给考察环节递话，面试分照顾一格',
        harmonious: '只答应问清政策，不承诺结果',
        delay: '先含糊应下，等名单公布再解释' },
      { kind: 'case-plead', tiers: ['deputy','dept-chief','territorial'], object: '案件与处罚说情',
        title: '企业负责人托人说情：处罚能不能降格',
        body: '被处罚企业负责人托{subordinate}递话：罚款降一格、停产改整改，年底给{unit}赞助活动经费。降格了企业活下来、关系顺畅，案卷留痕经不起复查。期限今日内。',
        robust: '按裁量基准办，递话与赞助一并登记拒绝',
        aggressive: '处罚降格，赞助以活动经费名义收下',
        harmonious: '处罚不降，分期缴纳给企业喘息',
        delay: '案子先压着，等风头过去再下决定书' },
      { kind: 'project-plead', tiers: ['dept-chief','territorial','leader'], object: '项目审批说情',
        title: '{upper}秘书递话：项目审批排个队',
        body: '{upper}秘书私下递话：某企业项目审批卡在{unit}，能不能排到前面、容缺受理。办了上级满意、企业记恩，排队秩序与容缺边界查出来都是问题。期限今日内。',
        robust: '按排队与容缺清单办，递话情况书面报告',
        aggressive: '插队容缺受理，材料后补',
        harmonious: '不插队，派专人指导补齐材料',
        delay: '先答应研究，拖到材料齐全再说' },
      { kind: 'personnel-plead', tiers: ['leader'], object: '干部任用说情',
        title: '班子成员私下说情：{subordinate}提拔照顾',
        body: '班子成员私下找你：{subordinate}里有人跟他多年，这次提拔能不能照顾，考察材料「可以完善」。照顾了班子团结，考察留痕与群众反映都对不上。期限今日内表态。',
        robust: '按考察与业绩上会，私下说情当面回绝留痕',
        aggressive: '考察材料完善一格，人先提起来',
        harmonious: '这次不提，下轮岗位优先考虑',
        delay: '先不表态，等考察组意见出来再说' },
      { kind: 'colleague-plead', tiers: ['staff','inner'], object: '同事托办手续',
        title: '同事托你插队办手续：帮还是不帮',
        body: '同事私下托你：亲戚的手续卡在窗口，能不能插个队、材料缺一项先过。帮了同事记情，窗口记录与排队群众都看得见。期限今日内。',
        robust: '按排队与材料清单办，帮着把缺项列清',
        aggressive: '插队容缺先过，材料后补',
        harmonious: '不插队，陪着去窗口问清补法',
        delay: '先答应看看，拖到手续办完' },
      { kind: 'enterprise-plead', tiers: ['prov-leader'], object: '省属企业说情',
        title: '省属企业负责人说情：亏损项目续贷',
        body: '省属企业负责人当面说情：亏损项目续贷再给一年，保住就业与数据。续了企业活、考核稳，债务窟窿越滚越大，审计迟早找上门。期限今日内。',
        robust: '按债务风险评估定，续贷与重组方案上会公开',
        aggressive: '先续贷保数据，重组以后再说',
        harmonious: '续一半，同步启动资产处置',
        delay: '先拖一拖，等审计口径明朗' },
      { kind: 'personnel-plead-prov', tiers: ['prov-leader'], object: '厅局人事说情',
        title: '老领导为厅局人选说情：照顾一格',
        body: '退休老领导亲自打电话：某厅局副职人选是他带过的人，考察能不能照顾一格。照顾了人情到位，考察材料与群众反映对不上，全省干部都看着。期限今日内答复。',
        robust: '按考察排序上会，电话内容登记并向老领导说明',
        aggressive: '考察结论照顾一格，人先定下来',
        harmonious: '这次不提，合适岗位再优先考虑',
        delay: '含糊应下，等名单公布再解释' },
      { kind: 'policy-plead', tiers: ['central'], object: '政策口径说情',
        title: '地方主要领导说情：政策口径松一格',
        body: '地方主要领导当面说情：某项政策口径能不能对{place}松一格，项目与数据都等着。松口了地方记恩、投资落地，其他省份马上来要同等待遇，口径再也收不回。期限今日内。',
        robust: '口径全国统一，困难走正式请示程序',
        aggressive: '口头松口，文件口径不变',
        harmonious: '试点授权先行，成效评估后扩面',
        delay: '先听汇报，口径下月再定' }
    ],
    linkage: [
      { kind: 'transfer', tiers: ['staff','inner'], object: '跨科室转交推诿',
        title: '事项转交三圈：{unit}与邻科室推诿',
        body: '一件群众事项在{unit}与邻科室之间转了三圈，都说不归自己管。{upper}让你牵头定归属，定给谁谁不高兴。期限本月内。',
        robust: '按职责清单定牵头，时限写进转交单',
        aggressive: '直接退回邻科室，不再接收',
        harmonious: '两家各办一段，先解决群众诉求',
        delay: '先登记安抚，等{upper}明确归属' },
      { kind: 'joint', tiers: ['deputy','dept-chief','territorial'], object: '联合执法配合',
        title: '联合行动：{unit}与兄弟单位分工',
        body: '县里组织联合行动，{unit}与兄弟单位为牵头与经费吵起来，{subordinate}等分工表。行动日期已定，分工不定就黄。期限本月内。',
        robust: '定牵头与经费分担，行动节点对表公开',
        aggressive: '抢牵头抢经费，兄弟单位配合即可',
        harmonious: '轮流牵头，经费各担一半',
        delay: '行动先延期，分工慢慢谈' },
      { kind: 'joint', tiers: ['leader'], object: '跨部门联动机制',
        title: '部门互为前置：{place}联动机制要定',
        body: '{place}三个部门审批互为前置，企业跑了半年。联动机制要你拍板：并联审批伤部门权力，不改营商环境考核垫底。期限本月内。',
        robust: '并联审批定清单，部门时限与逾期责任公开',
        aggressive: '通报推诿部门，取消其前置条件',
        harmonious: '先并联无争议事项，争议项专题协调',
        delay: '让部门再协调一轮' },
      { kind: 'joint', tiers: ['central'], object: '部委省份联动',
        title: '部委与省份联动：数据与口径打架',
        body: '部委数据与省份报送对不上，改革试点口径各说各话。联动机制不定，基层重复填报、考核无所适从。期限本月内。',
        robust: '定统一口径与数据接口，试点省份先行验证',
        aggressive: '以部委口径为准，省份无条件执行',
        harmonious: '双轨运行一季，再并轨',
        delay: '先摸底，下季再定机制' },
      { kind: 'upper-coord', tiers: ['inner','deputy','dept-chief','territorial','leader','central'],
        object: '上下联动请示',
        title: '请示{upper}两月未复：催还是先干',
        body: '{unit}请示{upper}的事项压了两个月，项目节点等不起。催办怕得罪，先干怕越界，{subordinate}都在看你的态度。期限本月内。',
        robust: '书面催办并报风险，无争议部分先行',
        aggressive: '先干了再说，责任我担',
        harmonious: '电话沟通探口径，节点适当顺延',
        delay: '继续等批复，节点往后排' }
    ]
  };
  I.nonLineText = function nonLineText(text, ctx) {
    return String(text).replace(/\{upper\}/g, ctx.upper).replace(/\{unit\}/g, ctx.unit)
      .replace(/\{subordinate\}/g, ctx.subordinate).replace(/\{place\}/g, ctx.place)
      .replace(/\{title\}/g, ctx.title);
  }
  I.nonLineCadence = function nonLineCadence(profile) {
    var tier = I.nonLineTier(profile);
    if (tier === 'staff') return 3;
    if (tier === 'inner' || tier === 'territorial') return 2;
    return 1;
  }
  MC.createNonLineMatter = function (core, profile, identityClass, forceCategory, opts) {
    opts = opts || {};
    var sudden = !!opts.sudden;
    var month = Math.max(1, core.month || 1);
    var ctx = I.nonLineContext(profile, core && core.seed);
    var category = forceCategory || I.pickCareer(core, I.NONLINE_CATEGORIES, function (c) {
      return { kind: 'nonline-category:' + c, topic: 'nonline|' + c };
    }, { record: true, placeSeed: ctx.place });
    var pool = I.NONLINE_POOLS[category].filter(function (it) {
      if (it.tiers.indexOf(ctx.tier) >= 0) return true;
      /* 省主官非突发类（人事/运转/联动）沿用主官池；突发三类有专属池不混。 */
      return ctx.tier === 'prov-leader' &&
        ['temptation','pleading','crisis'].indexOf(category) < 0 &&
        it.tiers.indexOf('leader') >= 0; });
    if (!pool.length) pool = I.NONLINE_POOLS[category];
    var item = I.pickCareer(core, pool, function (it) {
      return { kind: 'nonline-' + category + ':' + it.kind,
        topic: 'nonline|' + category + '|' + it.object, form: it.kind };
    }, { record: true, placeSeed: ctx.place });
    var seedId = 'nonline-' + category + '-' + item.kind + '-' + month;
    if (core.matters.some(function (m) { return m.seedId === seedId; })) return null;
    /* 决策形态轮换：同类非条线事项每轮换决策对象（定规则/定排序/
     * 追责验收/补资源），标题正文选项跟着变，不再同题原样复演
     * （县委书记 topic 重复率上升主因之一：五类各12件同题）。 */
    var nlCycle = I.careerCount(core, 'kind', 'nonline-' + category + ':' + item.kind);
    var nlForms = [
      { key: 'rule', suffix: '规则先定清', tail: '这轮要定的是规则口径，定不清下面各办各的。',
        robustTail: '，规则清单同步公开', aggressiveTail: '，违规的通报追责',
        harmoniousTail: '，先统一刚性规则', delayTail: '，规则下月再定' },
      { key: 'order', suffix: '排序与盘子', tail: '这轮要定的是先后排序与资源盘子，先给谁、谁排队。',
        robustTail: '，排序依据公开不留暗箱', aggressiveTail: '，插队的取消资格',
        harmoniousTail: '，先保最急部分其余排期', delayTail: '，排序等盘子明朗再定' },
      { key: 'account', suffix: '追责与验收', tail: '这轮要定的是责任与验收，上轮处置结果要当面交账。',
        robustTail: '，验收结果与责任人一并公示', aggressiveTail: '，追究失职责任',
        harmoniousTail: '，先验收无争议部分', delayTail: '，验收下季再说' },
      { key: 'resource', suffix: '补资源与人手', tail: '这轮卡在资源与人手，补不补、补给谁要拍板。',
        robustTail: '，资源补到刀刃上并公开', aggressiveTail: '，资源全压这一件',
        harmoniousTail: '，先补一半见效再追加', delayTail: '，资源等下季盘子' }
    ];
    var nlForm = nlForms[(nlCycle - 1) % nlForms.length];
    /* 诱惑类不拼形态尾巴（审计5）：接受选项拼「违规的通报追责」
     * 语义冲突，靠围猎母题轮换区分，不靠尾巴。 */
    var useNlForm = nlCycle > 1 && category !== 'temptation' && category !== 'pleading';
    var centralRole = ctx.tier === 'central' ? MC.playerTeamRole(profile) : null;
    var effectsByCategory = {
      personnel: { robust: { perf: 87, trust: 2, team: 0, rep: 2, risk: -2 },
        aggressive: { perf: 78, trust: 0, team: 3, rep: -1, risk: 4 },
        harmonious: { perf: 79, trust: 1, team: 2, rep: 1, risk: 1 },
        delay: { perf: 48, trust: -2, team: -1, rep: -2, risk: 5 } },
      operations: { robust: { perf: 86, trust: 1, team: 2, rep: 2, risk: -2 },
        aggressive: { perf: 80, trust: 1, team: -3, rep: 1, risk: 3 },
        harmonious: { perf: 78, trust: 1, team: 3, rep: 1, risk: 1 },
        delay: { perf: 50, trust: -2, team: 0, rep: -2, risk: 4 } },
      temptation: { robust: { perf: 88, trust: 3, team: -2, rep: 2, risk: -3 },
        aggressive: { perf: 84, trust: 1, team: 4, rep: 1, risk: 5 },
        harmonious: { perf: 76, trust: 1, team: 2, rep: 0, risk: 2 },
        delay: { perf: 52, trust: -2, team: 0, rep: -2, risk: 6 } },
      pleading: { robust: { perf: 87, trust: 2, team: -2, rep: 3, risk: -3 },
        aggressive: { perf: 76, trust: 0, team: 3, rep: -1, risk: 5 },
        harmonious: { perf: 78, trust: 1, team: 1, rep: 1, risk: 2 },
        delay: { perf: 50, trust: -2, team: -1, rep: -2, risk: 5 } },
      crisis: { robust: { perf: 90, trust: 3, team: 1, rep: 4, risk: -3 },
        aggressive: { perf: 80, trust: 2, team: -2, rep: 1, risk: 4 },
        harmonious: { perf: 79, trust: 1, team: 3, rep: 2, risk: 1 },
        delay: { perf: 42, trust: -4, team: -1, rep: -5, risk: 8 } },
      linkage: { robust: { perf: 87, trust: 2, team: 2, rep: 2, risk: -2 },
        aggressive: { perf: 76, trust: 0, team: -3, rep: 0, risk: 4 },
        harmonious: { perf: 80, trust: 1, team: 3, rep: 1, risk: 1 },
        delay: { perf: 50, trust: -2, team: -1, rep: -2, risk: 5 } }
    }[category];
    var options = ['robust','aggressive','harmonious','delay'].map(function (strategy) {
      var fx = Object.assign({}, effectsByCategory[strategy]);
      if (strategy === 'delay') fx.riskEntry = item.object + '拖延';
      var label = I.nonLineText(item[strategy], ctx) +
        (useNlForm ? nlForm[strategy + 'Tail'] : '');
      /* 中央座位分化：主席定规则/作风/问责，总理定盘子/排序/成本，
       * 同一非条线母题不得逐字进两个座位。 */
      if (centralRole === 'chairman')
        label += '，' + item.object + { robust: '的规则清单全国统一公开',
          aggressive: '的问责尺度到部委省份主要负责人',
          harmonious: '先统一刚性规则，弹性部分留省份细化',
          delay: '等常委会定调后再下发口径' }[strategy];
      else if (centralRole === 'premier')
        label += '，' + item.object + { robust: '的盘子与排序政务院对表公开',
          aggressive: '的执行成本压减，部委省份分担',
          harmonious: '先保刚性部分，非急需分期排',
          delay: '等盘子测算齐全再切分' }[strategy];
      return { label: label, strategy: strategy, effects: fx,
        redline: strategy === 'aggressive' &&
          (category === 'temptation' || category === 'pleading' ||
           category === 'personnel') };
    });
    var pp = MC.placeProfileFor(profile, null, core && core.seed);
    /* 属地画像句只在相关时出现：人事事项且班子座位才提班子磨合，
     * 正文真涉及经费/财政才提财政压力，其余不硬塞。 */
    var clause = ctx.tier === 'central' ? null
      : category === 'personnel' && MC.isLeadershipProfile(profile)
        ? I.placeClause(pp, 'personnel', month)
      : /经费|财政|预算|资金|拨付/.test(item.body)
        ? I.placeClause(pp, 'fiscal', month) : null;
    var nlTitle = I.nonLineText(item.title, ctx) +
      (centralRole === 'chairman' ? '：定规则与问责尺度'
        : centralRole === 'premier' ? '：定盘子与排序' : '') +
      (useNlForm ? '（' + nlForm.suffix + '）' : '');
    var nlBody = I.nonLineText(item.body, ctx) +
      (centralRole === 'chairman'
        ? '主席要定的是' + item.object + '的规则、作风与问责尺度，部委省份都看着口径。'
        : centralRole === 'premier'
        ? '总理要定的是' + item.object + '的盘子、排序与执行成本，副总理们等着分工。' : '') +
      (useNlForm ? nlForm.tail : '') +
      (clause ? clause.text + '。' : '');
    var matter = MC.createMatter(core, {
      seedId: seedId, title: nlTitle,
      body: nlBody,
      source: sudden ? 'emergency' : 'nonline-' + category,
      identityClass: identityClass || 'line',
      channel: sudden ? 'sudden' : 'nonline',
      kind: sudden ? 'emergency' : 'matter', weight: 2,
      interrupt: sudden,
      sudden: sudden ? { category: category, label: I.SUDDEN_LABELS[category],
        /* 原定义：围猎/说情考坚守本心，突发考处置能力。 */
        exam: category === 'crisis' ? 'disposal' : 'integrity',
        tier: ctx.tier } : null,
      urgency: sudden ? 100 : 76 + Math.floor(I.hash(seedId) * 12),
      impact: 60 + Math.floor(I.hash(seedId + 'i') * 24),
      seatProfileId: profile.id,
      seat: { line: profile.line, band: profile.band, kind: 'chief', scope: profile.scope },
      seedLine: profile.line,
      inboxSourceKind: sudden ? 'emergency' : 'nonline-' + category,
      attentionCost: sudden ? 0 : 1,
      resources: { attention: sudden ? 0 : 1 },
      deadlineMonth: sudden ? month : month + 2, place: ctx.place,
      actors: [{ role: 'nonline-counterparty', name: ctx.upper },
        { role: 'nonline-subordinate', name: ctx.subordinate }],
      context: { object: item.object,
        objectKey: item.object + (centralRole ? ':' + centralRole : '') +
          (useNlForm ? ':' + nlForm.key : ''),
        opponent: ctx.upper, resource: I.NONLINE_LABELS[category],
        sticking: { temptation: '好处收不收的边界', pleading: '人情与程序的边界',
          crisis: '处置时限与责任', personnel: '人选与程序', operations: '运转与责任分工',
          linkage: '牵头与配合责任' }[category] || '责任边界', deadlineText: '本月内',
        decisionObject: item.object + '怎么定', form: item.kind,
        /* 同时只跑一条联动链：已有链在途的联动件按普通件办，
         * 不叠链刷环。 */
        chain: category === 'linkage' && !sudden &&
          !core.matters.some(function (x) {
            return x.context && x.context.chain &&
              ['inbox','active','escalated'].indexOf(x.status) >= 0;
          }) &&
          !(core.consequences || []).some(function (c) {
            return c.kind === 'linkage-next' && c.status === 'pending';
          }) ? {
          id: 'chain-' + month + '-' + item.kind, ring: 1,
          object: item.object, tier: ctx.tier, place: ctx.place } : null },
      nonLine: { category: category, label: I.NONLINE_LABELS[category],
        tier: ctx.tier, kind: item.kind },
      options: options
    });
    if (sudden) {
      MC.transition(core, matter, 'active', '突发层强制弹窗处置，不占亲办名额');
      core.suddenLastMonth = month;
      core.suddenLog = core.suddenLog || [];
      core.suddenLog.push({ month: month, category: category, tier: ctx.tier,
        title: matter.title, seatTitle: profile.title });
      if (core.agenda && core.agenda.month === month) {
        core.agenda.incidentIds = core.agenda.incidentIds || [];
        if (core.agenda.incidentIds.indexOf(matter.id) < 0)
          core.agenda.incidentIds.push(matter.id);
      }
    } else {
      core.nonLineLastMonth = month;
      core.nonLineLog = core.nonLineLog || [];
      core.nonLineLog.push({ month: month, category: category, tier: ctx.tier,
        title: matter.title, seatTitle: profile.title });
    }
    I.recordRepetition(core, matter);
    core.supplyLog = core.supplyLog || [];
    core.supplyLog.push({ month: month, profileId: profile.id, seedId: seedId,
      seedLine: profile.line, fresh: true, channel: sudden ? 'sudden' : 'nonline' });
    return matter;
  };
  /* 非条线到期判断：按座位层级定频率，占比受控（主官/局长每月
   * 1件约占收件箱1/8~1/6，双重/高配每3月1件，科员每3月1件）。 */
  MC.nonLineDue = function (core, profile, cadenceOverride) {
    var month = Math.max(1, core.month || 1);
    if (core.matters.some(function (m) {
      return m.channel === 'nonline' && m.createdMonth === month &&
        m.seatProfileId === profile.id; })) return false;
    var cadence = cadenceOverride || I.nonLineCadence(profile);
    return month - (core.nonLineLastMonth || 0) >= cadence;
  };

  /* 突发层调度（恢复原设计频率，OPEN-ITEMS 校准）：每年次数权重
   * [0.38,0.42,0.16,0.04]（0/1/2/3 次，均值约 0.87 次/年），同年
   * 两次间隔至少 2 个月，首月不出（入职先站稳）。类别围猎/说情/
   * 突发轮换不连重。确定性哈希排期：同种子同生涯可复现，读档不重抽
   * （suddenLog 已记月份直接跳过）。 */
  MC.suddenScheduleMonths = function (core, year) {
    var seed = (core.seed || 20261218) + '|sudden|' + year;
    var roll = I.hash(seed + '|count');
    var count = roll < 0.38 ? 0 : roll < 0.80 ? 1 : roll < 0.96 ? 2 : 3;
    var months = [], guard = 0;
    while (months.length < count && guard++ < 40) {
      var m = 2 + Math.floor(I.hash(seed + '|m' + guard) * 11); /* 年内 2-12 月 */
      if (months.every(function (x) { return Math.abs(x - m) >= 2; }))
        months.push(m);
    }
    return months.sort(function (a, b) { return a - b; });
  };
  MC.maybeGenerateSudden = function (core, profile) {
    var month = Math.max(1, core.month || 1);
    if (month < 2) return null;
    core.suddenLog = core.suddenLog || [];
    if (core.suddenLog.some(function (x) { return x.month === month; })) return null;
    if (core.matters.some(function (m) {
      return (m.interrupt || m.sudden) &&
        ['inbox','active','escalated'].indexOf(m.status) >= 0; })) return null;
    if (core.suddenLastMonth && month - core.suddenLastMonth < 2) return null;
    var year = Math.ceil(month / 12), monthInYear = ((month - 1) % 12) + 1;
    if (MC.suddenScheduleMonths(core, year).indexOf(monthInYear) < 0) return null;
    var lastCat = core.suddenLog.length ?
      core.suddenLog[core.suddenLog.length - 1].category : null;
    var roll = I.hash((core.seed || 20261218) + '|sudden-cat|' + month);
    var category = roll < 0.4 ? 'temptation' : roll < 0.75 ? 'pleading' : 'crisis';
    if (category === lastCat)
      category = I.SUDDEN_CATEGORIES[(I.SUDDEN_CATEGORIES.indexOf(category) + 1) % 3];
    var identityClass = (MC.isLeadershipProfile(profile) ||
      (MC.dualIdentityFor && MC.dualIdentityFor(profile)) ||
      (MC.gaopeiFor && MC.gaopeiFor(profile))) ? 'team' : 'line';
    return MC.createNonLineMatter(core, profile, identityClass, category,
      { sudden: true });
  };

  /* ===== [MC-16] 联动链 ===== */
  /* ---- 联动链（恢复原设计七链的轻版）----
   * 跨机关联动不是单件：亲自定案后下一环两月后到，上一环档位
   * 决定下一环难易；三环走完（定分工→核边界/经费→验收回访）。
   * 交办处置不启动链（链要本人定案才咬合），每月至多一环到箱
   * 由两月间隔保证。 */
  I.LINKAGE_STAGES = {
    staff: ['邻科室定归属与时限', '科长协调人手与材料', '群众回访确认办结'],
    inner: ['处室之间定牵头与时限', '分管副职协调资源与口径', '验收回访与群众确认'],
    deputy: ['兄弟单位定分工与经费', '财政审计核经费边界', '联合验收与责任交账'],
    'dept-chief': ['兄弟单位定分工与经费', '财政审计核经费边界', '联合验收与责任交账'],
    territorial: ['村社区与站所定分工', '乡镇财政核经费与补贴', '群众回访与公示验收'],
    leader: ['部门联席定联动机制', '财政纪检核权力与经费边界', '督查验收与考核兑现'],
    'prov-leader': ['厅局联席定全省机制', '财政审计核资金与政策边界', '全省督查验收与通报'],
    central: ['部委定统一口径', '省份试点验证', '全国扩面评估与定版']
  };
  MC.scheduleLinkageNext = function (core, matter, option) {
    var chain = matter.context.chain;
    return MC.scheduleConsequence(core, { originMatterId: matter.id,
      kind: 'linkage-next', dueMonth: Math.max(1, core.month || 1) + 2,
      payload: { linkageNext: { chainId: chain.id, ring: chain.ring + 1,
        object: chain.object, tier: chain.tier, place: chain.place,
        prevStrategy: option.strategy || 'robust',
        prevTitle: matter.title,
        seatProfileId: matter.seatProfileId || core.seatProfileId || null,
        seedLine: matter.seedLine, identityClass: matter.identityClass } } });
  };
  MC.createLinkageRing = function (core, spec) {
    var stages = I.LINKAGE_STAGES[spec.tier] || I.LINKAGE_STAGES['dept-chief'];
    var stage = stages[Math.min(spec.ring, 3) - 1];
    var hard = spec.prevStrategy === 'delay' || spec.prevStrategy === 'aggressive';
    var profile = core.seatProfile || MC.seatProfileFor(core.seatProfileId) ||
      MC.SEAT_PROFILES['county-mca-chief'];
    /* 联动链绑原座位：payload 带上一环座位章，到期时已换
     * 座位则整链移交继任者关闭，不按新座位盖章重生进新箱
     * （此前无条件用当前 profile 盖章，旧属地联动串新座位）。 */
    if (spec.seatProfileId && profile && spec.seatProfileId !== profile.id)
      return null;
    if (spec.place && profile && profile.place &&
        spec.place !== profile.place)
      return null;
    var matter = MC.createMatter(core, {
      seedId: 'linkage-' + spec.chainId + '-ring' + spec.ring,
      title: spec.object + '：' + stage,
      body: '上次定的「' + spec.object + '」推进到' + stage + '。' +
        (spec.prevStrategy === 'robust' ? '上一环分工定得清，这一环各方按单推进，只剩边界要核。' :
         spec.prevStrategy === 'harmonious' ? '上一环各让了一步，这一环争议部分要当面定清。' :
         spec.prevStrategy === 'aggressive' ? '上一环强推留了反弹，这一环对方带着意见来谈。' :
         '上一环拖了，这一环期限和争议都放大了。') + '期限本月内。',
      source: 'linkage-chain', kind: 'matter', weight: 2,
      urgency: hard ? 92 : 82, impact: 68,
      seatProfileId: spec.seatProfileId || profile.id,
      seedLine: spec.seedLine || profile.line,
      identityClass: spec.identityClass || 'line', place: spec.place,
      inboxSourceKind: 'linkage-chain', attentionCost: 1,
      deadlineMonth: Math.max(1, core.month || 1) + 1,
      context: { object: spec.object, opponent: '联动各方', resource: '联动机制与经费',
        sticking: stage, deadlineText: '本月内',
        decisionObject: stage + '怎么定', form: 'linkage-ring-' + spec.ring,
        chain: { id: spec.chainId, ring: spec.ring, object: spec.object,
          tier: spec.tier, place: spec.place } },
      options: [
        { label: '按上一环口径定清：' + stage + '，责任与时限公开',
          strategy: 'robust', effects: { perf: 87, trust: 2, team: 2, rep: 2, risk: -2 } },
        { label: '强压各方接受：' + stage + '一律按我方方案',
          strategy: 'aggressive', effects: { perf: 76, trust: 0, team: -3, rep: 0, risk: 4 } },
        { label: '各让一步：' + stage + '先定无争议部分',
          strategy: 'harmonious', effects: { perf: 80, trust: 1, team: 3, rep: 1, risk: 1 } },
        { label: '这一环先放一放，等各方意见收敛',
          strategy: 'delay', effects: { perf: 50, trust: -2, team: -1, rep: -2, risk: 5,
            riskEntry: spec.object + '联动链拖延' } }
      ]
    });
    MC.transition(core, matter, 'active', '联动链下一环到箱');
    I.recordRepetition(core, matter);
    return matter;
  };
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
