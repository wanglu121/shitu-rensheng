'use strict';
var LB = require('./_loadbrowser.js')();
var ST = LB.ST, E = ST.rt.engine, G = ST.svc.gen, EN = ST.svc.entry;
var s = E.newRun(81900);
EN.accept(s);
var me = s.monthEvents || {items:[]};
console.log('G.instance exists:', typeof G.instance, '| G.instances:', typeof G.instances);
(me.items||[]).forEach(function(x){
  if(!x || x.incident) return;
  if(!/FN\.(proposal-handling|supervision-ledger)/.test(x.tplId)) return;
  var inst=null;
  try{ inst = G.instances(s).filter(function(i){return i.uid===x.uid;})[0]; }catch(e){ console.log('instances err', e.message); }
  console.log('==', x.tplId);
  console.log(inst && inst.body ? inst.body.split('\n')[0] : '(no inst body)');
});
