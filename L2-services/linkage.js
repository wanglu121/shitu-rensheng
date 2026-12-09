/* ============================================================================
 * L2-services/linkage.js —— 跨机构联动链（3.5.16/3.5.17 正式落地）
 * ----------------------------------------------------------------------------
 * 联动 ≠ 社交（单机感知不到别的玩家）；它是**事件设计的长链路思维**：
 * 一件复杂的事（预算、投资、刑事…）跨多部门/多角色/长时间，拆成前后
 * 咬合的若干环，上一环的处置结果决定下一环是否、以何种面貌出现。
 *
 * 七条链按 3.5.16 矩阵逐条对应，节点模板是 link 线专属的 lk.* 卡
 * （L5-content/lines/reviewed-contracts.js，带 chainDelta 四档Δ，
 *  数值即 3.5.17 表）。link 线不进日常池，只由本文件按链投放。
 *
 * 触发格式：'start'（链首）或 '<前驱节点id>:<档位>'，档位可写
 *   'any'（前驱办结即放行）或 'pass|poor' 竖线多选（处置差才升级）。
 * 投放节奏：链首按月度概率抽；后继环必须隔 >=GAP_MONTHS 个月，且当月至多 1 环。
 * 玩家座位门槛：节点模板的 roles/phase 与玩家当前角色位/阶段闸门不符时
 *   不投放（链等你升上来——现实中这些事也轮不到科员拍板）。
 * 状态落在 s.linkState（随存档走）：{ nodeId: { tier, at: y*12+m, linkId } }。
 * ========================================================================== */
