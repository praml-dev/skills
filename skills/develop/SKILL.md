---
name: develop
description: Plan and coordinate new or resumed development, from research and design to scheduling implementation, verification and delivery. Recommend cost-effective agent handoffs or carry out explicitly authorized work.
---

# Development workflow

Read project instructions and the [documentation rules](references/documentation.md) to resolve the project, repositories and task. Inspect existing evidence and decisions. Default to planning and coordinating delivery, not implementing in the planning session. A small, reversible change may need only a brief plan and check; a complex or uncertain one needs targeted research, design decisions and independently verifiable increments. If the operator asks only for a plan or prompts, stop at that deliverable.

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

Carry requirements, decisions and revisions between phases; revisit earlier phases if assumptions fail. Obtain agreement on fundamental decisions before implementing affected work.

## Schedule and delegate

- **Research:** Keep quick lookups and decisions in the planning session. Delegate bounded, read-only research to a suitable lower-cost model when it is likely to save noticeable cost after briefing and checking the result. Ask for findings with source paths and revisions; verify material claims before using them.
- **Plan the handoff:** Name the next runnable increment, its dependencies or merge gate, and what can run in parallel without overlapping edits. Provide a copyable prompt with the task reference, source revision or start point, scope and exclusions, required checks, and what to report back. Include a recommended model and thinking level in the same handoff, or explain what to choose if available settings are unknown. If later phases depend on a merge, give their order now and refresh their prompts against what actually lands.
- **Choose who implements:** Prefer a suitable lower-cost worker for bounded implementation; reserve stronger models or more thinking for genuine uncertainty, risk or critical review. For a small, clear task, offer to launch one worker if the operator has not chosen an execution mode. Launch implementation only when authorized; honor an explicit request to implement here. If no suitable worker is available, give the operator the prompt instead of silently inheriting the planning model.
- **Coordinate execution:** Respect project routing and isolation rules. When launching a worker, select the agreed model and thinking in the runner if supported, not just in the prompt. Confirm ownership before redirecting work that may already be assigned. Verify worker results against the actual revision and acceptance criteria before advancing dependent work.

## Verify and deliver

Within authorized changes, clean up superseded artifacts and code at meaningful checkpoints. Perform a proportional GC before final verification; do not broaden the task to unrelated cleanup. Reuse valid incremental and GC verification evidence for the final candidate rather than rerunning unchanged checks. Use doctor for readiness and retro for recurring friction; neither is a mandatory phase.

Use git-workflow for Git and hosted collaboration; use visual-pr for change descriptions when appropriate. When a PR/MR is confirmed merged, close out by removing its clean task worktrees under git-workflow's cleanup policy; do not leave routine cleanup for a later session. Keep open, dirty, uncertain and primary checkouts, and report why. If a skill is unavailable, state the limitation and follow project instructions without claiming it was loaded.

Follow the [change delivery default](../git-workflow/SKILL.md#deliver-changes). Update the canonical task according to the documentation rules. Report completed scope, verification, blockers and next steps.
