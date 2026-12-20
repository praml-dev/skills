---
name: git-workflow
description: Use for Git repository inspection, branches, worktrees, commits, synchronization, change requests, issue tracking and collaboration. Coordinate local Git operations and select provider-specific skills without assuming a hosting platform.
---

# Git workflow

Read project instructions and identify the repository, current branch, worktree, relevant remote and intended target. Use [local Git](references/local-git.md) for repository operations. Use [provider selection](references/providers.md) and [capabilities](references/capabilities.md) for hosted collaboration.

Prefer local Git for local operations. Use authorized connectors when local access is unavailable; distinguish remote repository state from local working state. Never assume a clean worktree or successful publication.

For changes in a configured task directory, follow [task numbering](../develop/references/task-numbering.md) before committing, publishing or integrating. Check for duplicate task IDs even when Git reports no file conflicts; reconcile using the documentation repository's authoritative shared branch.

Follow project-specific branch, commit, review and merge policies. Keep coherent changes together. Do not publish, merge, rewrite shared history or delete work without appropriate authorization. Respect sandbox and credential boundaries.

If a provider skill or capability is unavailable, prepare a draft or coordinator handoff instead of inventing commands or seeking credentials. Report actual results, identifiers and remaining actions.
