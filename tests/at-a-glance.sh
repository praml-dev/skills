#!/usr/bin/env bash
set -euo pipefail

src=$(cd "$(dirname "$0")/.." && pwd)
fixture=$(mktemp -d)
trap 'rm -rf -- "$fixture"' EXIT
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_SYSTEM=/dev/null
cd "$fixture"
git init --quiet -b main
git config user.name 'Fixture'
git config user.email 'fixture@example.invalid'

record() {
    mkdir -p "$(dirname "$1")"
    printf -- '---\ntype: Task\ntitle: Fixture\nx-taskid: "%s"\nx-taskstate: %s\n---\n\nBody: x-taskstate: done\n' "$2" "$3" > "$1"
}
commit() { git add -A && git commit -qm "$1"; }
pin() { git rev-parse HEAD; }
history() { python3 "$src/skills/at-a-glance/scripts/ever-done.py" "$fixture" "$1" main=. pilot=projects/pilot; }

record tasks/0001-original/task.md 0001 '"done" # recorded in Git'
record tasks/0002-cancelled/task.md 0002 cancelled
record projects/pilot/tasks/0001-distinct-id-scope/task.md 0001 ready
record tasks/0003-transient/task.md 0003 ready
commit initial
initial=$(pin)
[[ $(history "$initial") == '["main/0001"]' ]]

mv tasks/0001-original tasks/0001-renamed
record tasks/0001-renamed/task.md 0001 blocked
commit reopen
[[ $(history "$(pin)") == '["main/0001"]' ]]

git checkout -qb topic
record tasks/0003-transient/task.md 0003 done
commit 'not seen on main'
record tasks/0003-transient/task.md 0003 ready
record projects/pilot/tasks/0001-distinct-id-scope/task.md 0001 "'done'"
commit 'final merge outcome'
git checkout -q main
git merge -q --no-ff topic -m integrate
merged=$(pin)
[[ $(history "$merged") == '["main/0001", "pilot/0001"]' ]]

record tasks/0002-cancelled/task.md 0002 done
[[ $(history "$merged") == '["main/0001", "pilot/0001"]' ]]
[[ $(history "$initial") == '["main/0001"]' ]]

printf '%s\n' "$merged" > .git/shallow
if history "$merged" > output 2> error; then
    echo 'Expected shallow checkout to be rejected' >&2
    exit 1
fi
test ! -s output
grep -q 'complete registry history is required' error
echo 'At-a-glance history fixture passed.'
