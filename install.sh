#!/usr/bin/env bash
set -euo pipefail

fail() { echo "$*" >&2; exit 1; }

points_to() {
    [[ -L "$1" && $(readlink "$1") == "$2" ]]
}

managed() {
    points_to "$1" "$root/skills/${1##*/}"
}

register_link() {
    local src=$1 link=$2
    if points_to "$link" "$src"; then return 0; fi
    if [[ -e "$link" || -L "$link" ]]; then
        echo "Skipping existing $link" >&2
    else
        ln -s "$src" "$link"
    fi
}

has_managed() {
    local link
    for link in "$1"/*; do
        if managed "$link"; then return 0; fi
    done
    return 1
}

register() {
    local dest=$1 link src
    mkdir -p "$dest"
    for link in "$dest"/*; do
        if managed "$link" && [[ ! -f "$link/SKILL.md" ]]; then
            rm -- "$link"
        fi
    done
    for src in "$root"/skills/*; do
        [[ -f "$src/SKILL.md" ]] || continue
        register_link "$src" "$dest/${src##*/}"
    done
}

main() {
    local action=install shared=false pi=false claude=false explicit=false link dest
    root="${XDG_DATA_HOME:-$HOME/.local/share}/praml-skills"
    bin="$HOME/.local/bin"
    local url=https://github.com/praml-dev/skills.git
    local common="$HOME/.agents/skills"
    local pi_dir="${PI_CODING_AGENT_DIR:-$HOME/.pi/agent}"
    local legacy_pi="$pi_dir/skills"
    local claude_dir="$HOME/.claude/skills"
    local title_src="$root/extensions/praml-task-title.ts"
    local title_link="$pi_dir/extensions/${title_src##*/}"

    case "${1:-}" in
        install|update|status|uninstall) action=$1; shift ;;
    esac
    while (($#)); do
        case "$1" in
            --pi) shared=true; pi=true; explicit=true ;;
            --codex) shared=true; explicit=true ;;
            --claude) claude=true; explicit=true ;;
            --all) shared=true; pi=true; claude=true; explicit=true ;;
            -h|--help)
                echo "Usage: praml-skills [install|update|status|uninstall] [--pi|--codex|--claude|--all]"
                return 0 ;;
            *) fail "Unknown option: $1" ;;
        esac
        shift
    done
    if [[ $action == uninstall ]]; then
        for dest in "$common" "$legacy_pi" "$claude_dir"; do
            for link in "$dest"/*; do
                if managed "$link"; then rm -- "$link"; fi
            done
        done
        if points_to "$title_link" "$title_src"; then rm -- "$title_link"; fi
        if points_to "$bin/praml-skills" "$root/install.sh"; then
            rm -- "$bin/praml-skills"
        fi
        echo "Managed links removed; checkout retained at $root."
        return 0
    fi
    command -v git >/dev/null || fail "git is required"
    if [[ $action == status ]]; then
        [[ -d "$root/.git" ]] || fail "No managed checkout at $root"
        git -C "$root" status --short --branch
        for dest in "$common" "$legacy_pi" "$claude_dir"; do
            if has_managed "$dest"; then echo "Registered: $dest"; fi
        done
        if points_to "$title_link" "$title_src"; then echo "Registered: $title_link"; fi
        return 0
    fi

    # Keep previously registered targets, including explicit installs made
    # when an agent was not yet on PATH.
    if points_to "$title_link" "$title_src" || has_managed "$legacy_pi"; then pi=true; fi
    if $pi || has_managed "$common"; then shared=true; fi
    if has_managed "$claude_dir"; then claude=true; fi
    if ! $explicit && [[ $action == install || ( $shared == false && $claude == false ) ]]; then
        if command -v pi >/dev/null; then pi=true; shared=true; fi
        if command -v codex >/dev/null; then shared=true; fi
        if command -v claude >/dev/null; then claude=true; fi
    fi
    if ! $shared && ! $claude; then
        fail "No supported agent detected. Select --pi, --codex, --claude or --all."
    fi

    if [[ -e "$bin/praml-skills" || -L "$bin/praml-skills" ]]; then
        [[ -L "$bin/praml-skills" && $(readlink "$bin/praml-skills") == "$root/install.sh" ]] ||
            fail "Existing CLI is not managed by this installer"
    fi
    if [[ -d "$root/.git" ]]; then
        [[ $(git -C "$root" remote get-url origin) == "$url" ]] || fail "Unexpected origin"
        [[ $(git -C "$root" symbolic-ref --quiet --short HEAD) == main ]] || fail "Checkout must be on main"
        [[ -z $(git -C "$root" status --porcelain) ]] || fail "Local changes; refusing update"
        git -C "$root" fetch origin main
        git -C "$root" merge-base --is-ancestor HEAD FETCH_HEAD || fail "Local history differs from upstream main"
        git -C "$root" merge --ff-only FETCH_HEAD
    else
        mkdir -p "$(dirname "$root")"
        git clone --branch main "$url" "$root"
    fi

    if $shared; then
        register "$common"
        # Pi also discovers ~/.agents/skills. Remove only our old links
        # when the shared replacement is present, or the skill was removed.
        if [[ "$legacy_pi" != "$common" ]]; then
            for link in "$legacy_pi"/*; do
                if managed "$link"; then
                    if [[ ! -f "$link/SKILL.md" ]] || managed "$common/${link##*/}"; then
                        rm -- "$link"
                    else
                        echo "Keeping $link: shared path is occupied" >&2
                    fi
                fi
            done
        fi
    fi
    if $claude; then register "$claude_dir"; fi
    if $pi && [[ -f "$title_src" ]]; then
        mkdir -p "$pi_dir/extensions"
        register_link "$title_src" "$title_link"
    fi
    mkdir -p "$bin"
    if [[ ! -L "$bin/praml-skills" ]]; then ln -s "$root/install.sh" "$bin/praml-skills"; fi
    echo "Skills installed. CLI: $bin/praml-skills (ensure $bin is on PATH). Restart agents to rediscover skills and extensions."
}

# Parse the complete function before updating the checkout containing this script.
main "$@"
