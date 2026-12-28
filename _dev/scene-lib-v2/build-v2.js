#!/usr/bin/env node
/* _dev/scene-lib-v2/build-v2.js
 * 新场景库建库：解析本目录 25 个 *.md（wang 抽读过关的样本扩库），
 * 硬校验后生成 L5-content/scene-v2-{gov,gov2,party,party2,organ,local,shared}.js。
 * party2 单独拆 prop+policy+superv（2026-12-27 整批1929件入源：三线新入1320件后
 * party 超单批推送上限；拆后挂载与件数不变，民大2池槽位不对齐未入本批）。
 * gov2 单独拆 fsr+audit（2026-12-27：两线五角色入源后 gov 达 6.03MB，
 * 推送 413 超限；拆后 gov 约 2.3MB、gov2 约 3.8MB，挂载与件数不变）。
 * 挂载：ST.content.sceneV2 = { lineId: { prototypes: [
 *   { key, name, band, role, scenes: [[标题, 正文, [[选项, 回执]×4], 条件, 效应], ...] }
 * ] } }，部门条线 lineId 用游戏 36 线 id；乡镇/街道/各级班子/中央
 * 不是部门条线，按座位池挂 township/street/teams-{county,city,
 * province,central}，不进条线注册（wang 2026-12-25 纠正）。
 * 占位符仅 {人名}{地名}{数字}，运行时换。任一校验失败：打印全部错误、退出非 0、不写文件。
 * 用法：node _dev/scene-lib-v2/build-v2.js
 */
'use strict';
const fs = require('fs');
const path = require('path');

const SRC_DIR = __dirname;
const OUT_DIR = path.join(__dirname, '..', '..', 'L5-content');

/* 文件 -> { lineId, group, kind, scenesPer? }。kind 决定原型槽位表
 * （顺序即 ## 标题顺序，逐槽核对标题关键词）；scenesPer 为每原型
 * 硬件数（座位池扩库后按定额口径：科员月4、负责人月6+1会议、
 * 班子月6+2会议，件数撑月数见 matter-scene.js 供给账）。
 * line:       县/市/省/中央 × 经办/内设正副职/部门副职各 27 件、部门正职 48 件（2026-12-25 全座位验重复扩库）；
 *             已入源五角色池的线（fsr/audit，2026-12-27 金融15+审计22池入源）按 bandRoles
 *             拆内设副职 innerVice/内设正职 innerChief，省/中央内设两档（副科+副处、
 *             科长+处长，中央副处+副司、处长+司长）同角色并一原型 120 件，运行时
 *             matter-scene 按 band-innerVice/innerChief 单 key 取池；未入源 band 保留
 *             内设正副职合并池 inner（运行时回退）。scenesPer 逐原型件数与槽位同序。
 * enterprise: 县/市/省/中央 × 副职 30 件/正职 48 件（power/tobacco 无经办与内设）
 * shared:     县/市/省/中央 × 经办/内设正副职/部门副职/部门正职各 96 件
 * local:      科员/各办中心主任副主任/委员会成员（township 120/120/480，
 *             street 120/120/384）
 * teams:      普通常委96/政府副职96/专职副书记84/政府正职102/书记102
 * teamsCentral: 政务委员228/副总理288/总理192/中央书记192
 */
