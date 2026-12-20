#!/usr/bin/env bash
set -euo pipefail

src=$(cd "$(dirname "$0")/.." && pwd)
skill="$src/skills/at-a-glance/SKILL.md"

# The skill itself is the implementation: keep its state and no-token fast-path
# contract explicit, and prevent the retired history rule from returning.
grep -Fq 'The current committed `x-taskstate` is the sole authority' "$skill"
grep -Fq 'carry that existing entry forward as data' "$skill"
grep -Fq 'without sending the entry or task body to the model' "$skill"
grep -Fq 'Once done, always done' "$skill" && exit 1 || :
grep -Fq '**Open**' "$skill"
grep -Fq '**Cancelled**' "$skill"
grep -Fq '**Done**' "$skill"
grep -Fq '# Tasks at a glance' "$skill"
! grep -Eq 'Aufträge|Erledigt|Abgebrochen|Keine\.' "$skill"
test ! -e "$src/skills/at-a-glance/scripts/ever-done.py"
echo 'At-a-glance state and language checks passed.'
