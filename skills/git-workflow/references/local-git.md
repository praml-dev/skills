# Local Git operations

Inspect status, current branch, remotes, relevant history and worktrees before changing state. Preserve unrelated edits and staged changes. Do not assume main/master or origin.

For local research and development, use full-history Git checkouts. Verify history is complete before comparing ancestry or creating task worktrees. Remote-only inspection may use verified remote revisions and relevant history without creating a checkout. If history is incomplete, fetch the complete history from the authorized remote if permitted and reachable; otherwise report the blocker instead of relying on missing ancestry.

Follow project-specific branch and worktree policy. When using a task branch or worktree, create it from the configured base. Keep concurrent task branches and worktree paths distinct. If the project requires a shared checkout, coordinate concurrent edits there. Avoid modifying another task's checkout. Fetch authorized remotes when freshness matters; report stale information when offline.

Review staged and unstaged diffs separately. Stage intended paths explicitly and create coherent commits with meaningful messages. Follow project conventions for signing and verification. Do not include secrets or unrelated generated files.

Before synchronization, inspect divergence and choose the project-approved merge or rebase strategy. Do not silently discard local changes. Resolve conflicts according to project policy; stop on ambiguous conflicts. Never force-push shared history without explicit authorization; use a lease when supported and verify the expected head. Avoid destructive reset or clean without authorization.

After a PR/MR is confirmed merged, promptly remove its clean task worktree with `git worktree remove <path>`; this unregisters it and deletes its working directory. Before removal, verify local cleanliness and the actual merged state. Keep open or unmerged, dirty, uncertain and primary checkouts. Preserve the local branch unless project policy also calls for branch deletion. For occasional cleanup, reconcile each listed worktree with its task and remote PR/MR state; remove only clean, confirmed-merged or explicitly abandoned worktrees, then verify `git worktree list` and report retained items, branches and commits. Remote-only tools cannot establish local worktree cleanliness.