const FILES = [
  // gov
  { file: 'govOffice.md', expanded: true, lineId: 'govOffice', group: 'gov', kind: 'line' },
  { file: 'data.md', expanded: true, lineId: 'data', group: 'gov', kind: 'line' },
  { file: 'fsr.md', expanded: true, lineId: 'fsr', group: 'gov2', kind: 'line',
    bandRoles: { county: ['staff', 'inner', 'deputy', 'chief'],
      city: ['staff', 'innerVice', 'innerChief', 'deputy', 'chief'],
      province: ['staff', 'innerVice', 'innerChief', 'deputy', 'chief'],
      central: ['staff', 'innerVice', 'innerChief', 'deputy', 'chief'] },
    scenesPer: [27,27,27,48, 60,60,60,60,60, 60,120,120,27,48, 60,120,120,60,60] },
  { file: 'pub.md', expanded: true, lineId: 'pub', group: 'gov', kind: 'line' },
  { file: 'audit.md', expanded: true, lineId: 'audit', group: 'gov2', kind: 'line',
    bandRoles: { county: ['staff', 'innerVice', 'innerChief', 'deputy', 'chief'],
      city: ['staff', 'innerVice', 'innerChief', 'deputy', 'chief'],
      province: ['staff', 'innerVice', 'innerChief', 'deputy', 'chief'],
      central: ['staff', 'innerVice', 'innerChief', 'deputy', 'chief'] },
    scenesPer: [60,60,60,60,60, 60,60,60,60,60, 60,120,120,27,48, 60,120,120,60,60] },
  { file: 'tax.md', expanded: true, lineId: 'tax', group: 'gov', kind: 'line' },
  { file: 'tobacco.md', lineId: 'tobacco', group: 'gov', kind: 'enterprise' },
  { file: 'power.md', lineId: 'power', group: 'gov', kind: 'enterprise' },
  // party
  { file: 'org.md', expanded: true, lineId: 'org', group: 'party', kind: 'line',
    /* 承接补23件扩池入源（2026-12-29 wang批准整批）：04县正职+5、
     * 08市正职+6、12省正职+3、16中央正职+9，scenesPer逐原型实数。 */
    scenesPer: [27,27,27,53, 27,27,27,54, 27,27,27,51, 27,27,27,57] },
  { file: 'propaganda.md', expanded: true, lineId: 'prop', group: 'party2', kind: 'line',
    bandRoles: { county: ['staff', 'innerVice', 'innerChief', 'deputy', 'chief'],
      city: ['staff', 'innerVice', 'innerChief', 'deputy', 'chief'],
      province: ['staff', 'inner', 'deputy', 'chief'],
      central: ['staff', 'inner', 'deputy', 'chief'] },
    scenesPer: [60,60,60,27,48, 27,60,60,60,60, 60,27,27,48, 27,27,27,48] },
  { file: 'united.md', expanded: true, lineId: 'united', group: 'party', kind: 'line' },
  { file: 'politicalLaw.md', expanded: true, lineId: 'polaff', group: 'party', kind: 'line' },
  { file: 'committeeOffice.md', expanded: true, lineId: 'office', group: 'party', kind: 'line',
    /* 委员会拆池516入源（2026-12-29 wang批准）：内设正副职拆
     * innerVice/innerChief 独立池，四级五角色共20原型；
     * scenesPer 逐原型实数（县27/13/14/27/48、市27/10/17/27/48、
     * 省27/16/11/27/48、中央27/22/5/27/48），不凑60/池，
     * 待重复率模拟再定加厚。 */
    bandRoles: { county: ['staff', 'innerVice', 'innerChief', 'deputy', 'chief'],
      city: ['staff', 'innerVice', 'innerChief', 'deputy', 'chief'],
      province: ['staff', 'innerVice', 'innerChief', 'deputy', 'chief'],
      central: ['staff', 'innerVice', 'innerChief', 'deputy', 'chief'] },
    scenesPer: [27,13,14,27,48, 27,10,17,27,48, 27,16,11,27,48, 27,22,5,27,48] },
  { file: 'policyResearch.md', expanded: true, lineId: 'policy', group: 'party2', kind: 'line',
    bandRoles: { county: ['staff', 'innerVice', 'innerChief', 'deputy', 'chief'],
      city: ['staff', 'innerVice', 'inner', 'deputy', 'chief'],
      province: ['staff', 'inner', 'innerChief', 'deputy', 'chief'],
      central: ['staff', 'innerVice', 'innerChief', 'deputy', 'chief'] },
    scenesPer: [60,60,60,60,60, 60,60,27,27,48, 27,27,60,27,48, 27,60,60,27,60] },
  { file: 'cyberspace.md', expanded: true, lineId: 'cyber', group: 'party', kind: 'line',
    /* 承接补31件扩池入源（2026-12-29 wang批准整批）：01县经办+5、
     * 02县内设+4、03县副职+5、04县正职+3、05市经办+3、06市内设+3、
     * 07市副职+5、08市正职+3，scenesPer逐原型实数。 */
    scenesPer: [32,31,32,51, 30,30,32,51, 27,27,27,48, 27,27,27,48] },
  { file: 'discipline.md', expanded: true, lineId: 'superv', group: 'party2', kind: 'line',
    bandRoles: { county: ['staff', 'inner', 'deputy', 'chief'],
      city: ['staff', 'inner', 'deputy', 'chief'],
      province: ['staff', 'inner', 'innerChief', 'deputy', 'chief'],
      central: ['staff', 'inner', 'deputy', 'chief'] },
    scenesPer: [60,27,27,48, 27,27,27,48, 27,27,60,27,48, 27,27,27,60] },
  // organ
  { file: 'court.md', expanded: true, lineId: 'court', group: 'organ', kind: 'line',
    bandRoles: { county: ['staff', 'inner', 'deputy', 'chief'],
      city: ['staff', 'inner', 'deputy', 'chief'],
      province: ['staff', 'inner', 'deputy', 'chief'],
      central: ['staff', 'innerVice', 'innerChief', 'deputy', 'chief'] },
    scenesPer: [27,27,27,48, 27,27,60,60, 27,27,27,48, 60,120,60,27,48] },
  { file: 'procuratorate.md', expanded: true, lineId: 'proc', group: 'organ', kind: 'line' },
  { file: 'minda.md', expanded: true, lineId: 'npc', group: 'organ', kind: 'line',
    /* 民大516入源（2026-12-28 wang批准）：只有领导岗位，每band三原型
     * innerVice/innerChief/deputy，无staff/chief池（常委会主任书记兼任/
     * 中央npcChair无池不串池）；县/市/省41/61/27、中央39/63/27。 */
    bandRoles: { county: ['innerVice', 'innerChief', 'deputy'],
      city: ['innerVice', 'innerChief', 'deputy'],
      province: ['innerVice', 'innerChief', 'deputy'],
      central: ['innerVice', 'innerChief', 'deputy'] },
    scenesPer: [41,61,27, 41,61,27, 41,61,27, 39,63,27] },
  // local（座位池，非部门条线）
  { file: 'township.md', lineId: 'township', group: 'local', kind: 'local', scenesPer: [120, 120, 480] },
  { file: 'street.md', lineId: 'street', group: 'local', kind: 'local', scenesPer: [120, 120, 384] },
  { file: 'teams-county.md', lineId: 'teams-county', group: 'local', kind: 'teams', band: 'county', scenesPer: [96, 96, 84, 102, 102] },
  { file: 'teams-city.md', lineId: 'teams-city', group: 'local', kind: 'teams', band: 'city', scenesPer: [96, 96, 84, 102, 102] },
  { file: 'teams-province.md', lineId: 'teams-province', group: 'local', kind: 'teams', band: 'province', scenesPer: [96, 96, 84, 102, 102] },
  { file: 'teams-central.md', lineId: 'teams-central', group: 'local', kind: 'teamsCentral', band: 'central', scenesPer: [228, 288, 192, 192] },
  // shared（部门通用事项共享池，{部门} 运行时填本单位）
  { file: 'shared-county-city.md', lineId: 'sharedCC', group: 'shared', kind: 'shared', bands: ['county', 'city'] },
  { file: 'shared-province-central.md', lineId: 'sharedPC', group: 'shared', kind: 'shared', bands: ['province', 'central'] },
];

