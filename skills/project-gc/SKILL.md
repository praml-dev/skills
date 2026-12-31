---
name: project-gc
description: Find and remove unnecessary project documentation, duplicate guidance, stale project records, obsolete non-code artifacts and temporary files. Use for focused cleanup during development or periodic project garbage collection.
---

# Project garbage collection

Read project instructions, the [documentation rules](../develop/references/documentation.md), repository state and intended cleanup scope. Inspect files, references and relevant history. Keep project knowledge small and current.

## Find candidates

- Superseded or conflicting documentation, instructions, examples, temporary plans and research that no longer add useful context.
- Duplicate metadata, indexes, task notes or handovers that restate canonical records; obsolete aliases.
- Temporary artifacts, obsolete non-code files and unnecessary project structure.

Establish evidence that each candidate is redundant, obsolete or unused. Inspect links, project instructions, current decisions and open work that may depend on it. Use [code-gc](../code-gc/SKILL.md) for stale implementations, dependencies, execution scripts or runtime configuration.

## Collect

- Remove task-local waste within an authorized change. Broader cleanup defaults to reporting candidates with evidence, paths and risks; apply only authorized changes. Leave uncertain candidates for a decision.
- Consolidate useful knowledge into its canonical location, then remove redundant documents and fix references. Prefer concise current guidance over retaining historical alternatives or migration notes; Git history preserves committed details.
- Keep the original request, task ID, current state, relevant decisions, unresolved obligations, verification evidence and next action. Preserve established allocated IDs even when tasks are completed or cancelled. Do not remove task records or allocation history in a way that permits ID reuse.
- Preserve legal notices, intentional requirements, security controls and active work. Do not discard uncommitted work belonging to others, delete user data or unrelated files, rewrite history, remove worktrees or perform destructive Git cleanup merely to reduce clutter.
- When worktree cleanup is explicitly requested, inventory linked worktrees in each owning repository and reconcile each path, branch/HEAD, lock state and cleanliness with its task and remote PR/MR. Confirm no agent is using candidates if that is uncertain; preserve dirty, locked, active, primary or otherwise uncertain checkouts, and do not switch a shared checkout's branch. Remove only clean worktrees with a confirmed merged PR/MR, explicit abandonment, or an explicitly authorized cleanup of a branch confirmed absent from its remote. Verify remote branch existence against the authoritative remote (for example, `git ls-remote --heads`); a missing or stale local remote-tracking ref alone is not proof of remote deletion. Remove the local branch only after the remote branch is confirmed absent and only if no other worktree or local requirement uses it. Follow [git-workflow's local cleanup policy](../git-workflow/references/local-git.md). Use a project's guarded closeout helper when available; do not bulk-delete directories or prune Git metadata without verifying the exact stale entries.

Check links and project/task consistency. Use verify when standalone or hand the necessary checks to the orchestrating workflow. Report removed or consolidated items, evidence and remaining candidates. Use git-workflow for authorized commits; separate unrelated cleanup.