(function (ST) {
  'use strict';
  var L = {};

  L.START_ODDS = 0.65;   // 适岗链首机会增加；后继间隔、职责和月度名额不变
  L.GAP_MONTHS = 2;      // 相邻两环的最小间隔（长链路不是一口气连办）

  /* 每一环都有实际主办职责。相同角色只能说明办理层次，不能说明业务归口。 */
  L.OFFICE_RULES = {
    bud1: { lines: ['fin'] }, bud2: { government: true }, bud3: { lines: ['npc'], head: true },
    bud4: { lines: ['audit'] },
    inv1: { lines: ['dev'] }, inv2: { lines: ['fin'] }, inv3: { government: true },
    inv4: { lines: ['npc'] },
    cri1: { lines: ['pub'] }, cri2: { lines: ['proc'] }, cri3: { lines: ['court'] },
    cri4: { lines: ['court'] },
    pil1: { lines: ['proc'] }, pil2: { lines: ['mee'] }, pil3: { lines: ['proc'] },
    pil4: { lines: ['court'] },
    jsd1: { lines: ['superv'] }, jsd2: { lines: ['proc'] }, jsd3: { lines: ['court'] },
    jsd4: { lines: ['gov'], government: true },
    sup1: { lines: ['npc'] }, sup2: { lines: ['audit'] }, sup3: { lines: ['superv'] },
    sup4: { lines: ['proc'] },
    pet1: { lines: ['govOffice', 'gov'], owner:'govOffice', service: true },
    pet2: { lines: ['govOffice', 'gov'], owner:'govOffice', service: true },
    pet3: { lines: ['govOffice', 'gov'], owner:'govOffice', service: true }, pet4: { government: true },
    cmn1: { lines: ['org'] }, cmn2: { standing: true }, cmn3: { lines: ['polaff'], bands: ['city', 'province', 'central'] },
    cmn4: { government: true }
  };
  L.officeAllows = function (s, tplId) {
    var rule = L.OFFICE_RULES[String(tplId || '').replace(/^lk\./, '')];
    if (!rule) return false;
    var I = ST.svc.inst, O = ST.svc.office, id = O && O.describe(s), p = s.post || {};
    var line = I.lineOf(s);
    if (rule.lines && rule.lines.indexOf(line) < 0) return false;
    if (rule.government && !(id ? id.govHead : ST.cfg.posts.GOV_CHIEF.test(p.title || '') ||
        ST.cfg.posts.GOV_DEPUTY.test(p.title || ''))) return false;
    if (rule.head && I.seatOf(s) !== 'head') return false;
    if (rule.standing && !(id ? id.standing : p.standing)) return false;
    if (rule.bands && rule.bands.indexOf(p.band) < 0) return false;
    if (rule.service && p.band !== 'town' && line !== 'govOffice') return false;
    return true;
  };

  /* 协办机关（3.5.16 表"协办·联动机关"列）——随节点带出，界面显示协办徽章 */
  L.LINKAGE_MAP = {
    'lk_budget': {
      name: '预算与决算审批链', assists: ['审计机关', '本级支出主管机关'],
      nodes: [
        { id: 'bud1', tplId: 'lk.bud1', trigger: 'start',    desc: '财政编草案：收支缺口怎么摆平' },
        { id: 'bud2', tplId: 'lk.bud2', trigger: 'bud1:any', desc: '政府综合报请民大审查' },
        { id: 'bud3', tplId: 'lk.bud3', trigger: 'bud2:any', desc: '民大审议表决（一人一票、末位表态）' },
        { id: 'bud4', tplId: 'lk.bud4', trigger: 'bud3:any', desc: '决算执行再报告：审计查不查得出' }
      ]
    },
    'lk_invest': {
      name: '政府投资立项与预算衔接链', assists: ['本级自然资源主管机关', '本级生态环境主管机关', '本级民众代表大会'],
      nodes: [
        { id: 'inv1', tplId: 'lk.inv1', trigger: 'start',    desc: '发改核备案：先建后批的既成事实' },
        { id: 'inv2', tplId: 'lk.inv2', trigger: 'inv1:any', desc: '财政配套资金拨付：超概算追加' },
        { id: 'inv3', tplId: 'lk.inv3', trigger: 'inv2:any', desc: '上政府常务会：部门衔接延误' },
        { id: 'inv4', tplId: 'lk.inv4', trigger: 'inv3:any', desc: '民大年度预算审查准备' }
      ]
    },
    'lk_criminal': {
      name: '普通刑事司法衔接链', assists: ['依法提供线索的单位'],
      nodes: [
        { id: 'cri1', tplId: 'lk.cri1', trigger: 'start',    desc: '公安侦查攻坚：快破还是刑讯逼供' },
        { id: 'cri2', tplId: 'lk.cri2', trigger: 'cri1:any', desc: '检察院批捕公诉把关' },
        { id: 'cri3', tplId: 'lk.cri3', trigger: 'cri2:any', desc: '法院审委会判敏感案件' },
        { id: 'cri4', tplId: 'lk.cri4', trigger: 'cri3:any', desc: '执行攻坚：胜诉权益兑现' }
      ]
    },
    'lk_pil': {
      name: '生态环境公益诉讼链', assists: ['有管辖权的生态环境机关', '有管辖权的法院'],
      nodes: [
        { id: 'pil1', tplId: 'lk.pil1', trigger: 'start',         desc: '检察院立案、拟诉前检察建议' },
        { id: 'pil2', tplId: 'lk.pil2', trigger: 'pil1:any',      desc: '生态主管被督促履职到场处置' },
        { id: 'pil3', tplId: 'lk.pil3', trigger: 'pil2:pass|poor',desc: '督促无果，检委会决定起诉' },
        { id: 'pil4', tplId: 'lk.pil4', trigger: 'pil3:any',      desc: '环境判项执行与修复到位' }
      ]
    },
    'lk_jsd': {
      name: '职务犯罪"后半篇文章"链', assists: ['政府综合', '组织部'],
      nodes: [
        { id: 'jsd1', tplId: 'lk.jsd1', trigger: 'start',    desc: '监察调查、留置审批：被围猎的风险' },
        { id: 'jsd2', tplId: 'lk.jsd2', trigger: 'jsd1:any', desc: '检察院把关移送起诉' },
        { id: 'jsd3', tplId: 'lk.jsd3', trigger: 'jsd2:any', desc: '法院判决：舆论压力下的量刑' },
        { id: 'jsd4', tplId: 'lk.jsd4', trigger: 'jsd3:any', desc: '被查单位以案促改：一发了之还是建机制' }
      ]
    },
    'lk_sup': {
      name: '监督合力链', assists: ['有关主责机关'],
      nodes: [
        { id: 'sup1', tplId: 'lk.sup1', trigger: 'start',    desc: '民大备案审查与专题询问材料' },
        { id: 'sup2', tplId: 'lk.sup2', trigger: 'sup1:any', desc: '审计报告签批：瞒报还是查实' },
        { id: 'sup3', tplId: 'lk.sup3', trigger: 'sup2:any', desc: '监察建议起草与跟踪' },
        { id: 'sup4', tplId: 'lk.sup4', trigger: 'sup3:any', desc: '检委会决定公益诉讼（互不代替）' }
      ]
    },
    'lk_pet': {
      name: '信访与诉求闭环链', assists: ['公安（现场秩序）'],
      nodes: [
        { id: 'pet1', tplId: 'lk.pet1', trigger: 'start',         desc: '热线受理重复访' },
        { id: 'pet2', tplId: 'lk.pet2', trigger: 'pet1:any',      desc: '属地主管部门接访下访' },
        { id: 'pet3', tplId: 'lk.pet3', trigger: 'pet2:pass|poor',desc: '回访索果：结案率好看事没了' },
        { id: 'pet4', tplId: 'lk.pet4', trigger: 'pet3:pass|poor',desc: '政府正职定调：截访还是兜底' }
      ]
    },
    /* 3.5.15 委员会系统纵横联动：干部任用 → 会议表决 → 政法协调 → 重大事项报告。
     * 四环各自独立成立（不必是同一批人同一件事），但共用「程序正义」这一条链魂：
     * 上一环把程序走歪，下一环的越权选项就更肥。 */
    'lk_cms': {
      name: '委员会决策链（干部任用·协调·报告）', assists: ['组织部', '政法委', '民众代表大会'],
      nodes: [
        { id: 'cmn1', tplId: 'lk.cmn1', trigger: 'start',    desc: '组织部考察：问题写不写进材料' },
        { id: 'cmn2', tplId: 'lk.cmn2', trigger: 'cmn1:any', desc: '常委会酝酿表决：一人一票怎么投' },
        { id: 'cmn3', tplId: 'lk.cmn3', trigger: 'cmn2:any', desc: '政法协调会：定程序还是定案子' },
        { id: 'cmn4', tplId: 'lk.cmn4', trigger: 'cmn3:any', desc: '重大事项：先报民大还是先开工' }
      ]
    }
  };

  function idxNow(s) {
    return ((s.date && s.date.y) || 1) * 12 + ((s.date && s.date.m) || 1);
  }

  function tplById(id) {
    var all = (ST.content && ST.content.templates) || [];
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }
  L.tplExists = function (id) { return !!tplById(id); };

  /* 触发判档：'any' 放行任何档位；'a|b' 竖线多选；单档精确 */
  function tierHit(spec, tier) {
    if (spec === 'any') return true;
    return String(spec).split('|').indexOf(tier) >= 0;
  }

  /* 玩家坐在这张卡的角色位/阶段上吗？（链等玩家升上来） */
  function seatOk(tpl, s) {
    var I = ST.svc.inst;
    if (!I || !tpl) return false;
    if (!L.officeAllows(s, tpl.id) || !I.authorized(s, tpl, 'link')) return false;
    if ((tpl.roles || []).indexOf(I.roleOf(s)) < 0) return false;
    var v = I.variantOf(tpl, s);
    if (I.gateOf(s.lv || 0).indexOf(v ? v.phase : tpl.phase) < 0) return false;
    return true;
  }

  /* 当月满足触发条件的候选环（每条链至多一个；投放节流由 nextFor 负责） */
  L.getEligibleNodes = function (s) {
    var st = s.linkState || {};
    var out = [];
    for (var linkId in L.LINKAGE_MAP) {
      if (!Object.prototype.hasOwnProperty.call(L.LINKAGE_MAP, linkId)) continue;
      var link = L.LINKAGE_MAP[linkId];
      var nodes = link.nodes;
      var chainStarted = nodes.some(function (n) { return !!st[n.id]; });
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        if (st[n.id]) continue;                       // 这一环已办结
        var tpl = tplById(n.tplId);
        if (!tpl) continue;                           // 模板缺席（坏 id）静默跳过
        if (n.trigger === 'start') {
          if (!chainStarted && seatOk(tpl, s)) {
            out.push({ linkId: linkId, nodeId: n.id, tplId: n.tplId, start: true,
              assists: link.assists || [] });
          }
          continue;
        }
        var parts = String(n.trigger).split(':');
        var prev = st[parts[0]];
        if (!prev) continue;                          // 前驱还没办过
        if (!tierHit(parts[1], prev.tier)) continue;  // 触发档不中
        if (idxNow(s) - (prev.at || 0) < L.GAP_MONTHS) continue;   // 两环至少隔 GAP 月
        if (!seatOk(tpl, s)) continue;                // 玩家还没坐到这一环的座位上
        out.push({ linkId: linkId, nodeId: n.id, tplId: n.tplId, start: false,
          assists: link.assists || [] });
        break;                                        // 每条链一次只放一环
      }
    }
    return out;
  };

  /* 当月投放哪一环（至多 1 环）：后继优先（链在推进中），链首掷确定性骰 */
  L.nextFor = function (s) {
    var cand = L.getEligibleNodes(s);
    if (!cand.length) return null;
    /* 事件更新机制（用户 2026-11-14）：同类事件实例两个月内只能出现一次——
     * 联动环同守此规：上月刚端上台面（含未办结被反复重发）的环，本月不再端出，
     * 隔月（冷却期满）再来。露面账由 monthly 的 markShown 统一记，这里只读。 */
    var PL = ST.svc.pool;
    if (PL && PL.inCool && PL.COOL) {
      cand = cand.filter(function (c) { return !PL.inCool(s, c.tplId, PL.COOL); });
      if (!cand.length) return null;
    }
    var follow = null, start = null;
    for (var i = 0; i < cand.length; i++) {
      if (!cand[i].start) { follow = cand[i]; break; }
      if (!start) start = cand[i];
    }
    if (follow) return follow;
    if (!start) return null;
    var key = 'lk|' + (s.seed || 1) + '|' + idxNow(s) + '|' + start.linkId;
    var r = ST.svc.rng.at(ST.svc.rng.hash(key), 'lk').next();
    return r < L.START_ODDS ? start : null;
  };

  /* 一环办结 → 记账：档位与月份决定下一环何时、是否放行 */
  L.note = function (s, nodeId, linkId, rec) {
    if (!nodeId) return;
    s.linkState = s.linkState || {};
    s.linkState[nodeId] = { tier: rec.tier, at: idxNow(s), linkId: linkId };
  };

  /* 结构自检（lint / 测试调用）：坏 id、坏触发、坏前驱、链名缺失 */
  L.check = function () {
    var errs = [];
    var nodeIds = {};
    for (var linkId in L.LINKAGE_MAP) {
      if (!Object.prototype.hasOwnProperty.call(L.LINKAGE_MAP, linkId)) continue;
      var link = L.LINKAGE_MAP[linkId];
      var nodes = link.nodes || [];
      if (!link.name) errs.push(linkId + '：缺链名');
      var ids = {};
      nodes.forEach(function (n) {
        var tpl = tplById(n.tplId);
        if (!tpl) { errs.push(linkId + '.' + n.id + '：模板不存在 ' + n.tplId); }
        else if (String(n.tplId).indexOf('lk.') !== 0) {
          errs.push(linkId + '.' + n.id + '：联动节点必须用 lk.* 专属卡 ' + n.tplId);
        }
        if (ids[n.id]) errs.push(linkId + '：节点 id 重复 ' + n.id);
        if (nodeIds[n.id]) errs.push('节点 id 跨链重复 ' + n.id);
        ids[n.id] = 1; nodeIds[n.id] = 1;
        if (n.trigger !== 'start') {
          if (!/^[a-z0-9]+:[a-z|]+$/.test(String(n.trigger))) {
            errs.push(linkId + '.' + n.id + '：触发格式非法 ' + n.trigger);
          } else {
            var parts = String(n.trigger).split(':');
            if (!nodes.some(function (x) { return x.id === parts[0]; })) {
              errs.push(linkId + '.' + n.id + '：前驱节点不存在 ' + parts[0]);
            }
            parts[1].split('|').forEach(function (t) {
              if (t !== 'any' && ['poor', 'pass', 'good', 'great'].indexOf(t) < 0) {
                errs.push(linkId + '.' + n.id + '：触发档位非法 ' + t);
              }
            });
          }
        }
      });
    }
    return errs;
  };

  ST.svc = ST.svc || {};
  ST.svc.linkage = L;

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