const BANDS = ['county', 'city', 'province', 'central'];
// ## 标题里的层级关键词（pub/tax 中央级标题是公安部/税务总局，无「中央」二字）
const BAND_KW = { county: /县/, city: /市/, province: /省/, central: /中央|公安部|税务总局/ };
const ROLE_KW = {
  staff: (h) => /经办/.test(h),
  inner: (h) => /内设正副职/.test(h),
  innerVice: (h) => /内设副职/.test(h),
  innerChief: (h) => /内设正职/.test(h),
  deputy: (h) => /副职/.test(h) && !/内设/.test(h),
  chief: (h) => /正职/.test(h) && !/内设/.test(h),
};

// 返回该 kind 的原型槽位表：[{key, band, role, scenesPer, headingOk(heading)}]
function slotsFor(spec) {
  if (spec.kind === 'line' || spec.kind === 'enterprise') {
    const slots = [];
    for (const band of BANDS) {
      const roles = spec.kind === 'line'
        ? ((spec.bandRoles && spec.bandRoles[band]) || ['staff', 'inner', 'deputy', 'chief'])
        : ['deputy', 'chief'];
      for (const role of roles) {
        slots.push({
          key: `${band}-${role}`, band, role, scenesPer: Array.isArray(spec.scenesPer) ? spec.scenesPer[slots.length] : (spec.kind === 'enterprise' ? (role === 'chief' ? 48 : 30) : (role === 'chief' ? 48 : 27)),
          headingOk: spec.kind === 'line'
            ? (h) => BAND_KW[band].test(h) && ROLE_KW[role](h)
            : (h) => BAND_KW[band].test(h) && (role === 'deputy' ? /副/.test(h) : !/副/.test(h)),
        });
      }
    }
    return slots;
  }
  if (spec.kind === 'shared') {
    const slots = [];
    for (const band of spec.bands) {
      for (const role of ['staff', 'inner', 'deputy', 'chief']) {
        slots.push({ key: `${band}-${role}`, band, role, scenesPer: 96,
          headingOk: (h) => BAND_KW[band].test(h) && ROLE_KW[role](h) });
      }
    }
    return slots;
  }
  if (spec.kind === 'local') {
    const defs = [
      ['staff', /^科员/],
      ['inner', /^各办中心主任副主任/],
      ['team', /委员会成员/],
    ];
    return defs.map(([role, re], i) => ({
      key: role, band: spec.lineId, role,
      scenesPer: Array.isArray(spec.scenesPer) ? spec.scenesPer[i] : spec.scenesPer,
      headingOk: (h) => re.test(h),
    }));
  }
  if (spec.kind === 'teams') {
    const defs = [
      ['standing', /^普通常委/],
      ['gov-deputy', /^政府副职/],
      ['deputy-secretary', /^专职副书记/],
      ['gov-chief', /^政府正职/],
      ['secretary', /^书记$/],
    ];
    return defs.map(([role, re], i) => ({
      key: role, band: spec.band, role,
      scenesPer: Array.isArray(spec.scenesPer) ? spec.scenesPer[i] : spec.scenesPer,
      headingOk: (h) => re.test(h),
    }));
  }
  if (spec.kind === 'teamsCentral') {
    const defs = [
      ['councilor', /^政务委员/],
      ['vice-premier', /^副总理/],
      ['premier', /^总理$/],
      ['secretary', /^中央书记/],
    ];
    return defs.map(([role, re], i) => ({
      key: role, band: spec.band, role,
      scenesPer: Array.isArray(spec.scenesPer) ? spec.scenesPer[i] : spec.scenesPer,
      headingOk: (h) => re.test(h),
    }));
  }
  throw new Error(`未知 kind: ${spec.kind}`);
}

