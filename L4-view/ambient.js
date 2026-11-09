/* ============================================================================
 * L4-view / ambient.js —— 环境音（可选，默认关）
 * ----------------------------------------------------------------------------
 * 用户 2026-11-09 定稿：不再用 WebAudio 合成占位，直接播放随包分发的真实 BGM
 * 曲目（assets/bgm/，出处见 assets/bgm/CREDITS.md）：
 *   · 开启后每 3 个游戏月自动轮换下一首；
 *   · 点「切换下一首」手动换，立即听到新曲目；
 *   · 音量三档（低 / 中 / 高），默认中；
 *   · 循环播放单首，换曲时无缝切换到下一首开头。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var A = ST.view.amb = {};
  var audio = null, wantOn = false;

  /* 12 首曲目（用户 2026-11-10 定稿）：name 是游戏内展示名，src 相对 index.html */
  /* 排布刻意做成「中式意境 ↔ 庄重凛然」交替，自动轮换时风格不至于一片死水：
   *   中式意境：旧梦 / 东望 / 弦歌 / 琴心 / 涟漪 / 静思二章 / 琴屿
   *   庄重凛然：威仪 / 巍然 / 雅乐 / 沉思 */
  var TRACKS = [
    { name: '旧梦', src: 'assets/bgm/bgm1.mp3' },      /* 中式 · 旧梦 */
    { name: '威仪', src: 'assets/bgm/bgm10.mp3' },     /* 庄重 · Impact Moderato */
    { name: '东望', src: 'assets/bgm/bgm6.mp3' },       /* 中式 · Eastern Thought */
    { name: '巍然', src: 'assets/bgm/bgm11.mp3' },     /* 庄重 · Impact Lento */
    { name: '弦歌', src: 'assets/bgm/bgm7.mp3' },       /* 中式 · Shenyang */
    { name: '雅乐', src: 'assets/bgm/bgm12.mp3' },     /* 庄重 · Virtutes Instrumenti */
    { name: '琴心', src: 'assets/bgm/bgm8.mp3' },       /* 中式 · Dhaka */
    { name: '沉思', src: 'assets/bgm/bgm4.mp3' },       /* 庄重 · Deliberate Thought */
    { name: '涟漪', src: 'assets/bgm/bgm9.mp3' },       /* 中式 · Ripples */
    { name: '静思 · 一', src: 'assets/bgm/bgm2.mp3' },
    { name: '静思 · 二', src: 'assets/bgm/bgm3.mp3' },
    { name: '琴屿', src: 'assets/bgm/bgm5.ogg' }
  ];

  /* 音量三档：0=低 1=中（默认） 2=高 */
  var VOLS = [0.35, 0.55, 0.8];
  var volLv = 1;
  var trackIdx = 0;
  var manual = 0;        /* 手动切换累计偏移（相对自动轮换基点） */

  function cur() { return TRACKS[trackIdx] || TRACKS[0]; }

  function stopAudio() {
    if (audio) {
      try { audio.pause(); } catch (e) { /* 已停 */ }
      audio = null;
    }
  }

  function playCurrent() {
    stopAudio();
    if (!wantOn) return;
    try {
      audio = new Audio(cur().src);
      audio.loop = true;
      audio.volume = VOLS[volLv];
      var p = audio.play();
      if (p && p.catch) p.catch(function () { /* 等用户手势后由 kick 恢复 */ });
    } catch (e) { audio = null; }
  }

  function persist() {
    try {
      localStorage.setItem('st.amb', wantOn ? '1' : '0');
      localStorage.setItem('st.ambTrack', String(trackIdx));
      localStorage.setItem('st.ambVol', String(volLv));
    } catch (e) { /* 无痕模式 */ }
  }

  function setTrack(idx, forcePlay) {
    var n = TRACKS.length;
    idx = ((idx % n) + n) % n;
    var changed = idx !== trackIdx;
    trackIdx = idx;
    if ((changed || forcePlay)) playCurrent();
    if (changed) persist();
    return cur().name;
  }

  /* 游戏时间驱动的自动轮换：每 3 个月换下一首；手动偏移叠加在其上 */
  A.syncMonths = function (months) {
    var base = Math.floor((months || 0) / 3);
    setTrack(base + manual, false);
  };

  /* 手动切换 = 下一首（用户 2026-11-09），立即出声 */
  A.cycle = function () {
    manual++;
    setTrack(trackIdx + 1, true);
    return cur().name;
  };

  /* 兼容旧调用点（合成音时代的「确认音」）：真实曲目下即重头播当前曲，听感明确 */
  A.preview = function () {
    if (audio) { try { audio.currentTime = 0; } catch (e) { /* 忽略 */ } }
  };

  A.name = function () { return cur().name; };
  A.trackName = A.name;

  A.toggle = function (want) {
    wantOn = (want === undefined) ? !wantOn : !!want;
    if (wantOn) playCurrent(); else stopAudio();
    persist();
    return wantOn;
  };

  A.isOn = function () { return wantOn; };

  /* 音量三档（低/中/高），换档即时生效 */
  A.setVol = function (n) {
    volLv = (n === 0 || n === 1 || n === 2) ? n : 1;
    if (audio) { try { audio.volume = VOLS[volLv]; } catch (e) { /* 忽略 */ } }
    persist();
    return volLv;
  };
  A.getVol = function () { return volLv; };
  A.volName = function () { return ['低', '中', '高'][volLv] || '中'; };

  /* 兼容旧调用（四季耦合已废除）：季节不再驱动曲目 */
  A.setSeason = function () { /* no-op */ };

  /* 浏览器策略：Audio 必须等用户手势。曾开过音的话，第一次点击页面时恢复播放。 */
  try {
    if (localStorage.getItem('st.amb') === '1') wantOn = true;
    manual = parseInt(localStorage.getItem('st.ambTrack') || '0', 10) || 0;
    trackIdx = ((manual % TRACKS.length) + TRACKS.length) % TRACKS.length;
    volLv = parseInt(localStorage.getItem('st.ambVol') || '1', 10);
    if (volLv !== 0 && volLv !== 2) volLv = 1;
  } catch (e) { /* 忽略 */ }
  if (wantOn) {
    var kick = function () {
      document.removeEventListener('click', kick);
      if (wantOn && !audio) playCurrent();
    };
    document.addEventListener('click', kick);
  }

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
