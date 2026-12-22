---
name: at-a-glance
description: Generate or refresh the checked-in AT_A_GLANCE.md checklist in the Praml Dev registry, including from registered source checkouts. Use for an Auftragsübersicht, Aufgabenübersicht, or AT_A_GLANCE.md.
compatibility: Node.js 20+, Git, and the declared yaml dependency. Configured SSH and gh are used for live GitHub checks.
---

# Task overview

Run the [bundled runner](scripts/refresh.mjs) once from the invocation directory. Resolve its path relative to this skill, not the current repository:

```bash
node /path/to/at-a-glance/scripts/refresh.mjs
```

Pass `--registry /path/to/project` only when the operator supplied or confirmed that path. Use `--check` for a dry run. The runner resolves and verifies the primary registry checkout, reads its local `AGENTS.md` before doing work, pins committed input, checks PRs and exact SSH refs, and writes only a changed, guarded overview. Read the verified registry's instructions before committing. An unresolved destination needs operator confirmation; an advanced HEAD needs a rerun.

Use the one JSON summary. Do not load task bodies, Git history, or rendered Markdown into the conversation, and do not reimplement the generator if it cannot run. See [runtime setup and behavior](references/runner.md) for missing dependencies or verification gaps.

If changed, check the diff mechanically and commit only `AT_A_GLANCE.md`. Follow the registry's SSH publication workflow, verify the remote revision, and report counts, gaps, and publication. If unchanged, do not commit.