/* 禁用词（玩家文本不得出现）。子串误伤处理：
 * - 港/台单字不查（港口/疏港道/台账是正常词），查港澳台/香港/澳门/台湾；
 * - 人大排除「人大多/人大家/人家伙」这类人+大X 的正常搭配；
 * - 党委/党组/中共命中时不再重复报裸「党」。
 */
const BANNED = [
  ['中国', /中国/],
  ['中共', /中共/],
  ['党委', /党委/],
  ['党组', /党组/],
  ['国务院', /国务院/],
  ['政协', /政协/],
  ['残联', /残联/],
  ['港澳台', /港澳台|香港|澳门|台湾/],
  ['人大', /人大(?![多家伙额])/],
  ['党', /党/],
];
function checkBanned(text, where, errors) {
  let specificParty = false;
  for (const [word, re] of BANNED) {
    if (word === '党' && specificParty) continue;
    if (re.test(text)) {
      errors.push(`${where}: 含禁用词「${word}」: ${text.slice(0, 60)}`);
      if (word === '中共' || word === '党委' || word === '党组') specificParty = true;
    }
  }
}
function checkPlaceholders(text, where, errors) {
  const rest = text.replace(/\{(?:人名|地名|数字|部门)\}/g, '');
  if (/[{}]/.test(rest)) {
    errors.push(`${where}: 含非法占位符（仅许 {人名}{地名}{数字}）: ${text.slice(0, 60)}`);
  }
}
function checkText(text, where, errors) {
  checkBanned(text, where, errors);
  checkPlaceholders(text, where, errors);
}

