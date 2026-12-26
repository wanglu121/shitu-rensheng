'use strict';
/* 全座位重复率模拟（2026-12-25 wang：所有条线/乡镇/中央/各级
 * 系统班子都验，高的压）。真实 buildAgenda 逐月抽件、全结案。
 * 覆盖：35条线×县市省中央×经办/内设/副职/正职（烟草电网无
 * 经办内设）、乡镇/街道科员+各办中心负责人+委员会各角色、
 * 县/市/省班子各角色、中央主席/总理/副总理四分口/政务委员
 * 两席、高配三席。口径同 repeat-sim.js：重复率=1-唯一/总抽，
 * 全口径含状态件（seedId 计），另报状态件实体区分唯一。
 * 用法：node _dev/repeat-sim-all.js [月数] [过滤子串]
 * 输出按全重复率降序，末尾汇总分档计数。 */
const loaded = require(__dirname + '/_loadbrowser')({ skipBoot: true });
const ST = loaded.ST, MC = ST.svc.matterCore, E = ST.rt.engine;
const MONTHS = Number(process.argv[2]) || 36;
const FILTER = process.argv[3] || '';

const LINES = [
  // [line, 部门关键词名, sys, 是否旧16线]
  ['mca','民政局','gov',1],['fin','财政局','gov',1],['housing','住房和城乡建设局','gov',1],
  ['edu','教育体育局','gov',1],['health','卫生健康委员会','gov',1],['hrss','人力资源和社会保障局','gov',1],
  ['dev','发展改革委员会','gov',1],['tech','技术发展局','gov',1],['natres','自然资源局','gov',1],
  ['transport','交通运输局','gov',1],['agri','农业农村局','gov',1],['water','水利局','gov',1],
  ['mee','生态环境局','gov',1],['culture','文化和旅游局','gov',1],['mem','应急管理局','gov',1],
  ['justice','司法局','gov',1],
  ['govOffice','人民政府办公室','gov',0],['data','数据统计局','gov',0],
  ['fsr','金融资产管理局','gov',0],['pub','公安局','gov',0],['audit','审计局','gov',0],
  ['tax','税务局','gov',0],['tobacco','烟草专卖局','gov',0],['power','电力公司','gov',0],
  ['org','组织部','party',0],['prop','宣传部','party',0],['united','统战部','party',0],
  ['polaff','政法委员会','party',0],['office','委员会办公室','party',0],
  ['policy','政策研究室','party',0],['cyber','网信办公室','party',0],
  ['superv','纪委','disc',0],['court','人民法院','court',0],
  ['proc','人民检察院','procuratorate',0],['npc','民大常委会','peoplecongress',0],
];
const BANDS = [['county','青山县'],['city','临湖市'],['province','青山省'],['central','中央']];
const ROLES = [
  ['staff','staff','staff',{county:'科员',city:'科员',province:'科员',central:'科员'}],
  ['inner','inner','inner',{county:'股长',city:'科长',province:'处长',central:'司长'}],
  ['deputy','deputy','department',{county:'副局长',city:'副局长',province:'副厅长',central:'副部长'}],
  ['chief','chief','department',{county:'局长',city:'局长',province:'厅长',central:'部长'}],
];

