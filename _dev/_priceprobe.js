var path=require('path');var ROOT=path.resolve(__dirname,'..');global.window=global;
function load(r){require(path.join(ROOT,r));}
['index','ranks','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending','asset'].forEach(n=>load('L0-config/'+n+'.js'));
load('L1-model/state.js');load('L2-services/rng.js');load('L2-services/asset.js');
var ST=global.ST,A=ST.svc.asset,UB=ST.cfg.salary.unitBase,SC=ST.cfg.salary.salaryCoef;
['town','county','city','province','ministry'].forEach(function(b){
  ['T1','T2','T3'].forEach(function(t){
    var s={post:{band:b},pay:{region:t},date:{y:1,m:1},seed:1,money:1e7};
    var out=[];
    ['flat_old','flat_new','flat_big','villa'].forEach(function(k){out.push(A.priceWanOf(s,'house',A.defOf('house',k)));});
    var car=A.priceWanOf(s,'car',A.defOf('car','car_d'));
    var eff=UB[b]*(b==='ministry'?1:SC[t]);
    var cap=Math.round(eff*2.5*120/100)/100;
    console.log(b,t,'房',out.join('/'),'万 顶配车',car,'万 ｜月薪',eff,'封顶房',cap,'万');
  });
});
