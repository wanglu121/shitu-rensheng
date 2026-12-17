/* 新事务核心：统一 Matter 状态机、五本账、绩效/政绩分离、长项目状态。
 * Android 单端新核心，不兼容旧存档；旧模板只作内容种子，不再决定结算骨架。 */
(function (ST) {
  'use strict';
  var MC = ST.svc.matterCore = {};
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0) / 4294967296;
  }
  MC.hash = hash;

  MC.newLedgers = function () {
    return { trust: 50, team: 55, rep: 52, risk: 18, achievement: 0 };
  };
  MC.newProject = function (id, name, impact) {
    return { id: id, name: name, impact: impact || 30, status: 'active',
      progress: 0, quality: 55, cost: 0, debt: 0, legitimacy: 60,
      support: 55, political: 55, demand: 55, risk: 15, responsibility: 0.7,
      months: 0, completedMonth: null, achievementCredited: 0 };
  };
  MC.init = function (s) {
    s.core2 = {
      schema: 2, month: 0, attention: 3,
      ledgers: MC.newLedgers(),
      perfYear: { weighted: 0, weight: 0, items: [] },
      perfHistory: [], achievementLedger: [], riskLedger: [],
      matters: [], projects: [
        MC.newProject('mca-care', '养老照护体系', 42),
        MC.newProject('mca-relief', '救助精准化', 38),
        MC.newProject('mca-community', '社区治理规则', 30)
      ]
    };
    return s.core2;
  };
  MC.ensure = function (s) {
    if (!s.core2 || s.core2.schema !== 2) return MC.init(s);
    return s.core2;
  };
  function project(core, id) {
    return core.projects.filter(function (p) { return p.id === id; })[0];
  }
  function addPerf(core, score, weight, label) {
    core.perfYear.weighted += score * weight;
    core.perfYear.weight += weight;
    core.perfYear.items.push({ label: label, score: score, weight: weight });
  }
  MC.resolveOption = function (core, matter, option) {
    var e = option.effects || {}, L = core.ledgers;
    ['trust', 'team', 'rep', 'risk'].forEach(function (k) {
      if (typeof e[k] !== 'number') return;
      var cur = L[k], delta = e[k] * (k === 'risk' && e[k] > 0 ? 0.18 : 0.35);
      /* 边际递减：账本越接近边界，同类选择越难继续单向推满。风险账反向处理。 */
      var factor = k === 'risk'
        ? (delta > 0 ? 1 : Math.max(0.15, cur / 100))
        : (delta > 0 ? Math.max(0.15, 1 - cur / 100) : Math.max(0.15, cur / 100));
      L[k] = clamp(cur + delta * factor, 0, 100);
    });
    if (typeof e.perf === 'number') addPerf(core, e.perf, matter.weight || 1, matter.title);
    if (e.riskEntry) core.riskLedger.push({ month: core.month, text: e.riskEntry, amount: e.risk || 0 });
    if (e.project) {
      var p = project(core, e.project.id);
      if (p && p.status === 'active') {
        ['progress', 'quality', 'cost', 'debt', 'legitimacy', 'support', 'political', 'demand', 'risk'].forEach(function (k) {
          if (typeof e.project[k] === 'number') p[k] = clamp(p[k] + e.project[k] * (k === 'progress' ? 0.45 : 0.7), 0, k === 'cost' || k === 'debt' ? 200 : 100);
        });
        if (e.project.status) p.status = e.project.status;
      }
    }
    core.matters.push({ month: core.month, id: matter.id, title: matter.title, choice: option.label });
    return option;
  };

  MC.advanceProjects = function (core, seed) {
    core.projects.forEach(function (p) {
      if (p.status === 'operating') {
        if (core.month % 12 === 0) {
          var yearly = Math.round(p.impact * 0.06 * (p.quality / 70) * p.responsibility);
          core.ledgers.achievement += yearly;
          p.achievementCredited += yearly;
          core.achievementLedger.push({ month: core.month, project: p.id, amount: yearly, reason: '运营影响年度核验' });
        }
        return;
      }
      if (p.status !== 'active') return;
      p.months += 1;
      var noise = hash(seed + ':' + p.id + ':' + core.month) - 0.5;
      var capacity = 0.55 + core.ledgers.team / 160 + p.political / 220;
      var drag = 1 - p.risk / 260 - Math.max(0, p.debt - 35) / 260;
      p.progress = clamp(p.progress + 1.75 * capacity * Math.max(0.25, drag) + noise * 1.2, 0, 100);
      p.quality = clamp(p.quality + (core.ledgers.team - 55) / 90 - Math.max(0, p.risk - 35) / 70 + noise, 0, 100);
      p.cost += 0.7 + p.progress / 90;
      p.debt = clamp(p.debt + Math.max(0, p.cost - p.progress * 0.85) / 110, 0, 200);
      p.support = clamp(p.support + (p.quality - 55) / 80 - Math.max(0, p.risk - 40) / 60, 0, 100);
      if (p.risk >= 82 || p.debt >= 95) {
        p.status = 'failed';
        var loss = Math.round(p.impact * 0.45 * p.responsibility);
        core.ledgers.achievement -= loss;
        core.achievementLedger.push({ month: core.month, project: p.id, amount: -loss, reason: '项目烂尾清算' });
        core.ledgers.rep = clamp(core.ledgers.rep - 8, 0, 100);
        core.ledgers.trust = clamp(core.ledgers.trust - 6, 0, 100);
      } else if (p.progress >= 100) {
        p.status = 'operating'; p.completedMonth = core.month;
        var gain = Math.round(p.impact * (0.45 + p.quality / 130) * (0.55 + p.support / 140) * p.responsibility - p.debt * 0.12);
        p.achievementCredited = gain;
        core.ledgers.achievement += gain;
        core.achievementLedger.push({ month: core.month, project: p.id, amount: gain, reason: '建成运营并核验影响' });

      }
    });
    if (core.month > 0 && core.month % 12 === 0 && core.perfYear.weight) {
      core.perfHistory.push(Math.round(core.perfYear.weighted / core.perfYear.weight));
      core.perfYear = { weighted: 0, weight: 0, items: [] };
    }
  };

  var MCA_MATTERS = [
    { id: 'care-night', title: '养老院夜班只有一人', body: '县里三家养老机构夜班长期单人值守，家属已两次投诉。补人要花钱，处罚可能让机构缩减床位；继续拖延，事故责任会直接落到局里。', weight: 2, options: [
      { label: '县级补贴补齐夜班并公开排班', strategy: 'robust', effects: { perf: 88, trust: 2, team: 1, rep: 4, risk: -2, project: { id: 'mca-care', quality: 8, support: 6, cost: 8, debt: 3 } } },
      { label: '限期整改并处罚机构', strategy: 'aggressive', effects: { perf: 82, trust: 3, team: -3, rep: 2, risk: 1, project: { id: 'mca-care', progress: 5, quality: 3, support: -4 } } },
      { label: '协调机构先内部调班', strategy: 'harmonious', effects: { perf: 68, trust: 0, team: 3, rep: 0, risk: 3, project: { id: 'mca-care', progress: 2, quality: -2 } } },
      { label: '等下月专项检查再处理', strategy: 'delay', effects: { perf: 42, trust: -3, team: 0, rep: -4, risk: 6, riskEntry: '养老机构夜班隐患拖延', project: { id: 'mca-care', quality: -6, risk: 8 } } }
    ] },
    { id: 'relief-list', title: '补贴名单与资格对不上', body: '残疾人补贴名单中仍有已注销资格人员，新申请家庭却在排队。停错、补漏和公开口径必须同时处理，否则财政、群众和审计三边都会追问。', weight: 2, options: [
      { label: '逐户复核，停错补漏同步公开', strategy: 'robust', effects: { perf: 90, trust: 3, team: -1, rep: 5, risk: -3, project: { id: 'mca-relief', quality: 9, legitimacy: 7, support: 5, cost: 5 } } },
      { label: '先批量停发再申诉恢复', strategy: 'aggressive', effects: { perf: 76, trust: 2, team: 1, rep: -6, risk: 4, project: { id: 'mca-relief', progress: 8, support: -9, risk: 5 } } },
      { label: '乡镇街道先自查自纠', strategy: 'harmonious', effects: { perf: 70, trust: 0, team: 4, rep: 1, risk: 1, project: { id: 'mca-relief', progress: 3, quality: 2 } } },
      { label: '维持名单等审计口径', strategy: 'delay', effects: { perf: 45, trust: -4, team: 0, rep: -3, risk: 7, riskEntry: '救助错发持续', project: { id: 'mca-relief', legitimacy: -7, risk: 8 } } }
    ] },
    { id: 'community-rule', title: '十七个社区议事规则各行其是', body: '十七个社区推进停车收费和公共收益议事，三个街道口径互相矛盾并引发集体投诉。普通个案本应由街道处理，如今需要县级统一规则。', weight: 2, options: [
      { label: '出台县级示范规则并培训街道', strategy: 'robust', effects: { perf: 86, trust: 2, team: 2, rep: 4, risk: -2, project: { id: 'mca-community', quality: 8, legitimacy: 9, support: 5, cost: 4 } } },
      { label: '统一核定各社区收费方案', strategy: 'aggressive', effects: { perf: 72, trust: 1, team: -2, rep: -5, risk: 5, project: { id: 'mca-community', progress: 7, legitimacy: -8, support: -7 } } },
      { label: '选三个社区试点', strategy: 'harmonious', effects: { perf: 78, trust: 1, team: 3, rep: 2, risk: 0, project: { id: 'mca-community', progress: 4, quality: 5, support: 3 } } },
      { label: '只发指导意见', strategy: 'delay', effects: { perf: 52, trust: -2, team: 1, rep: -2, risk: 4, project: { id: 'mca-community', progress: 1, legitimacy: -3 } } }
    ] },
    { id: 'funding', title: '财政压减民政专项资金', body: '县财政要求压减民政专项资金。救助、养老和社区项目都不能停摆，保哪一项、砍哪一项，会改变后续几年的项目走向。', weight: 3, options: [
      { label: '保救助和养老，砍低效购买服务', strategy: 'robust', effects: { perf: 84, trust: 4, team: -2, rep: 2, risk: -2, project: { id: 'mca-care', debt: -5, quality: 3 } } },
      { label: '举债保全部项目进度', strategy: 'aggressive', effects: { perf: 80, trust: 2, team: 2, rep: 3, risk: 8, riskEntry: '专项资金举债推进', project: { id: 'mca-care', progress: 9, debt: 18, risk: 7 } } },
      { label: '各项目等比例压减', strategy: 'harmonious', effects: { perf: 66, trust: 0, team: 3, rep: -1, risk: 2, project: { id: 'mca-relief', progress: -2, quality: -3 } } },
      { label: '先拖欠机构补贴', strategy: 'delay', effects: { perf: 40, trust: -5, team: -3, rep: -6, risk: 9, riskEntry: '机构补贴拖欠', project: { id: 'mca-care', support: -9, risk: 9 } } }
    ] }
    ,{ id: 'funeral-fee', title: '殡葬减免仍被打包收费', body: '殡葬服务机构把本应减免的项目重新打包收费，群众投诉集中。查处会影响机构经营，不查则惠民政策落空。', weight: 2, options: [
      { label: '逐项退费并公开价目', strategy: 'robust', effects: { perf: 87, trust: 2, team: 0, rep: 5, risk: -2, project: { id: 'mca-community', legitimacy: 5, support: 4, cost: 3 } } },
      { label: '停业整顿涉事机构', strategy: 'aggressive', effects: { perf: 78, trust: 3, team: -2, rep: 1, risk: 2, project: { id: 'mca-community', progress: 4, support: -3 } } },
      { label: '约谈机构限期自查', strategy: 'harmonious', effects: { perf: 69, trust: 0, team: 3, rep: 0, risk: 2, project: { id: 'mca-community', quality: 1 } } },
      { label: '等价格部门统一检查', strategy: 'delay', effects: { perf: 44, trust: -3, team: 0, rep: -5, risk: 6, riskEntry: '殡葬违规收费拖延', project: { id: 'mca-community', legitimacy: -5, risk: 6 } } }
    ] },
    { id: 'veteran-post', title: '一个安置岗位九人符合条件', body: '退役军人安置只有一个合适岗位，九人均符合条件。规则、年限和家庭困难如何排序，会决定后续信访和班子压力。', weight: 2, options: [
      { label: '公开评分并为其余人对接岗位', strategy: 'robust', effects: { perf: 86, trust: 2, team: 1, rep: 4, risk: -2, project: { id: 'mca-relief', legitimacy: 6, support: 4 } } },
      { label: '优先安置最困难一人', strategy: 'aggressive', effects: { perf: 74, trust: 1, team: -1, rep: -2, risk: 3, project: { id: 'mca-relief', progress: 3, legitimacy: -4 } } },
      { label: '协调多家单位共同分担', strategy: 'harmonious', effects: { perf: 79, trust: 1, team: 4, rep: 2, risk: 0, project: { id: 'mca-relief', quality: 3, support: 3 } } },
      { label: '暂缓安置等下一批岗位', strategy: 'delay', effects: { perf: 43, trust: -4, team: -1, rep: -5, risk: 6, riskEntry: '退役军人安置积压', project: { id: 'mca-relief', support: -6, risk: 6 } } }
    ] },
    { id: 'shelter-rain', title: '暴雨避险床位不足', body: '暴雨预警升级，现有避险点床位不足，学校和社区活动中心可以临时开放，但物资、值守和责任边界需要局里拍板。', weight: 3, options: [
      { label: '提前开放并配齐物资值守', strategy: 'robust', effects: { perf: 91, trust: 3, team: 1, rep: 6, risk: -3, project: { id: 'mca-community', quality: 6, support: 7, cost: 6 } } },
      { label: '强制征用场所先安置', strategy: 'aggressive', effects: { perf: 80, trust: 2, team: -3, rep: 2, risk: 4, project: { id: 'mca-community', progress: 6, legitimacy: -5 } } },
      { label: '街道社区分片互助', strategy: 'harmonious', effects: { perf: 76, trust: 1, team: 4, rep: 3, risk: 1, project: { id: 'mca-community', quality: 3, support: 4 } } },
      { label: '等雨势明确再启动', strategy: 'delay', effects: { perf: 38, trust: -5, team: -2, rep: -7, risk: 9, riskEntry: '避险准备拖延', project: { id: 'mca-community', support: -8, risk: 9 } } }
    ] },
    { id: 'adoption-backlog', title: '三十七户收养登记积压', body: '三十七户收养登记因材料口径不一致积压，个案已由基层初审，现需要县级统一标准并承担复核责任。', weight: 2, options: [
      { label: '统一口径并逐户复核', strategy: 'robust', effects: { perf: 85, trust: 2, team: 0, rep: 4, risk: -2, project: { id: 'mca-relief', quality: 5, legitimacy: 6 } } },
      { label: '先办材料齐全户', strategy: 'aggressive', effects: { perf: 75, trust: 2, team: 1, rep: -2, risk: 2, project: { id: 'mca-relief', progress: 5, support: -3 } } },
      { label: '联合司法和街道逐户补件', strategy: 'harmonious', effects: { perf: 78, trust: 1, team: 4, rep: 2, risk: 0, project: { id: 'mca-relief', quality: 3, support: 3 } } },
      { label: '继续等上级细则', strategy: 'delay', effects: { perf: 45, trust: -3, team: 0, rep: -4, risk: 5, riskEntry: '收养登记长期积压', project: { id: 'mca-relief', legitimacy: -4, risk: 5 } } }
    ] }

  ];
  MC.mcaMatters = MCA_MATTERS;


  MC.isCountyMcaChief = function (s) {
    if (!s || !ST.svc.office) return false;
    var id = ST.svc.office.describe(s);
    return id.line === 'mca' && id.band === 'county' && id.kind === 'chief' && id.scope === 'department';
  };
  MC.monthlyInstances = function (s) {
    var core = MC.ensure(s), month = Math.max(1, core.month || ((s.date && s.date.m) || 1));
    var done = ((s.monthEvents && s.monthEvents.done) || []);
    var picks = [0, 1, 3].map(function (off) { return MCA_MATTERS[(month + off) % MCA_MATTERS.length]; });
    var arr = picks.map(function (matter, i) {
      var uid = 'core2:' + month + ':' + matter.id;
      return { uid: uid, tplId: 'core2.' + matter.id, title: matter.title, body: matter.body,
        bodyFull: matter.title + '｜' + matter.body, source: i === 0 ? 'key' : 'own', cluster: 'livelihood',
        size: i === 0 ? 1.5 : 1, required: i === 0, core2: true, matterId: matter.id,
        opts: matter.options.map(function (o) { return { tier: o.strategy === 'robust' ? 'great' : o.strategy === 'delay' ? 'poor' : 'good', text: o.label, decide: o.strategy, d: {}, core2Option: o }; }),
        done: done.filter(function (d) { return d.uid === uid; })[0] || null };
    });
    var briefingUid = 'core2:' + month + ':briefing';
    var projectText = core.projects.map(function (p) {
      return p.name + '：' + (p.status === 'operating' ? '已运营' : p.status === 'failed' ? '已烂尾' : '进度' + Math.round(p.progress) + '%、质量' + Math.round(p.quality) + '、债务' + Math.round(p.debt));
    }).join('；');
    arr.push({ uid: briefingUid, tplId: 'core2.briefing', title: '民政运行简报', core2: true, matterId: 'briefing',
      body: projectText + '。上级信任' + Math.round(core.ledgers.trust) + '，班子僚属' + Math.round(core.ledgers.team) +
        '，民心口碑' + Math.round(core.ledgers.rep) + '，风险账' + Math.round(core.ledgers.risk) + '，政绩存量' + core.ledgers.achievement + '。',
      bodyFull: '民政运行简报', source: 'own', cluster: 'livelihood', size: 0.5, required: false,
      opts: [{ tier: 'good', text: '阅知简报，按既定节奏推进', decide: 'briefing', d: {}, core2Option: { label: '阅知简报', effects: { perf: 70 } } }],
      done: done.filter(function (d) { return d.uid === briefingUid; })[0] || null });
    return arr;
  };
  MC.syncAttrs = function (s) {
    var core = MC.ensure(s); s.attrs = s.attrs || {};
    s.attrs.rep = core.ledgers.rep; s.attrs.sub = core.ledgers.team;
    s.attrs.net = core.ledgers.trust; s.attrs.risk = core.ledgers.risk;
    s.attrs.pol = core.ledgers.achievement;
  };
  MC.resolveInstance = function (s, uid, optIdx) {
    var ins = MC.monthlyInstances(s).filter(function (x) { return x.uid === uid; })[0];
    if (!ins || ins.done || !ins.opts[optIdx]) return null;
    s.monthEvents = s.monthEvents || { items: [], done: [], slotN: 4 };
    s.monthEvents.done = s.monthEvents.done || [];
    var matter = MCA_MATTERS.filter(function (m) { return m.id === ins.matterId; })[0] ||
      { id: 'briefing', title: ins.title, weight: 0.5 };
    var option = ins.opts[optIdx].core2Option;
    MC.resolveOption(MC.ensure(s), matter, option);
    MC.syncAttrs(s);
    var rec = { uid: uid, tplId: ins.tplId, opt: optIdx, tier: ins.opts[optIdx].tier,
      text: ins.opts[optIdx].text, decide: ins.opts[optIdx].decide, title: ins.title,
      d: {}, source: ins.source, required: !!ins.required, noSlot: false,
      outcome: '已记入新事务核心：绩效当年结算，政绩只在项目影响核验后入账。', effects: { attrs: {}, panels: {} } };
    s.monthEvents.done.push(rec);
    (s.cvLog = s.cvLog || []).push({ uid: uid, tplId: ins.tplId, y: s.date && s.date.y, m: s.date && s.date.m,
      kind: '办事', title: ins.title, body: rec.text, decide: rec.decide, outcome: rec.outcome });
    return rec;
  };
  if (ST.svc.gen && !ST.svc.gen._core2Hooked) {
    var oldInstances = ST.svc.gen.instances, oldResolve = ST.svc.gen.resolve;
    ST.svc.gen.instances = function (s, uid) {
      if (MC.isCountyMcaChief(s)) {
        var arr = MC.monthlyInstances(s);
        return uid == null ? arr : arr.filter(function (x) { return x.uid === uid; });
      }
      return oldInstances(s, uid);
    };
    ST.svc.gen.resolve = function (s, uid, optIdx, meetingAction) {
      if (MC.isCountyMcaChief(s) && String(uid).indexOf('core2:') === 0) return MC.resolveInstance(s, uid, optIdx);
      return oldResolve(s, uid, optIdx, meetingAction);
    };
    ST.svc.gen._core2Hooked = true;
  }

  MC.runMcaTerm = function (strategy, seed, months) {
    var s = {}; MC.init(s); var core = s.core2;
    months = months || 60;
    for (var m = 1; m <= months; m++) {
      core.month = m;
      for (var j = 0; j < 3; j++) {
        var matter = MCA_MATTERS[(m + j) % MCA_MATTERS.length];
        var option = matter.options.filter(function (o) { return o.strategy === strategy; })[0] || matter.options[0];
        MC.resolveOption(core, matter, option);
      }
      MC.advanceProjects(core, seed || 1);
    }
    return {
      strategy: strategy, ledgers: core.ledgers, perfHistory: core.perfHistory,
      projects: core.projects.map(function (p) {
        return { id: p.id, status: p.status, progress: Math.round(p.progress), quality: Math.round(p.quality),
          debt: Math.round(p.debt), support: Math.round(p.support), completedMonth: p.completedMonth,
          achievementCredited: p.achievementCredited };
      }),
      achievementLedger: core.achievementLedger, riskEntries: core.riskLedger.length
    };
  };
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
