'use strict';
const ST=require('./_loadall')(),C=ST.content,F=C.scenarioFill;
for(const line of Object.keys(C.sectorScenarios)){
  const t=C.templates.find(t=>t.id===line+'.F4.0.0');
  const m=F.multiDefect(F.profileOf(t));
  console.log(line, m?'multi':'single');
}
