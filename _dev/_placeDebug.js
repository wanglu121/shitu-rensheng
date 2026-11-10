#!/usr/bin/env node
'use strict';
var path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }
var cfgs = ['index', 'calendar', 'ranks', 'panel', 'settle', 'score', 'scale', 'salary', 'doc', 'econ',
            'ending', 'asset', 'expense', 'slot', 'matrix', 'chain', 'posts', 'move',
            'powers', 'perf', 'deptprofiles'];
cfgs.forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js');
load('L2-services/rng.js');
load('L2-services/perf.js');
load('L2-services/punish.js');
load('L2-services/salary.js');
load('L2-services/promote.js');
load('L2-services/postpath.js');
load('L2-services/entry.js');
load('L2-services/worldtree.js');
load('L2-services/template.js');
load('L2-services/instantiate.js');
load('L2-services/pool.js');
load('L2-services/generate.js');
load('L2-services/project.js');
load('L2-services/apply.js');
load('L2-services/panel.js');
load('L2-services/linkage.js');
load('L2-services/offers.js');
load('L5-content/names.js');
load('L5-content/matters.js');
load('L5-content/orgs.js');
load('L5-content/lines/index.js');
load('L5-content/lines/gov.js');
load('L5-content/lines/gov-inner.js');
load('L3-runtime/engine.js');
load('L3-runtime/save.js');
var ST = global.ST;
var E = ST.rt.engine, S = ST.rt.save;
var s = E.newRun(20261031 >>> 0);
console.log('post.place   =', JSON.stringify(s.post.place));
console.log('post.prov    =', JSON.stringify(s.post.prov));
console.log('post.city    =', JSON.stringify(s.post.city));
console.log('post.county  =', JSON.stringify(s.post.county));
console.log('worldtree svc:', typeof ST.svc.worldtree);
