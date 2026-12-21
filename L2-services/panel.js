/* ============================================================================
 * L2-services / panel.js —— 面板的派生量（每月末重算）
 * ----------------------------------------------------------------------------
 * 9 格里只有 4 格会被事件直接改动（gdp / budget / env / debt，见 settle.panelDelta），
 * 其余 5 格是「派生量」，不该自己乱跳，但也不能永远不动：
 *
 *   常住人口    —— 跟 GDP 弱相关（产业起来了人回来，GDP 塌了人外流），弹性 0.3
 *   居民收入    —— 跟 GDP 相关，弹性 0.5（增长的果实传导到居民，但慢于总量）
 *   工业地价    —— 跟 GDP 相关，弹性 0.4
 *   举债成本    —— 看债务率（debt/gdp）：越过 0.8 的警戒线开始抬升
 *   可用地块    —— 用掉就不再回来（只由具体事件扣减，本文件不碰）
 *
 * 基准值 base 在开局时快照一次，之后都按「相对开局倍数」算，避免连年复利漂移。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var PN = ST.svc.panel = {};

  PN.snapshot = function (s) {
    s.panelBase = {
      gdp: s.panels.gdp, income: s.panels.income,
      landPrice: s.panels.landPrice, finCost: s.panels.finCost,
      pop: s.panels.pop, debt: s.panels.debt
    };
  };

  function clampPanel(key, v) {
    var P = (ST.cfg.panel && ST.cfg.panel.panels) || [];
    for (var i = 0; i < P.length; i++) {
      if (P[i].key !== key) continue;
      var lo = typeof P[i].min === 'number' ? P[i].min : 0;
      var hi = typeof P[i].max === 'number' ? P[i].max : 1e9;
      return Math.max(lo, Math.min(hi, v));
    }
    return v;
  }

  PN.derive = function (s) {
    if (!s.panelBase) PN.snapshot(s);
    var B = s.panelBase, g = B.gdp > 0 ? s.panels.gdp / B.gdp : 1;
    if (!isFinite(g) || g <= 0) g = 0.01;
    var gp = function (e) { return Math.pow(g, e); };

    if (typeof s.panels.income === 'number') {
      s.panels.income = clampPanel('income', (typeof B.income==='number'?B.income:s.panels.income) * gp(0.5));
    }
    if (typeof s.panels.landPrice === 'number') {
      s.panels.landPrice = clampPanel('landPrice', (typeof B.landPrice==='number'?B.landPrice:s.panels.landPrice) * gp(0.4));
    }
    if (typeof s.panels.pop === 'number') {
      /* 人口只做小幅修正：开局值当作长期均衡，最多 ±8% */
      var k = Math.max(0.92, Math.min(1.08, gp(0.3)));
      s.panels.pop = clampPanel('pop', (typeof B.pop==='number'?B.pop:s.panels.pop) * k);
    }
    /* 举债成本：债务率越过 0.8 之后每 0.1 抬 1 个百分点 */
    if (typeof s.panels.debt === 'number' && s.panels.gdp > 0) {
      var ratio = s.panels.debt / s.panels.gdp;
      var warn = (ST.cfg.panel.debtRatio && ST.cfg.panel.debtRatio.warnAt) || 0.8;
      var extra = Math.max(0, ratio - warn) * 10;
      s.panels.finCost = clampPanel('finCost', (typeof B.finCost==='number'?B.finCost:3) + extra);
    }
    return s.panels;
  };

  PN.debtRatio = function (s) {
    if (!s.panels.gdp) return 0;
    return s.panels.debt / s.panels.gdp;
  };


  /* ---- 地方年度账（2026-12-21 数据策略）：s.panels 不再是静态盘。
   * 月结 tick 按属地画像产业热度/财政压力推进 GDP/财政/债务，
   * 在手项目债务维度入债务余额；年末落 annual，同比读账不造数。
   * 按属地分账，调动换属地保留旧账、新属地新账。 ---- */
  function placeKey(s) {
    var post = s.post || {};
    return (post.place || '本地') + '|' + (post.band || 'county');
  }
  PN.placeLedger = function (s) {
    s.placeLedger = s.placeLedger || {};
    var k = placeKey(s);
    if (!s.placeLedger[k]) {
      if (!s.panelBase) PN.snapshot(s);
      s.placeLedger[k] = { place: (s.post && s.post.place) || '本地',
        band: (s.post && s.post.band) || 'county',
        base: { gdp: s.panels.gdp, budget: s.panels.budget,
          pop: s.panels.pop, debt: s.panels.debt },
        annual: [], lastTick: null };
    }
    return s.placeLedger[k];
  };
  PN.tickMonth = function (s) {
    if (!s.panels || s.over) return;
    var led = PN.placeLedger(s);
    var ym = (s.date && s.date.y) + '-' + (s.date && s.date.m);
    if (led.lastTick === ym) return;
    led.lastTick = ym;
    var MC = ST.svc.matterCore;
    var pp = MC && MC.placeProfileFor
      ? MC.placeProfileFor({ place: led.place, band: led.band }) : null;
    var heat = pp ? pp.industryHeat : 55;
    var fiscal = pp ? pp.fiscalStress : 55;
    /* 年增速：产业热度 38→3.5%，90→9.5%；财政压力拖累 0~1.5pt */
    var gdpAnnual = 0.035 + (heat - 38) / 52 * 0.06 - Math.max(0, fiscal - 60) / 40 * 0.015;
    var projects = (s.core2 && s.core2.projects) || [];
    var active = projects.filter(function (p) {
      return p.status === 'active' || p.status === 'operating'; });
    var projBoost = Math.min(0.012, active.length * 0.002);
    s.panels.gdp *= 1 + (gdpAnnual + projBoost) / 12;
    s.panels.budget *= 1 + (gdpAnnual * 0.8) / 12;
    /* 债务：项目建设期举债、运营期偿还；财政压力高时净增 */
    var debtDelta = 0;
    active.forEach(function (p) {
      var scale = (p.impact || 50) / 50;
      debtDelta += (p.status === 'operating' ? -0.0015 : 0.0025) * scale;
    });
    s.panels.debt *= 1 + debtDelta + Math.max(0, fiscal - 65) / 35 * 0.002;
    if (s.panels.debt < 0) s.panels.debt = 0;
    PN.derive(s);
    if (s.date && s.date.m === 1) {
      if (PN.rotateRoster) PN.rotateRoster(s);
      if (PN.rotateSystemRoster) PN.rotateSystemRoster(s);
    }
    if (s.date && s.date.m === 12) {
      led.annual.push({ y: s.date.y, gdp: s.panels.gdp,
        budget: s.panels.budget, pop: s.panels.pop, debt: s.panels.debt,
        debtRatio: s.panels.budget ? s.panels.debt / s.panels.budget * 100 : 0 });
      if (led.annual.length > 60) led.annual.splice(0, 10);
    }
  };
  /* 数值带：当前值 + 同比（读 annual 账；首年与开局 base 年化对比，
   * 口径在展示层标注「较入职时年化」不冒充统计同比）。 */
  PN.statBand = function (s) {
    var led = PN.placeLedger(s);
    var prev = led.annual.length ? led.annual[led.annual.length - 1] : null;
    var months = Math.max(1, ((s.stats && s.stats.months) || 0) + 1);
    function yoy(cur, key) {
      if (prev && typeof prev[key] === 'number' && prev[key] > 0)
        return (cur / prev[key] - 1) * 100;
      var base = led.base[key];
      if (!(base > 0)) return null;
      return (Math.pow(cur / base, 12 / Math.max(1, months)) - 1) * 100;
    }
    var ratio = s.panels.budget ? s.panels.debt / s.panels.budget * 100 : 0;
    var prevRatio = prev ? prev.debtRatio
      : (led.base.budget ? led.base.debt / led.base.budget * 100 : ratio);
    var deltaLabel = prev && months >= 12 ? '同比' : '较入职时年化';
    return [
      { key: 'gdp', name: '地区生产总值', value: s.panels.gdp, unit: '亿元', delta: yoy(s.panels.gdp, 'gdp'), deltaLabel: deltaLabel, goodWhenUp: true },
      { key: 'budget', name: '一般公共预算收入', value: s.panels.budget, unit: '亿元', delta: yoy(s.panels.budget, 'budget'), deltaLabel: deltaLabel, goodWhenUp: true },
      { key: 'pop', name: '常住人口', value: s.panels.pop, unit: '万人', delta: yoy(s.panels.pop, 'pop'), deltaLabel: deltaLabel, goodWhenUp: true },
      { key: 'debtRatio', name: '政府债务率', value: ratio, unit: '%', delta: ratio - prevRatio, deltaUnit: '个百分点', deltaLabel: deltaLabel, goodWhenUp: false }
    ];
  };

  /* ---- 36 线部门名与正副职称谓（单一真源，wang 2026-12-21 核名）：
   * 委员会 7 + 政府 23 + 民大/法/检/监 4 = 34 个部门/系统正职，
   * 加委员会、政府两个系统本身即 36 线。机构名走 institutions 合并表，
   * 不再按旧条线别名猜后缀：发改委/卫健委正职是主任不是局长，
   * 教体县市局长、省/中央教工委主任，金融资产县局长、市以上
   * 委员会主任，审计署审计长，电网负责人/副总经理，办公厅（室）主任。 */
  var COMMITTEE_LINES = ['org', 'prop', 'united', 'polaff', 'office', 'policy', 'cyber'];
  var GOV_LINES = ['govOffice', 'dev', 'fin', 'tech', 'fsr', 'tax', 'tobacco',
    'pub', 'mca', 'justice', 'hrss', 'health', 'edu', 'culture', 'mem',
    'housing', 'transport', 'agri', 'water', 'natres', 'mee', 'audit',
    'data', 'power'];
  PN.deputyTitleOf = function (chief) {
    return chief === '负责人' ? '副总经理' : '副' + chief;
  };
  PN.lineDept = function (line, band, prefix) {
    band = band || 'county'; prefix = prefix || '';
    if (band === 'town' || band === 'street') band = 'county';
    var committeeAlias = { org: '组织部', prop: '宣传部',
      united: '统一战线工作部', polaff: '政法委员会',
      office: band === 'province' || band === 'central' ? '办公厅' : '办公室',
      policy: '政策研究室', cyber: '网信办' };
    if (committeeAlias[line]) {
      var cChief = line === 'polaff' ? '书记'
        : /部$/.test(committeeAlias[line]) ? '部长' : '主任';
      return { lineId: line, system: 'committee',
        dept: (band === 'central' ? '中央' : prefix + '委') + committeeAlias[line],
        chief: cChief, deputy: PN.deputyTitleOf(cChief) };
    }
    if (line === 'npc' || line === 'court' || line === 'proc' || line === 'superv') {
      var sysDept = line === 'npc'
          ? (band === 'central' ? '全国民大常委会' : prefix + '民大常委会')
        : line === 'court'
          ? (band === 'central' ? '最高人民法院'
            : prefix + (band === 'province' ? '高级人民法院'
              : band === 'city' ? '中级人民法院' : '人民法院'))
        : line === 'proc'
          ? (band === 'central' ? '最高人民检察院' : prefix + '人民检察院')
          : (band === 'central' ? '国家监察院' : prefix + '监察院');
      var sChief = line === 'npc' ? '主任' : line === 'proc' ? '检察长' : '院长';
      return { lineId: line, system: line, dept: sysDept,
        chief: sChief, deputy: PN.deputyTitleOf(sChief) };
    }
    var I = ST.cfg.institutions;
    var alias = I && I.nameOf ? I.nameOf(line, band) : '';
    if (!alias) return null;
    var chief = line === 'audit' && band === 'central' ? '审计长'
      : line === 'power' ? '负责人'
      : /委员会$|办公室$|办公厅$/.test(alias) ? '主任'
      : /部$/.test(alias) ? '部长' : /厅$/.test(alias) ? '厅长' : '局长';
    return { lineId: line, system: 'gov',
      dept: band === 'central' ? alias : prefix + alias,
      chief: chief, deputy: PN.deputyTitleOf(chief) };
  };
  function rosterPrefix(s) {
    var post = s.post || {};
    if (post.band === 'central') return '';
    var raw = post.band === 'province' ? (post.prov || post.place || '')
      : post.band === 'city' ? (post.city || post.place || '')
      : post.band === 'town' || post.band === 'street' ? (post.town || post.place || '')
      : (post.county || post.place || '');
    return String(raw || '本地').replace(/人民政府|委员会|政府$/, '');
  }

  /* ---- 本级部门名册（数据策略）：所在部门正副职+分工、其他部门名单。
   * 首次生成落 s.deptRoster，人名走 entitygen 生涯账；每年1月小概率
   * 轮换一人并记 log；调动换部门/属地重生成。 ---- */
  PN.deptRoster = function (s) {
    var post = s.post || {};
    var key = (post.place || '') + '|' + (post.deptName || '') + '|' + (post.band || '');
    var EG = ST.svc.entity;
    var seq = 0;
    function person(tag) {
      seq++;
      if (EG && EG.nameAt) {
        try { return EG.nameAt(s.seed || 1, 'deptRoster|' + key + '|' + (tag || seq)); }
        catch (e) {}
      }
      return '待任命';
    }
    function chiefTitleOf(dept) {
      return /检察院$/.test(dept) ? '检察长'
        : /法院$|监察院$/.test(dept) ? '院长'
        : /纪律检查委员会$|政法委员会$/.test(dept) ? '书记'
        : /审计署$/.test(dept) ? '审计长'
        : /(供电公司|电网公司|国家电网)$/.test(dept) ? '负责人'
        : /办公室$|办公厅$/.test(dept) ? '主任'
        : /派出所$|所$/.test(dept) ? '所长'
        : /大队$/.test(dept) ? '大队长' : /站$/.test(dept) ? '站长'
        : /委员会$|常委会$|委$|中心$|办$|室$/.test(dept) ? '主任'
        : /部$/.test(dept) ? '部长' : /厅$/.test(dept) ? '厅长' : '局长';
    }
    function ownLineId() {
      var profile = s.core2 && s.core2.seatProfile;
      var line = profile && profile.line;
      if (line === 'disc') line = 'superv';
      if (line && PN.lineDept(line, post.band || 'county', '')) return line;
      var I = ST.cfg.institutions;
      line = I && I.lineOf ? I.lineOf(post.deptName || '') : null;
      return line && PN.lineDept(line, post.band || 'county', '') ? line : null;
    }
    /* 其他部门名册：合并后 canonical 部门名+正副职；旧档原地纠名保留人名。 */
    function buildOthers(dept, oldOthers) {
      var DP = ST.cfg.deptprofiles;
      var band = post.band || 'county';
      var prefix = rosterPrefix(s);
      var own = ownLineId();
      var keep = {};
      (oldOthers || []).forEach(function (o) {
        if (o && o.lineId) keep[o.lineId] = o;
      });
      return COMMITTEE_LINES.concat(GOV_LINES, ['npc', 'court', 'proc', 'superv'])
        .filter(function (id) { return id !== own; })
        .map(function (id) {
          var d = PN.lineDept(id, band, prefix);
          var L = DP && DP.byId ? DP.byId(id) : null;
          var prev = keep[id] || {};
          return { dept: d.dept, lineId: id, line: L ? L.name : id,
            duty: L ? String(L.duties || '').split('、')[0] : '',
            chief: { name: (prev.chief && prev.chief.name) || person(id + '|chief'),
              title: d.chief },
            deputy: { name: (prev.deputy && prev.deputy.name) || person(id + '|deputy'),
              title: d.deputy } };
        });
    }
    /* 分管科室与科内骨干：人物页按座位取用（副职看分管科室负责人、
     * 内设负责人看副手与骨干、科员看同科室同事），生成后落档不漂移。 */
    function buildSections(deptName) {
      var DP = ST.cfg.deptprofiles;
      var line = DP && DP.LINES ? DP.LINES.filter(function (L) {
        return deptName.indexOf(L.name) >= 0 ||
          (L.depts || []).some(function (d) { return deptName.indexOf(d) >= 0; });
      })[0] : null;
      var duties = line && line.duties ? String(line.duties).split('、') : [];
      /* 内设正职称谓按层级与系统：部委司长、中央委员会部门局长、
       * 省厅处长、市县科长（wang 人物规则：分管科/处/司正职）。 */
      var innerTitle = /人民法院$/.test(deptName) ? '庭长'
        : /人民检察院$|民大|纪律检查委员会$|监察院$/.test(deptName) ? '主任'
        : post.band === 'central'
        ? (/组织部|宣传部|统战部|政法委员会|办公厅/.test(deptName) ? '局长' : '司长')
        : post.band === 'province' ? '处长' : '科长';
      var innerSuffix = innerTitle === '司长' ? '司'
        : innerTitle === '庭长' ? '庭'
        : innerTitle === '主任' ? (/监察院$|纪律检查委员会$/.test(deptName) ? '室' : '部')
        : innerTitle === '局长' ? '局' : innerTitle === '处长' ? '处' : '科';
      var sections = [0, 1, 2].map(function (i) {
        var duty = duties[i] || ['综合业务', '业务推进', '督查协调'][i];
        return { name: person('sectionChief' + i), title: innerTitle,
          duty: '负责' + duty, unit: duty.slice(0, 8) + innerSuffix };
      });
      var innerStaff = [
        { name: person('innerDeputy'), title: '副' + innerTitle, duty: '协助分管业务把关' },
        { name: person('staff1'), title: '一级科员', duty: '承办业务台账' },
        { name: person('staff2'), title: '二级科员', duty: '核查与材料整理' }
      ];
      return { sections: sections, innerStaff: innerStaff };
    }
    /* 本部门正职与地区六系统名册同一人：委员会/政府部门按条线对齐，
     * 部门页/人物页/地区页不能各造一个局长。轮换过的以轮换结果为准。 */
    function syncChiefWithSystem(roster) {
      if (!PN.systemRoster || !roster || !roster.chief) return roster;
      var profile = s.core2 && s.core2.seatProfile;
      var ownLine = profile && profile.line;
      var entry = null;
      /* 下属单位（乡镇中心/大队/站所）正职是中心主任等，
       * 不能按条线同步成上级局长。 */
      var subordinateUnit = /(中心|大队|站|所)$/.test(post.deptName || '');
      PN.systemRoster(s).systems.forEach(function (sys) {
        if (sys.key !== 'committee' && sys.key !== 'gov') return;
        sys.depts.forEach(function (d) {
          if (d.dept === post.deptName ||
              (!subordinateUnit && ownLine && d.lineId === ownLine)) entry = d;
        });
      });
      if (!entry) return roster;
      if (roster.chief.isPlayer) {
        entry.chief = { name: s.name || '你', title: entry.chief.title,
          isPlayer: true };
      } else if (roster.chief.rotated) {
        entry.chief = { name: roster.chief.name, title: entry.chief.title };
      } else {
        roster.chief = { name: entry.chief.name, title: entry.chief.title,
          duty: roster.chief.duty || '主持全面工作',
          isPlayer: !!entry.chief.isPlayer };
      }
      return roster;
    }
    if (s.deptRoster && s.deptRoster.key === key) {
      var old = s.deptRoster;
      old.others = buildOthers(old.dept || post.deptName || '',
        Array.isArray(old.others) ? old.others : []);
      var ownInfo = ownLineId() &&
        PN.lineDept(ownLineId(), post.band || 'county', rosterPrefix(s));
      if (ownInfo && !/(中心|大队|站|所)$/.test(post.deptName || '')) {
        old.dept = ownInfo.dept;
        if (old.chief && !old.chief.isPlayer) old.chief.title = ownInfo.chief;
        (old.deputies || []).slice(0, 2).forEach(function (d) {
          d.title = ownInfo.deputy;
        });
      }
      if ((post.kind === 'chief' || post.kind === 'chair' ||
          /兼[^兼]*(政法委书记|纪委书记|局长|部长|厅长|主任|院长|检察长|审计长|负责人)$/
            .test(String(post.title || ''))) && old.chief &&
          !old.chief.isPlayer)
        old.chief = { name: s.name || '你', title: post.title || old.chief.title,
          duty: '主持全面工作（你）', isPlayer: true };
      if (!old.sections || !old.innerStaff) {
        var extra = buildSections(old.dept || post.deptName || '');
        old.sections = extra.sections; old.innerStaff = extra.innerStaff;
      }
      return syncChiefWithSystem(old);
    }
    var dept = post.deptName || '本部门';
    var ownInfo2 = ownLineId() &&
      PN.lineDept(ownLineId(), post.band || 'county', rosterPrefix(s));
    if (ownInfo2 && !/(中心|大队|站|所)$/.test(dept)) dept = ownInfo2.dept;
    var chiefTitle = ownInfo2 && dept === ownInfo2.dept
      ? ownInfo2.chief : chiefTitleOf(dept);
    /* 玩家本人就是本部门正职时，名册正职写玩家，不再另造一人。 */
    var pTitle0 = String(post.title || '');
    var concChief = pTitle0.match(/兼(.*?)(县委书记|市委书记|省委书记|政法委书记|纪委书记|局长|部长|厅长|主任|院长|检察长|审计长|负责人)$/);
    var playerIsChief = post.kind === 'chief' || post.kind === 'chair' ||
      !!(concChief && !/副$/.test(concChief[1]));
    var roster = { key: key, dept: dept, place: post.place || '',
      chief: playerIsChief
        ? { name: s.name || '你', title: post.title || chiefTitle,
            duty: '主持全面工作（你）', isPlayer: true }
        : { name: person('chief'), title: chiefTitle, duty: '主持全面工作' },
      deputies: (function () {
        var DP = ST.cfg.deptprofiles;
        var line = DP && DP.LINES ? DP.LINES.filter(function (L) {
          return dept.indexOf(L.name) >= 0 || (L.depts || []).some(function (d) { return dept.indexOf(d) >= 0; });
        })[0] : null;
        var duties = line && line.duties ? String(line.duties).split('、') : [];
        return [
          { name: person('dep1'), title: PN.deputyTitleOf(chiefTitle), duty: '分管' + (duties[0] || '业务工作') },
          { name: person('dep2'), title: PN.deputyTitleOf(chiefTitle), duty: '分管' + (duties[1] || '人事与综合') },
          { name: person('section'), title: post.band === 'central' ? '司长' : post.band === 'province' ? '处长' : '科长',
            duty: '直属科室负责人 · ' + (duties[2] || duties[0] || '综合业务') }
        ];
      })(),
      others: buildOthers(dept), rotatedAt: null };
    var sec = buildSections(dept);
    roster.sections = sec.sections; roster.innerStaff = sec.innerStaff;
    s.deptRoster = roster;
    return syncChiefWithSystem(roster);
  };
  PN.rotateRoster = function (s) {
    if (!s.deptRoster || !s.date || s.date.m !== 1) return null;
    var r = s.deptRoster;
    if (r.rotatedAt === s.date.y) return null;
    r.rotatedAt = s.date.y;
    var EG = ST.svc.entity;
    var roll = ST.svc.rng ? ST.svc.rng.stream(s, 'deptRotate').next() : 0.5;
    if (roll > 0.35) return null;
    var slot = roll < 0.12 ? 'chief' : 'deputy';
    var old = slot === 'chief' ? r.chief : r.deputies[0];
    if (!old || old.isPlayer) return null;
    var name = EG && EG.nameAt ? EG.nameAt(s.seed || 1, 'deptRotate|' + r.key + '|' + s.date.y) : '待任命';
    if (slot === 'chief') r.chief = { name: name, title: old.title, duty: old.duty, rotated: true };
    else r.deputies[0] = { name: name, title: old.title, duty: old.duty };
    return { dept: r.dept, title: old.title, from: old.name, to: name };
  };

  /* ---- 地区六系统名册（A版一方·地区）：委员会/政府/民大/法院/
   * 检察院/监察院，系统正职 + 各部门正职。首次生成落 s.systemRoster，
   * 人名走 entitygen；班子名册有人时以班子为准（书记/市长/常委部门
   * 主官不另造一人），玩家主政部门正职标 isPlayer。每年1月小概率
   * 轮换一名部门正职（不轮换玩家与系统正职）。 ---- */
  var placePrefix = rosterPrefix;
  PN.systemRoster = function (s) {
    var post = s.post || {};
    var band = post.band || 'county';
    var prefix = placePrefix(s);
    var key = prefix + '|' + band;
    var EG = ST.svc.entity;
    function person(tag) {
      if (EG && EG.nameAt) {
        try { return EG.nameAt(s.seed || 1, 'systemRoster|' + key + '|' + tag); }
        catch (e) {}
      }
      return '待任命';
    }
    var team = (s.core2 && s.core2.team && s.core2.team.members) || [];
    function teamByRole(roles) {
      return team.filter(function (m) { return roles.indexOf(m.role) >= 0; })[0] || null;
    }
    function teamByTitle(re) {
      return team.filter(function (m) { return re.test(String(m.title || '')); })[0] || null;
    }
    function headPerson(tag, title, member) {
      if (member) return { name: member.name, title: title || member.title,
        isPlayer: !!member.isPlayer };
      return { name: person(tag), title: title };
    }
    var committeeName = band === 'central' ? '中央委员会'
      : band === 'street' ? prefix + '街道工委'
      : prefix + (band === 'town' ? '镇委员会' : '委员会');
    var govName = band === 'central' ? '政务院'
      : band === 'street' ? prefix + '街道办事处'
      : prefix + '人民政府';
    var govHeadTitle = band === 'central' ? '总理' : band === 'province' ? '省长'
      : band === 'city' ? '市长' : band === 'town' ? '镇长'
      : band === 'street' ? '主任' : '县长';
    var secretary = teamByRole(['secretary', 'chairman']) ||
      teamByTitle(/(^|兼)(省委|市委|县委|镇委|街道工委)?书记$/);
    var govHead = teamByRole(['premier', 'mayor', 'governor', 'countyHead', 'govChief', 'townHead', 'director']) ||
      teamByTitle(new RegExp('(^|兼)' + govHeadTitle + '$'));
    var supervMember = teamByRole(['superv', 'supervVice']) || teamByTitle(/纪委书记|监察院院长/);
    var courtMember = teamByRole(['court']) || teamByTitle(/法院院长/);
    var procMember = teamByRole(['proc']) || teamByTitle(/检察长/);
    var npcMember = teamByRole(['npcChair', 'npc']) || secretary;

    function lineDept(lineId) {
      var d = PN.lineDept(lineId, band, prefix);
      return { dept: d.dept, title: d.chief };
    }
    function deptEntries(lineIds, system) {
      return lineIds.map(function (id) {
        var d = lineDept(id, system);
        var member = team.filter(function (m) {
          return (m.lines || []).indexOf(id) >= 0 &&
            (m.standing || m.bureau || /部长|局长|厅长|主任|书记|审计长|负责人/.test(String(m.title || '')));
        })[0];
        return { dept: d.dept, lineId: id,
          chief: member ? { name: member.name, title: d.title, isPlayer: !!member.isPlayer }
            : { name: person(system + '|' + id), title: d.title } };
      });
    }
    function fixedDepts(system, rows) {
      return rows.map(function (r) {
        return { dept: r[0], lineId: system,
          chief: { name: person(system + '|' + r[0]), title: r[1] } };
      });
    }
    var systems = [
      { key: 'committee', name: committeeName,
        head: headPerson('committeeHead', band === 'street' ? '工委书记' : '书记', secretary),
        depts: deptEntries(COMMITTEE_LINES, 'committee') },
      { key: 'gov', name: govName,
        head: headPerson('govHead', govHeadTitle, govHead),
        depts: deptEntries(GOV_LINES, 'gov') },
      { key: 'npc', name: band === 'town' ? prefix + '镇民大' : PN.lineDept('npc', band, prefix).dept,
        head: headPerson('npcHead', band === 'town' ? '主席' : '主任', npcMember),
        depts: fixedDepts('npc', band === 'town'
          ? [['民大主席团办公室', '主任']]
          : [['民大办公室', '主任'], ['法制委员会', '主任'],
             ['财经委员会', '主任'], ['教科文卫委员会', '主任']]) },
      { key: 'court', name: PN.lineDept('court', band, prefix).dept,
        head: headPerson('courtHead', '院长', courtMember),
        depts: fixedDepts('court', [['立案庭', '庭长'], ['刑事审判庭', '庭长'],
          ['民事审判庭', '庭长'], ['行政审判庭', '庭长'], ['执行局', '局长']]) },
      { key: 'proc', name: PN.lineDept('proc', band, prefix).dept,
        head: headPerson('procHead', '检察长', procMember),
        depts: fixedDepts('proc', [['第一检察部', '主任'], ['第二检察部', '主任'],
          ['第三检察部', '主任'], ['公益诉讼检察部', '主任']]) },
      { key: 'superv', name: PN.lineDept('superv', band, prefix).dept,
        head: headPerson('supervHead', '院长', supervMember),
        depts: fixedDepts('superv', [['监督检查室', '主任'],
          ['审查调查室', '主任'], ['案件审理室', '主任']]) }
    ];
    /* 玩家主政部门/系统正职覆盖：名册里不能再另造一个同职的人。 */
    var profile = s.core2 && s.core2.seatProfile;
    var ownLine = profile && profile.line;
    var playerChief = post.kind === 'chief' || post.kind === 'chair' ||
      /兼[^兼]*(局长|部长|厅长|主任|院长|检察长)$/.test(String(post.title || ''));
    if (playerChief && ownLine) {
      systems.forEach(function (sys) {
        sys.depts.forEach(function (d) {
          if (d.lineId === ownLine) d.chief = { name: s.name || '你',
            title: d.chief.title, isPlayer: true };
        });
      });
    }
    /* 玩家本人是系统正职时系统 head 写玩家（书记兼民大主任两处都写），
     * 不能在地区/人物页再造一个同职的人。 */
    var pTitle = String(post.title || ''), pDept = String(post.deptName || '');
    var playerHeads = [];
    if (/(省|市|县|镇)委员会$|街道工委$|中央委员会$/.test(pDept) &&
        /(^|兼)(省委|市委|县委|镇委|街道工委)?(书记|主席)$/.test(pTitle) &&
        !/副书记$/.test(pTitle)) {
      playerHeads.push('committee');
      if (post.band !== 'central' && post.band !== 'town') playerHeads.push('npc');
    }
    if (/人民政府$|政务院$|街道办事处$/.test(pDept) &&
        /(^|兼)(总理|省长|市长|县长|镇长|主任)$/.test(pTitle) &&
        !/副(总理|省长|市长|县长|镇长|主任)$/.test(pTitle))
      playerHeads.push('gov');
    if (/民大常委会$|民众代表大会常务委员会$/.test(pDept) &&
        /(主任|主席)$/.test(pTitle) && !/副主任$|副主席$/.test(pTitle))
      playerHeads.push('npc');
    if (/人民法院$/.test(pDept) && /院长$/.test(pTitle) &&
        !/副院长$/.test(pTitle)) playerHeads.push('court');
    if (/人民检察院$/.test(pDept) && /检察长$/.test(pTitle) &&
        !/副检察长$/.test(pTitle)) playerHeads.push('proc');
    if (/监察院$|纪律检查委员会$/.test(pDept) &&
        /(院长|书记)$/.test(pTitle) && !/副院长$|副书记$/.test(pTitle))
      playerHeads.push('superv');
    systems.forEach(function (sys) {
      if (playerHeads.indexOf(sys.key) >= 0)
        sys.head = { name: s.name || '你', title: sys.head.title, isPlayer: true };
    });
    if (s.systemRoster && s.systemRoster.key === key &&
        s.systemRoster.systems && s.systemRoster.systems.length === 6) {
      /* 已落档名册保留人名与轮换结果，部门名/称谓按 36 线表原地纠正
       * （旧档政府办/发改/办公厅称谓错误不换人只改名）。 */
      var old = s.systemRoster;
      systems.forEach(function (sys, i) {
        old.systems[i].name = sys.name;
        var headFromTeam = team.some(function (m) { return m.name === sys.head.name; });
        if (sys.head.isPlayer || headFromTeam) old.systems[i].head = sys.head;
        else if (old.systems[i].head) old.systems[i].head.title = sys.head.title;
        sys.depts.forEach(function (d, j) {
          var fromTeam = team.some(function (m) { return m.name === d.chief.name; });
          var slot = old.systems[i].depts[j];
          if (!slot) { old.systems[i].depts[j] = d; return; }
          slot.dept = d.dept; slot.lineId = d.lineId;
          if (d.chief.isPlayer || fromTeam) slot.chief = d.chief;
          else if (slot.chief) slot.chief.title = d.chief.title;
        });
        old.systems[i].depts.length = sys.depts.length;
      });
      return old;
    }
    s.systemRoster = { key: key, place: prefix, band: band,
      systems: systems, rotatedAt: null };
    return s.systemRoster;
  };
  PN.rotateSystemRoster = function (s) {
    if (!s.systemRoster || !s.date || s.date.m !== 1) return null;
    var r = s.systemRoster;
    if (r.rotatedAt === s.date.y) return null;
    r.rotatedAt = s.date.y;
    var roll = ST.svc.rng ? ST.svc.rng.stream(s, 'systemRotate').next() : 0.5;
    if (roll > 0.35) return null;
    var pool = [];
    r.systems.forEach(function (sys) {
      sys.depts.forEach(function (d) { if (!d.chief.isPlayer) pool.push(d); });
    });
    if (!pool.length) return null;
    var d = pool[Math.floor(roll / 0.35 * pool.length) % pool.length];
    var EG = ST.svc.entity;
    var from = d.chief.name;
    d.chief = { name: EG && EG.nameAt
      ? EG.nameAt(s.seed || 1, 'systemRotate|' + r.key + '|' + d.dept + '|' + s.date.y)
      : '待任命', title: d.chief.title };
    return { dept: d.dept, title: d.chief.title, from: from, to: d.chief.name };
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
