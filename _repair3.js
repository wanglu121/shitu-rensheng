var fs=require('fs'),path=require('path');
var meta={
  cyber:{key:'cyber',name:'网信',tier:'重要',depts:['网络安全和信息化委员会办公室','网信办','网信'],
    clusters:['tech','office_affairs','statistics'],
    note:'网上的一条视频就能惊动一层楼：舆情巡查、转办闭环、网络安全协调，快与准之间没有缓冲'},
  org:{key:'org',name:'组织部',tier:'核心',depts:['组织部'],
    clusters:['office_affairs'],
    note:'管人的部门：考察、任免、编制、个人事项报告，一句话能定一个人的去向'},
  policy:{key:'policy',name:'政策研究室',tier:'次重要',depts:['政策研究室','研究室'],
    clusters:['office_affairs','statistics'],
    note:'调研—出稿：稿子写得再好也要有人看，写得再空也要有人签'}
};
['cyber','org','policy'].forEach(function(name){
  var f=path.join('L5-content/lines',name+'.js');
  var src=fs.readFileSync(f,'utf8');
  if(src.indexOf('defineLine(')>=0){ console.log(name+' 已有 defineLine'); return; }
  var m=meta[name];
  var def=[
    '  ST.content.defineLine({',
    "    key: '"+m.key+"',",
    "    name: '"+m.name+"',",
    "    tier: '"+m.tier+"',",
    "    depts: ["+m.depts.map(function(d){return "'"+d+"'";}).join(', ')+"],",
    "    clusters: ["+m.clusters.map(function(d){return "'"+d+"'";}).join(', ')+"],",
    "    note: '"+m.note+"'",
    '  });',
    ''
  ].join('\n');
  src=src.replace('  ST.content.addTemplates([', def+'  ST.content.addTemplates([');
  fs.writeFileSync(f,src,'utf8');
  console.log(name+' 已补 defineLine');
});
