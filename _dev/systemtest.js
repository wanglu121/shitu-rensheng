'use strict';
var path=require('path');var ROOT=path.resolve(__dirname,'..');global.window=global;
/* 2026-12-23：settle/scale/slot/matrix/chain/perf/doc 随旧供给引擎退役，
 * 只列现存配置；少一个文件这条测试直接崩，不会静默跳过。 */
['index','ranks','panel','score','posts','move','powers','salary','econ','ending',
 'deptprofiles','expense','institutions','institution-data'].forEach(function(n){require(path.join(ROOT,'L0-config',n+'.js'));});
['L1-model/state.js','L2-services/rng.js','L5-content/names.js','L5-content/orgs.js','L2-services/postpath.js','L2-services/offers.js','L2-services/appoint.js'].forEach(function(f){require(path.join(ROOT,f));});
var ST=global.ST,AP=ST.svc.appoint,D=ST.cfg.deptprofiles,P=ST.cfg.posts;
var bad=[], n=0, sysCount={};
function note(m,c){ if(bad.length<50) bad.push(m+'  ← '+c); }
var BANDS=['town','county','city','province','central'];
var LV={town:[0,2,3],county:[0,2,3,4,5],city:[0,3,4,5,6],province:[0,3,5,6,7,8],central:[0,5,7,9,10]};
D.LINES.forEach(function(L){
  var deptBase=L.depts[0];
  BANDS.forEach(function(band){
    (LV[band]||[]).forEach(function(lv){
      var title=(P.TITLE[band]||[])[lv]; if(!title) return;
      var kind=(lv<=1)?'staff':(/^副/.test(title)?'deputy':'chief');
      var s=ST.model.create(7,{}); s.name='测试员'; s.lv=lv;
      s.post={band:band,prov:'北原省',city:'潮阳市',county:'随云县',town:'云溪镇',title:title,kind:kind,
        deptName:deptBase,org:{band:band,deptName:deptBase,top:deptBase}};
      var c={kind:kind,lv:lv,title:title,display:title,band:band,deptName:deptBase,
        prov:'北原省',city:'潮阳市',county:'随云县',town:'云溪镇',org:{top:deptBase}};
      var sys=P.postSys(c); sysCount[sys]=(sysCount[sys]||0)+1;
      var pack;
      try{ pack=AP.appointPack(s,c,'promote'); }catch(e){ note('抛异常 '+e.message, deptBase+'|'+title+'|'+band); return; }
      n+=pack.files.length;
      var types=pack.files.map(function(f){return f.type;}).join('+');
      if(sys==='party'&&/(^|\+)(C|B1|B2)(\+|$)/.test(types)) note('党委走了政府/人大 '+types, deptBase+'|'+title+'|'+band);
      if(sys==='party'&&pack.board) note('党委发了党组文书', deptBase+'|'+title);
      if(sys==='peoplecongress'&&/(^|\+)C(\+|$)/.test(types)) note('人大走了政府 '+types, deptBase+'|'+title);
      if(sys==='supervisory'&&pack.board) note('监察委员会发了党组文书', deptBase+'|'+title);
      pack.files.forEach(function(f){
        var t=f.org+'|'+f.docTitle+'|'+f.body;
        if(/人民法院法院|人民检察院检察院|委员会委员会|政府政府/.test(t)) note('机关名重复', t.slice(0,80));
        if(/undefined|null|NaN/.test(t)) note('空值', t.slice(0,80));
        if(/任(本|该)[^。]{0,4}(书记|局长|厅长|部长|主任)/.test(t)) note('占位机关名', t.slice(0,80));
        if(!f.body||f.body.length<8) note('正文过短', t.slice(0,40));
      });
    });
  });
});
console.log('覆盖条线:', D.LINES.length, '文件数:', n);
console.log('系统分布:', JSON.stringify(sysCount));
console.log('问题数:', bad.length);
bad.slice(0,20).forEach(function(b){console.log('  ✗ '+b);});
