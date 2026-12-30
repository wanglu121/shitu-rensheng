/* ============================================================================
 * L0-config / posts.js —— 岗位生成与职务头衔（3.3、3.3.7、3.3.8、6.5、6.7）
 * ----------------------------------------------------------------------------
 * 这一层只放数据与查表规则，不做显示。三个来源：
 *
 *   3.3   五级：乡镇 / 县区 / 市州 / 省 / 全国
 *         内设机构自下而上：科（股）→ 处（科）→ 司（局、厅）
 *         对应等级：科员、主任科员、副科长至科长、副处长至处长
 *         乡镇不设业务局，由政府统一调度（P0103）；县以下设股（P0106）
 *
 *   3.3.7 领导职务与级别总表：同一职级在不同系统里叫法不同，
 *         法检监镜像对标同级政府副职、常务副职高配半级、公安正职由政府副职兼任。
 *
 *   3.3.8 职务头衔生成格式：一人所兼全部职务串成一条。
 *         ① 委员会及委员会部门职务  ② 本机关组委会职务  ③ 行政职务
 *         段内用「、」，段间用「，」，非本职兼任末尾标「（兼）」。
 *
 *   6.5   候选岗位数现行值（用户 2026-11-08/09 调整，真源为 move.slots）：
 *         晋升 8 岗、闲职 2 岗、重用 6 岗、轮岗 4 岗、降级 1 岗；
 *         「职级标注严格取自 3.3.7，不得臆造」。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var P = {};

  /* --------------------------------------------------------------------------
   * 一、五级与阶梯（3.3）
   * ------------------------------------------------------------------------ */
  P.BANDS = ['town', 'county', 'city', 'province', 'central'];
  P.BAND_NAME = {
    town: '乡镇', county: '县区', city: '地级市', province: '省', central: '中央'
  };

  /* 本级政府叫法（3.3 P0103：全国＝政务院；省设 XX 厅；市/县设 XX 局；乡镇不设业务局） */
  P.GOV_NAME = {
    town: '人民政府', county: '人民政府', city: '人民政府',
    province: '人民政府', central: '政务院'
  };
  P.DEPT_SUFFIX = { town: '', county: '局', city: '局', province: '厅', central: '部' };

  /* 内设机构两级叫法：第一级（司/处/科/股）、第二级（处/科/股） */
  P.INNER = {
    central: { l1: '司', l2: '处', l3: '科' },
    province: { l1: '处', l2: '科', l3: null },
    city:     { l1: '科', l2: null, l3: null },
    county:   { l1: '股', l2: null, l3: null },
    town:     { l1: null, l2: null, l3: null }
  };

  /* --------------------------------------------------------------------------
   * 二、职级 → 职务名（3.3 阶梯 + 3.3.7 对标）
   *    M0 1c 新体系：lv 索引对应 ranks.js 0 科员 / 1 四级主任科员 / 2 二级主任科员 /
   *    3 副科 … 12 正国 / 13 主席。旧「主任科员」一档拆为「四主」「二主」两档，其后各档 +1。
   *    lv2 显示名按 band 区分（用户 2026-12-04 拍板）：县/乡有股级岗 → 「股长」；
   *    市/省/中央只有二级主任科员职级、无股长岗位 → 「二级主任科员」。
   *    取不到就是 null（该层级没有这个职务）。
   *    新建制（用户 2026-12-12 纠正）：部委内设 司→处→科 三级，lv3 副科长、
   *    lv4 科长是建制内领导职务，不改职级名。
   * ------------------------------------------------------------------------ */
  P.TITLE = {
    central: ['科员', '四级主任科员', '二级主任科员', '副科长', '科长', '副处长', '处长',
               '副司长', '司长', '副部长', '部长', '副总理', '总理'],
    province: ['科员', '四级主任科员', '二级主任科员', '副科长', '科长', '副处长', '处长',
               '副厅长', '厅长', '副省长', '省长', null, null],
    city:     ['科员', '四级主任科员', '二级主任科员', '副科长', '科长', '副局长', '局长',
               '副市长', '市长', null, null, null],
    county:   ['科员', '四级主任科员', '股长', '副局长', '局长', '副县长', '县长',
               '副市长', '市长', null, null, null],
    town:     ['科员', '四级主任科员', '股长', '副镇长', '镇长', '副县长', '县长',
               '副市长', '市长', null, null, null]
  };

  /* v0.41（用户 m22626）：职级表扩到 14 档（lv12 政议局常委 / lv13 委员会中央主席），
   * 老档位统一补 null，避免每张表手写 14 项出错。 */
  (function padTitles() {
    var NL = (ST.cfg.ranks && ST.cfg.ranks.count) || 14;
    Object.keys(P.TITLE).forEach(function (b) {
      var row = P.TITLE[b].slice();
      while (row.length < NL) row.push(null);
      P.TITLE[b] = row.slice(0, NL);
    });
  })();

  /* 内设机构的正职名（科员/主任科员以外的领导职务，落在哪一级内设）
   * M0 1c：键按新职级体系 +1（旧副科 lv2→新 lv3；股长新 lv2 见 TITLE）。
   * 新建制（用户 2026-12-12 纠正）：部委内设 司→处→科，lv3 副科长、lv4 科长
   * 是建制内领导职务，与地方同档。 */
  P.INNER_TITLE = {
    central: { 3: '副科长', 4: '科长', 5: '副处长', 6: '处长', 7: '副司长', 8: '司长' },
    province: { 3: '副科长', 4: '科长', 5: '副处长', 6: '处长', 7: '副厅长', 8: '厅长' },
    city:     { 3: '副科长', 4: '科长', 5: '副局长', 6: '局长' },
    county:   { 3: '副局长', 4: '局长', 5: '副县长', 6: '县长' },
    town:     { 3: '副镇长', 4: '镇长', 5: '副县长', 6: '县长' }
  };

  /* 职级 → 该职级所处的机构深度（1=单位本级，2=内设一级，3=内设二级）
   * M0 1c：键按新职级体系 +1；新 lv2（四主→二主/股长）取与旧 lv1 相同深度。 */
  P.DEPTH = {
    central: { 0: 3, 1: 3, 2: 3, 3: 3, 4: 3, 5: 2, 6: 2, 7: 1, 8: 1, 9: 1, 10: 1, 11: 1, 12: 1 },
    province: { 0: 2, 1: 2, 2: 2, 3: 2, 4: 2, 5: 1, 6: 1, 7: 1, 8: 1, 9: 1, 10: 1 },
    city:     { 0: 2, 1: 2, 2: 2, 3: 2, 4: 2, 5: 1, 6: 1, 7: 1, 8: 1 },
    county:   { 0: 2, 1: 2, 2: 2, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1, 8: 1 },
    town:     { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1, 8: 1 }
  };

  /* --------------------------------------------------------------------------
   * 三、职级 → 可能的层级（6.5「合法岗位池含跨条块」、6.7 跨条块交流）
   *    同一职级可以在不同层级任职，所以给一个权重池，不写死
   * ------------------------------------------------------------------------ */
  /* M0 1c：键按新职级体系 +1（旧 lv0–11 → 新 lv0 科员 / lv1 四主 / lv2 二主 /
   * lv3 副科 … lv12 正国）；新增 lv12/lv13 中央顶层 national。
   * 旧「lv≥4 不落乡镇」按新体系为「lv≥5 不落乡镇」（乡镇正职委员会书记走职位包，不经此池）。
   * 2026-12-12 审计 A1（保留）：部委职级档在层级池断档——lv3/lv4/lv5 补中央岗
   * （新建制部委内设 司→处→科，副科长/科长/副处长均为建制内领导职务），
   * 此前断档致部委二主晋升 100% 下地方。
   * 2026-12-23 补漏：省直同档断档——F10/INNER_TITLE 省厅 lv3 副科长、lv4 科长
   * （处下设科）俱在，唯本池缺 province，致省直内部晋升原单位席被
   * bandOkOwn 挡掉；权重取与 lv0–2/lv5–6 省直档一致的 2。 */
  P.BAND_POOL = {
    0: { county: 5, town: 3, city: 2, province: 2, central: 1 },
    1: { county: 5, town: 3, city: 2, province: 2, central: 1 },
    2: { county: 5, town: 3, city: 2, province: 2, central: 1 },
    3: { county: 5, town: 2, city: 3, province: 2, central: 1 },
    4: { county: 5, town: 2, city: 3, province: 2, central: 1 },
    5: { county: 4, city: 4, province: 2, central: 1 },
    6: { county: 3, city: 4, province: 2, central: 1 },
    7: { city: 4, province: 5, central: 1 },
    8: { city: 3, province: 5, central: 2 },
    9: { province: 6, central: 4 },
    10: { province: 6, central: 4 },
    11: { central: 10 },
    12: { central: 10 },
    13: { central: 10 }
  };

  /* 是否一级政府/委员会主官（只有他们只显示辖区 + 职务，不挂科室） */
  /* 一级政府主官（含副职）：他们的组委会挂在「本级政府」上；
   * 部门主官/副职的组委会挂在「本机关」上（3.3.8 规则二「本机关组委会」）
   * 「常务」前缀（常务副县长）不影响判定，故正则统一放一个可选前缀。 */
  P.CHIEF = /^(?:常务)?(?:县长|副县长|市长|副市长|省长|副省长|总理|副总理|镇长|副镇长)$/;
  P.GOV_CHIEF = /^(?:常务)?(?:县长|市长|省长|总理|镇长)$/;
  P.GOV_DEPUTY = /^(?:常务)?(?:副县长|副市长|副省长|副总理|副镇长)$/;

  /* 一把手主官判定（2026-11-25 #304 用户裁定）：一把手主官本身就是核心中的核心，
   * 部门核心度（core）应恒为最高档 1.00，不随 pickCore 掷骰——现实中市委书记/
   * 县委书记含金量高，是因为它本身是本级一把手主官，不是因为兼任民大主任。
   * 覆盖两类（title 也叫「书记」的政法委/纪委书记不算——它们是党委工作部门/纪委
   * 正职，不是本级一把手）：
   *   ① 政府正职主官：县长/市长/省长/总理/镇长（GOV_CHIEF），不含副职；
   *   ② 委员会本级书记/主席：dept 是本级委员会本身（cmtLabel：县委/市委/省委/
   *      镇委员会/委员会中央），排除政法委等党委工作部门（dept 是「县委政法委员会」
   *      这类 cmtLabel+部门名的复合机关）。
   * 输入 o = { band, kind, title, sys, dept }，dept 用机关短名（sysPosts 的 e.dept
   * 或 candidate 的 org.top）。candidate/sysCandidate 的 core 赋值点据此强制 1.0。 */
  P.isTopChief = function (o) {
    if (!o || o.kind !== 'chief') return false;
    var t = String(o.title || '');
    /* ① 政府正职主官（GOV_CHIEF；「常务县长」这类不影响，正则已含可选常务前缀） */
    if (P.GOV_CHIEF && P.GOV_CHIEF.test(t)) return true;
    /* ② 委员会本级书记/主席：机关必须是本级委员会本身（cmtLabel），不是工作部门 */
    if ((o.sys === 'party' || o.sys === 'committee') &&
        (t === '书记' || t === '主席') &&
        P.isCommitteeOrgan(o)) return true;
    return false;
  };

  /* 短名、带辖区全称和旧档别名表示同一机关；工作部门始终排除。 */
  P.isCommitteeOrgan = function (o) {
    o = o || {};
    var d = String(o.dept || o.deptName || (o.org && o.org.top) || '');
    if ((P.PARTY_DEPTS || []).some(function (pd) {
      return pd.name !== '秘书长' && d.indexOf(pd.name) >= 0;
    })) return false;
    return !!d && (/^(?:县委|市委|省委|镇委|镇委员会|委员会中央|中央委员会|街道工委会)$/.test(d) ||
      /(?:县委|市委|省委|镇委|镇委员会|委员会中央|委员会)$/.test(d));
  };

  /* --------------------------------------------------------------------------
   * 特殊系统的「本机关」法定名（3.3.7 表末；m20849 组委会挂在「本机关」上）
   * ----------------------------------------------------------------------------
   * 没有这张表，公安/法院/检察院的组委会会挂到随机业务局上
   * （「柳塘县农业农村局组委会主任」这种硬伤）。title 本身含系统名
   * （副县长兼公安局局长）时优先在标题里取，取不到才按 (sys, band) 查表。 */
  P.SYS_ORGAN = {
    police: { central: '公安部', province: '公安厅', city: '公安局', county: '公安局', town: '派出所' },
    court: { central: '最高人民法院', province: '高级人民法院', city: '中级人民法院', county: '人民法院', town: '人民法庭' },
    procuratorate: { central: '最高人民检察院', province: '人民检察院', city: '人民检察院', county: '人民检察院', town: null }
  };
  P.sysOrgan = function (sys, band) {
    var row = P.SYS_ORGAN[sys];
    if (!row) return '';
    return row[band || 'county'] || '';
  };

  /* --------------------------------------------------------------------------
   * 纪律检查委员会（纪委）—— 党的纪律监督专责机关，与监察委员会合署办公、一体履职
   * （deptprofiles.js 的 disc 部门；T21 第 13 行「监察委员会正职＝纪律委员会负责人」）。
   * ----------------------------------------------------------------------------
   * 依据：
   *   《中国共产党章程》第四十五条——党的地方各级纪律检查委员会全体会议，选举
   *     常务委员会和书记、副书记，并由同级党的委员会通过，报上级党的委员会批准。
   *   《中国共产党纪律检查委员会工作条例》第十六条——同上；并规定上级党的委员会
   *     可以根据工作需要，在下级党的代表大会闭会期间，调动、任免下级纪律检查委员会
   *     书记、副书记（＝闭会期间的常规调整由上级党委直接任免）。
   *   《中国共产党地方组织选举工作条例》第二十二、二十三条——候选人预备人选报
   *     上一级党的委员会审批；纪委全会选出的常委会委员、书记、副书记须经同级党的
   *     委员会全体会议通过。
   *
   * 由此得本作规则：
   *   ① 纪委是**党的工作机关**，不是政府组成部门——不走政府任免（C）、不进人大
   *      （B₁/B₂），也不由本级党委单方「任命」了事：须「上级党委决定 + 同级党委
   *      全会通过」两道（A₁ → A₁′）。
   *   ② 纪委**不设党组（组委会）**：党组是设在非党组织中的领导机构，纪委本身即
   *      党的机关，无需再设（《党组工作条例》第二、七条）。故不发 GB 文书。
   *   ③ 职级按建制：纪委书记＝同级党委常委级（与政府副职同级），副书记低一级。
   * ------------------------------------------------------------------------ */
  P.isDiscipline = function (o) {
    o = o || {};
    var t = String(o.title || '');
    var d = String(o.deptName || (o.org && (o.org.top || o.org.deptName || o.org.mid)) || '');
    if (/纪委|纪工委/.test(t)) return true;
    return /纪律检查委员会|纪律委员会|纪律检查|纪工委/.test(d);
  };

  /* 纪委「院长档」建制职级（地方＝书记兼院长同一人，故也等于书记档）：
   * 中央 11 = 国家监察委员会主任/第一副书记（书记另为 lv12 政议局常委兼——主席才是 lv13，见 disciplineGrade 中央分支）、
   * 省 9 副省、市 7 副厅、县 5 副处、镇 3 副科。M0 1c 新体系 +1。
   * 2026-12-06 批次2：中央值语义由「书记」改为「院长」，书记不再由此表派生。 */
  P.DISCIPLINE_LEAD_LV = { central: 11, province: 9, city: 7, county: 5, town: 3 };

  /* 纪委岗位建制职级（2026-12-06 批次2 重排，真源 DESIGN-FOUNDATION F6.3）：
   * 地方三级「书记兼监察委员会主任」，故 室主任/常委/驻组组长 = 副主任低一档：
   *   县 书记lv5/副主任lv4/室主任·常委·驻组lv3/内设副职lv2
   *   市 lv7/lv6/lv5/lv4，省 lv9/lv8/lv7/lv6。
   * 中央多「第一副书记＝院长」一层，书记 lv12（政议局常委兼，主席才是 lv13）、院长 lv11、
   *   副主任 lv10、室主任·常委·驻组 lv9、内设副职 lv8——中央不能套 lead-1。 */
  P.disciplineGrade = function (o) {
    o = o || {};
    if (!P.isDiscipline(o)) return null;
    var t = String(o.title || '').replace(/^常务/, '');
    var band = o.band || (o.post && o.post.band) || 'county';
    var lead = P.DISCIPLINE_LEAD_LV[band];
    if (typeof lead !== 'number') return null;
    if (band === 'central') {
      /* 中央特例：书记(政议局常委兼)lv12（主席/元首才是 lv13，纪委书记非主席）；
       * 第一副书记=主任lv11；其他副书记=副主任lv10；常委/室主任/驻组组长 lv9；内设副职 lv8。
       * lead 保留 11 作院长档。 */
      if (/书记/.test(t) && !/副书记/.test(t)) return 12;
      if (/第一副书记/.test(t)) return lead;              // 11 = 院长
      if (/副书记/.test(t)) return lead - 1;               // 10 = 副主任
      if (/副主任/.test(t)) return lead - 3;               // 8 = 内设副职
      if (/常委|委员|室主任|组长|主任/.test(t)) return lead - 2; // 9
      return null;
    }
    // 地方三级：书记 lead；副书记/副主任 lead-1；常委/室主任/驻组 lead-2；内设副职 lead-3
    if (/书记/.test(t) && !/副书记/.test(t)) return lead;
    if (/副书记/.test(t)) return Math.max(0, lead - 1);
    if (/副主任/.test(t)) return Math.max(0, lead - 3);
    if (/常委|委员|室主任|组长|主任/.test(t)) return Math.max(0, lead - 2);
    return null;
  };

  /* 纪委系统职称（按 lv 对应建制）：游戏内的岗位名走通用职称池（「副厅长」），
   * 挂在纪委时文书要改写成纪委称谓（书记／副书记／常委／室主任），
   * 否则会出现「××省纪律检查委员会副厅长」这种不存在的职务（m24110）。
   * 2026-12-06 批次2 重排（真源 F6.3）：室主任/常委/驻组组长 = 副主任低一档，
   *   地方 县lv3/市lv5/省lv7，内设副职 县lv2/市lv4/省lv6。三者同档、同一批人
   *   （室主任兼常委），故同档只给一个默认称谓「室主任」，岗位本身已写明称谓的
   *   由 disciplineTitle 原样保留，不会互相覆盖。 */
  P.DISC_TITLE = {
    province: { 6: '室副主任', 7: '室主任', 8: '副书记', 9: '书记' },
    city: { 4: '室副主任', 5: '室主任', 6: '副书记', 7: '书记' },
    county: { 2: '室副主任', 3: '室主任', 4: '副书记', 5: '书记' },
    town: { 0: '纪检委员', 2: '纪委委员', 3: '书记' }
  };
  /* 返回该岗位在纪委建制下的称谓；已是纪委称谓（或非纪委岗位）返回 null。
   * 2026-12-06：室主任/常委/驻组同档，故先按岗位已有 title 区分——
   * 已写明「常委/室主任/组长/书记/副书记/副主任/委员」的保留原称，
   * 只有通用职称（副厅长/科长…）才按 lv 映射为默认称谓（同档取「室主任」）。 */
  P.disciplineTitle = function (o) {
    o = o || {};
    if (!P.isDiscipline(o)) return null;
    var t = String(o.title || '');
    /* 已经写明纪委建制的（书记/副书记/常委/委员/室主任/组长/副主任）原样保留 */
    if (/书记|常委|委员|主任|组长/.test(t)) return null;
    var band = o.band || (o.post && o.post.band) || 'county';
    var row = P.DISC_TITLE[band];
    if (!row) return null;
    var lv = (typeof o.lv === 'number') ? o.lv : null;
    if (lv == null) return null;
    return row[lv] || null;
  };
  /* --------------------------------------------------------------------------
   * 系统归属（sys）—— 从部门名／职务名推断，不依赖调用方传入
   * ----------------------------------------------------------------------------
   * 现实里「系统」直接决定任免主体：党委部门归党委、公安归公安、法检归法检、
   * 监察委员会与纪委合署、民大归民大、政议局归委员会。
   * 但游戏数据里 post.sys 几乎恒为 'gov'，若照传入值走，党委职位会被当成政府
   * 职位发文（「××县人民政府任××县委组织部部长」这类越权），法检职位也会落进
   * 政府口径。故此处统一按名称识别，识别不到的才回落到传入值。
   *
   * 识别顺序（从最确定的机关名到最宽泛的条线）：
   *   纪委 → 公安 → 检察院 → 法院 → 监察委员会 → 民代会 → 党委部门/党委本级
   *   → 条线总册（deptprofiles.byDept）→ 传入值 → gov
   * 本作只有四类系统：委员会（党委）、政府、民众代表大会（人大）、法检监；
   * 公安是政府组成部门（另按公安机关建制处理），纪委是党的纪律监督机关。
   * ------------------------------------------------------------------------ */
  /* 条线总册 id → 系统（其余条线都是政府口，返回空） */
  P.LINE_SYS = {
    disc: 'disc', npc: 'peoplecongress', court: 'court', proc: 'procuratorate',
    superv: 'supervisory', pub: 'police',
    /* 党委工作部门（3.5.7 第 25～31 条） */
    org: 'party', prop: 'party', polaff: 'party', office: 'party',
    policy: 'party', united: 'party', cyber: 'party'
  };
  /* 党委工作部门名称特征（条线总册未加载时的兜底） */
  P.PARTY_DEPT = /组织部|宣传部|统战部|统一战线工作部|政法部|政法委员会|政策研究室|研究室|网信办|网络安全和信息化委员会办公室|委员会办公厅|委员会常委会办公厅|机关工作委员会|机构编制委员会办公室/;
  /* 党委本级机关：「××省委员会」「××省委」「××市委」「××县委」。
   * 用「辖区字＋委员会/委」收尾来认，避开「发展和改革委员会」「教育委员会」这类
   * 政府部门的「委员会」——它们「委员会」前一个字不是省/市/县/区/镇/州。 */
  P.PARTY_ORG = /(?:省|市|县|区|镇|州|盟|旗)(?:委员会|委)$/;

  /* 岗位细分标签（postSys）——原 sysOf 8 值细分逻辑，2026-12-06 批次2 绞杀式迁移
   * 真源 F2.1：系统分类层对外收敛为 5 值（sysOf），但任命程序仍需细分
   * （公安/纪委/监察委员会/人大各走不同文书序列），故细分逻辑整体迁到本函数，
   * 供岗位标签与任命谓词使用——不再对外冒充"系统分类"。
   * 退役词 police/disc/supervisory 只在本函数作为内部细分标签出现，
   * 不作 sysOf 返回值（全库 grep 红线见 F2.1）。 */
  P.postSys = function (o) {
    o = o || {};
    var t = String(o.title || o.display || '');
    var d = String(o.deptName || '');
    if (!d && o.org) d = String(o.org.top || o.org.deptName || o.org.mid || '');
    var s = String(o.sys || o.system || '');
    var both = t + '|' + d;

    if (P.isDiscipline(o)) return 'disc';
    if (/公安|警察|派出所/.test(both)) return 'police';
    if (/人民检察院|检察院/.test(both)) return 'procuratorate';
    if (/人民法院|法院|法庭/.test(both)) return 'court';
    if (/监察委员会|监察委员会/.test(both)) return 'supervisory';
    /* 政议局＝委员会（党委）的核心机构（本作设定），归党委系统 */
    if (/政议局/.test(both)) return 'party';
    if (/民众代表大会|民代会|民大|人民代表大会|人大常委会/.test(both)) return 'peoplecongress';
    if (/中央办公厅|街道工委会/.test(d)) return 'party';
    /* 党委办公机构（县委办／市委办／省委办公厅等）：以「辖区名＋委＋办公室／办公厅」
     * 命名，区别于政府办公机构（县政府办公室／市政府办公厅，以「政府」命名）。两者
     * 任免主体完全不同——党委办归本级委员会（A₁′），政府办才是政府组成部门（A₁′+B₂）。
     * 此前漏判：PARTY_DEPT 只认「委员会办公厅」这类带「委员会」前缀的，而 byDept 又把
     * 「办公室」泛别名折回政府综合口，导致「县委办公室」回落成 gov、走成县政府 C 序列
     * （用户 2026-11-13 实测：县委办副局长由县人民政府任命）。故此处显式认党委办。 */
    if (/(?:省|市|县|区|镇|州|盟|旗)委(?:员会)?(?:办公室|办公厅)/.test(d)) return 'party';
    /* 党委秘书长：市/省/中央设党委秘书长且入常；县/乡镇无秘书长，由党委办入常。
     * 只认「××委秘书长」——政府秘书长（××人民政府秘书长）不含「委」，不在此列。 */
    if (/(?:省|市|州|盟)委秘书长|委员会中央秘书长/.test(d)) return 'party';
    if (P.PARTY_DEPT.test(d) || P.PARTY_ORG.test(d)) return 'party';
    var DP = (typeof ST !== 'undefined' && ST.cfg && ST.cfg.deptprofiles) ? ST.cfg.deptprofiles : null;
    var line = (DP && DP.byDept) ? DP.byDept(d) : '';
    if (P.LINE_SYS[line]) return P.LINE_SYS[line];
    if (s && s !== 'gov') return s;
    return 'gov';
  };

 /* 系统分类（sysOf）——5 取值身份分类，真源 F2.1（2026-12-06 批次2）。
   * committee（委员会：含纪委+监察委员会合署）/ gov（政府，含公安）/ npc（民大）/
   * court（法院）/ procuratorate（检察院）。细分标签走 postSys，抽样口走 poolClassOf。
   * 外层 sysOf 只做身份分类，不再承担任命程序细分（那是 postSys + 谓词的职责）。 */
  P.sysOf = function (o) {
    var sub = P.postSys(o);
    if (sub === 'police' || sub === 'gov') return 'gov';
    if (sub === 'party' || sub === 'committee' || sub === 'disc' || sub === 'supervisory') return 'committee';
    if (sub === 'court') return 'court';
    if (sub === 'procuratorate') return 'procuratorate';
    if (sub === 'peoplecongress') return 'npc';
    return 'gov';
  };

  /* 任命程序细分谓词（基于 postSys 标签 / 机关名，取代 sysOf 细分值比较） */
  P.isPolice = function (o) { return P.postSys(o) === 'police'; };
  P.isSupervisory = function (o) { return P.postSys(o) === 'supervisory'; };
  P.isCongress = function (o) { return P.postSys(o) === 'peoplecongress'; };
  P.isCourt = function (o) { return P.postSys(o) === 'court'; };
  P.isProcuratorate = function (o) { return P.postSys(o) === 'procuratorate'; };
  P.isParty = function (o) { var s = P.postSys(o); return s === 'party'; };

  /* --------------------------------------------------------------------------
   * 候选池五大口 POOL_W（现行唯一口径，2026-12-22 R5 收拢注释）
   * ----------------------------------------------------------------------------
   * 入职/晋升/重用/轮岗池统一按此五口分配名额（最大余额法，长期比例
   * 精确等于此）：gov 政府（含公安）48 / party 委员会工作部门 30 /
   * legal 法检 12 / disc 纪委+监察委员会（合署，从委员会口拆出）10 / npc 0。
   * 沿革：四口 50/30/8/12（2026-11-08）→ 五口 45/30/12/10/3
   * （2026-11-27 定、12-06 落地）→ npc 0.03 全额回填 gov
   * （2026-12-15：基层入职无民大场景，民大只作退休前/闲职落点，
   * idle 池覆盖；晋升/重用/轮岗池剔除 npc 口）。
   * 注意：这只是**抽样分类**，不改变任命程序。纪委仍走党内程序
   * （A₁+A₁′），监察委员会仍由本级民代会选举（A₁+B₁），公安仍走政府
   * 任免（A₁+B₂+C）。poolClass 的 npc 兼容分支保留（旧档兼容读）。
   * ------------------------------------------------------------------------ */
  P.POOL_W = { gov: 0.48, party: 0.30, legal: 0.12, disc: 0.10, npc: 0 };
  P.POOL_NAME = { gov: '政府部门', party: '委员会系统', legal: '法检', disc: '纪检', npc: '民众代表大会' };

  /* 系统分类层（5 取值，真源 F2.1）：committee/gov/court/procuratorate/npc。
   * 公安归 gov、纪委+监察委员会归 committee、党委归 committee、人大为 npc。
   * 由细分标签 postSys 投影得到（sysOf 已是 5 值、是分类结果而非细分来源）；
   * 本函数只做机构身份分类，不含任免功能。 */
  P.sysClassOf = function (o) {
    return P.sysOf(o);   /* 5 值身份分类单一真源 = sysOf（F2.1）；细分投影已内聚在 sysOf 内 */
  };

  /* 池口分类（5 口）：先按系统分类，再从 committee 按机关名拆出 disc 口。
   * disc 口含纪委与监察委员会（合署两块牌子），不能只从 sysClassOf 5 值直接派生。 */
  P.poolClass = function (sys) {
    var s = String(sys || 'gov');
    if (s === 'party' || s === 'committee') return 'party';
    if (s === 'disc') return 'disc';           // 兼容旧细分值直接传入
    if (s === 'supervisory') return 'disc';    // 监察委员会拆出 disc 口
    if (s === 'peoplecongress' || s === 'npc') return 'npc';
    if (s === 'court' || s === 'procuratorate') return 'legal';
    return 'gov';
  };
  /* 从岗位对象取池口：用系统分类 5 值，再按机关名/旧细分值拆 disc。
   * 支持两个来源：①机关名含纪委/监察委员会；②旧 sysOf 细分值为 disc/supervisory。 */
  P.poolClassOf = function (o) {
    return P.poolClass(P.postSys(o || {}));
  };

  /* --------------------------------------------------------------------------
   * 系统内职务名：职级表给的是通用政府职称（局长/副局长/厅长/副厅长），落在
   * 委员会／民大／法检监系统时要换成该系统真实称谓，否则文书会写出
   * 「县委组织部局长」「县民大常委会局长」这种现实中不存在的职务。
   * 只改**文书用名**，不动游戏内显示与状态（避免影响玩法与存档）。
   * ------------------------------------------------------------------------ */
  P.SYS_POST = [
    /* 政法委员会单列（2026-11-22 用户裁定）：正职称书记、副职称副书记，
     * 与组织部/宣传部的部长称谓区分；常务＝常务副书记（政法委正职由常委
     * 兼任＝高配，按 P0118 规则设主持日常工作的常务副职，现实政法委设常务副书记）。
     * 政法部为兼容词根，同走书记/副书记称谓。 */
    { sys: 'party',  re: /政法委员会|政法部/, chief: '书记', deputy: '副书记', exec: '常务副书记' },
    { sys: 'party',  re: /组织部|宣传部|统战部|统一战线工作部/,
      chief: '部长', deputy: '副部长', exec: '常务副部长' },
    { sys: 'party',  re: /./, chief: '主任', deputy: '副主任', exec: '常务副主任' },
    { sys: 'peoplecongress', re: /./, chief: '主任', deputy: '副主任', exec: '常务副主任' },
    /* 监察委员会称谓（2026-12-06 批次2 改，真源 F11）：正职=主任（第一副书记兼），
     * 副职=副主任，资深副职=第一副主任；废「院长/副院长/第一副院长」旧词。
     * 纪委仍为书记/副书记/常委/室主任，与监察委员会主任一套人马两块牌子。 */
    { sys: 'supervisory', re: /./, chief: '主任', deputy: '副主任', exec: '第一副主任' },
    { sys: 'court',  re: /./, chief: '院长', deputy: '副院长', exec: '常务副院长' },
    { sys: 'procuratorate', re: /./, chief: '检察长', deputy: '副检察长', exec: '常务副检察长' },
  ];
  /* 政府序列的「委员会」建制（发展改革/卫生健康/市场监管等）：
   * 正职称主任、副职称副主任，不沿用政府阶梯的局长/厅长/部长。
   * 2026-11-22 提炼为真源——候选生成(postpath)、文书(appoint legalTitle)、
   * UI 显示共用，根治「发改委局长」（用户多轮反馈）。
   * 注意：这类部门**设组委会（党组）**，正职＝组委会书记＋主任双身份，
   * 这是对的（现实发改委党组书记+主任），不能当成错配去掉。
   * 排除党委口（组织/宣传/统战/政法/纪委）与人大/法检/监察。 */
  P.isGovCommitteeOrg = function (dept) {
    var d = String(dept || '');
    /* 排除：纪委/监委/人大/政法委/组织部/宣传部/统战部（非政府序列），
     * 以及**镇委员会**（乡镇本级党委机关全称带「委员会」，正职是书记不是主任，
     * 2026-11-26 修正——原判 true 属误判，虽书记不匹配局长/厅长/部长暂不影响，
     * 但语义上应排除，防未来拼装变化踩坑）。 */
    return /委员会$|发改委/.test(d) &&
      !/纪律检查委员会|监察委员会|民众代表大会|人民代表大会|政法委员会|镇委员会|组织部|宣传部|统战部/.test(d);
  };
  /* 政府序列委员会的职务名改写：局长/厅长/部长 → 主任（保留常务/副前缀）。
   * 2026-11-26 修正：原正则 ^(常务)?(副)?(?:局长|厅长|部长)$ 只认**纯职务名**，
   * 而 people.js postOf/peers 传入的是「部门+职务」完整串（县发展改革委员会局长），
   * 匹配失败 → 委员会局长漏改成主任（僚属批量错显 101/480）。改为允许部门名
   * 前缀（.*?），对纯名行为不变（$1 为空），对完整串也能正确改。 */
  P.govCommitteeTitle = function (title) {
    return String(title || '').replace(/^(.*?)(常务)?(副)?(?:局长|厅长|部长)$/, '$1$2$3主任');
  };
  /* 返回该岗位在所属系统里的职务名；已是本系统称谓或不需改写时返回 null。 */
  P.postTitleOf = function (o) {
    o = o || {};
    var sys = P.postSys(o);
    var d = String(o.deptName || '');
    if (!d && o.org) d = String(o.org.top || o.org.deptName || o.org.mid || '');
    var t = String(o.title || '').replace(/^常务/, '').replace(/（兼）$/, '');
    /* 政府序列的委员会部门（发改委/卫健委等）：局长→主任（真源改写） */
    if ((sys === 'gov' || P.isGovCommitteeOrg(d)) && P.isGovCommitteeOrg(d)) {
      var fixed = P.govCommitteeTitle(String(o.title || ''));
      return fixed !== String(o.title || '') ? fixed : null;
    }
    if (sys === 'gov' || sys === 'police') {
      /* 政府特殊建制称谓：办公厅（室）主任、审计署审计长、电网总经理/
       * 副总经理、烟草局长/副局长（各级同名，不套厅长/部长阶梯）。 */
      var gt = String(o.title || '');
      var govFixed = /人民政府办公室$|人民政府办公厅$|政务院办公厅$/.test(d)
          ? gt.replace(/^(.*?)(常务)?(副)?(?:局长|厅长|部长)$/, '$1$2$3主任')
        : /审计署$/.test(d)
          ? gt.replace(/^(.*?)(常务)?(副)?(?:局长|厅长|部长)$/, '$1$2$3审计长')
        : /烟草专卖局$/.test(d)
          ? gt.replace(/^(.*?)(常务)?(副)?(?:局长|厅长|部长)$/, '$1$2$3局长')
        : /(供电公司|电网公司|国家电网)$/.test(d)
          ? (/^(?:常务)?副/.test(gt.replace(/^.*?(常务副|副)(?:局长|厅长|部长|总经理)$/, '$1'))
              ? gt.replace(/^(.*?)(?:常务)?副(?:局长|厅长|部长|总经理)$/, '$1副总经理')
              : gt.replace(/^(.*?)(?:局长|厅长|部长|总经理)$/, '$1总经理'))
        : gt;
      return govFixed !== gt ? govFixed : null;
    }
    /* 已是本系统称谓（书记/部长/主任/院长/检察长/院长/主席/常委/委员/庭长/队长…）不动 */
    if (/书记|部长|主任|院长|检察长|院长|主席|常委|委员|秘书长|庭长|队长|科长|处长|股长/.test(t)) return null;
    var kind = o.kind || '';
    var i;
    for (i = 0; i < P.SYS_POST.length; i++) {
      var r = P.SYS_POST[i];
      if (r.sys !== sys) continue;
      if (!r.re.test(d)) continue;
      if (kind === 'chief') return r.chief;
      if (kind === 'exec') return r.exec || ('常务' + r.deputy);
      if (kind === 'deputy') return r.deputy;
      /* 未传 kind 时兜底：title 若是政府阶梯名（局长/副局长/厅长/科长…），
       * 说明调用方拿政府职级表套了本系统机关（people.js postOf 拿 titleAt
       * 拼法院/检察院/人大部门），按副职前缀改写成本系统称谓——
       * 「人民法院局长」→院长、「人民法院副局长」→副院长（用户 2026-11-26 截图）。
       * 已是本系统称谓（院长/检察长/主任…）在上方 386 行幂等返回 null，不会到这。 */
      if (/^(?:常务)?副?(?:局长|厅长|部长|处长|科长|股长|队长|县长|乡长|镇长|区长|市长|省长)$/.test(t)) {
        return /^(?:常务)?副/.test(t) ? r.deputy : r.chief;
      }
      return null;
    }
    return null;
  };

  /* --------------------------------------------------------------------------
   * 各系统建制职级——文书上标注的级别按**岗位建制**套算，不沿用玩家原职级
   * ----------------------------------------------------------------------------
   * 现实：省纪委书记＝副省部级（省委常委）、省纪委副书记＝正厅级；省人大主任＝正省部级。
   * 不套算就会出现「县委组织部部长（副科级）」「县民大常委会主任（正科级）」
   * 这类与现实建制不符的标注。
   * ------------------------------------------------------------------------ */
  /* ==========================================================================
   * 岗位建制表 · 单一真源（2026-11-13 体系重构）
   * --------------------------------------------------------------------------
   * 现实里被混称「高配」的其实是三种不同机制，必须分开存，否则每接一条现实规则
   * 就得在 sysGrade / sysPosts / PP.candidate / AP.sequence 各补一刀（打补丁）：
   *   ① 职位建制高配：职位本身法定级别就高（法院院长副处、县委办主任入常后副处），
   *      谁坐都一样 —— 只有 baseLv，无绑定。
   *   ② 绑定兼任（requires）：职位本身级别不高，但**必须由更高职务者兼任才能担任**：
   *      公安部部长必须同时是政务委员；县/市公安局长必须同时是政府副职。
   *      用户 2026-11-13 原话：「公安部部长本身是正部级，但是由于被政务委员绑定，
   *      所以在晋升序列中是 lv11（M0 1c 新体系）」「要成为公安局的局长，必须同时是副市长」。
   *      → baseLv（职位建制级）≠ careerLv（晋升格位），requires 是**任职资格前置**，
   *        不是上任后的待遇加成。
   *   ③ 入常（standing）：**不是独立机制，而是绑定兼任的一种**——兼任职务是
   *     「本级党委常委」或「政议局委员」时自然带决策层身份，由 requires 派生，
   *     不改职级，只改任命序列与文书（用户 2026-11-13：「组织部长必须由常委兼任」、
   *     「我设定里也是中央办公厅主任由政议局委员兼任」）。
   * 另：事务归口 lineOrg 一律以**实质任职机关**为准，不随兼任头衔切换
   * （panel.concurrentRule='substantiveOnly'；instantiate.lineOf 按 deptName 判条线）。
   * --------------------------------------------------------------------------
   * 五列（每行一岗）：
   *   baseLv    职位本身建制级（职务级别表述用）
   *   careerLv  晋升序列格位（post.lv / 候选生成 / 晋升链 / 文书级别沿用它）
   *   requires  绑定约束 { post, lv, hats } | null —— 只挂正职行，故不波及
   *             exec/deputy 与整个系统（用户「不要把一把手高配当成整体」）
   *   lineOrg   事务归口机关（实质任职），条线/分管/事件池按它走
   *   standing  是否入常
   * ========================================================================== */
  P.GRADE_SPEC = {
    /* 唯一层级基准：同级委员会正职格位（取代原 SYS_LEAD / SYS_LEAD_LV 双基准）
     * M0 1c：新体系按 FOUNDATION F4 班子构成——乡镇书记 lv4 / 县委书记 lv6 /
     * 市委书记 lv8 / 省委书记 lv10 / 中央（政议局常委）lv12。旧值 3/5/7/9/11 +1。 */
    BAND_LEAD: { town: 4, county: 6, city: 8, province: 10, central: 12 },

    /* 机关类规则：chiefOff 相对 BAND_LEAD；三档岗位由 highGrade 决定步长
     * （P0118 / EXEC_RULES.highGradeSpan=2：高配联动只及正职与常务副职两级）：
     *   highGrade=true  → exec = chief-1, deputy = chief-2
     *   highGrade=false → exec = deputy = chief-1（常规部门不另高配常务）
     *   noExec=true     → 不设常务，exec = deputy = chief + deputyStep
     */
    ORG_RULES: {
      committee:      { chiefOff: 0,  highGrade: false, noExec: true, deputyStep: -1, execStep: 0 },
      partyStanding:  { chiefOff: -1, highGrade: true, requiresKey: 'partyStanding' },
      partyPlain:     { chiefOff: -2, highGrade: false },
      partyOfficeNat: { chiefOff: 0, highGrade: true, requiresKey: 'partyOfficeNat' },
      peoplecongress: { chiefOff: 0,  highGrade: false, noExec: true, deputyStep: -1 },
      legal:          { chiefOff: -1, highGrade: true },
      police:         { chiefOff: -1, highGrade: true, requiresKey: 'police' },
      disc:           { chiefOff: -1, highGrade: false, deputyStep: -1 }
    },

    /* 绑定兼任表（一等数据）：只列正职，exec/deputy 不继承 → 天然不推广整体。
     * post = 任职资格前置职务；lv = 该职务的晋升格位；hats = 上任后同挂的头衔
     * （文书/人物卡用，不改 lineOrg）。baseLv 恒为 careerLv-1（职位本身低一格）。
     * gate = 是否需要在**玩法层**先持有前置职务才能生成该本职候选：
     *   · true：前置职务是游戏内可独立担任的行政职务（政务委员 / 政府副职）。
     *     按 T21 i19「第一顶已有完整任命，仅追加第二顶」——未持有则先给前置职务，
     *     之后才有机会兼任本职。
     *   · false（默认）：前置职务是党内身份（常委 / 政议局委员），按 T21 i17
     *     「兼任委员会系统内职务」处理——只追加一份兼职文书（正文写
     *     「兼任××，原职不变」），不设玩法层的前置门槛。
     * ----------------------------------------------------------------------
     * 现实依据（2026-11-13 核实）：《中国共产党工作机关条例（试行）》第七条
     *   「党的工作机关正职由上级机构领导成员兼任的，可以设常务副职，协助其
     *     处理日常工作」——省委常委兼组织部长/宣传部长、市委常委兼组织部长；
     *     「同样，政府机关的重要部门，如公安厅、公安局，往往一把手也是政府
     *     领导班子成员……此时则配备常务副厅长、常务副局长」；
     *     「因而，在级别上，党的工作机关常务副职相当于其他部门的一把手」。
     *   → 绑定兼任、设常务、常务高配半级（exec=chief-1）是同一条规则的三个推论。
     * 公安另据中发〔2003〕13号「由同级党委常委或政府副职兼任省、市、县三级
     *   公安机关主要领导」及《政法工作条例》地方实施细则「全面落实公安机关
     *   主要负责同志由同级政府副职兼任制度」。
     * 用户 2026-11-13：「组织部长自身级别就是正处级，但是这个职位一定是市委
     *   常委兼任的」「要成为公安局长，必须同时是副市长」——均为任职资格前置。
     * ---------------------------------------------------------------------- */
    REQUIRES: {
      /* 公安：一把手由同级政府副职兼任；中央由政务委员兼任（＝国务委员） */
      police: {
        town:     null,
        county:   { post: '副县长',   lv: 5,  hats: ['县政府组委会成员'] },
        city:     { post: '副市长',   lv: 7,  hats: ['市政府组委会成员'] },
        province: { post: '副省长',   lv: 9,  hats: ['省政府组委会成员'] },
        central: { post: '政务委员', lv: 11, title: '公安部部长', dept: '公安部',
                    gate: true, hats: ['政务院组委会成员', '公安部组委会书记'] }
      },
      /* 党委工作部门（组织/宣传/统战/政法委员会，及无秘书长层级的党委办）：
       * 正职由本级党委常委兼任——「组织部长本身正处级，但这个职位一定是市委常委兼任」。
       * 现实对应市委常委＝副厅级(lv7)、省委常委＝副省部级(lv9)、县委常委＝副处级(lv5)（M0 1c）。 */
      partyStanding: {
        town:     { post: '镇委委员',     lv: 3,  hats: [] },
        county:   { post: '县委常委',     lv: 5,  hats: [] },
        city:     { post: '市委常委',     lv: 7,  hats: [] },
        province: { post: '省委常委',     lv: 9,  hats: [] },
        central: { post: '政议局委员',   lv: 11, hats: [] }
      },
      /* F11：中央办公厅主任（党务常务）由政议局常委兼任。 */
      partyOfficeNat: {
        central: { post: '政议局常委',   lv: 12, hats: [] }
      },
      /* 政务院秘书长：由政务委员兼任（对应现实国务院秘书长由国务委员兼任），
       * 事务归口仍为政务院办公厅，不因兼任头衔切到别处。 */
      govOfficeNat: {
        central: { post: '政务委员',     lv: 11, title: '政务院秘书长', dept: '政务院办公厅',
                    gate: true, hats: ['政务院组委会成员'] }
      }
    }
  };

  /* 机关类判定：sys + 部门名 + 层级 → ORG_RULES 的一行。 */
  P.orgClassOf = function (o) {
    o = o || {};
    var sys = P.postSys(o), band = o.band || 'county';
    var d = String(o.deptName || (o.org && (o.org.top || o.org.deptName || o.org.mid)) || '');
    var t = String(o.title || '').replace(/^常务/, '');
    if (sys === 'police') return 'police';
    if (sys === 'court' || sys === 'procuratorate' || sys === 'supervisory') return 'legal';
    if (sys === 'peoplecongress') return 'peoplecongress';
    if (sys === 'disc') return 'disc';
    if (sys === 'party' || sys === 'committee') {
      /* 党委**工作部门**（组织部/宣传部/统战/政法委员会/办公室…）优先按部门名判定，
       * 不落入下面的「书记」分支——政法委 2026-11-22 改称「书记/副书记」后，其
       * title「书记」曾被这里误判成 committee（党委书记类），与 sysPosts 生成时
       * 显式传入的 partyStanding 不一致（postrolecheck ① 报 6 处不符的根因）。
       * 党委工作部门的 deptName 带「政法委/组织部…」等后缀，与委员会本身（县委/
       * 市委/省委/委员会中央/镇委员会）不同。 */
      var isCmtDept = P.PARTY_DEPTS.some(function (pd) { return d.indexOf(pd.name) >= 0; });
      if (band !== 'central' && isCmtDept) {
        return P.partyDeptStanding(d, band) ? 'partyStanding' : 'partyPlain';
      }
      if (/^(副)?书记$|常委|主席|副主席/.test(t)) return 'committee';
      if (band === 'central' && /办公室|办公厅/.test(d)) return 'partyOfficeNat';
      return P.partyDeptStanding(d, band) ? 'partyStanding' : 'partyPlain';
    }
    return null;
  };

  /* 绑定约束查询（一等接口）：先按本职职务名精确命中（政务院秘书长／公安部部长这类
   * 无机关类规则的岗位），再按机关类 + 层级派生（组织部长／公安局长等）。
   * 两条路径都只读 GRADE_SPEC.REQUIRES 一张表。 */
  P.boundReqOf = function (o) {
    o = o || {};
    if ((o.kind || '') !== 'chief') return null;
    var band = o.band || 'county';
    var t = String(o.title || '');
    var R = P.GRADE_SPEC.REQUIRES;
    var keys = Object.keys(R), i;
    for (i = 0; i < keys.length; i++) {
      var r = R[keys[i]] && R[keys[i]][band];
      if (r && r.title && t && r.title === t) return r;
    }
    var cls = o.orgClass || P.orgClassOf(o);
    var rule = cls && P.GRADE_SPEC.ORG_RULES[cls];
    if (!rule || !rule.requiresKey) return null;
    var rt = R[rule.requiresKey];
    return (rt && rt[band]) || null;
  };

  /* 多重任命分解（单一真源，2026-11-13 用户裁定）：
   * 「不是单单提到的岗位，所有岗位不同职务需要由不同系统任命的均需要单独的文书」。
   * 一个岗位若含多顶由**不同任免主体**产生的职务，这里逐顶拆开，供
   * AP.sequence 为每顶生成独立文书、bodyOf 按文书类型写各自的职务名。
   *   role='pre'：任职资格前置职务（政务委员／政府副职／常委），
   *   role='own'：实质任职（本职）。
   * 拆分来源只有两处，都是数据：① GRADE_SPEC.REQUIRES；② 职务名里的「兼」。
   * 返回数组恒至少 1 项；长度 >1 即「多重任命岗位」。 */
  P.appointmentParts = function (o) {
    o = o || {};
    var band = o.band || 'county';
    var t = String(o.title || '');
    var req = P.boundReqOf({ band: band, kind: o.kind || '', sys: o.sys,
      title: t, deptName: o.deptName, org: o.org });
    if (req) {
      /* 职务名自带「兼」时（副县长兼公安局局长），本职只取兼字后半，
       * 否则 B₂ 会把人大选举的副县长又写进常委会决定任命。 */
      var ownPost = /兼/.test(t) ? t.split('兼').slice(1).join('兼') : t;
      return [
        { role: 'pre', post: req.post, lv: req.lv, gate: !!req.gate,
          elect: /副(?:县长|市长|省长|镇长)/.test(req.post) },
        { role: 'own', post: ownPost }
      ];
    }
    if (/兼/.test(t)) {
      var seg = t.split('兼');
      /* elect 只认政府班子副职（副县长/副市长/副省长/副镇长——本级民代会选举）。
       * 「副秘书长兼办公室主任」这类兼职里，副秘书长由本级政府直接任免（C），
       * 不是选举职务，不能凭「副」字就进民代会选举（2026-11-14 考题校准）。 */
      return [
        { role: 'pre', post: seg[0], elect: !!(P.GOV_DEPUTY && P.GOV_DEPUTY.test(seg[0])) },
        { role: 'own', post: seg.slice(1).join('兼') }
      ];
    }
    return [{ role: 'own', post: t }];
  };

  /* 绑定体系里的自定义职务名（政务委员／政务院秘书长／公安部部长／各级
   * 政府副职…）。PP.refresh 重算职务名时必须保留它们，否则玩家一读档
   * 「政务委员」就被改回政府阶梯名，玩法层的任职资格门槛也就读不到了。 */
  P.isBoundTitle = function (t) {
    var s = String(t || ''), R = P.GRADE_SPEC.REQUIRES, ks = Object.keys(R), i, b;
    for (i = 0; i < ks.length; i++) {
      var row = R[ks[i]] || {};
      for (b in row) {
        if (!Object.prototype.hasOwnProperty.call(row, b) || !row[b]) continue;
        if (row[b].title === s || row[b].post === s) return true;
      }
    }
    return false;
  };

  /* 单一真源派生：给定岗位返回五列。sysGrade / sysPosts / 候选 / 任命共用这一份。
   * careerLv 沿用既有建制职级数值（零回归）；仅「有绑定的正职」额外给出
   * baseLv = careerLv-1，表达「职位本身不是这个级别」。 */
  P.gradeOf = function (o) {
    o = o || {};
    var band = o.band || 'county';
    if (o.highConfig) return { band:band, sys:'party', kind:o.kind,
      baseLv:P.GRADE_SPEC.BAND_LEAD[o.highConfig.localBand], careerLv:P.GRADE_SPEC.BAND_LEAD[band] - 1,
      standing:o.highConfig.seat === 'standing' };
    var cls = o.orgClass || P.orgClassOf(o);
    var rule = P.GRADE_SPEC.ORG_RULES[cls];
    var lead = P.GRADE_SPEC.BAND_LEAD[band];
    var kind = o.kind || '';
    var req = (kind === 'chief') ? P.boundReqOf({ band: band, kind: kind, sys: o.sys,
      title: o.title, deptName: o.deptName, org: o.org, orgClass: cls }) : null;
    /* Explicit seats (such as street oversight and F11) can differ from their
     * parent agency's grade. Never infer a grade from the parent for those seats. */
    var listed = P.listedPost && P.listedPost(o);
    if (listed) return { band:band, sys:listed.sys, kind:kind, orgClass:cls,
      baseLv:req ? Math.max(0, listed.lv - 1) : listed.lv, careerLv:listed.lv, requires:req,
      lineOrg:listed.dept, standing:listed.standing };
    /* gov 口无机关类规则（走 TITLE 职级表），但绑定本职仍要能读到五列，
     * 否则「政务院秘书长由政务委员兼任」这类事实无处安放。 */
    if (!rule || typeof lead !== 'number') {
      if (!req) return null;
      return {
        orgClass: null, kind: kind, band: band, sys: P.postSys(o),
        baseLv: Math.max(0, req.lv - 1), careerLv: req.lv, requires: req,
        lineOrg: String(o.deptName || (o.org && o.org.top) || ''),
        standing: /常委|政议局委员/.test(req.post)
      };
    }
    var chief = Math.max(0, lead + rule.chiefOff);
    var careerLv;
    if (kind === 'chief') careerLv = chief;
    else if (rule.noExec && kind === 'exec') careerLv = Math.max(0, chief + (rule.execStep != null ? rule.execStep : (rule.deputyStep != null ? rule.deputyStep : -1)));
    else if (rule.noExec) careerLv = Math.max(0, chief + (rule.deputyStep != null ? rule.deputyStep : -1));
    else if (kind === 'exec') careerLv = Math.max(0, chief - 1);
    else if (kind === 'deputy') careerLv = Math.max(0, chief - (rule.highGrade ? 2 : 1));
    else return null;
    return {
      orgClass: cls, kind: kind, band: band, sys: P.postSys(o),
      baseLv: req ? Math.max(0, careerLv - 1) : careerLv,
      careerLv: careerLv,
      requires: req,
      lineOrg: String(o.deptName || (o.org && o.org.top) || ''),
      /* standing 由绑定表派生，不再按机关类硬编码：兼任职务属决策层（常委 / 政议局
       * 委员）即有身份；政府副职 / 政务委员是行政职务，不产生党委常委身份——与
       * doc.js「公安正副职、法院检察院正职均不兼常委」一致。 */
      standing: (cls === 'committee') || !!(req && /常委|政议局委员/.test(req.post))
    };
  };

  /* 一等接口：绑定约束（任职资格前置），供候选生成门槛、任命序列、文书头衔读取。 */
  P.concurrentOf = function (o) {
    return P.boundReqOf(o || {});
  };

  /* 部门池按来源职级过滤绑定前置岗（单一真源，offers 与 candidate 共用）：
   * 公安局长=副县长兼任（county lv5）、常委兼部长（lv5）这类 REQUIRES 正职，
   * 来源格位够不到时不得出现在候选部门池里（2026-11-18 用户测试题：
   * lv4 县局长重用池出「局长@县公安局」、lv3 副局长晋升池出同款（M0 1c）——均为越级）。 */
  P.deptPoolFit = function (band, pool, lv) {
    return (pool || []).filter(function (d) {
      var req = P.boundReqOf({ band: band, kind: 'chief', deptName: d });
      return !req || !req.lv || req.lv <= lv;
    });
  };
  /* 职位本身建制级（区别于晋升格位）；无绑定的岗位两者相同。 */
  P.baseGradeOf = function (o) {
    var g = P.gradeOf(o);
    return g ? g.baseLv : null;
  };

  /* 文书级别＝岗位晋升格位 careerLv，唯一来源是 P.GRADE_SPEC（见上文）。
   * 此前这里按 police / party / legal / peoplecongress 四套各写一遍减法，
   * 数值完全相同却要人肉同步；现已全部收敛为 P.gradeOf 一次派生。
   * gov 口走 TITLE 职级表、纪委由 disciplineGrade 单独套算，二者仍返回 null。 */
  P.sysGrade = function (o) {
    o = o || {};
    var sys = P.postSys(o);
    if (sys === 'gov' || sys === 'disc') return null;
    var g = P.gradeOf(o);
    return g ? g.careerLv : null;
  };

  /* --------------------------------------------------------------------------
   * 各系统职位梯子——委员会 / 民代会 / 法院 / 检察院 / 监察委员会 / 纪委
   * ----------------------------------------------------------------------------
   * 用途：晋升、平级重用、交流轮岗、入职分配的候选池里，除政府口之外也要出现
   * 委员会（党委）、民代会（人大）、法检监的岗位（用户 2026-11-08 裁定：
   * 「要的，包括入职候选池里也应该出现」）。此前候选池只由「业务局名 + 职级表
   * 政府职称」拼成，结果整局只在政府与公安两个口子里打转。
   *
   * 职级一律按**建制**套算（同 P.sysGrade 口径，3.3.7），不沿用职级表的政府职称：
   *   县委书记＝正处(5)、县委副书记／组织部长＝副处(4)、副部长＝正科(3)；
   *   县民大常委会主任＝正处(5)、副主任＝副处(4)；
   *   县法院院长／检察长／院长／纪委书记＝副处(4)，其副职＝正科(3)；
   *   乡镇：书记／人大主席＝正科(3)，法院、检察院、监察委员会在乡镇只设法庭/检察室，
   *   没有院级机构，故不入池。
   * 本表以「同级委员会正职」为基准 L，其余按建制逐级递减，与 P.sysGrade 完全对齐。
   * ------------------------------------------------------------------------ */
  /* 兼容别名：由 GRADE_SPEC.BAND_LEAD 一次派生，不再维护第二份手写基准。
   * 旧调用方（sysPosts 等）继续按 (sys, band) 取数，数值与 sysGrade 恒一致。 */
  P.SYS_LEAD = (function () {
    var by = function (off) {
      var o = {}, B = P.GRADE_SPEC.BAND_LEAD;
      Object.keys(B).forEach(function (b) { o[b] = Math.max(0, B[b] + off); });
      return o;
    };
    return {
      party: by(0), peoplecongress: by(0),
      court: by(-1), procuratorate: by(-1), supervisory: by(-1), disc: by(-1)
    };
  })();

  /* 委员会工作部门（本作只有委员会、政府、民代会、法检监四类系统）。
   * 正职名按部门定：组织部/宣传部/统战部＝部长，政法委员会＝书记，
   * 办公室/政策研究室/网信办＝主任
   * （对照 L0-config/doc.js T21 第 7 行「组织部／宣传部／政法部部长」；
   *   2026-11-22 用户裁定：政法委正职称书记、副职称副书记，与现实一致）。
   * standing＝正职由委员会常委兼任，任命要走「上级党委批准进常委会 → 本级党委决定」。 */
  P.PARTY_DEPTS = [
    { name: '组织部',         chief: '部长', deputy: '副部长', standing: true },
    { name: '宣传部',         chief: '部长', deputy: '副部长', standing: true },
    { name: '统一战线工作部', chief: '部长', deputy: '副部长', standing: true },
    { name: '政法委员会',     chief: '书记', deputy: '副书记', standing: true },
    { name: '办公室',         chief: '主任', deputy: '副主任', standing: false },  // standing 随层级（见 partyDeptStanding）
    { name: '政策研究室',     chief: '主任', deputy: '副主任', standing: false },
    { name: '网信办',         chief: '主任', deputy: '副主任', standing: false },
    /* 党委秘书长：市/省/中央设党委秘书长且入常；县/乡镇不设秘书长
     * （乡镇党委办主任入常；县委办主任 2026-11-14 裁定不入常，见 partyDeptStanding）。
     * 仅生成 standing 正职候选（无常务/副职），由 sysPosts 按层级决定是否出现。 */
    { name: '秘书长',         chief: '秘书长', deputy: null, standing: false, secretary: true }
  ];

  /* 委员会机关名（未加辖区，交给 PP.deptFull 补「随云县委」这样的全称） */
  P.cmtLabel = function (band) {
    if (band === 'central') return '中央委员会';
    return ({ province: '省委', city: '市委', county: '县委', town: '镇委员会' }[band] || '县委');
  };

  /* 委员会工作部门名（未加辖区）：「县委组织部」→ 随云县委组织部 */
  P.partyDeptLabel = function (band, short) {
    if (short === '办公室' && (band === 'central' || band === 'province')) short = '办公厅';
    if (band === 'central') return '中央' + short;
    return P.cmtLabel(band) + short;
  };

  /* 党委工作部门「正职是否由常委兼任（入常）」——随层级分级。
   * 依据（用户真实裁定，2026-11-13 Q9）：县/乡镇不设秘书长，乡镇党委办主任入常；
   * 县委办主任不入常（用户 2026-11-14 裁定：2016 年后现实趋势是县委办主任不进
   * 常委会，且正科级建制单位正职兼常委级别别扭——与市委办口径统一）。
   * 市/省设秘书长，由秘书长入常，办公厅主任不进常委会。
   * 中央层另据用户 2026-11-13 设定「中央办公厅主任由政议局委员兼任」——政议局委员
   * 本身入最高决策层，故 national 办公厅 standing=true（不是「秘书长入常」外推）。
   * 其余：组织/宣传/统战/政法委员会永远入常；秘书长只在市/省/中央入常；政研室/网信办不入常。
   * 该判定应与 GRADE_SPEC.requires 派生出的 standing 保持一致（见 P.gradeOf）。 */
  P.partyDeptStanding = function (name, band) {
    var n = String(name || '');
    if (/组织部|宣传部|统一战线工作部|政法部|政法委员会/.test(n)) return true;               // 常委兼任部门：永远入常
    if (/办公室|办公厅/.test(n)) return band === 'town' || band === 'central';   // 县委办不入常（2026-11-14）
    if (/秘书长/.test(n)) return band === 'city' || band === 'province' || band === 'central';   // 有秘书长层级才入常
    return false;
  };
  P.isStandingPartyDept = function (deptName, band) {
    return P.partyDeptStanding(deptName, band);
  };

  /* 系统机关名（未加辖区）：法院/检察院/监察委员会/纪委/民大常委会 */
  P.sysOrganLabel = function (sys, band) {
    if (sys === 'court') return P.sysOrgan('court', band) || '人民法院';
    if (sys === 'procuratorate') return P.sysOrgan('procuratorate', band) || '人民检察院';
    if (sys === 'supervisory') return band === 'central' ? '国家监察委员会' : '监察委员会';
    if (sys === 'disc') return band === 'central' ? '中央纪律检查委员会' : '纪律检查委员会';
    if (sys === 'peoplecongress') {
      if (band === 'central') return '全国民众代表大会常务委员会';
      /* 乡镇人代会不设常委会，机关是「主席团」（对照现实：乡镇人大主席团） */
      return band === 'town' ? '民众代表大会主席团' : '民众代表大会常务委员会';
    }
    if (sys === 'party') return P.cmtLabel(band);
    return '';
  };

  /* F11 的稀缺席位按职位包列出。多名同职以 seat 区分，不虚构新头衔。
   * hats 支持传函数（按席序返回不同帽子，2026-12-15 政议局扩编用）。 */
  P.centralSeats = function (lv) {
    var pc = P.sysOrganLabel('peoplecongress', 'central'), rows = [];
    function add(sys, dept, title, kind, count, standing, hats, boards) {
      for (var i = 1; i <= (count || 1); i++) rows.push({ band:'central', lv:lv, sys:sys, dept:dept,
        title:title, kind:kind, seat:sys + '|' + dept + '|' + title + '|' + i,
        seatNo: count > 1 ? i : null, standing:!!standing,
        hats:(typeof hats === 'function' ? hats(i) : hats) || [], boards:boards || [] });
    }
    if (lv === 13) add('party', '中央委员会', '主席', 'chief', 1, true, ['国家元首']);
    if (lv === 12) {
      add('gov','政务院','总理','chief',1,true,['政议局常委'],['政务院组委会书记']);
      add('peoplecongress',pc,'主任','chief',1,true,['政议局常委']);
      add('disc','中央纪律检查委员会','书记','chief',1,true,['政议局常委']);
      add('party','中央办公厅','主任','chief',1,true,['政议局常委','委员会事务常务']);
    }
    if (lv === 11) {
      add('gov','政务院','副总理','deputy',4,true,['政议局委员'],['政务院组委会成员']);
      ['组织部','宣传部','统一战线工作部','政法委员会'].forEach(function (n) {
        add('party','中央' + n,n === '政法委员会' ? '书记' : '部长','chief',1,true,['政议局委员']);
      });
      /* 2026-12-15 用户拍板（政议局扩编）：第一席副主任挂政议局委员兼民大
       * 常委会组委会副书记（现实锚点：全国人大常委会第一副委员长历来是
       * 政治局委员）；其余 3 席保持普通副主任，不新增席位。 */
      add('peoplecongress',pc,'副主任','deputy',4,false,
        function (i) { return i === 1 ? ['政议局委员','民大常委会组委会副书记'] : []; });
      add('supervisory','国家监察委员会','主任','chief',1,false,['中央纪委第一副书记']);
      add('gov','政务院办公厅','政务院秘书长','chief',1,false,['政务委员'],['政务院组委会成员']);
      add('police','公安部','公安部部长','chief',1,false,['政务委员'],['政务院组委会成员','公安部组委会书记']);
      add('court','最高人民法院','院长','chief',1,false,[],['最高人民法院组委会书记']);
      add('procuratorate','最高人民检察院','检察长','chief',1,false,[],['最高人民检察院组委会书记']);
      /* 2026-12-15 用户拍板（政议局扩编）：地方主官高配入局——入局省固定为
       * 固定为「临江省」（沿江经济大省意象；临江是高配专属省，
       * 不入 names.js 普通省名池，普通省份不得再叫临江）。该省书记
       * lv 从 10 抬到 11、挂政议局委员，仍兼省民大常委会主任（现实锚点：
       * 政治局委员兼省级书记；游戏维持书记兼民大常委会主任的现有兼任设定
       * 不变）。该席位按中央层建制照常存在（玩家所在省不是临江省时也在），
       * 走 centralSeats 供给 lv>=11 空缺；sysPosts('province',10) 的通用书记
       * 席经 provExclude 排除临江省，避免同省双书记。 */
      rows.push({ band:'province', lv:11, sys:'party', dept:P.cmtLabel('province'),
        title:'书记', kind:'chief', seat:'province-linjiang-chief', seatNo:null,
        standing:true, hats:['政议局委员','民大常委会主任'], boards:[],
        pinnedProv:'临江省' });
    }
    return rows;
  };

  var listedSeats = {};
  P.listedPost = function (o) {
    if (typeof o.lv !== 'number' || !o.title || !o.band) return null;
    var org = o.org || {}, dept = org.top || o.lineOrg || o.deptName || o.dept || '';
    var place = o.band === 'town' ? o.town : o.band === 'county' ? o.county :
      o.band === 'city' ? o.city : o.band === 'province' ? o.prov : '';
    var short = place && dept.indexOf(place) === 0 ? dept.slice(place.length) : dept;
    var sy = P.postSys(o);
    var key = o.band + '|' + o.lv;
    var rows = listedSeats[key] || (listedSeats[key] = P.sysPosts(o.band,o.lv));
    return rows.find(function (row) {
      return row.kind === o.kind && row.title === o.title && row.sys === sy &&
        (row.dept === dept || row.dept === short) && (!row.unit || row.unit === org.mid) &&
        (!row.seat || row.seat === o.seat);
    }) || null;
  };

  P.centralPost = function (post) {
    if (!post || post.band !== 'central' || post.lv < 11) return null;
    return P.listedPost(post);
  };
  P.centralPostTitle = function (row) {
    if (row.title.indexOf(row.dept) === 0 || row.title === '政务院秘书长' ||
        row.title === '总理' || row.title === '副总理') return row.title;
    return row.dept + row.title;
  };

  /* 该层级、该职级在各系统里的全部岗位。
   * 返回 [{ sys, band, lv, title, kind, dept, standing? }]，供候选池直接取用。
   * 只列**单位本级**的领导班子岗位（内设机构不在此列，内设由部门自任 E₁）。 */
  P.sysPosts = function (band, lv) {
    if (band === 'central' && lv >= 11) return P.centralSeats(lv);
    var out = [];
    /* 中央民大专委会/工委会（2026-12-20 wang 修订设定）：除乡镇外
     * 各级民大均设专委会与工委会，中央专委会主任委员 lv10、
     * 副主任委员 lv9，是省委书记平级落点与退二线安置席。 */
    if (band === 'central' && lv === 10) {
      out.push({ sys: 'peoplecongress', band: band, lv: 10, title: '主任委员',
        kind: 'chief', dept: '全国民众代表大会专门委员会', standing: false });
    }
    if (band === 'central' && lv === 9) {
      out.push({ sys: 'peoplecongress', band: band, lv: 9, title: '副主任委员',
        kind: 'deputy', dept: '全国民众代表大会专门委员会', standing: false });
      out.push({ sys: 'peoplecongress', band: band, lv: 9, title: '主任',
        kind: 'chief', dept: '全国民众代表大会常务委员会工作委员会', standing: false });
    }
    if (typeof lv !== 'number' || lv < 0) return out;
    function add(sys, l, title, kind, dept, standing, extra) {
      if (l !== lv) return;
      out.push(Object.assign({ sys: sys, band: band, lv: l, title: title, kind: kind, dept: dept, standing: !!standing }, extra));
    }
    /* 全部职级阶统一由 P.gradeOf（GRADE_SPEC 单一真源）派生，不再手写减法。
     * grade(kind, cls) 返回该机关类在 band 下该档岗位的晋升格位 careerLv。 */
    function grade(kind, cls) {
      var g = P.gradeOf({ band: band, kind: kind, orgClass: cls });
      return g ? g.careerLv : null;
    }
    var L = P.GRADE_SPEC.BAND_LEAD[band];
    var I = ST.cfg.institutions;
    if (band === 'town') {
      add('party',4,'书记','chief',P.cmtLabel(band),false,{ hats:['民代会主席'] });
      add('party',3,'副书记','deputy',P.cmtLabel(band),false,{ hats:['政法委员'], areas:['综合治理办公室','综合行政执法队'] });
      add('gov',4,'镇长','chief','人民政府',false,{ hats:['镇委员会副书记'] });
      add('gov',3,'副镇长','deputy','人民政府',false,{ seat:'town-economy', areas:['经济发展办公室','农业农村服务中心'], hats:['镇委员会委员'] });
      add('gov',3,'副镇长','deputy','人民政府',false,{ seat:'town-society', areas:['社会事务办公室','便民服务中心'], hats:['镇委员会委员'] });
      add('party',3,'组织委员','deputy',P.cmtLabel(band),false,{ hats:['宣传委员'] });
      add('party',3,'统战委员','deputy',P.cmtLabel(band),false,{ hats:['武装部长'] });
      add('disc',3,'书记','chief',P.sysOrganLabel('disc',band),false,{ hats:['监察室主任','镇委员会委员'] });
      add('police',3,'所长','chief','派出所',false,{ hats:['镇委员会委员'], areas:['平安建设办公室'] });
      return out;
    }
    if (typeof L === 'number') {
      /* 中央层委员会的负责人称「主席」（委员会中央主席），地方称书记（3.3.7 / m23556）。
       * 省级书记席排除临江省（2026-12-15 政议局扩编：该省书记高配 lv11 入局，
       * 由 centralSeats 单列，避免同省双书记）。 */
      add('party', grade('chief', 'committee'), band === 'central' ? '主席' : '书记', 'chief', P.cmtLabel(band),
        band !== 'central', { hats:band !== 'central' ? ['民大常委会主任'] : [],
          provExclude: band === 'province' ? ['临江省'] : null });
      /* 中央层委员会不设副主席——政议局只有常委和委员、委员会中央只设主席，没有副主席
       * （2026-11-24 用户：截图「政议局副主席，副主席」职务建制不存在）。地方仍设副书记
       * （县委副书记/省委副书记等，是正常班子副职）。 */
      if (band !== 'central') add('party', grade('deputy', 'committee'), '副书记', 'deputy', P.cmtLabel(band));
      if (band !== 'town') {
        /* 党委工作部门：机关类由「是否常委兼任 + 是否中央办公厅」判定，
         * 职级阶（含常务副职联动）全部读 GRADE_SPEC，不再与 sysGrade 各写一遍。
         * 现实依据《中国共产党工作机关条例》第七条：正职由上级领导成员兼任
         * → 可设常务副职 → 常务副职级别相当于其他部门一把手。 */
        P.PARTY_DEPTS.forEach(function (d) {
          /* 秘书长只在设秘书长的层级（市/省/中央）出现；县/乡镇无秘书长 */
          if (d.secretary && !(band === 'city' || band === 'province')) return;
          /* 党委办公厅（室）名与正职称谓（2026-11-20 用户口径）：
           * 市/省设「办公厅」，正职由副秘书长兼任（复合岗一人一岗）；
           * 县/乡镇仍叫「办公室」，正职直称「主任」（县不设秘书长）。 */
          var isOffice = d.name === '办公室';
          var secBand = isOffice && (band === 'city' || band === 'province');
          var lab = P.partyDeptLabel(band, d.name);
          var standing = P.partyDeptStanding(d.name, band);
          var cls = (band === 'central' && /办公室|办公厅/.test(d.name)) ? 'partyOfficeNat'
            : standing ? 'partyStanding' : 'partyPlain';
          if (d.name === '政法委员会' && band === 'central') return;
          add('party', grade('chief', cls), secBand ? '副秘书长兼' + (band === 'city' ? '办公室' : '办公厅') + '主任' : d.chief,
            'chief', lab, standing, d.name === '政法委员会' ? { hats:[P.cmtLabel(band) + '副书记'] } : null);
          if (band === 'central' && isOffice) {
            add('party', 10, '常务副主任', 'exec', lab);
            add('party', 9, '副主任', 'deputy', lab);
          } else if (d.deputy) {
            if (standing) add('party', grade('exec', cls), '常务' + d.deputy, 'exec', lab, false,
              d.name === '组织部' && band === 'county' ? { hats:['老干部股股长'] } : null);
            add('party', grade('deputy', cls), d.deputy, 'deputy', lab, false);
            if (d.name === '组织部' && band === 'central') add('party', 9, '副部长', 'deputy', lab, false,
              { seat:'central-org-retirees', hats:['老干部局局长'] });
          }
        });
      }
    }
    {
      /* 乡镇人代会是「主席团」，负责人称主席/副主席（不是主任/副主任） */
      var pc = P.sysOrganLabel('peoplecongress', band);
      if (band !== 'central') {
        add('peoplecongress', L - 1, '副主任', 'deputy', pc);
        if (I) I.units(pc, band).forEach(function (unit) {
          add('peoplecongress', L - 2, '主任', 'inner', pc, false, { unit:unit });
          add('peoplecongress', L - 3, '副主任', 'inner', pc, false, { unit:unit });
        });
      }
    }
    if (band !== 'town') {
      /* 法检监副职称谓与 SYS_POST 建制表对齐（2026-11-18 用户纠错：候选池
       * 曾出「常务检察长/常务院长」——常务副职是「常务副+正职名」。
       * 2026-11-22：监委不设常务，资深副职称「第一副主任」。
       * 2026-12-06 批次2（真源 F11）：监察委员会正职称「主任」（第一副书记兼）、
       * 副职「副主任」、资深副职「第一副主任」；废「院长」系列旧词。法检不变。 */
      ['court', 'procuratorate'].forEach(function (sy) {
        var organ = P.sysOrganLabel(sy, band);
        var chief = sy === 'court' ? '院长' : sy === 'procuratorate' ? '检察长' : '院长';
        var depN = sy === 'court' ? '副院长' : sy === 'procuratorate' ? '副检察长' : '副院长';
        add(sy, grade('chief', 'legal'), chief, 'chief', organ);
        /* 监委资深副职＝第一副主任（不设常务），法检＝常务副院长/常务副检察长 */
        add(sy, grade('exec', 'legal'), sy === 'supervisory' ? ('第一' + depN) : ('常务' + depN), 'exec', organ);
        add(sy, grade('deputy', 'legal'), depN, 'deputy', organ);
        if (I) I.units(organ, band).forEach(function (unit) {
          var unitLv = { county:2, city:4, province:6, central:8 }[band]; /* 市法院审判庭庭长正科（2026-12-30 wang） */
          add(sy, unitLv, I.unitTitle(unit, false), 'inner', organ, false, { unit:unit });
          add(sy, unitLv - 1, I.unitTitle(unit, true), 'inner', organ, false, { unit:unit });
        });
      });
    }
    {
      var dl = P.sysOrganLabel('disc', band);
      if (band !== 'central') add('disc', L - 1, '书记', 'chief', dl, true, { hats:['监察委员会主任'] });
      add('disc', L - 2, '副书记', 'deputy', dl, false, { hats:['监察委员会副主任'] });
      if (I) I.units(dl, band).forEach(function (unit) {
        add('disc', L - 3, unit === '派驻纪检监察组' ? '组长' : '室主任', 'inner', dl, false,
          { unit:unit, hats:['纪委常委'] });
        if (unit !== '派驻纪检监察组') add('disc', L - 4, '室副主任', 'inner', dl, false, { unit:unit });
      });
    }
    if (I) {
      if (band === 'county') {
        add('court',2,'庭长','inner',P.sysOrganLabel('court',band),false,{ unit:I.dispatch.court });
        add('procuratorate',2,'主任','inner',P.sysOrganLabel('procuratorate',band),false,{ unit:I.dispatch.procuratorate });
        /* 街道四办一队+班子9人+梯队五档（F5补充/F8，2026-12-23 wang批准）：
         * 书记兼民大工委主任（正科）、副书记兼主任；lv3七席分管落办；
         * lv2四办主任/执法队队长，科员注明所在办，本单位内可一路升。 */
        ['望岳','白沙','临川','桂花桥','青石桥','朝阳'].forEach(function (street) {
          var head = street + '街道';
          add('party',4,'工委书记','chief',head + I.street.party,false,{ hats:['民大工委主任'] });
          add('gov',4,'办事处主任','chief',head + I.street.gov,false,{ hats:['工委副书记'] });
          add('party',3,'工委副书记','deputy',head + I.street.party,false,{ hats:['政法委员'], areas:['平安建设办公室','综合行政执法队'] });
          add('gov',3,'办事处副主任','deputy',head + I.street.gov,false,{ seat:'street-urban', areas:['城市管理办公室'], hats:['工委委员'] });
          add('gov',3,'办事处副主任','deputy',head + I.street.gov,false,{ seat:'street-society', areas:['社会事务办公室'], hats:['工委委员'] });
          add('party',3,'组织委员','deputy',head + I.street.party,false,{ hats:['宣传委员'], areas:['综合治理办公室'] });
          add('party',3,'统战委员','deputy',head + I.street.party,false);
          add('disc',3,'纪工委书记','chief',head + '工委会纪工委',false,{ hats:['工委委员'] });
          add('police',3,'所长','chief',head + '派出所',false,{ hats:['工委委员'], areas:['平安建设办公室'] });
          I.streetUnits.forEach(function (unit) {
            add('gov',2,I.unitTitle(unit,false),'inner',head + I.street.gov,false,{ unit:unit });
          });
        });
      }
      if (band === 'city' || band === 'province') {
        var localBand = band === 'city' ? 'county' : 'city';
        ['standing','deputy'].forEach(function (seat) {
          add('party', L - 1, '书记', 'chief', P.cmtLabel(localBand), seat === 'standing',
            { seat:'high-' + localBand + '-' + seat, highConfig:{ localBand:localBand, seat:seat } });
        });
      }
      /* 电网/烟草两档（F6.4，2026-12-23 wang 裁定）：不设内设，只总经理
       * （L-2）＋副手（L-3）——县供电副总经理/县烟草副局长 lv3、市 lv5、
       * 省 lv7、中央 lv9，副手低正职一档保晋升连贯。供电副职称副总经理。 */
      I.pool(band, true).filter(I.leaderOnly).forEach(function (dept) {
        var tobacco = /烟草/.test(dept);
        add('gov', L - 2, tobacco ? '局长' : '总经理', 'chief', dept);
        add('gov', L - 3, tobacco ? '副局长' : '副总经理', 'deputy', dept);
      });
      var pol = P.sysOrgan('police', band);
      add('police', L - 2, band === 'central' ? '常务副部长' : band === 'province' ? '常务副厅长' : '常务副局长',
        'exec', pol);
      add('police', L - 3, band === 'central' ? '副部长' : band === 'province' ? '副厅长' : '副局长',
        'deputy', pol, false, { seat:band + '-police-political', hats:['政治部主任'] });
    }
    return out;
  };

  /* 候选池要用的六个系统（顺序即权重顺序，见 L2-services/offers.js 的 SYS_W） */
  P.SYS_POOL = ['party', 'peoplecongress', 'court', 'procuratorate', 'supervisory', 'disc'];

  /* 标题里已经写明系统名的，直接截出来（「副县长兼公安局局长」→「公安局」） */
  P.organInTitle = function (title, sys) {
    var t = String(title || '');
    var pat = sys === 'court' ? /(?:高级|中级)?人民法院|人民法院|法院/
      : sys === 'procuratorate' ? /人民检察院|检察院/
        : /公安(?:部|厅|局)|派出所/;
    var m = t.match(pat);
    return m ? m[0] : '';
  };

  /* --------------------------------------------------------------------------
   * 三·五、常务副职（3.3.7「常务副职高配半级、排名第一」；3.3.8 规则二
   *       「常务副职任组委会副主任」；3.6.2 C 类文件才写「常务」）
   * ----------------------------------------------------------------------------
   * 判定的唯一依据是规格 P0118 那条通用规则：
   *   「凡某部门正职由上级领导兼任而高配的，仅该部门主持日常工作的常务副职
   *     相应高配半级……未被高配的常规部门，则正职—副职—内设机构按自然层级对应。」
   * 也就是说：**能不能叫「常务」，看这个机关的正职是不是高配**，与职级高低无关。
   *
   *   政府本级      县区级起（一级政府事务庞杂，普遍设常务；「乡镇政府不设
   *                常务副职」P0092 明文）
   *   公安          县区级起（正职由政府副职兼任＝高配，P0124；派出所无）
   *   法院/检察院/监察委员会  县区级起（正职高配，P0105/P0110/P0115「设主持日常
   *                工作的常务副院长/常务副检察长/常务副院长」）
   *   民众代表大会民大常委会  一律不设（用户 m10895：对照现实人大常委会，只有主任/副
   *                主任/秘书长，没有「常务副主任」这一称谓；P0101 的「主持日常
   *                工作的副主任」是分工表述、不是头衔，乡镇人代同理无常务副主席）
   *   委员会本级    一律不设（只设书记/副书记/常委，没有「常务副书记」；
   *                用户 m10056 的原话是「委员会系统没有常务副职这个说法」，
   *                指的就是本级——议长/副议长/常委这一层）
   *   委员会工作部门  **县区级起设**（组织部/宣传部/统战部/政法委员会/办公厅/网信办
   *                等，其正职由政议局委员或常委兼任＝高配，故设常务副部长/常务副
   *                主任；规格 P0079 + P0085「其分管日常工作的常务副职按『兼任
   *                高配—职级联动』规则对应调升」明确认定；现实对照：中组部、中
 *                宣部、统战部均设常务副部长，中央办公厅设常务副主任，地方委员会
   *                委组织部/宣传部/统战部通常也设常务副部长。乡镇不设，因为乡
   *                镇委员会不设「部」，只有组织委员等岗位）
   *   政府条线部门  一律不设（正职不被上级兼任，就没有高配，也就没有常务；
   *                现实佐证：国家发改委没有常务副主任、财政部没有常务副部长）
   * 只有「副职」名号才谈得上常务：内设负责人（副处长）、正职（县长）都不是。
   * ------------------------------------------------------------------------ */
  P.BAND_RANK = { town: 0, county: 1, city: 2, province: 3, central: 4 };

  /* 可以加「常务」的法定职务名（3.3.7 五种副职名号 + 法检监/民大常委会副职） */
  P.EXEC_BASE = new RegExp('^(?:副县长|副市长|副省长|副总理|副局长|副厅长|副部长'
    + '|副院长|副检察长|副院长|副主任|副主席|副镇长)$');

  P.isExecBase = function (title) { return P.EXEC_BASE.test(String(title || '')); };

  /* band=层级 sys=系统（gov/party/police/court/procuratorate/supervision/npc）
   * 返回值：能设则返回「为什么能设」的一句话理由，不能设返回 null。
   * 界面、文档、测试都用这一份理由，避免三处口径各说各话。 */
  P.execWhy = function (band, sys, title, dept) {
    var r = P.BAND_RANK[band];
    if (r == null) return null;
    if (!P.isExecBase(title)) return null;            // 只有副职才谈常务
    var s = sys || 'gov';
    if (s === 'gov') {
      if (P.GOV_DEPUTY.test(title) || P.GOV_CHIEF.test(title)) {
        /* 政府本级：事务庞杂、正职由上级兼任（或由同级委员会常委兼任） */
        return r >= 1 ? '政府本级：事务庞杂、正职由上级兼任，设一名常务副职（P0092）' : null;
      }
      /* 政府条线部门不设常务副职（用户 2026-11-17：照搬现实——现实政府口只有
       * 公安设常务（局长由政府副职兼任）；发改/财政等组成部门领导班子就是
       * 「局长+副局长」，无常务副局长；国家发改委也无常务副主任）。
       * 乡镇（r=0）不设；内设副职（副处长等）不在本表，仍不设。 */
      return null;
    }
    if (s === 'police' || s === 'court' || s === 'procuratorate' ||
        s === 'supervision' || s === 'supervisory') {
      return r >= 1
        ? '法检监/公安：正职由同级政府副职兼任而高配，设常务副职（P0105/P0110/P0115/P0124）'
        : null;                                       // 派出所、乡镇法庭/检察室不设
    }
    if (s === 'party') {
      /* 委员会本级：书记/副书记/常委，无「常务副书记」这一称谓 */
      if (/^(副书记|常委)$/.test(String(title || ''))) return null;
      /* 委员会工作部门：正职由政议局委员或常委兼任（高配）→ 设常务副部长/常务副主任 */
      if (/^(副部长|副主任)$/.test(String(title || ''))) {
        /* 县区委办不设常务副主任（用户 2026-11-14：县委办主任不入常，正科级建制
         * 单位不另设常务副职；市委/省委办公厅仍设常务副主任） */
        if (band === 'county' && /办公室|办公厅/.test(String(dept || ''))) return null;
        return r >= 1
          ? '委员会工作部门：正职由常委（政议局委员）兼任而高配，设常务副部长/常务副主任（P0079/P0085）'
          : null;                                     // 乡镇委员会不设「部」
      }
      return null;
    }
    /* 民大常委会：主任/副主任/秘书长，无「常务副主任」这一称谓（用户 m10895） */
    if (s === 'npc') return null;
    return null;
  };

  P.execGate = function (band, sys, title, dept) {
    return P.execWhy(band, sys, title, dept) != null;
  };

  /* --------------------------------------------------------------------------
   * 三·六、常务副职的「设置管理」规则（机构编制口径，用户 m11567）
   * ----------------------------------------------------------------------------
   * 现实里的管理依据是《关于进一步规范领导职数管理的意见》：领导职务的名称与
   * 设置范围由法律、行政法规和中央委员会/国务院文件规定，职数由机构编制部门核定，
   * 组织人事部门按核定职数配备——不得超机构规格、不得超职数。落到本作四条：
   *   ① 一机关只设一名常务副职，且它在副职里排第一（不是「第二副职」）
   *   ② 高配联动只及正职与常务副职两级，普通副职不连带上调（P0118）
   *   ③ 常务副职是正职的第一递补顺位，但递补仍需走任命程序（P0105）
   *   ④ 正式任免文件只写法定职务名（副县长），不写「常务」；「常务」只出现在
   *      日常称谓与显示层（appoint.legalTitle 已按此剥离）
   *   ⑤ 常务 ≠ 主持工作：正职空缺时另出「主持工作」安排，常务不自动升格
   * ------------------------------------------------------------------------ */
  P.EXEC_RULES = {
    perOrg: 1,               // ① 一机关一名
    highGradeSpan: 2,        // ② 高配只及正职与常务两级
    firstSuccessor: true,    // ③ 正职第一递补顺位
    fileWording: 'base',     // ④ 文件只写法定名
    notActing: true          // ⑤ 常务不等于主持工作
  };

  P.execName = function (title) {
    if (!title) return title;
    return /^常务/.test(title) ? title : '常务' + title;
  };

  /* --------------------------------------------------------------------------
   * 四、3.3.7 特殊系统（法检监、公安）——先存表，系统中人不用条条部门名
   *    lv 为该系统在该层级的职级，用于「职级标注严格取自 3.3.7」
   * ------------------------------------------------------------------------ */
  P.SYSTEM_OVERRIDE = {
    /* 公安：正职由政府副职兼任（高配半级），常务副职再高半级 */
    police: {
      /* M0 1c 方案A（用户定稿措辞）：中央公安 exec 专名＝常务副部长(正部长级)。
       * 旧值「正部长级常务副部长」为前缀式，与用户拍板的括注式不一致，已替换。 */
      central: { chief: '公安部部长', exec: '常务副部长(正部长级)', deputy: '副部长' },
      province: { chief: '副省长兼公安厅厅长', exec: '正厅局级常务副厅长', deputy: '副厅局级副厅长' },
      city:     { chief: '副市长兼公安局局长', exec: '正处级常务副局长', deputy: '副处级副局长' },
      county:   { chief: '副县长兼公安局局长', exec: '正科级常务副局长', deputy: '副科级副局长' },
      town:     { chief: '派出所所长（副科级）', exec: null, deputy: '派出所副所长（股级）' }
    }
  };

  /* M0 1c 方案A：SYSTEM_OVERRIDE 专名取值接口（单一真源消费点）。
   * 该表此前只定义未消费，公安 exec 候选走通用 execName 拼出「常务副部长」，
   * 落定后又被 PP.refresh 当政府阶梯名重算成「部长」。现由候选生成与
   * refresh 共同取此专名，根治「专名定义了却落不到岗位」。 */
  P.systemTitle = function (sys, band, kind) {
    var row = P.SYSTEM_OVERRIDE && P.SYSTEM_OVERRIDE[sys];
    if (!row) return null;
    var r = row[band] || {};
    return r[kind] || null;
  };
  /* 判断某职务名是否为系统专名（含中央公安括注式「常务副部长(正部长级)」）——
   * PP.refresh 据此保留，不当政府阶梯名重算。 */
  P.isSystemTitle = function (title, sys) {
    var t = String(title || '');
    if (!t) return false;
    var keys = sys ? [sys] : Object.keys(P.SYSTEM_OVERRIDE || {});
    for (var i = 0; i < keys.length; i++) {
      var row = P.SYSTEM_OVERRIDE[keys[i]] || {};
      for (var b in row) {
        if (!Object.prototype.hasOwnProperty.call(row, b)) continue;
        var r = row[b] || {};
        for (var k in r) {
          /* 精确匹配：子串匹配会把旧错名「常务副部长」误判为专名
           * 「常务副部长(正部长级)」而放行，故必须全等。 */
          if (r[k] && String(r[k]) === t) return true;
        }
      }
    }
    return false;
  };

  /* --------------------------------------------------------------------------
   * 五、3.3.8 头衔串接的角色判定
   *    ①段（委员会）：常委等决策层；公安正副职一律不兼常委（P0136）
   *    ②段（组委会＝现实中的组委会）：席位规则见下 P.boardSeat
   * ------------------------------------------------------------------------ */
  P.committeeOf = function (kind, band, sys) {
    if (sys === 'police' || sys === 'court' || sys === 'procuratorate') return null;
    if (kind === 'chief' || kind === 'exec') return 'member';   // 正职/常务副职进委员会常委会
    return null;
  };

  /* --------------------------------------------------------------------------
   * 组委会席位（用户 m20849：组委会是「嵌入本机关的领导机构」，对应现实组委会）
   *
   * 依据《组委会工作条例》（2019）第十四条：
   *   「组委会设书记，必要时可以设副书记。组委会书记一般由本单位领导班子主要负
   *    责人担任……组委会其他成员一般由本单位领导班子成员中的成员干部、派驻本
   *    单位的纪检监察组组长担任，必要时也可以由本单位重要职能部门或者下属单
   *    位成员主要负责人担任。组委会成员一般设 3 至 7 人。」
   * 第七条：县级以上民大常委会、政府、法院、检察院，县级以上政府工作
   *   部门、派出机关（街道办事处除外）、直属事业单位……一般应当设立组委会。
   * 第九条：县级以上政府直属事业单位以外的其他事业单位、地方国有企业等一般
   *   不设组委会。
   *
   * 由此得本作规则（组委会＝组委会，一个机关只有一个组委会）：
   *   ① 席位只给「本机关领导班子成员」——正职＝主任（书记）；常务副职＝副主任
   *      （副书记）；其余副职＝委员（组委会成员）。
   *   ② 内设机构（部内设司、厅内设处、局内设科、县以下股）正副职一律无席位：
   *      内设机构不设组委会，其负责人不是本单位领导班子成员。现实中民政部婚姻
   *      登记司司长不是民政部组委会成员，本作一致。
   *   ③ 条例第十四条后半句的「例外进班子」职务给委员席位：政府秘书长、
   *      办公厅（室）主任、政治部（政工）主任、派驻本单位的纪检组组长、
   *      以及按惯例进班子的总师序列（总工程师/总会计师/总审计师/总经济师，
   *      用户 m20849「有的还会包括秘书长、总师等进组委会」）。
   *   ④ 庭长/副庭长/审判长/检察员/监察官等业务岗同属内设，无席位。
   *   ⑤ 委员会系统的部门不设组委会——委员会本身就是决策核心，其工作部门由
   *      部务会（部门办公会）决定，不另设嵌入型领导机构。
   *   ⑥ 法院、检察院、监察委员会设组委会（第七条），但其正副职不进委员会常委会（3.3.7）。
   *   ⑦ 乡镇政府按本作 3.3 统一设定设组委会（规格第 82 行「政府及其直属部门
   *      ……一律设立组委会」），此处不因现实乡镇不设组委会而改写。
   *
   * 返回：'主任' | '副主任' | '委员' | null
   * ------------------------------------------------------------------------ */
  var BOARD_EXTRA = /^(秘书长|办公厅主任|办公室主任|政治部主任|政工部主任|机关委员会专职副书记|纪检组长|派驻纪检组组长|派驻纪检监察组组长|总工程师|总会计师|总审计师|总经济师)$/;

  /* --------------------------------------------------------------------------
   * 各级政府秘书长 / 办公室（厅）主任（2026-11-14 用户裁定 + 联网核实）
   * ----------------------------------------------------------------------------
   * 现实设置（「进班子不进级别」）——**分设与兼任职级而异**：
   *   省：省政府秘书长（正厅级 lv8，任省政府党组成员）与省政府副秘书长兼
   *       办公厅主任**分设**（国务院及各省均是秘书长、办公厅主任两岗）；
   *   市：市政府秘书长**兼**办公室主任（正处级 lv6，与市直局长同级），
   *       任市政府党组成员——衡阳/永州人大常委会一份决定同写两职；
   *   县：县政府办公室主任（正科级 lv4，县不设秘书长），任县政府党组成员；
   *   乡镇不设（由班子成员兼办）；中央为政务院秘书长（由政务委员兼任，
   *   见 GRADE_SPEC.REQUIRES.govOfficeNat，不在本表）。
   * 要点：进本级政府组委会（＝党组）成员，但**行政级别不变**——秘书长不是
   * 政府副职，不按副职抬级；任命程序与政府组成部门正职同：本级委员会提名
   * （A₁p）→ 本级民大常委会决定任命（B₂，行政首长提请），组委会成员身份
   * 并入 A₁p，不另发 GB。副秘书长/办公厅（室）序列是政府中层，由本级政府
   * 直接任免（C），不进组委会。
   * ------------------------------------------------------------------------ */
  P.GOV_SECRETARY = {
    province: { lv: 8, title: '省政府秘书长' },
    city:     { lv: 6, title: '市政府秘书长兼办公室主任' },
    county:   { lv: 4, title: '县政府办公室主任' }
  };
  /* 该层级是否设政府秘书长/办公室主任；设则返回 { lv, title } */
  P.govSecretaryOf = function (band) { return P.GOV_SECRETARY[band] || null; };
  /* 判定岗位是否政府秘书长/办公室主任（2026-11-14 合并岗：接受「市政府秘书长
   * 兼办公室主任」全称、去层级字与去政府字写法；同时兼容合并裁定前旧存档的
   * 单职务写法「市政府秘书长／政府秘书长／秘书长」；band 必须匹配，防跨层级误判） */
  P.isGovSecretary = function (o) {
    o = o || {};
    var band = o.band || (o.post && o.post.band) || '';
    var row = P.GOV_SECRETARY[band];
    if (!row) return false;
    var t = String(o.title || '');
    if (t === row.title) return true;
    var bare = row.title.replace(/^(省|市|县)/, '');          /* 政府秘书长兼办公室主任 */
    if (t === bare || t === bare.replace(/^政府/, '')) return true;
    var first = bare.split('兼')[0];                           /* 政府秘书长 / 政府办公厅主任 */
    var lvC = band === 'province' ? '省' : band === 'city' ? '市' : band === 'county' ? '县' : '';
    if (t === first || t === first.replace(/^政府/, '') ||
        (lvC && (t === lvC + first || t === lvC + first.replace(/^政府/, '')))) return true;
    return false;
  };
  /* 省级政府中层复合岗（2026-11-14 用户补题）：省政府副秘书长**兼**办公厅主任。
   * 现实口径（联网核实）：省级秘书长与办公厅主任**分设**——贵州省人大任免条例
   * 第五条（2026 版）：省政府秘书长、委员会（办公室）主任、厅长、局长由省长提请、
   * 本级民大常委会决定任免（B₂）；副秘书长由本级政府直接任免（C，同荆州市办法
   * 的省级同款程序）。两顶常由一人兼任：「省政府副秘书长、办公厅主任」，并任
   * 办公厅党组（组委会）书记。级别正厅级 lv8，与秘书长同格不同岗。
   * 仅省级设此复合岗；市/县是否补副秘书长序列另行裁定。 */
  P.GOV_DEPUTY_SEC = {
    province: { lv: 8, title: '省政府副秘书长兼办公厅主任', dept: '省人民政府办公厅' }
  };
  /* 该层级是否设「副秘书长兼办公厅（室）主任」；设则返回 { lv, title, dept } */
  P.govDeputySecOf = function (band) { return P.GOV_DEPUTY_SEC[band] || null; };

  /* 党委序列同级复合岗（2026-11-20 用户口径）：市/省党委办公厅（室）主任由
   * **副秘书长兼任**——「市委副秘书长，市委办公厅主任」「省委副秘书长，
   * 省委办公厅主任」是现实普遍配置（与政府侧「省政府副秘书长兼办公厅主任」
   * 同构）。秘书长（市委常委，入常）是另一人、另一岗；县委办主任保持独立
   * （县不设秘书长，2026-11-14 裁定县委办主任不入常）。
   * 级别按办公厅（室）正职建制不变：市委办公厅主任 lv6（正处）、省委办公厅
   * 主任 lv8（正厅）——「副秘书长」是党内职务兼名，不因兼职抬级。
   * title 不带辖区字（与 sysPosts 其余条目口径一致，机关名由 dept 承载）。 */
  P.PARTY_DEPUTY_SEC = {
    city:     { lv: 6, title: '副秘书长兼办公室主任', dept: '市委办公室' },
    province: { lv: 8, title: '副秘书长兼办公厅主任', dept: '省委办公厅' }
  };
  /* 该层级是否设党委「副秘书长兼办公厅主任」；设则返回 { lv, title, dept } */
  P.partyDeputySecOf = function (band) { return P.PARTY_DEPUTY_SEC[band] || null; };
  /* 判定岗位是否党委副秘书长兼办公厅主任（兼容带/不带层级字的写法；
   * band 必须匹配——市级岗不得挂省字，防跨层级误判） */
  P.isPartyDeputySec = function (o) {
    o = o || {};
    var band = o.band || (o.post && o.post.band) || '';
    if (!P.PARTY_DEPUTY_SEC[band]) return false;
    var t = String(o.title || '');
    if (t.indexOf('副秘书长') < 0 || !/办公(?:厅|室)主任/.test(t)) return false;
    var other = band === 'city' ? '省' : '市';
    return t.indexOf(other + '委副秘书长') < 0 && t.indexOf(other + '委办公厅') < 0;
  };
  /* 判定岗位是否省级副秘书长兼办公厅主任（接受全称与去层级字写法；band 必须匹配，
   * 防止把市级「副秘书长兼办公室主任」误判成省级建制） */
  P.isGovDeputySec = function (o) {
    o = o || {};
    var band = o.band || (o.post && o.post.band) || '';
    var row = P.GOV_DEPUTY_SEC[band];
    if (!row) return false;
    var t = String(o.title || '');
    if (t === row.title) return true;
    var bare = row.title.replace(/^(省|市|县)/, '');   /* 政府副秘书长兼办公厅主任 */
    return t === bare || t === bare.replace(/^政府/, '');
  };
  var NO_SEAT_LEAD = /^(?:副)?(?:庭长|审判长|检察员|监察官)$/;
  P.BOARD_EXTRA = BOARD_EXTRA;

  /* --------------------------------------------------------------------------
   * 政议局（＝政治局）席位（3.3.7；用户 m22263「委员会中央主席/副主席没有入口」）
   * ----------------------------------------------------------------------------
   * M0 1c 新体系：副国 lv11（旧 lv10）/ 正国 lv12（旧 lv11）/ 主席 lv13。
   * 规格的职级链顶端是「总理」，所以 ①段 只拼得出「政议局委员」。
   * 本作按「政务院总理为政议局当然副主席、核心圈足够时主持政议局」处理：
   *   lv12 总理        —— 核心圈 ≥0.60 → **委员会中央主席**；否则 → **政议局常委**
   *   lv11 副总理      —— 政议局委员（不变）
   * 这样主席/副主席两条都有真实入口，且入口是「到得了的职级 + 核心圈」，
   * 不靠手工造岗位。主席仍兼政务院总理（③段行政照写「总理」）。
   * 返回：'主席' | '副主席' | '政议局委员' | null（非中央返回 null） */
  P.politburoSeat = function (o) {
    o = o || {};
    if ((o.band || '') !== 'central') return null;
    var lv = Math.round(o.lv || 0);
    var t = String(o.title || '');
    /* 用户 2026-11-11 设定：政议局＝四名常委＋若干委员。
     *   四名常委分别兼任：委员会中央主席（兼国家元首）／政务院总理／
     *     全国民大常委会主任／中央纪律委员会书记；其余副国级以上为委员。
     * 进入本函数的 title 可能是裸职称（主任／书记／总理），也可能是全称
     * （民大常委会主任／纪律委员会书记／政务院总理），两种都要认。 */
    var isChair   = /中央委员会主席|委员会中央主席|国家元首/.test(t);               /* 主席（兼国家元首） */
    var isPremier = /^总理$|政务院总理/.test(t);                                    /* 总理（不含副总理） */
    var isNpcChair = /民大常委会主任/.test(t) || (lv === 12 && t === '主任');       /* 全国民大常委会主任（M0 1c：正国 lv12 民代会峰值；副主任 lv11 不匹配） */
    /* 中央纪律委员会书记是政议局常委；但政法委书记（dept 含「政法」）只是委员。
     * 2026-11-24 用户：截图中央政法委书记被误判成政议局常委——裸'书记'须靠 dept
     * 区分（纪委书记 dept=中央纪律检查委员会，政法委书记 dept=中央政法委员会）。
     * 故 isDiscSec 只认 title 明含「纪律委员会书记」或 dept 含「纪律」，不再裸'书记'兜底。 */
    var deptS = String(o.dept || '');
    var isDiscSec  = /纪律委员会书记/.test(t) || (deptS && /纪律/.test(deptS));    /* 中央纪律委员会书记（国家层书记只此一岗；政法委书记不匹配） */
    if (isChair || isPremier || isNpcChair || isDiscSec) return '常委';           /* 四常委 */
    if (lv >= 11) return '委员';                    /* M0 1c：副国 lv11 起（副总理、委员会工作部门正职等由政议局委员兼任） */
    return null;
  };

  /* --------------------------------------------------------------------------
   * 内设机构 / 下属单位岗位（m24009 用户裁定）
   * ----------------------------------------------------------------------------
   * 用户原话：「支队才是科级建制，那副支队长只能是副科级」「你见过哪个副科级
   * 进省厅党组的？甚至省厅内部机构有设置党组的么？」
   *
   * 依据《中国共产党党组工作条例》（2019）：
   *   第六条、第七条——党组只设在**领导机关**中（县级以上民大常委会/政府/
   *     法院/检察院、政府工作部门、派出机关、直属事业单位等）；
   *   第九条——不设党组的情形；第十一条——只有国务院部门派出机构等可设「分党组」。
   *   内设机构（司/处/科/股、总队/支队/大队/中队）与下属单位不是领导机关，
   *   **不设党组**，其干部由本单位（或直接上级单位）按干部管理权限任免。
   *
   * 由此：
   *   ① 内设机构正副职一律无组委会席位（→ 不生成 GB 党组任免文书）；
   *   ② 职级按**建制**套算，不随人走（支队＝科级 ⇒ 支队长正科、副支队长副科）。
   * ------------------------------------------------------------------------ */
  var INNER_TITLE = /(?:总队长|支队长|大队长|中队长|队长|派出所所长|所长|处长|科长|股长)$/;
  var INNER_UNIT_NAME = /(总队|支队|大队|中队)/;

  /* 是否内设机构 / 下属单位岗位（不是本机关领导班子成员） */
  P.isInnerUnit = function (o) {
    o = o || {};
    var t = String(o.title || '').replace(/（[^）]*）/g, '');
    if (!t) return false;
    if (INNER_TITLE.test(t)) return true;
    /* 单位名本身是内设/下属单位（如「河西省公安厅禁毒总队一支队」）：
     * 局/厅/部/院级主官不在此列，他们仍是本机关领导班子。 */
    if (/^(?:副)?(?:局长|厅长|部长|主任|院长|检察长|主席)$/.test(t)) return false;
    var unit = String(o.deptName || (o.org && (o.org.mid || o.org.top)) || '');
    return INNER_UNIT_NAME.test(unit);
  };

  /* 内设单位建制 → 职级（正职＝建制级，副职降一级）
   *   总队＝正处(5)  支队＝正科(3)  大队＝副科(2)  中队＝股级(1，本作按主任科员)
   *   处＝正处(5)    科＝正科(3)    股＝股级(1)    派出所＝副科(2) */
  var INNER_GRADE = [
    { re: /总队长$/, lv: 6 },
    { re: /支队长$/, lv: 4 },
    { re: /大队长$/, lv: 3 },
    { re: /中队长$/, lv: 2 },
    { re: /所长$/,   lv: 3 },
    { re: /处长$/,   lv: 6 },
    { re: /科长$/,   lv: 4 },
    { re: /股长$/,   lv: 2 },
    /* 未点明建制的「队长」（如「副队长」）：按最内层支队＝科级建制计 */
    { re: /队长$/,   lv: 4 }
  ];
  P.innerGrade = function (o) {
    o = o || {};
    var t = String(o.title || '').replace(/（[^）]*）/g, '');
    if (!t) return null;
    var dep = /^副/.test(t);
    var base = dep ? t.slice(1) : t;
    for (var i = 0; i < INNER_GRADE.length; i++) {
      if (INNER_GRADE[i].re.test(base)) return Math.max(0, INNER_GRADE[i].lv - (dep ? 1 : 0));
    }
    return null;
  };

  P.boardSeat = function (o) {
    o = o || {};
    var kind = o.kind || 'inner';
    /* sys 走 P.postSys 细分标签（数据里 post.sys 恒为 'gov'，照传入值判会把
     * 党委/法检职位当成政府部门，给它们发出不存在的组委会文书）。 */
    var sys = P.postSys(o);
    var t = (o.title || '');
    var bare = t.replace(/^常务/, '').replace(/（兼）$/, '');

    /* 纪委是党的工作机关，本身不设党组（《党组工作条例》第二、七条）——
     * 纪委正副职不进任何组委会，也不发 GB 文书（m24110）。 */
    if (P.isDiscipline(o)) return null;

    /* 内设机构/下属单位不设党组（用户 m24009）：副总队长、副支队长、科长等
     * 一律没有组委会席位，只按行政/干部管理权限由本单位（或上级单位）任免。 */
    if (P.isInnerUnit(o)) return null;

    /* 政府秘书长/办公室主任（2026-11-14）：本级政府组成人员，进本级政府
     * 组委会（党组）——「进班子不进级别」；但不是本机关一把手，不任书记，
     * 只给成员席位。 */
    if (P.isGovSecretary({ title: bare, band: o.band })) return '成员';

    /* 用户 m22897：政议局是**委员会**的核心机构，委员会系统不设组委会——
     * 所以主席/副主席/政议局委员都没有 ②段，只有 ①段决策身份与 ③段行政职务。 */
    if (/^政议局/.test(bare)) return null;

    /* ⑤ 党委系统不设组委会（党组只设在非党组织里，党委本身即党的机关）；
     * 监察委员会（与纪委合署、本身即党的工作机关）不设组委会。 */
    if (sys === 'committee' || sys === 'party' ||
        sys === 'supervisory') return null;
    /* 民大常委会**领导班子**设组委会（党组）——《党组工作条例》第七条明确
     * 「县级以上人大常委会」应当设立；跨系统调任（副省长→省民大常委会
     * 党组成员、副主任）须有党组席位文书（用户 2026-11-14）。
     * 仅机关内设机构（办公厅/工作委员会等）与 national 层（民大常委会主任
     * 由政议局常委兼任，toptest C8 既有裁定）不发。 */
    if (sys === 'peoplecongress') {
      /* 民大常委会**主任**（本级人大常委会一把手）自身即机关主要负责人，不再兼任
       * 本机关组委会副书记/成员（现实如此；toptest C8 既有裁定：主任①段已是政议局
       * 常委、无②段）。M0 1c：lv12 national 主任 kindAt 会判成 exec（常务副职高配），故
       * 锚定 title 而非 kind——title 是「民大常委会主任」就一律不发席位。 */
      if (/^民大常委会主任$/.test(bare)) return null;
      /* 2026-11-24 用户：全国民大常委会副主任漏了②段。全国人大常委会（现实人大
       * 常委会）领导班子设党组——**副主任**（M0 1c：lv11 副国，非政议局常委）是党组成员，须发
       * 本级「民大常委会组委会成员／副书记」②段。故 national 只豁免主任，副主任/
       * 常务副主任照地方口径发席位；内设机构（办公厅/工作委员会）仍不发。 */
      if (kind !== 'chief' && kind !== 'deputy' && kind !== 'exec') return null;
    }

    /* ①② 内设机构与非领导职务没有席位；③ 例外职务给委员 */
    if (kind === 'inner' || kind === 'innerDeputy' || kind === 'staff' || kind === 'clerk') {
      if (BOARD_EXTRA.test(bare)) return '成员';
      return null;
    }
    /* ④ 总师与审判业务岗无席位 */
    if (NO_SEAT_LEAD.test(bare)) return null;

    /* 一个机关只有一名组委会书记（＝本机关一把手）。政务院/本级人民政府里，
     * 只有总理、省长、市长、县长、镇长才是书记；政务委员、政务院秘书长虽居
     * 副国级格位，但不是政务院一把手，只能是成员——否则会出现「政务委员」与
     * 「政务院秘书长」两份文件同时写「任政务院组委会书记」。
     * 组成部门（公安部、最高人民法院等）的 chief 仍是本机关书记，不受此限。 */
    if (kind === 'chief') {
      var orgB = String(o.deptName || (o.org && o.org.top) || '');
      var isGovItself = /政务院|人民政府/.test(orgB);
      /* 政府办公厅（室）是政府的工作机关，不是政府本级——机关名里的「人民政府」
       * 只是前缀（××人民政府办公厅）。其正职（办公厅/室主任）是**本机关**组委会
       * （党组）书记：现实里「省政府副秘书长、办公厅主任」兼办公厅党组书记
       * （2026-11-14 省级考题）。政务院秘书长虽挂政务院办公厅，仍按绑定口径
       * 记政务院组委会成员，不在此列（title 不是「办公厅主任」）。 */
      var isOfficeChief = /(?:办公室|办公厅)$/.test(orgB) && /(?:办公室|办公厅)主任$/.test(bare);
      if (isGovItself && !isOfficeChief && !P.GOV_CHIEF.test(bare)) return '成员';
      return '书记';
    }
    if (kind === 'exec') return '副书记';   /* 主官＝书记；分管日常工作的常务副职＝副书记 */
    if (kind === 'deputy') {
      /* 政府本级的「副职」要分班子成员与中层（2026-11-14 考题校准）：
       * 副县长/副市长/副省长/副镇长（GOV_DEPUTY）是政府领导班子成员，进本级
       * 组委会（党组）；副秘书长是政府（办公室）序列的中层干部，不是班子成员，
       * 不进本级组委会——现实中其任免由市政府直接发文（C），不走党组文书。
       * 注意「××人民政府办公室」是政府办的机关（其副主任仍是本机关党组
       * 成员），不得误伤——故以「人民政府/政务院」结尾精确锚定本级政府。 */
      var orgD = String(o.deptName || (o.org && o.org.top) || '');
      if (/^(?:政务院|.*人民政府)$/.test(orgD) && !P.GOV_DEPUTY.test(bare)) return null;
      return '成员';
    }
    return null;
  };

  /* 兼容旧接口：只按 kind 判（无 title/sys 上下文） */
  P.boardOf = function (kind) {
    return P.boardSeat({ kind: kind, sys: 'gov', title: '' });
  };

  /* --------------------------------------------------------------------------
   * 组委会（＝组委会）的设立与任免规则
   * ----------------------------------------------------------------------------
   * 依据《组委会工作条例》（2019 年 4 月 6 日施行，中央印发）：
   *   第六条  有成员领导成员 3 人以上的，经批准可以设立组委会
   *   第七条  一般应当设立：县级以上民大常委会、政府、法院、检察院；
   *           县级以上政府工作部门、派出机关（**街道办事处除外**）、直属事业单位
 *   第九条  一般不设立：成员领导成员不足 3 人的；与委员会的机关合并设立或合署
 *           办公的；由委员会的机关代管的；县级以上政府直属事业单位以外的其他事业
   *           单位；共青团组织；中管企业的下属企业、地方国有企业
   *   第十二条 组委会的设立由中央委员会或者本级地方委员会审批；组委会不得审批设立组委会；
   *           变更、撤销由批准其设立的组委会织决定
   *   第十四条 组委会设书记，必要时设副书记；书记一般由本单位领导班子主要负责人
   *           担任；成员一般 3 至 7 人，副省部级以上单位不超过 9 人
   *   第十五条 组委会成员的任免一般由批准设立组委会的组委会织决定
   *   第二十一条 书记主持组委会全面工作、召集主持组委会会议、签发组委会文件；
   *           书记空缺时上级组委会织可以指定副书记或成员主持日常工作
   * 本作的映射：组委会＝组委会，组委会书记＝组委会主任，副书记＝副主任，成员＝委员。
   * 用户 m22520：科长进市局组委会这类问题，要按现实组委会来设计，含任免。 */
  P.BOARD_RULE = { minMembers: 3, maxDefault: 7, maxHigh: 9, partyAge: 3, partyAgeLv7: 5 };

  /* 组委会成员名额：副省部级以上单位不超过 9 人，其余 3–7 人（第十四条） */
  P.boardQuota = function (band) {
    return (band === 'province' || band === 'central')
      ? P.BOARD_RULE.maxHigh : P.BOARD_RULE.maxDefault;
  };

  /* 批准设立（并任免其成员）的组委会织：本作即同级委员会；
   * 乡镇一级在现实里是基层委员会（不设组委会），本作按 3.3 统一设组委会，
   * 批准机关上提到县委员会（第十二条「本级地方委员会」）。 */
  P.boardApprover = function (band, place) {
    var p = place ? String(place) : '';
    if (band === 'central') return '委员会中央';
    /* 用户 m23458：地方委员会直接叫「××省委 / ××市委 / ××县委 / ××镇委员会」 */
    var bare = (p || '').replace(/(省|市|县|区|镇|乡)$/, '');
    var map0 = { province: '省委', city: '市委', county: '县委', town: '镇委员会' };
    return (bare || '本') + (map0[band] || '县委');
  };

  /* 这个机关该不该设组委会（返回 { ok, why }） */
  P.boardEligible = function (o) {
    o = o || {};
    var sys = o.sys || 'gov';
    var org = String(o.org || '');
    var title = String(o.title || '');
    var members = (typeof o.members === 'number') ? o.members : 3;
    if (members < P.BOARD_RULE.minMembers) return { ok: false, why: '成员领导成员不足 3 人（第六条）' };
    if (sys === 'committee') return { ok: false, why: '与委员会的机关合并设立／合署办公（第九条）' };
    if (sys === 'youth') return { ok: false, why: '共青团组织不设组委会（第九条）' };
    if (/街道/.test(org) || /街道/.test(title)) return { ok: false, why: '政府派出机关中的街道办事处除外（第七条）' };
    if (sys === 'soe' || sys === 'local_soe') return { ok: false, why: '地方国有企业不设组委会（第九条）' };
    if (sys === 'public_inst' && !o.govDirect) return { ok: false, why: '政府直属事业单位以外的其他事业单位不设组委会（第九条）' };
    return { ok: true, why: '' };
  };

  /* 校验（由 ST.cfg.check 调用） */
  P._check = function () {
    var probs = [];
    P.BANDS.forEach(function (b) {
      var t = P.TITLE[b];
      var NL = (ST.cfg.ranks && ST.cfg.ranks.count) || 14;
      if (!t || t.length !== NL) probs.push('posts.TITLE[' + b + '] 必须是 ' + NL + ' 档，实为 ' + (t ? t.length : 0));
      var d = P.DEPTH[b];
      if (!d || typeof d[0] !== 'number') probs.push('posts.DEPTH[' + b + '] 缺 0 级');
    });
    /* 3.3.7 对标：法检监在各级的职级必须与政府副职同级（这里只校验公安表齐全） */
    ['central', 'province', 'city', 'county', 'town'].forEach(function (b) {
      if (!P.SYSTEM_OVERRIDE.police[b]) probs.push('posts.SYSTEM_OVERRIDE.police 缺 ' + b);
    });
    /* 职级到层级的池子必须覆盖 0~13（M0 1c 新 14 级） */
    for (var i = 0; i <= 13; i++) if (!P.BAND_POOL[i]) probs.push('posts.BAND_POOL 缺 lv' + i);
    if (!(P.CHIEF.test('县长') && P.CHIEF.test('副市长') && !P.CHIEF.test('局长'))) {
      probs.push('posts.CHIEF 必须只匹配一级政府主官');
    }
    /* 常务副职：能不能设只看「正职是否高配」（P0118），不看职级高低 */
    var G = P.execGate;
    if (G('town', 'gov', '副县长')) probs.push('乡镇政府不设常务副职（P0092）');
    if (!G('county', 'gov', '副县长')) probs.push('县区级应设常务副县长');
    if (!G('city', 'gov', '副市长')) probs.push('市州级应设常务副市长');
    if (!G('province', 'gov', '副省长')) probs.push('省级应设常务副省长');
    /* 政府条线部门不设常务副职（用户 2026-11-17：照搬现实——政府口只有公安
     * 设常务（局长由政府副职兼任）；对照：国家发改委无常务副主任、财政部无常务副部长） */
    if (G('county', 'gov', '副局长')) probs.push('政府县局不设常务副局长（现实政府口只有公安设常务）');
    if (G('city', 'gov', '副局长')) probs.push('政府市局不设常务副局长（现实政府口只有公安设常务）');
    if (G('province', 'gov', '副厅长')) probs.push('政府厅局不设常务副厅长（现实政府口只有公安厅设常务）');
    if (G('central', 'gov', '副部长')) probs.push('政府部委不设常务副部长（发改委/财政部无此称谓）');
    if (G('county', 'party', '副书记')) probs.push('委员会本级不设常务副书记');
    if (G('province', 'party', '副书记')) probs.push('省委员会不设常务副书记');
    if (G('central', 'party', '常委')) probs.push('委员会本级常委不是常务副职');
    /* 委员会工作部门：正职由常委（政议局委员）兼任＝高配，故设常务副部长（P0079/P0085） */
    if (!G('central', 'party', '副部长')) probs.push('中央委员会工作部门应设常务副部长（中组部/中宣部/统战部）');
    if (!G('province', 'party', '副部长')) probs.push('省委员会组织部等应设常务副部长');
    if (!G('county', 'party', '副部长')) probs.push('县区委员会工作部门应设常务副部长');
    if (!G('city', 'party', '副主任')) probs.push('市委员会办公厅应设常务副主任');
    if (G('county', 'party', '副主任', '县委办公室')) probs.push('县区委办不设常务副主任（用户 2026-11-14 裁定）');
    if (G('town', 'party', '副部长')) probs.push('乡镇委员会不设「部」，也就无常务副部长');
    if (G('town', 'police', '副局长')) probs.push('乡镇派出所不设常务副职');
    if (!G('county', 'police', '副局长')) probs.push('县区公安局应有常务副局长（正职由副县长兼任）');
    if (!G('county', 'court', '副院长')) probs.push('县区法院应有常务副院长（P0105）');
    if (!G('county', 'procuratorate', '副检察长')) probs.push('县区检察院应有常务副检察长（P0110）');
    if (G('county', 'npc', '副主任')) probs.push('民大常委会不设常务副主任（对照现实人大常委会）');
    if (G('town', 'npc', '副主席')) probs.push('乡镇人代会不设常务副主席');
    if (G('province', 'gov', '副处长')) probs.push('内设机构负责人不设常务');
    /* 「设置管理」五条口径必须齐全（用户 m11567） */
    var R = P.EXEC_RULES;
    if (R.perOrg !== 1) probs.push('EXEC_RULES.perOrg 必须为 1（一机关一名常务）');
    if (R.highGradeSpan !== 2) probs.push('EXEC_RULES.highGradeSpan 必须为 2（高配只及正职与常务两级）');
    if (!R.firstSuccessor) probs.push('EXEC_RULES.firstSuccessor 必须为 true（常务是正职第一递补）');
    if (R.fileWording !== 'base') probs.push('EXEC_RULES.fileWording 必须为 base（正式文件不写常务）');
    if (!R.notActing) probs.push('EXEC_RULES.notActing 必须为 true（常务≠主持工作）');
    if (!/常务/.test(P.execWhy('county', 'gov', '副县长') || '')) probs.push('execWhy 能设时必须返回理由');
    if (P.execWhy('town', 'gov', '副县长') !== null) probs.push('execWhy 不能设时必须返回 null');
    /* 系统职位梯子（P.SYS_LEAD / P.sysPosts）必须与建制职级表对齐：
     * 县法院院长与 SysGrade 同口径（副处4），县委组织部部长亦为副处4。 */
    var sp = P.sysPosts('county', 5);   /* M0 1c：旧 lv4 副处 → 新 lv5 */
    function hasPost(sys, title) {
      return sp.some(function (e) { return e.sys === sys && e.title === title; });
    }
    if (!hasPost('party', '副书记')) probs.push('sysPosts(county,4) 缺县委副书记');
    if (!hasPost('party', '部长')) probs.push('sysPosts(county,4) 缺县委工作部门正职（部长）');
    if (!hasPost('court', '院长')) probs.push('sysPosts(county,4) 缺县法院院长');
    if (!hasPost('procuratorate', '检察长')) probs.push('sysPosts(county,4) 缺县检察院检察长');
    if (!hasPost('disc', '书记')) probs.push('sysPosts(county,4) 缺县纪委书记');
    if (!sp.some(function (e) { return e.sys === 'disc' && e.title === '书记' && e.hats.indexOf('监察委员会主任') >= 0; }) ||
        hasPost('supervisory','主任')) probs.push('县纪委书记与监察委员会主任必须为一个职位包');
    var sp5 = P.sysPosts('county', 6);   /* M0 1c：旧 lv5 正处（县委书记）→ 新 lv6 */
    if (!sp5.some(function (e) { return e.sys === 'party' && e.title === '书记'; }))
      probs.push('sysPosts(county,5) 缺县委书记');
    if (!sp5.some(function (e) { return e.sys === 'party' && e.title === '书记' && e.hats.indexOf('民大常委会主任') >= 0; }) ||
        sp5.some(function (e) { return e.sys === 'peoplecongress' && e.title === '主任'; }))
      probs.push('县委书记与民大常委会主任必须为一个职位包');
    /* 非常委部门（办公室/政研室/网信办）正职只是单位本级职级：县＝正科级(lv4)、
     * 市＝正处级(lv6)，不得按常委级(L-1)抬高（用户 2026-11-11：政研室主任是正处级
     * 不是副厅级；组织部部长副厅级是因为他兼市委常委，不是因为他是组织部长）。 */
    var spc3 = P.sysPosts('county', 4);   /* M0 1c：旧 lv3 正科 → 新 lv4 */
    if (!spc3.some(function (e) { return e.sys === 'party' && e.title === '主任'; }))
      probs.push('sysPosts(county,3) 缺县委非常委部门正职（主任，正科级）');
    var spct5 = P.sysPosts('city', 6);   /* M0 1c：旧 lv5 正处 → 新 lv6 */
    if (!spct5.some(function (e) { return e.sys === 'party' && e.title === '主任'; }))
      probs.push('sysPosts(city,5) 缺市委非常委部门正职（主任，正处级）');
    /* 乡镇不设院级机构：法院/检察院/监察委员会不得出现在乡镇梯子里 */
    var townPosts = P.sysPosts('town', 3).concat(P.sysPosts('town', 4));   /* M0 1c：旧 lv2/3 → 新 lv3/4 */
    ['court', 'procuratorate', 'supervisory'].forEach(function (sy) {
      if (townPosts.some(function (e) { return e.sys === sy; }))
        probs.push('乡镇不设' + sy + '院级机构，sysPosts(town) 不应含该系统的岗位');
    });
    /* 2026-11-13 体系重构：党委办/秘书长分级入常 + 公安/法检监职级高配 */
    if (P.isStandingPartyDept('随云县委办公室', 'county')) probs.push('县委办（县区）不应入常（用户 2026-11-14 裁定）');
    if (P.isStandingPartyDept('潮阳市委办公厅', 'city')) probs.push('市委办（市州）不应入常（由秘书长入常）');
    if (!P.isStandingPartyDept('潮阳市委秘书长', 'city')) probs.push('市委秘书长（市州）应入常');
    if (P.isStandingPartyDept('随云县委秘书长', 'county')) probs.push('县委秘书长（县区）不应存在（县区无秘书长）');
    /* 2026-11-20 党委复合岗：市/省办公厅主任由副秘书长兼任（用户口径） */
    (function () {
      var c5 = P.sysPosts('city', 6).filter(function (e) { return e.sys === 'party' && e.dept === '市委办公室'; });
      var chief = c5.filter(function (e) { return e.kind === 'chief'; })[0];
      var dep = P.sysPosts('city', 5).filter(function (e) { return e.sys === 'party' && e.dept === '市委办公室' && e.kind === 'deputy'; })[0];
      if (!chief || chief.title !== '副秘书长兼办公室主任') probs.push('市委办公室正职应为复合岗「副秘书长兼办公室主任」');
      if (chief && chief.standing) probs.push('市委副秘书长兼办公厅主任不应入常（办公厅非常委部门）');
      if (!dep || dep.title !== '副主任') probs.push('市委办公室副职应为「副主任」');
      var p7 = P.sysPosts('province', 8).filter(function (e) { return e.sys === 'party' && e.kind === 'chief' && /办公厅/.test(e.dept); })[0];  /* M0 1c：旧 lv7→新 lv8 */
      if (!p7 || p7.title !== '副秘书长兼办公厅主任' || p7.dept !== '省委办公厅') probs.push('省委办公厅正职应为复合岗（lv8），实得 ' + (p7 && p7.dept + p7.title));
      var cty = P.sysPosts('county', 4).filter(function (e) { return e.sys === 'party' && e.kind === 'chief' && /办公室/.test(e.dept); })[0];  /* M0 1c：旧 lv3→新 lv4 */
      if (!cty || cty.title !== '主任' || cty.dept !== '县委办公室') probs.push('县委办主任保持「主任」独立岗（县不设秘书长），实得 ' + (cty && cty.dept + cty.title));
      var sec6 = P.sysPosts('city', 7).filter(function (e) { return e.sys === 'party' && e.kind === 'chief' && /秘书长/.test(e.title); })[0];  /* M0 1c：旧 lv6→新 lv7 */
      if (!sec6 || sec6.dept !== '市委秘书长') probs.push('市委秘书长仍为独立入常岗（lv7），实得 ' + (sec6 && sec6.dept));
      if (!P.isPartyDeputySec({ title: '副秘书长兼办公厅主任', band: 'city' })) probs.push('isPartyDeputySec 应认复合岗');
      if (!P.isPartyDeputySec({ title: '市委副秘书长兼市委办公厅主任', band: 'city' })) probs.push('isPartyDeputySec 应认带层级字写法');
      if (P.isPartyDeputySec({ title: '省委副秘书长兼办公厅主任', band: 'city' })) probs.push('isPartyDeputySec band 校验：市岗不得挂省字');
      if (P.isPartyDeputySec({ title: '办公室主任', band: 'city' })) probs.push('isPartyDeputySec 不应认普通办公室主任');
      if (P.partyDeputySecOf('county') || P.partyDeputySecOf('town') || P.partyDeputySecOf('central')) probs.push('委员会复合岗仅市/省设置');
      if (P.boardSeat({ kind: 'chief', title: '副秘书长兼办公厅主任', band: 'city', sys: 'party', deptName: '潮阳市委办公厅' }) !== null)
        probs.push('委员会办公厅不设组委会，复合岗不应有 ②段席位');
    })();
    /* M0 1c：sysGrade 实际期望值随新职级体系 +1（旧 4/6/4/4/5 → 新 5/7/5/5/6） */
    if (P.sysGrade({ band: 'county', kind: 'chief', sys: 'police', title: '公安局局长', deptName: '随云县公安局' }) !== 5)
      probs.push('县公安局长应高配为副处级（lv5）');
    if (P.sysGrade({ band: 'city', kind: 'chief', sys: 'police', title: '公安局局长', deptName: '潮阳市公安局' }) !== 7)
      probs.push('市公安局长应高配为副厅级（lv7）');
    if (P.sysGrade({ band: 'county', kind: 'chief', sys: 'court', title: '院长', deptName: '随云县人民法院' }) !== 5)
      probs.push('县法院院长应高配为副处级（lv5）');
    if (P.sysGrade({ band: 'city', kind: 'deputy', sys: 'party', title: '副部长', deptName: '潮阳市委组织部' }) !== 5)
      probs.push('市委组织部副部长应为副处级（lv5）');
    if (P.sysGrade({ band: 'city', kind: 'exec', sys: 'party', title: '常务副部长', deptName: '潮阳市委组织部' }) !== 6)
      probs.push('市委组织部常务副部长应高配为正处级（lv6，比副部长高半级）');
    /* 2026-11-14 政府秘书长/办公室主任：进本级组委会、级别不变；
     * 二次裁定：秘书长兼办公室主任不拆开（一人一岗，和现实一样） */
    if (!P.isGovSecretary({ title: '市政府秘书长兼办公室主任', band: 'city' })) probs.push('isGovSecretary 应认出合并岗「市政府秘书长兼办公室主任」');
    if (!P.isGovSecretary({ title: '省政府秘书长', band: 'province' })) probs.push('isGovSecretary 应认出「省政府秘书长」（省级与办公厅主任分设）');
    if (P.isGovSecretary({ title: '省政府秘书长兼办公厅主任', band: 'province' })) probs.push('省级秘书长与办公厅主任分设，不认合并岗');
    if (!P.isGovSecretary({ title: '秘书长兼办公室主任', band: 'city' })) probs.push('isGovSecretary 应认去层级字合并岗写法');
    if (!P.isGovSecretary({ title: '市政府秘书长', band: 'city' })) probs.push('isGovSecretary 应兼容旧存档单职务写法「市政府秘书长」');
    if (!P.isGovSecretary({ title: '县政府办公室主任', band: 'county' })) probs.push('isGovSecretary 应认出县政府办公室主任');
    if (P.isGovSecretary({ title: '市政府秘书长兼办公室主任', band: 'county' })) probs.push('band 不匹配时 isGovSecretary 应为 false');
    if (P.isGovSecretary({ title: '市政府秘书长兼办公厅主任', band: 'city' })) probs.push('市级不会兼「办公厅主任」（办公厅是省级建制）');
    if (P.isGovSecretary({ title: '市委秘书长', band: 'city' })) probs.push('委员会秘书长不是政府秘书长');
    if (P.govSecretaryOf('town') || P.govSecretaryOf('central')) probs.push('乡镇不设政府秘书长；中央为政务院秘书长（另表）');
    if (P.boardSeat({ kind: 'chief', title: '市政府秘书长兼办公室主任', band: 'city', sys: 'gov', deptName: '潮阳市人民政府' }) !== '成员')
      probs.push('市政府秘书长兼办公室主任应进市政府组委会成员（不是书记）');
    if (P.boardSeat({ kind: 'chief', title: '县政府办公室主任', band: 'county', sys: 'gov', deptName: '随云县人民政府' }) !== '成员')
      probs.push('县政府办公室主任应进县政府组委会成员');
    if (P.boardSeat({ kind: 'deputy', title: '市政府副秘书长', band: 'city', sys: 'gov', deptName: '潮阳市人民政府' }) !== null)
      probs.push('副秘书长是政府序列中层，不进本级组委会（2026-11-14 考题校准）');
    if (P.boardSeat({ kind: 'deputy', title: '副市长', band: 'city', sys: 'gov', deptName: '潮阳市人民政府' }) !== '成员')
      probs.push('副市长仍是政府班子成员（组委会成员）');
    if (P.boardSeat({ kind: 'deputy', title: '办公室副主任', band: 'city', sys: 'gov', deptName: '潮阳市人民政府办公室' }) !== '成员')
      probs.push('政府办公室副主任仍是本机关组委会成员（不得误伤）');
    /* 2026-11-14 省级补题：省政府副秘书长兼办公厅主任（与秘书长分设的中层复合岗） */
    if (!P.isGovDeputySec({ title: '省政府副秘书长兼办公厅主任', band: 'province' })) probs.push('isGovDeputySec 应认出省级复合岗');
    if (!P.isGovDeputySec({ title: '政府副秘书长兼办公厅主任', band: 'province' })) probs.push('isGovDeputySec 应认去层级字写法');
    if (P.isGovDeputySec({ title: '省政府副秘书长兼办公厅主任', band: 'city' })) probs.push('isGovDeputySec 仅省级设置，band 不匹配应 false');
    if (P.isGovDeputySec({ title: '市政府副秘书长兼办公室主任', band: 'city' })) probs.push('市级办公室复合岗不是省级副秘书长兼办公厅主任');
    if (P.isGovSecretary({ title: '省政府副秘书长兼办公厅主任', band: 'province' })) probs.push('副秘书长兼办公厅主任不是 GOV_SECRETARY 建制岗');
    if (P.boardSeat({ kind: 'chief', title: '省政府副秘书长兼办公厅主任', band: 'province', sys: 'gov', deptName: '中州省人民政府办公厅' }) !== '书记')
      probs.push('省政府副秘书长兼办公厅主任应为办公厅组委会书记');
    if (P.boardSeat({ kind: 'chief', title: '办公室主任', band: 'city', sys: 'gov', deptName: '潮阳市人民政府办公室' }) !== '书记')
      probs.push('政府办公室主任应是本办公室组委会书记');
    if (P.boardSeat({ kind: 'chief', title: '政务院秘书长', band: 'central', sys: 'gov', deptName: '政务院办公厅' }) !== '成员')
      probs.push('政务院秘书长仍按政务院组委会成员（不因挂办公厅改判书记）');
    if (P.sysGrade({ band: 'city', kind: 'chief', sys: 'gov', title: '市政府秘书长兼办公室主任', deptName: '潮阳市人民政府' }) !== null)
      probs.push('政府秘书长走政府职级表，sysGrade 应为 null（级别按 lv 本身，不抬高）');
    return probs;
  };

  ST.cfg = ST.cfg || {};
  ST.cfg._check = ST.cfg._check || {};
  ST.cfg.posts = P;
  ST.cfg._check.posts = P._check;

})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
