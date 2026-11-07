/* ============================================================================
 * L2-services / rng.js —— 可复现随机数（禁用 Math.random）
 * ----------------------------------------------------------------------------
 * 规则见 DEV-PLAN §4：
 *   · 同一 seed + 同一操作序列 → 同一局面；读档后按分流域重建，不会「读档洗牌」。
 *   · 各业务用自己的 stream 名派生独立子流，互不干扰（抽事件不会打乱晋升的骰子）。
 *   · 全工程禁用 Math.random()，测试脚本会 lint 这一条。
 * ========================================================================== */
(function (ST) {
  'use strict';

  var S = ST.svc = ST.svc || {};

  /* FNV-1a 32 位字符串散列 */
  function strHash(str) {
    var h = 2166136261 >>> 0, i;
    for (i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  /* 由 (seed, stream) 派生一个子流种子 */
  function derive(seed, stream) {
    var h = (seed >>> 0) ^ strHash('#' + stream) >>> 0;
    h = Math.imul(h ^ (h >>> 16), 2246822507) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 3266489909) >>> 0;
    return (h ^ (h >>> 16)) >>> 0;
  }

  /* mulberry32：状态就是一个 32 位整数，可直接落盘 */
  function RNG(state) {
    this.s = state >>> 0;
  }
  RNG.prototype.next = function () {
    this.s = (this.s + 0x6D2B79F5) >>> 0;
    var t = this.s;
    t = Math.imul(t ^ (t >>> 15), 1 | t) >>> 0;
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) >>> 0;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  RNG.prototype.int = function (n) { return Math.floor(this.next() * n); };
  RNG.prototype.range = function (a, b) { return a + this.next() * (b - a); };
  RNG.prototype.irange = function (a, b) { return a + this.int(b - a + 1); };
  RNG.prototype.pick = function (arr) { return arr[this.int(arr.length)]; };
  RNG.prototype.chance = function (p) { return this.next() < p; };
  /* 洗牌（就地，Fisher–Yates） */
  RNG.prototype.shuffle = function (arr) {
    var i, j, t;
    for (i = arr.length - 1; i > 0; i--) {
      j = this.int(i + 1);
      t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  };

  S.rng = {
    RNG: RNG,
    hash: strHash,
    derive: derive,
    /* 直接拿一个一次性子流（不落盘，用于纯展示类随机） */
    at: function (seed, stream) { return new RNG(derive(seed, stream)); },
    /* 就地推进状态里的某个子流：state.rng[stream] 存的是 32 位整数 */
    stream: function (state, name) {
      state.rng = state.rng || {};
      if (state.rng[name] === undefined) state.rng[name] = derive(state.seed, name);
      var r = new RNG(state.rng[name]);
      var orig = r.next.bind(r);
      var self = this;
      r.next = function () {
        var v = orig();
        state.rng[name] = r.s;
        return v;
      };
      return r;
    }
  };

})(typeof window !== 'undefined'
   ? (window.ST = window.ST || {})
   : (global.ST = global.ST || {}));