function simCore(name, s, core, profile, months) {
  const proto = MC.scenePrototypeFor(profile);
  const poolSize = proto ? proto.scenes.length : 0;
  const seen = new Map(); let total = 0, firstRepeat = null;
  const seenAll = new Map(); let totalAll = 0, stateTotal = 0;
  const stateEnt = new Set(); const channels = {};
  for (let m = 1; m <= months; m++) {
    core.month = m;
    s.date = { y: 1 + Math.floor((m - 1) / 12), m: ((m - 1) % 12) + 1 };
    core.supplyKey = null;
    let agenda = [];
    try { agenda = MC.buildAgenda(core, s) || []; } catch (e) {
      return { name, poolSize, error: 'month' + m + ' ' + e.message };
    }
    agenda.forEach(matter => {
      if (!MC.isMeetingMatter(matter) && !matter.required &&
          matter.createdMonth === m && matter.seedId) {
        totalAll++;
        seenAll.set(matter.seedId, (seenAll.get(matter.seedId) || 0) + 1);
        channels[matter.channel] = (channels[matter.channel] || 0) + 1;
        if (matter.channel === 'state-slot') {
          stateTotal++;
          stateEnt.add(matter.seedId + '|' +
            (matter.stateSlot && matter.stateSlot.entityId));
        }
      }
      if (matter.channel === 'scene-lib' && matter.createdMonth === m) {
        total++;
        if (seen.has(matter.seedId) && firstRepeat === null) firstRepeat = m;
        seen.set(matter.seedId, (seen.get(matter.seedId) || 0) + 1);
      }
      if (!matter.choice) matter.choice = {
        label: (MC.optionsForMatter(matter)[0] || {}).label || '按定案办理',
        month: m };
      if (matter.org && core.org)
        core.org.nextDueMonth = Math.max(core.org.nextDueMonth || 0, m + 9);
      matter.status = 'closed';
    });
  }
  const maxSeen = Math.max(0, ...seen.values());
  return { name, poolSize, total, uniq: seen.size,
    sceneRepeat: total ? 1 - seen.size / total : 0,
    totalAll, uniqAll: seenAll.size,
    repeatAll: totalAll ? 1 - seenAll.size / totalAll : 0,
    stateTotal, stateEnt: stateEnt.size, firstRepeat, maxSeen, channels };
}

function simSynthetic(name, profileInput, title, months) {
  const core = MC.init({});
  core.seed = 42; core.playerName = '测试玩家'; core.month = 1;
  const profile = MC.seatProfileFor(profileInput);
  if (!profile) return { name, error: 'no profile' };
  core.seatProfile = profile; core.seatProfileId = profile.id;
  const s = { seed: 42, name: '测试玩家', date: { y: 1, m: 1 }, lv: 6,
    post: { band: profile.band, place: '青山县',
      deptName: profile.deptName || '青山县委', title, kind: profile.kind },
    core2: core,
    panels: { gdp: 200, budget: 24, pop: 50, env: 60, debt: 30,
      land: 20000, income: 3, landPrice: 18, finCost: 4.5 }, attrs: {} };
  if (MC.ensureTeam) { try { MC.ensureTeam(core, profile); } catch (e) {} }
  return simCore(name, s, core, profile, months);
}

function P(band, sys, kind, title, top, extra) {
  return Object.assign({ band, sys, kind, title,
    org: { top, mid: '', sec: '', sub: '' },
    prov: '青山省', city: '临湖市', county: '青山县', town: '望岳镇' },
    extra || {});
}
let seedSeq = 9000;
function simPost(name, post, lv, months) {
  const s = E.newRun(seedSeq += 137);
  ST.svc.entry.accept(s);
  s.post = post; s.lv = lv;
  if (ST.svc.office.recordPost) ST.svc.office.recordPost(s, true);
  s.core2.matters = []; s.core2.agenda = null; s.core2.supplyKey = null;
  s.core2.projects = [];
  const profile = MC.profileForState(s);
  return simCore(name, s, s.core2, profile, months);
}

const results = [];
function add(r) { if (!FILTER || r.name.includes(FILTER)) results.push(r); }

/* 条线座位：中央任期60月，其余36月（MONTHS为上限口径时中央取60） */
for (const [line, dept, sys] of LINES) {
  for (const [band, place] of BANDS) {
    for (const [role, kind, scope, titles] of ROLES) {
      if ((line === 'tobacco' || line === 'power') &&
          (role === 'staff' || role === 'inner')) continue;
      const name = `线:${line}/${band}/${role}`;
      if (FILTER && !name.includes(FILTER)) continue;
      const months = band === 'central' ? Math.max(MONTHS, 60) : MONTHS;
      add(simSynthetic(name,
        { line, band, kind, scope, sys, title: titles[band],
          deptName: place + dept }, titles[band], months));
    }
  }
}

