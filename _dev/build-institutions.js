/* Emit the browser data mirror of DESIGN-FOUNDATION F8.1/F9/F10/F11. */
'use strict';
const fs = require('fs');
const path = require('path');
const doc = fs.readFileSync(path.join(__dirname, '../DESIGN-FOUNDATION.md'), 'utf8');
/* fields 原在 refactor-config/fields.json（2026-12-20 死文件批次删除该目录），
 * 内联于此保住生成器；内容与 DESIGN-FOUNDATION F8.1 镜像一致。 */
const fields = {
  "_meta": {
    "purpose": "重构设定：领域字典与映射，供事件生成按部门/条线反查领域→分管副职",
    "source": "DESIGN-FOUNDATION.md F8.1（文档表格为准，此 JSON 为机器可读镜像）",
    "date": "2026-11-26",
    "branch": "refactor/m0（不同步原分支）",
    "rules": [
      "一领域对应多部门，一部门只属一个领域（避免事件归属歧义）",
      "法检监为独立系统口，不进政府副职分工",
      "事件生成：事件部门/条线 → 反查领域 → 分管该领域的副职为 D 角色（分管副职）"
    ]
  },
  "fields": [
    {
      "id": "综合政务",
      "depts": [
        "政府办公室",
        "信访",
        "机关事务",
        "审计局"
      ],
      "note": "审计为协助性质，归此领域"
    },
    {
      "id": "发展改革",
      "depts": [
        "发改委"
      ],
      "note": "含商务、市监并入职能（F6.2）"
    },
    {
      "id": "财政金融",
      "depts": [
        "财政局",
        "数统局",
        "金融资产局",
        "税务局"
      ],
      "note": "金融资产局地方仅国资职能（F2 裁定）"
    },
    {
      "id": "人力资源",
      "depts": [
        "人社局"
      ]
    },
    {
      "id": "自然资源城建",
      "depts": [
        "自然资源局",
        "住建局"
      ]
    },
    {
      "id": "生态环境",
      "depts": [
        "生态环境局"
      ]
    },
    {
      "id": "交通运输",
      "depts": [
        "交通运输局"
      ]
    },
    {
      "id": "应急管理",
      "depts": [
        "应急管理局"
      ]
    },
    {
      "id": "政法公安",
      "depts": [
        "公安局",
        "司法局"
      ]
    },
    {
      "id": "农业农村",
      "depts": [
        "农业农村局",
        "水利局",
        "烟草"
      ],
      "note": "烟草为联系单位，归此领域"
    },
    {
      "id": "教科文卫",
      "depts": [
        "教体局",
        "技术发展部",
        "文旅局",
        "卫健委"
      ]
    },
    {
      "id": "民政",
      "depts": [
        "民政局"
      ]
    }
  ],
  "assignments": {
    "_note": "副职→领域（概括）。人数为惯例可改，非固定编制。事件按反查到的领域命中分管副职。",
    "county": {
      "常务副县长": [
        "综合政务",
        "发展改革",
        "财政金融",
        "人力资源",
        "自然资源城建",
        "应急管理"
      ],
      "分管重要领域副县长": [
        "自然资源城建",
        "生态环境",
        "交通运输"
      ],
      "公安副县长": [
        "政法公安"
      ],
      "分管农业农村副县长": [
        "农业农村"
      ],
      "分管文教卫副县长": [
        "教科文卫",
        "民政"
      ]
    },
    "city": {
      "常务副市长": [
        "综合政务",
        "发展改革",
        "财政金融",
        "人力资源",
        "应急管理"
      ],
      "城建交通副市长": [
        "自然资源城建",
        "生态环境",
        "交通运输"
      ],
      "农业民政副市长": [
        "农业农村",
        "民政"
      ],
      "教科文卫副市长": [
        "教科文卫"
      ],
      "公安副市长": [
        "政法公安"
      ],
      "工业商贸副市长": [
        "发展改革",
        "财政金融"
      ]
    },
    "province": {
      "常务副省长": [
        "综合政务",
        "发展改革",
        "财政金融",
        "人力资源",
        "应急管理"
      ],
      "科教文卫副省长": [
        "教科文卫"
      ],
      "政法副省长": [
        "政法公安"
      ],
      "财经商贸副省长": [
        "财政金融",
        "发展改革"
      ],
      "涉农副省长": [
        "农业农村"
      ],
      "交通工业副省长": [
        "交通运输",
        "生态环境",
        "自然资源城建"
      ]
    }
  },
  "deptToField": {
    "_note": "反查表：部门名 → 领域 id（由 fields[].depts 展开，机器生成时校验一致性）",
    "政府办公室": "综合政务",
    "信访": "综合政务",
    "机关事务": "综合政务",
    "审计局": "综合政务",
    "发改委": "发展改革",
    "财政局": "财政金融",
    "数统局": "财政金融",
    "金融资产局": "财政金融",
    "税务局": "财政金融",
    "人社局": "人力资源",
    "自然资源局": "自然资源城建",
    "住建局": "自然资源城建",
    "生态环境局": "生态环境",
    "交通运输局": "交通运输",
    "应急管理局": "应急管理",
    "公安局": "政法公安",
    "司法局": "政法公安",
    "农业农村局": "农业农村",
    "水利局": "农业农村",
    "烟草": "农业农村",
    "教体局": "教科文卫",
    "技术发展部": "教科文卫",
    "文旅局": "教科文卫",
    "卫健委": "教科文卫",
    "民政局": "民政"
  }
};
const between = (a, b) => doc.slice(doc.indexOf(a), doc.indexOf(b, doc.indexOf(a) + a.length));
const clean = s => s.replace(/〔[^〕]*〕/g, '').trim();
const names = {
  '政府办公室': 'govOffice', '政府办公厅': 'govOffice', '政务院办公厅': 'govOffice',
  '发改委': 'dev', '卫健委': 'health', '数统局': 'data', '数据统计局': 'data',
  '金融资产监督管理局': 'fsr', '金融资产监督管理委员会': 'fsr',
  '教体局': 'edu', '教工委（教体厅）': 'edu', '教育和体育工作委员会': 'edu',
  '技术发展局': 'tech', '技术发展厅': 'tech', '技术发展部': 'tech',
  '县委办': 'office', '市委办': 'office', '省委办': 'office', '中央办公厅': 'office',
  '组织部': 'org', '中央组织部': 'org', '宣传部': 'prop', '中央宣传部': 'prop',
  '统战部': 'united', '中央统战部': 'united', '政法委': 'polaff', '中央政法委': 'polaff',
  '政策研究室': 'policy', '中央政研室': 'policy', '网信办': 'cyber', '中央网信办': 'cyber',
  '应急厅': 'mem', '审计署': 'audit', '税务总局': 'tax'
};
const stems = { 财政:'fin', 公安:'pub', 民政:'mca', 司法:'justice', 人社:'hrss',
  自然资源:'natres', 生态环境:'mee', 住建:'housing', 交通运输:'transport', 农业农村:'agri',
  水利:'water', 文旅:'culture', 应急管理:'mem', 审计:'audit', 税务:'tax' };
