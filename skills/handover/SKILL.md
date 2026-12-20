---
name: handover
description: Preserve resumable project and task context when transferring work to another developer or agent, ending a session, pausing work, or preparing a continuation. Use for both completed and unfinished tasks.
---

# Handover

Read project instructions and identify the intended recipient, task, scope and documentation destination. Scale the handover to the complexity and remaining work.

1. Inspect actual repository state through git-workflow: repository, branch, revision, working tree changes, relevant worktrees and existing change requests. Distinguish committed, published and local-only work.
2. Reconcile the current implementation with the latest requirements, plans and decisions. Record completed work, unfinished work, deliberate deviations and unresolved questions. When task numbering applies, retain the current task ID and path, source bindings, provisional allocations or changes of ID under the [task numbering rules](../develop/references/task-numbering.md).
3. Collect verification evidence using verify where appropriate. Preserve observed outcomes, outstanding checks and blockers; do not imply that unverified work is complete.
4. Describe the next actionable steps in priority order, including prerequisites, relevant files and acceptance criteria. Record environment requirements and reproducible commands where known, without secrets.
5. Update existing task notes instead of creating redundant documents. In an OKF profile, reconcile the canonical task.md state, actual repository bindings, links and next action before transfer; create a separate Handover concept only when useful. Use the project's assigned documentation destination for the handover. If none is assigned, use the task's issue or change request when available, or an authorized durable documentation location otherwise. Consult the [shared documentation rules](../develop/references/documentation.md) if available. Use the [handover template](references/template.md) as needed.
6. Publish only through authorized git-workflow capabilities, resolving documentation and source repositories independently. If writing or publication is unavailable, return the complete handover to the recipient or coordinator. Identify local-only changes or artifacts that still need transfer.
7. Confirm what was saved or transferred, provide accessible links or paths, and identify any remaining handoff actions.

Do not commit, push, merge, delete worktrees, stop services or change ownership merely because a handover was requested. Do not rely on conversation history or temporary files as the sole durable record. A successor should be able to resume without the original session.