/* 乡镇/街道 */
const TOWN = [
  ['乡镇科员', P('town','gov','staff','科员','望岳镇人民政府',
    { platform:'township', org:{top:'望岳镇人民政府',mid:'社会事务办公室',sec:'',sub:''} }), 0],
  ['乡镇各办中心主任', P('town','gov','inner','主任','望岳镇人民政府',
    { platform:'township', org:{top:'望岳镇人民政府',mid:'社会事务办公室',sec:'',sub:''} }), 2],
  ['镇书记', P('town','party','chief','书记','望岳镇委员会',{platform:'township'}), 4],
  ['镇长', P('town','gov','chief','镇长','望岳镇人民政府',{platform:'township'}), 4],
  ['镇专职副书记', P('town','party','deputy','副书记','望岳镇委员会',
    { platform:'township', hats:['政法委员'] }), 3],
  ['副镇长(经济农业)', P('town','gov','deputy','副镇长','望岳镇人民政府',
    { platform:'township', hats:['委员会委员'], areas:['经济发展办公室','农业农村'] }), 3],
  ['副镇长(社会平安)', P('town','gov','deputy','副镇长','望岳镇人民政府',
    { platform:'township', hats:['委员会委员'], areas:['社会事务办公室','平安建设'] }), 3],
  ['镇组织委员', P('town','party','deputy','组织委员','望岳镇委员会',
    { platform:'township', hats:['宣传委员'] }), 3],
  ['镇统战委员', P('town','party','deputy','统战委员','望岳镇委员会',
    { platform:'township', hats:['武装部长'] }), 3],
  ['镇纪委书记', P('town','disc','chief','纪委书记','望岳镇纪委',
    { platform:'township', hats:['委员会委员'] }), 3],
  ['镇派出所所长', P('town','police','chief','所长','望岳镇派出所',
    { platform:'township', hats:['委员会委员'] }), 3],
  ['街道科员', P('county','gov','staff','科员','望岳街道办事处',
    { org:{top:'望岳街道办事处',mid:'社会事务办公室',sec:'',sub:''} }), 0],
  ['街道各办中心主任', P('county','gov','inner','主任','望岳街道办事处',
    { org:{top:'望岳街道办事处',mid:'城市管理办公室',sec:'',sub:''} }), 2],
  ['街道工委书记', P('county','party','chief','工委书记','望岳街道工委会',
    { hats:['民大工委主任'] }), 4],
  ['街道主任', P('county','gov','chief','办事处主任','望岳街道办事处',
    { hats:['工委副书记'] }), 4],
  ['街道专职副书记', P('county','party','deputy','工委副书记','望岳街道工委会',
    { hats:['政法委员'] }), 3],
  ['街道副主任(城管)', P('county','gov','deputy','办事处副主任','望岳街道办事处',
    { hats:['工委委员'], areas:['城市管理办公室'] }), 3],
  ['街道组织委员', P('county','party','deputy','组织委员','望岳街道工委会',
    { hats:['宣传委员'] }), 3],
  ['街道统战委员', P('county','party','deputy','统战委员','望岳街道工委会',
    { hats:['武装部长'] }), 3],
  ['街道纪工委书记', P('county','disc','chief','纪工委书记','望岳街道工委会纪工委',
    { hats:['工委委员'] }), 3],
  ['街道派出所所长', P('county','police','chief','所长','望岳街道派出所',
    { hats:['工委委员'] }), 3],
];
for (const [name, post, lv] of TOWN)
  if (!FILTER || name.includes(FILTER)) add(simPost(name, post, lv, MONTHS));

/* 县/市/省班子 */
function teamSeats(band, place, govHead, viceHead, lv) {
  const c = place + '委', g = place + '人民政府';
  return [
    [`${place}书记`, P(band,'party','chief','书记',c,{standing:true,hats:['民大常委会主任']}), lv],
    [`${place}${govHead}`, P(band,'gov','chief',govHead,g), lv],
    [`${place}专职副书记兼政法委书记`, P(band,'party','chief','书记',c+'政法委员会',
      { standing:true, hats:[place+'委副书记'] }), lv-1],
    [`${place}常务${viceHead}`, P(band,'gov','exec','常务'+viceHead,g,{standing:true}), lv-1],
    [`${place}${viceHead}(农业口)`, P(band,'gov','deputy',viceHead,g,
      { areas:['农业农村','水利'] }), lv-1],
    [`${place}${viceHead}(教卫口)`, P(band,'gov','deputy',viceHead,g,
      { areas:['教育','卫生健康'] }), lv-1],
    [`${place}公安${viceHead}`, P(band,'police','chief','局长',place+'公安局',
      { hats:[viceHead] }), lv-1],
    [`${place}组织部长`, P(band,'party','chief','部长',c+'组织部',{standing:true}), lv-1],
    [`${place}宣传部长`, P(band,'party','chief','部长',c+'宣传部',{standing:true}), lv-1],
    [`${place}统战部长`, P(band,'party','chief','部长',c+'统战部',{standing:true}), lv-1],
    [`${place}纪委书记`, P(band,'disc','chief','书记',place+'纪委',
      { standing:true, hats:['监察委员会主任'] }), lv-1],
    [`${place}两办主任(委员会办公室)`, P(band,'party','chief','主任',c+'办公室'), lv-2],
    [`${place}政府办公室主任`, P(band,'gov','chief','主任',g+'办公室'), lv-2],
  ];
}
for (const row of [].concat(
    teamSeats('county','青山县','县长','副县长',6),
    teamSeats('city','临湖市','市长','副市长',8),
    teamSeats('province','青山省','省长','副省长',10)))
  if (!FILTER || row[0].includes(FILTER)) add(simPost(row[0], row[1], row[2], MONTHS));

