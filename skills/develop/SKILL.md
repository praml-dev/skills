---
name: develop
description: Coordinate adaptive development from task capture through research, design, planning, implementation, cleanup and verification. Use for end-to-end development and resumed tasks, not phase-only requests.
---

# Development workflow

Read project instructions and the [documentation rules](references/documentation.md) to resolve the project, repositories and task. Inspect existing evidence and decisions. Choose the shortest flow that provides sufficient review and verification:

- Small, clear, reversible changes: inspect, briefly plan, implement, clean up and verify.
- Normal changes: research, plan, implement, clean up and verify.
- Complex or uncertain changes: research, design, phased plan, implement, clean up and verify.

Load only the applicable skills as needed, using native discovery or the sibling SKILL.md:

- [research](../research/SKILL.md): current behavior and evidence.
- [design](../design/SKILL.md): product or technical decisions.
- [plan](../plan/SKILL.md): verifiable increments.
- [implement](../implement/SKILL.md): authorized changes.
- [project-gc](../project-gc/SKILL.md): remove redundant documentation and non-code artifacts.
- [code-gc](../code-gc/SKILL.md): remove obsolete implementations.
- [verify](../verify/SKILL.md): acceptance coverage and observed results.
- [code-review](../code-review/SKILL.md): independent review when required or useful.
- [handover](../handover/SKILL.md): resumable state when transferring or pausing.

Respect phase-only requests and authorization boundaries. Carry requirements, decisions and revisions between phases; revisit earlier phases if assumptions fail. Obtain agreement on fundamental decisions before implementing affected work. Escalate as uncertainty or risk increases. Separate sessions and delegation are optional.

Within authorized changes, clean up superseded artifacts and code at meaningful checkpoints. Perform a proportional GC before final verification; do not broaden the task to unrelated cleanup. Reuse valid incremental and GC verification evidence for the final candidate rather than rerunning unchanged checks. Use doctor for readiness and retro for recurring friction; neither is a mandatory phase.

Use git-workflow for Git and hosted collaboration; use visual-pr for change descriptions when appropriate. When a PR/MR is confirmed merged, close out by removing its clean task worktrees under git-workflow's cleanup policy; do not leave routine cleanup for a later session. Keep open, dirty, uncertain and primary checkouts, and report why. If a skill is unavailable, state the limitation and follow project instructions without claiming it was loaded.

Follow the [change delivery default](../git-workflow/SKILL.md#deliver-changes). Update the canonical task according to the documentation rules. Report completed scope, verification, blockers and next steps.