const RE_PROTO = /^##\s+(.+?)\s*$/;
const RE_SCENE = /^###\s+(\d+)\.\s*(.+?)\s*$/;
const RE_OPTION = /^-?\s?([A-D])\.\s+(.+?)\s*$/;
const RE_COND = /^（条件：(.+?)。效应：(.+)）$/;

function parseFile(spec, errors) {
  const slots = slotsFor(spec);
  const text = fs.readFileSync(path.join(SRC_DIR, spec.file), 'utf8');
  const lines = text.split(/\r?\n/);
  const prototypes = [];
  const titlesInLine = new Map(); // 标题 -> 首次出现位置（线内唯一）
  let proto = null; // {slot, name, scenes}
  let scene = null; // {no, title, bodyLines, options, cond, effect, lineNo}

  const where = (ln) => `${spec.file}:${ln}`;

  function finishScene(ln) {
    if (!scene) return;
    const at = `${spec.file} [${proto ? proto.name : '?'}] ### ${scene.no}. ${scene.title} (行${scene.lineNo})`;
    const body = scene.bodyLines.join('');
    if (!body) errors.push(`${at}: 正文为空`);
    if (scene.options.length !== 4) {
      errors.push(`${at}: 选项应为 4 个，实际 ${scene.options.length} 个`);
    }
    scene.options.forEach((opt, i) => {
      const expect = 'ABCD'[i];
      if (opt.letter !== expect) errors.push(`${at}: 第 ${i + 1} 个选项字母应为 ${expect}，实际 ${opt.letter}`);
      if (!opt.text) errors.push(`${at}: 选项 ${opt.letter} 文本为空`);
      if (!opt.receipt) errors.push(`${at}: 选项 ${opt.letter} 回执为空`);
    });
    if (scene.cond === null) errors.push(`${at}: 缺（条件：…。效应：…。）行`);
    else {
      if (!scene.cond) errors.push(`${at}: 条件为空`);
      if (!scene.effect) errors.push(`${at}: 效应为空`);
    }
    if (titlesInLine.has(scene.title)) {
      errors.push(`${at}: 标题在线内重复（首次见 ${titlesInLine.get(scene.title)}）`);
    } else {
      titlesInLine.set(scene.title, `行${scene.lineNo}`);
    }
    checkText(scene.title, `${at} 标题`, errors);
    checkText(body, `${at} 正文`, errors);
    scene.options.forEach((opt) => {
      checkText(opt.text, `${at} 选项${opt.letter}`, errors);
      checkText(opt.receipt, `${at} 回执${opt.letter}`, errors);
    });
    if (scene.cond !== null) {
      checkText(scene.cond, `${at} 条件`, errors);
      checkText(scene.effect, `${at} 效应`, errors);
    }
    if (proto) {
      proto.scenes.push([
        scene.title, body,
        scene.options.map((o) => [o.text, o.receipt]),
        scene.cond, scene.effect,
      ]);
    }
    scene = null;
  }

  function finishProto(ln) {
    finishScene(ln);
    if (!proto) return;
    if (proto.scenes.length !== proto.slot.scenesPer) {
      errors.push(`${spec.file} [${proto.name}]: 件数应为 ${proto.slot.scenesPer}，实际 ${proto.scenes.length}`);
    }
    prototypes.push(proto);
    proto = null;
  }

  lines.forEach((raw, idx) => {
    const ln = idx + 1;
    const line = raw.trim();
    if (!line) return;
    let m;
    if ((m = line.match(RE_SCENE))) {
      if (!proto) { errors.push(`${where(ln)}: ### 出现在 ## 原型之前`); return; }
      finishScene(ln);
      const no = Number(m[1]);
      // 件号口径并存：每原型从 1 重排、全文件连续编号，或样本件号
      // 保留后扩库件号续排（teams-city/province 原型内 12 跳 61）。
      // 硬校验：全文件首件为 1；原型内件号严格递增（teams 允许跳号，
      // 其余严格 +1），缺件/重号靠件数+标题唯一+递增三查。
      if (proto.scenes.length === 0 && prototypes.length === 0 && no !== 1) {
        errors.push(`${where(ln)}: 全文件首件号应为 1，实际 ${no}`);
      }
      if (proto.lastNo !== undefined && no <= proto.lastNo) {
        errors.push(`${where(ln)}: [${proto.name}] 件号应严格递增（>${proto.lastNo}），实际 ${no}`);
      }
      proto.lastNo = no;
      scene = { no, title: m[2], bodyLines: [], options: [], cond: null, effect: null, lineNo: ln };
    } else if ((m = line.match(RE_PROTO))) {
      finishProto(ln);
      const heading = m[1];
      const slot = slots[prototypes.length];
      if (!slot) {
        errors.push(`${where(ln)}: 原型数超出预期 ${slots.length}，多出「${heading}」`);
        proto = { slot: { key: '?', band: '?', role: '?', scenesPer: -1 }, name: heading, scenes: [] };
        return;
      }
      if (!slot.headingOk(heading)) {
        errors.push(`${where(ln)}: 第 ${prototypes.length + 1} 个原型标题「${heading}」与槽位 ${slot.key} 不符（顺序或命名漂移）`);
      }
      // name 去掉标题尾部的口径注释，如「科员（月4件口径）」->「科员」
      const name = heading.replace(/（[^）]*）\s*$/, '');
      checkText(name, `${where(ln)} 原型名`, errors);
      proto = { slot, name, scenes: [] };
    } else if (/^#\s/.test(line)) {
      if (proto || scene) errors.push(`${where(ln)}: 一级标题出现在正文中间`);
      // 文件头标题，忽略
    } else if ((m = line.match(RE_OPTION)) && scene && scene.cond === null) {
      const rest = m[2];
      const cut = rest.indexOf('回执：');
      if (cut < 0) {
        errors.push(`${where(ln)}: 选项 ${m[1]} 缺「回执：」分隔`);
        scene.options.push({ letter: m[1], text: rest, receipt: '' });
      } else {
        scene.options.push({
          letter: m[1],
          // pub/tax 选项以「——回执：」分隔，去掉尾部破折号
          text: rest.slice(0, cut).replace(/[—–\-\s]+$/, ''),
          receipt: rest.slice(cut + '回执：'.length).trim(),
        });
      }
    } else if ((m = line.match(RE_COND)) && scene) {
      if (scene.cond !== null) errors.push(`${where(ln)}: 条件效应行重复`);
      if (scene.options.length !== 4) {
        errors.push(`${where(ln)}: 条件效应行出现时选项只有 ${scene.options.length} 个（应为 4）`);
      }
      scene.cond = m[1].trim();
      scene.effect = m[2].trim();
    } else if (scene && scene.options.length === 0 && scene.cond === null) {
      scene.bodyLines.push(line);
    } else if (!proto && prototypes.length === 0) {
      // 文件头口径说明（# 标题与首个 ## 之间），非玩家文本，忽略
    } else {
      errors.push(`${where(ln)}: 无法归类的行: ${line.slice(0, 60)}`);
    }
  });
  finishProto(lines.length);

  if (prototypes.length !== slots.length) {
    errors.push(`${spec.file}: 原型数应为 ${slots.length}，实际 ${prototypes.length}`);
  }
  return {
    lineId: spec.lineId,
    prototypes: prototypes.map((p) => ({
      key: p.slot.key, name: p.name, band: p.slot.band, role: p.slot.role, scenes: p.scenes,
    })),
  };
}