/* 中央（60月任期）+ 高配 */
const CENTRAL = [
  ['中央主席', P('central','party','chief','中央委员会主席','中央委员会',{standing:true}), 13],
  ['总理', P('central','gov','chief','总理','政务院',{standing:true,hats:['政议局常委']}), 12],
  ['副总理(发改财政金融)', P('central','gov','deputy','副总理','政务院',
    { standing:true, hats:['政议局委员'], areas:['发展改革','财政金融'] }), 11],
  ['副总理(工信科技能源)', P('central','gov','deputy','副总理','政务院',
    { standing:true, hats:['政议局委员'], areas:['工业','科技','能源','数据'] }), 11],
  ['副总理(农业水利生态)', P('central','gov','deputy','副总理','政务院',
    { standing:true, hats:['政议局委员'], areas:['农业','水利','自然资源','生态'] }), 11],
  ['副总理(教科文卫)', P('central','gov','deputy','副总理','政务院',
    { standing:true, hats:['政议局委员'], areas:['教育','文化','卫生','人力','民政'] }), 11],
  ['政务委员兼公安部长', P('central','police','chief','公安部部长','公安部',
    { hats:['政务委员','公安部组委会书记'] }), 11],
  ['政务委员兼政务院秘书长', P('central','gov','chief','政务院秘书长','政务院办公厅',
    { hats:['政务委员'] }), 11],
  ['高配市委常委兼县委书记', P('city','party','chief','书记','青山县委',
    { standing:true, highConfig:{localBand:'county',seat:'standing'} }), 7],
  ['高配副市长兼县委书记', P('city','gov','deputy','副市长','临湖市人民政府',
    { highConfig:{localBand:'county',seat:'deputy'} }), 7],
  ['临江省委书记', P('province','party','chief','书记','临江省委',
    { prov:'临江省', standing:true, hats:['政议局委员','省民大常委会主任'] }), 11],
];
for (const [name, post, lv] of CENTRAL)
  if (!FILTER || name.includes(FILTER))
    add(simPost(name, post, lv, Math.max(MONTHS, 60)));

results.sort((a,b) => (b.repeatAll||0) - (a.repeatAll||0));
console.log(`全座位重复率 ${MONTHS}月口径（中央60月）共${results.length}座位，按全重复率降序`);
for (const r of results) {
  if (r.error) { console.log(r.name, 'ERR', r.error); continue; }
  console.log([r.name, '池'+r.poolSize,
    '场景'+r.total+'唯一'+r.uniq+'重复'+(r.sceneRepeat*100).toFixed(1)+'%',
    '全'+r.totalAll+'唯一'+r.uniqAll+'全重复'+(r.repeatAll*100).toFixed(1)+'%',
    '状态'+r.stateTotal+'(实体'+r.stateEnt+')',
    '首复月'+(r.firstRepeat||'无'), '同件最多'+r.maxSeen+'次',
    Object.entries(r.channels).map(([k,v])=>k+':'+v).join(',')].join(' | '));
}
const ok = results.filter(r => !r.error);
const bands = [[0.5,'≥50%'],[0.4,'40-50%'],[0.3,'30-40%'],[0.2,'20-30%'],[0,'<20%']];
console.log('汇总', ok.length, '座位',
  bands.map(([t,label],i) => label+':'+ok.filter(r =>
    r.repeatAll >= t && (i===0 || r.repeatAll < bands[i-1][0])).length).join(' '));
