/* ============================================================================
 * L2-services / entry.js —— 2.2 入职岗位分配
 * ----------------------------------------------------------------------------
 * 依据 2.2（P0031–P0034）：
 *   · 岗位分「块块」（地方属地）与「条条」（垂直条线）；
 *   · 入职涵盖乡镇基层科员与省直、市直、部委基层科员；
 *   · 除乡镇外，县直/市直/省直/部委的起始岗位一律只从「入职池条线」抽，
 *     并按 6.10.7 的上手度档加权；二线档与未具名部门不进池；
 *   · 分配结果以任命通知下达，不满意可放弃重摇：每局至多五次，用毕锁定。
 * 实现说明：内容层目前只铺了「政府综合」一条线的模板，但**岗位分配**与
 * 模板条线无关，所以这里用工整的部门名池按上手度加权，机制与规格一致。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var EN = {};
  function CFG() { return ST.cfg.posts; }

  /* 层级权重：基层多、越往上越少（2.2「涵盖乡镇基层科员与省直、市直、部委基层科员」）。
   * 2026-11-11 重平衡：原 town 0.18 / county 0.34 导致乡镇+县直近 5 成、县直单档 36%，
   * 区位过于集中于基层两档。下调 county 峰值、抬高 city/province/national，使区位更分散，
   * 仍保持「基层多」形态（county 仍为最高档）。 */
  EN.BANDS = [
    { band: 'town', w: 0.15 },
    { band: 'county', w: 0.26 },
    { band: 'city', w: 0.29 },
    { band: 'province', w: 0.20 },
    { band: 'central', w: 0.10 }
  ];
  /* 学历 → 起点层级权重（DESIGN-PERSON 2026-12-06 用户定稿）：
   * 本科只乡镇+县；硕士 市60/省30/县10；博士 省40/部委40/市20。
   * "多读书换平台"——硕博乡镇归零，本科是基层起点、向上靠后续晋升/调动。 */
  EN.BANDS_BY_EDU = {
    bachelor: [
      { band: 'town', w: 0.40 },
      { band: 'county', w: 0.60 }
    ],
    master: [
      { band: 'county', w: 0.10 },
      { band: 'city', w: 0.60 },
      { band: 'province', w: 0.30 }
    ],
    doctor: [
      { band: 'city', w: 0.20 },
      { band: 'province', w: 0.40 },
      { band: 'central', w: 0.40 }
    ]
  };
  EN.bandsFor = function (s) {
    var ed = s && s.education;
    return (ed && EN.BANDS_BY_EDU[ed]) || EN.BANDS;
  };

  /* Q6.1（用户裁定）：入职池 = 全部部门。上手度加权只**改变出现概率**，不设排除，
   * 因此二线档与未具名部门也在池内（低权重、非零），不再是「不进职池」。
   * 依据 L0-config/deptprofiles.js 的 37 个 id 条目（Q7 以代码为准）与文档 6.10.7 二线档。
   * M1 先落地四档非零权重；deptprofiles 全量条线的逐条覆盖留 M4（见 R17）。 */
  EN.TIERS = {
    core: { w: 1.00, list: ['发展改革委员会', '财政局', '公安局', '自然资源和规划局'] },
    major: { w: 0.70, list: ['教育局', '卫生健康委员会', '交通运输局', '住房和城乡建设局',
      '农业农村局', '市场监督管理局', '生态环境局'] },
    minor: { w: 0.45, list: ['民政局', '文化和旅游局', '司法局', '商务局', '水利局',
      '林业局', '统计局', '医疗保障局'] },
    second: { w: 0.12, list: ['政策研究室', '档案史志馆', '机关事务管理局', '统计事务中心',
      '供销合作社', '园林市政局', '退役军人事务局', '体育局', '防震减灾服务中心',
      '口岸服务办公室', '科学技术局', '国有资产监督管理委员会'] }
  };

  EN.MAX_REROLL = 5;

  /* --------------------------------------------------------------------------
   * 五大口入职单位（用户 2026-11-27 定，真源 F2.1；2026-12-06 批次2 落地）
   * ----------------------------------------------------------------------------
   * 政府（含公安）45 / 委员会 30 / 法检 12 / 纪检（纪委+监察院）10 / 民代会 3，
   * 比例见 L0-config/posts.js 的 P.POOL_W（五大池统一按此分配）。五个口先抽，
   * 再在口内抽层级与单位，所以各项概率是**精确**的，不会被「乡镇档只有政府」
   * 之类的层级结构带偏。委员会口占比高贴合现实中党委编制占比高的实际。
   *   · 政府口：TIERS 的全部业务局（公安是政府组成部门，直接算政府口，不单列）；
   *   · 委员会口：党委工作部门（纪委与监察院已按 F2.1 拆出，另立 disc 口）；
   *   · 纪检口：纪律检查委员会 + 监察院（合署办公、一套人马两块牌子，单列成口）；
   *   · 民代会：本级人大常委会机关；
   *   · 法检：人民法院、人民检察院（对外 legal 一元，内部仍分法院/检察院）。
   * 乡镇档（P0103）不设「部」与院级机构，只有政府内设机构，故只对政府口开放。
   * 类内权重只决定「同一口里各单位出现概率」，不影响口与口的比例。
   * ------------------------------------------------------------------------ */
  EN.CLASS_BANDS = {
    gov: ['town', 'county', 'city', 'province', 'central'],
    party: ['county', 'city', 'province', 'central'],
    disc: ['county', 'city', 'province', 'central'],
    npc: ['county', 'city', 'province', 'central'],
    legal: ['county', 'city', 'province', 'central']
  };
  /* 委员会口：党委工作部门给简称（辖区前缀由 PP.deptFull 补）；纪委/监察院给全称 */
  EN.CLASS_PARTY = [
    { name: '组织部',         short: true, w: 0.90 },
    { name: '宣传部',         short: true, w: 0.70 },
    { name: '统一战线工作部', short: true, w: 0.50 },
    { name: '政法委员会',     short: true, w: 0.50 },
    { name: '办公室',         short: true, w: 0.80 },
    { name: '政策研究室',     short: true, w: 0.30 },
    { name: '网信办',         short: true, w: 0.55 }
  ];
  /* 纪检口（disc）：纪委+监察院合署两块牌子，从原委员会口拆出（F2.1）。 */
  EN.CLASS_DISC = [
    { name: '纪律检查委员会', sys: 'disc',          w: 0.55 },
    { name: '监察院',         sys: 'supervisory',   w: 0.45 }
  ];
  EN.CLASS_NPC = [
    { name: '民众代表大会常务委员会', sys: 'peoplecongress', w: 1.00 }
  ];
  EN.CLASS_LEGAL = [
    { name: '人民法院',   sys: 'court',         w: 0.55 },
    { name: '人民检察院', sys: 'procuratorate', w: 0.45 }
  ];

  /* 委员会机关的层级前缀：「县委组织部」「市委组织部」「省委组织部」「中央组织部」 */
  function partyLabel(band, short) {
    var C = ST.cfg && ST.cfg.posts;
    if (C && C.partyDeptLabel) return C.partyDeptLabel(band, short);
    if (band === 'central') return '中央' + short;
    return ({ province: '省委', city: '市委', county: '县委' }[band] || '县委') + short;
  }

  /* 部门名 → 条线 key。先按 3.4.2 deptAlias 归到条线口径，
   * 已铺内容的条线（edu/dev/fin/pub）用自己的线，其余落 gov 综合兜底。 */
  EN.lineOf = function (name) {
    var line = ST.cfg.institutions && ST.cfg.institutions.lineOf(name);
    if (line) return line;
    var P = ST.cfg && ST.cfg.panel;
    /* 用户 m06307 + P0325 归类：gov 综合 / 已铺内容条线 / dept 通用部门事务 */
    if (P && P.lineKeyOfDept) return P.lineKeyOfDept(name);
    var d = name || '';
    var canon = (P && P.lineOfDept) ? P.lineOfDept(d) : null;
    var MAP = { '教育': 'edu', '发展改革': 'dev', '财政': 'fin', '公安': 'pub' };
    if (canon) return MAP[canon] || 'dept';
    if (/发展改革|发改/.test(d)) return 'dev';
    if (/财政/.test(d)) return 'fin';
    if (/公安/.test(d)) return 'pub';
    return 'dept';
  };

  function pickWeighted(rng, items) {
    var tot = 0, i;
    for (i = 0; i < items.length; i++) tot += items[i].w;
    var r = rng.next() * tot;
    for (i = 0; i < items.length; i++) { r -= items[i].w; if (r <= 0) return items[i]; }
    return items[items.length - 1];
  }

  function suffixOf(band) {
    var C = CFG();
    return (C.DEPT_SUFFIX && C.DEPT_SUFFIX[band]) || '局';
  }

  /* 乡镇不设业务局，由政府统一调度（3.3 P0103）：只有综合性内设机构 */
  EN.TOWN_UNITS = ST.cfg.institutions.town.map(function (name) {
    return { name: name, w: /综合事务/.test(name) ? 1 : /服务中心/.test(name) ? 0.45 : 0.70 };
  });

  /* 县直含街道办（m15063）：街道办是县的派出机关，科员进街道办属于「县直」档 */
  EN.STREET_UNITS = [
    { name: '望岳街道办事处', w: 1.0 }, { name: '白沙街道办事处', w: 1.0 },
    { name: '临川街道办事处', w: 1.0 }, { name: '桂花桥街道办事处', w: 0.8 },
    { name: '青石桥街道办事处', w: 0.8 }, { name: '朝阳街道办事处', w: 0.8 }
  ];

  /* 部委口部门名（m15063）：同一条线在中央的具名，不能拿「XX局」加「部」后缀硬拼 */
  EN.NAT_ALIAS = {
    '发展改革委员会': '国家发展改革委', '财政局': '财政部', '公安局': '公安部',
    '自然资源和规划局': '自然资源部', '教育局': '教育部', '卫生健康委员会': '国家卫生健康委',
    '交通运输局': '交通运输部', '住房和城乡建设局': '住房和城乡建设部', '农业农村局': '农业农村部',
    '市场监督管理局': '市场监管总局', '生态环境局': '生态环境部', '民政局': '民政部',
    '文化和旅游局': '文化和旅游部', '司法局': '司法部', '商务局': '商务部',
    '水利局': '水利部', '林业局': '国家林草局', '统计局': '国家统计局', '医疗保障局': '国家医保局'
  };

  /* 该层级政府口的全部单位（按 6.10.7 上手度档加权） */
  EN.govItems = function (band) {
    var I = ST.cfg.institutions, DP = ST.cfg.deptprofiles;
    return I.pool(band, false).map(function (name) {
      var line = I.lineOf(name), tier = DP.tierOf(line);
      return { name: name, tier: tier, w: DP.handWeight(line), sys: line === 'pub' ? 'police' : 'gov', cls: 'gov' };
    });
  };

  /* 某个口在某个层级的单位全表（类内归一化前的原始权重） */
  EN.classItems = function (cls, band) {
    if (cls === 'gov') return EN.govItems(band);
    if (cls === 'party') {
      return EN.CLASS_PARTY.map(function (d) {
        return {
          name: d.short ? partyLabel(band, d.name) : d.name,
          tier: 'major', w: d.w, sys: d.sys || 'party', cls: 'party'
        };
      });
    }
    if (cls === 'disc') {
      return EN.CLASS_DISC.map(function (d) {
        return { name: d.name, tier: 'major', w: d.w, sys: d.sys, cls: 'disc' };
      });
    }
    if (cls === 'npc') {
      return EN.CLASS_NPC.map(function (d) {
        return { name: CFG().sysOrganLabel(d.sys, band), tier: 'major', w: d.w, sys: d.sys, cls: 'npc' };
      });
    }
    if (cls === 'legal') {
      return EN.CLASS_LEGAL.map(function (d) {
        return { name: CFG().sysOrganLabel(d.sys, band), tier: 'major', w: d.w, sys: d.sys, cls: 'legal' };
      });
    }
    return [];
  };

  /* 全表（四口平铺，权重已按 P.POOL_W 缩放到口比例）。
   * 层级只对政府口开放乡镇档，故本表按 band 给出——band=town 时只有政府口。 */
  EN.deptItems = function (band) {
    var W = (ST.cfg.posts && ST.cfg.posts.POOL_W) || { gov: 1 };
    var out = [];
    Object.keys(EN.CLASS_BANDS).forEach(function (cls) {
      if (EN.CLASS_BANDS[cls].indexOf(band) < 0) return;
      var list = EN.classItems(cls, band);
      var tot = 0;
      list.forEach(function (d) { tot += d.w; });
      var share = (W[cls] != null) ? W[cls] : 0;
      if (!tot || !share) return;
      list.forEach(function (d) { d.w = share * d.w / tot; out.push(d); });
    });
    return out;
  };

  /* 抽一个口（政府 60 / 委员会 20 / 民代会 8 / 法检 12）。
   * 2026-12-15 用户口径：npc 0（民大只作退休前落点，基层入职无民大场景）。
   * 零权键过滤：pickWeighted 对 w=0 键存在 r=0 空区间边界，直接剔除。 */
  EN.pickClass = function (rng) {
    var W = (ST.cfg.posts && ST.cfg.posts.POOL_W) || { gov: 1 };
    var arr = Object.keys(W).filter(function (k) { return W[k] > 0; })
      .map(function (k) { return { cls: k, w: W[k] }; });
    return pickWeighted(rng, arr).cls;
  };

  /* 抽一个层级：口内可用层级按学历对应权重表重归一化（DESIGN-PERSON 2026-12-06）。
   * 学历收窄了可选层级（本科无市/省/部委），须在口内 allow 与学历表取交集后重归一化，
   * 否则本科仍可能抽到被排除的层级。 */
  EN.pickBand = function (rng, cls, s) {
    var allow = EN.CLASS_BANDS[cls] || EN.CLASS_BANDS.gov;
    var table = EN.bandsFor(s);
    var arr = table.filter(function (b) { return allow.indexOf(b.band) >= 0; });
    if (!arr.length) arr = EN.BANDS.filter(function (b) { return allow.indexOf(b.band) >= 0; });
    return pickWeighted(rng, arr).band;
  };

  /* 抽一个部门名（带层级后缀）。cls 缺省时按四口整体抽。 */
  EN.pickDept = function (rng, band, cls) {
    if (band === 'town') {
      var u = pickWeighted(rng, EN.TOWN_UNITS);
      return { name: u.name, tier: u.w >= 0.7 ? 'major' : 'minor', sys: 'gov', cls: 'gov' };
    }
    if (!cls) cls = EN.pickClass(rng);
    /* 县直含街道办（m15063）：街道办是县的派出机关，仍属政府口 */
    if (band === 'county' && ['gov','party','disc','npc'].indexOf(cls) >= 0 && rng.chance(cls === 'gov' ? 0.22 : 0.10)) {
      var st = pickWeighted(rng, EN.STREET_UNITS);
      var sys = { gov:'gov', party:'party', disc:'disc', npc:'peoplecongress' }[cls];
      var unit = cls === 'disc' ? '工委会纪工委' : ST.cfg.institutions.street[sys];
      return { name: st.name.replace('办事处', unit), tier: 'major', sys: sys, cls: cls };
    }
    var it = pickWeighted(rng, EN.classItems(cls, band));
    var base = it.name;
    /* 已是全称（委员会/总局/局/厅/部/室/馆/社/中心/队/办/院）不再加后缀，否则会出现
     * 「公安局局」「政策研究室局」「人民法院局」这类拼错。Q6.1 新增二线档后扩充了后缀集，
     * 2026-11-08 又因系统口入池补了「院」（人民法院／人民检察院／监察院）。 */
    if (/(委员会|总局|局|厅|部|室|处|馆|社|中心|队|办|院|署|会|庭|所)$/.test(base)) {
      return { name: base, tier: it.tier, sys: it.sys, cls: cls };
    }
    return { name: base + suffixOf(band), tier: it.tier, sys: it.sys, cls: cls };
  };

  /* 抽一个完整的入职岗位：口 + 层级 + 部门 + 单位/内设 + 职务名（3.3 阶梯） */
  EN.roll = function (s, rng) {
    var PP = ST.svc.postpath;
    /* 先抽口（政府 60／委员会 20／民代会 8／法检 12），再在口内抽层级，
     * 这样四项概率是精确的；乡镇档只对政府口开放（见 EN.CLASS_BANDS）。 */
    var cls = EN.pickClass(rng);
    var band = EN.pickBand(rng, cls, s);
    var dept = EN.pickDept(rng, band, cls);
    var entry = s.entry || (s.entry = {});

    /* 重置岗位，避免重摇时沿用上一次的辖区/机构。
     * sys 随单位走（2026-11-08）：分到人民法院／县委组织部／民大常委会时，
     * 系统归属必须一开始就正确，否则面板、任命文书、事件池都会按政府口处理。 */
    s.post = { band: band, sys: dept.sys || 'gov', deptName: dept.name,
      platformType: /街道/.test(dept.name) ? 'street' : band === 'town' ? 'township' : 'department' };
    PP.genPost(s, band, rng);
    if (band === 'town') {
      /* 3.3 P0103：乡镇不设业务局——机关是镇人民政府，办公室是其内设机构 */
      s.post.org.top = (s.post.town || '') + '人民政府';
      s.post.org.mid = dept.name;
      s.post.deptName = s.post.org.top;
    } else {
      s.post.org.top = dept.name;
      s.post.deptName = dept.name;
    }
    PP.assignUnits(s.post, s.lv, rng, s.post.org);
    s.post.title = s.lv === 2 ? '二级主任科员' : PP.titleAt(band, s.lv || 0);
    s.post.base = s.post.title;
    s.post.kind = PP.kindAt(band, s.lv || 0, s.post.title);

    s.post.line = EN.lineOf(dept.name);
    /* 入职岗同样带含金量：核心部门与靠后部门从第一任起产出
     * 就有差，不等第一次择岗才补 signal。 */
    var DP = ST.cfg.deptprofiles;
    s.post.core = DP && DP.coreWeightOf ? DP.coreWeightOf(dept.name) : 0.70;
    s.post.circle = 0;
    var entryValue = ((DP && DP.tierWeight ? DP.tierWeight(s.post.line) : 0.45) +
      s.post.core) / 2;
    s.post.signal = entryValue >= 0.70 ? 'reuse' :
      entryValue >= 0.45 ? 'train' : 'level';
    s.post.idle = false;
    /* 科室配比池：条线以最终机关为准——genPost 按随机机关落的那套配比可能
     * 条线对不上（重摇换部门），这里按最终条线重抽。 */
    if (ST.cfg.secRatio) ST.cfg.secRatio.assign(s, s.post.org, null);
    entry.band = band;
    entry.poolBand = band;          /* 见 resyncLine / EN.accept：池按哪个层级建的 */
    entry.dept = dept.name;
    entry.cls = dept.cls || cls;
    entry.line = s.post.line;
    entry.tier = dept.tier;
    entry.accepted = false;
    entry.locked = entry.rerolls >= EN.MAX_REROLL;

    /* 入职分配（含重摇）：岗位一换，率薪的锚也要换（m03583）——职称/显示层不
     * 用 `s.pay.base`，但 `SAL.init` 要吃 `s.post.band`，所以 roll 完必须重算。 */
    if (ST.svc.salary && ST.svc.salary.init) {
      ST.svc.salary.init(s, ST.svc.rng.stream(s, 'pay'));
    }

    /* 层级一变，辖区面板必须按新本级重取（用户 2026-11-14：市直重摇成县直后，
     * 面板还停在市级量级——「县 GDP 8808 亿、人口 626 万」就是这么来的）。
     * 首滚时面板为空，这里先行按本层级初始化；newRun 里随后的 initPanels
     * 对已有值不覆盖，两不相犯。重摇跨层级同理在此纠正。 */
    if (ST.rt && ST.rt.engine && ST.rt.engine.reinitPanels) {
      ST.rt.engine.reinitPanels(s, true);
    }

    /* 同步引导语：确保分配时文本与 s.post.deptName 绝对一致 (m01792) */
    s.narration = '· 你叫 ' + s.name + '，从今天起在 ' + s.post.deptName + ' 当差。';
    /* 入职任命文书随最终岗位走：重摇替换旧文书，不留过期岗位。 */
    if (ST.rt && ST.rt.engine && ST.rt.engine.archiveEntryDoc)
      ST.rt.engine.archiveEntryDoc(s);
    return s.post;
  };

  /* 用户 m10955②：入职通知里的岗位是**可重摇**的，条线一变事件池就全错。
   * `E.newRun` 末尾已经按第一次 roll 的部门投放了本月 6 件事，重摇只换岗位
   * 不清池，于是「县市场监督管理局财务股」开局第一屏全是发改/财政的预算事。
   * 这里在条线变化时把池与本月投放整体重建一次。 */
  function resyncLine(s) {
    var G = ST.svc.gen, E = ST.rt && ST.rt.engine;
    try { if (G && G.purge) G.purge(s); } catch (e) { }
    /* 事件更新机制（用户 2026-11-14）：重摇/改选=岗位变化 → 清空事件池，
     * 按新岗位重建 1 年实例（ensureYear 内部含 refill 多遍补足），随后
     * refreshEvents 重投本月清单。 */
    if (G && G.ensureYear) { try { G.ensureYear(s, true); } catch (e) { s.pool = []; } }
    else s.pool = [];
    s.monthEvents = null;
    try { if (E && E.refreshEvents) E.refreshEvents(s); } catch (e) { }

    /* 记下本池是按当前岗位（层级 + 条线）建的。EN.accept 据此判断要不要重灌：
     * 用户 m18906② 的情形——部委与县直常同属「综合」条线，只看 line 判不出层级变化。 */
    if (s.entry) {
      s.entry.poolBand = (s.post && s.post.band) || null;
      s.entry.poolLine = (s.entry && s.entry.line) || (s.post && s.post.line) || null;
      s.entry.accepted = true;                 /* 池已按新岗位建好，接受时不再重复重灌 */
    }

    /* 同步引导语：确保重新分配岗位后，入场语同步更新 (m01670) */
    if (s.narration) {
      s.narration = '· 你叫 ' + s.name + '，从今天起在 ' + s.post.deptName + ' 当差。';
    }
  }

  /* 重摇：每局至多 5 次，用毕锁定第五次结果（2.2） */
  EN.reroll = function (s, rng) {
    var e = s.entry || {};
    if ((e.rerolls || 0) >= EN.MAX_REROLL) return { ok: false, reason: '重摇次数已用尽' };
    e.rerolls = (e.rerolls || 0) + 1;
    var oldLine = e.line;
    EN.roll(s, rng);
    s.entry.rerolls = e.rerolls;
    if (e.rerolls >= EN.MAX_REROLL) s.entry.locked = true;
    /* 岗位换了，位置/层级都换了——池必须整体重建，不只是条线变了才重建。
     * 此前只判 `oldLine !== line`：部委和县直往往同属一条「综合」线，
     * 结果从部委下到乡镇后事件一摸一样（用户 m18906②）。 */
    resyncLine(s);
    return { ok: true, left: EN.MAX_REROLL - e.rerolls, locked: !!s.entry.locked };
  };

  EN.accept = function (s) {
    if (!s.entry) return;
    /* 岗位对象可能被外部（验收钩子 `?dept=`、调试面板）直接改掉，
     * 所以不能只信 s.post.line，仍要按 deptName 现算一次条线。 */
    var now = (s.post && s.post.line) || null;
    try { if (!now && ST.svc.inst && ST.svc.inst.lineOf) now = ST.svc.inst.lineOf(s); } catch (e) { }
    var before = s.entry.line;
    /* 入职落位（首次「就位」）时，只要条线换了或**层级（band）换了**，事件池就重灌。
     * 此前只判 `before !== now`：部委调到县直的条线常常同为「综合」，于是选择一个
     * 地方的新职位后事件还是原来那批（用户 m18906②「选择职位后就要重新生成新职位的事件池」）。
     * 记谁建了当前池：`entry.poolBand / poolLine` 由 roll/resyncLine 维护，accept 只比。 */
    var curBand = (s.post && s.post.band) || null;
    var curLine = (s.post && s.post.line) || null;
    if (!s.entry.accepted &&
      ((before && curLine && before !== curLine) ||
        (curLine && s.entry.poolLine && curLine !== s.entry.poolLine) ||
        (curBand && s.entry.poolBand && curBand !== s.entry.poolBand))) {
      resyncLine(s);
    }
    if (s.post && now) s.post.line = now;
    s.entry.accepted = true;
    s.entry.line = now || before;
    if (ST.rt && ST.rt.engine && ST.rt.engine.archiveEntryDoc &&
        s.stats && s.stats.months === 0)
      ST.rt.engine.archiveEntryDoc(s);
    if (ST.svc.office && s.stats.months === 0) ST.svc.office.recordPost(s, true);
  };
  EN.left = function (s) { return EN.MAX_REROLL - ((s.entry && s.entry.rerolls) || 0); };

  EN.noticeText = function (s) {
    var PP = ST.svc.postpath;
    return '经研究决定，分配 ' + (s.name || '') + ' 同志到 ' + PP.display(s) + ' 工作。';
  };

  ST.svc.entry = EN;
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
