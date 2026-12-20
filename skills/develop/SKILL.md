---
name: develop
description: Coordinate adaptive research, design, planning, implementation and verification for software changes and resumed tasks. Use for end-to-end development, not a phase-only request.
---

# Development workflow

Read project instructions and [documentation rules](references/documentation.md). Inspect existing evidence and decisions. If creating or resuming a task in a configured task directory, resolve its identity and check [task numbering](references/task-numbering.md). For a project using the [OKF profile](references/okf-project.md), read its project and relevant repository records, capture or resume the canonical task.md, and keep its progress current at meaningful checkpoints and before handover. Choose the shortest flow that provides sufficient review and verification:

- Small, clear, reversible changes: inspect, briefly plan, implement and verify.
- Normal changes: research current behavior, plan, implement and verify.
- Complex or uncertain changes: research, design, phased plan, implement and verify.

Load the current instructions of selected skills via native discovery or their sibling SKILL.md:

- [research](../research/SKILL.md): current behavior and evidence.
- [design](../design/SKILL.md): resolve product or technical choices.
- [plan](../plan/SKILL.md): verifiable increments.
- [implement](../implement/SKILL.md): authorized changes.
- [verify](../verify/SKILL.md): acceptance coverage and observed results.
- [code-review](../code-review/SKILL.md): independent review when required or useful.
- [handover](../handover/SKILL.md): resumable state when transferring or pausing.

Use doctor when project readiness or inconsistent guidance needs a focused diagnosis; use retro after significant work when requested or when a retrospective would help identify recurring friction. Neither is a mandatory phase.

Respect phase-only requests. Pass requirements, decisions, revisions and artifacts between phases. Reuse valid evidence; return to earlier phases when assumptions fail. Obtain agreement on fundamental decisions before implementing affected work. Escalate as uncertainty or risk increases. Separate sessions and delegation are optional.

If a selected skill is unavailable, state the limitation and follow project instructions without claiming it was loaded. Use git-workflow for Git and hosted collaboration; use visual-pr for change descriptions when appropriate.

Report completed scope, verification, blockers and next steps.
