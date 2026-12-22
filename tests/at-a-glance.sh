#!/usr/bin/env bash
set -euo pipefail

src=$(cd "$(dirname "$0")/.." && pwd)
exec node --test "$src/tests/at-a-glance.test.mjs"
