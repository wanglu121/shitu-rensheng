#!/usr/bin/env bash
# 当前版本发布回归；60 月内容容量与完整生涯抽测可独立并行运行。
set -eu
cd "$(dirname "$0")/.."
exec node _dev/regression.js "$@"
