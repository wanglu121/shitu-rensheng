/* ============================================================================
 * platform/vendor/material-entry.js —— 官方 Material Web 组件入口（构建期）
 * ----------------------------------------------------------------------------
 * 由 platform/scripts/build-vendor.js 用 esbuild 打包成经典脚本
 * L4-view/vendor/material.js（IIFE + DOM 守卫），随仓库入库，运行时零依赖。
 *
 * 只收「游戏界面实际创建的组件」（2026-12-20 性能第二轮按 L4-view 实际
 * h('md-…') / mkBtn 调用点核对后修剪，原 45 个组件中 32 个从未创建）：
 *   button ×4（filled/outlined/text/filled-tonal）、icon-button、filter-chip、
 *   dialog、icon、list-item、primary/secondary tab、
 *   labs：navigation-bar、navigation-tab（API 可能随小版本变，package.json 锁死版本）
 * ripple / focus-ring / elevation 等内部依赖由各组件模块自行引入，不在此列。
 * 新增界面组件时先在此登记导入与标签，再重跑 build-vendor.js。
 * ========================================================================== */

/* ---- 稳定组件 ---- */
import '@material/web/button/filled-button.js';
import '@material/web/button/outlined-button.js';
import '@material/web/button/text-button.js';
import '@material/web/button/filled-tonal-button.js';
import '@material/web/iconbutton/icon-button.js';
import '@material/web/chips/filter-chip.js';
import '@material/web/dialog/dialog.js';
import '@material/web/icon/icon.js';
import '@material/web/list/list-item.js';
import '@material/web/tabs/primary-tab.js';
import '@material/web/tabs/secondary-tab.js';

/* ---- labs 组件（官方实验室，版本锁定）---- */
import '@material/web/labs/navigationbar/navigation-bar.js';
import '@material/web/labs/navigationtab/navigation-tab.js';

/* 构建产物对外只暴露清单，供 check-build.js 与调试使用；组件本身靠副作用注册。 */
export const tags = [
  'md-filled-button', 'md-outlined-button', 'md-text-button',
  'md-filled-tonal-button',
  'md-icon-button',
  'md-filter-chip',
  'md-dialog', 'md-icon', 'md-list-item',
  'md-primary-tab', 'md-secondary-tab',
  'md-navigation-bar', 'md-navigation-tab'
];
