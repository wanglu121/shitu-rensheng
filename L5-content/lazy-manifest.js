/* 生成物，勿手改：platform/scripts/build-corpus.js 生成的语料懒加载清单。
 * boot.js 首屏后按序逐块加载 chunks，全部就绪才挂载主视图；
 * Node 跑批（_dev/_loadbrowser.js）按同一顺序同步加载。 */
(function (ST) {
  'use strict';
  ST.lazyCorpus = [
    "L5-content/bundle/corpus-1.js",
    "L5-content/bundle/corpus-2.js",
    "L5-content/bundle/corpus-3.js",
    "L5-content/bundle/corpus-4.js",
    "L5-content/bundle/corpus-5.js",
    "L5-content/bundle/corpus-6.js",
    "L5-content/bundle/corpus-7.js",
    "L5-content/bundle/corpus-8.js",
    "L5-content/bundle/corpus-9.js",
    "L5-content/bundle/corpus-10.js",
    "L5-content/bundle/corpus-11.js",
    "L5-content/bundle/corpus-12.js",
    "L5-content/bundle/corpus-13.js"
  ];
})(typeof window !== 'undefined' ? (window.ST = window.ST || {}) : (global.ST = global.ST || {}));
