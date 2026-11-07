var path=require('path');
var FILES=['L0-config/index','L0-config/ranks','L0-config/panel','L0-config/settle','L0-config/score','L0-config/scale','L0-config/slot','L0-config/matrix','L0-config/chain','L0-config/move','L0-config/powers','L0-config/perf','L0-config/salary','L0-config/doc','L0-config/econ','L0-config/ending','L0-config/asset','L0-config/expense','L2-services/rng','L2-services/template','L2-services/instantiate','L2-services/pool','L2-services/generate','L2-services/project','L2-services/apply','L2-services/panel','L1-model/state','L5-content/names','L5-content/lines/index','L5-content/lines/gov','L2-services/perf','L2-services/promote','L2-services/punish','L2-services/salary','L3-runtime/engine','L2-services/family','L2-services/asset','L2-services/expense'];
FILES.forEach(f=>require(path.join(__dirname,'..',f+'.js')));
var ST=global.ST,X=ST.svc.expense,A=ST.svc.asset,E=ST.rt.engine,SAL=ST.svc.salary;
var N=40, stat={money:0,peak:0,shorts:0,months:0,kids:0,married:0,rent:0,house:0,lv:0,minMoney:1e9};
for(var i=0;i<N;i++){
  var s=E.newRun(900000+i);
  var shortM=0, mo=0;
  for(var k=0;k<360 && !s.over;k++){
    var r=E.nextMonth(s); mo++;
    if(String(r.log.join('')).indexOf('差')>=0) shortM++;
    if(k%6===0){ // 空闲时尝试买房（全款或按揭）
      if(!A.init(s).house){
        var q=A.canBuy(s,'house','flat_old',10);
        if(q.ok) A.buy(s,'house','flat_old',10);
      }
    }
    if(s.money<stat.minMoney) stat.minMoney=s.money;
  }
  stat.money+=s.money; stat.months+=mo; stat.shorts+=shortM; stat.lv+=s.lv;
  if(s.family&&s.family.married) stat.married++;
  if(s.family&&s.family.kids) stat.kids+=s.family.kids;
  if(s.money>stat.peak) stat.peak=s.money;
}
console.log('局数',N);
console.log('平均终局存款', Math.round(stat.money/N), '元 / 峰值', stat.peak);
console.log('平均寿命月数', Math.round(stat.months/N), '/ 入不敷出月占比', (stat.shorts/stat.months*100).toFixed(1)+'%');
console.log('平均职级 lv', (stat.lv/N).toFixed(2), '/ 已婚局', stat.married, '/ 平均孩子数', (stat.kids/N).toFixed(2));
console.log('全程最低现金', stat.minMoney);
