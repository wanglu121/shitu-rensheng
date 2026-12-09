'use strict';
/* 从真实系统职务及机关目录取岗位，避免把政法、党委等机关伪装成政府部门。 */
module.exports = function (ST) {
  const { inst:I,postpath:PP } = ST.svc, C = ST.cfg.posts;
  const base = ST.rt.engine.newRun(78190);
  ST.svc.entry.accept(base);
  const seats = new Map(), bands = ['town','county','city','province','central'];
  function add(s) {
    const key = [s.post.band,I.lineOf(s),I.roleOf(s),I.seatOf(s),ST.svc.office.describe(s).unitSupport].join('/');
    if (!seats.has(key)) seats.set(key,s);
  }
  for (const band of bands) for (let lv=0;lv<=13;lv++) for (const entry of C.sysPosts(band,lv)) {
    const s=JSON.parse(JSON.stringify(base)); s.lv=lv;
    s.post=PP.sysCandidate(s,ST.svc.rng.at(81,'authored-seat'),{band,lv,entry});
    if(s.post)add(s);
  }
  for (const band of bands.slice(1)) for (const dept of ST.cfg.institutions.pool(band,true))
    for (const kind of ['staff','inner','deputy','exec','chief']) {
      if (ST.cfg.institutions.chiefOnly(dept)&&kind!=='chief') continue;
      const grade=C.gradeOf({band,kind,sys:'gov',deptName:dept,org:{top:dept}});
      const lv=kind==='staff'?1:kind==='inner'?3:grade?grade.careerLv:
        C.GRADE_SPEC.BAND_LEAD[band]-(kind==='chief'?2:3);
      const s=JSON.parse(JSON.stringify(base)); s.lv=lv;
      s.post=PP.candidate(s,ST.svc.rng.at(81,'dept-seat'),{band,lv,sys:'gov',kind,dept,
        title:kind==='staff'?'科员':kind==='inner'?'科长':kind==='chief'?'主任':
          kind==='exec'?'常务副主任':'副主任'});
      s.post.org={top:dept,mid:kind==='inner'?'业务科':'',sec:'',sub:''};
      s.post.deptName=dept;
      add(s);
    }
  // 财政机关的机关人事与办公室属于共用内务岗位；保留真实所属机关。
  for (const band of bands.slice(1)) for (const kind of ['staff','inner']) for (const unit of ['personnel','office']) {
    const s=JSON.parse(JSON.stringify([...seats.values()].find(s=>s.post.band===band&&I.lineOf(s)==='fin')));
    s.lv=s.post.lv=kind==='staff'?1:3;s.post.kind=kind;
    s.post.title=kind==='staff'?'科员':band==='central'?'处长':band==='province'?'处长':'科长';
    s.post.org.mid=unit==='office'?'办公室':band==='central'?'人事司':band==='province'?'人事处':'人事科';
    add(s);
  }
  return seats;
};
