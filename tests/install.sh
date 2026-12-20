#!/usr/bin/env bash
# Isolated installer fixture: no host configuration or Git network operations.
set -euo pipefail

src=$(cd "$(dirname "$0")/.." && pwd)
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
export FIXTURE_SRC="$src"
tools="$tmp/bin"
mkdir "$tools"
for command in bash cp dirname ln mkdir readlink rm; do
    ln -s "$(command -v "$command")" "$tools/$command"
done
cp "$src/install.sh" "$tmp/install.sh"
cat > "$tools/git" <<'GIT'
#!/usr/bin/env bash
if [[ $1 == clone ]]; then
    [[ $2 == --branch && $3 == main ]]
    mkdir -p "$5/.git"
    printf '%s\n' "$4" > "$5/.git/mock-origin"
    cp -R "$FIXTURE_SRC/skills" "$FIXTURE_SRC/extensions" "$FIXTURE_SRC/install.sh" "$5/"
    exit
fi
[[ $1 == -C && -d $2/.git ]]
read -r origin < "$2/.git/mock-origin"
shift 2
case "$*" in
    "remote get-url origin") printf '%s\n' "$origin" ;;
    "symbolic-ref --quiet --short HEAD") echo main ;;
    "fetch origin main"|"merge-base --is-ancestor HEAD FETCH_HEAD"|"merge --ff-only FETCH_HEAD"|"status --porcelain"|"status --short --branch") ;;
    *) echo "Unexpected git call: $*" >&2; exit 1 ;;
esac
GIT
chmod +x "$tools/git"

install() { PATH="$tools" "$tools/bash" "$tmp/install.sh" "$@"; }
run_cli() { PATH="$tools" "$tools/bash" "$HOME/.local/bin/praml-skills" "$@"; }
new_home() {
    export HOME="$tmp/$1/home" XDG_DATA_HOME="$tmp/$1/local data"
    unset PI_CODING_AGENT_DIR
    checkout="$XDG_DATA_HOME/praml-skills"
    title="$HOME/.pi/agent/extensions/praml-task-title.ts"
}
expected_link() { [[ $(readlink "$title") == "$checkout/extensions/praml-task-title.ts" && -f $title ]]; }

new_home explicit-pi
export PI_CODING_AGENT_DIR="$tmp/custom agent directory"
title="$PI_CODING_AGENT_DIR/extensions/praml-task-title.ts"
install --pi
expected_link
[[ ! -e "$HOME/.pi" ]]
run_cli update # An explicit Pi installation survives even without Pi on PATH.
expected_link
[[ $(run_cli status) == *"Registered: $title"* ]]
run_cli uninstall
[[ ! -L $title && -f "$checkout/extensions/praml-task-title.ts" ]]

new_home codex
install --codex
[[ -L "$HOME/.agents/skills/develop" && ! -e "$HOME/.pi" ]]
run_cli install --pi
expected_link

new_home claude
install --claude
[[ -L "$HOME/.claude/skills/develop" && ! -e "$HOME/.pi" ]]

new_home all
install --all
expected_link
[[ -L "$HOME/.agents/skills/develop" && -L "$HOME/.claude/skills/develop" ]]

new_home detected-pi
ln -s "$tools/bash" "$tools/pi"
install
expected_link

new_home unmanaged
mkdir -p "$(dirname "$title")"
ln -s "$tmp/other-extension.ts" "$title"
install --pi 2>"$tmp/install-warning"
grep -Fx "Skipping existing $title" "$tmp/install-warning"
run_cli uninstall
[[ $(readlink "$title") == "$tmp/other-extension.ts" ]]
echo "Installer fixture passed."
