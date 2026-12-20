---
name: project-gc
description: Find and remove unnecessary project documentation, duplicate guidance, stale project records, obsolete non-code artifacts and temporary files. Use for focused cleanup during development or periodic project garbage collection.
---

# Project garbage collection

Prefer a small, current project over accumulating artifacts. Read project instructions, the [documentation rules](../develop/references/documentation.md), repository state and intended cleanup scope. Inspect actual files, references, usage and Git history when needed. Separate the current task's cleanup from unrelated project-wide changes.

## Find candidates

- Superseded, conflicting or duplicated documentation; plans and research that no longer provide useful context; outdated instructions, examples and generated indexes.
- Temporary artifacts, obsolete non-code files and unnecessary project structure.
- Transitional documentation, obsolete aliases and duplicate metadata.
- Excessive task notes or handovers that restate the canonical record without adding information.

Establish evidence that each candidate is redundant, obsolete or unused. Inspect links, project instructions, current decisions and open work that may depend on it. Use [code-gc](../code-gc/SKILL.md) for stale implementations, dependencies, execution scripts or runtime configuration.

## Collect

- Remove task-local waste as part of the authorized change. For a broader cleanup, report candidates with reasons, affected paths, proposed changes and risks; apply only cleanup within the authorized scope. Leave uncertain candidates for a decision.
- Consolidate useful knowledge into its canonical location, then remove redundant documents and fix references. Prefer concise current guidance over retaining historical alternatives or migration notes; Git history preserves committed details.
- Keep the original request, task ID, current state, relevant decisions, unresolved obligations, verification evidence and next action. Preserve established allocated IDs even when tasks are completed or cancelled. Do not remove task records or allocation history in a way that permits ID reuse.
- Preserve legal notices, intentional requirements, security controls and active work. Do not discard uncommitted work belonging to others, delete user data or unrelated files, rewrite history, remove worktrees or perform destructive Git cleanup merely to reduce clutter.

Use verify for relevant checks after changes, including references and project/task consistency. Use git-workflow for authorized commits and publication; keep unrelated cleanup separate. Report removed or consolidated items, reasons, observed checks and remaining candidates. Use doctor for project deficiencies and retro for lessons about recurring waste.
