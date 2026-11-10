/* 头衔串接抽样（post 与 title 同源，走 PP.candidate/genPost 的真实产物） */
'use strict';
var fs = require('fs'), path = require('path');
var ROOT = path.resolve(__dirname, '..');
global.window = global;
function load(rel) { require(path.join(ROOT, rel)); }
['index', 'calendar', 'ranks', 'deptprofiles', 'panel', 'settle', 'score', 'scale', 'slot', 'matrix', 'chain', 'posts', 'move', 'powers', 'perf', 'salary', 'doc', 'econ', 'ending', 'asset', 'expense']
  .forEach(function (n) { load('L0-config/' + n + '.js'); });
load('L1-model/state.js'); load('L2-services/rng.js'); load('L2-services/template.js');
load('L5-content/names.js'); load('L5-content/matters.js'); load('L5-content/orgs.js'); load('L5-content/lines/index.js');
fs.readdirSync(path.join(ROOT, 'L5-content/lines')).filter(function (f) { return /\.js$/.test(f) && f !== 'index.js'; })
  .sort().forEach(function (f) { try { load('L5-content/lines/' + f); } catch (e) { } });
['template', 'instantiate', 'pool', 'linkage', 'generate', 'project', 'apply', 'panel', 'perf', 'punish', 'salary', 'rest', 'family', 'asset', 'expense',
  'worldtree', 'worldaxis', 'people', 'postpath', 'entry', 'offers', 'appoint', 'promote'].forEach(function (n) { load('L2-services/' + n + '.js'); });
load('L3-runtime/engine.js');

var ST = global.ST, PP = ST.svc.postpath, E = ST.rt.engine;
var S = E.newRun(20261101);

function line(tag, band, lv) {
  var rng = ST.svc.rng.stream(S, 'probe|' + tag);
  var post = PP.candidate(S, rng, { band: band, lv: lv });
  var st = { post: post, lv: lv, seed: S.seed + '|' + tag, worldAxis: S.worldAxis, entry: { line: post.line || 'gov' } };
  var r = PP.roles(st);
  var head = [r.committee, r.board, PP.shortTitle(st) || post.title].filter(Boolean).join('，');
  console.log('  ' + tag + '(' + band + '/lv' + lv + ' → ' + post.title + '/' + post.kind + '/sys=' + (post.sys || 'gov') + ')：' + head);
  return st;
}

console.log('—— 县直部门（能进组委会）——');
line('县直 副局长', 'county', 2);
line('县直 局长', 'county', 3);
line('县直 副县长', 'county', 4);
line('县直 县长', 'county', 5);
console.log('—— 市直/省厅/部委 ——');
line('市局 科长', 'city', 3);
line('市局 局长', 'city', 4);
line('省厅 处长', 'province', 5);
line('省厅 厅长', 'province', 6);
line('部委 司长', 'national', 7);
line('部委 部长', 'national', 9);
line('副总理', 'national', 10);
console.log('—— 政府本级 ——');
line('市长', 'city', 6);
line('省长', 'province', 7);
line('镇长', 'town', 0);
