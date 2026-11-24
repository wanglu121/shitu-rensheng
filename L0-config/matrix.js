/* ============================================================================
 * L0-config / matrix.js —— 事件纵横组合建模法：7 阶段 × 5 角色位 = 22 个合法格（2026-11-25 P 格放宽后）
 * _src: 3.5.14（P0478–P0487，表 T17 / T18 / T19）
 * ----------------------------------------------------------------------------
 * · phases = 纵轴七阶段（T17），名称取 3.5.14 原文。
 * · roles  = 横轴五角色位（T18），与 slot.js 的 roles 对应。
 * · legal = 有效格白名单（T19）。C 4 + D 5 + E 4 + M 3 + P 6 = 22。
 *   2026-11-25 用户拍板：P 格放宽，补 P1/P4/P5（动议/审批执行/要素资金）——
 *   乡镇委员会书记固定 lv3、stageGate=[1,4,5]，原 P 格只有 2/3/6 与之无交集，
 *   书记拿不到任何专属事件。放宽后乡镇书记可按本级阶段取模板，bandGate 限层级。
 * · cells = legal 展开后的 22 个格，key = 角色位字母 + 阶段号（如 'C1'，
 *   与冷岗模板 C1–C6 同形但语义不同，勿混用）；meta 为模板元数据声明槽位，
 *   按 P0487「模板只需声明所属领域 + 事件大小 S + 是否含越权／涉腐／亲赴一线分支」，
 *   具体取值在事件实例化时填充，故此处留空。
 * ========================================================================== */
