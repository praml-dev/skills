# Local Git operations

Inspect status, current branch, remotes, relevant history and worktrees before changing state. Preserve unrelated edits and staged changes. Do not assume main/master or origin.

Use full-history Git checkouts for research and development. Verify history is complete before comparing revisions or creating task worktrees; fetch the complete history for an incomplete checkout from its authorized remote instead of relying on missing ancestry.

Create task branches or worktrees from the configured base. Use distinct paths and branches for concurrent tasks. Avoid modifying another task's checkout. Fetch authorized remotes when freshness matters; report stale information when offline.

Review staged and unstaged diffs separately. Stage intended paths explicitly and create coherent commits with meaningful messages. Follow project conventions for signing and verification. Do not include secrets or unrelated generated files.

Before synchronization, inspect divergence and choose the project-approved merge or rebase strategy. Do not silently discard local changes. Resolve conflicts according to project policy; stop on ambiguous conflicts. Never force-push shared history without explicit authorization; use a lease when supported and verify the expected head. Avoid destructive reset or clean without authorization.

Remove worktrees and branches only under the project's cleanup policy after confirming no unique work will be lost. Report branch, commit and verification status. Remote-only tools cannot establish local worktree cleanliness.
