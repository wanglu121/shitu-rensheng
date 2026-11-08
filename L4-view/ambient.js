/* ============================================================================
 * L4-view / ambient.js —— 环境音（可选，默认关）
 * ----------------------------------------------------------------------------
 * 用户 2026-11-09：一局 38 年 456 个月，画面要轮换、声音也要有变化。
 * 本作规格不含配乐素材，所以这里是零素材占位实现：WebAudio 合成五声音阶
 * 琶音 + 低音持续，音量压得很低；调式随游戏内季节轮换（春夏秋冬各一调），
 * 同一局玩到不同季节，背景声的「味道」会不一样。
 * 正式配乐素材就位后，把 bar() 换成 <audio> 曲目表轮换即可，开关与记忆逻辑不变。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var A = ST.view.amb = {};
  var ctx = null, timer = null, on = false, wantOn = false;

  /* 四季调式：root 是基频，scale 是五声音阶内的半音数 */
  var MODES = [
    { key: 'spring', root: 220.00, scale: [0, 2, 4, 7, 9],  name: '春 · 宫调' },
    { key: 'summer', root: 246.94, scale: [0, 3, 5, 7, 10], name: '夏 · 羽调' },
    { key: 'autumn', root: 196.00, scale: [0, 2, 3, 7, 8],  name: '秋 · 商调' },
    { key: 'winter', root: 174.61, scale: [0, 2, 5, 7, 9],  name: '冬 · 角调' }
  ];
  var seasonIdx = 0;

  function ensure() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { ctx = new AC(); } catch (e) { return null; }
    }
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) { /* 等手势 */ } }
    return ctx;
  }

  /* 一粒音：正弦 + 快起慢收，像远处的一声钟 */
  function pluck(c, freq, at, dur, vol) {
    var o = c.createOscillator(), g = c.createGain();
    o.type = 'sine';
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(vol, at + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g); g.connect(c.destination);
    o.start(at); o.stop(at + dur + 0.05);
  }

  /* 一小节：7 秒左右撒 5~7 粒音，循环 */
  function bar() {
    if (!wantOn) return;
    var c = ensure();
    if (!c) return;
    var m = MODES[seasonIdx % MODES.length];
    var t0 = c.currentTime + 0.05;
    var n = 5 + Math.floor(Math.random() * 3);
    for (var i = 0; i < n; i++) {
      var deg = m.scale[Math.floor(Math.random() * m.scale.length)];
      var f = m.root * Math.pow(2, deg / 12) * (Math.random() < 0.3 ? 2 : 1);
      pluck(c, f, t0 + i * 0.9 + Math.random() * 0.2, 2.4, 0.045);
    }
    pluck(c, m.root / 2, t0, 7, 0.03);
    timer = setTimeout(bar, 7200);
  }

  function persist() {
    try { localStorage.setItem('st.amb', wantOn ? '1' : '0'); } catch (e) { /* 无痕模式 */ }
  }

  A.setSeason = function (idx) { seasonIdx = ((idx % 4) + 4) % 4; };
  A.name = function () { return (MODES[seasonIdx] || {}).name || '环境音'; };

  A.toggle = function (want) {
    wantOn = (want === undefined) ? !wantOn : !!want;
    if (wantOn) {
      if (ensure()) { clearTimeout(timer); bar(); }
    } else {
      clearTimeout(timer);
      timer = null;
    }
    persist();
    return wantOn;
  };

  A.isOn = function () { return wantOn; };

  /* 浏览器策略：AudioContext 必须等用户手势。曾开过音的话，第一次点击页面时恢复。 */
  try { if (localStorage.getItem('st.amb') === '1') wantOn = true; } catch (e) { /* 忽略 */ }
  if (wantOn) {
    var kick = function () {
      document.removeEventListener('click', kick);
      if (wantOn && !timer) { if (ensure()) bar(); }
    };
    document.addEventListener('click', kick);
  }

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
