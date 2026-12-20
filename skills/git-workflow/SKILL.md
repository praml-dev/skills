---
name: git-workflow
description: Use for Git repository inspection, branches, worktrees, commits, synchronization, change requests, issue tracking and collaboration. Coordinate local Git operations and select provider-specific skills without assuming a hosting platform.
---

# Git workflow

Read project instructions and identify the repository, current branch, worktree, relevant remote and intended target. Use [local Git](references/local-git.md) for repository operations. Use [provider selection](references/providers.md) and [capabilities](references/capabilities.md) for hosted collaboration.

Use local Git for local operations; use authorized connectors for remote state and publication. Distinguish remote-only evidence from local working state.

For project task records, apply [task numbering](../develop/references/task-numbering.md) before committing, publishing or integrating, even when Git reports no textual conflicts.

Follow project-specific branch, commit, review and merge policies. Keep coherent changes together. Do not publish, merge, rewrite shared history or delete work without appropriate authorization. Respect sandbox and credential boundaries.

When the operator continues or clarifies a request within the same topic and scope, treat that as authorization to proceed; do not repeatedly ask whether another agent is working on it. Ask about handoff or coordination only when the operator explicitly indicates an existing handoff, the requested change conflicts with known concurrent work, or a genuine scope decision is needed. A related branch, worktree, pull/merge request or ongoing discussion alone is not evidence that the task was handed off.

## Deliver changes

For code changes intended for integration, default to updating the open PR/MR for the same task or opening one against the project's integration branch. This applies to standalone implementation and cleanup as well as end-to-end development. Do not routinely ask whether to stop at a local commit. Honor explicit local-only requests and project or coordinator constraints. Read-only investigations and temporary diagnostic edits do not need a PR/MR.

This default does not grant publication or merge authority. If publication is not authorized or available, report the blocker and what remains local using the collaboration contract. If the user explicitly requests a PR for review while checks are failing or incomplete, do not silently block publication: unless a concrete safety, authorization, or repository-policy blocker prevents it, open a clearly labeled draft/WIP PR, state the failing or pending checks, and keep investigating them without discarding the work. Never describe that PR as verified or ready to merge. Otherwise, verify the PR/MR and include its link in the first completion message.
