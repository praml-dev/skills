---
name: develop
description: Coordinate adaptive research, design, planning, implementation and verification for software changes and resumed tasks. Use for end-to-end development, not a phase-only request.
---

# Development workflow

Read project instructions and [documentation rules](references/documentation.md). Resolve the project and repositories, capture or resume the numbered task, and inspect its existing evidence and decisions. Keep the canonical task.md current at meaningful checkpoints and before handover. Choose the shortest flow that provides sufficient review and verification:

- Small, clear, reversible changes: inspect, briefly plan, implement, clean up and verify.
- Normal changes: research current behavior, plan, implement, clean up and verify.
- Complex or uncertain changes: research, design, phased plan, implement, clean up and verify.

Load the current instructions of selected skills via native discovery or their sibling SKILL.md:

- [research](../research/SKILL.md): current behavior and evidence.
- [design](../design/SKILL.md): resolve product or technical choices.
- [plan](../plan/SKILL.md): verifiable increments.
- [implement](../implement/SKILL.md): authorized changes.
- [project-gc](../project-gc/SKILL.md): remove redundant or obsolete project documentation and non-code artifacts.
- [code-gc](../code-gc/SKILL.md): remove implementations superseded by tasks or decisions.
- [verify](../verify/SKILL.md): acceptance coverage and observed results.
- [code-review](../code-review/SKILL.md): independent review when required or useful.
- [handover](../handover/SKILL.md): resumable state when transferring or pausing.

At each meaningful checkpoint, remove obsolete information, artifacts and code introduced or superseded by the task. Before final verification, use project-gc for project records and code-gc for implementation cleanup where relevant; a brief check is enough for simple changes. Report broader cleanup candidates without expanding scope. Use doctor for readiness and deficiencies, and retro for recurring friction; neither is a mandatory phase.

Respect phase-only requests. Pass requirements, decisions, revisions and artifacts between phases. Reuse valid evidence; return to earlier phases when assumptions fail. Obtain agreement on fundamental decisions before implementing affected work. Escalate as uncertainty or risk increases. Separate sessions and delegation are optional.

If a selected skill is unavailable, state the limitation and follow project instructions without claiming it was loaded. Use git-workflow for Git and hosted collaboration; use visual-pr for change descriptions when appropriate.

Report completed scope, verification, blockers and next steps.
