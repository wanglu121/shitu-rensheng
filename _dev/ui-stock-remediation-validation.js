'use strict';
/* UI 存量全局整改静态验收：死代码删除、入口接回、防重/锁定/返回接线、文案扫除。 */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const app = read('L4-view/app.js');
const ev = read('L4-view/view-events.js');
const ui = read('L4-view/ui.js');
const css = read('app.css') + read('ui.css');
const boot = read('boot.js');
const java = read('platform/android/app/src/main/java/com/wanglu/shitu/MainActivity.java');
const save = read('L3-runtime/save.js');
let fail = 0;
function check(ok, name) {
  console.log((ok ? 'OK  ' : 'FAIL') + ' ' + name);
  if (!ok) fail++;
}
// 死代码已删
['function navList', 'function navItem', 'function toggleAmb', 'function attrCard',
 'function statStrip', 'function peersModal', 'function morePane', 'function boardPane',
 'var NAV =', "'待接'"].forEach(t => check(!app.includes(t), '死代码删除 ' + t));
// 功能接回（2026-12-21 重复入口删除后口径：档案页签即全部、
 // 关键人物接真实名单、地方指标并入治理横行）
['关键人物', 'keyPeopleGroups', '上级与人脉',
 '处分记录'].forEach(t => check(app.includes(t), '入口接回 ' + t));
['全部档案 ›', 'function openArchive',
 'function openBoard',
 'function openPunishSheet']
 .forEach(t => check(!app.includes(t), '重复入口删除 ' + t));
// 防重与锁定
check(app.includes('var done = false;'), 'confirmSheet 防重复');
check(app.includes('data-locked'), '开局锁定弹窗');
check(app.includes('stepBusy'), '进月防重复点击');
check(app.includes('V.closeTopSheet'), 'JS 返回关弹窗接口');
check(java.includes('closeTopSheet'), '安卓返回键接线');
check(ui.includes("querySelectorAll('.cfg-panel')"), 'toast 挂进顶层弹窗');
check(app.includes('existing.length >= 3'), '弹窗上限 3 层');
// 事项页
check(ev.includes('暂不可办理：'), '锁定卡点击反馈');
check(ev.includes('ev-blockers'), '阻断横幅置顶容器');
check(!ev.includes("'处置：' + optLabel"), '选项前缀删除');
check(ev.includes('opt-armed'), '违规选项二次确认');
check(ev.includes('不占本月亲办件数'), '突发文案一致');
// 存档
check(save.includes('corrupted: true'), '损坏存档可见');
check(app.includes('读取这一局'), '读档按钮文案');
check(app.includes('export-code'), '导出文本域复用');
// 文案扫除（玩家可见）
['系统未接入', '新核心真账', 'Android WebView 的 prompt', '评估分 S=', '岗位匹配 pv=']
  .forEach(t => check(!app.includes(t), '文案扫除 ' + t));
// CSS
check(css.includes('--safe-left'), '安全区左右');
check(css.includes('@media (orientation: landscape) and (max-height: 500px)'), '横屏壳层分档');
check(boot.includes('position:fixed'), 'boot 警告固定定位');
check(boot.includes("setAttribute('role', 'alert')"), 'boot 警告无障碍');
console.log(fail ? ('FAILURES ' + fail) : 'ui-stock-remediation ALL OK');
process.exit(fail ? 1 : 0);