(function (ST) {
  'use strict';

  ST.cfg.matrix = {
    _src: '3.5.14 表T17/T18/T19（P0478–P0487）',

    /* ---- 纵轴：七阶段（T17）---- */
    phases: [
      { i: 1, name: '动议酝酿', short: '动议', desc: '事项提出、方案酝酿与内部统一' },
      { i: 2, name: '前置把关', short: '前置', desc: '委员会中央主席在提交决策前把关方向、政策与干部' },
      { i: 3, name: '决策拍板', short: '决策', desc: '政府正职上会拍板并签批会议纪要' },
      { i: 4, name: '审批执行', short: '审批', desc: '分管副职或经办在业务条线完成审批与执行' },
      { i: 5, name: '要素与资金配置', short: '要素资金', desc: '资金、指标与要素的配置；常务副职与分管副职在此交手' },
      { i: 6, name: '监督问责', short: '监督', desc: '督查、问责与责任追究' },
      { i: 7, name: '结果回写', short: '回写', desc: '结果与治理指标回写、政务台账入账' }
    ],

    /* ---- 横轴：五角色位（T18，字母序与 slot.js 一致）---- */
    roles: ['C', 'D', 'E', 'M', 'P'],

    /* ---- 有效格白名单（T19 + 2026-11-25 P 格放宽）：值为 1-based 阶段号 ---- */
    legal: { C: [1, 4, 5, 7], D: [1, 2, 4, 5, 6], E: [2, 3, 5, 7], M: [3, 5, 6], P: [1, 2, 3, 4, 5, 6] },

    /* ---- 剔除规则（T19 下方条文，逐条对应上面缺席的格）----
     * 2026-11-25：P 格审批执行(4)/要素资金(5) 两条剔除按用户拍板解除，
     * 使乡镇书记（lv3 只开 1/4/5）能有自己的专属事件；结果回写(7) 仍剔除。
     * 口径（用户裁定）：P 格「不批钱批项」指不做个案签批，非不能定分配规则——
     *   乡镇党委对村级经费定标准、建公开制度属「把方向、建机制」，合法；
     *   P4.a 干部调配=议干部、P4.b 追责边界=监督问责，均不违背 P 格 authority。 */
    exclusions: [
      { rule: '科员不出现在决策拍板行', role: 'C', phases: [2, 3, 6] },
      { rule: '政府正职不参与前置把关', role: 'M', phases: [2] },
      { rule: '政府正职不参与结果回写', role: 'M', phases: [7] },
      { rule: '委员会正职不参与结果回写', role: 'P', phases: [7] }
    ],

    /* ---- 22 个格（legal 的显式展开）---- */
    cells: [
      { role: 'C', phase: 1, key: 'C1', meta: { cluster: null, size: null, flags: [] } },
      { role: 'C', phase: 4, key: 'C4', meta: { cluster: null, size: null, flags: [] } },
      { role: 'C', phase: 5, key: 'C5', meta: { cluster: null, size: null, flags: [] } },
      { role: 'C', phase: 7, key: 'C7', meta: { cluster: null, size: null, flags: [] } },
      { role: 'D', phase: 1, key: 'D1', meta: { cluster: null, size: null, flags: [] } },
      { role: 'D', phase: 2, key: 'D2', meta: { cluster: null, size: null, flags: [] } },
      { role: 'D', phase: 4, key: 'D4', meta: { cluster: null, size: null, flags: [] } },
      { role: 'D', phase: 5, key: 'D5', meta: { cluster: null, size: null, flags: [] } },
      { role: 'D', phase: 6, key: 'D6', meta: { cluster: null, size: null, flags: [] } },
      { role: 'E', phase: 2, key: 'E2', meta: { cluster: null, size: null, flags: [] } },
      { role: 'E', phase: 3, key: 'E3', meta: { cluster: null, size: null, flags: [] } },
      { role: 'E', phase: 5, key: 'E5', meta: { cluster: null, size: null, flags: [] } },
      { role: 'E', phase: 7, key: 'E7', meta: { cluster: null, size: null, flags: [] } },
      { role: 'M', phase: 3, key: 'M3', meta: { cluster: null, size: null, flags: [] } },
      { role: 'M', phase: 5, key: 'M5', meta: { cluster: null, size: null, flags: [] } },
      { role: 'M', phase: 6, key: 'M6', meta: { cluster: null, size: null, flags: [] } },
      { role: 'P', phase: 1, key: 'P1', meta: { cluster: null, size: null, flags: [] } },
      { role: 'P', phase: 4, key: 'P4', meta: { cluster: null, size: null, flags: [] } },
      { role: 'P', phase: 5, key: 'P5', meta: { cluster: null, size: null, flags: [] } },
      { role: 'P', phase: 2, key: 'P2', meta: { cluster: null, size: null, flags: [] } },
      { role: 'P', phase: 3, key: 'P3', meta: { cluster: null, size: null, flags: [] } },
      { role: 'P', phase: 6, key: 'P6', meta: { cluster: null, size: null, flags: [] } }
    ],

    /* ---- 模板元数据字段（P0487，仅供事件实例化校验）---- */
    metaFields: ['cluster', 'size', 'flags'],
    sizes: [
      { key: 'S', name: '小', mult: 0.5 },
      { key: 'M', name: '中', mult: 1.0 },
      { key: 'L', name: '大', mult: 1.5 },
      { key: 'XL', name: '特大', mult: 2.0 }
    ],
    flagKinds: ['overreach', 'corrupt', 'frontline'],   /* 越权 / 涉腐 / 亲赴一线 */

    /* ---- 结算四步合成（P0487，仅登记参数，不含算法）---- */
    settleSteps: ['基准（3.5.2 四档）× S 量级倍率 × 核心度档（核心1.00/重要0.70/一般0.45/二线0.20）', '叠加面板 Δ', '规则位覆盖', '写入政务台账与治理指标']
  };

  /* ---------------- 自检 ---------------- */
  ST.cfg._check.matrix = function () {
    var U = ST.cfg.util, e = [], i, j, keys = ['C', 'D', 'E', 'M', 'P'];
    var M = ST.cfg.matrix;

    /* 阶段：7 个，i 从 1 递增 */
    e = e.concat(U.len(M.phases, 7, '阶段'));
    for (i = 0; i < M.phases.length; i++) {
      if (M.phases[i].i !== i + 1) e.push('阶段 ' + (i + 1) + ' 的 i 应为 ' + (i + 1));
      if (!M.phases[i].name) e.push('阶段 ' + (i + 1) + ' 缺少名称');
    }
    if (M.phases[0].name !== '动议酝酿') e.push('阶段一名称应为「动议酝酿」（3.5.14 T17）');
    if (M.phases[4].name !== '要素与资金配置') e.push('阶段五名称应为「要素与资金配置」（3.5.14 T17）');
    if (M.phases[6].name !== '结果回写') e.push('阶段七名称应为「结果回写」（3.5.14 T17）');

    /* 角色位：5 个、字母齐全 */
    e = e.concat(U.len(M.roles, 5, '矩阵角色位'));
    for (i = 0; i < keys.length; i++) {
      if (M.roles.indexOf(keys[i]) < 0) e.push('矩阵角色位缺 ' + keys[i]);
    }

    /* legal：五键齐全、值在 1..7 且升序无重复 */
    e = e.concat(U.has(M.legal, keys, 'legal 白名单'));
    var counts = { C: 4, D: 5, E: 4, M: 3, P: 6 }, total = 0;
    for (i = 0; i < keys.length; i++) {
      var k = keys[i], arr = M.legal[k] || [];
      total += arr.length;
      if (arr.length !== counts[k]) e.push('legal.' + k + ' 应为 ' + counts[k] + ' 格，实为 ' + arr.length);
      for (j = 0; j < arr.length; j++) {
        if (!(arr[j] >= 1 && arr[j] <= 7)) e.push('legal.' + k + ' 含越界阶段号 ' + arr[j]);
        if (j > 0 && arr[j] <= arr[j - 1]) e.push('legal.' + k + ' 阶段号未严格升序');
      }
    }
    if (total !== 22) e.push('legal 展开总格数应为 22，实为 ' + total);

    /* 与原文定稿逐格比对 */
    if (M.legal.C.join() !== '1,4,5,7') e.push('legal.C 应为 1,4,5,7');
    if (M.legal.D.join() !== '1,2,4,5,6') e.push('legal.D 应为 1,2,4,5,6');
    if (M.legal.E.join() !== '2,3,5,7') e.push('legal.E 应为 2,3,5,7');
    if (M.legal.M.join() !== '3,5,6') e.push('legal.M 应为 3,5,6');
    if (M.legal.P.join() !== '1,2,3,4,5,6') e.push('legal.P 应为 1,2,3,4,5,6（2026-11-25 P 格放宽）');

    /* cells：22 个、(role,phase) 无重复、与 legal 双向一致、key 与格一致 */
    e = e.concat(U.len(M.cells, 22, '矩阵格'));
    var seen = {}, seenKey = {}, cellCount = { C: 0, D: 0, E: 0, M: 0, P: 0 };
    for (i = 0; i < M.cells.length; i++) {
      var c = M.cells[i], tag = c.role + ':' + c.phase;
      if (seen[tag]) e.push('矩阵格重复：' + tag);
      seen[tag] = true;
      if (seenKey[c.key]) e.push('矩阵格 key 重复：' + c.key);
      seenKey[c.key] = true;
      if (c.key !== c.role + c.phase) e.push('矩阵格 key 应为 role+phase：' + c.key);
      if (!c.meta || c.meta.flags === undefined) e.push('矩阵格 ' + c.key + ' 缺少 meta');
      if (cellCount[c.role] === undefined) e.push('矩阵格含未知角色位 ' + c.role);
      else cellCount[c.role]++;
      if ((M.legal[c.role] || []).indexOf(c.phase) < 0) e.push('矩阵格 ' + c.key + ' 不在 legal 白名单内');
    }
    for (i = 0; i < keys.length; i++) {
      if (cellCount[keys[i]] !== counts[keys[i]]) e.push('cells 中 ' + keys[i] + ' 格数应为 ' + counts[keys[i]]);
      for (j = 0; j < M.legal[keys[i]].length; j++) {
        if (!seen[keys[i] + ':' + M.legal[keys[i]][j]]) e.push('legal 声明了 ' + keys[i] + M.legal[keys[i]][j] + ' 但 cells 缺失');
      }
    }

    /* 剔除规则必须与合法格互斥 */
    for (i = 0; i < M.exclusions.length; i++) {
      var x = M.exclusions[i];
      for (j = 0; j < x.phases.length; j++) {
        if (seen[x.role + ':' + x.phases[j]]) e.push('剔除规则与合法格冲突：' + x.role + x.phases[j]);
      }
    }

    /* 量级倍率 */
    e = e.concat(U.len(M.sizes, 4, '事件量级'));
    if (M.sizes[0].mult !== 0.5 || M.sizes[1].mult !== 1.0 || M.sizes[2].mult !== 1.5 || M.sizes[3].mult !== 2.0) {
      e.push('量级倍率应为 0.5/1.0/1.5/2.0');
    }

    return e;
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
