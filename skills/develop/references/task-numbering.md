# Task numbering and concurrent allocation

Apply this convention when a project uses a task directory for durable task documents. Keep existing explicitly configured numbering and layout policies; do not silently migrate legacy tasks. The numbering scope is the project's configured task directory in its documentation repository (or the source repository when it owns those documents), not each implementation repository or agent.

## Allocate a task

- Reuse the existing task ID and path when resuming the same task. New tasks get a four-digit decimal ID starting at `0001`. The usual directory name is `<id>-<short-slug>/`, for example `tasks/0042-export-orders/`. Keep the ID separate from issue keys, branch names and the numbering of files inside the task.
- Determine the maximum allocated numeric base in the task directory, including suffixed IDs, completed and cancelled tasks, and any project-defined archives or allocation records. Allocate the next integer, zero-padded to four digits. Do not recycle reserved IDs or create a shared mutable counter.
- Inspect actual local changes and the latest authorized shared documentation branch before allocating. If the branch or remote state cannot be checked, mark the allocation provisional and reconcile it before publication. Do not fetch, switch branches, commit or publish beyond the applicable authorization.
- Preserve the task's original input and creation evidence so independent tasks can be distinguished even when they have chosen the same ID or name. Where possible, commit a new task record early under the project's normal contribution policy; a local-only commit does not reserve a shared number.

## Detect and reconcile collisions

Check task IDs, not just file paths or Git conflict markers. Two independent directories such as `0042-export-orders/` and `0042-import-customers/` conflict even if Git merges them without a textual conflict. A suffixed ID is distinct from its unsuffixed base, but two distinct tasks with exactly the same suffixed ID also conflict.

Before committing new task records, and again before publishing, integrating or resuming from a changed shared revision, compare allocated IDs and paths with the latest authorized shared documentation state and the pending changes. Use Git history and task creation evidence to distinguish separate tasks from updates to the same task.

- The task whose ID was first committed to the authoritative shared documentation branch keeps it. Use ancestry and integration order, not author/committer timestamps across divergent branches. If shared history cannot establish precedence, stop and ask the coordinator or maintainer to decide which task keeps the ID.
- Rename only the conflicting incoming task. Either allocate the next free sequential numeric base using the allocation rule above (for example `0043`, or `0123` if `0122` is the highest allocated base), or retain the numeric base and use its first available lowercase suffix from `b` through `z` (for example `0042b`, then `0042c`). Treat the unsuffixed ID as the first allocation; do not use an `a` suffix. Choose the alternative that best fits project conventions and preserves useful references. Always recheck availability. If one range is exhausted, use the other; stop for a project decision if no permitted ID remains. Never wrap at `9999`.
- Preserve both tasks even if their directory names are identical; use their original revisions and pending changes before resolving the file conflict. Move the entire incoming task directory, update its ID in metadata and all affected task-specific references, links and dependencies within authorized scope, and verify that no other task was altered or lost.
- Preserve existing source branches, worktrees, external issue IDs and reviewed history unless their renaming is separately authorized. Record the old task path, new ID and any retained branch or issue bindings in the task handover; do not create an ambiguous global alias for the winning ID.
- Reconcile with the shared branch using the project's permitted Git strategy, then recheck the full candidate tree for unique IDs and valid references before integration. If the shared branch advances before integration, repeat the check. Cooperate with the coordinator when the worker cannot read or write the relevant repository; return the conflicting IDs, revisions and proposed repair rather than claiming success.

A successful textual Git merge alone does not establish unique task IDs. A validator or coordinator may enforce this policy deterministically at the integration boundary; no specific tool is required for local workflows.
