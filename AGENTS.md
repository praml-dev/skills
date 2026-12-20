# Repository instructions

Maintain portable English Agent Skills for Pi, Codex CLI and Claude Code.

- Use matching directory names and skill frontmatter containing name and description. Keep instructions concise; load references only when needed. Regularly remove superseded documentation, obsolete artifacts and unused implementations; avoid unnecessary compatibility stubs and mandatory agent-specific tools.
- Keep provider-specific commands in provider skills; use git-workflow for Git and hosted collaboration. Resolve issue trackers and CI separately.
- Use the shared project and task [documentation policy](skills/develop/references/documentation.md) in all workflow skills.
- Preserve authorization and sandbox boundaries; support coordinator handoff. Installation and updates belong to the user or host, not agents inside isolated workers. Make skill edits only in the source checkout's `skills/` tree (or a worktree of that checkout), never in installed copies such as `${XDG_DATA_HOME:-$HOME/.local/share}/praml-skills` or their symlinked skill paths. Do not change an installed checkout's Git remote or invoke its update/install commands to work around local changes; after a source PR merges, leave installation updates to the user or host.

## Third-party content

Before every import or update, review the exact upstream revision, including file-level licenses, scripts, assets and dependencies. Verify redistribution, modification and compatibility with MIT-licensed original content. Stop on missing, ambiguous or incompatible licensing. Preserve required copyright and permission notices and include the applicable license in each adapted skill. Record upstream URL, commit, SPDX license, source paths, changes and obligations in UPSTREAM.md and THIRD_PARTY_NOTICES.md. Never automatically import unreviewed content. Do not run smoke tests during initial upstream skill imports or mention smoke tests in README.md or UPSTREAM.md.

## Contributions

Use a dedicated branch and PR with coherent commits. Leave merging to the maintainer; no direct main commits or history rewrites without explicit authorization. Check changed references, frontmatter, documentation consistency and applicable installer behavior. Report actual verification results and gaps.
