/* Node 侧跑批和浏览器共用真实登记顺序，避免退役内容通过目录扫描进入测试。 */
module.exports = function load() {
  var result = require('./_loadbrowser')({ skipBoot:true });
  if (result.bad.length) throw new Error(result.bad.join('\n'));
  return result.ST;
};