function main() {
  const errors = [];

  // 目录里不许有未登记的 .md（防漏建/误建）
  /* state-*.md 是状态件源稿，归 build-state.js 建库，不在本清单。 */
  const onDisk = fs.readdirSync(SRC_DIR)
    .filter((f) => f.endsWith('.md') && !f.startsWith('state-')).sort();
  const known = FILES.map((s) => s.file).sort();
  if (JSON.stringify(onDisk) !== JSON.stringify(known)) {
    errors.push(`.md 文件清单与登记不符: 磁盘=${onDisk.join(',')} 登记=${known.join(',')}`);
  }

  const parsed = new Map(); // lineId -> {prototypes}
  let totalScenes = 0;
  for (const spec of FILES) {
    const result = parseFile(spec, errors);
    parsed.set(spec.lineId, result);
    totalScenes += result.prototypes.reduce((n, p) => n + p.scenes.length, 0);
  }
  const expectTotal = FILES.reduce(
    (n, s) => n + slotsFor(s).reduce((m, slot) => m + slot.scenesPer, 0), 0);
  if (totalScenes !== expectTotal) {
    errors.push(`总件数应为 ${expectTotal}，实际 ${totalScenes}`);
  }

  if (errors.length) {
    console.error(`build-v2 校验失败（${errors.length} 处），未写任何文件：`);
    errors.forEach((e) => console.error('  - ' + e));
    process.exit(1);
  }

  const groups = ['gov', 'gov2', 'party', 'party2', 'organ', 'local', 'shared'];
  for (const group of groups) {
    const specs = FILES.filter((s) => s.group === group);
    const protoCount = specs.reduce((n, s) => n + parsed.get(s.lineId).prototypes.length, 0);
    const sceneCount = specs.reduce(
      (n, s) => n + parsed.get(s.lineId).prototypes.reduce((m, p) => m + p.scenes.length, 0), 0);
    const out = [];
    out.push(`/* L5-content/scene-v2-${group}.js 由 _dev/scene-lib-v2/build-v2.js`);
    out.push(` * 从 _dev/scene-lib-v2/{${specs.map((s) => s.file.replace(/\.md$/, '')).join(',')}}.md 生成，勿手改。`);
    out.push(' * ST.content.sceneV2[lineId].prototypes[].scenes[] =');
    out.push(' * [标题,正文,[[选项,回执]×4],条件,效应]，占位符 {人名}{地名}{数字} 运行时换。');
    out.push(` * 本文件：${specs.length} ${group === 'local' ? '座位池' : '线'} ${protoCount} 原型 ${sceneCount} 件。 */`);
    out.push('(function (ST) {');
    out.push("  'use strict';");
    out.push('  var C = ST.content = ST.content || {};');
    out.push('  var V2 = C.sceneV2 = C.sceneV2 || {};');
    for (const spec of specs) {
      const { prototypes } = parsed.get(spec.lineId);
      out.push(`  V2[${JSON.stringify(spec.lineId)}] = { prototypes: [`);
      for (const p of prototypes) {
        out.push(`    { key: ${JSON.stringify(p.key)}, name: ${JSON.stringify(p.name)}, band: ${JSON.stringify(p.band)}, role: ${JSON.stringify(p.role)}, scenes: [`);
        for (const s of p.scenes) out.push(`      ${JSON.stringify(s)},`);
        out.push('    ] },');
      }
      out.push('  ] };');
    }
    out.push("})(typeof window !== 'undefined'");
    out.push('  ? (window.ST = window.ST || {})');
    out.push('  : (global.ST = global.ST || {}));');
    out.push('');
    const outPath = path.join(OUT_DIR, `scene-v2-${group}.js`);
    fs.writeFileSync(outPath, out.join('\n'), 'utf8');
    console.log(`scene-v2-${group}.js: ${specs.length} ${group === 'local' ? '座位池' : '线'} ${protoCount} 原型 ${sceneCount} 件 ${fs.statSync(outPath).size} 字节`);
  }
  console.log(`合计：${FILES.length} 文件 ${totalScenes} 件，校验全部通过。`);
}

main();
