/* ============================================================================
 * platform/vendor/material-entry.js —— 官方 Material Web 组件入口（构建期）
 * ----------------------------------------------------------------------------
 * 由 platform/scripts/build-vendor.js 用 esbuild 打包成经典脚本
 * L4-view/vendor/material.js（IIFE + DOM 守卫），随仓库入库，运行时零依赖。
 *
 * 只收「游戏界面实际会用到的组件」。路径与标签名核对自 @material/web 2.5.0：
 *   稳定：button ×5、fab、iconbutton ×4、chips ×4 + chip-set、dialog、divider、
 *         elevation、focus-ring、icon、list/list-item、menu/menu-item、
 *         linear-progress、radio、ripple、select ×2 + option、slider、switch、
 *         tabs + primary/secondary tab、textfield ×2
 *   labs：badge、card ×3、item、navigation-bar、navigation-tab、
 *         outlined-segmented-button + set（API 可能随小版本变，package.json 锁死版本）
 *
 * 官方包里没有的组件（导航轨、底部弹窗、snackbar、顶栏）不在此列：
 * 由 L4-view 自建，但只用官方令牌与官方 ripple / focus-ring / elevation / icon。
 * ========================================================================== */

/* ---- 稳定组件 ---- */
import '@material/web/button/filled-button.js';
import '@material/web/button/outlined-button.js';
import '@material/web/button/text-button.js';
import '@material/web/button/filled-tonal-button.js';
import '@material/web/button/elevated-button.js';
import '@material/web/fab/fab.js';
import '@material/web/iconbutton/icon-button.js';
import '@material/web/iconbutton/filled-icon-button.js';
import '@material/web/iconbutton/filled-tonal-icon-button.js';
import '@material/web/iconbutton/outlined-icon-button.js';
import '@material/web/chips/assist-chip.js';
import '@material/web/chips/filter-chip.js';
import '@material/web/chips/suggestion-chip.js';
import '@material/web/chips/chip-set.js';
import '@material/web/dialog/dialog.js';
import '@material/web/divider/divider.js';
import '@material/web/elevation/elevation.js';
import '@material/web/focus/md-focus-ring.js';
import '@material/web/icon/icon.js';
import '@material/web/list/list.js';
import '@material/web/list/list-item.js';
import '@material/web/menu/menu.js';
import '@material/web/menu/menu-item.js';
import '@material/web/progress/linear-progress.js';
import '@material/web/radio/radio.js';
import '@material/web/ripple/ripple.js';
import '@material/web/select/outlined-select.js';
import '@material/web/select/filled-select.js';
import '@material/web/select/select-option.js';
import '@material/web/slider/slider.js';
import '@material/web/switch/switch.js';
import '@material/web/tabs/tabs.js';
import '@material/web/tabs/primary-tab.js';
import '@material/web/tabs/secondary-tab.js';
import '@material/web/textfield/outlined-text-field.js';
import '@material/web/textfield/filled-text-field.js';

/* ---- labs 组件（官方实验室，版本锁定）---- */
import '@material/web/labs/badge/badge.js';
import '@material/web/labs/card/elevated-card.js';
import '@material/web/labs/card/filled-card.js';
import '@material/web/labs/card/outlined-card.js';
import '@material/web/labs/item/item.js';
import '@material/web/labs/navigationbar/navigation-bar.js';
import '@material/web/labs/navigationtab/navigation-tab.js';
import '@material/web/labs/segmentedbutton/outlined-segmented-button.js';
import '@material/web/labs/segmentedbuttonset/outlined-segmented-button-set.js';

/* 构建产物对外只暴露清单，供 check-build.js 与调试使用；组件本身靠副作用注册。 */
export const tags = [
  'md-filled-button', 'md-outlined-button', 'md-text-button',
  'md-filled-tonal-button', 'md-elevated-button',
  'md-fab',
  'md-icon-button', 'md-filled-icon-button', 'md-filled-tonal-icon-button', 'md-outlined-icon-button',
  'md-assist-chip', 'md-filter-chip', 'md-suggestion-chip', 'md-chip-set',
  'md-dialog', 'md-divider', 'md-elevation', 'md-focus-ring', 'md-icon',
  'md-list', 'md-list-item', 'md-menu', 'md-menu-item',
  'md-linear-progress', 'md-radio', 'md-ripple',
  'md-outlined-select', 'md-filled-select', 'md-select-option',
  'md-slider', 'md-switch',
  'md-tabs', 'md-primary-tab', 'md-secondary-tab',
  'md-outlined-text-field', 'md-filled-text-field',
  'md-badge', 'md-elevated-card', 'md-filled-card', 'md-outlined-card', 'md-item',
  'md-navigation-bar', 'md-navigation-tab',
  'md-outlined-segmented-button', 'md-outlined-segmented-button-set'
];
