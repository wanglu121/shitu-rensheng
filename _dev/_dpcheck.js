var path=require('path'), fs=require('fs');
global.window=undefined;
var L0=['index','ranks','deptprofiles','panel','settle','score','scale','slot','matrix','chain','posts','move','powers','perf','salary','doc','econ','ending'];
L0.forEach(function(f){ require(__dirname+'/../L0-config/'+f+'.js'); });
var DP=global.ST.cfg.deptprofiles;
var names=['县人民政府','县教育局','市教育局','省财政厅','县民政局','县统计局','县档案馆','县机关事务局',
 '县供销社','县公安局','县法院','县人民检察院','县监察院','县卫生健康委员会','县医疗保障局','县住房和城乡建设局',
 '县自然资源局','县应急管理局','县市场监督管理局','县人力资源和社会保障局','县审计局','县交通运输局','县商务局',
 '县农业农村局','县金融监督管理局','县司法局','县文化和旅游局','县委组织部','县委宣传部','县委政法部','县委统战部',
 '县委办公厅','县委政策研究室','县民众代表大会','县供电公司','县委网信办','县税务局','县烟草专卖局','县工业和信息化局',
 '县生态环境局','县发展和改革局','县政府办公室','镇政府','县纪律委员会'];
var bad=0;
names.forEach(function(n){ var k=DP.byDept(n); if(k==='dept' && !/统计|档案|机关事务|供销|工业|烟草|税务|供电|网信|生态|纪律/.test(n)) { console.log('MISS',n); bad++; } });
console.log('missing',bad);
console.log('lines',DP.LINES.length);
console.log('check', DP.check());
// 逐条统计
var seen={}; names.forEach(function(n){ var k=DP.byDept(n); seen[k]=(seen[k]||0)+1; });
console.log(JSON.stringify(seen));
