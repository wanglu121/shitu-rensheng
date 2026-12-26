'use strict';
/* 真机关、真职务、真业务科室；不靠改 deptName 留下旧 org/line。 */
module.exports = function (ST) {
  const E = ST.rt.engine, PP = ST.svc.postpath;
  const base = E.newRun(61120);
  ST.svc.entry.accept(base);
  return function make(line = 'fin', role = 'D', seed = 61120, band) {
    const s = JSON.parse(JSON.stringify(base));
    s.seed = seed;
    band = band || (line === 'gov' || line === 'party-lead' ? 'county' : 'city');
    const departments = { fin: '财政局', dev: '发展改革局', agri: '农业农村局', audit: '审计局',
      culture: '文化旅游局', pub: '公安局', org: '市委组织部', npc: '民众代表大会常务委员会',
      court: '人民法院', proc: '人民检察院', superv: '监察委员会', edu: '教育局',
      health: '卫生健康局', housing: '住房建设局', transport: '交通运输局',
      natres: '自然资源局', united: '市委统一战线工作部', tax: '税务局' };
    const system = line === 'party-lead' || line === 'org' || line === 'united' ? 'party' :
      line === 'npc' ? 'peoplecongress' : line === 'court' ? 'court' :
        line === 'proc' ? 'procuratorate' : line === 'superv' ? 'supervisory' : 'gov';
    const kind = { C: 'staff', I: 'inner', D: 'deputy', E: 'exec', M: 'chief', P: 'chair' }[role];
    let lv = role === 'C' ? 1 : role === 'I' ? 3 : role === 'M' ? 5 : 4;
    let title = role === 'C' ? '科员' : role === 'I' ? '科长' : role === 'M' ? '局长' : '副局长';
    let dept = ST.cfg.institutions.nameOf(line,band) || departments[line] || departments.fin;
    if (line === 'gov') {
      dept = '人民政府';
      title = role === 'M' ? '县长' : role === 'E' ? '常务副县长' : role === 'D' ? '副县长' : role === 'I' ? '股长' : '科员';
      lv = role === 'M' ? 6 : role === 'D' || role === 'E' ? 5 : role === 'I' ? 2 : 1;
    } else if (line === 'transport') {
      if (role === 'D') lv = 5;
    } else if (line === 'party-lead') {
      dept = ST.cfg.posts.cmtLabel(band); title = role === 'M' || role === 'P' ? '书记' : '副书记';
      lv = role === 'M' || role === 'P' ? 6 : 5;
    } else if (line === 'org' || line === 'united') {
      title = role === 'M' ? '部长' : role === 'C' ? '科员' : '副部长';
      if (role === 'M') lv = band === 'city' ? 7 : 6;
    } else if (['npc', 'court', 'proc', 'superv'].includes(line) && role !== 'C' && role !== 'I') {
      title = (role === 'M' ? '' : role === 'E' ? '常务副' : '副') +
        ({ npc: '主任', court: '院长', proc: '检察长', superv: '主任' })[line];
      lv = role === 'M' ? 6 : 5;
    } else if (line === 'pub' && role === 'E') {
      title = '常务副局长'; lv = 5;
    }
    s.lv = lv;
    s.post = PP.candidate(s, ST.svc.rng.at(seed, 'office-fixture'), { band, lv, kind,
      title, sys: system, dept, standing: line === 'org' && role === 'M' });
    s.post.org = { top: dept, mid: role === 'C' || role === 'I' ? '业务科' : '', sec: '', sub: '' };
    s.post.deptName = dept; s.post.line = line; s.post.lv = lv;
    s.pendingOffer = null; s.monthEvents = null; s.pool = [];
    return s;
  };
};