function key(s) { return names[s] || stems[s.replace(/[部厅局]$/, '')]; }
function flat(block) {
  const rows = {};
  for (const match of block.matchAll(/^\| ([^|]+?) \| ([^|]+?) \|/gm)) {
    const id = key(match[1]);
    if (id) rows[id] = Object.fromEntries(clean(match[2]).replace(/（下设：.*?）/g, '')
      .split('、').map(n => [n.trim(), null]));
  }
  return rows;
}
function nested(block, central) {
  const rows = {};
  let row, senior;
  for (const raw of block.split('\n')) {
    const line = clean(raw);
    const h = /^\*\*(.+?)\*\*（/.exec(line);
    if (h) {
      row = key(h[1]) ? (rows[key(h[1])] = {}) : null;
      senior = null;
      continue;
    }
    if (!row) continue;
    const special = /^- (老干部局)（/.exec(line);
    if (special) { senior = row[special[1]] = {}; continue; }
    const sub = /^(  )?- ([^：]+)：(.+)$/.exec((raw.startsWith('  ') ? '  ' : '') + line);
    if (!sub) continue;
    const [, indent, label, children] = sub;
    if (label.endsWith('〕')) continue; // A note split across two table rows in F10.
    if (indent && senior) senior[label] = children.split('·');
    else {
      senior = null;
      row[label.replace(/〔.*$/, '')] = central ? Object.fromEntries([...children.matchAll(/(?:^|、)([^（、]+)（([^）]+)）/g)]
        .map(m => [m[1], m[2].split('·')])) : children.split('·');
    }
  }
  return rows;
}
const county = flat(between('**（二）部门内设机构（股/室）名称', '### F9'));
const city = flat(between('**市直部门内设机构', '### F10'));
const province = nested(between('**省直部门内设机构', '### F11'), false);
const central = nested(between('**中央部门内设机构', '### 人事政治'), true);
// F1/F6.1 take precedence over the overseas headings in earlier working lists.
for (const [row, oldName, newName] of [
  [province.united, '港澳台海外统战处', '青年联络处'],
  [central.united, '港澳台海外统战局', '青年联络局']
]) {
  const children = row[oldName];
  if (!children) continue;
  delete row[oldName];
  row[newName] = Array.isArray(children) ? ['综合科', '青年联络科', '交流服务科'] :
    { 综合处: ['综合科','文秘科','档案科'], 青年联络处: ['联络科','交流科','活动科'],
      代表服务处: ['服务科','调研科','协调科'] };
}
// 出入境管理局的旧表残留现实地名科室，架空口径统一为境外科（F1 优先级同上）。
for (const [row, oldName, newName] of [
  [central.pub['出入境管理局']['公民出入境处'], '往来港澳台科', '往来境外科']
]) {
  const children = row;
  if (!Array.isArray(children)) continue;
  const idx = children.indexOf(oldName);
  if (idx < 0) continue;
  children[idx] = newName;
}
city.org['人才工作科'] = null;
province.org['老干部处'] = province.org['老干部处'].slice(0, 3);
central.edu = {
  高等教育司: { 综合处:['综合科','文秘科','档案科'], 高教管理处:['教学科','专业科','质量科'], 学生工作处:['学籍科','就业科','资助科'] },
  基础教育司: { 综合处:['综合科','文秘科','档案科'], 义务教育处:['招生科','均衡科','控辍科'], 学前教育处:['托幼科','质量科','师资科'] },
  职业与成人教育司: { 综合处:['综合科','文秘科','档案科'], 职业教育处:['专业科','实训科','校企科'], 继续教育处:['培训科','课程科','资历科'] },
  体育工作司: { 综合处:['综合科','文秘科','档案科'], 群众体育处:['设施科','健身科','指导科'], 青少年体育处:['训练科','赛事科','体质科'] },
  教师工作司: { 综合处:['综合科','文秘科','档案科'], 教师发展处:['培训科','校长科','师德科'], 师资管理处:['资格科','配置科','待遇科'] },
  教育督导司: { 综合处:['综合科','文秘科','档案科'], 督政处:['指标科','评估科','整改科'], 督学处:['教学科','安全科','申诉科'] }
};
// The three formal subordinate units are the selectable sections; service desks
// within the old-cadre bureau remain descriptive, rather than extra job slots.
central.org['老干部局'] = Object.fromEntries(Object.entries(central.org['老干部局']).slice(0, 3));
central.mca['社会救助司']['拥军优抚处'] = ['优待褒扬科', '移交安置科', '军休服务科'];
const data = { fields, units: { county, city, province, central } };
for (const band of Object.keys(data.units)) {
  const expected = { county:3, city:4, province:5, central:6 }[band];
  for (const [id, row] of Object.entries(data.units[band])) {
    if (Object.keys(row).length !== expected) throw new Error(`${band}/${id}: ${Object.keys(row)}`);
    for (const [name, children] of Object.entries(row)) {
      if (expected <= 4) continue;
      if (!children || Object.keys(children).length !== 3)
        throw new Error(`${band}/${id}/${name}: inner count`);
      if (band === 'central' && Object.values(children).some(c => c.length !== 3))
        throw new Error(`${band}/${id}/${name}: section count`);
    }
  }
}
const output = '/* Generated by node _dev/build-institutions.js from DESIGN-FOUNDATION. */\n' +
  '(function (ST) {\n  "use strict";\n  ST.cfg.institutionData = {\n    fields: ' + JSON.stringify(fields) + ',\n    units: {\n' +
  Object.entries(data.units).map(([band, rows]) => '      ' + band + ': {\n' +
    Object.entries(rows).map(([k,v]) => '        ' + JSON.stringify(k) + ': ' + JSON.stringify(v)).join(',\n') +
    '\n      }').join(',\n') +
  '\n    }\n  };\n})(typeof window !== "undefined" ? window.ST : global.ST);\n';
process.stdout.write(output);
