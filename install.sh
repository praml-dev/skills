#!/usr/bin/env bash
set -euo pipefail
root="${XDG_DATA_HOME:-$HOME/.local/share}/praml-skills"
bin="${HOME}/.local/bin"
url=https://github.com/praml-dev/skills.git
command -v git >/dev/null || { echo "git is required" >&2; exit 1; }
action=install
case "${1:-}" in update|status|uninstall|install) action=$1; shift;; esac
agents=()
while (($#)); do
 case "$1" in
 --all) agents=(pi codex claude);;
 --pi|--codex|--claude) agents+=("${1#--}");;
 *) echo "Unknown option: $1" >&2; exit 2;;
 esac
 shift
done
if [[ $action == status ]]; then
 git -C "$root" status --short --branch
 exit
fi
if [[ $action == uninstall ]]; then
 for dest in "${PI_CODING_AGENT_DIR:-$HOME/.pi/agent}/skills" "$HOME/.agents/skills" "$HOME/.claude/skills"; do
  for link in "$dest"/*; do
   [[ -L "$link" ]] || continue
   target=$(readlink "$link")
   [[ "$target" == "$root/skills/${link##*/}" ]] && rm -- "$link"
  done
 done
 if [[ -L "$bin/praml-skills" && $(readlink "$bin/praml-skills") == "$root/install.sh" ]]; then rm -- "$bin/praml-skills"; fi
 echo "Managed links removed; checkout retained at $root."
 exit 0
fi
if [[ -d "$root/.git" ]]; then
 [[ $(git -C "$root" remote get-url origin) == "$url" ]] || { echo "Unexpected origin" >&2; exit 1; }
 [[ -z $(git -C "$root" status --porcelain) ]] || { echo "Local changes; refusing update" >&2; exit 1; }
 git -C "$root" pull --ff-only origin main
else
 mkdir -p "$(dirname "$root")"
 git clone --branch main "$url" "$root"
fi
mkdir -p "$bin"
if [[ -e "$bin/praml-skills" || -L "$bin/praml-skills" ]]; then
 [[ -L "$bin/praml-skills" && $(readlink "$bin/praml-skills") == "$root/install.sh" ]] || { echo "Existing CLI not managed by installer" >&2; exit 1; }
else
 ln -s "$root/install.sh" "$bin/praml-skills"
fi
if (("${#agents[@]}" == 0)); then
 for a in pi codex claude; do command -v "$a" >/dev/null && agents+=("$a"); done
fi
for a in "${agents[@]}"; do
 case "$a" in
 pi) dest="${PI_CODING_AGENT_DIR:-$HOME/.pi/agent}/skills";;
 codex) dest="$HOME/.agents/skills";;
 claude) dest="$HOME/.claude/skills";;
 esac
 mkdir -p "$dest"
 for src in "$root"/skills/*; do
  [[ -f "$src/SKILL.md" ]] || continue
  link="$dest/${src##*/}"
  if [[ -L "$link" && $(readlink "$link") == "$src" ]]; then continue; fi
  if [[ -e "$link" || -L "$link" ]]; then echo "Skipping existing $link" >&2; continue; fi
  ln -s "$src" "$link"
 done
done
echo "Skills installed. CLI: $bin/praml-skills (ensure $bin is on PATH). Restart agents to rediscover skills."
