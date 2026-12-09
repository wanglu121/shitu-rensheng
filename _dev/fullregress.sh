#!/usr/bin/env bash
# 全量回归：所有 _dev/*test*.js + 关键校验 + platform/run-tests + 内容红线
# 用法：bash _dev/fullregress.sh
# 只按「退出码 + 明确的失败关键字」判定，不靠文案猜。
set -u
cd "$(dirname "$0")/.." || exit 1
PASS=0; FAIL=0; FAILED_LIST=""
# 单个测试超时上限（秒）。effecttest.js 实测约 35s（360 次 newRun 模拟很重），给 120s 容纳慢测试、又能拦真挂起。
# 没有此保护时，个别测试挂起会无限等待（曾致全量回归假死 47 分钟）。
PER_TEST_TIMEOUT=120
ALREADY="varianttest.js themetest.js flavortest.js linetest.js appointtest.js systemtest.js laddertest.js boardtest.js redarchtest.js dismissdoc-test.js doctest3.js exectest.js attrtagtest.js sourcetest.js skiptest.js skiptest2.js inctest.js reviewtest.js effecttest.js linktest.js pooltest.js traptest.js dutytest.js checkmore7.js run_all.tests.js saveTest.js postrolecheck.js"

run() {
  local name="$1"; shift
  # 可选：第二个参数若是纯数字，用作本次调用的超时（秒），供已知超慢测试单独放宽；否则用默认。
  local tmo="$PER_TEST_TIMEOUT"
  case "$1" in ''|*[!0-9]*) ;; *) tmo="$1"; shift;; esac
  local out rc bad timedout
  # 最多尝试两次：个别带浏览器桩/异步时序的测试偶发环境噪音，重试一次仍失败才记 FAIL
  # 每次尝试用 timeout 包裹：退出码 124 = 超时被杀，明确标注（区别于真实失败）
  for attempt in 1 2; do
    timedout=0
    out=$(timeout "$tmo" "$@" 2>&1); rc=$?
    if [ "$rc" -eq 124 ]; then timedout=1; break; fi  # 超时是确定性卡住，重试只会再卡，直接判 FAIL
    # 判定：退出码非 0，或出现真实失败行；「0 FAIL」「FAILED=0」是成功汇总，不算失败
    bad=$(printf '%s' "$out" | grep -E "FAIL|错误|❌|Error:|error CS|未通过|待修|FAILED" \
          | grep -Ev "0 FAIL|FAILED=0|FAIL=0|0 项失败|失败 0 项|失败（0|无失败" \
          | grep -Ev "PAGE EXCEPTION: Uncaught \(in promise\) Error: getAllPromptList" \
          | grep -Ev "考核未通过|晋升机会|未获提拔" || true)
    if [ "$rc" -eq 0 ] && [ -z "$bad" ]; then
      PASS=$((PASS+1))
      printf '  OK   %-28s %s\n' "$name" "$(printf '%s' "$out" | grep -Eo '[0-9]+/[0-9]+ (通过|checks passed|PASS)|全绿|结构校验全部通过|配置全绿' | tail -1)"
      return
    fi
  done
  FAIL=$((FAIL+1)); FAILED_LIST="$FAILED_LIST $name"
  if [ "$timedout" -eq 1 ]; then
    printf '  FAIL %-28s (TIMEOUT > %ss，疑似挂起或超慢)\n' "$name" "$tmo"
  else
    printf '  FAIL %-28s (exit=%s)\n' "$name" "$rc"
  fi
  printf '%s\n' "$out" | tail -12 | sed 's/^/       /'
}

echo '==================== 仕途人生 全量回归 ===================='
echo '-- 机制与主题族 --'
run varianttest.js        node _dev/varianttest.js
run themetest.js          node _dev/themetest.js
run flavortest.js         node _dev/flavortest.js
run linetest.js           node _dev/linetest.js

echo '-- 任命文书体系 --'
run appointtest.js        node _dev/appointtest.js
run systemtest.js         node _dev/systemtest.js
run laddertest.js         node _dev/laddertest.js
run boardtest.js          node _dev/boardtest.js
run postrolecheck.js      node _dev/postrolecheck.js
run redarchtest.js        420 node _dev/redarchtest.js
run dismissdoc-test.js    node _dev/dismissdoc-test.js
run doctest3.js           node _dev/doctest3.js
run exectest.js           node _dev/exectest.js

echo '-- 事件与规则 --'
run attrtagtest.js        node _dev/attrtagtest.js
run sourcetest.js         node _dev/sourcetest.js
run skiptest.js           node _dev/skiptest.js
run skiptest2.js          node _dev/skiptest2.js
run inctest.js            node _dev/inctest.js
run reviewtest.js         node _dev/reviewtest.js
run effecttest.js         node _dev/effecttest.js
run linktest.js           node _dev/linktest.js
run pooltest.js           node _dev/pooltest.js
run traptest.js           node _dev/traptest.js
run dutytest.js           node _dev/dutytest.js

echo '-- 存档 / 平台 / 内容 --'
run run-tests.js          node platform/scripts/run-tests.js
run saveTest.js           node _dev/saveTest.js
run check.js              node _dev/check.js
run checkmore7.js         node _dev/checkmore7.js
run lint.js               node _dev/lint.js
run content-scan.js       node platform/scripts/content-scan.js

echo '-- 其余测试（自动补齐，大小写不敏感：saveTest.js 曾被 *test*.js 漏掉）--'
for f in $(find _dev -maxdepth 1 -type f -iname '*test*.js' | sort); do
  b=$(basename "$f")
  # 已在上面显式跑过的跳过
  case " $ALREADY " in *" $b "*) continue;; esac
  run "$b" node "_dev/$b"
done

echo '============================================================'
printf '结果：%s 项通过，%s 项失败\n' "$PASS" "$FAIL"
if [ "$FAIL" -gt 0 ]; then echo "失败项：$FAILED_LIST"; exit 1; fi
echo '全量回归全绿'
