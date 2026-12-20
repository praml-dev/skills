#!/usr/bin/env bash
set -euo pipefail

src=$(cd "$(dirname "$0")/.." && pwd)
skill="$src/skills/at-a-glance/SKILL.md"

# The skill itself is the implementation: keep its state and no-token fast-path
# contract explicit, and prevent the retired history rule from returning.
grep -Fq 'The current committed `x-taskstate` is the sole authority' "$skill"
grep -Fq 'carry that existing entry forward as data' "$skill"
grep -Fq 'without sending the entry or task body to the model' "$skill"
grep -Fq 'refresh only those indicators for the existing PR targets inside Codemode' "$skill"
grep -Fq 'Once done, always done' "$skill" && exit 1 || :
grep -Fq '**Open**' "$skill"
grep -Fq '**Cancelled**' "$skill"
grep -Fq '**Done**' "$skill"
grep -Fq '# Tasks at a glance' "$skill"
grep -Fq 'Display `✓` for merged, `↗` for open and not merged, `×` for closed without merge, and `?` when the state cannot be verified.' "$skill"
grep -Fq 'A closed PR is not necessarily merged.' "$skill"
grep -Fq 'Include a short English legend in the overview so the symbols are clear.' "$skill"
grep -Fq 'GET https://api.github.com/repos/<owner>/<repo>/pulls/<number>` returns a `merged` boolean' "$skill"
grep -Fq 'query=%24.merged' "$skill"
grep -Fq 'https%3A%2F%2Fapi.github.com%2Frepos%2F<owner>%2F<repo>%2Fpulls%2F<number>' "$skill"
grep -Fq '[#35](<PR URL>) ✓ [![merged status](<badge URL>)](<PR URL>)' "$skill"
grep -Fq 'Do not use this unauthenticated badge for private repositories' "$skill"
! grep -Fq 'cacheSeconds=' "$skill"
! grep -Eq 'Aufträge|Erledigt|Abgebrochen|Keine\.' "$skill"
test ! -e "$src/skills/at-a-glance/scripts/ever-done.py"
echo 'At-a-glance state and language checks passed.'
