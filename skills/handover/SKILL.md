---
name: handover
description: Preserve resumable project and task context when transferring work to another developer or agent, ending a session, pausing work, or preparing a continuation. Use for both completed and unfinished tasks.
---

# Handover

Identify the recipient, task, scope and documentation destination using project instructions and the [documentation rules](../develop/references/documentation.md). Inspect actual repository state with git-workflow. Reuse existing records and include only information needed to continue or understand the delivered result:

- **Goal and scope:** task ID/path, requirements and acceptance criteria; retain source bindings and any provisional or reconciled IDs under the [task numbering rules](../develop/references/task-numbering.md).
- **Current state:** repository, branch, revision, integration target, worktrees, change requests, committed/published/local-only work, completed and unfinished changes, relevant links.
- **Decisions:** rationale, deliberate deviations, unresolved questions and constraints.
- **Verification:** observed outcomes, applicable revisions and remaining checks; use verify only for missing relevant evidence when execution is authorized.
- **Resume:** prioritized next action, prerequisites, setup commands where known, approvals or artifacts to transfer. For completed work, identify remaining operational obligations.

Reconcile canonical task.md before transfer; create a separate Handover concept only when useful. Return a complete handoff if writing or publication is unavailable. Follow git-workflow for authorized publication. Do not commit, push, merge, delete worktrees or stop services merely because handover was requested. Report what actually transferred and what remains local. A successor should not need the original conversation; exclude secrets.
