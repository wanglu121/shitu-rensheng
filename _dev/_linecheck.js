var path=require('path'),ROOT=path.resolve(__dirname,'..');global.window=global;
function L(r){require(path.join(ROOT,r));}
['index','ranks','deptprofiles','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending'].forEach(function(n){L('L0-config/'+n+'.js');});
L('L1-model/state.js');
['rng','perf','punish','salary','promote'].forEach(function(n){L('L2-services/'+n+'.js');});
L('L5-content/names.js');
['template','instantiate','pool','generate'].forEach(function(n){L('L2-services/'+n+'.js');});
var P=global.ST.cfg.panel;
var cases=[['望江县人民政府','gov'],['澄江镇人民政府','gov'],['望江县人民政府办公室','gov'],['市人民政府政策研究室','gov'],
['县教育局','edu'],['市教育局','edu'],['县财政局','fin'],['省发展改革委员会','dev'],['县公安局','pub'],['市公安局','pub'],
['县民政局','mca'],['县卫生健康委员会','health'],['县住房和城乡建设局','housing'],['县统计局','audit'],['县档案馆','dept'],
['县机关事务管理局','dept'],['县供销合作社','dept'],['县审计局','audit'],['县农业农村局','agri'],['县交通运输局','transport'],
['县医疗保障局','medins'],['县司法局','justice'],['县文化和旅游局','culture'],['县市场监督管理局','samr'],['县自然资源和规划局','natres'],
['县人民法院','court'],['县人民检察院','proc'],['县监察院','superv'],['县人力资源和社会保障局','hrss'],['县生态环境局','mee']];
var bad=0;cases.forEach(function(c){var got=P.lineKeyOfDept(c[0]);var ok=got===c[1];if(!ok)bad++;console.log((ok?'  ok ':'  ✗  ')+c[0]+' → '+got+(ok?'':'  (期望 '+c[1]+')'));});
console.log(bad?('❌ '+bad+' 例不符'):'✅ 部门归类全部符合');
process.exit(bad?1:0);
